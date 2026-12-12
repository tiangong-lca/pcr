---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.nature-reserve-services-including-wildlife-preservation-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Managed day-use walking visits on a marked nature reserve trail

## 1. Scope and Applicability

Apply to managed access for one actual daytime walking visit to a declared marked trail or linked walking route within a designated nature reserve, national park or nature park. The reserve operator or its documented delegate maintains the route, manages open access and closures, and provides attributable visitor support such as monitoring, signage, upkeep and handling of trail facilities. A visit closes when one person actually received the declared qualifying walking access and ended that visit, whether returning to the same trailhead or leaving by a different authorized exit. A turnback qualifies only if the visitor actually walked the declared eligible section and the declared service permits that route length. No fixed hiking distance is assumed.

The protected-area access operation is the product. Include the operator's distinct access service for an eligible visitor even if a separately procured guide accompanied them. Exclude the guide's contract, motorized sightseeing and shuttle tickets, stock or bicycle outings, paid events, overnight camping, and unrelated conservation, historic restoration or wildlife work. Physical support shared with these functions requires evidenced allocation. A park gate count, pass, booking, signpost photo, counter event or time estimate alone cannot establish a qualifying visit. (unsd-nature-reserve, nps-bright-angel, nps-corridor-maintenance)

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.nature-reserve-services-including-wildlife-preservation-services |
| classification_refs | CPC 3.0 `96422` Nature reserve services including wildlife preservation services (narrower). |
| covered_products | Operator-provided daytime walking access to an open and marked protected-area route with attributable upkeep. |
| excluded_products | Independent guiding, vehicle tours, sports events, unrelated ecological or heritage restoration, taking possession of protected land or wildlife, camping or a merely issued entitlement. |
| representative_product | One actual day walk on a maintained marked trail with management of trailside facilities. |
| production_route | Inspect and maintain the route and facilities, manage authorized access, support the walk, collect counted ingress/traversal and close the visit with a reconciled record. |
| market_state | Completed actual visitor service in a declared route and service cohort, regardless of whether access was free or paid. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One person's actual walking use of the authorized day-use trail service at one designated protected area within one visit episode. |
| How much | One completed qualifying visit episode. Repeated passage through one sensor and multiple sensors or linked subsegments within the episode do not multiply the output. |
| How well | The declared marked route segment was open under the operator's actual conditions, with access recognized from the documented entry/traversal record and necessary visitor support available as declared. Record the supported turnaround options or through-route and any partial closure. |
| How long or cycle | From actual eligible start at an authorized in-scope access point until the person finishes the same day's walk and leaves the in-scope route. A different exit within a continuous visit does not add a count. Attribute routine inspection, preparation, daily reset or measured closure-related maintenance to the operating reporting cohort it supports. |
| reference_flow_link | `completed_trail_walk` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed managed day-use walking visit to a marked nature reserve trail |
| Reference flow property | Number of items (01846770-4cfe-4a25-8ad9-919d8d378345) |
| Reference unit group | Units of items (5beb6eed-33a9-47b8-9ede-1dfe8f679159) |
| Reference unit | item |
| Required qualifiers | Reserve and actual managing entity; declared trail and mapped route or segment boundary; authorized entries and exits and turnaround policy; open and closed times and actual trail condition; counting device assumptions and manual validation and episode deduplication; travel mode and shared users and observed use or duration; facility services and local period and exclusions. |

No-show, closures blocking all qualifying access, arrivals limited to trailhead services, site staff/property checks, nonhuman sensor events and paths outside the declared route yield zero qualifying visits. Keep each day's records with the same route and local operating horizon as its physical inventory. Trip duration, distance and route intensity remain comparability qualifiers or justified activity drivers.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_visits | Reference visits and counter observations | Number of items | item | Record unique eligible episodes at the declared endpoint. Keep raw crossings, true eligible crossings, heads present at one time and recorded day-use visits in distinct quantities. |
| m_time | Visit duration and trail exposure | Time or length per actual episode | h or km, separately | Use actual documented elapsed time and portion of route used. Pauses or time-of-day histograms cannot by themselves derive an individual duration. Record person-hours or person-kilometres only for a supported driver. |
| m_utilities | Trail access utilities, physical fill and waste | Energy, volume or mass by exchange | kWh, m³ or kg by exchange | Keep each purchased energy carrier, water supply, aggregate or waste type distinct. Convert 1 kWh = 3.6 MJ only when needed. Measure net new materials and actual removed material instead of assigning the natural trail surface as purchased stock. |
| m_assets | Reusable fixtures and visitor counters | Number of items | attributable item-equivalent | Keep full physical asset counts and allocate useful service across actual lifetime users. Flag separately any attributed t·km of purchased freight by actual mode. |
| m_trail_land | `marked_trail_occupation` and local condition indicators | Area-time for occupation, with separate length, area or condition measures | m2-year for occupation, and m, m2, percent cover or branches per surveyed km as applicable | Map the physical tread footprint and its dated occupation by land-cover class. Keep width and incision depth in m, separately mapped disturbed ground in m2, cover on the same plot basis, and informal trail branches by count or surveyed km. On-trail wear and adjacent habitat observations are distinct from the maintained tread's occupation. Only the compatible attributable area-time is the occupation exchange. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Declared maintained and marked route at a designated protection or nature site, with manager-approved available entrances/segments, supported trail facilities, and a defensible visitor observation boundary. |
| starting_condition_role | Protected land and pre-existing route condition, operating prerequisites for this access service. |
| product_classification_scope | Managed walking access service and route maintenance within CPC 96422. |
| recursive_input_rule | Link measured resources and lifetime shares of attributable trail infrastructure to technically matched upstream and disposal processes once. |
| upstream_dataset_requirement | Match actual supplied utility/repair material, site and facility management coverage, material procurement and movement modes, capital renewal and disposal route. |
| disclosure | Map physical boundaries, closed segments, entrances, meter and observation sites, common infrastructure and other user classes. Report omitted, unmatched or failed observations separately. |

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| b_operate | Access and supporting operation | Include access point operation, actual patrol or authorization and monitoring, messages or signs, rest areas, trail toilets, actual drinking-water provision and cleanliness for the in-scope route, including the attributable shared portion of staffed facilities. Start with preparations that provide this route's access. Close each visit when qualifying access is complete. Record actual route closeout, attributable standby and subsequent routine maintenance in the cohort that they serve, including work after the visitor leaves. | unsd-nature-reserve; nps-bright-angel; nps-corridor-visits |
| b_upkeep | Routine route and visitor infrastructure upkeep | Include maintenance and inspection serving safe availability such as actual clearing of blockage, tread/edge and drainage repair, erosion management caused by operation, ordinary replacement and cleaning of assigned facilities. Retain physical historic-site preservation, major exceptional restoration, wildlife management and habitat work as separate functions except when an evidenced increment demonstrably serves this route. Track any material enduring asset separately by life. | nps-corridor-maintenance; nps-bright-angel; ec-pef-trail-allocation |
| b_trail_land_pressure | In-scope marked tread and adjacent use pressures | Screen the route for ongoing tread occupation, direct trampling, informal paths and sensitive habitat disturbance by spatial segment and local season. Distinguish mapped maintained tread from adjacent observed effects and from other recreation, restoration, repair work footprints and natural disturbance. Include actual in-scope physical occupation once. Screen and disclose local indicators separately from any characterization. The reserve designation alone does not establish occupied land. | ivumc-trail-monitoring; nps-corridor-maintenance |
| b_shared | Common sites and neighboring activity | Exclude travel to and from the reserve, vehicle or stock excursions as user products, campsite operations, unrelated commercial activities and standalone guide delivery. Include maintenance logistics and the actual utility or facility share serving this route, even if also used by overnight or stock traffic. Do not allocate entire reserve land, wildlife conservation, parking or office loads by the trail visitor count. | nps-corridor-visits; nps-administrative-trail-work; ec-pef-trail-allocation |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| maintain_marked_trail | Inspect, maintain and restore operating readiness | required | Works and consumables directly serving the declared marked route and linked facilities. | foreground_production | Allocated quantities per completed eligible visit. |
| deliver_walking_access | Manage visitor access and routine trail facilities | required | Verified open access, use, monitoring and included facility operations. | foreground_production | `completed_trail_walk` |

Use unique physical exchanges. Add separately evidenced repair materials, off-grid fuel or power, disinfectants, transport modes and emission species only where actual operations need them. Paid caretaker or maintenance services must map to a compatible supplier inventory plus uncovered quantities, or a complete disjoint rebuild. Reserve-wide ecosystems and unrelated ecological trends stay contextual. Record and quantify actual route occupation in the physical boundary, and retain associated visitor-pressure indicators separately as local observations. Use a compatible land classification before linking a measured occupation to an elementary-flow identity.

### Process: Inspect, maintain and restore operating readiness (`maintain_marked_trail`)

#### Inputs

##### Product flows

###### Replacement angular stone for tread or drainage (`replacement_drainage_stone`)

Enter once when measured crushed rock is actually introduced across the boundary into a repaired tread, drainage dip or edge. Where existing rock is reset, record the work and actual handling without counting that rock as a new product. For actual on-site sourced material, document the source, extraction effort and disturbance separately from imported aggregate.

- Selected flow: Unbound crushed stone aggregate for nature trail repair
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_replacement_drainage_stone`
- Sources: nps-corridor-maintenance; ec-pef-trail-allocation

###### Supply pack-mule hauling for trail upkeep (`maint_pack_mule`)

Use only where administrative supplies or materials actually travel as pack load and enter the modeled route or linked facility. Determine weighed chargeable physical payload and actual distance by leg. Keep this material transport separate from visitor stock trips and from road legs or crew transport in another mode.

- Selected flow: Mule cargo transport service for trail maintenance
- Flow property / unit: Transport work / t·km
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maint_pack_mule`
- Sources: nps-administrative-trail-work; ec-pef-trail-allocation

###### Reusable metal trail sign panel (`trail_sign_panel`)

Use only for a verified metal wayfinding panel serving this marked route. Document actual ownership, panel material, mass if the linked dataset uses mass, posted time and shared routes. Account for the service-life fraction once, including retiring parts where applicable.

- Selected flow: Durable metal trail wayfinding sign panel
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_trail_sign_panel`
- Sources: nps-corridor-visits; nps-bright-angel; ec-pef-trail-allocation

### Process: Manage visitor access and routine trail facilities (`deliver_walking_access`)

#### Inputs

##### Product flows

###### Grid electricity for staffed access and trail facilities (`trail_facility_electricity`)

Use only if grid electricity supplies traced trail operations and their associated physical activity. Include the measured lighting, small equipment and attributable supply or sanitation equipment. Exclude any kWh already linked through a purchased utility or service inventory. Where remote counters or fixtures are off-grid, select the actual separate source.

- Selected flow: Purchased grid electricity for nature reserve trail access facilities
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_trail_facility_electricity`
- Sources: doe-trail-metering; nps-bright-angel; nist-trail-energy

###### Infrared trail passage counter (`infrared_counter`)

Include the allocated lifetime share of installed infrared measurement equipment if actually used. Distinguish its power supply, damaged units and adjacent-route deployment separately. The equipment supplies observation, not product output or an assumed visit count.

- Selected flow: Infrared pedestrian trail counter
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_infrared_counter`
- Sources: nps-corridor-visits; nps-bartlett-counting; ec-pef-trail-allocation

###### Piped potable visitor water (`trail_potable_water`)

Record actual water dispensed or supplied to attributable drinking points and related trail-facility operations. Distinguish sections offering water from those closed or unserved, and other users drawing from a shared line. No allocation of visitor-brought bottles as service input.

- Selected flow: Piped potable water supplied at nature reserve trail visitor facilities
- Flow property / unit: Volume / m³
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_trail_potable_water`
- Sources: nps-bright-angel; doe-trail-metering

##### Elementary flows

###### Occupation of maintained marked trail tread (`marked_trail_occupation`)

Record the mapped occupied tread during the actual study interval by compatible land-cover class and service share. Distinguish pre-existing area-time, actual new land conversion where evidenced, and overlay observations of trampling. Do not infer clearing or ecological loss from a map buffer, the protected area designation or repairs alone. This screening row requires a matching land-use elementary identity before LCIA linkage and does not assume a particular land class.

- Selected flow: Occupation of maintained marked trail tread
- Flow property / unit: Area-time / m2-year
- Amount rule: Attributed measured or calculated area-time per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_trail_land_pressure`
- Sources: ivumc-trail-monitoring; ec-pef-trail-allocation; nps-corridor-maintenance

#### Outputs

##### Product flows

###### Completed actual protected-area day walk (`completed_trail_walk`)

Count the person's actual and completed walk on an in-scope open route one time. A supported eligible turnaround is one walk. Re-entries, crossings and multiple route sensors within a continuous episode are observations to reconcile. Unresolved person or episode eligibility stays out of the determinate count.

- Selected flow: Completed managed day-use walking visit to a marked nature reserve trail
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_completed_trail_walk`
- Sources: unsd-nature-reserve; nps-corridor-visits; nps-bartlett-counting; nps-yellowstone-dwell

##### Waste flows

###### Collected mixed residual trail refuse (`trail_residual_solid_waste`)

Actual mixed residual collection serving the declared route is measured after excluding or separately collecting recyclable and unusual waste. Identify litter collection separately from reserve-wide pick-ups and mass-balance the route's share where collected together. Require an actual receiving treatment record.

- Selected flow: Mixed residual municipal solid waste from trail visitor facilities
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_trail_residual_solid_waste`
- Sources: nps-corridor-visits; ec-pef-trail-allocation

###### Pumped trail toilet vault contents (`vault_toilet_waste`)

Use only where a sealed vault is actually pumped and the operator verifies a compatible septage destination. Do not convert a vault discharge to flush-toilet wastewater or presume that a composting unit is emptied to sewer. Record actual accumulated volumes and the fit between emptying interval and visitor/facility cohorts.

- Selected flow: Septage from trail vault toilet
- Flow property / unit: Volume / m³
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_vault_toilet_waste`
- Sources: nps-bright-angel; nps-administrative-trail-work; ec-pef-trail-allocation

## 7. Allocation and Co-product Handling

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| a_access_split | Common trailhead, trailside facilities and utility plants | Assign directly measured energy, signage and service work to the actual route or recipient using distinct meters and work orders. Where a facility also serves guides, overnight visitors, other trails or reserve functions, use its disjoint measured uses or a common residual partition grounded in fixture use, attributable serviced area or a measured duty driver. Visits may drive an increment only when validated for that resource. Include separately documented non-eligible user shares in the shared resource denominator. | nps-bright-angel; doe-trail-metering; ec-pef-trail-allocation |
| a_maintenance | Maintenance serving several user classes or routes | Subdivide works by physical section, reason and beneficiary before allocating residual support. Attribute wear repairs by actual passage distance or intensity where evidence relates it to this repair. Allocate hazard removal, drainage and access-readiness baseloads by the actual maintained service scope and availability or capacity for all beneficiaries, including uses that have different physical demand. Do not use a default relationship between walking, severe weather and stock or overnight impacts. Keep a purchased maintenance or utility inventory and its uncovered physical components, or rebuild every relevant mutually exclusive component once. | nps-corridor-maintenance; nps-administrative-trail-work; ec-pef-trail-allocation |
| a_trail_land | `marked_trail_occupation` and attributable mapped pressure | Assign each disjoint segment and period to the physically relevant operator/service beneficiaries. For co-used tread, use measured classified person-distance, occupied time or another locally justified causal driver, including all relevant classes. Assign exclusive service directly. Reconcile shares and any unresolved remainder to the physical total. Identify repair and restoration work and their separate land accounting before attributing the same footprint or an observed increment. Exclude disturbance linked solely to other uses or natural processes. Where causes cannot be separated, retain joint observations and disclose an attribution gap. | ivumc-trail-monitoring; ec-pef-trail-allocation; nps-corridor-maintenance |
| a_capital | Trail infrastructure and reusable operational equipment | For each installed asset, record attributable service divided by its documented useful service across all uses and periods. Choose actual useful capacity such as assigned facility operation, posted sign-days or route support with known multi-trail shares. Include relevant materials, replacements and end-of-life compatibility. Record actual elapsed use, supported remaining service, future unallocated share and sensitivity to weather-related or operational changes. At confirmed retirement cumulative attributed fractions across all beneficiaries and periods equal 1. | nps-corridor-maintenance; nps-corridor-visits; ec-pef-trail-allocation |
| a_cohort | Periodic operations, temporary closures and incomplete records | Assign actual work to the defined operating cohort it supports, retaining zero-visit intervals for documented necessary inspection, closure, blocked starts and routine maintenance. Keep standalone incident response or restoration distinct. Log unfinished work physically by route and charge it only once to the period or modeled lifetime that receives its service. Include failed monitoring or interrupted access support where it belongs, while counting only actual eligible completed visits. Reconcile reopening or returns without moving closure work to an unrelated set of visitors. | nps-bright-angel; nps-corridor-visits; ec-pef-trail-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_replacement_drainage_stone | maintain_marked_trail | replacement_drainage_stone | Traceable order or supplier record | Actual work order and segment, measured new dry kg or substantiated moisture conversion, source and haul coverage, retained native material | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_maint_pack_mule | maintain_marked_trail | maint_pack_mule | Traceable order or supplier record | Haul manifest with net t, actual path km, animal transport service coverage and return legs, beneficiary work order | Reconcile original site/activity or supplier measurements with the unique job and boundary. | t·km | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_trail_sign_panel | maintain_marked_trail | trail_sign_panel | Traceable order or supplier record | Installed panel asset ID, custodian, measured materials or weights, posted intervals and projected/verified all-use lifetime, decommissioning | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_trail_facility_electricity | deliver_walking_access | trail_facility_electricity | Interval meter or matched device state | Supply location and tariff identity, meter/branch kWh, mode and runtime, allocated facility water and operation scope, supplier coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kWh | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_infrared_counter | deliver_walking_access | infrared_counter | Traceable order or supplier record | Counter serial or asset ID, installation and removal, technology and power, route and duty period, lifetime and multi-site registers | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_trail_potable_water | deliver_walking_access | trail_potable_water | Traceable order or supplier record | Meter/distribution branch, station/date and actual service availability, use class, measured m³ or verified volume, supplier source and shared coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | m³ | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_completed_trail_walk | deliver_walking_access | completed_trail_walk | Traceable order or supplier record | Route/count window, calibrated sensor events and hand observations, user class and direction/endpoint, anonymous episode or joint route estimate, closure/exclusion marks | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_trail_land_pressure | deliver_walking_access | `marked_trail_occupation` and local visitor pressure screening | Georeferenced tread/segment records, repeat surveys and site management logs | Unique segment and mapped tread outline or sampled widths and lengths, source and land cover, dates of physical occupation and actual open/closed windows, visitor modes and segment use, habitat/season sensitivity and local restrictions, off-trail footprints or branch counts, observed incision or cover, comparable baseline/control where available, weather/stock/crew use and work footprints, survey methods and coverage | Use a surveyed polygon or documented representative widths times measured lengths within a consistent segment, with repeatable fixed or statistically documented observations. Map disjoint affected ground separately and select local indicators proportional to sensitivity and decision. Compare comparable periods/plots and record plausible alternative causes and measurement/attribution gaps. Maintain sensitive habitat locations at a suitable disclosure resolution. | m2; year; m2-year; m; km; percent cover; branches per surveyed km | Each mapped boundary/use change plus repeated observations in relevant local seasons or usage strata | Same declared cohort and actual occupied intervals, with matched before/after or reference conditions when available | Declared tread and adjacent surveyed receiving habitat only, stratified by segment and season | per reference flow | GIS or field survey, repeated dated measurements, visitor-mode and work logs, driver, data coverage and uncertainty |
| cp_trail_residual_solid_waste | deliver_walking_access | trail_residual_solid_waste | Traceable order or supplier record | Route and bin, sampled or measured net kg by physical collection, actual pickup/treatment record, other services' collected mass | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_vault_toilet_waste | deliver_walking_access | vault_toilet_waste | Traceable order or supplier record | Vault asset ID, measured pump-out volume or service-level mass and supported density, accumulation dates, conflicting user tasks, receiving facility | Reconcile original site/activity or supplier measurements with the unique job and boundary. | m³ | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_eligible_episodes | Actual completed eligible route visits | N is the sum of distinct eligible completed episodes by mutually exclusive route and period strata. A directly reconciled record takes priority. For sampled estimation combine actual matched entry episodes and jointly sampled eligible completion, correcting coverage, observer/device error, across-point overlap and distinct modes. If using a passage estimator, divide calibrated true eligible passages by the locally observed mean number of those same passages per completed eligible episode in the same stratum. If the mean already includes eligible episodes with zero covered passages, this quotient estimates all episodes in that stratum. If the mean is for observed positive-passage episodes only, estimate the zero-passage episodes independently from representative entry/exit observations and add them once. Declare which basis was used. Never halve undirected events by default. Treat unexplained gaps or concurrent surveys as incomplete and report uncertainty. Cohorts with N = 0 retain the recorded activities without a per-visit result. | Jointly sampled and weighted route/episode records, hand or reconciled directional counts, device windows, other modes and user classes, short turnbacks, data coverage | Unique completed eligible visit count, and then each attributed exchange per visit using N | nps-parkwide-observation; nps-corridor-visits; nps-bartlett-counting |
| c_exposure | Actual visit time and route exposure | Use paired valid entry and exit for the same visit or a validated sample of elapsed in-scope time, maintaining position/time, direction and stop/return information. Sum actual beneficiary use in person-hours or person-kilometres within the same coverage as the shared input only where causal. Distinguish mode, short trips, neighbouring routes and use intensity. Keep these quantities and simultaneous occupancy separate from N. | Observation timestamps/routes, validated direction and timing, distinct co-users, verified mode exposure | Physical driver per matched beneficiary class and interval | nps-corridor-visits; nps-yellowstone-dwell; ec-pef-trail-allocation |
| c_trail_land | `marked_trail_occupation`, visitor trampling and habitat screening | For each disjoint land type/segment/interval multiply measured occupied tread m2 by actual occupation duration expressed in years under a stated time convention and by the supported walking-service share. Take the union of overlapping footprint-time before multiplying. Include closure intervals only when physical occupation still serves the declared cohort. Sum by land class and divide by the matched completed-visit N only for positive N. Keep attributable newly disturbed ground separate in m2 and, if both attribution and coverage are defensible, report its attributable m2 per N as a separate diagnostic. Retain width, incision, vegetation cover, and informal branch density on their original measured spatial/seasonal bases. A status, frequency or buffer alone does not quantify affected area or transformation. Do not sum overlapping trampling and habitat observations or treat them as LCIA results. | cp_trail_land_pressure; cp_completed_trail_walk; dated disjoint footprint, beneficiary shares and matched N | Attributed m2-year per eligible visit by land class and separate local site observations or gaps | ivumc-trail-monitoring; ec-pef-trail-allocation |
| c_resources | Metered support, maintenance mass and treatment | Sum dedicated electricity and water plus a justified share of shared readings remaining after all disjoint submeter readings. Match measured site and period, and convert distinct units only as needed. For aggregate record opening holdings plus measured arrivals against closing usable stock, installed amounts and measured discards. Preserve the natural substrate separately, with only actual additions or acquired sourced material as inventory. Account for piped water losses, storage and discharge routes. For toilet or solid waste reconcile opening backlog, generated amounts and closing uncollected stock with actual treatment handover and prior linked treatment, then divide each exchange by N. | Actual electricity/water meters and coverage, site limits, materials mass and stock logs, route work records, waste collection and actual destination | kWh, m³ or kg by physically distinct exchange per eligible visit | doe-trail-metering; nist-trail-energy; nps-bright-angel; nps-corridor-maintenance |
| c_support | Owned or purchased transport and capital | Transport work for one appropriate payload-basis transport dataset equals supported tonnes × actual km for loaded legs. Reconcile empty returns, separate work-crew transport, haul assets and supporting activities in compatible physical units when excluded by the supplier. Mode and payload allocation follow actual movement. Capital share is supported service in this cohort divided by that asset's all-beneficiary lifetime service. Multiply by a matched unit-life inventory and divide each exchange by N. If inventory gives a mass or area basis, use measured configuration and compatible conversion once. | Net payload and measured route by mode, return/provider coverage, per-asset measured configuration, assigned and all-use lifetime ledger | Mode-specific t·km and capital item-equivalents per eligible visit, or compatible distinct physical basis | nps-administrative-trail-work; nps-corridor-maintenance; ec-pef-trail-allocation |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_route | Route and use eligibility | Record reserve manager, official route map, entrances and exits, actual open/closed stretches and enabled facility services. Verify completed eligible walkers separately from park gate traffic, hikers who turned before reaching an eligible section, crews or riding traffic. | Dated map and logs, custodian notices and representative verified ingress, traversal and exit evidence |
| dq_count | Repeat, coverage and classification errors | Validate devices after changes or faults with fixed-point human observer counts and event re-entry matching. Representative samples should capture days, time bands, directions, weather where relevant, group arrivals and mode classes. Where devices miss children, closely spaced groups, early turnbacks or alternate entries, disclose and quantify bias and retain unresolved coverage. | Sensor deployment/field logs, anomaly exclusions, comparison samples, route observation cross-check and count confidence |
| dq_resources | Physical site and maintenance inventory | Use same identified route, actual operating cohort and compatible facility duties for direct and allocated resources. Document local weather damage and user wear where separating contributions, actual measured quantities and stock treatment, and include notable closures and scope gaps. A case visitor study provides no universal energy, materials or duration range. | Directional-count validation, work orders, measured stock and facility shares, omitted or unmatched resource disclosures |
| dq_trail_pressure | Land occupation, trampling and ecosystem sensitivity | Record the physical boundary, local season, sensitive habitat and use mix, baseline and observed review coverage, meaningful potential contributors, and measured versus inferred inputs. If affected area, duration, attribution, land class or applicable characterization is unavailable, distinguish not applicable with evidence, not measured, and not attributable. Do not use zero or a transferred threshold to conceal a gap. | Segment/season measurements, maps and local site guidance, known disturbance alternatives, coverage and applicability notes |

## 9. Validation Rules

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| v_eligible | Before counting an eligible reference episode | Test actual used trail section and completion in the documented open window, with repeat, other-user and closure corrections. A double pass is one episode only when validated. A through walk must not be counted at both ends. If no reconciliation is defensible, report an unresolved count rather than multiplying passes into visits. | nps-corridor-visits; nps-bartlett-counting; nps-parkwide-observation |
| v_balance | Shared services, capital and closure work | Reconcile direct and residual site activity by physical unit and actual beneficiary. Require no negative or overlapping partitions. Check capital full-life allocations, partly closed and zero-visit work assignment and downstream treatment evidence before a comparable result. | ec-pef-trail-allocation; doe-trail-metering; nps-corridor-maintenance |
| v_compare | Valid interpretation and reuse | Compare the designated trail extent, eligible visitor mode, route options, opening/closure regime, available facilities, regulation by the reserve operator and actual walking time or distance. Disclose count uncertainty and the extent of any indirect estimate. Reserve-level counts, tours, nearby lodging and unqualified recreation volumes remain separate. | unsd-nature-reserve; nps-parkwide-observation; nps-yellowstone-dwell |
| v_trail_land | `marked_trail_occupation` and local environmental observations | Check segment and occupation intervals, compatible land class, sum of beneficiary shares, matched N and no duplicate area-time with construction/repair, restoration or other visit services. Compare route or visitor-use options using locally comparable monitoring and screening, including temporal overlap with sensitive habitat. Treat width, bare ground and informal-trail indicators as observations. Apply only an independently identified compatible LCIA characterization method to an eligible inventory flow. Disclose unverified class or attribution without reporting a characterized result. | ivumc-trail-monitoring; nps-corridor-maintenance; ec-pef-trail-allocation |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Candidate unit process for an identifiable protected-area walking access service. |
| downstream_use | Applicable trail visit input or reporting reference in a study with matching managed route and actual day-use walking scope. |
| required_metadata | Designation, operator, route and site access geometry, actual windows and mode, counting and validation, ongoing resource coverage and cohort boundary. |
| required_quality_disclosure | Unresolved identities, event versus episode count rules, sample bias, closures, natural versus purchased materials and treatment coverage, mapped trail occupation, site/season pressure screening, land attribution gaps and uncertainties. |
| allowed_use | Comparable day-use managed marked route with attributable rest areas/utility and upkeep inventory. |
| excluded_use | Travel or tours as sold, entire reserve visits, overnight services or unrelated conservation and historic-site restoration. |
| update_trigger | Change to route configuration, authorized uses/closures, operator or facility, counting coverage, construction/maintenance history or resource sourcing. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-nature-reserve | official_guidance | [UNSD CPC 3.0 Explanatory Notes, PDF p. 527](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 96422 includes nature reserve or national park supervision, access, visiting and maintenance. |
| nps-bright-angel | official_guidance | [NPS Bright Angel Trail, amenities and trail status](https://www.nps.gov/places/000/bright-angel-trail.htm) | Published route conditions, documented facility service and closures, including potable water availability and trail crew work. Status is a dated snapshot. |
| nps-corridor-maintenance | official_guidance | [NPS Cultural Landscapes Inventory, Bright Angel and River trails, PDF pp. 17, 134–135](https://irma.nps.gov/DataStore/FileSource/Get/2289978?filename=GRCA_Bright-Angel-Trail-and-River-Trail-Corridor_CLIParkReport_main.pdf) | Management responsibility and actual ongoing tread, drainage and rest-area upkeep, with other historical or conservation actions distinguished. |
| nps-administrative-trail-work | official_guidance | [NPS, Mule Operations and Stock Use Environmental Assessment, Chapter 1, PDF p. 12](https://parkplanning.nps.gov/showFile.cfm?projectID=26166&sfid=79102) | 2010 documented crew supervision, trail and toilet maintenance and administrative use of stock to haul supplies. Proposed alternatives and costs are not quantities for the study. |
| nps-corridor-visits | literature | [Pettengill, Understanding extended day use of corridor trails, Park Science 33(1), Methods, Results and Discussion](https://www.nps.gov/articles/parkscience33-1_84-90_pettengill_3862.htm) | Named actual segment sensors, timed observations and visitor mixture. Trail use events or perceived crowding are not unique day walks. Evidence of posted trail guidance. |
| nps-parkwide-observation | official_guidance | [NPS Lessons Learned from Parkwide Visitor Use Modeling, visitor use levels and space/time resolution](https://www.nps.gov/articles/000/ips-visitor-use-modeling-lessons.htm) | Distinguishes vehicle gates, trail counters, observational snapshots and different spatial or temporal granularity. |
| nps-bartlett-counting | literature | [NPS Bartlett River Trail Use, Glacier Bay National Park 2012–2015, PDF pp. 15–16](https://irma.nps.gov/DataStore/FileSource/Get/2251800?filename=BRT_Trail_Use_Final_508.pdf) | Local out-and-back double crossings and visually validated measurement error. Neither observed per-day factor nor seasonal visitation transfers to another route. |
| nps-yellowstone-dwell | literature | [Sidder and D’Antonio, Summer Visitor Use and Resource Monitoring at Focal Attractions and Trails in Yellowstone National Park, PDF p. 35, Table 13](https://www.nps.gov/yell/learn/management/upload/SVURI_2018_Final_Report_508C-3.pdf) | Distinguishes actual sampled Fairy Falls trail duration from route entries. Sample durations are not default requirements or factors. |
| ec-pef-trail-allocation | official_guidance | [EC Recommendation (EU) 2021/2279, corrected Annex I §§3.2.1, 4.4.4 and 4.5, PDF pp. 32, 59 and 87](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | Functional unit and justified physical division of shared burdens and capital adapted to this service. |
| doe-trail-metering | official_guidance | [U.S. DOE FEMP O&M Best Practices Guide, Chapter 8, §§8.3–8.4 and 8.8](https://www1.eere.energy.gov/femp/pdfs/OM_8.pdf) | Use of measured facilities energy and water with disjoint meter coverage and reconciled intervals. |
| nist-trail-energy | official_guidance | [NIST SP 811, Appendix B.9, Energy](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9) | kWh to MJ conversion. |
| ivumc-trail-monitoring | official_guidance | [Interagency Visitor Use Management Council, Monitoring Guidebook, Edition One, June 2019, PDF pp. 44, 58, 73 and 92](https://visitorusemanagement.nps.gov/Content/documents/508_final_Monitoring_Guidebook_Edition_One_IVUMC.pdf) | Locally selected, repeatable trail-condition and informal-trail observations in sensitive habitat, including screening for trampling, soil compaction and habitat disturbance. Example thresholds are site-specific illustrations and provide no LCIA factor. |
