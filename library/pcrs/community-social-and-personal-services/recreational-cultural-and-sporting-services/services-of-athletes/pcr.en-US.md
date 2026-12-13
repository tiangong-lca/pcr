---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.services-of-athletes
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Own-account athlete’s contracted competitive marathon appearance

## 1. Scope and Applicability

An individual athlete running on their own account fulfils an agreed paid competitive appearance in an organized road marathon for an identified buyer. The service includes engagement-specific planning, preparation and logistics, any covered required technical checks, an actual start in the official race as a competitor, and accepted competitive performance under the contract. An authorized representative may negotiate or administer payments for the athlete. Identify the actual provider and payer and verify who holds performance responsibility. A salary, team employment or an organizer’s own employee competing within that work is outside this service. Prize-only participation without a qualifying appearance contract is also outside the defined route. [unsd-cpc-own-account-athlete, ottawa-elite-policy, wa-road-race-regulations]

Run Ottawa's 24 May 2026 report confirms a real elite marathon was run and links SportStats event 145831. Public finishes, prizes and a leaderboard establish a sporting event and recorded results. They reveal neither the athlete's own-account status nor a paid individual appearance contract. Run Ottawa's public elite-athlete policy describes agreed appearance fees, separate prize and travel arrangements, a no-start condition, and compensation for some event cancellations. Its distinct elite information page concerns the 2027 event. Do not apply either page retrospectively to named 2026 competitors or assume any individual is contracted or reimbursed. The retained 2022 World Athletics label regulations show historical contract and separate payment/technical arrangements. Verify the terms and rules actually applicable to the studied engagement. [ottawa-2026-marathon, ottawa-actual-leaderboard, ottawa-result-definitions, ottawa-elite-policy, ottawa-elite-info, wa-road-race-regulations]

Include the athlete's actual directly attributable effort and purchased or organizer-provided resources serving that obligation, including substantiated shared portions. Exclude general personal fitness, lifestyle meals and commuting, race organizer road or venue operations, an athlete's separately sold coaching, sponsorship advertising, media production or promotional appearances where distinguishable, and the race prize itself as a physical commodity. Required technical meetings and sporting checks belong to the athlete's performance service. Identify additional advertisement or media obligations in a bundle and substantiate their separate material inventory or split before comparison. [ottawa-elite-info, wa-road-race-regulations, pef-physical-allocation]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.services-of-athletes |
| classification_refs | CPC 3.0 96610 Services of athletes, narrower candidate scope |
| covered_products | Individual own-account athlete fulfils an agreed paid competitive road marathon appearance for an identified buyer |
| excluded_products | Athlete employment or amateur race entry alone, prizes alone, independent coaching, promoting and operating the race, advertising and sponsorship delivery, training for its own sake, other race distances and recreational fitness |
| representative_product | One contracted marathon appearance verified as actually competitively delivered and accepted under its agreed sporting terms |
| production_route | Confirm contracting roles, perform covered preparation and transport, start the official race, meet the verified performance conditions, reconcile associated resources and deliver the accepted outcome |
| market_state | Actually started race with the buyer's approved fulfilment of the agreed appearance and equivalent proof of delivery |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide one agreed competitive sporting appearance as an individual own-account athlete at the identified official road marathon |
| How much | One actually fulfilled and accepted competitive appearance |
| How well | Verify separately the own-account provider, contractual appearance fee obligation, actual start and official race status, and buyer-accepted performance under the agreed conditions. Require a finish or other sporting outcomes where the contract requires them. |
| How long or cycle | Start with activity specifically attributable to the engagement. Close after actual sporting fulfilment is accepted and its attributable return, equipment and residuals handling have finished. Include real linked preparations and cancellations where specified in the allocation. Monetary settlement is a distinct event. |
| reference_flow_link | fulfilled_marathon_appearance |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fulfilled competitive road marathon appearance by an own-account athlete |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Athlete provider status and buyer, agreed appearance versus prizes and advertising, identified race and competitive class, actual start and final race status, agreed finish/acceptance conditions, preparation and closeout period, actual routes/modes and lodging, training and equipment life attribution, failed/outstanding engagement activity, provider and residual boundaries and uncertainty |

Verify actual course start from organizer-certified start records, corroborated timing evidence or official race evidence sufficient to establish the same individual actually competed. Gun time, chip time and listed entry have different meanings. Checked-in and not started (DNS), an invitation, roster, fee, paid cancellation or deferred entry never constitutes delivery. A did-not-finish (DNF) entry is eligible only where an actual start and other contracted conditions are satisfied and the buyer confirms fulfilment of that agreed route. Treat disqualification, removed or unclear results as unresolved or failed unless the authoritative race disposition and documented contractual acceptance establish eligibility under the applicable rules. Keep entire undelivered engagement resources separately traceable. One accepted appearance is counted once despite multiple payments or rankings.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_fulfilled_appearance | fulfilled_marathon_appearance | Number of items | item | Count one accepted athlete, race edition and qualifying contracted appearance with verified start, accepted disposition and any specified finish condition. Reconcile non-starts, incomplete work and duplicate payment records. |
| measure_passenger_activity | air_passenger_service, rail_passenger_service | Transport performance | pkm | Use actual boarded traveled legs with declared air class or rail service and supported distance on the linked dataset definition. When a supplier instead bases its activity on vehicle movement, establish actual passenger attribution once and use the compatible unit and linkage. |
| measure_vehicle_activity | car_transfer_service | Length | km | Record measured or supported route distance per actual road vehicle leg under a compatible provider basis and occupancy or dedicated status. Separate different modes and exclude duplicate fuel where the transport service already includes it. |
| verify_rooms_and_training | hotel_room_service, indoor_facility_service, treadmill_grid | Number of items, duration or energy as listed | item, h or kWh as listed | State one hotel item as one supplied room-night before occupant attribution. Log actual facility duty in hours for the declared service. Meter disjoint electricity for actual treadmill operation including required support duty. |
| distinguish_material_quantities | training_shoe_asset, competition_shoe_asset, competition_singlet_asset, supplied_energy_gel, exercise_mains_water, bottled_drinking_water, collected_gel_wrapper, retired_shoe_waste | Items, volume or mass as listed | item, L or kg as listed | Keep one identified pair as one footwear item, do not infer lifespan from ownership duration without use evidence. Record net volume, received/unused/consumed product and actual residual quantities and destinations in the stated bases. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified independent athlete and buyer with written or otherwise verifiable competitive appearance conditions, race edition and contracted duties |
| starting_condition_role | A governed agreement establishes the scope of competitive service. It cannot by itself establish actual participation or delivered performance. |
| product_classification_scope | An individual acting on their own account providing a contracted sporting appearance at a competitive road marathon |
| recursive_input_rule | Include actual directly attributable preparatory, equipment, nutritional and logistics activities and their supplier processes once, with verified share drivers. Keep athlete's activities distinct from race organization and separately commissioned advertising. |
| upstream_dataset_requirement | Actual route, mode/class, occupancy, supplier hotel and training facility functions, metered electricity geography, item-level equipment cover and life, actual product contents/packaging and receiving waste routes |
| disclosure | Identify own-account and employment/agency evidence, signed terms, actual race and acceptance, financial role distinctions, athlete/organizer provision, cancellation and resource boundary, and missing measurement/identity. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_operator | arrange_and_travel, fulfilled_marathon_appearance | Establish own-account status from actual party to the service agreement and responsibility for delivery, business or service documentation and corroboration of the organizer/agent payment role. Exclude participation as a worker performing for an employer. Verify whether a club or agency acts as employer, buyer, agent or reimbursement administrator. A payment receipt, event credential or sponsorship alone cannot establish own-account status. | unsd-cpc-own-account-athlete, ottawa-elite-policy, wa-road-race-regulations |
| boundary_financial_records | arrange_and_travel, reconcile_appearance | Identify appearance fee terms independently of prizes, performance bonuses and reimbursed expenses. Verify the corresponding prior agreement and later disbursement or open payable if relevant. Exclude all financial transactions as physical exchanges. For in-kind supplies, account for actual resources at the point of provision. | ottawa-elite-policy, ottawa-elite-info, wa-road-race-regulations |
| boundary_preparation | prepare_to_race, arrange_and_travel | Begin with actual work tied to the contract. Subdivide event-specific workouts, inspections, travel and supplies from recurring fitness, personal detours and separately sold coaching or commercial work. Track coaching only where purchased specifically as an input to the declared athlete performance, with independent service conditions. | ottawa-elite-info, wa-road-race-regulations, pef-physical-allocation |
| boundary_fulfilment | race_and_consume, reconcile_appearance, fulfilled_marathon_appearance | Require actual competitive start and verified buyer-accepted sporting fulfilment. Include covered return and inventory/waste transfer through closure. Keep participant status, accepted performance and payments distinct. Exclude event organizer systems, downstream publicity, and fees for non-start or cancelled races from the output count. | ottawa-2026-marathon, ottawa-actual-leaderboard, ottawa-result-definitions, ottawa-elite-policy |
| boundary_shared_supplies | arrange_and_travel, prepare_to_race, race_and_consume | Link actual transport, temporary accommodation and training service packages or disjoint components. Include the athlete's actual share of organizer-arranged lodging or supplies where physically delivered. Leave generalized event infrastructure and unrelated athlete services outside. | ottawa-elite-policy, wa-road-race-regulations, pef-physical-allocation |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `arrange_and_travel` | Confirm contracting roles and meet-specific travel | required | Verify commercial status separately from delivery and record actual travel, accommodation and administration caused by the agreed appearance. | engagement preparation and logistics | per reference flow |
| `prepare_to_race` | Conduct attributable competition preparation | required | Keep actual training and readying work that serves the covered appearance and segregate personal/different commercial activity. | race preparation | per reference flow |
| `race_and_consume` | Deliver the contracted competitive performance | required | Establish actual start, course/marathon category, disposition and accepted competitive fulfilment with attributable equipment and supplies. | reference athlete service | per reference flow |
| `reconcile_appearance` | Verify handoff and closeout material responsibility | required | Reconcile approved appearance and residuals through return and resource closeout. Treat later accounting and unrelated products separately. | accepted performance and actual waste routing record | per reference flow |

The cards specify representative exchanges. Include each exchange when its stated conditions occur. Verify its actual supplier or recipient.

### Process: Confirm contracting roles and meet-specific travel (`arrange_and_travel`)

#### Inputs

##### Product flows

###### Delivered grid electricity for arranging the athlete's specific engagement (`admin_grid`)

Meter disjoint attributable organizer-facing document preparation and coordination if material. Remove general coaching, marketing and separately billed recording or hosting scope.

- Selected flow: Delivered grid electricity for arranging the athlete's specific engagement
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_admin.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_admin`

###### Scheduled commercial air passenger transport for the athlete (`air_passenger_service`)

Use when flight legs were actually flown. Match routes, class and provider unit. Keep actual covered outbound, return and rerouting. Separate any ticketed companion or cargo and unrelated travel according to the study boundary. Do not add a generic fuel factor to an already modelled transporter service.

- Selected flow: Scheduled commercial air passenger transport for the athlete
- Flow property / unit: Passenger transport performance / pkm
- Amount rule: Attributable quantity per reference flow from cp_air.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_air`
- Sources: `ottawa-elite-policy`; `wa-road-race-regulations`

###### Commercial rail passenger transport for the athlete (`rail_passenger_service`)

Use only actual boarded train legs with supported actual route and class/unit where relevant. A rail booking later substituted by air travel does not add rail activity.

- Selected flow: Commercial rail passenger transport for the athlete
- Flow property / unit: Passenger transport performance / pkm
- Amount rule: Attributable quantity per reference flow from cp_rail.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rail`
- Sources: `ottawa-elite-policy`

###### Hired road passenger car transfer for the athlete on a vehicle-kilometre basis (`car_transfer_service`)

Record actual transfer kilometres supported by provider records and eligible shared rider/vehicle duty with agreed distance basis. Where another transport basis applies use the matching single mode exchange. Do not allocate per passenger to a taxi vehicle share and then repeat the same passenger share under an already allocated passenger-kilometre dataset.

- Selected flow: Hired road passenger car transfer for the athlete on a vehicle-kilometre basis
- Flow property / unit: Length / km
- Amount rule: Attributable quantity per reference flow from cp_car.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_car`
- Sources: `ottawa-elite-policy`; `pef-physical-allocation`

###### Hotel room accommodation serving the athlete (`hotel_room_service`)

One item is one hotel room-night before assignment to occupants. Attribute only actual covered used nights, including verified organizer provision. Allocate a shared room once among actual beneficiaries. Separate lodging laundry, breakfast and other services only where not included in the supplier's services already.

- Selected flow: Hotel room accommodation serving the athlete
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_hotel.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hotel`
- Sources: `ottawa-elite-policy`; `ottawa-elite-info`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Conduct attributable competition preparation (`prepare_to_race`)

#### Inputs

##### Product flows

###### Contracted indoor training facility access required for the appearance (`indoor_facility_service`)

Use only where training access has verified physical link to the race, actual occupied/support hours and supplied equipment scope. Facility service and separately measured or purchased equipment and utilities are disjoint.

- Selected flow: Contracted indoor training facility access required for the appearance
- Flow property / unit: Duration / h
- Amount rule: Attributable quantity per reference flow from cp_gym.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_gym`
- Sources: `pef-physical-allocation`

###### Delivered grid electricity for separately accounted treadmill preparation (`treadmill_grid`)

Use for actual separately measured electricity from treadmill active/idle duty if required for the studied appearance. Distinguish trainer power, charge if applicable and purchased facility bundles. Outdoor running is not converted to electricity.

- Selected flow: Delivered grid electricity for separately accounted treadmill preparation
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_treadmill.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treadmill`
- Sources: `pef-physical-allocation`

###### Pair of running shoes used for attributable training (`training_shoe_asset`)

Track actual running shoe pair and the supported training duty in documented running kilometres or a consistent compatible technical-use basis. For the same pair used in training and races, split disjoint session records under a single life denominator once. Do not invent product life, mileage or embodied amounts.

- Selected flow: Pair of running shoes used for attributable training
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_training_shoes.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_training_shoes`
- Sources: `wa-road-race-regulations`; `pef-physical-allocation`

###### Potable mains water supplied for attributable athlete preparation (`exercise_mains_water`)

Measure actual support hydration and appliance-related draws specific to the covered workouts where attributable, separately from supplied packaged beverages and general lifestyle use. Retained water or effluent routes are distinct when material.

- Selected flow: Potable mains water supplied for attributable athlete preparation
- Flow property / unit: Volume / L
- Amount rule: Attributable quantity per reference flow from cp_mains_water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mains_water`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Deliver the contracted competitive performance (`race_and_consume`)

#### Inputs

##### Product flows

###### Pair of running shoes used in the contracted marathon appearance (`competition_shoe_asset`)

Use actual pair and event duty including distinct covered warm-up and race kilometres. Track same pair across all trade and nontrade use contributing to wear. Align manufacture, maintenance and retirement stages with any linked item dataset.

- Selected flow: Pair of running shoes used in the contracted marathon appearance
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_competition_shoes.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_competition_shoes`
- Sources: `wa-road-race-regulations`; `pef-physical-allocation`

###### Reusable running singlet worn for the sporting appearance (`competition_singlet_asset`)

Record actual apparel and the portion of documented technical wears or wash-assisted service life supporting the appearance. Separate agreed sponsorship display deliverables and include real laundering once where distinct and material.

- Selected flow: Reusable running singlet worn for the sporting appearance
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_singlet.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_singlet`
- Sources: `wa-road-race-regulations`; `pef-physical-allocation`

###### Packaged carbohydrate gel supplied to the marathon athlete (`supplied_energy_gel`)

Use when actual gel is issued for the sporting appearance. Record net contents and actual package configuration, consumed, retained or discarded amounts and origin (athlete or organizer). Distinct supplied food products or supplements each need their own physical evidence.

- Selected flow: Packaged carbohydrate gel supplied to the marathon athlete
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_gel.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_gel`
- Sources: `wa-road-race-regulations`

###### Packaged still drinking water supplied for the sporting appearance (`bottled_drinking_water`)

Verify actual offered and used volumes plus return/dedicated waste. Use a process for the actual container and drinking water supply scope. Where a water station draws from a communal tank allocate actual athlete share on a physical basis and use the correct alternative flow.

- Selected flow: Packaged still drinking water supplied for the sporting appearance
- Flow property / unit: Volume / L
- Amount rule: Attributable quantity per reference flow from cp_bottle.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_bottle`
- Sources: `wa-road-race-regulations`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

###### Fulfilled competitive road marathon appearance by an own-account athlete (`fulfilled_marathon_appearance`)

One fulfilled competition appearance with actual start and accepted sporting scope. Confirm actual own-account performer and applicable race disposition and acceptance evidence. Buyer fees, roster, prizes or compensated cancellation alone are insufficient.

- Selected flow: Fulfilled competitive road marathon appearance by an own-account athlete
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_appearance`
- Sources: `unsd-cpc-own-account-athlete`; `ottawa-elite-policy`; `ottawa-2026-marathon`; `ottawa-result-definitions`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Verify handoff and closeout material responsibility (`reconcile_appearance`)

#### Inputs

##### Product flows

###### Delivered grid electricity for athlete appearance evidence and closeout (`closeout_grid`)

Use actual attributable work of obtaining independent race evidence and organizer acceptance, and covered records until closeout. Subdivide general accounting, fitness or post-race commercial communication, and do not count organizer timing power.

- Selected flow: Delivered grid electricity for athlete appearance evidence and closeout
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_closure.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_closure`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

###### Collected flexible gel packaging waste from attributable athlete consumption (`collected_gel_wrapper`)

Use only for actual documented separately collected wrapper mass and known handler. If it is placed in a joint event collection stream, record actual share and receiving route as its matching physical waste stream, once. Unverified littering is not a default.

- Selected flow: Collected flexible gel packaging waste from attributable athlete consumption
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_gel_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_gel_waste`
- Sources: `wa-road-race-regulations`; `pef-physical-allocation`

###### Used running shoes transferred to a verified waste handler (`retired_shoe_waste`)

Track actual retirement and recipient. Allocate the applicable lifecycle share consistent with the pair's use and upstream link. Keep donation, functional reuse or resale distinct from handing over waste. Do not assume last race bears all disposal or credit for reuse.

- Selected flow: Used running shoes transferred to a verified waste handler
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_shoe_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_shoe_waste`
- Sources: `pef-physical-allocation`

###### Separately collected spent PET water bottles attributable to the athlete (`collected_pet_bottle`)

Include if the containers are identified as PET and sent to the actual separate stream. Match actual collected mass and receiving organization to packaging supply and avoid assuming recycling, collecting all bottles or counting caps of different material in this exchange.

- Selected flow: Separately collected spent PET water bottles attributable to the athlete
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_bottle_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_bottle_waste`
- Sources: `pef-physical-allocation`

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

## 7. Allocation and Multifunctionality

| rule_id | Applies to | Rule | Evidence | source_ids |
| --- | --- | --- | --- | --- |
| subdivide_roles_and_purposes | arrange_and_travel, prepare_to_race, race_and_consume, reconcile_appearance | Subdivide athlete performance, sponsorship deliverables, routine health/fitness and other races before sharing burdens. Assign exclusive documented tasks directly. Charge buyer-provided or reimbursed physical activity to the athlete service once if it actually served the studied engagement, regardless of who paid. Keep independent event organizer duties and unrelated travel out. | Contract line items, equipment issues and benefit logs, actual planned and executed activities, observed trips and documented authority | ottawa-elite-info, ottawa-elite-policy, wa-road-race-regulations, pef-physical-allocation |
| allocate_shared_travel | air_passenger_service, rail_passenger_service, car_transfer_service, hotel_room_service | Divide mixed-purpose itineraries into actual legs and lodging dates first. Assign an additional leg or night only to the purpose that caused its use, and split any genuinely common leg or night from a positive total using a physical occupancy or use-based driver. Use carried distance per person only where the purchased dataset has that unit. Divide actual vehicle or hotel room activity over all actual beneficiaries only when the product boundary represents a vehicle or room. Keep verified empty legs, rental idle periods and additional travel with their actual cause and service coverage. | Tickets and travelled evidence, routes/classes, all-occupant records/eligible use, contracts and scope, allocation reconciliation | ottawa-elite-policy, pef-physical-allocation |
| allocate_preparation | indoor_facility_service, treadmill_grid, training_shoe_asset, exercise_mains_water | Use logged dedicated work for the covered appearance first. For common physical preparation among identifiable future engagements use an observed relevant equivalent duty over the total eligible and other use under the same unit. Test whether the work actually serves those events. Disclose separate baseline ongoing personal training and unsupported race shares. A programme title, fee or finishing time alone does not establish responsibility. | Training plan and actual session log, explicit event and objective, wardrobe/equipment/use records, supplies and estimated shares validated against totals | wa-road-race-regulations, pef-physical-allocation |
| allocate_wear_and_support | competition_shoe_asset, competition_singlet_asset, supplied_energy_gel, bottled_drinking_water, retired_shoe_waste | Track actual owned or supplied items and their use. Assign consumed items or wasted dedicated supplies to the qualifying use after stock reconciliation. For reused gear distinguish actual sports, training, advertising and other duties on one lifetime basis. Keep retirement share matched to item use and pickup/treatment coverage. | Batch, issuer, actual condition and use logs, lifetime evidence and receiving routes | wa-road-race-regulations, pef-physical-allocation |
| allocate_failed_and_pending | arrange_and_travel, prepare_to_race, reconcile_appearance, fulfilled_marathon_appearance | Record actual travel and other activity on a cancelled or changed engagement even if paid or reimbursed. Open or independent failed work stays separately identified. Attribute shared preparations, replacement work and cancelled segments to the accepted engagement only when actual physical linkage to the same delivered service is documented. A cohort with no verified deliveries remains without a per-appearance result. | Executed itinerary, actual supplies, cancellation and scope changes, acceptance and closed-cohort decision | ottawa-elite-policy, pef-physical-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Use the edition, engagement and athlete business record to link actual competitive start, documented contract compliance and resource handoffs. Locate the buyer's independent acceptance and independently check any promised finish or performance criterion. Limit public reporting to necessary release data. Keep actual beneficial activity distinct from administrative payments, and differentiate actual zero, missing and out-of-scope activity.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_admin` | `arrange_and_travel` | Delivered grid electricity for arranging the athlete's specific engagement | Own-account preparation electricity log | Activity code, meter/device id, setup/time interval, energy plus other room or shared work | Meter actual engagement work. Partition common home/office desk on documented actual device/use. Keep digital provider boundaries outside direct meter. | kWh | Per attributable block | Actual engagement-specific prep and coordination | Declaring athlete's relevant working locations | per reference flow | Meter/device log quality and time partition |
| `cp_air` | `arrange_and_travel` | Scheduled commercial air passenger transport for the athlete | Transport booking and boarding record | Airports and flown legs, passenger/cabin class, evidence of travelled distance and ticket scope | Confirm actual boarded and replacements/return legs. Use provider distance definition, disclose modeled distance if records have no operated routing or actual distance. | pkm | Each actual flown leg | Outbound, actual reroutings and attributable return | Each airport pairing and cabin where used | per reference flow | Actual flight confirmation and relevant allocation/baggage coverage |
| `cp_rail` | `arrange_and_travel` | Commercial rail passenger transport for the athlete | Rail operator itinerary and travelled proof | Passenger key, stations, operator, ticket category and available route distance | Use actual traveled routes, including any covered onward connection, reconciled to approved basis. Remove declined changes and private legs. | pkm | Each actually ridden leg | During engagement trip and agreed return | Travelled rail track within the declared route | per reference flow | Travel verification and consistent distance documentation |
| `cp_car` | `arrange_and_travel` | Hired road passenger car transfer for the athlete on a vehicle-kilometre basis | Road transport and occupancy log | Actual km per vehicle leg with travellers and responsibilities, supplier unit and receipt | Link provider odometer, invoice route or compatible verified map route to actual rider list. Split only actual jointly used vehicle service portion and verify idle/wait or empty-return scope. | km | Per vehicle leg | Actual supplied engagement travel and return | Access, local transport or other indicated road legs | per reference flow | Service basis, capacity, occupancy and link without duplicate fuel |
| `cp_hotel` | `arrange_and_travel` | Hotel room accommodation serving the athlete | Accommodation and actual occupancy record | Property and room class, arrival/departure, nights used, private splits, actual occupants and bundled functions | Reconcile room-night with actual occupancy and covered schedule. Separate shared room allocation, meals/laundry if not already included, and personal extensions. | item | Per occupied room-night | From eligible check-in to eligible check-out | Identified property, room and related contract | per reference flow | Venue confirmation, occupied-room reconciliation and supporting scope |
| `cp_gym` | `prepare_to_race` | Contracted indoor training facility access required for the appearance | Training provider access and duty log | Gym contract scope, actual times, provided facilities, shared sessions, responsibility and service identification | Match attended and actually occupied hours to covered training plan. Log any necessary exclusive allocated readiness and nonoverlapping utilities. Do not infer usage from membership tariff. | h | Per actual occupied or provided duty block | Competition-related training, including covered warm-up | Named provider facility and supplied functional use | per reference flow | Confirmed actual attendance/availability and matching supplied scope |
| `cp_treadmill` | `prepare_to_race` | Delivered grid electricity for separately accounted treadmill preparation | Dedicated machine meter and activity record | Plug meter and running machine, session flags, device split, energy and actual use time | Use actual energy records from prepared and active or standby where attributable. Remove any provider or club total already linked as the same activity. | kWh | Per training session/meter interval | Disjoint covered training activity | Indoor device and connected auxiliary load | per reference flow | Calibrated power measure and same-window usage |
| `cp_training_shoes` | `prepare_to_race` | Pair of running shoes used for attributable training | Shoe pair use and technical record | Pair key, type, changes, eligible and all-use distance or verified time, realistic supported life | Match actual training segments to unique pair and calendar. Establish technical life from tracked mileage/condition or relevant equivalent records. Count any race use of same pair in disjoint set only. | item | Per session in which the shoes were worn with campaign life update | Engagement support with linked all-use life including nonstudied projects | Athlete's actual shoes | per reference flow | Verified footwear log, condition and supported all-use denominator |
| `cp_mains_water` | `prepare_to_race` | Potable mains water supplied for attributable athlete preparation | Water issue or volume log | Supply type and eligible consumed or issued volume, shared inventory, equipment and destination | Read actual filling or supply responsibility and undistributed/sharing losses for the attributed training. Separate bottled water or other recipients. | L | Per issue or session | Attributable actual preparation | Appropriate supply source and tap/storage | per reference flow | Verified potable mains, volume basis and waste loss records |
| `cp_competition_shoes` | `race_and_consume` | Pair of running shoes used in the contracted marathon appearance | Race shoe pair wear record | Pair identity and asset life, actual in-bounds warm-up/race distance, other wear and condition | Match race to actually used pair and validated duty. Cross-check training or practice entries cannot appear twice under the same shoe lifetime and eventual end-of-life. | item | Per race and actual warm-up session | Covered warm-up/racing and verified full life | Verified exact pair/material specification | per reference flow | Observed equipment, matched wear basis and asset retired only once |
| `cp_singlet` | `race_and_consume` | Reusable running singlet worn for the sporting appearance | Apparel wear, care and replacement record | Garment identity/material, wear serial/time, care procedure and useful life | Capture actual athlete role, reject separately sold promotional use share, and use supportable wear/life record. Include actual care or replacement once under documented coverage. | item | Per use/wash, reviewed on replacement | Actual apparel use across all purposes | Identified garment for sporting appearance | per reference flow | Issue certificate, clean-use history and documented overlap |
| `cp_gel` | `race_and_consume` | Packaged carbohydrate gel supplied to the marathon athlete | Nutrition supply issue and use | Actual product/net content, packaging, issuer, issued/consumed/returned or discarded | Reconcile actual physical issued gel net mass and same stock. Match package-component responsibility. Separate reusable food containers or food types. | kg | Per issued unit or net aggregate | Actual race support through cleanup/return | Sporting service and relevant feed stations | per reference flow | Supply/personal issue receipts and handling mass balance |
| `cp_bottle` | `race_and_consume` | Packaged still drinking water supplied for the sporting appearance | Packaged water issue log | Water type, net quantity, supplier, event handoff, package and unconsumed quantity | Measure actual water issued and net withdrawn volume by named product. Verify sink/separate packaging or common venue handling without attributing all communal supply. | L | Per actual issued batch | Race support through verified disposition | Athlete-specific and eligible station supply | per reference flow | Effective packaging/volume records and source/recipient evidence |
| `cp_appearance` | `race_and_consume` | Fulfilled competitive road marathon appearance by an own-account athlete | Independence, acceptance and race status evidence | Separate provider/buyer, contract and fee record, edition, start status and proof, official disposition, acceptance and closeout dates | Match actual race start, official status and verified compliance/acceptance to the identified own-account athlete. Mark cancellation, failed obligations and incomplete records independently. | item | Per engagement, reconcile on closeout | From eligible preparation until result acceptance and physical closeout | Athlete-provider account and buyer/organizer records | per reference flow | Independent actual start/official record, role evidence, contract and sporting acceptance |
| `cp_closure` | `reconcile_appearance` | Delivered grid electricity for athlete appearance evidence and closeout | Result handoff and closing energy log | Actual device/meter, process times and approval, covered tasks and other desk jobs | Capture metered contribution to matching race record and receipt or equivalent approval. Separate later financial processing and personal or advertisement work. | kWh | Each actual closing or attributable support block | Actual evidence provision through closure | Athlete's designated desk and agreed handoff workflow | per reference flow | Actual device ledger, acceptance timestamps and scope separation |
| `cp_gel_waste` | `reconcile_appearance` | Collected flexible gel packaging waste from attributable athlete consumption | Collection and route confirmation | Wrapper material and mass, venue or own return, sorting scope and actual recipient | Weigh separately collected mass after tare and identify handler. Document mixed-stream alternative and avoid duplicate organizer treatment. | kg | Per verified disposal event | Actual service handoff and associated disposal | Known course or recorded offsite collection | per reference flow | Actual recipient transfer, identity and packaging reconciliation |
| `cp_shoe_waste` | `reconcile_appearance` | Used running shoes transferred to a verified waste handler | Asset retirement and treatment ticket | Pair retired date, actual mass, scheme/transfer class, handler and old asset lifecycle share | Use actual verified disposal of pair and normalized same life share if modeled separately. Retained, donated or continued use remain stock/transfer. | kg | Per actual lifecycle retirement | Verified retirement used for supported life attribution | Actual receiving facility for retired shoes | per reference flow | Proof of receiving and no lifecycle duplication |
| `cp_bottle_waste` | `reconcile_appearance` | Separately collected spent PET water bottles attributable to the athlete | PET collection and weight | Actual verified PET bottles and tared mass, separated caps and final destination | Track actual bottle collection and reject assumed full returns. Link actual certified handler once, process included bottle waste where supplier already covers it without duplicate treatment. | kg | Per actual collected transfer | Covered race use through cleanup and transfer | Named collection stream of actual PET containers | per reference flow | Actual material identity, weighing and traceable recipient |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calculate_delivered_count | fulfilled_marathon_appearance | Let N be the count of distinct eligible athlete, edition and covered appearance keys with verified own-account role, actual competitive start and accepted fulfilment. Require N greater than zero. Payment count, placement or prize, paid cancellation and start without documented contractual fulfilment do not count. | Identity and role evidence, sporting fee terms, source race records and recipient acceptance | Positive count of delivered appearances or no normalized result | unsd-cpc-own-account-athlete, ottawa-elite-policy, ottawa-2026-marathon, ottawa-result-definitions |
| normalize_closed_service | all inventory rows | Divide each separately attributed quantity for a closed appearance or homogeneous closed cohort by N. Include actual directly applicable activities, physically verified shares and any already linked replacement activity. Unrelated cancelled or pending work does not provide delivered output and remains separately disclosed. Report attributable prospective uncertainties and actual discarded effort independently before comparison. | All assigned and unmatched physical records, closed period and N | One physical exchange amount per accepted appearance | pef-physical-allocation |
| compute_modes_and_nights | air_passenger_service, rail_passenger_service, car_transfer_service, hotel_room_service | For passenger transport, sum confirmed leg distance times the passenger activity attributable to the appearance on each leg, using the matching supplier unit. For vehicle-distance transfers multiply each compatible leg by the verified athlete share of the vehicle activity, then sum. Multiply each room-night by eligible occupancy duty divided by positive total actual room occupancy duty, then sum. Remove unused reservations, personal extensions and overlaps with linked provider energy or water. | Boarding and trip records, distance basis, actual occupant or room use, bundled coverage | Separate actual transport activities by mode and attributable room-nights | ottawa-elite-policy, pef-physical-allocation |
| reconcile_duty_pools | admin_grid, indoor_facility_service, treadmill_grid, closeout_grid | Subtract disjoint directly assigned loads and excluded uses from same-period actual measured/supplied total. Multiply eligible common remainder by linked actual duty divided by a positive total across all beneficiaries measured on the same driver. Retain unallocated activity and missing records. Do not combine the linked supplied facility process and separately allocated component electricity for the same supplied service. | Meter and duty intervals, pool/zone, operator inventory link and plant scope, all user amounts | Reconciled separate foreground work, electricity and actual supplied scope | pef-physical-allocation |
| share_actual_asset_life | training_shoe_asset, competition_shoe_asset, competition_singlet_asset, retired_shoe_waste | Multiply actual asset count or separate proven lifetime retirement burden by sum of disjoint eligible use divided by the same asset's positive supported all-duty life. Use tracked kilometres for a compatible shoe life basis or independently supported technically equivalent duty. Use wears or another supported apparel duty. For one pair spanning racing and training reconcile both groups to one total life, include other user purposes and never charge full manufacture in both. | Observed pair and garment use, technical life/retirement evidence, usage allocations and comparable units | Separate apportioned equipment units and actual downstream waste where unbundled | wa-road-race-regulations, pef-physical-allocation |
| reconcile_supplies_and_waste | exercise_mains_water, supplied_energy_gel, bottled_drinking_water, collected_gel_wrapper, collected_pet_bottle, retired_shoe_waste | Balance opening stock plus actual issued supplies against consumed, returned or retained material and actual abandoned or collected quantity. Handle net contents and package identities at the right units. Add separate actual water and mixed residual/receiving treatment flows where material, avoiding duplicated event or supplier treatment. Use disposition receipts rather than assuming disposal rates. | Actual issue, provenance, mass/volume, waste/return inventory and destination evidence | Material balances and separately verified responsible streams before normalization | wa-road-race-regulations, pef-physical-allocation |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_contract_and_employment | service provider and governing terms | Identify actual individual own-account delivery, buyer and any employer or representative. Verify distinct contract, paid or payable consideration and compensation modes. Record confidential evidence locally while avoiding unauthorized publishing of names, private records or negotiated sums. | Service agreement and covered scope, evidence of roles and independently attributable remuneration records |
| quality_delivery | official start and accepted race fulfilment | Distinguish actual race start, official status, bundled athletic criteria, required technical meeting/obligations and independent evidence of accepted delivery. An official finish can evidence racing but cannot independently prove the terms. | Organizer race reports/timing, corroborating record, acceptance or equivalent verifier and documented requirements |
| quality_resource_attribution | travel, lodging, training and wear | Preserve actual trips/modes and passenger, provider and room shares, documented timing and comparable activity base, independently served purposes, charging scope and asset-life assumptions/uncertainty. | Boarding and occupancy logs, meter/supplier records, actual role and load drivers, equipment logs and notices |
| quality_supply_and_residual | supplied physical resources and waste | State quantity evidence, measured or justified proxy, confirmed zero, missing/substituted or out of scope. Verify received, used and discarded amounts and handlers. Track uncertain mix or product references explicitly. | Material/weight, issuer and recipient records, issue and disposal timestamps, evidence gaps |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_independent_provider | arrange_and_travel, fulfilled_marathon_appearance | Require both verified own-account service responsibility and a verified competitive appearance agreement, with buyer, employer/agent status, appearance obligation and eligibility kept explicit. Reject an inferred fee or own-account role based only on public prizes, results or sponsorship logos. | unsd-cpc-own-account-athlete, ottawa-elite-policy, ottawa-elite-info, wa-road-race-regulations |
| verify_actual_performance | race_and_consume, fulfilled_marathon_appearance | Verify actual start and official status, the specific acceptance requirement and documented accepted sporting delivery. Reject DNS and compensated cancellation. For DNF, DQ or withdrawn status count only if the applicable fulfillment criteria, validated start/status and buyer acceptance support the covered performance. A required finish cannot be substituted with a start, invitation, prize or payment. | ottawa-2026-marathon, ottawa-actual-leaderboard, ottawa-result-definitions, ottawa-elite-policy |
| verify_trip_and_stock | arrange_and_travel, prepare_to_race, race_and_consume | Trace actual route and required support, shared drivers and scope, compare supplier package and disaggregated process coverage, and evaluate equipment, nutrition, cash-versus-physical distinctions and actual waste transfers. Missing use, unknown quantities and unverified life remain unresolved. | ottawa-elite-policy, wa-road-race-regulations, pef-physical-allocation |
| verify_closure_and_comparability | reconcile_appearance, closeout_grid | Require both verified buyer acceptance and physically attributable return, asset and waste handoff for closure. Compare only compatible sporting commitments, race class and acceptance quality, logistics/training boundaries and scope and allocated equipment duty. Keep later standalone advertising, negotiations and financial activities separate. | ottawa-elite-info, ottawa-elite-policy, pef-physical-allocation |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Own-account contracted competitive road marathon appearance and attributable athlete-side physical activities |
| downstream_use | Model independently verified athlete performance as an input attributable to an identified hosted race or compare equivalent accepted competitive appearances |
| allowed_use | Verified independent performer, sporting contract and comparable athlete delivery with matching impact and resource boundaries |
| excluded_use | Prize-based opportunity footprint, organizer's full race, private training alone, athlete employment, coaching or sponsorship services |
| required_metadata | Role/contract and acceptance boundaries, race and actual start, sport scope, relevant routes, linked supplier coverage and life/stock/waste records |
| required_quality_disclosure | Declared DNS/DNF/DQ/possible cancellation, actual fulfilment and gaps, resource allocation and transport/lodging uncertainty, life estimates and reuse |
| update_trigger | Changed business/competitive role, acceptance and finish conditions, required route/coach/product and equipment or important primary records |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-own-account-athlete | official_guidance | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, PDF p. 528 (96610 and 96511–96512). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Individual athlete acting on own account, distinct from organizing and promoting competitions. |
| ottawa-elite-policy | literature | Run Ottawa, “Elite Athlete Policy & Guidelines”, booking/payment of travel, accommodations and payment of appearance money. https://www.runottawa.ca/torw/runners/pro-policies/ | Real public policy with separate expense reimbursements/prizes and agreed appearance fees, DNS and race-cancellation terms, and actual potential shared hotel service. |
| ottawa-elite-info | literature | Run Ottawa, “Elite Athlete Information: Tamarack Ottawa International Marathon”, 2027 edition, expectations and accommodations. https://www.runottawa.ca/elite-athlete-information-ottawa-marathon/ | Athletic purpose and technical meeting separate from adjacent media/sponsor obligations and use of transport/lodging. No claim about a named competitor's 2026 agreement. |
| wa-road-race-regulations | standard | World Athletics, Label Road Races Regulations, historical August 2022 edition, PDF p. 9 §§6.4–6.5 and p. 12 §§12.3–12.5. https://worldathletics.org/download/download?filename=f6ed5a55-d8b5-44d3-a6a9-1333a0390536.pdf&urlslug=C1.6+-+Label+Road+Race+Regulations | Written appearance contract separate from expense and prize disbursements, event equipment/technical checks and athlete refreshments. Historical, without per-athlete contract terms or numeric inventory. |
| ottawa-2026-marathon | literature | Run Ottawa, official 24 May 2026 post-race account and “Results”. https://www.runottawa.ca/news-item/cheboi-and-aregawi-take-top-prize-in-the-2026-ottawa-international-marathon/ | Actual competitive marathon took place. Separately named result and prize facts are not contract or actual appearance-fee evidence. |
| ottawa-result-definitions | literature | Run Ottawa, “Results”, searchable results and start/finish definitions. https://www.runottawa.ca/torw/races/results/ | Organizer explains distinct gun and chip times. Private or certified timing evidence needed for non-finishers not on public finish lists. |
| ottawa-actual-leaderboard | literature | SportStats, organizer-linked 2026 marathon leaderboard, event 145831. https://sportstats.one/event/ottawa-race-weekend/leaderboard/145831 | Confirms provenance of actual event race-results source. No fee, headcount or personal data extracted into the PCR. |
| pef-physical-allocation | method_factor | European Commission Recommendation (EU) 2021/2279 corrected consolidated text, Annex I §4.5, PDF pp. 87–88. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Subdivide first, maintain evidence for positive physical sharing, and keep boundaries and supplied resources consistent. |
