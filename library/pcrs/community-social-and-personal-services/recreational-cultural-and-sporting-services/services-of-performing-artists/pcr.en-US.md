---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.services-of-performing-artists
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contracted independent solo piano recital performance

## 1. Scope and Applicability

This PCR covers a separately commissioned independent pianist who prepares and delivers one live solo recital in an existing indoor venue using an acoustic grand piano already at the venue. Booking may be direct or made through an agent on the artist's behalf. Include the pianist's programme-specific preparation, travel and any necessary stay, rehearsal on the assigned instrument and performance. Include only the documented share of the supplied instrument, event-specific tuning and identifiable resources required for this artist's engagement. Equipment provided and paid for by the presenter can still provide an input. General venue operation, public event production, promotion, ticketing, other artists, audience travel, broadcast or recording, and separately contracted teaching or composition are outside the artist's service.

The contracted solo musician and hirer are separate parties in the Musicians’ Union L2 template. Tilford Bach Society publishes paid soloist booking terms with programme, rehearsals and travel, and separately documents Mishka Rushdie Momen's completed Schubert and Chopin recital. Hillsdale College reports Robin Spielberg’s completed named recital; her agency's later 2025–26 rider separately assigns resident acoustic grand, tuning, rehearsal provision, technical resources and accommodation. The actual agreements, installed piano and metered resources for these past performances are not disclosed. Galway Steinway Trust independently documents a resident instrument, tuning arrangements and separately arranged rehearsal access. The modelled order and physical inputs must be independently evidenced. Sources: `mu-l2`; `tbs-booking`; `tbs-event`; `hillsdale-solo`; `spielberg-rider`; `galway-piano`.

Frozen UN CPC 3.0 subclass 96310 includes musicians and other performing artists. This method models the artist's contribution, distinct from the whole production and presentation (96220), promotion and organization (96210), independent artistic support/design (96320), venue hire or operation, and audiovisual creation or distribution. It excludes an ensemble, orchestral accompaniment, keyboard substitution and moving a grand piano into the host venue for the engagement. Sources: `unsd-96310`; `mu-l2`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.services-of-performing-artists |
| classification_refs | CPC 3.0 96310, narrower. A commissioned independent pianist's solo live performance. |
| covered_products | Performance of one agreed solo piano programme before an audience at an indoor venue on the supplied resident acoustic grand, plus attributable artist preparation and instrument use. |
| excluded_products | Entire concert production or promotion; venue-only service; additional performing artists; digital piano; instrument delivery to the venue; recording and workshops. |
| representative_product | One completed and accepted paid solo recital on a venue's resident piano, with a declared programme and documented instrument-related assistance. |
| production_route | Confirm programme and instrument → prepare and travel → check, rehearse and tune if agreed → deliver and close the live engagement. |
| market_state | The hirer has accepted one actual completed solo performance at the agreed time and place. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One contracted pianist's in-person live solo programme at the named host venue. |
| How much | One delivered and accepted performance, linked by a unique booking/appearance ID, actual site, artist and final programme. Record playing minutes and intervals independently. |
| How well | Confirm the identified live soloist, agreed acoustic instrument and accessible readiness, approved programme and actual performance window. Document material substitutions or interruptions and the hirer's actual acceptance. Artistic merit, applause and ticket sales are outside the measure. |
| How long or cycle | From job-specific preparation after confirmation through live delivery and acceptance, including actual travel and return attributable to the engagement. Record shared trip legs once regardless of when they occur. Record failed or rescheduled attempts and account for their burden at closure. |
| reference_flow_link | `accepted_solo_piano_recital` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted contracted solo piano recital performance |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Artist and hirer and venue; engagement ID and programme version; resident instrument identity and supply; actual playing duration and setting; required preparation and actual tuning; trip modes and lodging; verified acceptance and repeat or cancellation status; utility boundary and asset allocation. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_count` | completed solo appearance | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | One unique completed and accepted appearance counts once. Divide a multi-appearance booking into its identifiable delivered performances, preserving shared resources. Preparation, cancelled attempts, breaks, encores and ticket count do not multiply output. Record duration using actual bounded playing intervals. |
| `travel_and_nights` | artist transport and accommodation | Distance, passenger distance or occupancy count | vehicle-km; passenger-km; guest-night | Record actual route, mode, distance and relevant vehicle/fuel or supplier. Passenger-km uses actual travellers × distance of the separate passenger route. Guest nights use actual travellers and nights on a matching provider occupancy basis without layering a duplicate room-night inventory. Scope the artist's relevant outbound and return legs, not their entire trip when it serves other activities. |
| `instrument_and_rehearsal_measures` | practice and resident instrument use | Time, energy and count | h; kWh; item | Log actual use and equipment identity for each rehearsal and concert. Use metered kWh or measured W × hours divided by 1,000 for attributable electrical auxiliaries. An acoustic piano has no direct electricity for sound generation. Tuning is an actual ordered intervention and not inferred from a rider, the device price or programme length. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Independent solo artist and hirer have agreed a live piano programme and date/venue, with an existing resident acoustic grand and clear instrument and technical responsibilities. |
| starting_condition_role | Establish the eligible booking, resource and responsibility boundary. Existing repertoire rights or its creation remain separate; use the attributed physical share of equipment actually used. |
| product_classification_scope | Independent pianist's live solo appearance with causal preparation, mobility and agreed performance resources. |
| recursive_input_rule | Charge attributable preparation, tuning, travel and correction or repeated work once to the matching engagement or cancelled-work pool. For a replacement performer or new contract verify the service boundaries and identify each accepted performance once. |
| upstream_dataset_requirement | Link actual rail/car and hotel services, performer preparation electricity, evidenced instrument or auxiliary equipment and matching tuning/maintenance, and actual retirement where not included in supplier inventory. |
| disclosure | Identify artist and hirer resources, the resident piano and its role, rehearsal and acceptance, travel and any stay, actual measured versus allocated scope, and excluded venue/publicity/recording. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `artist_vs_presenter` | engagement boundary | Include attributable artist preparations and the directly required piano and tuning, accompaniment-free recital and defensible share of local rehearsal or artist technical support. Attribute resources by actual purpose and coverage across the payer, owner and operator and select each physical input once. Exclude audience operation, promoter/producer operations, venue overhead with no causal link and separate recording or composition. | `unsd-96310`; `mu-l2`; `spielberg-rider`; `galway-piano` |
| `travel_and_practice_cut` | preparation and transport | Include set-specific preparation and rehearsal, actual artist transport and conditional accommodation, including real return legs once. Exclude general training, unrelated travel and leisure. Where shared fairly with other engagements use actual cause and operational reporting; separate relevant presenter-arranged transport or accommodation from the payment mechanism. | `tbs-booking`; `spielberg-rider`; `greenbook-travel` |
| `instrument_lifecycle_cut` | acoustic grand and consumables | Verify at-venue piano custody, actual piano use and any separate tuning. If one documented supplier inventory contains the piano equipment share, maintenance or tuning, exclude duplication with disaggregated records. Count only actual attributable material use or retirement and verified handling, avoiding hypothetical replacements. | `galway-piano`; `spielberg-rider`; `greenbook-travel` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `prepare` | Programme-specific preparation and artist travel | required | Record actual preparation, travel or stay and any shared legs. | preparation and mobility | per reference flow |
| `recital` | Resident instrument check, rehearsal and delivered recital | required | Identify instrument, tuning or support and verified completed solo appearance. | reference performer service | per reference flow |
| `support` | Attributable instruments and residual disposition | required | Bind physical devices, life shares and verified end-of-life or materials. | capital and materials | per reference flow |

Each inventory row is an individually identified product, service, electricity input or waste. Venue equipment that serves the engagement is linked once. Add material exchanges separately only when demonstrated on this route.

### Process: Programme-specific preparation and artist travel (`prepare`)

#### Inputs

##### Product flows

###### Passenger rail transport service (`solo_rail_transport`)

Include separately used rail by the pianist for the booking, including the attributable outward and return legs. Multiply actual rail distance by the actual covered passenger count, and separate unrelated journey segments. Keep any connecting car or taxi in its own row.

- Selected flow: Passenger rail transport service
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_travel`
- Sources: `tbs-booking`; `greenbook-travel`

###### Passenger car operation for artist travel (`solo_road_vehicle`)

Use only for an actual passenger-car or taxi leg modeled on a vehicle basis. Record actual vehicle type, energy carrier and distance. Account for the actual relevant station pickup, return and empty legs with a physical cause. Partition other users or unrelated stops without counting the pianist again as separate passenger transport for the same movement.

- Selected flow: Passenger car operation for artist travel
- Flow property / unit: Distance / vehicle-km
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_travel`
- Sources: `tbs-booking`; `greenbook-travel`

###### Hotel accommodation service (`artist_hotel`)

Count documented lodging when provided for the engagement. Verify one guest over one night as the unit and reconcile shared or multi-purpose stays, including where the presenter supplied or paid for the room. Use a supplier's room-night basis only with actual compatible occupancy and no overlapping guest-night inventory.

- Selected flow: Hotel accommodation service
- Flow property / unit: Occupancy count / guest-night
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_travel`
- Sources: `spielberg-rider`; `greenbook-travel`

###### Electricity for programme-specific practice (`preparation_electricity`)

Record only separately attributable electricity for playing or preparing the contracted programme, such as measured local lighting or actual score display. The acoustic piano itself requires no electricity for its sound. Exclude general practice and usage already assigned to on-site rehearsal.

- Selected flow: Electricity for programme-specific practice
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power_prepare`
- Sources: `tbs-booking`; `spielberg-rider`

#### Outputs

### Process: Resident instrument check, rehearsal and delivered recital (`recital`)

#### Inputs

##### Product flows

###### On-site grand piano tuning service (`resident_piano_tuning`)

Count one tuning intervention actually completed by the identified technician and account for its applicable mobilization and inputs inside the actual service boundary. Allocate a shared intervention by evidenced uses it serves. Use a separate service only where its scope is absent from the existing piano or maintenance inventory.

- Selected flow: On-site grand piano tuning service
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset_recital`
- Sources: `spielberg-rider`; `galway-piano`

###### Electricity for resident-piano rehearsal support (`recital_rehearsal_electricity`)

Meter or assign identifiable electricity specifically needed for solo rehearsal on the supplied piano. Log eligible circuit/device and corresponding interval using actual power when shared. Keep general venue circuits and any separate live-arrangement interval out of this row.

- Selected flow: Electricity for resident-piano rehearsal support
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power_recital`
- Sources: `spielberg-rider`; `galway-piano`

###### Electricity for artist-specific live technical support (`recital_artist_electricity`)

If used, collect electricity for a documented performer-only device such as the artist's spoken introduction microphone chain or electronic score display. Use measured draw and actual intervals or compatible disjoint submeter readings. The reference remains acoustic solo piano and never includes full auditorium energy, background services, separate lighting effects or recorded media.

- Selected flow: Electricity for artist-specific live technical support
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power_recital`
- Sources: `spielberg-rider`

#### Outputs

##### Product flows

###### Accepted contracted solo piano recital performance (`accepted_solo_piano_recital`)

Count one performance only after actual completion and hirer acceptance. Record agreed and as-played programme, playing time, instrument, exceptions and any interruption, return or retry. Document player and venue separately from the contract party that accepted the delivery.

- Selected flow: Accepted contracted solo piano recital performance
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `generic`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_engagement_recital`
- Sources: `unsd-96310`; `mu-l2`; `tbs-event`; `hillsdale-solo`

### Process: Attributable instruments and residual disposition (`support`)

#### Inputs

##### Product flows

###### Acoustic grand piano lifetime share (`acoustic_grand_piano_share`)

Identify the installed instrument and count the matching whole-instrument inventory only through its attributed share over total evidenced lifetime duty. Add an attributable preparatory instrument only where its physical identity and material use are demonstrated. Reconcile same-device use across rehearsal and recital, linked maintenance and any supplier stages already modelled.

- Selected flow: Acoustic grand piano lifetime share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset_support`
- Sources: `spielberg-rider`; `galway-piano`

#### Outputs

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `assign_shared_resources` | `solo_rail_transport`; `solo_road_vehicle`; `artist_hotel`; `preparation_electricity`; `recital_rehearsal_electricity`; `recital_artist_electricity` | Assign direct journey legs, nights or disjoint circuit loads to the engagements served. When several appearances or other activities share a pool, document all beneficiaries and assign the physically separable activity first. For a genuinely indivisible residual use supported time or another justified physical driver over all benefiting activities. Charge relevant deadhead and return legs and account for cancelled work once. Request separable artist support from host records, matching circuits and intervals. Fees, transfers between hirer and artist, or audience counts do not divide physical loads. | `tbs-booking`; `spielberg-rider`; `greenbook-travel` |
| `allocate_instrument_support` | `acoustic_grand_piano_share`; `resident_piano_tuning` | Attribute the identified piano by actual engaged duty over the same metric for all uses over its lifetime, including other rehearsals, recordings or teaching if they use that instrument. Use actual play or reserved-use hours according to the demonstrated cause of asset provision and wear, with consistent numerators and denominator. Reconcile previous, current and evidenced remaining duty, and close shares to one at retirement. Assign a shared tuning to the actual booking window and set of actual users it supports, independently of instrument acquisition. Use the matched inventory stage once. If separately modeled and physical end-of-life is evidenced, track actual destination and treatment once with the same justified life share. Continued instrument use and reuse are not credits. | `galway-piano`; `spielberg-rider` |
| `reconcile_cancelled_work` | `accepted_solo_piano_recital` and connected preparation, travel and recital rows | Log all attempted, cancelled, postponed or repeated sessions and their physical resources. Charge retries or transferred work to the matched delivery once. For unavoidable cancelled jobs with eligible shared resources, retain their burden in a documented operational pool restricted to the same service and time basis, then divide among its verified accepted outputs. With no applicable accepted cohort, disclose unassigned or open work and carry it separately without a numerical service intensity. | `mu-l2`; `tbs-booking`; `tbs-event` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_engagement_prepare` | prepare | Engagement, preparation and actual cancellation or substitution records tied to the booking | Contract and preparation register | Commission/booking ID, performer and programme, agreed date and place, rehearsal windows, aborted or substituted preparatory activity | Match preparation and attempts to the actual artist engagement and requirements. Preserve cancellations and substitutions by booking ID and link to the recital without creating an output. | min; record | At booking confirmation and for each programme change, preparation or rehearsal attempt, substitution, postponement or cancellation. | From confirmed commission through programme-specific preparation and handover to the venue rehearsal or recital, with unresolved attempts carried to their documented outcome. | The artist and booking or hiring parties, and the actual locations used for programme-specific practice and preparation. | per reference flow | Dated agreement and agreed programme, actual preparation or rehearsal log, and traceable cancellation, substitution or rescheduling records by booking ID. |
| `cp_engagement_recital` | recital | accepted_solo_piano_recital | Actual solo performance and acceptance log | Booking ID, actual date/venue and performance duration, programme and technical state, interruptions, authority and acceptance evidence | Check actual eligible solo recital and referenced quality against the booking. Count unique accepted delivery; associate same-booking rehearsals or changes without making a second output. | item; min | Record each actual scheduled or rescheduled appearance, interruption and hirer decision on acceptance. | From venue rehearsal and readiness on the assigned instrument through the actual live playing windows, including breaks or stoppage, to confirmed acceptance or closure of the attempt. | The actual host venue and resident acoustic grand, with records from the soloist and the authorized hirer or their delegate. | per reference flow | Matched booking and recital records, as-played programme with timed actual play and interruptions, and dated hirer acknowledgement or equivalent evidence by appearance ID. |
| `cp_travel` | prepare | artist movement and conditional accommodation | actual itinerary, travel and stay records | departure/arrival, mode, vehicle/traction and fuel where relevant, distance, users and causes, return/deadhead segments, nights, room occupants and transaction coverage | Trace each distinct actual movement and related overnight stay irrespective of who booked it. Distinguish operated and purchased service boundaries. | vehicle-km; passenger-km; guest-night | every eligible route segment and night | actual programme-specific outward through return route | real origin, routes, providers and host | per reference flow | vehicle records, actual route and logs, tickets and lodging records with the supplier unit. |
| `cp_power_prepare` | prepare | preparation_electricity | Stage equipment meter and activity log | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for artist preparation equipment and documented related use states, standby and supplier boundary | Record actual electricity for artist preparation equipment and documented related use states using meter differences or measured power integrated over compatible operating intervals. Match parent and interval IDs to other activities for closure; record this attributable branch once and exclude embedded provider loads. | kWh; W; h | At each attributable preparation session and for distinct logged meter intervals or representative measured equipment states. | Across programme-specific practice from booking to venue handover, including attributable readiness, repeated preparation and standby. | The artist's actual practice location and directly attributable equipment outlets, circuits or submeters, identified by supply region. | per reference flow | Timestamped calibrated meter readings or equipment-state power and duration records, with sampling basis and uncertainty. Reconcile coincident uses to the relevant parent interval and identify the handover to venue rehearsal. |
| `cp_power_recital` | recital | recital_rehearsal_electricity; recital_artist_electricity | Stage equipment meter and activity log | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for separate venue rehearsal and actual recital loads and intervals, standby and supplier boundary | Record actual electricity for separate venue rehearsal and actual recital loads and intervals using meter differences or measured power integrated over compatible operating intervals. Match parent and interval IDs to other activities for closure; record this attributable branch once and exclude embedded provider loads. | kWh; W; h | At the boundaries of each venue rehearsal and recital block, and for distinct measured intervals or representative operating states. | Cover assigned-instrument rehearsal and performance as separate windows at the venue, including attributable readiness, breaks, standby or aborted activity through release. | The host's identifiable rehearsal and recital support circuits or metered devices for the soloist, with shared supplies identified. | per reference flow | Calibration and timestamped load or device-state records aligned to the rehearsal and live run sheets, with uncertainty and other simultaneous uses. Close both windows to the same parent loads where shared. |
| `cp_asset_recital` | recital | resident_piano_tuning | Tuning work order and instrument link | Persistent piano and work-order IDs, tuning supplier, actual tuning activity and date, recital scope and provider coverage | Match only actual commissioned tuning work attributable to the recital. Link to the same piano record under cp_asset_support and keep the service separate from the installed instrument burden; remove overlapping owner/supplier maintenance. | h; item | For each completed tuning intervention commissioned for the booking, including any documented repeat or change in the scope served. | From the actual tuning work window through verified completion and the booking window supported by that intervention, including other engagements served if shared. | The installed resident acoustic grand at the host venue and the technician or provider who performed the work there. | per reference flow | Completed dated technician work order and owner or host instrument record linked by piano ID to cp_asset_support. Confirm actual users and any already bundled maintenance. |
| `cp_asset_support` | support | acoustic_grand_piano_share | Piano asset and share ledger | Persistent piano ID, actual site and ownership or custody, component inventory, actual preparation, rehearsal or performance duty, all-user lifetime units, remaining and assigned fractions, maintenance and owner/provider boundary | Link actual use to each physical instrument and allocate each instrument on a compatible, evidenced lifetime basis across all users. Include a preparatory instrument only where its identity and material use for this engagement are demonstrated. Where one instrument serves several phases, reconcile its actual duty under the same ID. Reconcile all assigned and remaining fractions to one. Identify tuning via work-order ID and exclude it where already separately counted. | item; h; cycle | For every attributable preparation, rehearsal or performance use; update for material changes in use, provision or the life estimate, and at transfer or retirement. | Link relevant preparation, rehearsal and recital use of each identified instrument to its full actual or evidenced life, including past, current and remaining duty across all users. | The resident acoustic grand at the actual host venue and any evidenced preparatory instrument at its actual practice location, with owner, hire or maintenance records for each instrument. | per reference flow | Host, owner or provider inventory and use logs linking physical instrument ID, actual site, ownership or custody and material use to the engagement. Retain a supported common duty basis for all users of each instrument, remaining-life uncertainty, custody or disposal evidence where applicable, and tuning work-order cross-check against cp_asset_recital. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_recital_normalization` | `accepted_solo_piano_recital` and associated input rows | Divide each matched foreground inventory total by the positive number of unique executed appearances accepted by the hirer in the cohort. Preserve accepted items and performance duration separately. Include closed failure/retry burdens assigned to the cohort. Carry forward directly identifiable open work without output until actual closure. | cp_engagement_prepare; cp_engagement_recital; matched activity and work-in-progress records | attributed exchange per one accepted service item | `mu-l2`; `tbs-booking`; `tbs-event`; `hillsdale-solo` |
| `reconcile_trip_stay_and_kwh` | `solo_rail_transport`; `solo_road_vehicle`; `artist_hotel`; `preparation_electricity`; `recital_rehearsal_electricity`; `recital_artist_electricity` | Apply justified shares to actual segment distance and then sum each matching basis separately. Sum passenger-km as rail distance × covered passenger count per leg, car vehicle-km as documented travelled vehicle distances, and guest-night as applicable occupants × nights. Use disjoint metered kWh or sum measured state W × hours ÷ 1,000 over matching devices and phases. Reconcile shared totals before normalization. | cp_travel; cp_power_prepare; cp_power_recital; relevant actual shared pools | matching passenger-km, vehicle-km, guest-night or kWh per accepted item | `tbs-booking`; `spielberg-rider`; `greenbook-travel` |
| `piano_life_and_tuning` | `acoustic_grand_piano_share`; `resident_piano_tuning` | Divide the engaged duty by matched whole-life duty for each identified complete instrument. Use the resulting fraction of an item to scale the inventory for one instrument with the stated coverage. Divide each actual one-intervention tuning among the physical piano uses it supports, ensuring summed shares are one before accepted-item normalization. The numerator cannot include the same rehearsal or live interval twice. | cp_asset_recital; cp_asset_support; cp_engagement_prepare; cp_engagement_recital; matching owner/supplier coverage | instrument items and separately attributable tuning intervention items per accepted item | `spielberg-rider`; `galway-piano` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `show_order_and_completion` | `accepted_solo_piano_recital` | Confirm the independent soloist's service, resident acoustic grand, actual live performance before an audience, authorized variations and actual hirer acceptance. A later rider or listing alone does not establish completed delivery or installed equipment. | actual agreement, date, artist and hirer records, programme and post-show acceptance |
| `traceable_operating_basis` | associated travel, utility, tuning and piano rows | Identify observed versus allocated quantities and materially relevant gaps. Verify route, meter, maintenance and equipment scope and time and reconcile across performer, venue, technician and lodging supplier. Give uncertainty and data origin for life and any expected physical use. | operating observations, journey and utility logs, performed intervention, asset and lifetime evidence |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_solo_delivery` | `accepted_solo_piano_recital` | Reject venue hire, full production, promotion, accompanist or ensemble work, recording, transported piano, rehearsal only or unconfirmed performance. Verify one linked real site and unique completed accepted performance per reference item. Require consent for changes that affected the delivered programme, documented alongside actual performance. | `unsd-96310`; `mu-l2`; `tbs-event`; `spielberg-rider` |
| `validate_inventory_reconciliation` | all eight foreground input rows | Reject nonpositive outcome denominator, overlap in utilities or travel, absent performed tuning evidence or missing asset lifecycle basis. Check acceptance, attempts, shared assets and supplier coverage independently. Compare delivered programme length and required rehearsal, travel scope, venue support, instrument inventory and the actual treatment of incomplete and shared work. | `spielberg-rider`; `galway-piano`; `greenbook-travel` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Model one separately procured independent solo pianist's accepted in-person recital on a resident indoor acoustic grand piano. |
| allowed_use | Attributional modelling of eligible artist service with real order, performer boundary, performance record and traceable scope of supplied instruments and event-specific support. |
| excluded_use | Whole concert or venue footprint, event promotion, audience travel, recording, teaching, ensemble or transported-instrument service. |
| required_metadata | Artist, hirer, venue, date, actual programme and playing durations, instrument and operating conditions, technical and transport arrangements, cancellation/redo and acceptance evidence. |
| required_quality_disclosure | Boundary and allocation of artist, host and suppliers, partial operating records, remaining lifetime and retirement evidence, and treatment of cancellations and shared journeys. |
| update_trigger | Change to playing route, resident instrument or stage support, contractual delivery and acceptance boundary, mobility or accommodation and material differences in the matched study. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-96310 | official_guidance | UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 525–526, 96210, 96220, 96310 and 96320. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Performing artists include musicians and are distinct from the event production/presentation service, promotion and technical design. |
| hillsdale-solo | dataset | Hillsdale College, Hillsdale College Hosts Pianist & Composer Robin Spielberg, host report following the Jan. 28 concert in Markel Auditorium. https://www.hillsdale.edu/news-and-media/press-releases/hillsdale-college-hosts-pianist-composer-robin-spielberg/ | Named host, venue and completed solo-artist appearance with performed repertoire; no production rider, actual billing or resource details for that event. |
| spielberg-rider | handbook | Kosson Talent, Robin Spielberg Technical/Hospitality Rider 2025–2026, Items 2–5, 7 and 9, pp. 1–3. https://kossontalent.com/wp-content/uploads/RS-Solo-Tech-Rider-Stage-Plot-2.pdf | Defines presenter supply, in-place grand piano versus special delivery, separately arranged tuning and performer rehearsal, technical inputs, lodging and separate recording. These are prospective terms and may not describe earlier delivered concerts. |
| mu-l2 | handbook | Musicians’ Union, Standard Live Engagement Contract L2, Hiring a Solo Musician, 06/25, p.1 Agreement and Conditions. https://musiciansunion.org.uk/MusiciansUnion/media/resource/Specimens%20and%20templates/L2-Contract-Hiring-a-Solo-Musician-contract-with-Access-Rider-2025.pdf?ext=.pdf | Solo musician and hirer, separate engagement dates, timing, fee, actual venue obligations and separate recording permission. Template supports the transaction boundary, not the case’s agreed terms. |
| tbs-booking | dataset | Tilford Bach Society, A Word to our Musicians, How we choose performers and what we pay, Contractual Terms, Programmes and travel notes. https://www.tilbach.org.uk/a-word-to-our-musicians | Presenter reports paid soloist commissions under individual agreed engagements, programme and rehearsal, separate venue cost and documents how travel may be included. No rates or case values transfer. |
| tbs-event | dataset | Tilford Bach Society, Schubert and Chopin – Mishka Rushdie Momen, March 2014 past concert report. https://www.tilbach.org.uk/2014-03-mishka-rushdie-momen | Presenter’s historical record of a delivered piano recital and actual set and audience. No financial or equipment resource evidence for this past booking. |
| galway-piano | official_guidance | Galway Steinway Trust, Conditions of Use, piano allocation, tuning and one arranged rehearsal. https://galwaysteinwaytrust.ie/conditions-of-use/ | Host/owner provides an on-stage piano, arranges authorised tuning as needed and separates rehearsal booking from venue booking. Local restrictions or charges are not transferable. |
| greenbook-travel | handbook | Theatre Green Book v2, Sustainable Productions, June 2024, Show Management and Chapter 11 Touring, pp. 17–18. https://theatregreenbook.com/wp-content/uploads/2024/03/TGB_v2_Productions.pdf | Evidence for separately accounting for people travel, freight, accommodation and locally supplied stock. Touring production quantities are not solo performance defaults. |
