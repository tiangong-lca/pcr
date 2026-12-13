---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.motion-picture-projection-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Scheduled indoor digital cinema projection

## 1. Scope and Applicability

The cinema operator presents one scheduled, single-feature 2D screening from a Digital Cinema Package (DCP) to an admitted audience in one fixed indoor cinema auditorium. The operator verifies the playable feature version and entitlement, prepares and tests the projection and sound chain, conditions and opens the room, plays the complete agreed programme, records incidents and completion, and resets the room and equipment. The service ends at completion of the screening and its attributable close-out. A DCP is an existing supplied asset. Include receiving, copying, verifying, retaining and returning it where needed for the screening. Keep film production, restoration, mastering of the DCP and distributor/rights transactions outside this foreground service.

The UN notes include digital exhibition indoors among several projection routes. The Prince Charles Cinema published a feature presentation identified as a 4K DCP and separately documents sending, testing and returning supplied screening media in its private-hire offer. The programme and hire documents illustrate format and practical work, and lack measured completion, attendance and energy. The Independent Cinema Office describes DCP ingestion, separate keys where encrypted, and sound processing into auditorium loudspeakers. Barco illustrates lamp and laser equipment boundaries, including separate heat extraction and potentially integrated cooling. Determine the actual projection and building systems and read their meters. [unsd-cpc-projection, pcc-4k-listing, pcc-dcp-hire, ico-cinema-technical, barco-cinema-hvac]

Exclude analogue film, open-air or mobile exhibition, home streaming, auditorium-only hire without projection, film production and distribution, corporate screenings without a comparable single-feature programme, premium 3D or motion-seat formats, live theatre and concessions. Keep work for refreshments, unrelated foyer retail, adverts sold as a separate service and unrelated activities in separate logs and allocate common utilities physically. Include operator-controlled pre-show content inseparable from the purchased screening when it is part of the actual programme. Declare its duration and handling.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.motion-picture-projection-services |
| classification_refs | CPC 3.0 96150 Motion picture projection services, narrower candidate scope |
| covered_products | Completed scheduled operator-run 2D DCP feature projection in one fixed indoor cinema auditorium for an admitted audience |
| excluded_products | Analogue, outdoor, streaming, dry hire, live presentation, distribution, production, 3D and concessions |
| representative_product | One accepted completed digital feature screening including attributable technical preparation and auditorium reset |
| production_route | Schedule and media clearance, verification/ingest and tests, admission and digital presentation, close-out and turnaround |
| market_state | Completed audience-facing exhibition up to and including accountable operational reset |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Present the agreed single 2D DCP feature to an admitted audience in a fixed indoor cinema auditorium |
| How much | One completed and operator-accepted screening |
| How well | The correct DCP version is played with approved framing, usable image, correctly mapped and synchronized sound, and required subtitles or access features as specified. Verify actual completion and resolve or report interruptions against the cinema's agreed criteria. |
| How long or cycle | From attributable programming preparation and media intake through admission, successful exhibition, audience departure and recorded close-out. Include room and equipment preparation and reset even if they occur outside the public programme interval. |
| reference_flow_link | accepted_cinema_screening |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed scheduled indoor digital cinema screening service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Site and auditorium, screening and programme identity, DCP version and presentation configuration, feature and pre-show duration, measured auditorium time intervals, seats available and actual admissions, equipment and electricity supply, dedicated or shared cooling and ventilation, closure and incident disposition, concessions and other split loads, asset life and local waste routes |

Count one per actual completed qualifying session with a verified exhibition and attributed close-out. A ticket sold, empty test, interrupted screening that never meets the agreed gate, relaunch of the same session and an extra DCP file produce no additional output. Report attendance and usable seats separately. Any impact per attendee is a separately disclosed secondary result based on actual admissions, with no substitution for the screening count or implication of equivalent quality across different rooms or programmes.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_completed_shows | accepted_cinema_screening | Number of items | item | Join unique schedule slot, actual admitted attendance, feature programme playback and reconciled close-out. Count one qualifying completed show even if repeated attempts occurred within it. |
| meter_ac_energy | ingest_power, projection_power, audio_power, auditorium_lighting, hvac_power, shared_grid_power, cleaning_power | Energy | kWh | Measure wall or utility electricity over actual setup, show and relevant idle or reset windows. Log kWh distinctly from kW equipment ratings, thermal capacity, and internally removed heat. |
| net_water_and_residues | cleaning_water, cleaning_effluent, cinema_sweepings, retired_xenon_lamp | Volume or mass as listed | m3 or kg as listed | Retain the flow's physical basis, actual transfer, tare and stock changes. Match quantity and source/receiver. Where conversion is necessary, use measured or documented site/product-specific properties once. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Scheduled auditorium and supplied accessible licensed DCP version; preparation or media receipt starts the attributable foreground when earlier than public admission. |
| starting_condition_role | Existing licensed creative work and production files guide actual playback; their previous creative and mastering work remains outside the foreground. |
| product_classification_scope | In-person 2D digital film exhibition by the indoor cinema operator |
| recursive_input_rule | Link operational energy, actual incoming package handling, required physical goods, asset production and disposal, cleaning and waste by matched supplier or local foreground treatment processes. Subdivide purchased scope before adding any component inventory. |
| upstream_dataset_requirement | Match actual utility carrier, generator/grid, venue period, installed equipment, delivery carrier, site-supplied resources and verified recipient treatment. Describe omitted or failed links. |
| disclosure | State projection format, crew and supplier limits, site and climate, programme length, occupancy, allocation between auditoria and other uses, closure and inventory limitations. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_media | prepare_media | Resolve authorised DCP and version or composition playlist, verify secure receipt and applicable time/device-bound playback authorization for encrypted content, ingest and test. When a title test or file receipt serves several showings, keep one physical receipt and assign attributable shares to those showings. Account for actual digital or physical last-mile handling commissioned or conducted by the cinema without duplicating distributor carriage. | unsd-cpc-projection, ico-cinema-technical, pcc-dcp-hire |
| boundary_presentation | show_feature, operate_auditorium | Include operator-controlled projection, playback audio, auditorium and safety lighting, actual ventilation and thermal condition management, admissions activity and feature plus declared inseparable pre-show. Separate film advertising sold as a distinct service and concessions operations even where co-located. | unsd-cpc-projection, pcc-4k-listing, ico-cinema-technical |
| boundary_closure | show_feature, turn_auditorium | End after completion according to agreed programme and technical criteria, audience egress, and attributable equipment and room reset. Record retries, interrupted or cancelled sessions, rebooking and later corrective completion. Include recovery efforts once and retain measured costs for closed failures. Shared materials may be treated later if their route is attributable and evidenced. | pcc-dcp-hire, pef-physical-allocation |
| boundary_cooling | show_feature, operate_auditorium | Identify actual integral projector fans/radiators versus separately supplied booth cooling, auditorium HVAC and shared plants. Count integral cooling within equipment draw and separate measured external loads once. The projector's reject heat can explain a cooling driver and remains an internal pathway. Document other supplied heat carriers and actual refrigerant leakage where material. | barco-cinema-hvac, pef-physical-allocation |
| boundary_responsibility | study scope | Separate rights management, creative production, spectator travel, concessions, commuting and public distribution. Include attributable venue support, turnover, assets and treatment. Declare separately any construction cut-off with justification. Shared foyer admission and access attributable to the show remain in scope. | unsd-cpc-projection, pef-physical-allocation |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `prepare_media` | DCP receipt, ingestion and technical test | required | Identify authorized media, establish programme and test playback before admissions. | media preparation | per reference flow |
| `show_feature` | Digital feature projection and sound | required | Provide the agreed programme to the audience and document completion or failure. | reference service output | per reference flow |
| `operate_auditorium` | Room lighting, conditioning and shared access | required | Record pre-opening, occupied, reset and attributable standby loads and sharing perimeter. | auditorium utilities | per reference flow |
| `turn_auditorium` | Audience exit, equipment shutdown and room reset | required | Close the show ledger and include physical cleanup, reset and actual residual routing. | close-out activities | per reference flow |
| `operate_assets` | Equipment life and replacements | required | Log included assets, their usage and actual waste treatment boundaries. | capital support | per reference flow |

The cards specify representative exchanges. Include each exchange when its stated conditions occur. Verify its actual supplier or recipient.

### Process: DCP receipt, ingestion and technical test (`prepare_media`)

#### Inputs

##### Product flows

###### Authorized feature DCP received for exhibition (`dcp_received`)

Record one existing feature package by unique delivered version. Check complete components, composition, applicable KDM and compatibility. One import can serve several shows. Its previous mastering and artistic production are outside the service.

- Selected flow: Authorized feature DCP received for exhibition
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_media.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_media`
- Sources: `ico-cinema-technical`; `pcc-4k-listing`

###### Delivered grid electricity for DCP handling and local storage (`ingest_power`)

Meter receiving, integrity verification, local retention and server loads separately only where possible. Where a combined server/projector branch includes the same device draw, record it once and disclose the meter boundary.

- Selected flow: Delivered grid electricity for DCP handling and local storage
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_ingest.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_ingest`
- Sources: `ico-cinema-technical`

###### Purchased network transport of DCP files to the venue (`dcp_last_mile`)

Use when the cinema commissions attributable data transfer. Count actual bytes delivered/retried under the purchased scope and avoid overlap with distributor inventory. If an actual dedicated hard-drive route is in scope, model its freight and media separately on verified custody.

- Selected flow: Purchased network transport of DCP files to the venue
- Flow property / unit: Transferred data volume / GB
- Amount rule: Attributable quantity per reference flow from cp_network.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_network`
- Sources: `pcc-dcp-hire`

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

### Process: Digital feature projection and sound (`show_feature`)

#### Inputs

##### Product flows

###### Delivered grid electricity for digital cinema projection (`projection_power`)

Meter projection chain load before, during and after public playback, including warm-up, test, standby and internal cooling where covered. If separately metered, attribute external cooler electricity under the relevant HVAC branch.

- Selected flow: Delivered grid electricity for digital cinema projection
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_projector_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_projector_power`
- Sources: `barco-cinema-hvac`

###### Delivered grid electricity for cinema sound playback (`audio_power`)

Capture actual sound processor and amplifier electricity, including checks and standby attributable to the show. Use common branch decomposition where sound and projection share a meter.

- Selected flow: Delivered grid electricity for cinema sound playback
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_audio.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_audio`
- Sources: `ico-cinema-technical`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

###### Completed scheduled indoor digital cinema screening service (`accepted_cinema_screening`)

One completed accepted audience-facing show unit, with closing record from audience exit and reset. Link logs by show identifier and record actual admissions. Keep technically incomplete retries/cancellations out of the output count.

- Selected flow: Completed scheduled indoor digital cinema screening service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_shows`
- Sources: `unsd-cpc-projection`; `pcc-4k-listing`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Room lighting, conditioning and shared access (`operate_auditorium`)

#### Inputs

##### Product flows

###### Delivered grid electricity for auditorium lighting (`auditorium_lighting`)

Include actual aisle/work/task lights and applicable signage inside the declared scope. Measure running modes and pre-show, show, egress and reset separately when practical. Exclude retail-only lights.

- Selected flow: Delivered grid electricity for auditorium lighting
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_light.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_light`
- Sources: `pef-physical-allocation`

###### Delivered grid electricity for independent cinema ventilation and HVAC (`hvac_power`)

Include actual separately supplied booth extraction, chiller or radiator and occupied auditorium fans/heat pumps in the measured electrical boundary. Remove internal projector cooling and split shared plant by documented zone relationship. Record fuel and refrigerant exchange separately if present.

- Selected flow: Delivered grid electricity for independent cinema ventilation and HVAC
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_hvac.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hvac`
- Sources: `barco-cinema-hvac`; `pef-physical-allocation`

###### Supplied natural gas for cinema space heating (`boiler_natural_gas`)

Where equipment burns natural gas onsite, use actual delivered gas and site utility heating value on the declared basis. Match the separate boiler and actual combustion releases and share among its real zones without counting the useful heat as another purchase.

- Selected flow: Supplied natural gas for cinema space heating
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_gas.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_gas`
- Sources: `pef-physical-allocation`

###### Delivered grid electricity for shared cinema access operation (`shared_grid_power`)

After direct split, attribute actual foyer access, ticketing and common circulation electricity through matching operational records. Reconcile with main meter and any separately metered screen circuits or excluded concessions.

- Selected flow: Delivered grid electricity for shared cinema access operation
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_common.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_common`
- Sources: `pef-physical-allocation`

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

### Process: Audience exit, equipment shutdown and room reset (`turn_auditorium`)

#### Inputs

##### Product flows

###### Delivered grid electricity for auditorium cleaning equipment (`cleaning_power`)

Record when powered cleanup occurs and is not already measured under a combined venue circuit. Count attributable machinery through reset and disclose any contracted cleaning boundary.

- Selected flow: Delivered grid electricity for auditorium cleaning equipment
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_clean_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_clean_power`

###### Utility tap water for auditorium cleaning (`cleaning_water`)

Record actually supplied water for needed floor/surface cleaning. Assign batches to the shows or areas served. Record sanitary facility water separately where material.

- Selected flow: Utility tap water for auditorium cleaning
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from cp_water_in.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water_in`

###### Commercial formulated detergent for floor cleaning (`floor_detergent`)

Weigh net formulated product used for observed cleaning cycles. Record manufacturer formulation/supplier and any separately confirmed dosing form and associated packaging.

- Selected flow: Commercial formulated detergent for floor cleaning
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_detergent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_detergent`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

###### Auditorium cleaning wastewater to sewer (`cleaning_effluent`)

Record volume actually discharged to permitted sewer route. Reconcile retained water, evaporation and differently managed liquids without routing all inputs to sewer by assumption.

- Selected flow: Auditorium cleaning wastewater to sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from cp_water_out.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water_out`

###### Mixed auditorium sweepings transferred to treatment (`cinema_sweepings`)

Weigh the actual mixed outbound stream once after tare. Keep separately collected waste and concession-only loads distinct. Seat-area audience debris is collected physically even when some items were not procured by the operator.

- Selected flow: Mixed auditorium sweepings transferred to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_sweepings.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_sweepings`

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Equipment life and replacements (`operate_assets`)

#### Inputs

##### Product flows

###### Professional digital cinema projector (`projector_asset`)

Represent the purchased equipment and integrated components actually installed. Attribute asset life by matched equipment use hours; record lamp or solid-state light source and supplier treatment boundaries. Separate replacements only if outside included configuration.

- Selected flow: Professional digital cinema projector
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_projector_life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_projector_life`
- Sources: `barco-cinema-hvac`; `pef-physical-allocation`

###### Standalone digital cinema playback server (`media_server_asset`)

Use only if separately supplied outside the projector assembly. Use observed or evidenced compatible lifetime use or capacity share. Keep playback and preparation for the same serial in one asset ledger.

- Selected flow: Standalone digital cinema playback server
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_server_life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_server_life`
- Sources: `ico-cinema-technical`; `pef-physical-allocation`

###### Fixed indoor cinema projection screen (`screen_asset`)

Attribute actual screen lifetime by comparable programme use; disclose area and usable performance. Keep replaced screen material or fixed building elements outside this screen bill unless expressly covered.

- Selected flow: Fixed indoor cinema projection screen
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_screen_life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_screen_life`
- Sources: `ico-cinema-technical`; `pef-physical-allocation`

###### Replacement xenon cinema projector lamp (`replacement_xenon_lamp`)

Use where replaced separately in an applicable projector. Attribute actual operating lamp hours over compatible evidenced life and distinguish original lamp included in the projector. Observe supplier service coverage and handling requirements.

- Selected flow: Replacement xenon cinema projector lamp
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_lamp_life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_lamp_life`
- Sources: `barco-cinema-hvac`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

###### Spent xenon cinema projector lamp sent to treatment (`retired_xenon_lamp`)

If separately discarded, track verified net mass and actual specialized receiver for the specific spent lamp. Follow provider safety, waste sorting and packaging and avoid repeating retirement covered by its asset profile.

- Selected flow: Spent xenon cinema projector lamp sent to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_lamp_out.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_lamp_out`
- Sources: `barco-cinema-hvac`

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocate_shows | successful, aborted and repeated slots | Directly assign per-show resources first. Group terminal failed attempts with compatible successful sessions served by the same venue and projection system if they are part of its provision. Preserve open/rebooked resources with original show identity until outcome is known. Allocate the same preparation once. Disclose unfinished balances and any excluded cancellations without work. | pcc-dcp-hire, pef-physical-allocation |
| allocate_packages | prepare_media | For shared ingest and title test assign receipts, verified transfers and preparation once across the linked actual successful or attempted shows, using supported show use or documented resource time. Carry assets and work across periods with traceable show lists. | ico-cinema-technical, pef-physical-allocation |
| allocate_venue | booth, auditorium and common areas | Subdivide branch meters and activities where feasible. Attribute dedicated projector and sound duty and attributable idle directly. Use same-load physical drivers for shared operating periods, such as actually served conditioned zone-hours supported by a demand check or measured thermal shares on a shared plant, and traffic for comparable admissions/access. Include other beneficiaries in each denominator. | barco-cinema-hvac, pef-physical-allocation |
| allocate_asset | equipment and capital | Divide enrolled show route duty by documented total life duty for each asset and allocate refurbishment, original components, replacement and retirement once across users. Use actual show/booth operating hours, server activity or shared storage capacity-time, screen hours or verified cycles, and lamp on-hours on matching bases. Disclose operating life and actual configuration uncertainty. | barco-cinema-hvac, pef-physical-allocation |
| allocate_cleanup | cleaning and residuals | Allocate actual cleanup batches to the attributable area and relevant show or compatible show group by documented cleaning activity, occupied footprint or other validated driver. Identify existing retail and concession subfunctions, and keep attributed transport and real disposal in their own routes. Assigned parts plus disclosed remainders must reconcile to measured supplies and waste. | pef-physical-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Link slot, venue, DCP, technical test, utility, occupancy, close-out and treatment evidence through a common reconciliation period. Tickets sold and capacity are separate from admissions. Document duration of each stage, meter calibration, compatible thermohygrometric and scheduling windows, and sources of missing quantities.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_media` | `prepare_media` | Authorized feature DCP received for exhibition | DCP intake and rehearsal log | Version, playlist identity, format and assembly, applicable playback authorization, received route, supported show slots | Verify package against supplier record and playable checks, and join unique reception, replacement and scheduled use records. | item | Per package, test and revision | First handling through attributed last showing | Cinema receipt or provided drive | per reference flow | Version and playback verification log and custody register |
| `cp_ingest` | `prepare_media` | Delivered grid electricity for DCP handling and local storage | media server and circuit log | Device, duty, actual running/standby energy, occupancy, circuits and co-meter | Meter local server and receiving functions. Match power draw to file and time records where shared and reconcile projection meters. | kWh | Per receipt and retained service interval | Through actual handling associated with show group | Cinema receiving and localized store | per reference flow | Power trace, scope reconciliation and media retention |
| `cp_network` | `prepare_media` | Purchased network transport of DCP files to the venue | transfer records with supplier boundary | Actual bytes, retries, direction, route, contracted scope and distributor overlap | Use billed or network monitored transfer by event, checking not to repeat physical media or a distributor's shipment. | GB | Per event and billing period | Actual link to supplied title and screenings | Cinema-commissioned inbound WAN | per reference flow | Route and event receipts with deduplication |
| `cp_projector_power` | `show_feature` | Delivered grid electricity for digital cinema projection | projection electrical meter and playlist log | Unit/circuit, feature dates and runtime, peak/idle, tests, cooling boundary and shared supplies | Read calibrated active kWh at show circuit through preparation, playback and reset; identify internal cooling and exclude separate traded heat. | kWh | Per show or matched duty sample | Including warm-up, incident and standby periods | Projector and physically identified equipment | per reference flow | Meter scope, calibration and show logs |
| `cp_audio` | `show_feature` | Delivered grid electricity for cinema sound playback | sound-chain meter and operating log | Amplifier and processor circuits, powered hours and metered energy, retries and overlap | Submeter or divide with measured component loads across the same actual interval. Validate air-conditioning allocations separately. | kWh | Per show or condition batch | Playback, sound tests and attributable standby | Cinema audio circuit(s) | per reference flow | Power and actual matched run log |
| `cp_shows` | `show_feature` | Completed scheduled indoor digital cinema screening service | session reconciliation and quality record | Slot ID, actual admissions, content/technical checks, interruptions, end time, room clearance and reset | Reconcile programme playback, gate count, incident outcome and reset. Close one countable session when verified. Retain failed and open jobs. | item | Per slot and completed handover | Start of preparation through reset | Unique qualifying indoor showing | per reference flow | Proof of completed show, admissions and reset checks |
| `cp_light` | `operate_auditorium` | Delivered grid electricity for auditorium lighting | circuits by task mode | Circuit, dimming mode, duration, floor areas, separate foyer or retail | Measure lighting draws in actual operating modes against switch logs and occupied window. | kWh | Per mode and session window | Through auditorium opening and reset | Auditorium-side lighting circuits | per reference flow | Observed operating states and calibrations |
| `cp_hvac` | `operate_auditorium` | Delivered grid electricity for independent cinema ventilation and HVAC | submeter and HVAC run logs | Plant and cooled zone, ventilation/heat/cooling periods, setpoints, active and idle draw, floor area | Meter dedicated equipment and reconcile site circuit. For shared delivery use measured zone energy or validated demand and time observations; distinguish cooling heat from electricity. | kWh | Per show interval and weather/building season | Preconditioning, performance, rest and reset | Projection booth and served cinema room zones | per reference flow | HVAC topology, meter records and live comparison basis |
| `cp_gas` | `operate_auditorium` | Supplied natural gas for cinema space heating | utility and equipment combustion log | Meter and boiler, gas volume or utility energy, heating value log, delivered heat coverage and emissions | Meter gas and convert by supplier or measured heat value once if needed. Partition verified useful heat demand and include actual combustor emissions on matching scope. | kWh | Per utility window and heat demand sampling | Relevant weather condition and served periods | Onsite natural gas heating system | per reference flow | Invoice, conversion basis and combustion boundary |
| `cp_common` | `operate_auditorium` | Delivered grid electricity for shared cinema access operation | main/submeter and occupancy ledger | Total grid, circuit map, prior direct assignment, traffic/zone/duty and co-users | Reconcile parent and branch meter and allocate only relevant common physical loads by actual use. | kWh | Per bill period and event windows | Coincident non-show uses and all screenings | Shared areas with exhibitor responsibility | per reference flow | Meter balance and usage/duty justification |
| `cp_clean_power` | `turn_auditorium` | Delivered grid electricity for auditorium cleaning equipment | equipment circuit/reset record | Equipment, duty, power, attributable cleaning or outsourcer and overlap | Meter active equipment on observed resets, reconcile any bundled services and include non-show work only through a measured share. | kWh | Per reset or measured batch | Required actual processes and closed cohort | Attributable cinema cleaning area | per reference flow | Matched reset, readings, contract scope |
| `cp_water_in` | `turn_auditorium` | Utility tap water for auditorium cleaning | water supply log | Water source, activity/draw, duration, meter, surfaces, cohort and retained water | Meter actual draw or verify measured fill or rate at actual setting. Partition co-located sanitary uses or other cleaning uses. | m3 | Per group and wash/use cycle | Observed reset coverage | Actual work water fed to cinema cleaning | per reference flow | Accounting log, calibration and water link |
| `cp_detergent` | `turn_auditorium` | Commercial formulated detergent for floor cleaning | dispense and stock log | Product ID/formulation, dosing and density if needed, area, return and packaging | Weigh net dispensed product or convert measured volume with actual density. Align issue and work invoices, and separate any additional products. | kg | Per cleaning batch | Actual supply and recurring operating period | Cleaning supplier or cinema turnaround | per reference flow | Material tag, mass basis and issue reconciliation |
| `cp_water_out` | `turn_auditorium` | Auditorium cleaning wastewater to sewer | effluent volumes and route | Sewer or other outlet, volume, inflow, retention, transfer and treatment | Read drain where possible or use measured net inflow and documented carryout/loss. Verify actual destination. | m3 | Per water and cleanup cycle | Matched wastewater and consumption periods | Actual route to sewer only for this row | per reference flow | Volume reconciliation and identified sewer connection |
| `cp_sweepings` | `turn_auditorium` | Mixed auditorium sweepings transferred to treatment | net waste and hauling log | Bin, origin, tare and net mass, collection, recipient and mixed constituents | Tare actual mixed-bin load and reconcile separately sorted waste. Track actual receiver and contribution of audience items without forcing purchase balance. | kg | Per collection and transfer event | Closed show group and actual removal interval | Operator's auditorium and attributed access area | per reference flow | Waste ticket, source partition and destination |
| `cp_projector_life` | `operate_assets` | Professional digital cinema projector | projector asset and duty register | Serial, first commissioning, operating modes/time, life basis, original equipment and end-of-life scope | Track compatible useful operating life and actual projectors and split configuration and purchase/maintenance components. | item | Per duty window and asset revision | Full-life records or documented proxy with uncertainty | Installed digital projector inventory | per reference flow | Asset records, credible life data and stage logs |
| `cp_server_life` | `operate_assets` | Standalone digital cinema playback server | asset serial and activity history | Server model, kit boundary, duty, storage occupancy if needed, retirement and shared services | Trace separate server duties in media intake and show playback to one asset and use matching full lifetime denominator. | item | Per device and observation period | Comparable powered life and all co-users | Separate owned or leased playback servers | per reference flow | Supplier bill and logged duty history |
| `cp_screen_life` | `operate_assets` | Fixed indoor cinema projection screen | asset inventory and occupied use | Screen ID and dimensions, life use window, length of comparable uses, documented replacement | Document production scope, actual use over lifetime and placement. Exclude building and framework unless included in actual procurement. | item | Per show group and screen renewal | Coverage across screen useful life | Fixed directly used cinema projection screen | per reference flow | Inventory and credible life/use evidence |
| `cp_lamp_life` | `operate_assets` | Replacement xenon cinema projector lamp | lamp use and maintenance log | Lamp and model, installation and retiring time, operating hours, replacement status | Evaluate actual replacement lamp duty and measured or evidenced comparable life, separately recording the original assembly. | item | Per operating sample and replacement | Actual series-specific lifetime activity | Applicable xenon projection only | per reference flow | Lamp stock and maintenance log |
| `cp_lamp_out` | `operate_assets` | Spent xenon cinema projector lamp sent to treatment | retirement with waste receiver | Spec and net lamp mass, reason, retention, containment and actual receiver | Track actual transferred lamp mass and treatment with proper custody. Confirm egress fraction and upstream boundary coverage. | kg | Per documented lamp waste event | Full lamp context and retention after closure | Separately handled equipment waste | per reference flow | Actual disposal receipt and maintenance/asset history |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| completed_slot_count | accepted_cinema_screening | N is the positive integer count of unique closed screenings with verified audience admission, accepted playback and attributable reset. Opening work and retries within a booking do not add an output. | Slot, show, technical and reset logs | N accepted shows in the cohort | unsd-cpc-projection, pcc-4k-listing |
| normalize_show | all inventory rows | For a non-reference row divide total directly attributed and valid allocated quantities for the closed cohort by N. Include compatible failed work, and transfer unresolved and open job quantities into their matching future cohort. | Measured exchange amount, documented allocation, WIP and N | Measured quantity per reference flow | pef-physical-allocation |
| residual_allocation | ingest_power, projection_power, audio_power, auditorium_lighting, hvac_power, shared_grid_power, cleaning_power | Subtract mutually exclusive directly assigned branches from the measured total. Multiply the actually shared residual by the scoped driver divided by all applicable beneficiaries' driver. Do not divide shared heat design power or electrical nameplate power in place of the measured residual. | Same-window submeters, total main energy, zone and duty records | Physical quantities assigned to each service and disclosed residual | barco-cinema-hvac, pef-physical-allocation |
| equipment_use_share | projector_asset, media_server_asset, screen_asset, replacement_xenon_lamp, retired_xenon_lamp | Divide actual attributable duty on the matched asset by complete evidenced use duty. Apply this share once to production and separately attributed treatment of the same asset, then normalize by N. | Identified unit, as-installed bill, compatible asset duty and life, closure count | Asset and separately treated waste quantities per reference flow | barco-cinema-hvac, pef-physical-allocation |
| reconcile_turnaround | cleaning_water, floor_detergent, cleaning_effluent, cinema_sweepings | Reconcile supplies, retention, evaporation, documented spectator residuals and transferred physical streams in the relevant period. Retain duplicate-free separate vs mixed outputs and actual destination. | Supply and tared disposal records, cohorts, related idle and treatment | Auditable flow quantities and treatments | pef-physical-allocation |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_session | screening output | Verify venue type, admission/seat capacities, DCP version and uninterrupted or accepted recovered completion, technical quality and actual readiness for next use. | Cohort event and device playback logs, closure declaration and actual headcount |
| quality_power | venue and equipment | Document grid/time, meter uncertainty and installed lighting, audio and HVAC connections. Compare electrical and thermal scopes before allocation; test season or schedule sensitivity where material. | Main and branch meter verification, circuit map, maintenance and environmental controls |
| quality_assets | equipment and service | Disclose actual device/part materials, duty and useful life, type of projector light source, separate maintenance and asset-profile treatment. | Asset IDs and supplier and replacement records |
| quality_material | throughput and residual scope | Include actual material water, pollution releases, consumables, supply packaging, purchased cleanup and equipment treatment by separate physical exchanges. Classify measured, evidenced zero, inapplicable, proxy or unknown. Keep material unknown flows pending measurement. | Procurement and actual treatment/waste receipts, dry/wet conversion evidence, cut-offs |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_actual_exhibition | accepted_cinema_screening | Reject no admitted audience, content not verified, a demonstration or film test alone, or missing actual agreed-completion and reset links. Do not count more than one output for the same closed screening. | unsd-cpc-projection, ico-cinema-technical |
| verify_media_and_rerun | prepare_media, show_feature | Confirm availability, version, authorized presentation and valid shared-media attribution. Identify technical retry, replacement version, early shutdown and genuinely new separately contracted screening. | ico-cinema-technical, pcc-dcp-hire |
| verify_operating_energy | operate_auditorium, show_feature | Confirm compatible device/share boundaries, AC kWh and supplier utilities, and no duplicated device, heat or external cooling input. Require physical linkage for the shared denominator. | barco-cinema-hvac, pef-physical-allocation |
| verify_support_and_waste | turn_auditorium, operate_assets | Check projector and lamp acquisition and retirement boundaries, compatible positive lifetime denominators, grounds for split concessions and actual residual destinations. Add missing real waste and utilities as separate atomic exchanges when material. | barco-cinema-hvac, pef-physical-allocation |
| verify_comparison | multiple services | Compare only equivalent screening scope, technical delivery, room use, occupancy, programme duration and declared support. An identical reference count alone establishes no comparable attendance or use of equipment. | pcc-4k-listing, pef-physical-allocation |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground completed 2D indoor digital cinema film exhibition |
| downstream_use | Venue-level exhibition modelling or documented comparable screening analyses |
| allowed_use | Matching fixed auditorium, completed DCP programme and accepted output and venue support |
| excluded_use | Cinematographic projector manufacture, distributor rights inventory, exhibition across all formats, home streaming, retail or auditorium rental alone |
| required_metadata | Declared qualifiers, show and room receipts, gate/turnover closure, circuit logic and actual collection/measurement scope |
| required_quality_disclosure | Cohort failures and WIP, attendance, media attribution, shared auxiliary load, asset and waste coverage, uncertainty |
| update_trigger | Format, site and room switch, audience and technical scope changes, actual power, heating/cooling, treatment or provider boundary changes |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-projection | official_guidance | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, 96150, PDF pp. 524–525; 96140 on p. 524. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Indoor digital projection and adjacent distributor scope. |
| pcc-4k-listing | literature | The Prince Charles Cinema, “Scum - 4K Restoration”, venue programme and DCP synopsis. https://princecharlescinema.com/film/31617098/scum-4k-restoration/ | One programmed DCP feature in an actual cinema. No attendance, actual completion or power evidence. |
| pcc-dcp-hire | literature | The Prince Charles Cinema, “Cinema Hire”, private-hire supplied format and rehearsal FAQ. https://princecharlescinema.com/cinema-hire/ | Documented DCP intake/return and test. Hire advance times and route are not generalized to public bookings. |
| ico-cinema-technical | extension_guidance | Independent Cinema Office, How to start a cinema, “Technical and Equipment Issues”, “Digital and video” and “Sound”. https://www.independentcinemaoffice.org.uk/advice-support/how-to-start-a-cinema/technical-and-equipment-issues/ | DCP ingestion and access when encrypted, actual type/condition of the sound chain to record. |
| barco-cinema-hvac | handbook | Barco, HVAC considerations for lamp and laser projectors in cinema, 2021 update, PDF p. 5 (Energy and Heat) and p. 10 (Figure 7 and adjacent text). https://assets.barco.com/m/65ae111e10a381ba/original/Whitepaper-HVAC.pdf | Distinguish mains power, heat, external ventilation and integrated or other cooling. No design values transferred to inventory. |
| pef-physical-allocation | method_factor | European Commission Recommendation (EU) 2021/2279, corrected consolidated text, Annex I §4.5, PDF pp. 87–88. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Subdivide first, then use documented physical allocation. |
