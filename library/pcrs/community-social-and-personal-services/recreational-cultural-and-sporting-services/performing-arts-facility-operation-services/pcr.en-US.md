---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.performing-arts-facility-operation-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Indoor concert hall operation for booked live concerts

## 1. Scope and Applicability

The operator of an existing fixed indoor concert hall makes one designated auditorium and its agreed support spaces operational for a booked live music concert with a seated audience. The operator provides room readiness and access, normal house and circulation lighting, actual thermal conditioning and ventilation, venue cleaning, reset and incident handling. Permanent house equipment and its attributable duty enter when included in the operating service. Distinguish venue operation from the promoter's event organization, the artistic performance, and technical production run separately by a client or contractor. A contract, duty log and meter map establish that boundary even when one organization fills several roles.

The United Nations explicitly includes concert hall operation in 96230, separate from live performance promotion and organization, event production and presentation, and separately supplied ancillary lighting/sound work. Glasgow Life documents a real concert hall offered for dated auditorium bookings, with seating, room setups and timings, house equipment available as an additional offer, client-provided equipment subject to sign-off and separately run catering. Its annual review reports operation and investment in house lighting and installed sound. Its public building-controls contract identifies air handling equipment. The Hamburg Kampnagel study independently documents matching sub-hourly electricity and heat bills to events and zones in an existing performance facility. These sources show service and measurement practices. No reported seat count, utilisation rate, plant specification or electricity use becomes a modelling default. [unsd-cpc-concert-facility, glasgow-hire, glasgow-venue-operation, glasgow-bms, kampnagel-metering]

Exclude concert promotion, artist procurement and their performance, separately supplied creative staging and sound/lighting/recording services, rehearsal-only booking, studio work, cinema projection, outdoor stages, multipurpose arenas and sports venues, accommodation, catering or bar activity as such, spectator transport, staff commuting and building construction as an output. The building, fitted systems and venue assets used to provide this service remain subject to the declaration and lifetime allocation below. When one provider also produces or promotes a concert, separate its additional activities. Do not equate concert hall attendance, staff hours or ticket sales with hours of venue service.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.performing-arts-facility-operation-services |
| classification_refs | CPC 3.0 96230 Performing arts facility operation services, narrower candidate scope |
| covered_products | Operating one existing fixed indoor seated concert auditorium for an admitted live music audience with accountable opening, occupied provision and reset |
| excluded_products | Promotion, event production, artistic performance, standalone stage technology, rehearsals alone, sports or multipurpose arenas, projection, catering, and real-estate rental without operation |
| representative_product | Accepted occupied auditorium operation for a booked live concert |
| production_route | Receive booking and responsibilities, prepare and condition, admit and operate under occupied conditions, clear and reset, handle attributable residuals |
| market_state | Completed provision of a usable venue meeting the agreed occupied service and close-out requirements |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Operate the agreed auditorium and provider-controlled building systems for admitted seated attendees of one booked live concert |
| How much | One hour of accepted occupied concert hall operation |
| How well | Show the hall was available for the agreed audience and operation conditions with actual access, usable house systems, recorded environmental or technical checks, and provider-confirmed readiness and close-out. Document interruptions and whether occupancy service remained available under the contract. |
| How long or cycle | Count the elapsed accepted audience-occupied time from first admitted audience presence in the auditorium to last audience exit. Include a concert interval while the hall remains operational and attendees are present. Exclude wholly empty intervals, rehearsals without audience, pre-opening and final reset from the denominator and include their attributable burdens. |
| reference_flow_link | accepted_occupied_hall_operation |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted occupied indoor concert hall operation service |
| Reference flow property | Duration `c0447923-0e60-4b3c-97c2-a86dddd9eea5` |
| Reference unit group | Units of time `af638906-3ec7-4314-8de7-f76039f2dd01` |
| Reference unit | h |
| Required qualifiers | Site and auditorium identity, contracted concert and supplied roles, occupied start and end and any empty intervals, actual admissions and usable seats, room and equipment readiness and close-out, scheduled preparation/standby and reset windows, zone and metering boundaries, HVAC and utility carriers, shared user and client loads, asset and residual scope |

For the studied single auditorium, sum verified, non-overlapping accepted occupied intervals in decimal hours. For example, sum observed durations in minutes before converting once by 60 minutes per hour. Use elapsed time rather than the number of people, seats offered or staff. A shorter last interval contributes its actual fraction. A prolonged interval after the room is clear does not qualify. Do not independently count co-located or simultaneous activities in the same hall during the same supported time. Retain occupancy level, weather, zone and bundle qualifiers for comparisons.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| occupied_service_duration | accepted_occupied_hall_operation | Duration | h | Collect timestamped auditorium admissions, observed empty intervals, last audience exit and fulfilment status. Sum unique qualifying intervals in elapsed hours. Occupied duration is physically separate from when lighting or HVAC was energized. |
| energy_metering | setup_grid, house_lighting_grid, hvac_grid, fixed_audio_grid, common_grid, cleanup_grid, venue_outlet_grid, onsite_pv | Energy | kWh | Use measured AC electricity, with all unmatched standby and warm-up records documented. Retain raw kWh, time window, circuits and actual electricity origin. Separate onsite generation, purchased thermal energy, gas and estimated useful heat. |
| cleaning_quantity_basis | wash_water, sanitary_water, sewer_wastewater, discarded_audience_residuals, floor_cleaner | Mass or volume as listed | kg or m3 as listed | Record net physical input or output on its actual condition and receiving route. Keep changes in storage, evaporation, separated discharges, and material supplied by audience or catering outside the balance of purchased cleaners. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The existing staffed venue has an authenticated booking, declared provider/customer duties and identified spaces, expected public hours and room conditions. The foreground starts with attributable hall-opening, setup and pre-conditioning. |
| starting_condition_role | The concert is a third-party booking context for the venue. Background programme creation, promotion and performance are supplied functions outside the hall operation. |
| product_classification_scope | Indoor seated concert hall operation for a live music event, including provider-controlled building and operational support |
| recursive_input_rule | Connect actual delivered utilities, installed assets, recurring goods, cleaning and disposal to matching supply/treatment routes. Link subcontracted venue services only for known boundaries and avoid duplicating directly modelled work. |
| upstream_dataset_requirement | Match local energy and water supply, equipment and useful life, actual contractor responsibilities and waste treatment, with stated vintage and uncertainty. |
| disclosure | State occupancy window, booking boundaries, room and season, supported spaces, house and client loads, metered carrier, capital, transport and treatment scope, cuts and unresolved coverage. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_start | prepare_hall | Include booking-specific opening, building control, inspection, setup and pre-conditioning if attributable, even before audience entry. Allocate opening and routines also serving adjacent rooms or other events by an appropriate measured driver. | glasgow-hire, glasgow-bms, kampnagel-metering |
| boundary_role | deliver_hall, shared_assets | Define by the booking which house technical equipment supports ordinary venue operation, and distinguish separate staging, sound engineer activities, catering and promoter or client equipment. Submeter or estimate and reconcile client circuits on the same physical period before subtracting excluded load. Electricity the operator bills for as part of scoped service is included once when it actually delivers it, with the customer's matching supply boundary disclosed. | unsd-cpc-concert-facility, glasgow-hire, glasgow-venue-operation |
| boundary_time | deliver_hall, clean_reset | Actual admitted audience presence measures output until last exit, with any verified empty interval or unavailable service isolated. Continue gathering attributable post-event clearing, cleaning, safe switch-down and reset until recorded provider close-out. A shared cleanup or waste pickup may occur later and stays linked to the serving cohort. | glasgow-hire, kampnagel-metering, pef-physical-allocation |
| boundary_capital | shared_assets | Include operationally relevant installed ventilation, lighting and fixed furnishing uses and their attributable maintenance and end-of-life. Use supplier limits to avoid repeating embedded parts or disposal. If omitting base building fabric, disclose the scope and substantiate materiality or report it as a gap. | glasgow-bms, glasgow-venue-operation, pef-physical-allocation |
| boundary_exclusions | study scope | Separate actual rehearsal-only, event production, promotion, public bar and independent retail from the declared service. Include venue-managed hall, relevant foyer circulation, accessible facilities and back-of-house support where contracted or needed for the booked room. Exclude imposed spectator and commuter transport from this provider boundary. | unsd-cpc-concert-facility, glasgow-hire |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `prepare_hall` | Booking receipt, opening and preparation | required | Confirm the occupiable space, operator/customer division, life-safety readiness, and real preconditioning/call procedures. | service preparation | per reference flow |
| `deliver_hall` | Occupied hall and audience support | required | Operate provider-controlled room systems, track actual audience occupation, and document provision and eventual closure. | reference service output | per reference flow |
| `clean_reset` | Egress, cleaning and reset | required | Include attributable cleared-room, shutdown and cleanup activities and follow actual materials and outputs to their destination. | turnaround and residuals | per reference flow |
| `shared_assets` | Shared venue operation and asset life | required | Subdivide actual site loads, separate client and concession use, and allocate equipment, replacements and appropriate treatment. | common services and fixed capital | per reference flow |

The cards specify representative exchanges. Include each exchange when its stated conditions occur. Verify its actual supplier or recipient.

### Process: Booking receipt, opening and preparation (`prepare_hall`)

#### Inputs

##### Product flows

###### Delivered grid electricity for concert hall setup (`setup_grid`)

Meter actual dedicated preparation devices and pre-opening provision not already measured under the lighting, HVAC or general plant ledger. Include opening/inspection where consumptive and reconcile session records.

- Selected flow: Delivered grid electricity for concert hall setup
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_setup.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_setup`
- Sources: `glasgow-hire`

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

### Process: Occupied hall and audience support (`deliver_hall`)

#### Inputs

##### Product flows

###### Delivered grid electricity for concert hall house lighting (`house_lighting_grid`)

Measure own house, aisle and egress lighting at actual operating modes. Available but unpowered circuits have no draw if established. Exclude separate stage production lighting and co-metered retail after physical division.

- Selected flow: Delivered grid electricity for concert hall house lighting
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_lights.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_lights`
- Sources: `glasgow-venue-operation`

###### Delivered grid electricity for concert hall HVAC (`hvac_grid`)

Include actual supply/extract fans, pumps and electrical heating or cooling plant for the covered zones, including attributable preconditioning and setback. Use metered branches or measure central plant and distribute by physically supported zone demand. Record non-electric fuels/heat separately.

- Selected flow: Delivered grid electricity for concert hall HVAC
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_hvac.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hvac`
- Sources: `glasgow-bms`; `kampnagel-metering`

###### Purchased district heat delivered to the concert hall (`district_heat`)

Use only when actually delivered and meter at the heat interface. Record utility region, served zones and basis. Do not add an onsite fuel or useful heat input for the same delivered heat.

- Selected flow: Purchased district heat delivered to the concert hall
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_district.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_district`
- Sources: `kampnagel-metering`

###### Natural gas supplied to an onsite concert hall boiler (`boiler_gas`)

Include only actually combusted venue gas. Record metered amount, declared heating value basis and served zones. Represent actual boiler emissions separately unless covered on the same boundary. Do not re-enter the derived heat as another purchased flow.

- Selected flow: Natural gas supplied to an onsite concert hall boiler
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_gas.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_gas`

###### Delivered grid electricity for included fixed concert hall audio (`fixed_audio_grid`)

Use for the ordinary documented house audio when supplied as part of venue operation. Record warm-up, standby, announcement or agreed operation and scope. Separate artist/production equipment and chargeable independent technical production circuits.

- Selected flow: Delivered grid electricity for included fixed concert hall audio
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_audio.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_audio`
- Sources: `glasgow-hire`; `glasgow-venue-operation`

###### Utility tap water for covered concert hall sanitary facilities (`sanitary_water`)

Include water of operator-provided washrooms attributed to the qualifying audience and crew through actual use of served areas. Separate catering, bars and staff uses outside the booking scope.

- Selected flow: Utility tap water for covered concert hall sanitary facilities
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from cp_sanitary.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_sanitary`
- Sources: `glasgow-hire`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

###### Accepted occupied indoor concert hall operation service (`accepted_occupied_hall_operation`)

One reference hour from the sum of actual audience-occupied elapsed time during a qualifying fulfilled auditorium booking. Link actual in-hall first/last presence, empty or unavailable intervals and accepted closure. Keep the music performance, ticket sales and person-hours outside the amount.

- Selected flow: Accepted occupied indoor concert hall operation service
- Flow property / unit: Duration / h
- Amount rule: 1 h
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_occupied`
- Sources: `unsd-cpc-concert-facility`; `glasgow-hire`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

###### Fossil carbon dioxide released from the included boiler to air (`boiler_fossil_co2`)

Use for actual direct fossil CO₂ emissions in the boiler scope. Link measured emissions or calculate from documented actual fuel carbon and oxidation for the same metered fuel. Do not repeat combustion already covered by a supplier process, and record other measured emissions as distinct exchanges.

- Selected flow: Fossil carbon dioxide released from the included boiler to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_flue_co2.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_flue_co2`

### Process: Egress, cleaning and reset (`clean_reset`)

#### Inputs

##### Product flows

###### Delivered grid electricity for concert hall cleaning and reset (`cleanup_grid`)

Include actual powered cleaning and dedicated reset devices outside already metered branches. If purchased cleaning includes the same devices and energy, reconcile before adding component estimates.

- Selected flow: Delivered grid electricity for concert hall cleaning and reset
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_cleanup.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cleanup`

###### Utility tap water for concert hall surface cleaning (`wash_water`)

Record actual water drawn for eligible floor and seating maintenance. Split physically from washroom and excluded facilities.

- Selected flow: Utility tap water for concert hall surface cleaning
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from cp_wash.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_wash`

###### Formulated liquid detergent supplied for concert hall floors (`floor_cleaner`)

Include the actual formulated product when used, excluding container weight. Document stock and any unused return; separate formulations and used packaging in other rows where material.

- Selected flow: Formulated liquid detergent supplied for concert hall floors
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_cleaner.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cleaner`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

###### Concert hall operating wastewater discharged to sewer (`sewer_wastewater`)

Record verified wastewater sent from covered washrooms and cleaning to the sewer. Disclose separate drains and actual evaporation, retention or offsite handling with evidence. No assumption that all supplied water or chemical mass reaches the sewer.

- Selected flow: Concert hall operating wastewater discharged to sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from cp_sewer.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_sewer`

###### Mixed audience-area litter transferred to a treatment service (`discarded_audience_residuals`)

Weigh the relevant mixed collection once and verify the real receiver. Attribute by where it was generated, including audience-carried material, while excluding separate bar or supplier wastes. Record distinct sorted outbound fractions only if separately transferred.

- Selected flow: Mixed audience-area litter transferred to a treatment service
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_litter.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_litter`

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Shared venue operation and asset life (`shared_assets`)

#### Inputs

##### Product flows

###### Delivered grid electricity for shared concert hall premises operation (`common_grid`)

Reconcile whole building meter with direct, tenant/client and other users. Allocate eligible supported front-of-house, access, controls and standby through verified correlated physical records; retain unexplained residuals rather than setting them to zero.

- Selected flow: Delivered grid electricity for shared concert hall premises operation
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_common.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_common`
- Sources: `kampnagel-metering`; `pef-physical-allocation`

###### Onsite photovoltaic electricity used by the concert hall (`onsite_pv`)

When the site actually operates photovoltaics and supplies the hall, distinguish time-matched own-use generation, exports, battery interactions and purchased imports. Link allocated equipment burdens and avoid counting exported or unrelated generation as hall uptake.

- Selected flow: Onsite photovoltaic electricity used by the concert hall
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_pv.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pv`
- Sources: `glasgow-venue-operation`

###### Delivered grid electricity through included venue event sockets (`venue_outlet_grid`)

Use when metered electricity for client equipment is physically delivered as part of the hall operator's declared service. Document point of transfer and consumption recording, and require exactly one inventory owner's upstream burden. If the contract assigns supply to a separately modelled customer, exclude its submetered consumption from the hall while reconciling it at the parent meter.

- Selected flow: Delivered grid electricity through included venue event sockets
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_outlet.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_outlet`
- Sources: `glasgow-hire`

###### Installed mechanical air-handling unit serving the concert hall (`air_handler_asset`)

Attribute the evidenced share of actual air-handler production and maintenance by physical service duty and comparable full life. Keep integral drives, filter replacements and repairs distinct when procured separately, and avoid re-counting replacements already covered.

- Selected flow: Installed mechanical air-handling unit serving the concert hall
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_ahu_life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_ahu_life`
- Sources: `glasgow-bms`; `pef-physical-allocation`

###### Installed LED luminaire used for house lighting (`house_led_asset`)

Use where actually installed and attributable. Allocate installed device life using compatible operating hours. Excluded theatrical or retail luminaires remain separate.

- Selected flow: Installed LED luminaire used for house lighting
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_led_life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_led_life`
- Sources: `glasgow-venue-operation`; `pef-physical-allocation`

###### Fixed auditorium audience seat (`audience_seat_asset`)

Use the retained fixed seating bill and proportional facility use over compatible life. Disclose seating configuration and restoration or replacements. A seat-life driver never changes the reference denominator from accepted occupied hall-hours.

- Selected flow: Fixed auditorium audience seat
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_seat_life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_seat_life`
- Sources: `glasgow-hire`; `pef-physical-allocation`

###### Installed loudspeaker for included house audio (`fixed_pa_asset`)

Only include actual permanently installed speakers consumed as a lifetime share of included venue operation. Keep an independently contracted production package and separately purchased processors/amplifiers outside this individual bill of materials unless covered by documented device configuration.

- Selected flow: Installed loudspeaker for included house audio
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_pa_life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pa_life`
- Sources: `glasgow-venue-operation`; `pef-physical-allocation`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

###### Retired house LED luminaire sent for equipment-waste treatment (`retired_house_led`)

Use where the operator records a separate equipment retirement with an identified receiver and where the upstream asset scope excludes that treatment. Attribute actual mass and legitimate routing to equipment lifetime use.

- Selected flow: Retired house LED luminaire sent for equipment-waste treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_led_out.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_led_out`
- Sources: `glasgow-venue-operation`

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocate_operation | hall booking, open and failed slots | Assign the real completed concert use and all attributable equipment, preparation and reset where directly observed. A terminal cancellation or unavailable interval earns no occupied hours. Retain the actual prep/idle/rescheduling burden when attributable to that provider's compatible concert operation, through the closed cohort. A rebooking or repaired period is linked to the prior session without generating duplicate accepted hours. Keep open work in progress linked across cut-offs. | glasgow-hire, pef-physical-allocation |
| allocate_facility | dedicated and common building loads | Split circuits and zones from measured end use. For shareable unmetered thermal demand use evidenced served zone and demand-time shares (metered heat or a validated model first); for characterized lighting/common access use actually served areas and powered times or verified traffic when physically relevant. Include all beneficiaries of each shared load, including other rooms, clients and concessions. Assign base loads on measured or validated capacity and control drivers and disclose any idle, excess or unassigned balance. | glasgow-bms, kampnagel-metering, pef-physical-allocation |
| allocate_client_scope | contract interfaces | Reconcile operator, venue contractor, production client and concession scopes for supply, procurement and assembly. Attribute separately metered client assets or locally delivered utility to the payer/consumer boundary only once. An invoice proportion or box office value does not measure a physical share. | glasgow-hire, pef-physical-allocation |
| allocate_venue_assets | fixed building systems and seats | Divide compatible duty for eligible concert hall use by full lifetime or matched useful-life duty, documented by item, refurbishment and actual ownership. Use ventilator run-hours, zone service-time, usable seat allocations or other compatible data only for the subsystem whose material use they explain. Account for manufacturing, repairs and end-of-life once across beneficiaries; map dedicated and common building fabric separately when included. | glasgow-bms, glasgow-venue-operation, pef-physical-allocation |
| allocate_reset | cleaning, water and treatment | Attribute actual cleanup and disposal through serviced area, used quantities or actual waste weights tied to beneficiaries. Track purchased cleaning included at its measured service boundary or direct components, with separate allocations for venue and catering. Observe actual mixed or distinct treatment paths. | glasgow-hire, pef-physical-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Link room, contract, timing, circuit, control, work and treatment records through unique booking and site keys. Document period duration, local time or UTC conversion and meter granularity. Verify numerator conservation before dividing by accepted occupied time. Keep actual venue hours distinct from contracted availability, rehearsals, capacity and ticket figures. State how comparability and excluded zones were verified.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_setup` | `prepare_hall` | Delivered grid electricity for concert hall setup | booking inspection and device meter | Booking, stage/setup obligations, meter and interval, equipment, co-meters | Match actually measured consumption with hall setup and readiness. Reconcile other fixture branches and supplier activity. | kWh | Per concert setup | Actual setup and attributable pre-opening periods | Specific hall and agreed areas | per reference flow | Signed setup record, metering scope and equipment map |
| `cp_lights` | `deliver_hall` | Delivered grid electricity for concert hall house lighting | house lighting meter and control log | Circuit and fixtures, mode and timing, energized zones, measured AC energy and client circuits | Measure actual fixture circuit through open, show, egress and reset, including variable modes and physically separating stage lighting. | kWh | Per event or logged hourly meter period | Representative actual lighting modes | House owned, supplied lighting circuits | per reference flow | Commissioning/as-built and meter scope, live control logs |
| `cp_hvac` | `deliver_hall` | Delivered grid electricity for concert hall HVAC | zone/plant meter and building controls | Plant, zone, circuits, operating windows, weather, occupancy, HVAC setpoints and delivered flows | Take BMS/electrical readings and measure dedicated load first. Reconcile shared plant with verified zone demand at comparable flow, occupancy and climate. | kWh | Per subhourly reading and each event window where feasible | Preparation, occupancy, shutdown and background periods | Plant and zones serving the booked hall cohort | per reference flow | Utility bill, BMS trend, circuit drawing, paired physical allocation |
| `cp_district` | `deliver_hall` | Purchased district heat delivered to the concert hall | district heat interface and bills | Delivered quantity and interface, reading period, heat demand, weather and non-hall zones | Read meter at sold heat interface and assign verified demand by matched period. Keep onsite fuel and loss outside purchased delivery ledger unless evidenced included. | kWh | Per billing/meter period | Matching season and heating/standby windows | Actual districts and buyer boundary | per reference flow | Utility invoice, calibrated meter and provider scope |
| `cp_gas` | `deliver_hall` | Natural gas supplied to an onsite concert hall boiler | fuel meter, composition and boiler record | Fuel source and physical amount, heating value basis, period and boiler duty | Meter actual gas to matching equipment, convert energy once and balance actual served zones or report as unresolved. | kWh | Per utility period and validated load window | Matched burner operation, no double counting purchased heat | Onsite boiler serving eligible facility | per reference flow | Meter, invoice, measured composition or source record and zone assignment |
| `cp_audio` | `deliver_hall` | Delivered grid electricity for included fixed concert hall audio | venue equipment use and meter | Asset serial, owner, branch, actual run/standby, package includes, supplier boundary | Meter covered permanently installed sound components. Separate promoter or technical contractor using matched responsibilities and branch readings. | kWh | Per active event and measured standby | Admitted event and attributable preparatory use | Venue-operated inclusion, separate from creative staging | per reference flow | Scope matrix and measured equipment reads |
| `cp_sanitary` | `deliver_hall` | Utility tap water for covered concert hall sanitary facilities | water flows and visitor-time log | Meter or measured draw, actual served rooms/users, timestamps and retained / other outflows | Meter occupied operation of served amenities or allocate real water by observed use and compatible fixtures if dedicated measurement is impossible. | m3 | Per event or meter reading | Representative service, same occupied egress evidence | Covered front-of-house, accessible and support amenities | per reference flow | Confirmed venue responsibility and wastewater boundary |
| `cp_occupied` | `deliver_hall` | Accepted occupied indoor concert hall operation service | contract and timestamped hall-access records | Event/hall ID, first/last audience presence, wholly empty intervals, admission and completion, accepted availability, reset and retry links | Link access logs, observed room use and acceptance at the agreed site. Count elapsed time of unique eligible occupied and available public intervals once; convert observed minutes to h. Record start and end with time zone and elapsed basis. | h | Per access and event close-out | Full public interval, interruptions and cleared status | Specified hall, not foyer or separate concurrent hall | per reference flow | Responsibility schedule, time register and post-event sign-off |
| `cp_flue_co2` | `deliver_hall` | Fossil carbon dioxide released from the included boiler to air | actual emission monitoring or fuel-carbon evaluation | Provider/site burner, sampled emissions, fuel intake/carbon, actual period and supplier coverage | Use measured or verified fuel-specific combustion carbon emissions and assign physically with the same boiler boundaries and life-stage exclusions. | kg | Per metered heat window or matched combustion observation | Actual onsite boiler service and fuel coverage | Same fuel stream attributed to eligible zone | per reference flow | Emission or calculation receipt and verified absence of duplicates |
| `cp_cleanup` | `clean_reset` | Delivered grid electricity for concert hall cleaning and reset | cleaning machinery meter and turnover log | Machine/duty, interval, reset scope, external cleaner and meter overlap | Submeter actual machine work and rest, or assign provider quantities only with clear supply boundaries. | kWh | Per reset and matched batch | Latter close-out or bonded cleaning cohort | Booked hall and shared zones attributed physically | per reference flow | Activity and invoice metering corroboration |
| `cp_wash` | `clean_reset` | Utility tap water for concert hall surface cleaning | cleaning activity and water draw log | Flow source, measured draw, surface and use, period, retained amounts | Use weighed tank fill or water meter and actual duty with shared batches separated by measured operation. | m3 | Per cleaning/turnaround batch | After event and actual reference-cohort use | Hall cleaning points with utility supply | per reference flow | Draw tests and actual clean area |
| `cp_cleaner` | `clean_reset` | Formulated liquid detergent supplied for concert hall floors | formulated product stock and dosing | Formulation and concentration, issued and unused quantity, delivered closure and packaging | Measure actual product mass net of packaging or documented density conversion before allocating cleanup batches. | kg | Per dosing or supply batch | Actual cleaning and unused returns | Eligible operator or close-out supplier | per reference flow | Label and metrology with issue and return accounts |
| `cp_sewer` | `clean_reset` | Concert hall operating wastewater discharged to sewer | wastewater route, meter and reconciliation | Applicable outlets, metered/estimated volume, retention, evaporation and treatment | Measure or balance observed inflow with material actual retained or redirected quantities and verify the real sewer outlet. | m3 | Per water period and close-out log | With served use windows and actual treatment | Only attributable actual sewer routes | per reference flow | Utility connection proof and volume balance |
| `cp_litter` | `clean_reset` | Mixed audience-area litter transferred to a treatment service | net waste by collection zone and receipt | Bin and zone, tare, actual weight, mixed/sorted state, treatment and external contribution | Weigh actual separate/mixed batches and link the receptor. Match waste location to supported uses, and avoid repeating its separately measured constituents. | kg | Per collection and handoff | Scheduled and actual reset coverage and landfill/recovery receipt period | Covered hall and controlled front of house | per reference flow | Tare/calibration, composition and waste actual receiving |
| `cp_common` | `shared_assets` | Delivered grid electricity for shared concert hall premises operation | building load and sharer register | Whole meter, direct deductions, client and other occupiers, weather and physical driver | Audit parent/child meters with scopes and times, then use validated comparable physical drivers for regular shared equipment and standby. | kWh | Per utility interval and reconciled subperiod | Active, standby and relevant empty periods | All users served by selected main or residual meter | per reference flow | Meter tree, period, actual reconciliation plus residual proof |
| `cp_pv` | `shared_assets` | Onsite photovoltaic electricity used by the concert hall | generator output and electricity boundary meters | Array/inverter, output, storage charge/discharge, grid export and import, allocated simultaneous site consumption | Reconcile synchronized generation, import/export and consumed energy. Include only actual locally provided electricity share in this row and verify separate asset scope. | kWh | Per interval over matching utility calendar | Include site operation and contemporaneous generation | Installed generating equipment and covered meter | per reference flow | Inverter meter logs and whole-site intake/export reconciliation |
| `cp_outlet` | `shared_assets` | Delivered grid electricity through included venue event sockets | electricity delivery point and dual-owner check | Contract, client circuit ID, meter/supplier, delivery, reselling/other model inventory and total scope | Measure electricity physically delivered through covered sockets and reconcile ownership before treatment. If recorded by the client, disclose pairing and remove the duplicate. | kWh | Per eligible booked event and invoice | Exact coincident event and meter boundary | Agreed venue-client transfer point | per reference flow | Circuit map, contract and actual recorded electricity |
| `cp_ahu_life` | `shared_assets` | Installed mechanical air-handling unit serving the concert hall | asset life and maintenance records | Equipment and installed bill, zone and completed operating duty, lifetime, replacements and end-of-life | Verify actual served code and representative lifetime duty. Align plant fan-hours or delivered air-duty throughout with allocation denominator and other users. | item | Per observation, maintenance and replacement | Evidence of actual interval and full useful life | Actual venue-controlled AHU | per reference flow | Acquisition, system diagram and replacement history |
| `cp_led_life` | `shared_assets` | Installed LED luminaire used for house lighting | lighting fixture and use history | Asset model, installed existing capacity, purpose, operating time, repair and life record | Collect maintained light-unit records, apply same-basis life and capture replacement and maintenance overlap. | item | Per change and duty observation | Actual configured house lighting and life | Installed house lighting only | per reference flow | Asset map and compatible lifetime evidence |
| `cp_seat_life` | `shared_assets` | Fixed auditorium audience seat | fixed seat inventory and booking activity | Seat count and model, structure, refurbishment, available time and use by active hall events | Track same installed fixed seat stock across events and reconcile compatible annual/observed duty over the evidence-backed useful life. | item | Per booking and asset change | All routes served in the same hall over useful life | Only actual halls and fitted seats | per reference flow | Venue seating maps and maintenance/replacement records |
| `cp_pa_life` | `shared_assets` | Installed loudspeaker for included house audio | fixed loudspeaker accounting | Asset model and owner, covered role, attributable use and total lifetime use | Check permanently installed units and distinct commissioned AV. Use tracked lifetime duty with separate component boundaries. | item | Per duty recording and lifecycle event | Matched audio service and lifespan coverage | Only house audio under defined facility operation | per reference flow | Installation and receipt, operation and repair account |
| `cp_led_out` | `shared_assets` | Retired house LED luminaire sent for equipment-waste treatment | retirement receipt and weighing | Retired equipment, mass, held/transfer status, carrier and receiver, prior EOL coverage | Measure actual separate retired items and verify complete receiver record. Attribute per compatible lifetime use when outside supplier asset treatment. | kg | Per documented waste transfer | Equipment history and actual end-of-life handling | Separately handled lighting waste | per reference flow | Net weight, responsible company and site manifest |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| occupied_hours | accepted_occupied_hall_operation | H is the sum of nonoverlapping observed elapsed time of accepted and occupied audience hall intervals. Convert observed minutes to hours once by dividing by 60. An audience-free booking, setup and cleanup contribute no hours. Retain fractional time, and require H to be finite and positive. | Timestamp pairs and time zone, approved intervals, occupancy, empty periods, closed bookings | Total verified hours H | glasgow-hire, kampnagel-metering |
| assign_shared | non-dedicated energy and water | For each measured whole subtract verified directly assigned quantities once. Allocate the corresponding common load in proportion to each qualifying beneficiary's same-window validated physical demand, divided by the positive sum of demands over all beneficiaries. Leave unexplained load unassigned and disclose it. | Parent/child meters and synchronized scope, building duty, active and idle system data | Reconciled common physical shares | kampnagel-metering, pef-physical-allocation |
| normalize_occupied_hour | all inventory rows | Divide each non-reference total by H after direct attribution and validated allocation. Include closed compatible failed work where linked to the provider cohort. Carry unresolved and incomplete jobs into their appropriate cohort once. | Actual physical record amounts, common shares, work-in-progress, H | Quantity per occupied hour of service | pef-physical-allocation |
| shared_life_share | air_handler_asset, house_led_asset, audience_seat_asset, fixed_pa_asset, retired_house_led | Eligible duty divided by comparable total lifetime duty, separately for each equipment class and configuration. Use measured in-hall on-time or operating load when applicable, and appropriate other evidence for supporting assets. Apply the fraction once to a split production or end-of-life burden, then divide the attributed quantity by H. | Actual asset duty for activities, lifetime duty and boundaries of upkeep and retirement, H | Asset equivalents or actual scoped retirement per reference flow | glasgow-venue-operation, pef-physical-allocation |
| keep_sources_separate | hvac_grid, boiler_gas, boiler_fossil_co2, district_heat, common_grid, venue_outlet_grid, onsite_pv | Reconcile bought and self-generated electricity at the site interface with export, storage and end-use. Distinguish actual gas input and associated direct emissions from heat supplied onto a district interface, and record thermal demand only as a physical allocation driver when using a plant already included. Correct co-metered client power once by responsibility. | Time-matched utility, gas/energy basis, topology and actual client attribution | Distinct balanced energy and direct emissions quantities | glasgow-bms, kampnagel-metering, pef-physical-allocation |
| material_routes | wash_water, sanitary_water, floor_cleaner, sewer_wastewater, discarded_audience_residuals | Verify measured water from specific draws against retained, evaporated, separately handled and sewer-associated amounts. Weigh the net solid mixed material at transfer once and retain other separate fractions only on actual routes. | Calibrations, actual net flow/exchange weights, hold stock, drains and receiving receipts | Verified wastewater, used stock and solid flows | pef-physical-allocation |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_fulfilment | occupied hours | Verify unique actual auditorium, measured occupancy interval and quality tests for public admittance, reception, house services and safekeeping. Explain lost availability separately. | Accepted operations/closure sheet, field observation, timestamps and installed-availability check |
| quality_measurement | meter and allocation | Reconcile supply readings, submeter scopes, contracts and support physical drivers over compatible time windows. Quantify uncertainty, load segmentation and site climate/operation. | Utility receipts, BMS histories, circuit diagram, supported zone/interval methods |
| quality_capital | maintenance and fixed venue | Include whole, differential and separately replaced equipment burdens only within the declared bill and actual use. Define any omitted building/asset service clearly, with evidence for materiality. | Asset ID, installation type, supplier/duty, useful-life and replacement records |
| quality_materials | cleaning, waste and emissions | Describe actual formulation, water and recipient conditions. Include actual material refrigerant leakage, sanitation and provider supply where present and quantify only with traceable data, each as its own appropriate atomic flow. | Utility and stock logs, transport/receiver claims, sampling and declared gaps |
| quality_completeness | study inventory | Label applicable entries measured, linked inventory, justified proxy, evidenced zero, outside scope or missing. Keep material assumptions and unknown residuals explicit. | Inventory checklist against contract, meters, event and end-of-life data |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_hour_denominator | accepted_occupied_hall_operation | Reject any normalization with zero or nonfinite H, duplicate simultaneity, ineligible show, minutes mistaken for hours, audience counts, ticketed time or labor hours substituted, or no accepted actual occupied time and close-out evidence. | unsd-cpc-concert-facility, glasgow-hire |
| verify_scope_and_interval | prepare_hall, deliver_hall, clean_reset | Confirm that occupancy gate, room duties, ancillary fixtures and supplier boundaries are known. Keep prep, shutdown and reset burdens attributable though outside duration denominator. Inspect empty or unavailable intervals, failed work and overlaps. | glasgow-hire, kampnagel-metering |
| verify_separate_loads | deliver_hall, shared_assets | Check common/branch reconciliation, exclusive measured scopes for grid and self-generation, actual heat carrier and end use, no separate client's duplicated consumption and approval of actual use drivers. Do not equate useful heat, ratings or contract sums with electrical consumption. | glasgow-bms, kampnagel-metering, pef-physical-allocation |
| verify_assets_and_waste | clean_reset, shared_assets | Require actual equipment life/supply scope, compatible capital fractions, actual waste receiver and disjoint treatment branches, plus an explanation of lost quantities or unclear boundary. Flag unresolved material exchange. | glasgow-venue-operation, pef-physical-allocation |
| verify_comparability | reported results | Compare only matched hall types, scope, occupancy, room area/usable seats, season and ventilation/comfort requirements, and survey boundary. A common hour alone does not establish equivalent operation. | kampnagel-metering, pef-physical-allocation |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground occupied hall operating service for a booked indoor seated live concert |
| downstream_use | Model the venue-operation input to a compatible booked live concert or compare matched facility operation |
| allowed_use | Stated provider responsibilities, verified operating zones and accepted occupied duration, actual venue resource and reset coverage |
| excluded_use | Event promotion, creation or performance, independent stage/tech supplier, dry lease, unrelated concession, sports venue or whole cultural-centre default |
| required_metadata | Reference qualifiers, contracts and room availability, actual elapsed occupancy, resource responsibilities, meter and asset boundaries, actual waste routing |
| required_quality_disclosure | Failures, rebooks, operating window and climate, client and facility loads, asset life and actual treatment, unresolved links |
| update_trigger | Provider or building scope, occupancy protocol, major plant, supply or contract boundary changes |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-concert-facility | official_guidance | United Nations Statistics Division CPC 3.0 Explanatory Notes, 30 June 2025, PDF p. 525 (96210, 96220 and 96230), p. 526 (96290). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Concert facility against promotion, performance production and ancillary lighting/sound classes. |
| glasgow-hire | literature | Glasgow Life, “Venue Hire at Glasgow Royal Concert Hall”, Capacity, Catering, Equipment for Concert Hire and Securing your booking. https://www.glasgowlife.org.uk/venue-hire/glasgow-royal-concert-hall | Identified indoor concert facility and roles for booking, technical packages, client equipment and catering. No rates or availability proxies. |
| glasgow-venue-operation | literature | Glasgow Life Annual Review, “Arts and Music”, “Shaping Glasgow's cultural future”. https://www.glasgowlife.org.uk/about-us/annual-review/arts-and-music | Actual hall programme and material investment in installed sound, lamps and photovoltaics. Reported usual scope includes other work and gives no per-event resources. |
| glasgow-bms | official_guidance | Glasgow Life on Public Contracts Scotland, building management system award SEP459301, 16 September 2022, II.2.4. https://www.publiccontractsscotland.gov.uk/search/show/search_view.aspx?ID=SEP459301 | Actual facility air-handling controls and replacement scope. No measured power or performance applied. |
| kampnagel-metering | literature | “Refurbishing the Kampnagel Theatre in Hamburg”, PDF p. 3, Section 3 Methodology. https://atmoslab.io/media/pages/research-and-publications/plea-papers/refurbishing-the-kampnagel-theatre-in-hamburg/1ef310aaf1-1789135795/13-refurbishing-the-kampnagel-theatre-in-hamburg.pdf | Different real facility shows interval meter/bill data matched to calendar and building zones. No borrowed consumption or coefficients. |
| pef-physical-allocation | method_factor | European Commission Recommendation (EU) 2021/2279, corrected consolidated text, Annex I §4.5, PDF pp. 87–88. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Subdivision and physically related allocation sequence. |
