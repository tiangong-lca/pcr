---
pcr_id: pcr.community-social-and-personal-services.other-services.escort-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Nonsexual adult accompaniment at an agreed social event

## 1. Scope and Applicability

A directly engaged adult companion accompanies an adult client in person at a specified, authorized social event under an agreement for paid platonic companionship. The parties agree on the social function, venue and expected period. A wedding, family celebration or reception can qualify when the companion actually attends with the client in the agreed role. The PCR includes the attributable coordination, provider travel, qualifying presence and closeout. It requires evidence of paid terms and delivered service even when a platform handles neither payout nor attendance. [unsd-cpc-social-event-companion, rentabff-event-scope, rentabff-platform-terms, pay2party-companion-directory]

The UN CPC 3.0 explanatory notes include accompanying a person to a social event under 97910. Rent a BFF's own wedding listing establishes a separately offered platonic social-event role and an agreed duration. It expressly rejects the commercial designation “escort service”. The narrower CPC relation follows the activity described in the UN notes. The platform's published terms describe a booking intermediary and payments with different payees. Pay2Party independently describes adult platonic work, individually agreed expenses and its lack of a completed-booking record for direct arrangements. These public listings and terms establish the offered operational route. They provide no private booking records or measured travel, electricity or hours of individual bookings. [unsd-cpc-social-event-companion, rentabff-event-scope, rentabff-platform-terms, pay2party-companion-directory, rentafriend-marketplace-terms]

Exclude sexual services, free social contact, mere matching or introductions, safeguarding/bodyguard duties, medical and domestic care, transport sold by itself, travel guiding, virtual-only company, event host or performer duties and event or venue production. A paid directory membership or booking fee is not proof of remunerated attendance. Confidential agreements, independent attendance timestamps and remuneration for companionship serve separate evidential purposes. Distinguish direct provider work, paid intermediation when used, admission and carrier supply. [unsd-cpc-social-event-companion, rentabff-platform-terms, rentafriend-hour, rentafriend-duration, rentafriend-marketplace-terms]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.escort-services |
| classification_refs | CPC 3.0 97910 Escort services, narrower candidate scope |
| covered_products | Paid, nonsexual adult in-person accompaniment of an adult client at a specific authorized social event |
| excluded_products | Sexual, free, remote-only, matching, security, medical or domestic care, sold transport, guide, organizer and entertainer services |
| representative_product | One accepted hour of actual co-presence in the agreed social-event companionship role |
| production_route | Agree a paid companion engagement directly or with a supporting intermediary, coordinate venue access, travel as needed, deliver and confirm actual attendance, and complete attributable return and closeout |
| market_state | Actual covered companionship minutes evidenced and accepted under paid terms, documented as a closed engagement |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide confirmed in-person nonsexual companionship by one contracted adult companion accompanying one adult client at an agreed, authorized social event |
| How much | One actual accepted elapsed hour of this service, also usable as the normalization basis for a documented fractional delivery |
| How well | Require mutually agreed role, place and eligible activity, actual in-person presence with the client and client acknowledgement or equivalent corroborated acceptance of the reported period. Link the terms of companion remuneration independently. |
| How long or cycle | Measure service hours from actual authorized start to actual accepted end, net of ineligible intervals. The assessed service boundary starts at attributable arrangement/preparation and closes after both accepted delivery and required attributable return, administration and reset have finished. |
| reference_flow_link | fulfilled_companion_hour |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fulfilled nonsexual adult social-event accompaniment service |
| Reference flow property | Duration `c0447923-0e60-4b3c-97c2-a86dddd9eea5` |
| Reference unit group | Units of time `af638906-3ec7-4314-8de7-f76039f2dd01` |
| Reference unit | h |
| Required qualifiers | Companion and client service-role confirmation, contracted companionship remuneration, actual event type and authorized location, eligible attendance intervals and excluded breaks/waiting, actual acceptance and closure, rescheduling and cancellation, booking channel and supplied activities, actual travel modes and leg attribution, separately supplied venue access and dress requirements, inventory uncertainty and comparability limits |

Count supported current service as elapsed accepted minutes divided by 60. Include required co-presence with the client in the eligible role during the event even if the activity is quiet. Remove independent waiting before entry or away from the client, independent breaks, travel, preparation, idle reserved time and unagreed extensions. Count an extension if agreed, actually delivered and accepted. Count actual accepted partial delivery only if its eligible interval can be verified separately and the revised service is closed. Record the shortfall and remaining promise outside output. Cancellation, blocked entry, no-show, total rejection and entirely waived independent companion service give zero output. An open, unaccepted or unverified episode remains unresolved. Paid terms and any actual settlement or adjustment should be recorded separately from actual service. Never duplicate the same companion's overlapping time across engagements. [rentabff-platform-terms, pay2party-companion-directory, rentafriend-hour, rentafriend-duration]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| measure_actual_attendance | fulfilled_companion_hour | Duration | h | Use actual elapsed eligible verified minutes divided by 60. Deduplicate reissues and overlapping intervals; keep times with offsets if a window crosses midnight or clock changes. |
| measure_support_operations | coordination_grid, booking_platform_service, coordination_device | Energy or number of items as listed | kWh or item as listed | Meter actual physical electricity on a defined supply boundary. Retain supplier service and device fractions in their verified unit and preserve distinct booking, communications and device scopes. |
| measure_supplied_transport | rail_passenger_trip, road_passenger_trip | Passenger transport performance | pkm | Sum actual carrier leg distances multiplied by actual covered companion-equivalent passengers. Keep mode, occupied distance, and carrier's empty-leg coverage distinct. |
| measure_direct_transport | vehicle_petrol, vehicle_charge, provider_vehicle_share, road_fossil_co2 | Volume, energy, number of items or mass as listed | L, kWh, item or kg as listed | Use actual fuel or charged electricity, attributable asset-life duty and direct measured or justified actual fuel-specific tailpipe exchanges. Reconcile energy and asset supply paths with transport operation. |
| measure_needed_admission_and_care | companion_venue_admission, task_garment_share, task_garment_laundering, retired_coordination_device, discarded_task_garment | Number of items or mass as listed | item or kg as listed | Track accepted access or allocable necessary garment use in item; track dry clothing care and actual separated residual masses on each receiving basis. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified adult role and event permission, documented contracted compensation for companionship, expected window and attributed booking, travel, access and ancillary responsibilities |
| starting_condition_role | Order or direct agreement enables the delivery and establishes responsibilities. Actual fulfilled company has an independent measured time and acceptance record. |
| product_classification_scope | A compensated adult companion actually attends an agreed authorized adult client's social event in a strictly nonsexual role. |
| recursive_input_rule | Follow verified provider and contracted supplies for devices, electricity, intermediary use, transport, companion-specific admission and related materials through attributable use and receiving service only once. |
| upstream_dataset_requirement | Verify electricity source and meter/device coverage; actual platform stack responsibilities, covered transport mode/energy, supplier access scope and physical use, materials and geographic/time fit. |
| disclosure | Record agreement, attendance acceptance, fees and payer/payee, closure, actual route and modes, scope and handling by every supplier, attribution, comparability and explicitly unresolved inputs. Public dataset disclosure uses non-identifying keys and aggregated information. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| set_eligible_presence_boundary | deliver_accompaniment, fulfilled_companion_hour, finalize_engagement | Separate the actual elapsed eligible attendance window from required outbound/return logistics and the closeout boundary. Obtain acceptance of specified intervals. Close the inventory only after required return and administrative or physical reset also end; follow independently stored residuals according to disclosed study scope. | unsd-cpc-social-event-companion, rentabff-event-scope, rentafriend-duration |
| distinguish_intermediation | arrange_engagement, coordination_grid, booking_platform_service, coordination_device | Include only attributable provider coordination and actual supplied platform layer. Distinguish directory and matching fees, booking intermediary, independently remunerated companion and processor. Build one accounted ICT layer per real supplier boundary. | rentabff-platform-terms, pay2party-companion-directory, itu-ict-service-model |
| bound_attributable_transport | provide_journey, rail_passenger_trip, road_passenger_trip, vehicle_petrol, vehicle_charge, provider_vehicle_share, road_fossil_co2 | Cover actual provider travel required for the engagement, including justified return, detours or repeated eligible legs. Split independently planned movements and attributable shared journeys. Include client-arranged travel for the companion only for the documented provided share. The client's otherwise independent travel and event logistics are outside the scope. | rentafriend-travel, pay2party-companion-directory, pef-physical-allocation |
| separate_supplied_event_and_materials | deliver_accompaniment, companion_venue_admission, task_garment_share, task_garment_laundering, retired_coordination_device, discarded_task_garment | Include companion-specific admission actually supplied when needed and verified professional garment or related care within the modeled responsibility. Independently supplied services, catering or hospitality, and event production are outside unless a separate required companion supply can be documented and measured. Trace actual assets and residuals to the appropriate receiving party. | rentabff-event-scope, pay2party-companion-directory, pef-physical-allocation |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `arrange_engagement` | Arrange and administer the engagement | required | Document the paid direct companion agreement and the actual coordination channel. Include physical work and supplied support on their observed scope. | Companion coordination and purchased platform or direct channel where used | per reference flow |
| `provide_journey` | Mobilize and return for the engagement | conditional | Include actual necessary provider legs with a verified journey purpose, mode and supply boundary. Walking without a material exchange is documented as such. | Verified transport provision or direct travel energy and assets | per reference flow |
| `deliver_accompaniment` | Deliver accepted in-person attendance | required | The contracted adult companion is present with the client in the agreed social role at an authorized event. Identify accepted actual attendance intervals. | Eligible timed companion service and actual supporting supplies | per reference flow |
| `finalize_engagement` | Close and reset attributable resources | conditional | Include actual post-event closeout and separate garment care or residual handling attributable to the engagement, excluding items included in the supplied service scope. | Evidence of closure and physically separate downstream handling | per reference flow |

The cards specify representative exchanges. Include each exchange when its stated conditions occur. Verify its actual supplier or recipient.

### Process: Arrange and administer the engagement (`arrange_engagement`)

#### Inputs

##### Product flows

###### Grid electricity for provider coordination (`coordination_grid`)

Measure the actual provider device and work area used for scheduling, event changes, verification and closure, including charged-device losses at the electricity source when applicable.

- Selected flow: Grid electricity for provider coordination
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_coordination_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_coordination_power`
- Sources: `itu-ict-service-model`; `pef-physical-allocation`

###### Purchased booking intermediation (`booking_platform_service`)

One supplier-defined completed in-scope booking-support operation as a representative unit only if compatible supplier physical coverage is established. Document booking and reissues, cancellations and payment activity actually used, and delineate included data centre, network and user-device loads. For a different supplier unit use a documented separate exchange and conversion.

- Selected flow: Purchased booking intermediation
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_booking_support.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_booking_support`
- Sources: `rentabff-platform-terms`; `pay2party-companion-directory`; `itu-ict-service-model`

###### Handset or computer capacity used for coordination (`coordination_device`)

Record the attributable manufacturing share of the actual handset or workstation under matched useful lifetime duty. Supply the model, hardware boundary and repair scope. Personal use of the same device shares the denominator where it consumes that same capacity.

- Selected flow: Handset or computer capacity used for coordination
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_coordination_device_duty.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_coordination_device_duty`
- Sources: `itu-ict-service-model`; `pef-physical-allocation`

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

### Process: Mobilize and return for the engagement (`provide_journey`)

#### Inputs

##### Product flows

###### Purchased rail passenger transport (`rail_passenger_trip`)

Record settled actual passenger legs by rail type, route, distance and companion passenger count. Do not add the rail operator's traction energy or rolling stock when covered by the purchased transport dataset.

- Selected flow: Purchased rail passenger transport
- Flow property / unit: Passenger transport performance / pkm
- Amount rule: Attributable quantity per reference flow from cp_rail_leg.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rail_leg`
- Sources: `rentafriend-travel`; `pef-physical-allocation`

###### Purchased road passenger transport (`road_passenger_trip`)

Use an actual contracted road passenger journey and a matched carrier dataset. Taxi or rideshare treatment of empty pickup and repositioning follows the documented carrier boundary. Separate bus or other distinct modes into their own exchanges.

- Selected flow: Purchased road passenger transport
- Flow property / unit: Passenger transport performance / pkm
- Amount rule: Attributable quantity per reference flow from cp_purchased_road_leg.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_purchased_road_leg`
- Sources: `rentafriend-travel`; `pef-physical-allocation`

###### Petrol for provider-operated passenger car (`vehicle_petrol`)

Meter or derive litres actually consumed on eligible directly operated petrol-car legs from measured vehicle duty and reconciled fuel records. Separate tank stocks and all other journeys. Confirm grade and mix; no purchase or reimbursements amount substitutes for fuel used.

- Selected flow: Petrol for provider-operated passenger car
- Flow property / unit: Volume / L
- Amount rule: Attributable quantity per reference flow from cp_petrol_leg.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_petrol_leg`
- Sources: `rentafriend-travel`; `pef-physical-allocation`

###### Grid electricity for provider-operated electric passenger car (`vehicle_charge`)

Record electricity taken at the charger attributable to actual eligible legs with documented loss, power supply and carryover state of charge. Purchased transport already covering traction is a separate scope.

- Selected flow: Grid electricity for provider-operated electric passenger car
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_electric_leg.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_electric_leg`
- Sources: `rentafriend-travel`; `pef-physical-allocation`

###### Provider-operated passenger car lifetime share (`provider_vehicle_share`)

Use the allocated share of the actual directly operated vehicle if its manufacturing and wear are outside other linked coverage. Separate vehicle variant and battery where needed and apply observed distance over compatible total-life distance.

- Selected flow: Provider-operated passenger car lifetime share
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_vehicle_service_life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_vehicle_service_life`
- Sources: `rentafriend-travel`; `pef-physical-allocation`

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

###### Fossil carbon dioxide to air from provider-driven car (`road_fossil_co2`)

Record actual foreground tailpipe fossil carbon dioxide for provider-operated combustion when the linked fuel/vehicle dataset excludes tailpipe use. Use a verified model-specific measurement or characterized carbon balance on actual fuel. Record other material monitored exhaust exchanges separately with actual substance and receiving compartment.

- Selected flow: Fossil carbon dioxide to air from provider-driven car
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_direct_fossil_co2.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_direct_fossil_co2`
- Sources: `pef-physical-allocation`

### Process: Deliver accepted in-person attendance (`deliver_accompaniment`)

#### Inputs

##### Product flows

###### Venue admission procured for companion (`companion_venue_admission`)

Include one verified companion-specific access supplied as a delivery input where required by the agreement and with a matched physical boundary for that access. Distinguish household or guest access and separately supplied spectator services from it. Do not assign the event production or full facility to the companion.

- Selected flow: Venue admission procured for companion
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_necessary_admission.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_necessary_admission`
- Sources: `rentabff-event-scope`; `pay2party-companion-directory`

###### Allocated special-duty garment (`task_garment_share`)

Include actual required special-duty clothing on matched manufacture/use limits, such as reserved formal garments with observed uses and total life or rented garments with verified service coverage listed separately. Ordinary personal clothing already serving daily use is outside this route unless an additional attributable supply or care requirement is evidenced.

- Selected flow: Allocated special-duty garment
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_special_garment.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_special_garment`
- Sources: `rentabff-event-scope`; `pef-physical-allocation`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

###### Fulfilled nonsexual adult social-event accompaniment service (`fulfilled_companion_hour`)

One clock hour of actually fulfilled, accepted in-person companionship covered by a paid service agreement. Convert eligible elapsed minutes to hours. Distinguish plan, waiting, independent breaks and verified delivered periods.

- Selected flow: Fulfilled nonsexual adult social-event accompaniment service
- Flow property / unit: Duration / h
- Amount rule: 1 h
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_actual_attendance`
- Sources: `unsd-cpc-social-event-companion`; `rentabff-event-scope`; `rentabff-platform-terms`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Close and reset attributable resources (`finalize_engagement`)

#### Inputs

##### Product flows

###### Purchased garment laundering for eligible use (`task_garment_laundering`)

Use dry textile mass on the matched contracted water-washing service basis and documented custody. If a different care route or in-house process is present, specify its separate actual process and physical exchanges. Avoid duplicate laundering already covered by rented garments.

- Selected flow: Purchased garment laundering for eligible use
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_garment_care.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_garment_care`
- Sources: `pef-physical-allocation`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

###### Retired allocated electronic coordination equipment (`retired_coordination_device`)

Record the attributable share of actual identified retired mass and verified receiving path only when outside the upstream device dataset, repair or take-back boundary. Document reused, held and separately treated items.

- Selected flow: Retired allocated electronic coordination equipment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_coordination_eol.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_coordination_eol`
- Sources: `itu-ict-service-model`; `pef-physical-allocation`

###### Retired allocated special-duty textile (`discarded_task_garment`)

Record separate actual discarded special-duty textile and destination where within the disclosed attributable asset boundary and not included in the provider supply. Document repair, reuse or storage before declaring waste.

- Selected flow: Retired allocated special-duty textile
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_garment_eol.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_garment_eol`
- Sources: `pef-physical-allocation`

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

## 7. Allocation and Multifunctionality

| rule_id | Applies to | Rule | Evidence | source_ids |
| --- | --- | --- | --- | --- |
| assign_coordination_layers | arrange_engagement, coordination_grid, booking_platform_service, coordination_device | Subdivide dedicated sessions and use measured device/circuit use first. Where a common ICT or support resource serves several activities, allocate only its net remainder over all actual beneficiaries on a demonstrated physical driver, such as compatible active device time, transferred data or reserved processing where it predicts measured capacity or energy. Actual platform supplier scope takes priority over a separately estimated overlapping layer. | Actual activity, supply and usage records matched to physical measurements, active/idle coverage, intermediary scope, all-user denominator | rentabff-platform-terms, pay2party-companion-directory, itu-ict-service-model, pef-physical-allocation |
| assign_shared_mobility | provide_journey, rail_passenger_trip, road_passenger_trip, vehicle_petrol, vehicle_charge, provider_vehicle_share, road_fossil_co2 | Subdivide actual physical legs and directly attributable detours, scheduled carrier modes and provider-operated vehicles first. For remaining multipurpose vehicle legs, allocate by supported purpose and seat occupancy or passenger-distance when the selected transport service is physically compatible. Include all beneficiaries of the common leg in the denominator. A private itinerary or a zero-companion-cause detour stays separate. An agreed allocation of the fare is evidence of payment responsibility only. | Actual route/activity, occupied and empty km, passenger counts, propulsion and verified trip purposes, all-use movements | rentafriend-travel, pay2party-companion-directory, pef-physical-allocation |
| assign_shared_admission_and_care | companion_venue_admission, task_garment_share, task_garment_laundering | Use actual companion-specific procured admission and required garment or care first. Where components cannot be directly separated, use attributable use with units and scope that correspond to measured event admission service or garment capacity. Avoid assigning unrelated client and other entrant use or a whole event to the companion. | Utilized access or segregated permit, actual dress and use history, provider scope, shared-user and dry-weight records | rentabff-event-scope, pay2party-companion-directory, pef-physical-allocation |
| assign_retried_or_failed_engagements | arrange_engagement, provide_journey, deliver_accompaniment, finalize_engagement, fulfilled_companion_hour | Keep actual failed bookings, denied entry, nonattendance, payment reversals and rearrangement physical activity in separate records. Account for verified actual retries of the same closed delivered engagement and routine co-serving overhead only where linked to it or to its supported comparable service cohort. Isolate unrelated failed episodes and never add their booked or billed hours to output. | Matched agreement/version, reversal, attendance, no-show, route and actual closure records with a physical link | rentabff-platform-terms, pay2party-companion-directory, pef-physical-allocation |
| assign_actual_asset_life | coordination_device, provider_vehicle_share, task_garment_share, retired_coordination_device, discarded_task_garment | Use documented attributable equivalent use and positive whole-life use for the same physical asset and comparable wear. Components with different life or included in upstream supply require separate scope decisions. Apply the relevant asset fraction to separate verified actual retirement burden. | Asset identification, active duty, equivalent vehicle-km or actual compatible garment wear, full-life and maintenance records, actual custody | itu-ict-service-model, pef-physical-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Keep protected agreement, remuneration, actual attendance, physical logistics, supplier and acceptance records linked by a pseudonymous engagement identifier. Record planned and actual time separately. Disclose measured absence, exclusion and missing information as different states. Retain time and site coverage boundaries before aggregating.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_coordination_power` | `arrange_engagement` | Grid electricity for provider coordination | Device and circuit log | Meter and supply, session timestamps, watts or accumulated kWh, recharge share, common and direct loads, direct or platform tasks | Read meter or integrate validated measured power over actual task phases; separate charging, other use and allocated support room coverage. | kWh | Each window or representative metered cohort | Planning through terminal follow-up | Provider devices and electricity supply only | per reference flow | Calibrated readings, disjoint device/space membership and actual matched activity or justified no load |
| `cp_booking_support` | `arrange_engagement` | Purchased booking intermediation | Contract, operation and supplier boundary record | Booking/idempotency key, operation type, retry/release, physical scope, usage and supplier unit, duplicate layers | Reconcile completed or consumed support activity and actual metadata with compatible supplier coverage; separately record allocated idle or unsuccessful work if physically supported. | item | Per supplied engagement and covered cohort | Request through attributable closing operations | Purchased platform boundary, including only confirmed layers | per reference flow | Supplier boundary and physical quantity, disjoint with private device and access records |
| `cp_coordination_device_duty` | `arrange_engagement` | Handset or computer capacity used for coordination | Device and lifetime duty record | Device model, repairs, active device use or reserved capacity, use by class, lifetime or documented representative life, charging boundary | Use measured use and an equivalent total lifetime basis; include non-service shared use in the denominator and adjust for actual duty if needed. | item | By device and reassessed when duty or lifetime changes | Actual or evidenced positive comparable life | Identified device supporting provider coordination; all equivalent uses | per reference flow | Responsible party and repair coverage, full-life evidence and attribution logs |
| `cp_rail_leg` | `provide_journey` | Purchased rail passenger transport | Route and operator record | Actual boarding and alighting, segment length, class/rail technology, one or more actual companion passengers, coverage | Match actual report or used ticket to segments and measured or operator distances, then multiply segment km by actual covered companion passengers. | pkm | Each traveled rail leg | Relevant outward, return or linked repeat travel | Actual rail carrier; split other modes | per reference flow | Used or independently corroborated itinerary, km source and service boundary |
| `cp_purchased_road_leg` | `provide_journey` | Purchased road passenger transport | Actual trip and provider record | Trip id, actual onboard route, passenger attribution, occupied and empty km boundary, vehicle technology, class and payer | Derive pkm from supported actual passenger legs; check whether attributed dispatch/repositioning and vehicle or traction are covered by carrier scope. | pkm | Each separate carrier and journey leg | Actual request to completed leg within the study boundary | Purchased road carrier, excluding direct vehicle measurement | per reference flow | Trip proof, carrier inventory scope, reconciled pkm and vehicle coverage |
| `cp_petrol_leg` | `provide_journey` | Petrol for provider-operated passenger car | Fuel and vehicle operation record | Liter grade, odometer by leg, fuel draw or matching tank balance, occupancy and purpose, fuel coverage | Use actual onboard fuel or tank-record reconciliation with actual route and duty; disaggregate attributable legs and unused fuel. | L | Each provider-operated petrol leg or meter cohort | Matching operating and stock windows | Actual directly operated vehicle, tank and actual passengers | per reference flow | Source of measured liters, activity and occupancy, actual fuel specification and separated external transport |
| `cp_electric_leg` | `provide_journey` | Grid electricity for provider-operated electric passenger car | Metered charge and duty record | Charging point, grid kWh, losses, trajectory and operation, initial/final charge state, mixed-use scope | Attribute actual measured charger input to battery use and route-specific draw, reconciling charging and carryover periods. | kWh | Each affected charging window and leg | Stock-balanced charge and travel cohorts | Actual power supply, charger and directly operated car | per reference flow | Meter or provider kWh, actual vehicle record, scope and stock reconciliation |
| `cp_vehicle_service_life` | `provide_journey` | Provider-operated passenger car lifetime share | Asset and all-use travel record | Vehicle identity, manufacturer scope, vehicle-km leg and attributed share, lifetime vehicle-km, battery and maintenance cover | Divide attributed compatible duty by demonstrated or documented representative equivalent whole vehicle life; subdivide separately replaced items if coverage permits. | item | Each separately measured vehicle over eligible operating periods | Positive whole-life basis of identified vehicle | Directly operated car and disjoint asset components | per reference flow | Actual odometer and scope, traffic and use allocation, justified lifetime |
| `cp_direct_fossil_co2` | `provide_journey` | Fossil carbon dioxide to air from provider-driven car | Measured exhaust or fuel characterization record | Applicable leg/fuel, amount and measured or documented fossil carbon, oxidation and data scope, compartment | Use validated foreground exhaust or justified carbon balance matched to the actual fuel, with corresponding segment and shared-duty allocation. | kg | Each combustion duty cohort | Actual operated segments only | Direct exhaust to air; avoid purchased transport/use-stage overlap | per reference flow | Validated measurement or actual fuel-specific characterization, separation of fossil and other sources |
| `cp_necessary_admission` | `deliver_accompaniment` | Venue admission procured for companion | Contract, admission and supplier coverage record | Responsibility, actual utilized companion ticket or pass use, venue type, identified supplied access boundary, other entrants and services | Verify actual admission provided to the companion and the supplier-allocation scope it represents. Where physical supply cannot be separated from a bundle, retain a scope gap. | item | Per actual required admission | Actual allowed access for qualifying engagement | Companion-only procured admission and verified attributable scope | per reference flow | Used admission proof, other entrants and provider responsibility, no whole-event substitution |
| `cp_special_garment` | `deliver_accompaniment` | Allocated special-duty garment | Actual wardrobe issue and lifetime use record | Identified material, release/return and actual wear, special requirement, documented whole-life wears, other wears, rental and maintenance scope | Use documented necessary garment use over matched actual or justified life across all uses, and record an actual rented service separately if present. | item | Each release/wear record and garment | Actual wears and matched usable lifetime | Task-attributable clothing only, check supplier boundaries | per reference flow | Purchase/issue, condition and repair/use history and supplier records |
| `cp_actual_attendance` | `deliver_accompaniment` | Fulfilled nonsexual adult social-event accompaniment service | Agreement, separate attendance and acceptance record | Pseudonymous engagement and companion, authorized venue, agreed role, timestamps including exclusions and extensions, paid-service terms, at least two corroborating sources including actual acceptance, closure | Merge overlapping accepted intervals of the same companion and engagement and remove separately excluded periods before minutes divided by 60. Retain actual closed accepted partial delivery separately with its reasons. | h | Each start/stop and changed stage | From actual authorized start to acknowledged end; reconcile completed closeout separately | Actual paid companion with client at the declared social event | per reference flow | Authorized venue, scope and acceptance, two corroborating records, engagement reconciliation and protected personal data |
| `cp_garment_care` | `finalize_engagement` | Purchased garment laundering for eligible use | Laundry mass and handoff record | Actual item id, dry mass, care route, provider intake/return, detergent/energy scope as supplied, other users, downtime | Weigh dry garment or use validated dry-equivalent conversion; assign only attributable care and one actual compatible supplier service. | kg | Per actual wash and return batch | From issue/check-in to returned care | Contracted water-wash provider, excluding same coverage in rental | per reference flow | Actual dry weights and custody, supplier mode and boundary |
| `cp_coordination_eol` | `finalize_engagement` | Retired allocated electronic coordination equipment | Device weight and custody record | Actual device id, net weighed mass, reuse, storage, receiving treatment, asset coverage and attribution | Trace physical receipt or documented retained stock with actual net mass. Apply same eligible asset share to separate retirement burden on compatible scope. | kg | By actual disposition and compatible use class | Through verified transfer or identified retained status | Reported physical residual and actual receiving operator | per reference flow | Tare, device match, private custody and linked treatment without overlap |
| `cp_garment_eol` | `finalize_engagement` | Retired allocated special-duty textile | Textile weigh and receiving record | Actual item and material, weight, condition and reuse, receiving operator, supplier and asset coverage | Measure actual separable discarded mass and apply the documented eligible wear fraction if shared over its life; clarify reuse or return before discard. | kg | Per actual discard or verifiable continued use | Through verified receipt or report retained share | Actual independent garment residual and recipient | per reference flow | Verified material and net amount; status, receiver and supplier coverage reconciled |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calculate_eligible_hours | fulfilled_companion_hour, deliver_accompaniment, finalize_engagement | For each unique closed engagement, let m be the union duration in actual elapsed minutes of eligible, delivered and accepted co-presence intervals after exclusions. Resolve overlaps for each companion across engagement keys. Sum m across the chosen closed comparable cohort and divide by 60 to obtain H. Use verified partial deliveries and extensions where eligible; absent, refused, unverified, open attendance acceptance or fee-only episodes provide no eligible hours. H must be finite and positive. | Time with offsets, role, agreed original and revised schedules, qualified co-presence and acceptance, direct paid terms, closure | Total verified delivered companion-hours H; no normalized result when H is absent or zero | unsd-cpc-social-event-companion, rentabff-event-scope, rentabff-platform-terms, pay2party-companion-directory, rentafriend-duration |
| normalize_by_actual_time | all inventory rows | Divide each exchange's directly attributable quantity plus physically supported shares of common loads by the same cohort H. Keep linked retries and attributable readiness within scope. Maintain separate physical inventories of unrelated failed engagements or pending loads. Normalize only where the adopted attribution and outputs share the declared closed scope and H is positive. | Actual traceable quantities, evidenced shares and complete eligible H on the common period and service scope | Physical inventory per actual fulfilled hour | pef-physical-allocation |
| calculate_matched_coordination | coordination_grid, booking_platform_service, coordination_device | Quantify provider electricity from the meter or validated active and standby power integrated over actual attributed seconds with the relevant unit conversion. For a shared meter or supplier load subtract documented disjoint direct quantities first and apply the eligible driver over the matching positive all-user total. Actual platform support items must have a supplier-defined scope and measured use; payment amount or theoretical operations do not provide physical quantity. | Meter/power trace, timestamp, recharge, common and direct duties, platform operations and layer coverage, available supplier quantities | Verified disjoint physical electricity and purchased scope; unsupported indirect load kept unresolved | rentabff-platform-terms, itu-ict-service-model, pef-physical-allocation |
| calculate_legs_and_energy | rail_passenger_trip, road_passenger_trip, vehicle_petrol, vehicle_charge, road_fossil_co2 | Sum actual km times covered companion-equivalent passengers for each purchased mode, without recasting those km as directly operated vehicle-km. For owned or directly operated legs use available actual energy readings and a reconciled tank or charge balance, direct plus physical shared proportion. Verify supply/traction scope and link direct exhaust only when outside other supplier coverage. Where calculated rather than measured, independently justify actual fuel quantity, fossil carbon characterization and oxidation on the studied vehicle basis. | Used provider legs, physical distance and occupancy, measured petrol or charge, fuel and exhaust characterization, supply boundaries | Distinct purchased pkm, actually attributable L or kWh, and separate foreground exhaust where applicable | rentafriend-travel, pay2party-companion-directory, pef-physical-allocation |
| calculate_matched_asset_and_residual_share | coordination_device, provider_vehicle_share, task_garment_share, retired_coordination_device, discarded_task_garment, task_garment_laundering | Divide attributable comparable actual device usage, vehicle distance or garment wear count by its positive documented lifetime use across all uses. Multiply the asset item and its separately measured verified applicable retirement mass or treatment by the same compatible fraction before normalization by H. Use actual independent care flow on verified dry garment basis and trace actual residual or reuse custody, without recording the same material twice. | Matched eligible and total duty, verified asset and components, actual dry masses and separate supplier/residual scopes and H | Attributed capacity, purchased wash and separate recorded actual receiving mass per verified hour | itu-ict-service-model, pef-physical-allocation |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_paid_and_actual_presence | fulfilled_companion_hour | Record concluded paid service terms, actual independently corroborated co-presence and acceptance as distinct facts. Report accepted partial or revised attendance explicitly. Do not publish names, movement histories or individually identifying evidence. | Pseudonymous linkage of agreed role/location, actual attended intervals, verified acceptance and fee evidence |
| quality_transport_and_responsibility | rail_passenger_trip, road_passenger_trip, vehicle_petrol, vehicle_charge, road_fossil_co2 | Ensure all sourced quantities apply to the actual mode, legs and provider responsibility. Distinguish occupancy, vehicle-km and passenger-km and assess fuel, charging, emissions and carrier boundaries. | Real consumed or corroborated route, validated measured or supplier data, responsibility and source scope |
| quality_booking_layers | coordination_grid, booking_platform_service, coordination_device | Distinguish direct coordination and supplied ICT layers with observed usage and mutually exclusive meters or datasets. Disclose unmatched service allocation. Reject extrapolating published fee or minimum time to a resource load. | Reconciled session, transaction and provider scope records, supported all-use physical drivers |
| quality_support_and_waste | companion_venue_admission, task_garment_share, task_garment_laundering, retired_coordination_device, discarded_task_garment | Trace actual event access, dedicated supplies, use/lifetime, dry clothing care and resulting receiver. Distinguish physical flows supplied by the client or a third party from ordinary independent services. | Actual utilized access, physically separated supply and custody, lifetime and pending status |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_actual_h_and_paid_scope | fulfilled_companion_hour, deliver_accompaniment, finalize_engagement | Verify the allowed in-person adult social role, direct remuneration terms and evidence of the verified accepted elapsed hours, with time offsets where needed. No platform booking, paid minimum, travel, cancellation or independent waiting becomes output. Keep partial/revised service and linked retry records. Inventory closes after both delivery and required logistics/reset have finished. | unsd-cpc-social-event-companion, rentabff-event-scope, rentabff-platform-terms, pay2party-companion-directory, rentafriend-hour, rentafriend-duration |
| verify_disjoint_platform_and_devices | arrange_engagement, booking_platform_service, coordination_grid, coordination_device | Require the included physical service and device scopes, actual transactions and usage measures and matched all-user physical denominators. Independent purchaser, intermediary and companion payments cannot supply amounts or duplicate a service layer. | rentabff-platform-terms, pay2party-companion-directory, itu-ict-service-model, pef-physical-allocation |
| verify_actual_journeys | provide_journey, rail_passenger_trip, road_passenger_trip, vehicle_petrol, vehicle_charge, provider_vehicle_share, road_fossil_co2 | Check modes, justified direction and repetition, actual distance/consumption, occupancy/purpose attribution and compatible upstream scopes. No booking distance, fee, assumed coincidence with attendance duration or reimbursed rate alone provides travel activity. Require independently characterized direct tailpipe flows if outside linked use-stage coverage. | rentafriend-travel, pay2party-companion-directory, pef-physical-allocation |
| verify_actual_support_and_receiving | companion_venue_admission, task_garment_share, task_garment_laundering, retired_coordination_device, discarded_task_garment | Require used event access and compatible attributable supplier scope where applicable, actual service use and asset life, and true custody/receiving treatment for each separate residue. Separate continuing use, take-back, stored and discarded asset outcomes. | rentabff-event-scope, pay2party-companion-directory, itu-ict-service-model, pef-physical-allocation |
| verify_comparable_results | results | Compare only compatible social roles, attended scope, event/access boundaries, provider travel, booking support, ancillary duties and method coverage. One hour is a common quantity basis. It cannot establish environmental equivalence across different events, logistics or duties. | unsd-cpc-social-event-companion, rentabff-event-scope, rentafriend-travel, pef-physical-allocation |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground provider activity for an actually fulfilled hour of compensated, nonsexual, in-person adult social-event companionship |
| downstream_use | Use as the defined companion-service contribution in a declared role, event and travel boundary with matched upstream resources |
| allowed_use | Comparable actual verified companionship and accepted time with required supplier coverage and segregated responsibilities |
| excluded_use | Paid booking or minimum duration alone, commercially wider services, free or remote company, event production, venue operations, matchmaking and unrelated independent services |
| required_metadata | Paid terms, provider and intermediary roles, non-identifying event and time scope, verified actual acceptance, provider travel and allocations, disjoint supply, reset and closure |
| required_quality_disclosure | Supported hours, missing coverage, travel and duties, ICT and life fractions, purchasing responsibilities, partial and failed episode handling, corroboration and privacy limits |
| update_trigger | Changed responsibility, eligible social role or acceptance rules, different measured travel/site/channel and support duties, improved evidence or materially different coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-social-event-companion | official_guidance | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, PDF pp. 533–534 (97910 and 97990). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Actual social-event accompaniment function in 97910, distinct from adjacent matchmaking and other outside activities. |
| rentabff-event-scope | literature | Rent a BFF, “Rent a Friend for a Wedding”, expected duration and strictly platonic paragraphs. https://www.rentabff.com/en/louer-un-ami-mariage | Actual offered social accompaniment, planned window and commercial designation limitation. No proof of a particular fulfilled booking. |
| rentabff-platform-terms | literature | Rent a BFF, General Terms and Conditions, retained English rendering marked updated 28 November 2026, §§4 and 10. https://www.rentabff.com/cgv | Request/acceptance, distinct companion remuneration and booking fee, intermediary role. Nonbinding English rendering used as process evidence; no legal determination or measured amounts. |
| pay2party-companion-directory | literature | Pay2Party, FAQ, social events, duration, expenses and reviews/direct arrangements paragraphs. https://pay2party.com/faq | Adult platonic duties and direct agreements, separately agreed travel and access, limits on platform evidence of completion. |
| rentafriend-travel | literature | RentAFriend Support, “Is there a maximum distance a Friend can travel?” https://support.rentafriend.com/article/361-is-there-a-maximum-distance-a-friend-can-travel | Actual travel and expenses negotiated individually, no universal mode, distance or expense used. |
| rentafriend-hour | literature | RentAFriend Support, “How much do Friends cost per hour?” https://support.rentafriend.com/article/319-how-much-do-friends-cost-per-hour | Companion fees can differ or be waived. Listing gives no proof of performance or measured resource use. |
| rentafriend-duration | literature | RentAFriend Support, “What's the maximum time I can rent a Friend for?”, mutual agreement and documentation. https://support.rentafriend.com/article/362-whats-the-maximum-time-i-can-rent-a-friend-for | Agreed duration and minimum requirements are distinct from actual delivered and accepted elapsed time. |
| rentafriend-marketplace-terms | literature | RentAFriend, Terms and Conditions, §7 marketplace and service limits. https://rentafriend.com/terms-and-conditions | Independently supports separation of platonic service from the marketplace, with no assumption of acceptance or activity prices. |
| itu-ict-service-model | method_factor | ITU-T L.1410 (11/2024), §7.3.3.9, PDF p. 59, printed p. 47. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Physical scope and supported allocations of ICT layers and equipment; no per-booking rates. |
| pef-physical-allocation | method_factor | European Commission Recommendation (EU) 2021/2279, corrected consolidated text, Annex I §4.5, PDF pp. 87–88. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Subdivision and evidenced physical shares of genuinely joint operation, logistics and assets. |
