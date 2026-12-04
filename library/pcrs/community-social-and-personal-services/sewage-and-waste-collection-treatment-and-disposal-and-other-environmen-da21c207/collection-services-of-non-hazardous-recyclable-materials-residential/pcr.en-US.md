---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.collection-services-of-non-hazardous-recyclable-materials-residential
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Scheduled single-stream curbside collection of household dry recyclables

## 1. Scope and Applicability

This PCR covers scheduled collection of non-hazardous household dry recyclables set out in a dedicated curbside cart. Households separate the recycling stream from general waste at source and may put the locally accepted paper, cardboard, and rigid plastic, metal and glass containers together in the cart. The route uses a dedicated single-stream fossil diesel collection truck and delivers the stream to the first documented acceptance and unloading point at a transfer or materials recovery facility. Declare the service area, the operator's accepted material list and the actual destination. “Dry recyclables” describes the service stream. Reference mass is as received, including ordinary moisture (`north-st-paul-recycling`; `alexandria-residential-recycling`).

CPC 94221 includes presorted or commingled residential recyclables, including yard waste and other collection arrangements. This PCR covers a subset. It excludes commercial and institutional recyclable collections (94229), residential general waste collection (94231), and back-door, drop-off, multistream, organics, hazardous and bulky-waste collection. Gate acceptance ends the material transfer for this service. Facility consolidation, storage, baling, sorting, downstream haul, reprocessing and disposal fall outside it. CPC group 943, particularly 94313, distinguishes facility operations by their own service (`unsd-cpc3-notes-2025`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.collection-services-of-non-hazardous-recyclable-materials-residential |
| classification_refs | CPC 3.0 94221, narrower |
| covered_products | Scheduled, cart-based residential collection of one commingled stream of source-separated non-hazardous dry recyclables |
| excluded_products | Non-residential or mixed residual waste collection, other collection configurations, downstream transfer operations, sorting, material recovery and disposal |
| representative_product | Scheduled single-stream curbside collection of household dry recyclables |
| production_route | Dispatch dedicated diesel truck → curbside cart checks and lifts → onboard compaction as operated → road haul → weigh, accept and unload at first receiving gate → attributable truck return |
| market_state | Completed collection service at receiving handoff, quantified by accepted net mass as received |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Scheduled curbside collection of the declared household dry recycling stream and its accepted handoff to the first receiving facility |
| How much | 1 kg of net accepted stream as received at that gate |
| How well | Residential cart service on a defined schedule with a declared materials specification and documented gate acceptance and unloading |
| How long or cycle | A declared cohort of admitted route shifts, with their retries and load outcomes traced to closure, including attributable truck return |
| reference_flow_link | reference_product |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Scheduled single-stream curbside collection service for household dry recyclables |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | service area and residential eligibility; schedule and reporting cohort; curbside cart and accepted materials list; dedicated vehicle class and model year; compaction equipment; fossil diesel grade; receiving gate and acceptance policy; as-received scale and tare procedure; handling of missed pickups and load rejection and retries; shared activity attribution and equipment coverage |

Declare every required qualifier in foreground data-package metadata or process documentation. Keep the mass-based service output distinct from the physical waste stream and retain the gate evidence for both.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_net_mass` | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | For a fully accepted unload, subtract the matched tare from loaded gross on a verified scale. Prefer a same-visit after-unload tare. An approved stored tare requires a verified equivalent truck, equipment and crew configuration and a documented correction where needed. Use a separately weighed accepted portion for partial acceptance. Confirm the units of both readings and convert to kg before summation. Include incidental non-hazardous contamination retained in the accepted stream. |
| `receiving_mass_check` | gate and route mass records | Mass | kg | Tie each accepted mass to one receipt and successful unloading event. The cart and truck are tare or equipment, and the resulting mass is on an as-received basis. Preserve rejected mass and retained truck contents separately. |
| `diesel_volume_basis` | diesel and factor records | Volume | L | Reconcile delivered fuel, vehicle fuel actually used and any fuel stock change. Capture the metering basis and diesel grade. Apply documented unit conversions and use measured or supplier density on a compatible temperature basis when the background dataset requires kg. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Eligible non-hazardous household dry recycling stream set out at the designated curb in the declared area |
| starting_condition_role | Foreground entry of a post-consumer waste stream at first lift; household activities before set-out remain outside this collection inventory |
| product_classification_scope | Dedicated scheduled residential single-stream route to first receiving gate |
| recursive_input_rule | Returned or retried material carries its original load identifier. Apply a single handoff to each accepted portion and reconcile any recorded return or carryover by load before normalizing. |
| upstream_dataset_requirement | Match actual diesel supply by grade, geography, period and native unit. Link upstream fuel supply once and count direct vehicle exhaust once. Account for applicable collection vehicle, cart and operating inputs consistently with the study scope and disclose inclusion, evidence and omissions. |
| disclosure | Identify engine and lift/compaction operation, depot and gate, vehicle movement before and after unloading, all collection exceptions and shared fleet activities, and the receiving operator's separate facility boundary. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `collection_route` | Include depot dispatch, approach and between-stop driving, cart lifts, onboard compaction, stop/start and idling, loaded transport, queuing and truck unloading at the gate, and the empty return attributable to this collection. Record trips and activity serving missed stops, failed unloads and recovery attempts. | `north-st-paul-recycling`; `alexandria-residential-recycling`; `epa-mobile-combustion-guidance` |
| `first_receiving_gate` | Count handoff only after the receiver accepts and the vehicle unloads documented mass. Reverse any provisional acceptance that the receiver voids after unloading. The truck's part of handoff and its associated return remain collection. Model the receiver's consolidation, intermediate storage, sorting and onward transport in separate operations. | `unsd-cpc3-notes-2025`; `north-st-paul-recycling`; `connecticut-transfer-weighing` |
| `exception_loads` | Keep rejected set-outs, missed pickups, rejected loads, retries and eventual destination on record. A set-out left at the curb contributes no lifted mass. A fully rejected load contributes zero accepted mass at that visit. Retain attributable vehicle activity and reconcile material once to accepted handoff, separate rejected outlet or truck carryover. Any separately commissioned transport or disposal service needs its own model. | `alexandria-residential-recycling`; `connecticut-transfer-weighing`; `unsd-cpc3-notes-2025` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| collection_route | Scheduled curbside collection, haul and gate handoff | required | Dedicated residential single-stream diesel route with documented acceptance | foreground | reference_product |

### Process: Scheduled curbside collection, haul and gate handoff (`collection_route`)

#### Inputs

##### Product flows

###### On-road diesel (`diesel`)

Use the actual fossil diesel grade consumed across included route activity. Match the native supply unit with the measurement rule and retain fuel procurement separately from combustion.

- Selected flow: Fossil diesel fuel for on-road trucks
- Flow property / unit: Volume / L
- Amount rule: Attributed litres of fossil diesel burned plus separately evidenced attributable unburned losses, divided by Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-guidance`

###### Provider-supplied HDPE recycling cart (`provider_hdpe_recycling_cart`)

Include an item-based share only for service-provider-provisioned curbside carts with verified HDPE body and documented model and useful service. Record the whole assembled cart, including applicable lid, wheels and fittings. Household-owned carts and cart burdens already covered by a provider are excluded.

- Selected flow: Provider-supplied HDPE recycling cart
- Flow property / unit: Number of items / item
- Amount rule: Sum of attributable cart item shares / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_recycling_cart_stock`
- Sources: `alexandria-residential-recycling`; `rehrig-hdpe-rollout-cart`

##### Waste flows

###### Set-out stream lifted at the curb (`curbside_stream`)

One unsorted household dry recycling stream enters the truck. Derive newly lifted mass from onboard measurement or from a reconciled load ledger covering eligible handoffs, separately tracked external rejects and truck carryover across the cohort.

- Selected flow: Curbside commingled household dry recyclable waste at pickup
- Flow property / unit: Mass / kg
- Amount rule: Newly lifted mass reconciled by load / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `north-st-paul-recycling`; `connecticut-transfer-weighing`

#### Outputs

##### Product flows

###### Completed collection service (`reference_product`)

The service ends with the documented accepted unload. Count each admitted portion once and retain route completion evidence.

- Selected flow: Scheduled single-stream curbside collection service for household dry recyclables
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`; `north-st-paul-recycling`; `connecticut-transfer-weighing`

##### Waste flows

###### Accepted unsorted stream (`gate_stream`)

Record the physical delivery of the accepted stream as one waste transfer at the first receiving gate. Incidental contamination accepted in the load remains inside this exchange.

- Selected flow: Accepted commingled household dry recyclable waste at receiving gate
- Flow property / unit: Mass / kg
- Amount rule: Accepted physical net mass / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `north-st-paul-recycling`; `connecticut-transfer-weighing`

###### Rejected unsorted stream routed out of collection (`rejected_stream`)

Include only when rejected non-hazardous commingled load mass actually leaves this collection operation through a separate documented waste outlet. Keep mass awaiting redelivery in the truck balance until it reaches an external outlet. Record the receiver separately from the collection service.

- Selected flow: Rejected commingled household dry recyclable waste at separate outlet
- Flow property / unit: Mass / kg
- Amount rule: Separately transferred rejected mass / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`; `connecticut-transfer-weighing`

##### Elementary flows

###### Fossil carbon dioxide to air (`fossil_co2`)

Estimate fossil carbon dioxide using actual fuel consumption and the compatible direct mobile combustion factor.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed kg fossil CO2 from mobile combustion / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: External source (`external_source`)
- Sources: `epa-ghg-hub-2025`

###### Fossil methane to air (`fossil_ch4`)

Estimate methane using a fleet-, mode- and activity-compatible direct exhaust factor.

- Selected flow: Fossil methane to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed kg fossil CH4 from mobile combustion / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: External source (`external_source`)
- Sources: `epa-ghg-hub-2025`; `epa-mobile-combustion-guidance`

###### Nitrous oxide to air (`n2o`)

Estimate nitrous oxide directly for the actual fleet and operating modes and retain the factor selection evidence.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed kg N2O from mobile combustion / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: External source (`external_source`)
- Sources: `epa-ghg-hub-2025`; `epa-mobile-combustion-guidance`

###### Carbon monoxide from collection vehicle exhaust (`road_diesel_co`)

Use pollutant-specific exhaust evidence covering the actual engine controls, cold or warm state, and load. Keep measurements of other CO sources separate.

- Selected flow: Carbon monoxide from collection vehicle exhaust to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust carbon monoxide kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_road_exhaust`
- Sources: `uk-naei-road-emissions-2024`; `epa-heavy-road-2026`

###### Nitrogen oxides expressed as nitrogen dioxide from collection vehicle exhaust (`road_diesel_nox`)

Use only for an aggregate result with documented NO2-equivalent mass, a verified compatible native flow, and known species coverage. The aggregate cannot stand in for molecular NO2 or NO. If independently supported individual species are used in the same source windows, retain one representation for each overlapping portion.

- Selected flow: Nitrogen oxides expressed as nitrogen dioxide from collection vehicle exhaust to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust nitrogen oxides expressed as nitrogen dioxide kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_road_exhaust`
- Sources: `uk-naei-road-emissions-2024`; `epa-heavy-road-2026`; `epa-road-nox-basis`

###### Sulfur dioxide from collection vehicle exhaust (`road_diesel_so2`)

Use a matched measurement of gaseous SO2 or an applicable method using actual fuel sulfur, actual fuel burned and the partition to emitted SO2. Distinguish particulate sulfate and other sulfur fates. A regulatory fuel sulfur limit or total measured sulfur alone does not establish SO2 mass.

- Selected flow: Sulfur dioxide from collection vehicle exhaust to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust sulfur dioxide kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_road_exhaust`
- Sources: `uk-naei-road-emissions-2024`; `epa-heavy-road-2026`; `epa-road-fuel-sulfur`

###### PM2.5 from collection vehicle exhaust (`road_diesel_pm25`)

Use only a compatible source-specific exhaust aerodynamic PM2.5 result with documented filterable or condensable coverage. Separate brake wear, tyre wear, other road dust and other size fractions when applicable. Do not add overlapping fractions or constituents.

- Selected flow: Exhaust particulate matter no larger than 2.5 micrometres from collection vehicle exhaust to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust PM2.5 kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_road_exhaust`
- Sources: `uk-naei-road-emissions-2024`; `epa-heavy-road-2026`

###### Ammonia from collection road vehicle exhaust (`road_diesel_nh3`)

Use for measured or matched verified emissions of ammonia from actual road engine operation and exhaust control, including slip from documented selective catalytic reduction if relevant. A purchase or use of urea solution alone does not determine ammonia released. Do not ascribe ammonia from the waste or downstream treatment to the road source.

- Selected flow: Ammonia from collection vehicle exhaust to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust ammonia kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_road_exhaust`
- Sources: `uk-naei-road-emissions-2024`; `epa-heavy-road-2026`

###### Airborne PM2.5 from truck brake wear (`road_brake_wear_pm25`)

Match actual braking duty, vehicle class and wheel-brake characteristics to the measurement or factor. Exclude stationary lift/compaction intervals without braking wear and keep tire wear and tailpipe particles separate. Use an airborne aerodynamic PM2.5 result only and keep overlapping sizes or combined totals disjoint.

- Selected flow: Airborne PM2.5 from truck brake wear
- Flow property / unit: Mass / kg
- Amount rule: Attributed airborne brake wear PM2.5 kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_road_wear`
- Sources: `epa-road-wear-2026`

###### Airborne PM2.5 from truck tire wear (`road_tire_wear_pm25`)

Match the mobile truck’s actual travel, speed and tire/wheel configuration. Separate brake wear, tailpipe particles and resuspended dust. Use an airborne aerodynamic PM2.5 result only and keep overlapping sizes or combined totals disjoint.

- Selected flow: Airborne PM2.5 from truck tire wear
- Flow property / unit: Mass / kg
- Amount rule: Attributed airborne tire wear PM2.5 kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_road_wear`
- Sources: `epa-road-wear-2026`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `dedicated_and_shared_activity` | Assign dedicated vehicle and crew route activity to this service, including failed attempts. Subdivide pooled depot, vehicle and return activities by logged vehicle shift and segment first. For a demonstrably inseparable balance, use a causal driver such as recorded engine time for idling and powered lifts or vehicle distance for comparable transit activity. Document and test the partition, with shares summing to one across relevant services. Check sensitivity when the driver is uncertain. Routes physically co-collecting separate services fall outside this profile. | `eu-ilcd-general-lca-2010`; `epa-mobile-combustion-guidance` |
| `no_displacement_credit` | Assign the attributable collection burden to the single service output. The accepted load and its incidental contamination form one physical waste transfer. Its components and any later marketed recyclate are outside collection co-product allocation. Exclude avoided disposal and virgin material displacement credits from this collection inventory. | `unsd-cpc3-notes-2025`; `eu-ilcd-general-lca-2010` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Retain the following records independently of exchange identity resolution. Join them by route-shift, truck, load or site key as specified, and keep the reporting cohort and its exception closures auditable.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_dispatch_events | collection_route | Collection route activity | Dispatch and collection events | Shift, truck, date, cart stream, GPS or odometer by segment, stops serviced, missed stops or refused carts, retries, starts and stops, idling, engine and lift/compactor operation | Map the declared route and residential eligibility. Capture activity from dispatch logs and vehicle records. | Recorded distance and time units, event counts | Each shift and associated retry | Declared route-shift cohort and its associated retries, including empty legs | Dispatch depot, declared residential route, receiving approach and gate, and attributable return | Join activity by shift, truck and segment. Retain activity for missed or refused stops and subsequent retries. | Record coverage gaps and corroborate vehicle records with dispatch times and site entries. |
| cp_load_acceptance | collection_route | Service completion and physical handoff | Load and acceptance ledger | Load, truck, route-shift, source stream, gate, times, receipt ID, gross, comparable tare, net, original unit, scale verification, acceptance or rejection, applicable partial acceptance weight, observed contamination, unloading and eventual receiver | Use receiving and weigh records. Prefer same-visit loaded and after-unload masses. | Original weighing units, converted to kg as received | Every weigh-in or handoff attempt | From the first collection shift through closure of each cohort load, including later handoffs | First receiving gate and any later receiver recorded for the same load | Link later redisposition or accepted unload to the original load. Sum each eligible accepted net portion once. | For an approved stored tare, document the matched vehicle configuration, date and revalidation. Quarantine conflicting or missing records pending reconciliation. |
| cp_diesel_emissions | collection_route | Diesel consumption and direct vehicle emissions | Diesel and emissions records | Actual vehicle fuel consumption, fuel grade, opening and closing stock where applicable, fuel receipt, odometer, model year, vehicle class, operating modes, factor source and version, native factor unit, factor applicability and separately covered exhaust | Capture fuel burned by shift or meter interval and reconcile deliveries, stocks, unused returns/transfers and evidenced unburned losses and fates. Keep provider supply and operation coverage by interval. | L for diesel, recorded activity and native factor units, kg by direct emission constituent after conversion | Each shift or meter interval | Same route-shift cohort and its attributable activities | Declared dedicated route truck across included route activity | Close fuel in the same cohort and match attributed fuel or activity to the applicable emissions calculation. | Reconcile receipts, stock and telemetry for fuel sign and ownership. Check model or measurement coverage of idling and powered compaction. |
| cp_exceptions_pooled_activity | collection_route | Load exceptions and shared activity attribution | Exceptions and pooled activity records | Rejected or rerouted loads, carryover, receiving evidence, retries, shared resources, segment observations, allocation driver and attributed shares, vehicle, cart and other operating input coverage | Track exceptions by load with receiving and retry records. Track pooled activity through shift and segment observations and record driver and shares. | kg as received for load mass, recorded driver units and attribution shares | Each documented exception or recorded shared activity segment | Same cohort through closure of load exceptions and attributable pooled activity | Declared route, receiving or separate outlet used for exceptions, and shared depot, vehicle and return activities | Resolve each load outcome and allocate shared activity once. | Retain receiving evidence, segment observations and the documented allocation check. Disclose remaining data gaps and their effect on inventory completeness. |
| cp_road_exhaust | collection_route | Direct exhaust | Vehicle and duty evidence | Truck, engine/model year, vehicle class, actual grade and sulfur, controls, starts, speed, engine time/load, lifted/compacted activity and powered vs ordinary idle flags, direct result or factor species, unit, source and coverage | Link telemetry and shift/event logs to fuel lot, sampled outlet or factor evidence. Record any purchased operation coverage. | Native activity and factor units, kg by species | Per truck, mode and interval | Same closed eligible route cohort, including retries | Included collection, transport, gate and return duty | per 1 kg reference flow | Check travel, starts and powered modes and identify absent or overlapping species/modes. |
| cp_road_wear | collection_route | Brake and tire emissions | Road wear activity and evidence | Vehicle and wheel configuration, braking duration or representative detail, travel speed/distance, payload and wear source, size and factor basis | Join observed braking and rolling intervals to matched emission test or applicable model. | Native time or distance, emitted kg by source and particle size | Each representative segment or interval | Same route cohort and empty legs | Truck road duty | per 1 kg reference flow | Check applicability and exclude overlapping exhaust or mixed PM amounts. |
| cp_recycling_cart_stock | collection_route | Cart provision | Provider cart and stock records | Cart model and assembly, documented material, owner, provider link coverage, service dates and useful service days, cart-days and allocation fraction | Match service-area assets and cohort dates to procurement and deployment and retirement registers. | Item and days | Per model and declared cohort | Route-shift enrolment period and attributable cart usage | Carts provided for the declared residential routes | per 1 kg reference flow | Keep ownership and model verified. Use documented lifetime and account for shared use without duplicate capital links. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_mass` | reference_product, gate_stream | For each fully accepted unload, compute net = gross − tare after unit conversion. Use the verified accepted net portion of a partly rejected load. Assign each load and its attributable activity to the cohort by first collection shift. Follow later handoffs and retries through closure even when they occur after the enrolment period. Sum each eligible accepted unload portion once to obtain Q. Set acceptance to zero for failed or voided handoffs and retain the original load link after rerouting. | Paired weigh tickets, receiver acceptance, unloading event and traceable original load ID | Q in kg as received | `connecticut-transfer-weighing`; `north-st-paul-recycling` |
| `calc_stream_balance` | curbside_stream, gate_stream, rejected_stream | Reconcile opening truck contents + newly lifted mass = Q + separately rejected mass leaving the boundary + closing truck contents + other separately measured route losses. Preserve the destination of any actual loss, explain residual differences against verified weighing uncertainty and keep unresolved outcomes explicit. | Lift records where available, dispatch and receiving ledgers, rejection tickets, carryover and measured loss records | Physical balance in kg as received | `connecticut-transfer-weighing` |
| `calc_diesel_supply` | diesel | Reconcile opening stock and delivered fuel to closing stock, unused returns/transfers, actual burned fuel and independently evidenced noncombustion losses on a compatible volume basis. Use attributable burned volume plus attributable losses once for the upstream supply component. Document actual loss fate separately and hold unexplained residuals for review. Exclude unmatched stock and unrelated use, and check coverage of linked full-operation data before entering supply and combustion separately. | Stock, deliveries, unused returns/transfers, fuel meters, attributable losses and provider coverage | Attributable diesel supply in L before normalizing by Q | `epa-mobile-combustion-guidance` |
| `calc_cart_provision` | provider_hdpe_recycling_cart | For each attributable cart, multiply cart-days deployed in the reporting cohort by the verified route share and divide by documented useful cart-days. Sum cart item shares and divide once by Q. Reconcile deployment and retirement to stock, and keep overlapping cart provision included only once. | Provider asset, deployment and repair/retirement records, actual count, useful cart-days and route shares | Attributed cart items per 1 kg reference flow | `alexandria-residential-recycling`; `rehrig-hdpe-rollout-cart` |
| `calc_road_wear` | road_brake_wear_pm25, road_tire_wear_pm25 | Prefer measured airborne mass for each source. Otherwise multiply matched disjoint activity by a source- and size-matched wear factor, convert to kg and normalize once by Q. If only combined or incompatible particulate evidence exists, retain its coverage for review without inferring a split or zero. | Brake and tire activity and measurements or matched wear rates | Nonoverlapping airborne mass per 1 kg reference flow | `epa-road-wear-2026` |
| `calc_mobile_emissions` | fossil_co2, fossil_ch4, n2o, road_diesel_co, road_diesel_nox, road_diesel_so2, road_diesel_pm25, road_diesel_nh3 | For each pollutant, sum direct measured mass or matched activity × species factor over disjoint source intervals. Match fleet class, engine/model year, geography, fossil diesel grade, controls and factor units. Use actual burned fuel only for fuel-based exhaust. Use comparable moving distance or load for transit and representative low-speed collection, matched start counts for starts, and engine time and load or separate measurement for queuing, idling, powered cart lifts and compaction. Use matched power take-off intervals only where installed; do not count those intervals again as ordinary idle. Use one composite estimate where it verifiably covers the same modes. Include attributable failed attempts and empty return. Keep upstream-only fuel supply or linked full-operation evidence disjoint by duty, activity, species and process. Record unsupported mode/species coverage as unresolved. | Route activity, direct measurements or matched factors and provider coverage | Mass in kg by species before normalizing by Q | `epa-ghg-hub-2025`; `epa-mobile-combustion-guidance`; `epa-heavy-road-2026` |
| `calc_inventory_basis` | all foreground inventory rows | Sum corresponding attributed quantities by exchange over the same route cohort, including activity for incomplete pickups and rejected loads. Divide each total by Q once. The completed reference output is 1 kg of service. | Positive Q and reconciled route-cohort exchange totals | Exchange per 1 kg reference flow | `eu-ilcd-general-lca-2010`; `connecticut-transfer-weighing` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_handoff` | reference_product | Prove service eligibility, measurement unit, net mass, gate, actual unloading and receiving acceptance for each counted load. | Dispatch sheet, calibrated scale records and final receiving acceptance receipts |
| `dq_coverage` | collection_route | Cover recurring route conditions across representative periods. State observed geography, service density, schedule, season, vehicle class, operating modes, cart policy, contamination observations, and any missing fuel, emissions or other inventory records. | Coverage register and comparison with route schedule, fleet logs and factor assumptions |
| `dq_identity` | all foreground inventory rows | Verify concrete exchange identity, applicable native unit or conversion, evidence, and each actual background link before preparing an interoperable dataset. | Native flow and provider records and traceable conversion evidence |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_scope` | Require all qualifiers and inspect origin, route assignment, accepted list and receiving activity. Reject datasets representing mixed residential residual collection, non-residential collection or a receiving facility treatment process under this service reference. | `unsd-cpc3-notes-2025`; `north-st-paul-recycling` |
| `validate_mass` | Require a positive finite Q. Check compatible units and tare, unique load and receipt links, partial acceptance and carryover, and the route mass balance. Hold unresolved discrepancies for review. | `connecticut-transfer-weighing` |
| `validate_activity_and_emissions` | Check complete included route legs, fuel reconciliation, shared driver totals, pollutant units and direct emissions coverage. Identify data gaps, avoid duplicated truck-operation datasets or factors, and record available evidence for idle, lift/compactor operation and retries. | `epa-mobile-combustion-guidance`; `epa-ghg-hub-2025`; `eu-ilcd-general-lca-2010` |
| `validate_handoff_and_credits` | Check that accepted mass is a waste handoff measured as service and that rejected waste leaves by a separately documented outlet. Keep materials recovery, any virgin-material substitution and avoided disposal outside this inventory. | `unsd-cpc3-notes-2025`; `eu-ilcd-general-lca-2010` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Unit-process inventory of a specified scheduled curbside collection service |
| downstream_use | Link a separate compatible receiving or treatment dataset using the documented physical handoff and as-received mass |
| allowed_use | Model the declared residential single-stream route and receiving gate with its observed schedule and actual vehicle operation |
| excluded_use | General refuse, non-residential collection, full CPC subclass representation, sorting, recycling yield, material substitution or disposal modelling at this reference |
| required_metadata | All section 3 qualifiers, route cohort, scale and acceptance evidence, load and exception reconciliation, fleet activity, fuel/factor basis and attribution |
| required_quality_disclosure | Temporal, geographic and route representativeness, missing data, treatment of contamination, exception frequency, emissions coverage and explicitly documented boundary limitations |
| update_trigger | Change in route or service design, curbside material specification, receiving gate or acceptance policy, measured basis, fleet technology or emissions-factor applicability |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 513–516](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Residential recycling collection, neighbouring collection classes and distinct receiving-facility activities |
| north-st-paul-recycling | official_guidance | [City of North St. Paul, Single Stream Recycling](https://northstpaul.org/722/Recycling) | Municipal example of scheduled residential cart service and delivery to a recycling facility, with jurisdiction-specific materials acceptance |
| alexandria-residential-recycling | official_guidance | [City of Alexandria, Recycling at Home (City Service)](https://alexandriava.gov/waste/recycling-at-home-city-service) | Curbside set-out, rejected carts and missed pickup documentation, and a contrasting municipal materials list |
| connecticut-transfer-weighing | official_guidance | [Connecticut DEEP, Watertown Transfer Station Operation and Maintenance Plan, Exhibit A §§4.8–4.11](https://portal.ct.gov/-/media/DEEP/waste_management_and_disposal/solid_waste/MIRA_RFP/Facility_Permit_Info/WatertownTSOandMPlan.pdf) | Example of load-level gate controls and ticket fields including gross, tare, net, truck and source. Apply the local receiver’s acceptance criteria. |
| epa-mobile-combustion-guidance | official_guidance | [US EPA, Greenhouse Gas Inventory Guidance: Direct Emissions from Mobile Sources](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P10199ZN.TXT) | Fuel, distance, vehicle and direct-combustion method requirements |
| epa-ghg-hub-2025 | method_factor | [US EPA, Emission Factors for Greenhouse Gas Inventories, January 2025, Tables 2 and 4](https://www.epa.gov/system/files/documents/2025-01/ghg-emission-factors-hub-2025.pdf) | US fuel-volume CO2 and on-road CH4/N2O vehicle-distance factor bases, subject to route-specific applicability |
| eu-ilcd-general-lca-2010 | official_guidance | [European Commission Joint Research Centre, ILCD Handbook: General Guide for Life Cycle Assessment, Detailed Guidance, §7.9.2](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf) | Subdivision and physically supported attribution principles, used here within the collection-service boundary |
| uk-naei-road-emissions-2024 | official_guidance | [UK National Atmospheric Emissions Inventory, Road Transport Emission Factors for the 2024 NAEI, process methods](https://naei.energysecurity.gov.uk/sites/default/files/2026-04/2024_Road_Transport_Emission_Factor_Note.html) | Explains vehicle-specific activity matching, distinctions between hot and cold-start exhaust and abrasion, and conditional diesel catalyst and sulfur effects. National fleet-weighted factors do not establish the actual service route rates. |
| epa-heavy-road-2026 | method_factor | [US EPA, MOVES6 Heavy-Duty Onroad Exhaust Emission Rates, Table 1-1, §§2–5](https://www.epa.gov/system/files/documents/2026-09/420r26007.pdf) | Heavy-duty engine, controls and operating mode distinctions. Verify coverage of the actual local truck and powered lift or compactor separately. |
| epa-road-fuel-sulfur | method_factor | [US EPA, Fuel Effects on Exhaust Emissions from Onroad Vehicles in MOVES3, §9.7](https://www.epa.gov/sites/default/files/2020-11/documents/420r20016.pdf) | Documents gaseous sulfur dioxide measurement-factor activity basis and a separate sulfur partition. Verify grade and actual road duty before use. |
| epa-road-nox-basis | official_guidance | [US EPA, What pollutants are included in oxides of nitrogen in MOVES?](https://www.epa.gov/moves/what-pollutants-are-included-oxides-nitrogen-moves) | Clarifies aggregate NOx coverage and relationship to individually reported nitrogen compounds. Verify the actual conversion and coverage of the chosen model. |
| epa-road-wear-2026 | method_factor | [U.S. EPA, Overview of MOVES6, §§3.5–3.6](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf#page=18) | Separate airborne brake and tire wear and their activity and vehicle applicability. Confirm local model fit for the collection truck and duty. |
| rehrig-hdpe-rollout-cart | literature | [Rehrig Pacific, 65 Gallon EnviroCore Roll-Out Cart, Features & Benefits](https://www.rehrigpacific.com/waste-and-recycling/products/65-gallon-envirocore-roll-out-cart) | Manufacturer example of an HDPE collection cart with separately described parts. Verify the actual service cart, ownership and operating life. |
