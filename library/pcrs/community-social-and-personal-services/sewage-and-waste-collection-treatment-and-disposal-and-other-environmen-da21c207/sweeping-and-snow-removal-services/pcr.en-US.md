---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.sweeping-and-snow-removal-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Mechanical snow plowing on paved public-road lanes

## 1. Scope and Applicability

Apply this rule to mechanical blade plowing of specified paved public-road travel lanes in one declared route cohort during one snow event. The service provider mobilizes, plows snow to an agreed roadside placement within the road operation boundary, performs corrections, and documents the road authority's or delegated inspector's acceptance. The road authority retains control of the roadway. The handoff releases a documented lane condition and any remaining restrictions to the authority. The service transfers neither the road asset nor a quantity of snow to a customer.

The UNSD explanatory notes include snow ploughing and removal under CPC 3.0 94510. This rule covers a subset of that subclass. Street sweeping, gritting and salting, runway operations and roof or building clearance are outside this profile. Model independently commissioned snow loading, off-site hauling or treatment, pavement repair, and separate application of deicers or abrasives outside this service boundary. For a combined pass, use the actual activity records to separate effort and substantiate independent mechanical acceptance. Where either cannot be established, review the combined service outside this profile. The [canonical classification mapping](../../../../../classifications/mappings/cpc-3.0-to-pcr.yaml) records the accepted relation when available (`unsd-cpc3-notes-2025`).

Iowa DOT reports coverage in lane-miles and publishes service levels. Its sponsored field research documents how location, blade state, pass counts and application records can be joined, as well as unreliable telemetry and inconclusive blade-wear measurements. Use this as evidence for collection design. Use the local service order, event records and inspections for criteria and quantities (`iowa-dot-snow-operations`; `iowa-winter-avl-2020`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.sweeping-and-snow-removal-services |
| classification_refs | CPC 3.0 94510, narrower |
| covered_products | Mechanical plowing of declared paved public-road travel lanes in one snow event, to documented mechanical service acceptance |
| excluded_products | Sweeping, gritting, separate deicing, runway and roof clearance, separately commissioned off-site snow handling and pavement repair |
| representative_product | Accepted mechanical snow plowing service on paved public-road lanes |
| production_route | Dispatch and prepare → mobilize → plow and place snow roadside → verify and correct → accept and close the assignment |
| market_state | Completed lane service accepted by the road authority or its delegate, with no material sale |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Delivered mechanical plowing service for a specified paved public-road travel lane within the declared event and route cohort |
| How much | 1 km of distinct accepted lane length |
| How well | The agreed lane width or coverage, post-pass snow condition, disposition and any timing or access requirements are checked and accepted against the declared service specification |
| How long or cycle | One defined snow event and route cohort, from attributable mobilization through documented acceptance, including corrections and attributable return to close the assignment |
| reference_flow_link | reference_product |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted mechanical snow plowing service on paved public-road lanes |
| Reference flow property | Length `838aaa23-0117-11db-92e3-0800200c9a66` |
| Reference unit group | Units of length `838aaa22-0117-11db-92e3-0800200c9a66` |
| Reference unit | km |
| Required qualifiers | road authority and service provider and acceptance authority; route and event ID and time window; road and pavement class; lane IDs and direction with geometry revision and lane width or coverage; initial snow type and depth and road conditions; service level and acceptance thresholds and post-pass observations; release time and remaining restrictions; equipment and propulsion; roadside placement; shared travel and simultaneous-operation treatment; coverage of fuel and energy and blade and environmental release records |

Measure the accepted lane length along verified lane geometry, using lane, direction and linear extent, with partial segments counted only where independently delineated and accepted. Count each eligible interval once for the event. Vehicle kilometres, pass kilometres, the road centreline and the length of assigned but unaccepted lanes are different measures.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_lane_length` | reference_product | Length `838aaa23-0117-11db-92e3-0800200c9a66` | km | Match confirmed plowed lane intervals to signed acceptance by event, lane, direction and endpoints. Merge overlaps only within the same directional lane. Use verified geometry, record its version and positional uncertainty, and convert m to km by dividing by 1,000. Use the actually verified cleared lanes when one vehicle pass serves more than one lane. |
| `fuel_basis` | diesel fuel and exhaust calculations | Volume | L | Use calibrated counter evidence and a reconciled stock balance for the assignment. Distinguish supply from fuel actually burned and retain fuel grade and volume basis. If a provider or emission calculation needs mass, use matching measured or supplier-supported density at the documented temperature basis. |
| `edge_wear_basis` | consumed and retired steel cutting edges | Mass | kg | Match edge identity, usable wear, mass and service exposure. Compare repeatable readings from equivalent positions, and use measured mass or a validated geometry and material conversion. Keep the mass of retired pieces distinct from the wear removed during operation. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A registered snow event has affected specified paved travel lanes, and the authority issues an assignment with recorded starting snow and lane conditions. |
| starting_condition_role | The observed snowfall and roadway state qualify the delivered service. Map the extent and document the existing road, snow, and any pre-existing treatment as site conditions. |
| product_classification_scope | Mechanical plowing to roadside placement and documented mechanical acceptance for this route and event. |
| recursive_input_rule | Retain vehicle trips, corrective passes, partial fulfilment and linked subcontracted mechanical effort under the originating event and route. Include subcontracted effort once from its disaggregated activity evidence or verified service inventory. Preserve the unique accepted lane intervals across operators. |
| upstream_dataset_requirement | Identify delivered fuel and attributable depot electricity by actual fuel specification, delivery context, electricity supply and period. Link cutting-edge production and actual residual destinations where within study coverage. Declare vehicle, depot, implement manufacture and maintenance coverage and quantify material attributable contributions or disclose gaps. |
| disclosure | Record responsibility for inspection and acceptance, disposition of snow, any separate application or onward haul, the assigned and qualified lane extent, and the scope of shared activity, support and emission estimates. |

### Operations and handoff

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_event` | route mobilisation and closure | Link the service order and first attributable preparation to the event. Include preparation, movement to site, plowing, repositioning, attributable idling, corrections, inspection and return or onward travel needed to close the assignment. Document the release time and any closure, suspended work or outstanding segments. Separate other event and route work. | `iowa-dot-snow-operations`; `iowa-winter-avl-2020` |
| `boundary_acceptance` | lane condition handoff | Preserve the local criterion in force for the service order and match each accepted extent to evidence of plowing and the required post-pass checks. Obtain a dated authority or delegated decision for the interval. Record rejected and pending extents separately. Establish a new event ID only under the declared event definition. | `unsd-cpc3-notes-2025`; `iowa-dot-snow-operations`; `iowa-winter-avl-2020` |
| `boundary_separate_work` | combined activity and roadside disposition | Record roadside snow placement as an operating condition and log any incident, contaminant observation or handoff. Identify separately provided treatment, cleanup or haul at the first actual transfer point and record material quantities only where crossing a defined boundary and supported by measurement. Segregate chemical product, equipment duty and associated releases from plowing on combined passes. | `unsd-cpc3-notes-2025`; `iowa-winter-avl-2020`; `eu-ilcd-general-lca-2010` |
| `boundary_engine_coverage` | powered plowing, equipment and procured coverage | Identify the road vehicle and actual power source of each blade or implement. Where an attachment uses the same engine, include its supported load within that engine's duty once. Use separate independent-engine or electrical supply records only where the power source and included work are evidenced. Exclude separate blowing, loading, treatment or hauling. Use a compatible full-use provider inventory or account directly for the same underlying energy and releases. In a direct model link supply-only fuel, with distinct coverage for contracted work and disclosed exclusions. | `iowa-dot-winter-equipment`; `iowa-winter-avl-2020`; `epa-mobile-ghg` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| mechanical_plowing | Event dispatch, mechanical plowing and lane acceptance | required | Same declared route and snow event, from attributable preparation through assignment closure | foreground | reference_product |

Record dispatch, passes and support as activities of this process. Represent electricity drawn at another verified supply point and any other actual fuel, cutting-edge material, off-site residual and identified elementary release as a separate specific exchange with its own evidence. Use supplied-site data or disclose missing coverage. Field references provide no transferable numerical range for fuel, edge wear, pass counts, emissions or snow-removal performance for this profile.

### Process: Event dispatch, mechanical plowing and lane acceptance (`mechanical_plowing`)

#### Inputs

##### Product flows

###### Diesel consumed by the plowing equipment (`plow_diesel`)

Use for grade-matched automotive diesel supplied for the event's directly modelled plow vehicle duty, including failed passes, repositioning, idle and return time where attributable. Reconcile stocks, actual burn and documented attributable unburned losses. Identify nonmatching blends and fuels for independently powered units separately when present.

- Selected flow: Automotive diesel fuel for the snowplow
- Flow property / unit: Volume / L
- Amount rule: Attributed grade-matched diesel supply in L / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 km reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `iowa-winter-avl-2020`; `eu-ilcd-general-lca-2010`

###### Purchased power used for depot support (`depot_electricity`)

Include applicable event-attributable depot power for equipment preparation or vehicle charging, measured or physically attributed and reconciled to the supply meter. Identify the supply location, voltage and provider. Report absence when verified.

- Selected flow: Purchased grid electricity delivered to the snowplow depot
- Flow property / unit: Energy / kWh
- Amount rule: Attributed grid electricity in kWh / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 km reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eu-ilcd-general-lca-2010`

###### Allocated replacement cutting edge (`steel_cutting_edge`)

Use this row for a replaceable steel edge. Use actual part evidence and allocate its provision across supported use. If a part has another material, identify its own product row. Record a documented abnormal damage or replacement against its cause and avoid duplicating wear already apportioned.

- Selected flow: Steel replacement cutting edge for the snowplow blade
- Flow property / unit: Mass / kg
- Amount rule: Attributed new steel cutting edge supply in kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 km reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `iowa-winter-avl-2020`; `eu-ilcd-general-lca-2010`

#### Outputs

##### Product flows

###### Accepted road-lane snow plowing service (`reference_product`)

Delivered as documented acceptance of the eligible length. Record snow placement and any material transfers separately from service quantity.

- Selected flow: Accepted mechanical snow plowing service on paved public-road lanes
- Flow property / unit: Length / km
- Amount rule: 1 km
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 km reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`; `iowa-dot-snow-operations`; `iowa-winter-avl-2020`

##### Waste flows

###### Retired steel edge pieces at the waste handoff (`retired_steel_edge`)

Record measured steel edge pieces leaving depot custody, and document their actual receiver and disposition. Preserve spent edges held in stock until handoff, with traceability to origin or the same supported use share. Wear missing from the retired part is not scrap shipped or evidence of a particular environmental release.

- Selected flow: Scrap steel from retired snowplow cutting edges
- Flow property / unit: Mass / kg
- Amount rule: Attributed transferred steel edge scrap in kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 km reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `iowa-winter-avl-2020`; `eu-ilcd-general-lca-2010`

##### Elementary flows

###### Fossil carbon dioxide in exhaust (`exhaust_fossil_co2`)

Use a measured mass or an applicable, documented calculation for actual fossil fuel consumed. Record factor source, species, fossil fraction, fuel basis and method coverage. Keep the foreground exhaust separate from upstream fuel production and avoid double counting a supply dataset that already includes the same combustion.

- Selected flow: Fossil carbon dioxide to air from snowplow combustion
- Flow property / unit: Mass / kg
- Amount rule: Attributed emitted fossil carbon dioxide in kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 km reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eu-ilcd-general-lca-2010`

###### Biogenic carbon dioxide from mechanical plowing exhaust to air (`plow_exhaust_biogenic_co2`)

Use for the evidenced biogenic exhaust fraction only. Require the actual fuel blend and documented biogenic carbon basis. Balance fossil and biogenic fractions to the same total CO2 using disjoint carbon amounts.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Same-event attributable emitted mass divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 km reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_plow_engine_exhaust`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`

###### Methane from mechanical plowing exhaust to air (`plow_exhaust_ch4`)

Use source-specific CH4 measurement or an activity and factor matched to the actual engine, fuel and operating mode. Keep exhaust distinct from any noncombustion release.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Same-event attributable emitted mass divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 km reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_plow_engine_exhaust`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`

###### Nitrous oxide from mechanical plowing exhaust to air (`plow_exhaust_n2o`)

Use source-specific N2O measurement or a matched factor and activity explicitly covering this engine and duty. MOVES nonroad results do not include N2O. Keep an uncovered amount unresolved.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Same-event attributable emitted mass divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 km reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_plow_engine_exhaust`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`; `epa-moves6-overview-2026`

###### Carbon monoxide from mechanical plowing exhaust to air (`plow_exhaust_co`)

Use pollutant-specific exhaust evidence covering the actual engine controls, cold or warm state, and load. Keep measurements of other CO sources separate.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Same-event attributable emitted mass divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 km reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_plow_engine_exhaust`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`

###### Nitrogen oxides expressed as nitrogen dioxide from mechanical plowing exhaust to air (`plow_exhaust_nox`)

Use only for an aggregate exhaust result with a documented compatible NO2-equivalent mass basis. Do not substitute it for released NO2 alone, or sum it with NO or NO2 amounts covering the same exhaust. Where reporting individual species, use measured or validated separate species and disjoint coverage.

- Selected flow: Nitrogen oxides expressed as nitrogen dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Same-event attributable emitted mass divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 km reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_plow_engine_exhaust`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`

###### Sulfur dioxide from mechanical plowing exhaust to air (`plow_exhaust_so2`)

Use measured SO2 or a matched method with the actual fuel sulfur and documented sulfur conversion and control coverage. A fuel purchase or limit does not establish SO2 released.

- Selected flow: Sulfur dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Same-event attributable emitted mass divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 km reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_plow_engine_exhaust`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`

###### Exhaust particulate matter no larger than 2.5 micrometres from mechanical plowing exhaust to air (`plow_exhaust_pm25`)

Use only the measured or modeled exhaust PM2.5 fraction on the method's compatible aerodynamic cut and filterable or condensable basis. Record aftertreatment and regeneration where relevant. Exclude abrasion and resuspension. Do not sum overlapping particle size fractions or count separately reported constituents twice.

- Selected flow: Exhaust particulate matter no larger than 2.5 micrometres to air
- Flow property / unit: Mass / kg
- Amount rule: Same-event attributable emitted mass divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 km reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_plow_engine_exhaust`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_shared_activity` | vehicles, work and depot inputs | Assign measured dedicated vehicle and depot use directly. For shared work, distinguish event, route and plowing, idle, relocation and other-service intervals. Where splitting a shared interval requires an estimate, document a causal driver such as engine work by task or measured demand and occupied time for comparable duty. Reconcile directly assigned, attributed, other-use and unassigned resources to the original records. Report unassigned resources and sensitivity. | `iowa-winter-avl-2020`; `eu-ilcd-general-lca-2010` |
| `allocate_tool_use` | cutting edges and end-of-use scrap | Use traceable part life and wear over actual duties. Assign that life share of the part supply and eventual delivered scrap to covered services, recording in-use and removed stock separately. Assign evidenced incident damage to the responsible activity. Keep unsupported wear or end fate as a coverage gap. | `iowa-winter-avl-2020`; `eu-ilcd-general-lca-2010` |
| `allocate_service_and_fates` | service, roadside snow and residual handoffs | Attribute all in-scope effort for the event cohort, including corrections and unsuccessful attempts, to the service. Keep roadside snow placement and spent parts in their physical ledgers. If an independently supplied material function exists, substantiate subdivision outside this profile. Keep application, hauling, treatment and any downstream credits out of the plowing inventory. | `unsd-cpc3-notes-2025`; `eu-ilcd-general-lca-2010` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use the standalone ledgers below to substantiate the local inventory and acceptance before binding native exchanges.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_event_lanes` | mechanical_plowing | event, lane and release ledger | service order, geometry, weather and inspection records | event and route IDs, time window, geometry version, direction, lane ID and endpoints, width, snow depth and type, pavement state, local criterion, inspection, accepted extent and time, reviewer, exceptions | Check referenced lane geometry against the dispatch and field records. Match intervals to condition observations and authority or delegate acceptance. Resolve multipart intervals, gaps and overlaps. | m, km, time and condition observations | at event start, each inspection and closure | whole event through the final cohort decision | declared route and specified paved travel lanes | Union eligible accepted intervals within each lane and direction; sum their verified lengths | Versioned geometry, reconciled plow ledger, inspection record and dated acceptance |
| `cp_vehicle_duty` | mechanical_plowing | movement and duty ledger | dispatch, automatic vehicle location and operator records | event, route, vehicle, timestamp, location, plow and wing state, duty code, odometer, idle, chemical spreader state, trip endpoints, exceptions and time-source checks | Join timestamped records by vehicle and event. Validate blade sensor and lane assignment against work logs or inspection. Retain unmatched pings and other-service activity. | km, minutes and duty state | each captured interval and pass | preparation through attributable assignment return or release | yard, access route and serviced lanes | Sum all attributable actual duty intervals; tag rework, deadhead and combined work without increasing accepted length | Synchronized unit records, operator or supervisor confirmations, scoped missing-data log |
| `cp_energy` | mechanical_plowing | fuel and electricity ledger | calibrated counter, tank reconciliation and electricity meter records | vehicle or meter ID, fuel identity and receipts, tank or counter opening and close, fuel issues and returns, depot readings, supply boundary, correction, shared load and activity driver | Reconcile fuel consumption against independent issue or tank evidence and meter electricity where applicable. Align records to event and duty time and document allocation inputs. | L, kWh and time | each duty interval available and each issue or meter window | same event and any enclosing reconciled meter window | vehicles and attributable depot loads | Total direct and evidenced shared energy amounts by each carrier and retain other-use and unknown amounts | Meter checks, supplier records, logs and reconciled event totals |
| `cp_edges_fates` | mechanical_plowing | parts, wear and residual ledger | work orders, measurements, stock and transfer records | edge ID, material, mass or geometry, install and removal times, wear positions, incident, blade engagement by duty, stocks, gross and tare, disposition and receiver, snow placement and any actual boundary transfer | Match inspections and weights across the same part life and distinguish removed steel from observed wear. Trace transferred waste to outlet evidence while retaining held stock. | kg, length readings, time and location | at installation, each available inspection and each removal or shipment | event within traceable part life and any later handoff | vehicles, roadside placement and depot storage or outlet | Assign supported part life shares and independently reconcile measured residual stock and outlet. Preserve unquantified losses. | Part specification, traceable measurement, maintenance and transport or waste records |
| `cp_releases` | mechanical_plowing | exhaust and other environmental release ledger | instrument records or documented site calculation | event, vehicle, duty, fuel basis, pollutant, compartment, measured quantity or factor and version, coverage, separate applications and existing contamination | Use actual measurement or a documented applicable calculation, and verify source attribution. For other material releases identify the substance, receiving compartment and observed quantity or supported calculation. | kg by substance | each measured or modelled episode | same event and attributable activities | exhaust and documented actual release locations | Sum by individual substance and compartment after boundary and overlap checks | Instrument QA or traceable factor and activity evidence; separate observed absence and missing coverage |
| `cp_plow_engine_exhaust` | mechanical_plowing | Engine modes, fuel supply and direct exhaust | Matched vehicle and engine activity, fuel reconciliation and exhaust evidence | event, lane and vehicle keys, power source and class, engine model year/rating, actual control and regeneration state, fuel grade, sulfur and biofraction, temperature, soak time, starts, idle and travel, loaded blade and wing state, attachment/PTO load, independent unit or electricity, spreader state, engine work/time and trip endpoints, fuel meters and stock/return/loss records, source outlet, pollutant or particle cut, conversion basis and uncertainty | Match source activity to AVL, operator logs, accepted route and actual power. Distinguish relocation, cold or warmed starts, blade-loaded running, idle and corrective work. Link any independently powered unit to a documented included blade operation. Isolate chemical-spreading load from a shared powered interval using measured work or another physically supported split. Verify both controls and actual fuel or compatible test data. Identify missing intervals without using accepted lane-km as an exhaust activity proxy. | L, kg by fuel or pollutant, km, h, starts and compatible work units | each event phase or matched duty and control interval | preparation through attributable assignment return or release and separately identified rework | declared depot, access and plowed lanes; actual equipment outlets | per 1 km reference flow | route and weather records, synchronized devices, source tests or model assignment, fuel documentation and method coverage |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `unique_accepted_length` | reference_product | Q equals the sum in km of lengths of the union of eligible accepted intervals for each lane and direction in the declared event and route. Convert metres to km once. Require a positive Q. Remove repeat coverage, voids, rejected and unverified extent from Q while retaining in-scope effort. | cp_event_lanes, cp_vehicle_duty, verified geometry and matched acceptance | Positive Q in km of distinct accepted lane length | `iowa-dot-snow-operations`; `iowa-winter-avl-2020` |
| `resource_reconciliation` | plow_diesel, depot_electricity | Reconcile opening usable fuel plus receipts against closing usable fuel, returns and other external transfers, measured burn, evidenced unburned losses and unresolved balance by engine and grade. Internal transfers cancel. Determine event fuel supply as attributable burn plus independently documented attributable unburned loss once, excluding any usable fuel returned or carried. Use burn alone for any fuel-based exhaust factor and verify that the counter measures net burn rather than supply or circulation. Identify the actual fate of noncombustion loss separately. For purchased electricity reconcile and attribute disjoint meter amounts. Keep other events, applications and unsupported shares separate. | cp_vehicle_duty, cp_energy, cp_plow_engine_exhaust, matched fuel and electricity supply records | Cohort supplied and actually burned fuel in L, separately recorded losses and actual fates, and depot electricity in kWh | `iowa-winter-avl-2020`; `eu-ilcd-general-lca-2010` |
| `edge_reconciliation` | steel_cutting_edge, retired_steel_edge | Use evidenced event wear divided by evidenced lifetime wear for a representative portion of the same edge's service life, then apply the share to part supply and measured eventually transferred scrap. A blade-engaged exposure proxy requires observed comparable wear by surface and duty. Assign documented incident loss once and reconcile assigned, other-use and unsupported shares plus in-use and retired stocks. Estimate neither release mass nor receiving compartment from blade mass loss alone. Record environmental wear or snow-related release only with separately demonstrated causal mass and compartment, distinct from measured scrap. | cp_edges_fates, cp_vehicle_duty, calibrated or verified part measurements and outlet weights | Attributed part supply and transferred scrap in kg, plus missing coverage | `iowa-winter-avl-2020`; `eu-ilcd-general-lca-2010` |
| `calc_event_engine_exhaust` | directly modelled exhaust | For each engine and disjoint event interval use representative measured mass, mass concentration times compatible gas volume, or the actual work, fuel burn, time, distance or starts multiplied by a factor supported for its stated basis. Match vehicle class, technology or separate engine type, model year, fuel, speed/load, start temperature and controls. Use a cold start only for the verified start and compatible soak state. Confirm that running or idle factors represent blade or auxiliary load before assigning plowing emissions. Use disjoint evidence by species, source and period. A nonroad model requires an independently verified nonroad category and activity. Assign eligible activity before event normalization, excluding separately modelled application and provider coverage. | cp_plow_engine_exhaust, cp_vehicle_duty, cp_releases, resource_reconciliation | kg by actual exhaust pollutant and source before Q normalization | `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`; `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust` |
| `fossil_exhaust` | exhaust_fossil_co2 | Apply the matched direct engine exhaust method to fossil CO2 using measured mass with documented source attribution or actual burn and fuel carbon origin on the same factor basis. Reconcile fossil and any biogenic fractions once to total CO2, using the actual documented fuel or blend. | calc_event_engine_exhaust, cp_plow_engine_exhaust and measurement or verified fossil carbon basis | Fossil carbon dioxide to air in kg | `eu-ilcd-general-lca-2010` |
| `normalize_event_inventory` | all foreground inventory rows | Divide each attributed non-reference exchange total by Q once. Include the numerator effort for repeat passes, repositioning, failed work, idle and attributable support. Keep separately modelled operations and any unidentified contributions in the reconciliation ledger. | Positive Q and reconciled exchange and scope evidence | Each exchange per 1 km reference flow | `iowa-winter-avl-2020`; `eu-ilcd-general-lca-2010` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_lane_acceptance` | route, event and reference length | Bind every included lane interval to the service order, documented plowing, the versioned geometry, post-pass observations and authorized acceptance. Record actual local criteria and time stamps. Flag missing or ambiguous lane evidence and document any positional correction. | Unique interval identifiers, reference geometry, service checks and acceptance with time and authority |
| `dq_activity_coverage` | activity and numerator | Reconcile the entire event activity and comparable measurement windows, including unaccepted effort. Check blade state and clocks, disclose any support or combined-duty allocation, and hold data with material unresolved activity. Record observed conditions and limitations on representativeness. | Dispatch, operator or inspection corroboration, telemetry QA, meters, shared-use reconciliation and gap log |
| `dq_edge_and_releases` | wear, scrap, exhaust and any additional release | Document the edge measurement basis, related stock and actual transfer. Require supported substance and compartment attribution for releases, with measurement and factor coverage disclosed. Quantify only supported amounts and distinguish verified absence from missing measurements. | Edge inspections, transfer receipts, pollutant measurement, factor documentation and attribution checks |
| `dq_native_binding` | study exchange and provider identities | Verify the native service flow and Length compatibility, each included atomic exchange and relevant provider or environmental compartment before interoperable dataset release. Keep an unresolved exchange unbound until supported. | Native flow and unit records, measurement basis, supplier or receiver documentation and LCI evidence |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | route and cohort eligibility | Require a declared snow event, paved public-road travel lanes, mechanical acceptance and roadside placement. Confirm a matching service order and accountable provider and receiver. Review, and exclude from this profile, services with no substantiated independent mechanical acceptance or unresolved material shares of separate treatments. | `unsd-cpc3-notes-2025`; `iowa-dot-snow-operations` |
| `validate_denominator` | reference length | Independently reproduce Q from accepted directional lane geometry. Match each accepted extent to the event and authority decision, reconcile the assigned, accepted and excluded extents, and check units and unmerged overlaps. Fail the normalized dataset if Q is absent, nonpositive or untraceable. | `iowa-dot-snow-operations`; `iowa-winter-avl-2020` |
| `validate_numerator` | fuel, electricity, parts and releases | Reconcile underlying duty and quantity records against the same event boundaries and confirm non-overlapping allocation. Review unresolved discrepancies against documented instrument and activity uncertainty. Verify transferred residuals and report coverage gaps for any material release, maintenance or separate service that cannot be attributed. | `iowa-winter-avl-2020`; `eu-ilcd-general-lca-2010` |
| `validate_use` | dataset claims | Hold interoperable release for missing material activity, acceptance or native binding. Use the profile only with compatible snow conditions, lane definitions and acceptance criteria. Treat it as inventory for plowing and ground further claims about safety, access or environmental outcomes in separate evidence. | `iowa-dot-snow-operations`; `iowa-winter-avl-2020`; `eu-ilcd-general-lca-2010` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Event-specific unit-process inventory for mechanical plowing, quantified per accepted lane km |
| allowed_use | Match road surface, service level, starting and accepted snow condition, equipment, placement and evidence coverage to the intended study |
| excluded_use | Whole-season winter maintenance, combined treatment lacking separation, unpaved roads, runway or roof snow work, snow-haul inventory and safety or access outcome claims |
| required_metadata | Authority, provider, region, route, event, lane geometry and conditions, release criterion and coverage, documented acceptance, equipment, activity and residue boundaries, Q calculation and data period |
| required_quality_disclosure | Measurement and factor coverage, separate-operation attribution, unassigned quantities, geographical and event representativeness, infrastructure and provider coverage, verified native links and residual uncertainty |
| update_trigger | Change of service criterion, lane network, event attribution, placement, equipment or fuel/energy supply, measurement process, or material inventory coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF p. 517](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Scope of the sweeping and snow removal subclass, including ploughing and marked distinctions with other activities in the subclass |
| iowa-dot-snow-operations | official_guidance | [Iowa Department of Transportation, Snow Removal Operations](https://iowadot.gov/modes-travel/roads-highways/maintenance/winter-operations/snow-removal-operations) | Operational context for lane length, route assignment, service levels and local conditions |
| iowa-winter-avl-2020 | literature | [Hawkins et al., Winter Operations Decision Support Tools for the Iowa DOT Maintenance Bureau, InTrans 17-616, 2020, chapters 2–3](https://rosap.ntl.bts.gov/view/dot/55767) | Field evidence on route geometry, automatic vehicle location, plow states, spreader records and limitations of blade-wear and pass data |
| eu-ilcd-general-lca-2010 | official_guidance | [European Commission Joint Research Centre, ILCD Handbook, Detailed Guidance, 2010, §§7.4 and 7.9](https://publications.jrc.ec.europa.eu/repository/bitstream/JRC48157/ilcd_handbook-general_guide_for_lca-detailed_guidance_12march2010_isbn_fin.pdf) | Inventory boundary and subdivision, physical allocation, attributable flows and separate downstream handling |
| ipcc-mobile-combustion-2006 | official_guidance | [2006 IPCC Guidelines, Volume 2, Chapter 3, §§3.2.1 and 3.3.1](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | Road and nonroad GHG methods, by actual source and activity basis. No default factor is selected by this PCR. |
| epa-mobile-ghg | official_guidance | [U.S. EPA, Direct Emissions from Mobile Combustion Sources, §§2.1–2.4 and 4](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Road and nonroad CO2, CH4 and N2O methods, biogenic carbon and measured activity, and reconciliation of fuel purchases versus combustion. |
| epa-moves6-overview-2026 | method_factor | [U.S. EPA, Overview of MOVES6, EPA-420-R-26-005, Table 1-1 and §§3.1–3.3, 4.1](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | Pollutant coverage by model and source, and separate running, start and idle modes. Nonroad N2O requires other compatible evidence. No local rates are transferred. |
| epa-nonroad-ci-exhaust | method_factor | [U.S. EPA, Exhaust and Crankcase Emission Factors for Nonroad Compression-Ignition Engines in MOVES3.0.2, §§2 and 4–6](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | Documents nonroad engine power, model year, control, modeled pollutants and activity basis. Use any factor only when applicability and version are demonstrated. |
| iowa-dot-winter-equipment | official_guidance | [Iowa DOT, Equipment for Winter Storms, vehicle and attachment descriptions](https://iowadot.gov/modes-travel/roads-highways/maintenance/winter-operations/equipment-winter-storms) | Shows actual plow truck blade/wing and spreader configurations and distinct winter machines. Does not show which equipment operated during the modeled event. |
