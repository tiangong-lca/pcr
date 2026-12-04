---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.general-waste-collection-services-other
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Scheduled mixed residual waste collection from shops and offices

## 1. Scope and Applicability

Apply this rule to recurring paid collection of one declared non-hazardous mixed general residual stream set out in bins at ordinary non-residential retail and office premises. The collection operator takes custody at the enrolled bin and delivers the waste in a diesel collection vehicle to its first authorized receiving gate. The service is complete when the receiver confirms the accepted handoff against the gate weighing record. A contract may bundle collection with other services if its eligible collection schedule, custody and resources through this gate are separately evidenced.

CPC 3.0 places regular and flexible general waste collection from non-residential locations in 94239. This PCR covers the scheduled bin route for a defined set of premises within that subclass. The Crawley award documents contracted bin collection from commercial sites. SUEZ advertises commercial collection in Crawley, and its supermarket case identifies existing general waste schedules alongside separate food waste and dry recycling streams. Doncaster reports SUEZ general waste collection under commercial agreements for council buildings and separate household, street and food services. Surrey records office general waste bins during its former SUEZ collection contract. These examples establish a service route. The study must identify its own enrolled premises, actual stream, vehicles and receiver. A local label such as mixed municipal waste (20 03 01 in the SUEZ guide) describes a waste stream. Identify the generator's premises from the contract and pickup roster.

Exclude household and other residential general collection (94231), dedicated non-residential recycling (94229), separately collected food waste, hazardous or clinical collection, street sweeping and litter collection, bulky one-off pickups, industrial production residues, and the residential share of any mixed-use premises. Exclude waste generation and on-premises storage before set-out, and downstream waste preparation, storage, consolidation, sorting, onward haul, recovery and disposal after first acceptance. A shared address qualifies only where separately identified retail or office bins and weighed loads support the recorded non-residential share.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.general-waste-collection-services-other |
| classification_refs | CPC 3.0 94239, General waste collection services, other. This rule covers a narrower scheduled commercial subset. |
| covered_products | Paid scheduled mixed residual waste bin collection service for ordinary non-residential shops and offices through first authorized weighed receipt. |
| excluded_products | Residential, street, dedicated recyclable, food-only, hazardous and clinical collections, and storage, sorting, treatment and disposal after receipt. |
| representative_product | One mass-based service output for eligible customer waste accepted at the first receiver. |
| production_route | Scheduled bin lift and vehicle compaction, route haul, and documented receiver acceptance with matched weighing. |
| market_state | Under a collection agreement with an identified customer, operator and authorized first receiver. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed scheduled collection service for one declared ordinary commercial mixed residual waste stream. |
| How much | 1 kg of net eligible customer waste as accepted and weighed at the first authorized receiving gate. |
| How well | The scheduled pickup is linked to a qualifying shop or office bin, a vehicle load, an in-scope waste description and a receiver's documented acceptance and custody. |
| How long or cycle | One completed pickup-to-receipt service cycle, normalized over a declared period containing matched route, gate and resource records. |
| reference_flow_link | `collection_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Scheduled mixed residual waste collection service from shops and offices |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | jurisdiction and reporting dates, enrolled premises types and commercial schedule, bin and vehicle configurations, declared waste description and local code where applicable, custody at pickup and first receipt, acceptance and tare method, route resource attribution and exceptions |

The kilogram measures the delivered collection function. Record the customer's spent material separately as a waste transfer, including when the operator and receiver belong to the same company. The Mass property and kilogram group support the measurement basis. A compatible Tiangong service flow requires its own identity verification.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | Reference service output | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use net accepted mass as received. Match actual gross and tare for the same load and equipment configuration or use traceable direct net weighing. Check that any changes in crew, equipment, fuel or other non-waste mass between the gross and tare records are reconciled. |
| `stream_mass` | Eligible share of a receiving ticket | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Subtract separately established ineligible, rejected and operator-added masses only if they are still included in the ticket net. Preserve customer liners already part of the eligible stream. Keep reusable containers and non-waste vehicle contents out of net waste mass. |
| `source_mass_units` | Weighing records and mass-based inventory | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Convert 1 t to 1,000 kg. Preserve original units, instrument resolution and timestamps. Keep the as-received moisture basis. Nominal bin volume, fill ratings, assumed densities and scheduled lift counts cannot substitute for weighed accepted mass. |
| `route_fuel_mass` | Diesel consumption measured in litres | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use the documented density at the recorded volume basis, including any temperature correction already applied by the supplier or meter. Preserve the native litre reading and fuel-grade and density evidence. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Eligible mixed residual material already set out in identified reusable bins at contracted retail and office pickup points. |
| starting_condition_role | The customer's waste, transferred into operator custody when loaded for the scheduled service. |
| product_classification_scope | Regular fee-based collection of one declared non-hazardous commercial residual waste stream. |
| recursive_input_rule | Treat the customer waste as a separate physical transfer. Do not put another instance of this collection service upstream of the same pickup, load or transport leg. |
| upstream_dataset_requirement | Link compatible upstream supply for the measured fuel and operator input materials. If a separately metered collection leg is supplied by a contractor, use its foreground data on the same boundary. |
| disclosure | Identify customer, operator and receiver roles, dispatch and closing legs, service provision of bins and consumables, weighing gate, exclusion of later facility operations, and any unresolved inputs or exceptions. |

### Collection boundary rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `dispatch_and_pickup` | In-scope service cycle | Include attributable positioning from dispatch, scheduled stop activity, lifting, compaction and between-stop and loaded travel. Count idling, waiting and lift/compactor loads on the same vehicle energy boundary. Link actual failed stops and repeat visits to the scheduled round. | `unsd-cpc-2025`, `suez-retail-schedule`, `uk-cma-ci-collection-2022` |
| `first_accepted_gate` | Receiver handoff | Include receipt checks and activity needed to release the load into receiver custody. Measure the load accepted at the first authorized gate, including final paired weighing after tipping when that establishes tare. Exclude facility electricity, stockpiling, sorting, reloading, treatment and disposal after handoff. A refusal or quarantine pending receipt is not an acceptance. | `ea-waste-intake-2023`, `defra-waste-duty` |
| `return_and_exceptions` | Service travel and exceptions | Attribute the documented empty closing leg to the scheduled cycle when it is caused by that cycle. Separate movements to another service or later receiver operations. Count a rejected load only once, if subsequently accepted at its first authorized receiving gate and traceable to the same cohort. Retain actual travel, idle fuel and return attributable to all attempts, including unsuccessful ones. | `defra-waste-duty`, `ea-waste-intake-2023` |
| `operator_inputs` | Operator-supplied consumables and assets | Count consumables actually used for collection and immediate cleanup. Report their documented fate. Customer bins already at set-out are existing site assets. For route-dedicated provider bins or vehicle capital, document ownership, actual stock, service life and allocation where included under the study's capital policy, and disclose any material omission. | `belfast-commercial-waste`, `suez-general-waste-2025` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `collection_delivery` | Scheduled bin collection and delivery to first accepted gate | required | Contracted non-residential roster, one declared residual stream and attributable diesel vehicle records with reconciled gate receipts. | Collection with custody transfer and release | `collection_service` |

### Process: Scheduled bin collection and delivery to first accepted gate (`collection_delivery`)

#### Inputs

##### Product flows

###### Road diesel fuel (`road_diesel`)

Include supplied grade-matched diesel attributable to directly modelled route movement, idling, and engine-powered lifting and compaction. Account for actual burn and documented attributable unburned losses separately, with compatible supply-only fuel background.

- Selected flow: Road diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Reconciled attributable supplied diesel from matched balances and duty records divided by eligible accepted net kilograms.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ipcc-mobile-combustion-2006`

###### Polyethylene waste sack (`polyethylene_sacks`)

Include the operator-issued polyethylene sack only when actually used in collection or immediate collection cleanup. Track unused returns and confirm the spent sack destination.

- Selected flow: Polyethylene waste sack
- Flow property / unit: Mass / kg
- Amount rule: Actual attributed sack mass from reconciled issue and return records divided by eligible accepted net kilograms.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `suez-general-waste-2025`

##### Waste flows

###### Non-hazardous mixed commercial residual waste (`collected_customer_waste`)

Record eligible customer residual waste actually taken into custody as received, including measured eligible waste subsequently refused at intake. Use direct pickup weighing or an equivalent weighed and reconciled balance of traced outcomes. Do not backfill missing mass from bin capacity.

- Selected flow: Non-hazardous mixed commercial residual waste
- Flow property / unit: Mass / kg
- Amount rule: Matched custody mass from weighed pickup or reconciled weighed transfers divided by eligible accepted net kilograms.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `defra-waste-duty`

#### Outputs

##### Product flows

###### Scheduled mixed residual waste collection service from shops and offices (`collection_service`)

The product of the operation is the completed collection service quantified by the eligible customer waste accepted at the first authorized receiving gate.

- Selected flow: Scheduled mixed residual waste collection service from shops and offices
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-2025`

##### Waste flows

###### Non-hazardous mixed commercial residual waste (`accepted_customer_waste`)

Track the accepted customer stream separately from the collection product and any operator sack discarded into the same load. The authorized first recipient takes custody at the gate.

- Selected flow: Non-hazardous mixed commercial residual waste
- Flow property / unit: Mass / kg
- Amount rule: Net eligible customer waste accepted from the matched cohort divided by the same eligible accepted net kilograms.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-waste-intake-2023`

###### Non-hazardous mixed commercial residual waste (`nonaccepted_customer_waste`)

Include non-hazardous customer waste already taken into custody and physically returned or diverted outside the qualifying first acceptance. Assign a recorded actual destination. Separate materials found to be a different stream, and track unresolved losses in the exception ledger.

- Selected flow: Non-hazardous mixed commercial residual waste
- Flow property / unit: Mass / kg
- Amount rule: Observed net mass of customer waste transferred or returned after exception divided by eligible accepted net kilograms.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-waste-intake-2023`

###### Discarded polyethylene waste sack (`discarded_sacks`)

Record the operator sack only where actually discarded and identify its recorded destination. If discarded into the accepted load, count its physical mass once in this row and deduct it from the eligible customer fraction of the gate net.

- Selected flow: Discarded polyethylene waste sack
- Flow property / unit: Mass / kg
- Amount rule: Attributed discarded sack mass by evidenced destination divided by eligible accepted net kilograms.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `defra-waste-duty`

##### Elementary flows

###### Fossil carbon dioxide to air (`fossil_carbon_dioxide`)

Record fossil carbon dioxide from the in-boundary vehicle and account for the fossil share of the actual fuel.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable fossil carbon dioxide calculated from matching activity and factor or verified direct release.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ipcc-mobile-combustion-2006`

###### Biogenic carbon dioxide to air (`biogenic_carbon_dioxide`)

Record the biogenic contribution separately when a documented blend has biogenic carbon. Verify the supplier grade and carbon basis.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable biogenic carbon dioxide calculated from matching activity and factor or verified direct release.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ipcc-mobile-combustion-2006`

###### Methane to air (`combustion_methane`)

Record methane from the attributable vehicle duty. Resolve any required origin distinction before establishing separate native identities.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable methane calculated from matching activity and factor or verified direct release.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ipcc-mobile-combustion-2006`

###### Nitrous oxide to air (`nitrous_oxide`)

Record nitrous oxide from the attributable vehicle duty, taking account of the actual engine and exhaust-control technology.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable nitrous oxide calculated from matching activity and factor or verified direct release.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ipcc-mobile-combustion-2006`

Represent foreground inventory for the reference service at the as-received basis. Report any other material site-specific input, direct emission or residual as a separate verified exchange. These records provide no transferable numerical ranges for fuel, consumables, collection density, rejection rates or emissions.

###### Carbon monoxide from collection vehicle exhaust to air (`collection_exhaust_co`)

Use pollutant-specific exhaust evidence covering the actual engine controls, cold or warm state, and load. Keep measurements of other CO sources separate.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass divided by eligible accepted net kilograms.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_emissions`
- Sources: `epa-moves6-overview-2026`; `epa-refuse-vehicle-duty`

###### Nitrogen oxides expressed as nitrogen dioxide from collection vehicle exhaust to air (`collection_exhaust_nox`)

Use only for an aggregate exhaust result with a documented compatible NO2-equivalent mass basis. Do not substitute it for released NO2 alone, or sum it with NO or NO2 amounts covering the same exhaust. Where reporting individual species, use measured or validated separate species and disjoint coverage.

- Selected flow: Nitrogen oxides expressed as nitrogen dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass divided by eligible accepted net kilograms.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_emissions`
- Sources: `epa-moves6-overview-2026`; `epa-refuse-vehicle-duty`

###### Sulfur dioxide from collection vehicle exhaust to air (`collection_exhaust_so2`)

Use measured SO2 or a matched method with the actual fuel sulfur and documented sulfur conversion and control coverage. A fuel purchase or limit does not establish SO2 released.

- Selected flow: Sulfur dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass divided by eligible accepted net kilograms.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_emissions`
- Sources: `epa-moves6-overview-2026`; `epa-mobile-ghg`

###### Exhaust particulate matter no larger than 2.5 micrometres from collection vehicle exhaust to air (`collection_exhaust_pm25`)

Use only the measured or modeled exhaust PM2.5 fraction on the method's compatible aerodynamic cut and filterable or condensable basis. Record aftertreatment and regeneration where relevant. Exclude abrasion and resuspension. Do not sum overlapping particle size fractions or count separately reported constituents twice.

- Selected flow: Exhaust particulate matter no larger than 2.5 micrometres to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass divided by eligible accepted net kilograms.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_emissions`
- Sources: `epa-moves6-overview-2026`; `epa-refuse-vehicle-duty`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_first` | Multi-customer route and bundled collection contracts | Assign dedicated vehicle segments, lift activity and consumables directly using dispatch events, actual duty and stock records. For remaining shared movements or stop work apply a measured causal driver for that activity. Use measured duty or lift time for shared stop work and use observed payload-distance or attributable running time for shared haul where the driver reflects actual resource use. For each shared activity, multiply its recorded total by the eligible driver quantity divided by the driver total for all services sharing it. Reconcile the assigned shares to the activity total. Document uncertainty and test a defensible alternative for material shares. | `uk-cma-ci-collection-2022`, `suez-retail-schedule` |
| `weighed_stream_split` | Shared accepting ticket | Use logged calibrated bin or compartment weights, separate weighed unloads, or an equivalent observed mass split reconciled to the receiver net. Use a complete split with eligible, excluded, added and rejected portions and explain scale differences within documented resolution. The resource allocation driver does not establish an eligible mass split. Hold results with material unverified shares. | `defra-waste-duty`, `ea-waste-intake-2023` |
| `shared_failure_burdens` | Unserved or rejected scheduled events | Carry resource use for attributable unserved events and rejected intake in the scheduled cohort even where they yield zero kg. Allocate shared unsuccessful legs across the served schedules from actual resource drivers. Exclude documented unrelated detours and separately contracted corrective services, with their resources recorded separately. | `ea-waste-intake-2023`, `uk-cma-ci-collection-2022` |
| `no_transfer_credit` | Passed-through waste and downstream operations | The service is the sole reference output. Treat custodied waste and operator residues as distinct waste flows and record destination without assigning a co-product share or credit for the customer's waste or for later energy, recycling or disposal outcomes. | `unsd-cpc-2025`, `defra-waste-duty` |
| `no_duplicate_transport` | Vehicle operation and contracted collection legs | For a given segment choose the foreground fuel, upstream fuel production and direct emissions route, or a separately reconciled contractor process covering the same resources. Keep segment boundaries and scope of each factor explicit. Avoid duplicating use-phase emissions, lift fuel or tonne-kilometre transport for the same measured segment. | `uk-cma-ci-collection-2022`, `ipcc-mobile-combustion-2006` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_roster` | `collection_delivery` | Eligible pickup and attempt register | Contract, bin register and dispatch log | Contract and service schedule, coded premises type and bin ID, residual stream, planned and actual event IDs, dates, status, vehicle, load and custody references | Cross-check signed schedule with driver pickup, failed-stop, retry and change records. Preserve non-residential membership and identify excluded bins at mixed-use addresses. | event | Each scheduled and actual event | Full reporting window with late gate closures reconciled | Enrolled shops and offices and mixed route exclusion records | Join each attempt to its scheduled event and actual load and deduplicate retries. | Contract, roster, dispatch records and signed transfer information |
| `cp_gate` | `collection_delivery` | Accepted and excluded waste mass | Receiver ticket and acceptance ledger | Receiver and authorization, ticket ID, vehicle and load ID, gross and tare or direct net, original unit, scale ID and calibration, time, stream, custody state, rejections and weighed segment shares | Match each signed acceptance and calibrated weight to the load and route roster. For partial acceptance or a shared load, record independent weighed split and reconcile all portions to the receiver net. | kg | Each load and each revised or rejected ticket | Same reporting window and traced pending receipts | First authorized receiver and calibrated pickup or compartment scales where used | Sum net eligible accepted kilograms for unique accepted loads with documented split. | Scale inspection and tolerance, receipt trail, measured split records and rejection log |
| `cp_vehicle` | `collection_delivery` | Diesel and operating activity | Vehicle telemetry and tank and meter balance | Vehicle/engine and model year, leg and route ID, load and payload mass, distance and speed, stop and work timestamps, starts, idling, engine load, lift and compactor cycle and PTO, actual independent drive where evidenced, opening and closing fuel, issue and return, measured burn and loss fate, grade, sulfur, blend and applicable density | Reconcile route telemetry or net fuel measurements to fleet fuel balances. Tag shared stops and failed pickups, haul to first gate and covered closing legs. Distinguish travel and engine off, ordinary idle and loaded lift/compactor operation. Document what truck meter and route modes already cover before adding any independent auxiliary use. | kg, km, min | Each dispatch and leg, reconciled by vehicle and reporting period | Same routes, vehicles and service window as gate ledger | Fleet, contractor segments where used and relevant dispatch depot | per 1 kg reference flow | Fuel receipts, stock/tank logs, calibrated meter or telematics coverage and allocation worksheet |
| `cp_consumables` | `collection_delivery` | Operator polyethylene sacks and recorded fate | Stock issue and residue transfer record | Material and batch, issue and return weights, route ID, unused stock, disposed mass, accepted or other destination and transfer ID | Weigh or derive mass from verified actual count and batch unit mass. Reconcile issue minus return to consumption, including operator material added to a gate load or sent separately. | kg | Each issue or discard, reconciled over the window | Matched collection routes and linked disposal records | Dispatch depot, route and recorded receiving point | Assign actual consumption and destination per 1 kg reference flow. | Stock evidence, batch weight, waste transfer records and recipient acceptance |
| `cp_emissions` | `collection_delivery` | Route exhaust by species | Direct measurement or calculated operating record | Matched fuel burn/activity, grade and biogenic and sulfur basis, vehicle/engine family and year, actual controls including regeneration where relevant, duty and load, factor version, units and scope, species and size basis, measured post-control exhaust and matched gas flow, detection limits and receiving compartment | Pair each included duty with verified actual tailpipe measurements or an applicable factor. Document relevant sampling paths and coverage downstream of any controls. Distinguish observed absence, measurements below detection limits and missing results. Document outlet and basis for each reported constituent or allowed aggregate. | kg | Each homogeneous vehicle and duty cohort | Same cohort and eligible resource allocation as fuel | Collection, haul, gate approach and attributable closing duty | per 1 kg reference flow | Factor tables and version, duty data, conversion workbook or calibrated measurement |
| `cp_exceptions` | `collection_delivery` | Misses, diversions, material losses and refusals | Manifest reconciliation and incident records | Event, load and ticket links, exception and date, resulting measured mass or unresolved amount, extra journey and energy, custody and actual fate | Reconcile unmatched attempts, refusals, duplicate and corrected tickets, authorized rerouting, carry-over, spills and material retained after tipping to their measured outcome. | event, kg | Each exception and close-out | Same cohort including traced late outcomes | Service stops, collection vehicle and first gate or exception destination | Classify mass accepted on the first qualifying handoff and separately reconcile amounts returned, diverted or unresolved, with associated burdens retained. | Dispatch and operator logs, receiver exception records and destination evidence |


### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `gate_net` | Customer waste measured at receiver | Gate net equals matched gross less actual tare or traceable measured direct net. If the ticket still includes rejected, ineligible or operator-added mass, deduct each independently weighed non-overlapping portion once. | `cp_roster`, `cp_gate`, `cp_consumables`, `cp_exceptions` | Eligible accepted kg by unique gate receipt and matched cohort | `ea-waste-intake-2023`, `defra-waste-duty` |
| `route_normalization` | Resource exchanges, waste transfers and direct emissions | Sum attributable resource amounts, material transfer masses and direct releases first, then divide each total by the sum of positive eligible accepted net kg for the same cohort. Include attributable resource amounts from failed events. With zero or unverified denominator, hold the result. | `cp_gate`, `cp_vehicle`, `cp_consumables`, `cp_emissions`, `cp_exceptions` | Exchange amount per 1 kg reference flow | `uk-cma-ci-collection-2022`, `ea-waste-intake-2023` |
| `material_reconciliation` | Collected customer waste and consumed operator sacks | Reconcile measured loads or portions accepted, returned, diverted, spilled, retained or still unresolved. Apply the predeclared balance tolerance from meter and scale evidence. Document actual operator sack destination and count sack mass once. Record captured spill solids, collected leachate or wash liquid when actually transferred and separately identified. Use an elementary exchange only where the actual released substance, mass and compartment are independently supported. Gross spill or refuse mass cannot specify emissions. Keep receiving-site and landfill releases outside the collection boundary. | `cp_roster`, `cp_gate`, `cp_consumables`, `cp_exceptions` | Matched material ledger, discrepancies and actual destination by status | `ea-waste-intake-2023`, `defra-waste-duty` |
| `route_fuel_supply_and_burn` | road_diesel and vehicle fuel balance | For each vehicle, grade and matched route window reconcile opening stock and receipts against closing usable stock, returns and other external transfers, actual burn, separately documented attributable unburned losses and unresolved differences. Net internal transfers out of the consolidated ledger. Use attributable burn plus evidenced attributable unburned loss for supplied fuel once, excluding unused returned or carried-over stock. Treat actual unburned loss fate separately and keep it out of exhaust activity. Use net consumed fuel only when the meter excludes unburned return, circulation and bypass. Partition the total across eligible and other work on the verified duty basis; fuel delivery, billed charges or a loaded waste mass alone are insufficient. | `cp_vehicle`, `cp_emissions`, `cp_exceptions` | Attributed supplied fuel mass in kg, actually burned fuel by grade and duty, and separately recorded loss fates before normalization | `epa-mobile-ghg`, `ipcc-mobile-combustion-2006` |
| `direct_exhaust` | Route exhaust | Use measured emitted mass, representative concentration times compatible exhaust volume, or a documented relevant factor times matching activity by engine, mode, period and pollutant. Use the factor's required unit and convert only actual burn using the documented net calorific value if needed. Match vehicle category/year, fuel, payload, duty and actual controls. Use loaded truck-engine PTO evidence or a supported loaded mode for lift and compactor where the running or idle estimate does not cover them. Do not add an accessory increment on top of an estimate that already covers it. An actual electrical or independent lift or compactor drive requires separate compatible data and allocation. Do not infer a commercial stop-and-go cycle from residential or roll-off truck tests. Distinguish fossil and bio CO2 fractions, match NOx and PM reporting bases, and keep tyre/brake/road dust external to the exhaust estimate. Assign data to the qualifying cohort once before route normalization. | `cp_vehicle`, `cp_emissions`, `route_fuel_supply_and_burn` | Direct exhaust mass by species and route before normalization with reproducible source provenance | `ipcc-mobile-combustion-2006`, `epa-mobile-ghg`, `epa-moves6-overview-2026`, `epa-refuse-vehicle-duty`, `epa-refuse-field-pto`, `sandhu-refuse-emissions-2015` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `qualifying_route` | Schedule, waste and authorization | Distinguish actual paid scheduled eligible bin pickups and one compatible declared waste stream. Use permits or locally equivalent authorization valid for the documented receiver and period. | Service order, premises roster, waste transfer record, receiver permit and acceptance |
| `same_cohort` | Weights, activity and pooled totals | Define scope by scheduled-event dates and close out the same cohort against receipt dates, including cross-period deliveries and retries. Reconcile duplicates, pending records, trajectory gaps and weight/vehicle/bundle splits before calculating. | Matched IDs, clock alignment, calibration records, meter boundary and allocation workpapers |
| `mass_and_fate` | Exceptions and material ledgers | Report recorded masses, receiving or refusal status and custody. Flag material unexplained imbalance or unresolved fate, including sacks disposed outside the eligible load. Quantify actual measurement resolution and explain residual discrepancies. | Weighing tickets, exception ledger, stock issue and transfer documents |
| `protect_site_records` | Reusable foreground evidence | Publish aggregated or pseudonymized records with enough route and gate status detail to reproduce totals. Retain controlled access to underlying contracts, dispatch evidence, acceptance and calibration records. | Crosswalk of coded sites to controlled originals and reproducible audit totals |
| `coverage_and_factors` | Emissions, allocation, omissions and ranges | State source, geography, dates, vehicle technology, pollutant coverage and uncertainty. Disclose factors and links for all material exchanges. Missing amounts, doubtful factor fit or unresolved allocations are incomplete and must remain visible. | Factor version and calculation files, mass and resource balances, data-gap register |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_service_scope` | Contract, roster and material | Require matched evidence of the paid scheduled commercial service at non-residential retail or office bins, one declared residual stream, and an authorized first receiver. Report out-of-scope or ambiguous sites and loads separately. | `unsd-cpc-2025`, `crawley-commercial-award-2025`, `doncaster-council-buildings-2025`, `surrey-office-waste-2018`, `suez-retail-schedule`, `defra-waste-duty` |
| `validate_reference_mass` | Reference service and accepted gate data | Require one product output per 1 kg reference flow and a strictly positive unique eligible acceptance total. Verify kg conversion, actual matched tare and ticket signs, scale qualification, weighed exclusions and receiver authorization. A pickup receipt, a bin count, a zero-weight ticket or a rejected-load ticket does not establish completion. | `ea-waste-intake-2023`, `defra-waste-duty` |
| `validate_exception_balance` | Missed stops, refusals, repeat trips and materials | Check each exception across schedule, load, ticket and activity ledgers. Require explained non-overlapping weight and resource splits, traceable carry-over and recorded actual custody and fate. Hold any material unresolved acceptance, split or missed burden. | `ea-waste-intake-2023`, `defra-waste-duty` |
| `validate_exchange_and_coverage` | Inventory scope and native identity | Confirm each required exchange has appropriate identity, direction, property, unit, stage boundary and supporting evidence for the intended data package. Check direct and upstream exhaust scope, notably where any contractor transport is present. Document performed and skipped checks, unresolved identities, exclusions and uncertainty. Do not treat missing data as zero or infer downstream environmental performance. | `ipcc-mobile-combustion-2006`, `uk-cma-ci-collection-2022` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site- and period-specific foreground unit process for contracted collection of one declared non-hazardous mixed residual stream from ordinary retail and office premises. |
| downstream_use | Use to model collection through first accepted weigh-in and custody handoff. Link subsequent actual waste management as separate processes as required by the study boundary. |
| allowed_use | Apply within the documented premises mix, vehicle technology and receiving gate, or substitute matched evidence and justify comparability for another eligible route. |
| excluded_use | Residential or segregated waste services, downstream treatment/disposal, waste generation estimates, and claims of full end-of-life or legal certification. |
| required_metadata | Contracted service schedule, reporting period, jurisdiction, site types, declared stream and local code, operator and receiver roles, receiver authorization, gate and weigh method, travel and resource and allocation bases. |
| required_quality_disclosure | Pseudonymized cohort and acceptance summary, allocation sensitivity, exceptions and remaining data gaps, emission and materials evidence, selected capital policy and any losses or unknown destinations. |
| update_trigger | Scope, roster mix, segregated stream, vehicle technology, fuel or accessory meter, receiver, custody condition, tare method, or a material change in route allocation or evidence coverage. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc-2025` | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 514–515](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Non-residential versus residential and dedicated recycling collection scopes, and separate waste preparation and storage. |
| `crawley-commercial-award-2025` | official_guidance | [Crawley Borough Council Commercial Waste Contract, Cabinet Office OCDS award release, 31 October 2025](https://www.contractsfinder.service.gov.uk/Published/Notice/releases/12afc43e-0b4e-485d-ac3a-c45602215bca.json) | SUEZ award for collection from bins and containers at commercial sites. The stated initial term was 10 September 2025 to 9 September 2026. Exercise of the extension option is unconfirmed. |
| `doncaster-commercial-2025` | official_guidance | [City of Doncaster Council officer decision PLACE25 0123, Box 3](https://doncaster.moderngov.co.uk/documents/s49308/PLACE25%200123%20Muncipal%20Waste%20Disposal%20Contract%20Redacted%20for%20publishing_Redacted_Redacted.pdf) | The council's existing SUEZ commercial collection contract and its distinction from street activity and downstream disposal in August 2025. |
| `doncaster-council-buildings-2025` | official_guidance | [City of Doncaster Council waste management information response, 30 July 2025, questions 1–2](https://www.doncaster.gov.uk/Documents/DocumentView/Stream/Media/Default/Council%20and%20Democracy/Governance%20Services/Waste%20management%2C%20disposal%20and%20treatment.pdf) | Actual SUEZ general waste collection at council buildings under commercial agreements. The published collection contract term is 5 March 2018 to 4 March 2028. Residential collection, in-house street bins and separately contracted food waste remain distinct. |
| `surrey-office-waste-2018` | official_guidance | [Surrey County Council, Single Use Plastics policy, October 2018, Annex 2](https://mycouncil.surreycc.gov.uk/documents/s51651/Item%2007%20-%20SUP%20policy-%20annexes%20attached-%20OCT%202018_Final%2018.10.18.pdf) | Historical evidence of office general waste bins, parallel recycling and the then-existing SUEZ collection contract before supplier change. |
| `suez-crawley-offering` | handbook | [SUEZ UK, commercial waste management in Crawley](https://www.suez.co.uk/en-gb/in-your-area/south-east/crawley) | Supplier commercial waste collection offering for businesses. Provides service context without confirming extension of a particular agreement. |
| `suez-retail-schedule` | handbook | [SUEZ UK, Supermarket chain cuts waste and costs](https://www.suez.co.uk/en-gb/our-offering/success-stories/our-references/supermarket-chain-cuts-waste-and-costs) | Operator case identifying existing schedules and distinct general waste, food waste and dry recycling services at a contracted retailer. |
| `suez-general-waste-2025` | handbook | [SUEZ UK permitted materials guide, version 25-04-2, p. 6](https://www.suez.co.uk/-/media/suez-uk/files/publication-docs/suez-recyclingandrecoveryuk-permittedmaterialsguide-2504-2.pdf) | Example of general waste description and separately excluded materials. Applicability depends on the modelled contract and receiver. |
| `belfast-commercial-waste` | official_guidance | [Belfast City Council Waste Infrastructure, § 4.11](https://www.belfastcity.gov.uk/documents/waste-infrastructure) | Commercial collection frequencies and receptacles, separation of residual and recyclable streams and separate provision for mixed commercial and residential properties. |
| `uk-cma-ci-collection-2022` | official_guidance | [UK Competition and Markets Authority, Veolia/Suez final report, Chapter 12](https://assets.publishing.service.gov.uk/media/6308ea72e90e0729e5d5bd77/Veolia_Suez_final_report_2.pdf) | Observed non-hazardous commercial collection business, contract and first-facility boundaries and separate treatment arrangements. |
| `defra-waste-duty` | official_guidance | [Waste duty of care code of practice for England and Wales, §§ 3.4–3.6](https://www.gov.uk/government/publications/waste-duty-of-care-code-of-practice/waste-duty-of-care-code-of-practice) | Example of carrier and receiver authorization, waste description, schedule and transfer evidence. Use the study jurisdiction's equivalent requirements. |
| `ea-waste-intake-2023` | official_guidance | [Environment Agency guidance for non-hazardous and inert waste, § 3](https://www.gov.uk/guidance/non-hazardous-and-inert-waste-appropriate-measures-for-permitted-facilities/3-waste-pre-acceptance-acceptance-and-tracking) | Verified receiving weighbridge, pre-acceptance and acceptance, waste tracking and rejection evidence. |
| `ipcc-mobile-combustion-2006` | method_factor | [2006 IPCC Guidelines, Volume 2, Chapter 3, § 3.2](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | Mobile combustion methods and emission factor selection. The PCR adopts no numerical factor from this guide. |
| epa-mobile-ghg | official_guidance | [U.S. EPA, Direct Emissions from Mobile Combustion Sources, §§2.1–2.4 and 4](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Road and nonroad CO2, CH4 and N2O methods, biogenic carbon and measured activity, and reconciliation of fuel purchases versus combustion. |
| epa-moves6-overview-2026 | method_factor | [U.S. EPA, Overview of MOVES6, EPA-420-R-26-005, Table 1-1 and §§3.1–3.3, 4.1](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | Pollutant coverage by model and source, and separate running, start and idle modes. Nonroad N2O requires other compatible evidence. No local rates are transferred. |
| epa-refuse-vehicle-duty | method_factor | [U.S. EPA, Population and Activity of Onroad Vehicles in MOVES6, EPA-420-R-26-010, refuse truck drive cycles, PDF p. 87](https://www.epa.gov/system/files/documents/2026-09/420r26010.pdf#page=87) | Shows separate refuse stop-and-go, creeping and haul road modes and their limited source coverage. Local commercial stop and loading pattern requires independent fit; no U.S. default is transferred. |
| epa-refuse-field-pto | dataset | [U.S. EPA and NHTSA, Heavy-Duty GHG and Fuel Efficiency Draft Regulatory Impact Analysis, discussion before table 3-14](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1008V2A.TXT) | Field evidence reported in the draft documents distinct lifting and compaction hydraulic traces on one measured refuse truck. No proposed test cycle, duty fractions or legal provisions are adopted. |
| sandhu-refuse-emissions-2015 | literature | [Sandhu et al., In-use activity, fuel use, and emissions of heavy-duty diesel roll-off refuse trucks, 2015, methods and results by duty and payload](https://www.tandfonline.com/doi/full/10.1080/10962247.2014.990587) | Primary on-vehicle measurements distinguish payload and aftertreatment effects. Roll-off results do not serve as factors for commercial compacting trucks. |
