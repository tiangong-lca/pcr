---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.sound-recording-services-except-live-recording-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Engineer-operated studio sound recording and digital handoff

## 1. Scope and Applicability

This PCR covers a provider-operated, non-live music tracking booking in a dedicated studio. The provider supplies the primary engineer, uses studio capture equipment to record one or more takes to a digital audio workstation, and hands off the agreed take files to the commissioning client. Included finishing is limited to file assembly, agreed take-level trims or edits, verification and handoff needed to complete tracking. Six Fingers Studios offers engineer-operated capture separately from mixing, mastering and client-operated room hire. The Recording Academy distinguishes tracking handoff from approved mixes and mastered mixes. (`six-fingers-recording-service`, `academy-delivery-2025`)

Exclude dry hire in which the client supplies the primary operator, recording at a live public event, and studio recording of a live radio broadcast. Exclude stand-alone editing, mixing or mastering, analogue-tape capture, audio-video production, programme production, paid replication and distribution. A booking that supplies an independently marketed original recording or licenses that original as the contracted output requires the original-asset scope. A tracking service used to make that asset contributes its inventory once to the asset system. Simultaneous capture of musicians in an audience-free studio remains eligible when it serves the non-live tracking booking. (`unsd-cpc3-studio-recording`)

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.sound-recording-services-except-live-recording-services |
| classification_refs | CPC 3.0 96111, recording service, narrower scope |
| covered_products | Engineer-operated studio music tracking services with accepted digital take handoff |
| excluded_products | Client-operated studio hire, live-event recording, live radio recording, stand-alone post-production, original assets as contracted outputs, replication, analogue and audiovisual routes |
| representative_product | One engineer-operated in-studio music tracking booking closed by first accepted digital take handoff |
| production_route | Prepare session → capture and check takes → verify and deliver agreed digital take files |
| market_state | Completed recording service, billed or otherwise contracted with the studio as operator |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide an engineer-operated non-live studio music tracking service through digital handoff |
| How much | One completed and accepted tracking booking with its agreed set of takes |
| How well | Provider operates capture equipment and delivers the contractually specified readable files, channels and take set under recorded acceptance criteria |
| How long or cycle | From booking-specific preparation through first successful handoff and client acceptance, including linked retakes and corrective delivery |
| reference_flow_link | `accepted_tracking_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed studio music tracking service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | booking and client acceptance IDs; studio and region; provider's operator responsibility; intended music and setup class; tracking room and control room; occupied hours and tracking hours; accepted take scope and recorded programme duration; channel count; native sample rate and bit depth; exported file format and version; preparation and retake scope; delivery mode and custody cutoff; same-booking subcontract scope; electricity supply |

Count unique accepted service bookings. A booking spanning several visits remains one item if closed against a single declared take-set specification. Record number of recordings, takes, elapsed hours, channel count, audio minutes and file bytes as descriptors or measured physical drivers where appropriate. Acceptance requires a dated sign-off or a contractually specified, traceable acceptance record plus confirmation of successful delivery.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `booking_count` | reference product | Number of items | item | Count distinct qualifying accepted booking IDs using cp_booking. Attach unsuccessful takes, revisions within the booking and repeated transfers to that booking's numerator. Count neither cancelled bookings nor file copies as completed outputs. |
| `electricity_energy` | studio electricity meters | Energy | MJ | Retain the original interval readings and meter multiplier. Convert kWh to MJ by multiplying by 3.6 after attribution. Keep energy and peak power distinct. |
| `timed_load` | shared-room, device and network attribution | Time | h | Derive elapsed time from timestamps on one reconciled clock. Separate blocked room time, active capture, device load states and actual storage time. An invoice or booked duration alone cannot establish a measured load. |
| `physical_identity` | auxiliary exchanges | Exchange-specific property | Declared physical unit | Use the site's actual carrier, device, refrigerant species, material, waste or purchase-service unit. Record measured conversion parameters. Never convert file volume, billable hours or revenue directly to energy. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Commissioned non-live tracking booking with declared performers, client-provided inputs and commissioned studio resources at the start of job-specific preparation |
| starting_condition_role | foreground_start |
| product_classification_scope | Digital studio tracking service delivered by the primary studio operator, ending with the first agreed accepted take-file handoff |
| recursive_input_rule | Use an independently documented subcontract inventory once for purchased same-scope work. Trace its service ID, boundary and overlap with site data before linking. Recurring rental asset use remains part of the booking resource account. |
| upstream_dataset_requirement | Match physical supply, geography, technology, period and units for energy, equipment, fit-out, transport, utilities, supplies, bought services and waste treatment. Match both actual route and provider coverage for digital delivery. |
| disclosure | Declare sites, covered booking cohort and time window, stages, suppliers, digital custody duration, electricity and room boundary, equipment lifetime assumptions, missing data and downstream exclusions. |

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_tracking_cycle` | All eligible bookings | Include order-specific setup and sound checks, capture and monitoring, required playback and retakes, take-level edits and exports, live/control-room turnover, and first successful file handoff through acceptance. Include actual provider support, temporary backup and storage through both successful first delivery and acceptance, including any waiting period and remedial activity between them. Record both dates and close at the later event. | six-fingers-recording-service, academy-delivery-2025 |
| `boundary_studio_support` | Studio resources serve the booking | Include attributable plug loads, lighting, ventilation and space conditioning, occupied and attributable standby periods, maintenance, fit-out and installed equipment shares. Screen actual water, fuels, supplies, cleaning, cooling-water service, refrigerant releases and waste. Allocate shared building systems only once. Where HVAC runs outside the recording clock, reconcile the entire meter period. | doe-metering-2010, ec-pef-allocation-2021 |
| `boundary_provider` | Actual bought or contracted operation | Connect operator-contracted travel and freight for people or recording resources, leased equipment and purchased handoff services that serve the booking. Separate client-arranged performer travel and instruments from the provider service, disclose them outside this boundary and avoid using their exclusion to omit travel or assets supplied under the studio contract. Reconcile supplier data by site and activity. | ec-pef-allocation-2021 |
| `boundary_cutoff` | After service closure or beyond tracking contract | Separate independently sold original assets, distribution, repeated downloads on demand, listening, post-acceptance archive retention and downstream mix or master work. Disclose any distinct service packaged with tracking and subdivide between services before comparison. | unsd-cpc3-studio-recording, six-fingers-recording-service, academy-delivery-2025 |

## 6. Process Inventory Structure

The cards describe distinct exchanges on common configurations. Screen actual utility carriers, refrigerant species, assets and fit-out materials, replacement parts, consumables, contracted transport, specific wastes and direct emissions. Add a separate row per confirmed exchange and record the evidence for any exclusion. Keep direct leakage separate from upstream electricity. The energy cards partition electricity by use and time, so metered parent loads must not be repeated on each card. Modelling an asset share here links a fraction of its life-cycle inventory and does not imply buying a new device each booking.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `studio_prepare` | Prepare and reset studio | required | Booking-specific setup, checks and room turnover | foreground_production | per reference flow |
| `track_music` | Capture and monitor the takes | required | Engineer operates capture equipment in the studio | foreground_production | per reference flow |
| `handoff_takes` | Verify and hand off digital takes | required | Contracted file set first delivered and accepted | foreground_production | per reference flow |
| `support_studio` | Operate and maintain shared studio infrastructure | required | Assign actual available-room support and reconcile boundary with stage meters | foreground_production | per reference flow |

### Process: Prepare and reset studio (`studio_prepare`)

#### Inputs

##### Product flows

###### Setup electricity (`prepare_electricity`)

Read power for booking-specific workstation setup, line tests and reset during these intervals. Use the stage share from electricity_pool with cp_meter.

- Selected flow: Alternating current
- Flow property / unit: Energy / MJ
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_meter`
- Sources: doe-metering-2010

### Process: Capture and monitor the takes (`track_music`)

#### Inputs

##### Product flows

###### Capture electricity (`capture_electricity`)

Meter attributable microphone power supply, console, digital interface, monitoring and workstation load through checks, takes and retries. Apply electricity_pool using cp_meter.

- Selected flow: Alternating current
- Flow property / unit: Energy / MJ
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_meter`
- Sources: doe-metering-2010

###### Condenser microphone share (`condenser_microphone`)

If used, link the lifetime share for each model and serial from cp_asset and asset_share. Use the matching device inventory.

- Selected flow: Condenser microphone
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`
- Sources: ec-pef-allocation-2021

###### Digital mixing console share (`digital_console`)

If used, allocate each console over its supported lifetime including other services. List a separate actual flow if a different console type is used. Use cp_asset and asset_share.

- Selected flow: Digital mixing console
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`
- Sources: ec-pef-allocation-2021

###### Workstation hardware share (`recording_workstation`)

Allocate the one hardware share across preparation, capture and export intervals in cp_asset and asset_share. Keep the occupied-workstation record through handoff.

- Selected flow: Digital audio workstation computer
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`
- Sources: ec-pef-allocation-2021

### Process: Verify and hand off digital takes (`handoff_takes`)

#### Inputs

##### Product flows

###### Verification and handoff electricity (`handoff_electricity`)

Meter the attributable local workstation, onsite short-term storage and network device load during file preparation, verification and actual transfers. Use electricity_pool and cp_meter.

- Selected flow: Alternating current
- Flow property / unit: Energy / MJ
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_meter`
- Sources: doe-metering-2010

###### Temporary hosted storage (`hosted_audio_storage`)

Conditional on external storage used before closure. Integrate allocated capacity over retention from cp_handoff. Link the supplier workload inventory under supplier_partition.

- Selected flow: Hosted digital audio-file storage service
- Flow property / unit: Data capacity × time / GB·h
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_handoff`
- Sources: academy-delivery-2025

###### Managed file transfer (`file_transfer`)

Conditional on a separate contracted or modelled network transfer. Record actual traffic and retries through closure in cp_handoff. When storage supply already includes this traffic, reconcile the link under supplier_partition.

- Selected flow: Managed digital file transfer service
- Flow property / unit: Data volume / GB
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_handoff`
- Sources: academy-delivery-2025

#### Outputs

##### Product flows

###### Accepted tracking booking (`accepted_tracking_service`)

Record the accepted service and corrective deliveries under cp_booking. Count each closed booking once under booking_normalization.

- Selected flow: Completed studio music tracking service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_booking`
- Sources: six-fingers-recording-service, academy-delivery-2025

### Process: Operate and maintain shared studio infrastructure (`support_studio`)

#### Inputs

##### Product flows

###### Building support electricity (`support_electricity`)

Include attributable room ventilation, lighting, heat pump and standby loads recorded in cp_meter. Deduct load already assigned to the stage cards before allocating a parent meter.

- Selected flow: Alternating current
- Flow property / unit: Energy / MJ
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_meter`
- Sources: doe-metering-2010

###### Site piped natural gas (`natural_gas`)

Conditional on combustion serving the studio. Use cp_site and measured or invoiced volume with documented local heating value and volume basis. Record actual combustion emissions as separate species and keep gas supply upstream.

- Selected flow: Piped natural gas
- Flow property / unit: Energy / MJ
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_site`
- Sources: doe-metering-2010

###### Potable tap water (`tap_water`)

Conditional on actual studio water use. Record metered or physically allocated supply in cp_site. Use a distinct discharge flow if applicable.

- Selected flow: Potable tap water
- Flow property / unit: Volume / m³
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_site`
- Sources: doe-metering-2010

###### Fiberglass acoustic panel share (`fiberglass_absorber`)

Conditional on installed fiberglass absorbers. Record installed mass and occupied floor areas in cp_asset. Apply asset_share against the supported service life. Identify other actual fit-out materials separately.

- Selected flow: Fiberglass acoustic absorber panel
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`
- Sources: ec-pef-allocation-2021

#### Outputs

##### Waste flows

###### Sanitary wastewater to sewer (`sanitary_wastewater`)

Conditional on a sewer discharge. Collect actual volume or a reconciled water balance through cp_site with actual treatment destination. Route treated or returned quantities separately.

- Selected flow: Sanitary wastewater
- Flow property / unit: Volume / m³
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_site`
- Sources: doe-metering-2010

###### Retired workstation sent for treatment (`retired_workstation`)

Conditional on actual disposal. Use cp_asset retirement and cp_site treatment records. If asset inventory already contains realised retirement treatment, account for it once only under asset_share.

- Selected flow: Discarded digital audio workstation computer
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_site`
- Sources: ec-pef-allocation-2021

## 7. Allocation and Co-product Handling

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct` | A resource can be linked to one booking or stage | Subdivide by booking, activity, separate submeter or timed device log before splitting a shared pool. Keep failed takes and remedial transfer on the originating booking. Show where cancelled or abandoned work went. Any common unsuccessful-job overhead must remain in a separately disclosed pool assigned to the beneficiary service class on a supported driver. | ec-pef-allocation-2021 |
| `allocate_utility` | A meter serves several stages, rooms or services | Align parent and submeters by interval. Allocate the residual to actual beneficiaries using measured loads, or measured operating-state power × time. For shared ventilation and cooling use attributable delivered thermal demand or zone airflow-runtime on comparable settings, or conditioned area × conditioned time only after checking comparable intensity. Record idle and unassigned intervals and reconcile every share. Do not use an unweighted booking or room count for unequal loads. | doe-metering-2010, ec-pef-allocation-2021 |
| `allocate_capital` | The same asset supports multiple bookings or other uses | Assign matching life-cycle asset inventories using asset-specific supported lifetime productive usage. Use operating or occupied device-hours for electronics and comparable conditioned area-hours for shared built space or retrofit area-hours for fit-out. Include all users, stages and non-tracking uses. Retain actual maintenance, replacements and retirement treatment either inside the asset inventory or separately. | ec-pef-allocation-2021 |
| `allocate_outputs` | One booking has multiple takes or shares resources with a separate market output | Takes, backups and revisions under the same accepted order are components of its one service. Subdivide separate products or services with dedicated activities first, then allocate the residual by a documented physical relationship. Where no defensible driver exists, report the unresolved split and keep any comparison pending. An asset model may link the tracking inventory or reconstruct the same activities, with one entry for each activity. | unsd-cpc3-studio-recording, academy-delivery-2025, ec-pef-allocation-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_booking` | handoff_takes | service denominator | contract and completion records | booking and client IDs, room, operator, visits, occupied and tracking hours, spec, take and version list, delivery and acceptance timestamps, cancellation status | Deduplicate booking IDs and join study-cohort visits, amendments, file manifest and acceptance/delivery proof. Follow every included booking from setup to closure, including periods outside the acceptance cohort dates. | item | each booking and change | defined acceptance cohort and full included booking cycles | same studio and provider split as inventory | per reference flow | order, tracking log, acceptance and delivery record, treatment of non-completions |
| `cp_meter` | support_studio | electricity and room services | interval meter and operational records | timestamp and time zone, circuit and parent, calibration, multiplier, stage and room intervals, audited state power, thermal/airflow or area data, region and voltage | Submeter production circuits first including auxiliary HVAC and lighting. Where an end-use meter is absent measure actual representative state power and log state runtimes. Reconcile the parent through closed billing periods and classify off-booking load. | kWh, kW, h | interval matched to activity; check against each billing period | full booking cycles and complete shared-meter windows | capture room, control room, local IT and supplying building systems | per reference flow | meter map, reading export, calibration, state logs, bills and residual ledger |
| `cp_site` | support_studio | actual additional exchanges | meter, receipts, waste and service documents | actual material or species, amount and unit, asset or work order ID, interval, supplier and site, travel mode and distance, waste destination, intensity basis | Identify all physical exchanges through room and equipment walkdown and facility, purchasing and movement records. Verify direct-releases and wastewater/treatment evidence. Use actual relevant transport activity for provider obligations. | exchange-specific unit | each transaction, leak or waste movement; utility each interval | complete booking cycle and shared allocation period | studio, support system and contracted activity | per reference flow | statements, inventory, movement records, weigh slips or utility balance |
| `cp_asset` | track_music | equipment and infrastructure lifetime use | asset register and service logs | asset ID and configuration, asset dataset scope, install and retirement dates, service-life evidence, stage-by-stage time or area-hours, other users, repair/retirement treatment | Match each item or installed quantity to its life-cycle inventory. Derive total productive use over supported lifetime including all beneficiaries. Use service history and bounded forecasts for active assets and reconcile against retirement when known. | item, kg, h, m²·h | each usage change, replacement or retirement and each study update | full asset life estimate and actual booking use | studio, workstation, shared room and contracted assets used | per reference flow | register, maintenance and disposal records, installed quantity evidence, lifetime reconciliation |
| `cp_handoff` | handoff_takes | file integrity, outsourced storage and traffic | transfer logs and supplier records | scope and version, format, rates, channels, checksum or equivalent integrity evidence, actual bytes transferred, storage start and end, retries, acceptance and supplier included stages | Verify manifest and playback or equivalent recorded integrity test. Measure external storage capacity-time and actual transfer volume only for used modes, include corrective transfers and verify supplier allocation and double-counting boundaries. | GB, GB·h, h | each accepted transfer and retry, storage interval | first copy creation through service closure | local devices and actual external providers | per reference flow | supplier workload/inventory, timestamped transfer log, signed acceptance or verified acceptance evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `booking_normalization` | all inventory rows | For the declared comparable booking cohort, let N be the number of unique accepted orders verified by cp_booking. Sum the directly attributed and allocated quantity of each exchange across the full service cycles and divide by N to obtain the amount per reference flow. N must be positive. For a one-booking model, N = 1. Include recorded burdens of linked failed takes and revisions before division. Track excluded jobs and any allocation of common unsuccessful-job burdens separately. | cp_booking, attributable exchange totals | amount per reference flow | ec-pef-allocation-2021 |
| `electricity_pool` | prepare_electricity, capture_electricity, handoff_electricity, support_electricity | Compute each interval's unmetered remainder as parent consumption less disjoint directly assigned measured loads. For the remainder use ratio of the target's validated physical driver to the sum across all beneficiaries and residual categories. Calculate state energy as measured kW × state hours when needed. Sum attributed kWh by distinct stage and booking. Multiply by 3.6 MJ/kWh, then apply booking_normalization. Record the balance with metered, allocated and unresolved portions, resolving negative residuals before reporting a complete result. | cp_meter, cp_booking, reconciled driver weights | MJ per reference flow by stage | doe-metering-2010, ec-pef-allocation-2021, nist-si-energy |
| `asset_share` | condenser_microphone, digital_console, recording_workstation, fiberglass_absorber, retired_workstation | For each asset, multiply its represented physical quantity by the supported use assigned to included bookings divided by total demonstrated or justified productive use across its life. Use the same driver units at both levels and account for all services. Keep already assigned, remaining and unresolved lifetime fractions in a ledger whose sum equals one, with each share between zero and one. Report lifetime sensitivity for active assets and apply booking_normalization to the included portion. Reconcile actual retirements with the matching asset inventory. | cp_asset, cp_site, cp_booking, asset inventory | asset-equivalent or retirement quantity per reference flow | ec-pef-allocation-2021 |
| `supplier_partition` | hosted_audio_storage, file_transfer | Integrate measured allocated GB over elapsed retention hours. Sum separately metered transfer bytes under a declared decimal or binary unit convention. Link their workloads to matching provider inventories. Provider coverage must identify operating electricity, upstream capital and network or storage inclusions to reconcile overlap with the studio. Report missing intensity, activity or boundary as a gap. | cp_handoff, provider boundary and workload records | distinct GB·h and GB per reference flow and linked supplier inventory | academy-delivery-2025, ec-pef-allocation-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_booking` | all bookings | Link source intervals, file versions and acceptance to order IDs. Reconcile the cohort with the acceptance-period register and disclosed cancelled, abandoned or out-of-scope assignments. Stratify by meaningfully different studio routes and setup classes. | order ledger, engineer notes, delivery and acceptance records |
| `dq_energy` | studios and providers | Match meter interval, circuit, meter multiplier, operating state, region, voltage and supplier boundary. Check calibration, missing intervals and anomalous signs; reconcile against bills and keep material uncertainty visible. | meter map, state measurement and bills, documented gap or credible uncertainty range |
| `dq_lifetime` | equipment and fit-out | Establish configuration, effective lifetime and use driver. Match actual supplier coverage and reconcile assigned, remaining and unresolved shares. Give a sensitivity case for any estimated lifetime. | time logs, installed asset register, maintenance policy, supplier inventory, end-of-life proof |
| `dq_handoff` | hosted storage, transfers and local file handling | Retain accepted file scope, retries and custody cutoff. Validate actual provider boundary or record a gap. Quantify traffic and retention separately. Do not assume energy from traffic alone. | file manifest, upload and acceptance log, provider records |

## 9. Validation Rules

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | Eligibility | Reject client-operated rental, public event capture, live studio broadcast and independently marketed originals as this service. A live take in a nonpublic studio session requires the contracted non-live delivery scope. | unsd-cpc3-studio-recording |
| `validate_output` | Accepted service count | Reject missing qualifying booking IDs, a zero denominator, duplicate counts and a reference amount substituted by hours, audio minutes or file copies. Require scoped delivery and acceptance proof, process conditions and qualifiers. | six-fingers-recording-service, academy-delivery-2025 |
| `validate_balance` | Measured or allocated exchanges | Reject negative unexplained residuals, double-counted meter or provider amounts, non-conserved lifetime shares, mismatched numerator windows and unsubstantiated conversion factors. Use one physical flow identity per row. | doe-metering-2010, ec-pef-allocation-2021 |
| `validate_missing` | Complete-dataset assertion | Mark incomplete when a relevant meter window, physical driver, lifetime, supplier boundary, release or treatment quantity is unresolved. A documented absence can support exclusion; absence of records cannot support a zero. | ec-pef-allocation-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Unit-process inventory for one completed engineer-operated studio music tracking service |
| downstream_use | Link one allocated tracking inventory to a commissioning or subsequent sound-recording production model |
| allowed_use | Compare equivalent tracking scopes with documented technical quality, session size, supporting stages and accepted handoff |
| excluded_use | Model the original recording as an asset, dry hire, live recording, standalone post-production or subsequent listening and distribution |
| required_metadata | Reference qualifiers, boundary and process map, accepted cohort and metering windows, separate supplier/lifetime choices, allocation and cut-off evidence |
| required_quality_disclosure | Disclosed treatment of failed jobs, idle allocation and estimates, matched exchange sources and material missing data |
| update_trigger | Changed studio electrical/conditioning configuration, major equipment or fit-out change, routing or storage-provider change, revised booking specification or new representative measurements |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-studio-recording | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 521–522. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 96111 studio-service definition, exclusions, live broadcast and original recording distinctions |
| six-fingers-recording-service | literature | Six Fingers Studios, Sidney & Berne Davis Art Center, Recording, Use of Studio Space and Recording Packages. https://www.sbdac.com/services-six-fingers-studios/ | Observed commercial inclusion of studio-provided recording engineer and audio capture equipment, with post-production and dry hire offered separately |
| academy-delivery-2025 | handbook | The Recording Academy Producers & Engineers Wing, Delivery Recommendations for Recorded Music Projects (2025), printed pp. 4–8, PDF pp. 6–10. https://media.grammy.net/uploads/2026/05/PE_Guidebook_241016.pdf | Tracking handoff, agreed scope, file custody and digital transfer routes; format recommendations do not impose the booking specification |
| doe-metering-2010 | official_guidance | U.S. DOE FEMP, Operations & Maintenance Best Practices Guide, Release 3.0 (2010), chapter 8, §§8.3–8.4 and 8.8. https://www1.eere.energy.gov/femp/pdfs/OM_8.pdf | Meter system boundaries, electricity end-use meters, metered activity and planning principles |
| ec-pef-allocation-2021 | official_guidance | Commission Recommendation (EU) 2021/2279, Annex I, §§3.2.1, 4.4.4 and 4.5 (corrected text). https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Reference description, relevance of capital goods and hierarchy of subdivision and physical causality; booking and lifetime equations are this PCR's implementation |
| nist-si-energy | standard | NIST Guide to the SI, Special Publication 811, B.9, Energy (includes Work). https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9 | Exact kWh to MJ conversion |
