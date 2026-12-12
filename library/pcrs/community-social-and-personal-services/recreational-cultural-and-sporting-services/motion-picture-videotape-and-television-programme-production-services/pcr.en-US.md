---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.motion-picture-videotape-and-television-programme-production-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Commissioned live-action promotional video production

## 1. Scope and Applicability

This PCR applies to a commissioned prerecorded promotional video made from new live-action picture capture and completed for a named institutional or commercial client. The producer coordinates the approved brief, script or interview plan, the location shoot, post-production and delivery of the agreed finished programme. Missouri State University offers non-live promotional production including planning, filming and editing. The Woodlands Township RFP lists planning, filming, editing, captioning and platform-specific exports, and distinguishes turnkey production from separately ordered services. It asks vendors to describe secure file sharing, storage and retention practices. (`missouri-promotional-production`, `woodlands-video-rfp`)

Include production contracted for a known client even when the parties license recorded material or transfer rights to the client. Exclude an own-account programme original produced without a contract for outright sale (CPC 3.0 96123), a post-production-only order working on supplied footage (9613), facility or equipment rental without the production service, live coverage or broadcast, animation-only routes, audio-only production and distribution of completed videos. Under this PCR, client-requested short platform versions belong to the same service when they derive from its principal programme and form part of the agreed deliverable package. (`unsd-cpc3-programme-production`, `woodlands-video-rfp`)

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.motion-picture-videotape-and-television-programme-production-services |
| classification_refs | CPC 3.0 96121, narrower |
| covered_products | Commissioned prerecorded live-action promotional video production with principal edit, successful complete digital handoff and formal client acceptance |
| excluded_products | Own-account programme originals for outright sale, standalone post-production, dry hire, live/broadcast production, animation-only and audio-only work, distribution |
| representative_product | An accepted promotional film using location interview and B-roll footage for one commissioned brief |
| production_route | Approved brief and location planning → capture picture and sound → edit, finish and check → deliver and obtain acceptance |
| market_state | Completed digital production service for the commissioning client under the declared contract and acceptance criteria |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Produce and initially deliver the accepted prerecorded live-action promotional programme for a named client |
| How much | One completed commissioned production service counted once at the later of the first successful handoff of the complete contractually required package and formal client acceptance of that same package. The package covers one principal programme and includes all contracted versions and caption files. |
| How well | Meets the agreed story, runtime and delivery specification, including technical quality and accessibility when contracted |
| How long or cycle | Approved brief through the later of first successful complete digital handoff and formal client acceptance, including in-scope reshoots and revisions |
| reference_flow_link | `accepted_video_production` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed commissioned live-action promotional video production service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | commission and client acceptance IDs; intended use and principal title; programme runtime and included versions; shoot days and locations; camera and lighting setup; crew and travel responsibility; power supply geography and mode; post-production and supplier scope; delivery format and accessibility criteria; first successful complete handoff and formal client acceptance dates; retained temporary assets and downstream cutoff |

A contract may cover independently scoped production services for separate principal programmes. Count each once at the later of the first successful handoff and formal client acceptance of its complete agreed package. Identify each service and its activities before pooling shared resources. Brief approval authorizes planning and does not establish service completion. File versions, captions, filming days, invoices, duration and audience impressions do not count as completed production services. Use the same service cohort and eligibility conditions for the inventory and denominator.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `commission_count` | reference product | Number of items | item | Count each commissioned production service once by its unique service or package ID after the complete agreed package has been successfully handed off for the first time and formally accepted by the client. Record both events and count at the later one. Retakes, recuts and corrected transfers belong to the same service’s exchanges. |
| `stage_energy` | electricity inputs | Energy | MJ | Record mains kWh or verified device power in kW at actual state durations. Multiply attributable metered kWh by 3.6 MJ/kWh. Fuel input shall use its own mass/volume and compatible heating value if converted. Never add self-generated electricity as purchased supply. |
| `trip_basis` | travel and equipment freight | Distance × occupant or payload | person·km or tonne·km | Preserve segment mileage, occupancy and payload from trip records. Supplier passenger or freight travel profiles may use these respective units. Provider-operated vehicles use measured fuel or charging and their asset share for the same trip. |
| `file_basis` | file custody and transfer | Data volume or capacity-time | GB or GB·h | Verify actual volumes and retention through both endpoints. Use a declared decimal or binary base and supplier attribution records. File volume, upload time and proxy count do not imply energy. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Commission accepted by the producer and project-specific activity begins, with inherited assets and separately identified client inputs |
| starting_condition_role | foreground_start |
| product_classification_scope | New prerecorded live-action promotional production under contract through the later of first successful complete digital handoff and formal client acceptance |
| recursive_input_rule | Link each separately acquired stock clip, commissioned component or other external source with its attributable verified supply, scoped identity and agreement. Do not reconstruct its supplier operations again if included. Internally captured picture and sound carry the acquisition burdens from the shoot. |
| upstream_dataset_requirement | Identify actual energy supply, temporary materials, equipment and locations, logistics, integrated post-production suppliers, file delivery and waste treatment. Match geography, route, units, period and provider coverage. |
| disclosure | Declare commissioned scope, production stage/site split, client and subcontract duties, asset and travel basis, linked existing content, delivery and acceptance dates, exclusions and data gaps. |

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| `commission_boundary` | Qualifying commissioned production services | Include project-specific planning, script or interview design, schedule, permissions and site recce. Include crew and gear logistics, setup, picture and synchronous sound capture, temporary lighting, de-rig and site restoration. Include ingest, editing, review renders, colour, sound finishing, agreed captioning and technical checks. Apply delivery_cutoff to actual in-scope support, retention and repeated transfer. | missouri-promotional-production, woodlands-video-rfp, ec-pef-allocation-2021 |
| `production_support` | Actual project resources | Screen location and non-filming space energy, utility carriers and releases, direct production travel, freight, required accommodation and accommodation-related travel, production catering, temporary materials and waste. Separate actual provision and reuse. Record required client-provided locations, crew logistics or equipment within the commissioned inventory even if absent from producer invoices. | bafta-albert-accelerate-2025, ec-pef-allocation-2021 |
| `content_and_suppliers` | Contract includes external media or production effort | Retain stock content role, version and actual allocated production share when material. Licensing terms identify scope and do not quantify material burden. Reconcile agency, producer, client and supplier work by activity, date, boundary and meter or trip. Own-account asset creation and separate services keep distinct records. | unsd-cpc3-programme-production, woodlands-video-rfp, ec-pef-allocation-2021 |
| `delivery_cutoff` | Commission delivery and formal acceptance | This PCR closes inventory at the later of the first successful handoff of the complete agreed digital package and formal client acceptance of that same package. Record both timestamps. Keep all late in-scope support. Separate archive after closure, broadcast, platform publication, paid media placement, repeated viewer transfer and viewing. If a changed brief adds new services after acceptance, record its scope and order separately. | ec-pef-allocation-2021 |

## 6. Process Inventory Structure

Use the listed exchanges where applicable. Extend the inventory with specific carriers, direct emission species, asset components, props, reusable sets, wastes, linked source media, utilities and services that actually cross the boundary. Do not bundle unlike exchanges in a row. Distinguish a missing record from a verified absence.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `plan_video` | Translate brief into shooting plan | required | Project-specific creative, scheduling and location work | foreground_production | per reference flow |
| `film_location` | Capture footage and sound | required | Setup, crew/gear movements, shooting, reshoots and wrap | foreground_production | per reference flow |
| `finish_video` | Edit, finish and verify agreed files | required | Actual ingest, edit, corrections and agreed finishing | foreground_production | per reference flow |
| `deliver_video` | Deliver and verify acceptance | required | First successful handoff and acceptance plus support until both | foreground_production | per reference flow |

### Process: Translate brief into shooting plan (`plan_video`)

#### Inputs

##### Product flows

###### Alternating current (`planning_power`)

Measure planning IT and the attributable share of office operation during brief, scheduling and site reconnaissance planning.

- Selected flow: Alternating current
- Flow property / unit: Energy / MJ
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_energy`
- Sources: bafta-albert-accelerate-2025

### Process: Capture footage and sound (`film_location`)

#### Inputs

##### Product flows

###### Alternating current (`location_power`)

Read external mains electricity attributable to occupied shoot space, lighting, charging, capture and de-rig. Exclude internal generator output from this mains row.

- Selected flow: Alternating current
- Flow property / unit: Energy / MJ
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_energy`
- Sources: bafta-albert-accelerate-2025

###### Petroleum diesel (`generator_diesel`)

If used in a set generator, reconcile issued, returned and consumed fuel within the shoot boundary. Bought generator service already covering fuel supplies one matched inventory for the included operations.

- Selected flow: Petroleum diesel
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_fuel`
- Sources: bafta-albert-accelerate-2025

###### Petroleum diesel (`owned_van_diesel`)

Record actual diesel attributed to operator-controlled gear-van journeys. Reconcile mileage, vehicle assignment and fuel ledger against cp_trip. Keep this distinct from stationary generation.

- Selected flow: Petroleum diesel
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_fuel`
- Sources: bafta-albert-accelerate-2025

###### Petrol passenger-car transport service (`contracted_car`)

For bought passenger trips of this vehicle type, collect booked shoot/reconnaissance segments and actual occupants. Select a supplier inventory matching the declared vehicle and route.

- Selected flow: Petrol passenger-car transport service
- Flow property / unit: Passenger-distance / person·km
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_trip`
- Sources: bafta-albert-accelerate-2025

###### Diesel light-van freight service (`contracted_diesel_freight`)

For separately bought gear delivery of this vehicle type, compile actual loaded segment and payload including a justified treatment of return legs. Its included fuel and vehicle are counted once.

- Selected flow: Diesel light-van freight service
- Flow property / unit: Freight movement / tonne·km
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_trip`
- Sources: bafta-albert-accelerate-2025

###### Hotel guest-room lodging service (`hotel_room_night`)

If the shoot requires lodging, reconcile the actual room-night count, shared rooms and stays with travel and invoiced hotel-service boundary.

- Selected flow: Hotel guest-room lodging service
- Flow property / unit: Occupied room-night / room-night
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_trip`
- Sources: bafta-albert-accelerate-2025

###### Digital cinema camera body (`camera_share`)

For each deployed camera body, allocate the actual serial or rental asset inventory over its supported cumulative lifetime use for that asset or fleet, with matched load configuration.

- Selected flow: Digital cinema camera body
- Flow property / unit: Count / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_asset`
- Sources: ec-pef-allocation-2021

###### Interchangeable cinema camera lens (`lens_share`)

Allocate the lens lifetime separately when absent from the camera body dataset. Reconcile rented kits by stable equipment IDs.

- Selected flow: Interchangeable cinema camera lens
- Flow property / unit: Count / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_asset`
- Sources: ec-pef-allocation-2021

###### LED studio luminaire (`led_fixture_share`)

Allocate production of each installed or hired light used on the shoot with supported lifetime use. Electricity appears in the supply row for the relevant stage.

- Selected flow: LED studio luminaire
- Flow property / unit: Count / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_asset`
- Sources: ec-pef-allocation-2021

###### Portable production computer (`production_laptop_share`)

Allocate one physical device share for any planning, data wrangling or on-set playback done on this asset. Reconcile its cross-stage use once.

- Selected flow: Portable production computer
- Flow property / unit: Count / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_asset`
- Sources: ec-pef-allocation-2021

###### Flame-retardant plywood panel (`flame_retardant_plywood`)

If the actual backdrop uses this material, record grade, purchased mass, repair, returns, reuse and disposition. For reusable scenery share its manufacturing inventory across documented uses.

- Selected flow: Flame-retardant plywood panel
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_material`
- Sources: bafta-albert-accelerate-2025

#### Outputs

##### Waste flows

###### Flame-retardant plywood offcut waste (`plywood_offcut`)

If generated, measure offcuts and supply the actual treatment destination. Distinguish discarded cuttings from reusable returned panels.

- Selected flow: Flame-retardant plywood offcut waste
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_material`
- Sources: bafta-albert-accelerate-2025

##### Elementary flows

###### Fossil carbon dioxide to air (`generator_fossil_co2`)

If a fossil diesel generator was operated, account for its direct fossil CO₂ using a traceable fuel-carbon or validated emissions basis. Do not repeat a combustion inventory already included by a matched generator supplier. Screen other present species separately.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_fuel`
- Sources: bafta-albert-accelerate-2025

### Process: Edit, finish and verify agreed files (`finish_video`)

#### Inputs

##### Product flows

###### Alternating current (`finishing_power`)

Attribute actual ingest, proxy creation, edit, grading, sound, captioning, review and export electricity, plus attributable suite overhead. Group dedicated and shared loads by the same activity ledger.

- Selected flow: Alternating current
- Flow property / unit: Energy / MJ
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_energy`
- Sources: bafta-albert-accelerate-2025

###### Video editing workstation computer (`editing_workstation`)

Link actual workstation manufacture and maintenance profiles from scheduled editing and render use over supported asset life. Reconcile rented suites and post-house datasets.

- Selected flow: Video editing workstation computer
- Flow property / unit: Count / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_asset`
- Sources: ec-pef-allocation-2021

###### Licensed motion-picture clip (`stock_video_clip`)

Use for an externally issued identified stock clip when verified production burdens can be linked. Attribute the supported upstream portion using documented clips, reuse and allocation. Separate any licensed sound recording.

- Selected flow: Licensed motion-picture clip
- Flow property / unit: Count / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_supplier`
- Sources: ec-pef-allocation-2021

###### Commissioned audiovisual colour grading service (`outsourced_grading`)

When outsourced, link the actual grading provider boundary and attributable service workload. If its process inventory is linked, remove duplicate inferred local electricity, equipment and facilities for its hours.

- Selected flow: Commissioned audiovisual colour grading service
- Flow property / unit: Service time / h
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_supplier`
- Sources: woodlands-video-rfp

### Process: Deliver and verify acceptance (`deliver_video`)

#### Inputs

##### Product flows

###### Alternating current (`delivery_power`)

Measure attributable local validation and agreed file transfer or repeated transfer electricity through both actual acceptance and successful delivery. Include temporary local storage pending the later event.

- Selected flow: Alternating current
- Flow property / unit: Energy / MJ
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_energy`
- Sources: bafta-albert-accelerate-2025

###### Hosted digital video storage service (`hosted_storage`)

If bought, record provider workload and in-scope copies, regions, retention and end date through both acceptance and delivery. Link the provider storage inventory only where its scope and capacity attribution can be evidenced.

- Selected flow: Hosted digital video storage service
- Flow property / unit: Capacity-time / GB·h
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_delivery`
- Sources: woodlands-video-rfp

###### Managed digital video-file transfer service (`managed_transfer`)

Separately record external transfer workload and retries within delivery_cutoff. Reconcile whether the storage provider already includes actual network use before linking a second supplier.

- Selected flow: Managed digital video-file transfer service
- Flow property / unit: Data volume / GB
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_delivery`
- Sources: woodlands-video-rfp

#### Outputs

##### Product flows

###### Completed commissioned live-action promotional video production service (`accepted_video_production`)

Record one completed commissioned production service when the principal programme and all required versions and caption files have been successfully handed off for the first time and formally accepted by the client. Verify both timestamps using cp_accept and count at the later event.

- Selected flow: Completed commissioned live-action promotional video production service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_accept`
- Sources: ec-pef-allocation-2021

## 7. Allocation and Co-product Handling

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_before_shared` | Several client briefs use the same crew, shoot, footage or location | Assign direct scene, itinerary, venue and post work by unique brief or shot batch before sharing. Allocate residual shared production from records such as setup and camera time for co-shot activities, equipment loads for electricity, or documented planned and measured footage reuse. Include other independent output and cancelled activity in the reconciliation. Resulting shares must conserve quantities. | bafta-albert-accelerate-2025, ec-pef-allocation-2021 |
| `version_handling` | A principal programme generates derivatives or supplies another independently commissioned programme | Keep captions, language versions, crops and alternate edits under one acceptance bundle when contracted with that principal programme. Record separate project versions and their nonduplicated additional operations when commissioned independently. Split the original shot/load pool once where it serves several comparable accepted principals. | woodlands-video-rfp, ec-pef-allocation-2021 |
| `asset_lifetime` | Reused camera, lens, light, computer, vehicle, venue fit-out or scenery | Use the specific asset inventory and evidence of service lifetime. Match driver hours or demonstrated equivalent uses to actual occupation or use by this brief, while counting all other users in life totals. Link each asset's production, major maintenance and retirement as matched fractions and keep asset manufacturing separate from present utilities. | ec-pef-allocation-2021 |
| `supplier_boundary` | A subcontractor, client, venue or transport provider has overlapping records | Identify which actor provides each location, trip, device and work stage. Use either the demonstrated supplier inventory or decompose its verified underlying activity for overlapping stages. Retain incremental uncovered operations separately. Use meter coverage and segment IDs to avoid duplicate fuel, charging, occupancy and emissions. | bafta-albert-accelerate-2025, woodlands-video-rfp, ec-pef-allocation-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_accept` | deliver_video | completed service denominator | signed order, media manifest and acceptance evidence | service or package ID, agreed scope and principal programme, required variants and captions, first successful complete handoff and formal client acceptance timestamps, sites, stage and provider scope, revisions and cancelled status | Match dated proof of first successful handoff and formal client acceptance to the same complete required package. Link incomplete handoffs and revisions to the original service and identify independent services separately. | item | each service and revision | from brief approval through the later of first successful complete handoff and formal client acceptance | production parties and delivery provider | per reference flow | work order, agreed brief, asset or caption manifest, first successful complete handoff record and documented formal client acceptance |
| `cp_energy` | film_location | attributed electricity | readings and meter hierarchy | site, connection and stage, interval timestamps, meter multiplier, kWh, actual device mode, measured kW, operating hours, battery source and charge | Meter stage end uses where available. For unmetered devices record measured mode power and actual mode time. Reconcile grid, on-site generator and previously charged batteries with parent boundaries and source IDs. | kWh, kW, h | each shoot, edit and support interval | preparation through both completion events and all shared meter intervals | site circuits, offices, venue, edit suite, delivery devices | per reference flow | meter exports, load-state logs and facility utility evidence |
| `cp_fuel` | film_location | stationary and transport fuel | fuel ledger and carbon evidence | carrier, quantity purchased, issued, returned and consumed, actual generator or vehicle ID, trips, supplier boundary, heating/carbon property and evidence | Reconcile purchases, stock and run phases by vehicle or generator. Trace rented assets and fuel records separately, and use fuel-carbon records or direct measurements for each direct combustion inventory. | kg, L, km, h | each delivery, refuel and run interval | project-specific travel, setup, shoot and wrap | production-operated fleet and on-set power | per reference flow | receipts, issue and return logs, asset IDs and quality evidence |
| `cp_trip` | film_location | crew movement and logistics | call sheets, vehicle dispatch, supplier bills | route and segment, mode, trip actor, distances, occupants, payload, return occupancy, hotel room nights and client-supplied parts | Join call sheets and delivery notes with trip/booking data. Track location recce, equipment movements, returns and actual passengers. Separate bought service and operator vehicle per segment. | km, person·km, tonne·km, room-night | each trip and stay | crew and gear movements over commissioned cycle | client, producer and purchased travel/lodging | per reference flow | dispatch, passenger/occupancy or freight receipts and actor ledger |
| `cp_material` | film_location | temporary material and discard | purchasing and stock ledger | unique material, grade, stock opening, purchases, issued, installed, returned, reused, discarded, collected mass, waste route | Take actual mass from scale or verified material records. Reconcile stage inventory and actual treatment. Include dressing and consumables separately. | kg, item | each issue, return and treatment | preparation, shoot and wrap | production project and treatment operator | per reference flow | material list, return/stock ledger, waste receipts and weights |
| `cp_asset` | film_location | durable equipment and built resources | serial inventory, stage and lifetime logs | asset ID, configuration, manufacturing inventory, time or use per project, lifetime driver total, other users, remaining service, maintenance and retirement scope | Join each camera, light, lens, computer or other asset to matching components. Track actual cross-stage usage and cumulative or forecast lifetime use across all tenants. Unverified assumptions must be identified and sensitized. | item, h, actual uses, m²·h | each deployment or replacement | project assignments and supported complete operating lifetime | owned, rented and client-provided assets | per reference flow | asset registers, booking logs, supplier sheets, reuse and retirement evidence |
| `cp_supplier` | finish_video | bought production step and pre-existing media | supplier scope and component statement | supplier, work-package and dates, source clip/version, attributable services, technology and geography, resource inclusions, overlap, share | Reconcile work package to scene/session/time ledger. Obtain a compatible supplier inventory or verify its underlying actual activity. Match ownership rights as scope evidence and document item portions and inventory exclusions. | h, item or supplier activity unit | each supplier job or asset | full assigned supplier boundary for commissioned work | named supplier facilities, assets and transport | per reference flow | supplier activity documents, source licenses and scope ledger |
| `cp_delivery` | deliver_video | temporary storage and transfer | transfer, file and provider logs | raw/derived file inventory, approved version, retained TB/GB and replica policy, upload/download bytes and dates, retries, timestamp boundaries, included provider scope | Obtain retained capacity over time and actual network workload. Verify format, playback, captions when required and acceptance, reconcile workload overlap and keep ongoing archive outside the completed service. | GB, GB·h, h | each file operation and retention interval | production file handling through delivery_cutoff | local capture/storage/IT and external hosts/network | per reference flow | upload and acceptance records, supplier workload and coverage statement |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_commission` | all inventory rows | Set N to the number of distinct completed commissioned production services in the same inventory cohort for which the complete required package was successfully handed off for the first time and formally accepted by the client. Count at the later of these events. Divide each summed attributable exchange by N once, only when N is positive. One qualifying commissioned production service gives N = 1. Unsuccessful activities linked to completed services stay in their numerators. If independent cancelled work merits a shared overhead pool, disclose the pool and physically justified split. Cancelled services contribute no completed output. | cp_accept, exchange totals and allocation log | quantity per reference flow | ec-pef-allocation-2021 |
| `partition_electricity` | planning_power, location_power, finishing_power, delivery_power | Attribute measured intervals by stage, using actual kW × operating hours where directly measured stage energy is unavailable. Subtract direct disjoint child loads from their parent before partitioning residual by appropriately weighted load-hours or conditioned area-time for comparable HVAC demand. Keep coincident loads distinct and meter residual unresolved until reconciled. Multiply attributable kWh by 3.6 and use normalize_commission. | cp_energy, cp_fuel, cp_accept, meter map | MJ per reference flow by stage | bafta-albert-accelerate-2025, ec-pef-allocation-2021, nist-si-energy |
| `reconcile_trip` | owned_van_diesel, contracted_car, contracted_diesel_freight, hotel_room_night | Derive actual passenger-distance from sum of segment distance × attributable occupants, and freight movement from sum of segment distance × actual dispatched payload tonnes. Attribute shared or return legs using the supplier's proven boundary or a justified physical driver. Bought route inventories include only their declared carriers and vehicle burden. Deduplicate using trip IDs before normalize_commission. | cp_trip, cp_fuel, cp_supplier | route-specific transport activities per reference flow | bafta-albert-accelerate-2025, ec-pef-allocation-2021 |
| `asset_fraction` | camera_share, lens_share, led_fixture_share, production_laptop_share, editing_workstation | For each distinct serial or independently documented homogeneous fleet, divide evidenced attributable usage by supported total productive lifetime use in the same driver units. Multiply that fraction by represented physical quantity or component inventory. Record assigned, remaining and unresolved shares that sum to one, each between zero and one. Reconcile actual replacement and retirement with the asset inventory and assess sensitivity for forecast use before normalize_commission. | cp_asset, cp_supplier and attributable booking hours | asset-equivalent quantity per reference flow | ec-pef-allocation-2021 |
| `delivery_activity` | hosted_storage, managed_transfer | Integrate allocated storage capacity across actual retention intervals. Sum byte volumes for actual transfers and retries using the declared unit convention. Apply a provider inventory with matching scope to actual workload and partition overlapping storage/transport or energy before normalize_commission. | cp_delivery, cp_accept, provider records | GB·h or GB by distinct service per reference flow | woodlands-video-rfp, ec-pef-allocation-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_brief` | reference product and all exchanges | Link source activities to each qualifying completed production service, principal programme and actual date range. Classify variants and contracted scope consistently. Check company, location, energy region, complete first handoff and client acceptance. | dated brief and acceptance, cut list, supplier responsibility map |
| `dq_stage_balance` | energy, trips, materials and suppliers | Keep raw units, measured quantities and uncertainty. Reconcile meter hierarchy, fuel and material balances, reused returns, travel overlaps and active versus booked usage. Flag absent coverage separately from zero usage. | logs, fuel receipts, travel dispatch, evidence of treatment and supplier boundary |
| `dq_asset` | equipment, sets and other multi-use assets | Record configuration and compatible life-cycle inventory, justify the full life denominator and cross-project shares. Report at least one supported sensitivity case for material approximated lifetime assumptions. | asset specification, maintenance, treatment and actual booking records |
| `dq_delivery` | post-production and delivery | Verify the agreed handoff file list and actual successful delivery along with acceptance. Require workload, energy or inventory evidence for hosted components, and document analogous supplier or meter uncertainty. | reference file list, captions checks, transfer and acceptance logs |

## 9. Validation Rules

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| `scope_guard` | Proposed service | Require a prior commission to produce prerecorded live-action promotion with new picture capture and documented finishing. Route stand-alone editing, dry hire or independently marketed programme assets to their appropriate separate scope. | unsd-cpc3-programme-production, woodlands-video-rfp |
| `completion_guard` | Accepted output | For each complete required package, require dated proof of both first successful handoff and formal client acceptance. Count once at the later event under delivery_cutoff. Reject zero or duplicate counts and denominators based on runtime or file count. Reconcile rescinded orders, recuts, reshoots and late delivery support. | ec-pef-allocation-2021 |
| `duplication_guard` | Shared-stage, travel, supplier and energy accounting | Reject overlapping primary/secondary meters, fuel plus internal generation counted twice, one vehicle trip both bought and operator-supplied, duplicated asset portions, and unbalanced waste or lifetime attribution. | bafta-albert-accelerate-2025, ec-pef-allocation-2021 |
| `inventory_guard` | Claim of complete dataset | Treat unverified exclusions, missing supplier boundaries or major loads, unexplained meter/stock residual, unsupported lifetime and absent actual constituent or species data as incomplete when relevant. | ec-pef-allocation-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Unit-process inventory for one completed commissioned live-action promotional video service |
| downstream_use | Link an attributable production inventory once into a commissioning campaign or other downstream model |
| allowed_use | Compare sufficiently similar commissioned principal programmes and bundles with documented technical, temporal and producer scope |
| excluded_use | Model broadcasting, viewer distribution, independently commercialized programme originals, stand-alone edits or dry rental services |
| required_metadata | All reference qualifiers, production and supplier activities, contract-bound roles, study window, first delivery and acceptance, material/asset boundaries and energy inputs |
| required_quality_disclosure | Data gaps, direct/shared assignments, route and site scope, unsupported quantities, sensitivity for asset lifetime, source reuse and post-production provider boundaries |
| update_trigger | Changes in actual camera/lighting or editing technology, shooter footprint, planned bundle, venue and transport route, original licensed inputs or delivery provider |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-programme-production | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 522–523, 96121, 96123 and 9613. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Promotional production, contract service vs own-account original and standalone post-production boundary |
| missouri-promotional-production | literature | Missouri State University Office of Video Marketing, Video Production, Our services and Production rates. https://www.missouristate.edu/MarCom/VideoMarketing/default.htm | Actual non-live promotional production offer and observed stages, with no inventory or quantity data |
| woodlands-video-rfp | official_guidance | The Woodlands Township RFP C-2026-0451, pp. 2–4, Primary Scope of Work, Content Development and Secure File Transfer. https://www.thewoodlandstownship-tx.gov/files/sharedassets/main/v/1/finance/documents/bids/2026/request-for-proposals-rfp-video-production-services-c-2026-0451.pdf | Procurement examples of turnkey or separately ordered work, deliverable formats and variants, and the request for vendors to describe secure file exchange, storage and retention practices. |
| bafta-albert-accelerate-2025 | literature | BAFTA Albert, ACCELERATE 2025, printed pp. 2–3, 12–13, 22–23, 28–29, 32–33 and 42–43. https://baftaalbert.org/wp-content/uploads/2026/04/ACCELERATE-2025-BAFTA-albert-report.pdf | Data categories and distinctions for filming space, power, logistics and other stages. The sector sample is primarily self-reported and unaudited. Do not transfer aggregate quantities to this scope. |
| ec-pef-allocation-2021 | official_guidance | Commission Recommendation (EU) 2021/2279 Annex I §§3.2.1, 4.4.4, 4.5, PDF pp. 32, 59 and 87, corrected text. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | General functional unit description, site-based relevance of capital and physical allocation hierarchy. The completion cutoff and equations are defined by this PCR. |
| nist-si-energy | standard | NIST Guide to the SI, SP 811, B.9, Energy (includes Work). https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9 | Exact kWh-to-MJ conversion |
