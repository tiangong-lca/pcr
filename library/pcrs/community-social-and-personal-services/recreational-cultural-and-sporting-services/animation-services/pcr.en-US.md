---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.animation-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Commissioned physical stop-motion animation of one shot

## 1. Scope and Applicability

Apply this PCR to the service of animating one agreed shot for a client by making incremental physical changes to a puppet or object in a practical set and digitally photographing it at successive stops. The service supplies one accepted image sequence or video representation of that shot. It starts with shot-specific preparation to the approved brief and includes required set or puppet work, rehearsals, motion blocking, camera and lighting tests, discrete frame capture, frame-sequence assembly, checks, contracted corrections and delivery. The motion comes from the photographed physical changes. Digital visualization of a model may support fabrication, and a digital picture file may represent the resulting shot.

Use the narrower physical stop-motion branch of CPC 3.0 96135. Exclude live puppetry recorded continuously, time-lapse where movement is not directed between exposures, digitally generated character motion, standalone compositing or effects applied to a supplied plate, a complete commissioned film production package as the reference product, an own-account audiovisual original and downstream distribution. A physical shot made within a broader campaign can be modelled only when its work and scope can be traced separately to a client-agreed shot and acceptance. A paid brand job alone does not establish a separate accepted shot.

Nicolas Ménard's account of *Corona's History* identifies the external commission, model fabrication and shoot. Bray Leino and Aardman describe the physical miniatures and silicone puppets of a real Thatchers campaign, with separately identifiable post-capture CG work and examples of later campaign parts being replaced on set. These examples establish a real production route. Public accounts do not identify per-shot contracts, definitive handoff records or inventory quantities for this PCR. Dragonframe documents live preview, lighting, physical motion control and reshooting without establishing the settings or energy of those productions (unsd-cpc3-stop-motion; menard-corona; brayleino-thatchers; aardman-puppet-craft; aardman-prop-replacements; dragonframe-capture).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.animation-services |
| classification_refs | CPC 3.0 96135, narrower |
| covered_products | One commissioned practical puppet or object stop-motion shot captured by discrete digital exposures and delivered and accepted |
| excluded_products | Live-action puppeteering, undirected time-lapse, purely digital animation, separately commissioned post effects, full audiovisual production packages, own-account originals and distribution |
| representative_product | Accepted physical stop-motion animation shot from a practical miniature scene or tabletop set |
| production_route | Shot brief, practical models and stage, camera and lighting setup, successive physical poses, digital still capture, sequence assembly and technical/client checks |
| market_state | Contracted physical animation shot completed and accepted |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One commissioned stop-motion animation shot, from physical pose changes and discrete digital exposures, delivered in the agreed image sequence or video representation |
| How much | One accepted shot service scoped by a unique contract and shot ID. Record agreed shot seconds, delivered frames and actual exposures separately. |
| How well | Conform to approved action and timing, framing, picture format and technical tolerances. Check final exposure and focus consistency, timing, continuity, missing or unintended repeat frames, and actual receipt of the accepted version. |
| How long or cycle | From first shot-specific preparation or physical supply transport, whichever starts first. Capture, media and review support extend through verified first successful delivery and authorized acceptance. Account separately for required physical strike and materials disposition. |
| reference_flow_link | `accepted_stop_motion_shot` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted commissioned physical stop-motion animation shot service |
| Reference flow property | Number of items (01846770-4cfe-4a25-8ad9-919d8d378345) |
| Reference unit group | Units of items (5beb6eed-33a9-47b8-9ede-1dfe8f679159) |
| Reference unit | item |
| Required qualifiers | commission and unique shot identity; physical animation object and set route; action timing and approved framing; delivered frame count and cadence and screen seconds; pose holds and exposure passes and actual capture attempts; agreed raster and colour or image format and delivery representation; shot version and verified first receipt and sign-off; sites and production window and physical closure |

Document the frame manifest and any agreed pose holds or cut-back replacements. A pose can span multiple output frames. One frame may also require multiple exposures. Neither exposures nor live-view frames, rehearsals, abandoned takes, reshot sections and media copies constitute separate outputs. Compare like shots with matched duration, set scale, frame cadence, production passes, stage occupation and delivery quality.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_count | Accepted stop-motion shot service | Number of items | item | Count one service per unique commissioned and accepted shot. Verify the actual complete delivered sequence against the accepted version. |
| m_timing | Capture log, frame manifest and delivered time | Number and time | frame; s; h | Retain separate actual camera exposures, accepted unique source images, delivered frames and resource-clock hours. For constant playback cadence, delivered seconds equal delivered frames divided by the exact agreed frames per second. For other timing, use timestamps. No frame count determines facility hours by itself. |
| m_material | Puppet, set, consumables and waste | Mass | kg | Weigh issued inputs, material returns and route-specific waste or use verified stock mass and count. Resolve assembled materials per identifiable stock, species and use where measurable. Use actual material identity, never a standard mass per shot or puppet. |
| m_power | Measured electricity | Energy | kWh | Integrate measured energy or multiply matching measured power by time for each nonoverlapping state. If needed use 1 kWh = 3.6 MJ (nist-si-energy). An exposure time or fixture specification is insufficient to calculate set energy. |
| m_asset | Long-lived equipment or reusable fabricated component | Number of items | item | Attribute an evidenced share of a specific physical asset. Convert to mass only where required by the dataset and supported by measured or documented model mass. |
| m_logistics | Freight by carrier and leg | Mass-distance | t·km | Use documented packed tonnes and actual loaded route distance. Allocate shared legs on attributable consignment mass where physically appropriate and use mode-specific inputs. |
| m_digital | Purchased data service | Information or information-time | GB or GB·h, respectively | Declare 1 GB = 10^9 bytes. Keep actual bytes transferred separate from the duration and capacity of staging and from onsite electricity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Executed or traceable shot commission, identifiable approved brief/animatic, client assets and prepared reference materials if supplied |
| starting_condition_role | Inherit externally supplied story and prior IP. Include the first shot-specific preparatory activity, buying/fabrication, or inbound shipment. Treat pre-existing owned or borrowed physical stock according to actual condition, maintenance and supported lifetime attribution. |
| product_classification_scope | CPC 3.0 96135 limited to separately identifiable client-commissioned physical stop-motion shot |
| recursive_input_rule | Link actual stage energy and utilities, asset manufacture/retirement, puppet/scene supplies and transport, top-level commissioned subprocesses, outgoing waste treatment and data services under compatible geography and coverage. Match purchased boundaries before adding foreground components. |
| upstream_dataset_requirement | Match actual material composition and waste route, supply stage of bought items, model and useful life, grid location and time, transport mode and distance, and data service tier and region. Mark unresolved facts, quantities and identities. |
| disclosure | Declare actual set and stage layout, timing/format and asset condition, dry runs and failures, meters, through-gate staging, material balance, bill of materials, actor boundaries and associated physical closure. |

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| b_plan | Shot brief and assets | Include a shot-specific storyboard or motion blocking, modelling for physical fabrication, fabrication or adaptation, assembly and repairs, actual supplier manufacturing and transport, setup and storage between required takes. A borrowed or existing item is accounted for as used under its verified state; do not add manufacture of the entire client project. | unsd-cpc3-stop-motion; menard-corona; brayleino-thatchers; ec-pef-allocation-2021 |
| b_stage | Set construction, animation and capture | Include practical set and puppets, camera/lens/support, lights and controls, rig positioning, image preview or assist, cameras and tethering, heat or cooling and room-support attributable to preparation, manipulation, rehearsals, actual exposures, reset and repeat. Trace test, work-light, exposure, standby and powered-down intervals independently. Record actual parts replacement and work on withdrawn takes. | aardman-puppet-craft; aardman-prop-replacements; dragonframe-capture; doe-metering-2010; dragonframe-reshoot |
| b_deliver | Final shot and client review | Include importing and sequencing captured frames, intended timing holds, technical QC, test and preview renders, authorized corrective work, file staging, retries, first successful transfer and required client review through both verified receipt and actual acceptance. Exclude subsequent programme editing, digital effects on the accepted shot, distribution and retention beyond both events. Preview approval needs traceable linkage to the technically conforming final file. | dragonframe-capture; novytska-revisions; ec-pef-allocation-2021 |
| b_strike | Practical breakdown and material fate | Include removal of shot-specific sets, return of loaned gear where part of the activity, waste collection and actual treatment, and the reuse handover. Book these attributable operations once even where physical strike follows the digital handoff. Record eventual treatment of retained shared assets only as their lifespan share. Additional archiving, storage or making later variants is outside this service. | aardman-prop-replacements; ec-pef-allocation-2021 |
| b_supply | Multi-actor supply and contracted changes | Track artisan, stage, equipment lessor, carrier, capture provider, media host and recipient scopes. Use a matched bundled service and supplement confirmed omissions, or reconstruct the full purchased boundary using disjoint attributable exchanges. Include in-scope retakes even if unbilled. A separately commissioned new shot or changed brief with distinct accepted output is accounted for separately. | menard-corona; novytska-revisions; ec-pef-allocation-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare_practical_set | Plan and prepare practical model and set | required | Specification, dedicated modelling/fabrication, sourcing, repairs and rig preparation as actually used | foreground_production | per reference flow |
| animate_and_capture | Animate physical objects and capture the frames | required | Setup, animation, tests, selected and discarded takes and attributed stage occupancy | foreground_production | per reference flow |
| verify_and_deliver | Assemble frames, verify and deliver | required | Preview and technical checks, corrections, deliverable package and verified acceptance and handoff | foreground_production | accepted_stop_motion_shot |
| strike_and_account | Strike the practical set and account for materials | required | Physical accounting for stock, reusable items and disposal; foreground transport or treatment only when caused | foreground_production | per reference flow |


### Process: Plan and prepare practical model and set (`prepare_practical_set`)

#### Inputs

##### Product flows

###### Model workshop electricity (`shop_electricity`)

Measure actual shot-specific model planning, cutters, casting or curing equipment, bench lights and direct set assembly or repair uses. Include required settings, tests and rework, excluding components already covered by purchases.

- Selected flow: Purchased grid electricity for practical model and set preparation
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_shop_electricity`
- Sources: menard-corona; aardman-puppet-craft; doe-metering-2010; nist-si-energy

###### Silicone casting base (`silicone_base`)

Record measured issue less recoverable unconsumed returns of the base part used in scope. Trace initial, defective and replacement parts. If a finished purchased puppet supply inventory includes these inputs, use the purchased scope once.

- Selected flow: Uncured silicone elastomer casting base for a puppet skin
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_silicone_base`
- Sources: aardman-puppet-craft; aardman-prop-replacements; ec-pef-allocation-2021

###### Silicone curing component (`silicone_curing_part`)

Use this discrete exchange when the actual curing component is inventoried separately. Match its formulation to supplier documentation and record actual dosing. Where a purchased casting-system dataset bundles components, link the whole documented supply chain once.

- Selected flow: Separate curing component for the chosen puppet casting silicone system
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_silicone_curing_part`
- Sources: aardman-puppet-craft; ec-pef-allocation-2021

###### Plywood for miniature scenery (`scenery_plywood`)

Model this flow only for verified plywood. Document issued panels, recovered usable stock and offcuts. Attribute reusable constructed scenery over documented beneficial life without linking full material manufacture again for each shot. Separately model actual alternative materials.

- Selected flow: Plywood sheet for practical stop-motion scenery
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_scenery_plywood`
- Sources: menard-corona; brayleino-thatchers; ec-pef-allocation-2021

###### Reusable puppet armature (`puppet_armature`)

Include separately inventoried armature use and repair over all benefiting work. If already included in a supplied puppet dataset, do not link its manufacture separately. Record replacement skins or hands separately from the reusable armature.

- Selected flow: Articulated reusable metal armature for a stop-motion puppet
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_puppet_armature`
- Sources: aardman-puppet-craft; aardman-prop-replacements; ec-pef-allocation-2021

###### Purchased model and scenery road freight (`incoming_scene_freight`)

Include purchased road carriage for attributable puppet, prop and set deliveries. Separate distinct modes or own-fleet fuel as applicable. Check whether freight is already included in the bought set or supplied model scope.

- Selected flow: Purchased road freight for practical stop-motion scenery
- Flow property / unit: Mass-distance / t·km
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_incoming_scene_freight`
- Sources: menard-corona; ec-pef-allocation-2021

### Process: Animate physical objects and capture the frames (`animate_and_capture`)

#### Inputs

##### Product flows

###### Stage light electricity (`stage_lighting_electricity`)

Log exposure light and animator work light by device and state. Measure attributable hold, standby, warm-up and relight intervals including discarded takes and replacements. Neither dimmer percentage nor shutter duration sets the actual lamp energy.

- Selected flow: Purchased grid electricity for practical stop-motion lighting
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_stage_lighting_electricity`
- Sources: aardman-puppet-craft; dragonframe-capture; doe-metering-2010; nist-si-energy

###### Camera and capture equipment electricity (`capture_rig_electricity`)

Include camera power or attributable charging, tether workstation, preview display and actual motorized controls. Separate capture, look check, resetting and repeated positioning, including aborted takes and booked standby.

- Selected flow: Purchased grid electricity for frame capture and camera motion control
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_capture_rig_electricity`
- Sources: dragonframe-capture; doe-metering-2010; nist-si-energy

###### Stage utility electricity (`stage_utility_electricity`)

Allocate measured electrical heating, ventilation and common support using actual stage occupation, including installed sets held between takes. Subtract overlapping device-meter energy only for matched circuits and intervals. Add supplied heat, gas and attributable refrigerant leakage as individual actual exchanges when applicable.

- Selected flow: Purchased grid electricity used by an occupied stop-motion stage
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_stage_utility_electricity`
- Sources: dragonframe-capture; doe-metering-2010; ec-pef-allocation-2021; nist-si-energy

###### Digital still capture camera (`digital_still_camera`)

Use the actual serial asset and all-purpose life share based on actual use and reservation. Include preview use and actual in-scope retake intervals. Identify separately supplied lenses and mechanical/support components where material.

- Selected flow: Digital still image camera used for stop-motion frame capture
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_digital_still_camera`
- Sources: dragonframe-capture; ec-pef-allocation-2021

###### LED studio capture luminaire (`led_fixture`)

Use this asset exchange if the selected fixture is verified as LED. Declare actual model and covered lamp type and operating/reserved time. A different actual fixture technology takes a distinct named exchange.

- Selected flow: LED lighting fixture used for stop-motion capture
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_led_fixture`
- Sources: dragonframe-capture; ec-pef-allocation-2021

###### Motorized camera motion rig (`motor_camera_rig`)

Where used, attribute the actual rig's tests, moves, reset and repeat for the required frames. Include a controller within the linked rig only if the dataset covers it. Distinguish this asset from the camera and passive support.

- Selected flow: Motorized camera positioning rig for stop-motion capture
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_motor_camera_rig`
- Sources: dragonframe-capture; ec-pef-allocation-2021

### Process: Assemble frames, verify and deliver (`verify_and_deliver`)

#### Inputs

##### Product flows

###### Frame assembly and final QC electricity (`assembly_electricity`)

Include actual file read/write, frame assembly, preview export, final render, QC and required first receiving endpoint checks through receipt and acceptance. Remove intervals already measured at capture or included in bought processing.

- Selected flow: Purchased grid electricity for stop-motion shot assembly and delivery checks
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assembly_electricity`
- Sources: dragonframe-capture; novytska-revisions; doe-metering-2010; nist-si-energy

###### Shot assembly workstation (`assembly_workstation`)

Include the actual workstation across all enabled uses. Where the same asset handles capture, checks and assembly, keep one asset register and attribute one inclusive life share while separately collecting operating electricity.

- Selected flow: Workstation computer used for stop-motion image assembly
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assembly_workstation`
- Sources: dragonframe-capture; ec-pef-allocation-2021

###### Purchased shot file transmission (`shot_network`)

When modelled separately, include actual transfer of assets, required preview, the outgoing shot and corrections including failed attempts. Verify hosting and local endpoint coverage before separately linking supplier inventory.

- Selected flow: Purchased transmission of commissioned stop-motion shot data
- Flow property / unit: Information / GB
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_shot_network`
- Sources: dragonframe-capture; novytska-revisions; ec-pef-allocation-2021

###### Purchased temporary shot hosting (`temporary_shot_hosting`)

When present, include purchased storage for working states and final delivery copies through both first actual receipt and acceptance. Verify supplier tier, replication basis and hardware and energy coverage. Exclude subsequent retention beyond both events.

- Selected flow: Purchased temporary staging storage of stop-motion shot files
- Flow property / unit: Information-time / GB·h
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_temporary_shot_hosting`
- Sources: dragonframe-capture; novytska-revisions; ec-pef-allocation-2021

#### Outputs

##### Product flows

###### Accepted commissioned stop-motion shot (`accepted_stop_motion_shot`)

Count one documented physically captured shot service linking approved timing and technical quality to the actual received conforming file and authorized acceptance. Tests, alternate media copies and replacement frames do not add service items.

- Selected flow: Accepted commissioned physical stop-motion animation shot service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_accepted_stop_motion_shot`
- Sources: unsd-cpc3-stop-motion; menard-corona; dragonframe-capture

### Process: Strike the practical set and account for materials (`strike_and_account`)

#### Inputs

##### Product flows

###### Stage strike electricity (`strike_electricity`)

Measure powered strike required by the shot, including dismantling, sorting and return to stock. If the stage allocation or rental service already includes it, retain the activity there only once. Record actual time even when after digital handoff.

- Selected flow: Purchased grid electricity for practical stop-motion set disassembly
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_strike_electricity`
- Sources: doe-metering-2010; ec-pef-allocation-2021; nist-si-energy

###### Purchased return road freight (`return_scene_freight`)

Count attributable documented freight for returning practical assets. Reconcile any return already included in supply or rental. Moves for later work are attributed to their beneficiaries.

- Selected flow: Purchased return road freight of reusable practical animation scenery
- Flow property / unit: Mass-distance / t·km
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_return_scene_freight`
- Sources: menard-corona; ec-pef-allocation-2021

#### Outputs

##### Waste flows

###### Discarded cured puppet silicone (`waste_cured_silicone`)

Record segregated waste mass from rejected skins or discarded silicone parts and trace actual treatment. Distinguish retained spares, uncured mixture, contaminated residue and repaired parts kept in use.

- Selected flow: Cured silicone elastomer waste from stop-motion puppet parts
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste_cured_silicone`
- Sources: aardman-puppet-craft; aardman-prop-replacements; ec-pef-allocation-2021

###### Discarded plywood offcuts (`waste_plywood_offcuts`)

Record this waste only where plywood was separated and discarded. Identify finish and actual disposal. Reusable boards returned to stock do not create a waste exchange now. Include only the attributable later treatment of retained set assets.

- Selected flow: Waste plywood offcuts from practical set construction
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste_plywood_offcuts`
- Sources: menard-corona; ec-pef-allocation-2021

## 7. Allocation and Co-product Handling

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| a_split | Exclusive order and separable activities | Assign shot-specific puppet work, operator or device times, freight, reshoots and repair directly by actual records. Keep separately commissioned digital effects, editorial and other shots outside the assigned shot. When a redelivery is a correction of the same output, retain it with that original shot even if billed differently. | menard-corona; brayleino-thatchers; novytska-revisions; ec-pef-allocation-2021 |
| a_shared | Shared fabrication batch, table, stage or utilities | Split actual work and meters first. Choose a proportional causal driver for the unresolved pool such as each finished component's measured material and processing use, net occupied stage area-hours or logged fixture/state use. Include other jobs, concurrent uses and actual reservation when they benefit from the same pool. Use panel/room and device overlap only to compute measured residual, and assign the remainder and disclosed unallocated usage consistently. | doe-metering-2010; ec-pef-allocation-2021; aardman-puppet-craft |
| a_life | Shared equipment, long-lived puppets and scenery | Track specific asset manufacture, repair, replacement and treatment edges. Allocate manufacture and refurbishment over the evidenced actual full beneficial life of that asset/part using same-unit occupancy, use or repair wear for all beneficiaries, including uses outside stop motion. For an open life retain a remaining-use estimate and uncertainty; at retirements reconcile total actual use and require each included lifetime burden's shares to sum to one across all jobs and periods. Do not link full supply or treatment for both constituent material and an aggregate asset that already includes it. | aardman-puppet-craft; aardman-prop-replacements; ec-pef-allocation-2021 |
| a_inventory | Material issue, waste, return and repair | Distinguish unused returns, retained usable sets and parts, disassembly waste, processing losses, and external reuse or ready-for-treatment waste. Reuse changes the material balance and beneficial use ledger. It does not create a second manufacture burden for the same physical material or a substitution credit without a separately specified method and evidence. | menard-corona; aardman-prop-replacements; ec-pef-allocation-2021 |
| a_failed | Failed take, order and work carried between periods | Retain preparation, rejected tests, failed shoots, parts failures, retakes and corrections in each shot ledger, irrespective of payment or preview acceptance. Carry all open work by unique activity and shot ID exactly once through opening and closing work in progress. Assign finally failed related shots to the homogeneous closed cohort numerator with no accepted items. Close physical obligations in the same cohort as the accepted shot; reverse and reconcile earlier closure if a shot is reopened. | aardman-prop-replacements; dragonframe-capture; novytska-revisions; ec-pef-allocation-2021; dragonframe-reshoot |
| a_provider | Service purchases and separate waste or data provision | Use a verified included provider inventory and add only physical exchanges confirmed to be uncovered. Alternatively reconstruct the full activity from mutually exclusive scoped components. For final packaging, transmission and required work at recipients, state electricity, network, temporary hosting, hardware and treatment coverage per provider and site. Unknown material coverage is a disclosed gap, not zero. | menard-corona; novytska-revisions; doe-metering-2010; ec-pef-allocation-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_shop_electricity | prepare_practical_set | shop_electricity | Meter or tested state | Time, location, device/circuit, kWh or measured kW and hours, subcontractor scope | Link fabrication work orders to actual bench or plug meter readings. | kWh | Each job or distinct material or equipment event | Actual job intervals through both delivery and acceptance | Actual lab, workshop, stage or receiving endpoint | per reference flow | Traceable lot or activity, measurement and overlap reconciliation |
| cp_silicone_base | prepare_practical_set | silicone_base | Scope-linked operational record | Supplier material/lot, issued and returned mass, fabrication batch and shot, mould waste | Join component-specific weighing and stock records to the casting or repair batch. | kg | Each job or distinct material or equipment event | Actual job intervals through both delivery and acceptance | Actual lab, workshop, stage or receiving endpoint | per reference flow | Traceable lot or activity, measurement and overlap reconciliation |
| cp_silicone_curing_part | prepare_practical_set | silicone_curing_part | Scope-linked operational record | Product part/SDS and batch, actual weighed dose and returns, kit coverage | Weigh actual issued material and returned unused stock and reconcile the purchased kit scope. | kg | Each job or distinct material or equipment event | Actual job intervals through both delivery and acceptance | Actual lab, workshop, stage or receiving endpoint | per reference flow | Traceable lot or activity, measurement and overlap reconciliation |
| cp_scenery_plywood | prepare_practical_set | scenery_plywood | Scope-linked operational record | Panel specifications, masses issued and returned, retained scenery asset IDs and waste fate | Weigh actual sheet/offcut masses or use verified material count and matched unit mass. | kg | Each job or distinct material or equipment event | Actual job intervals through both delivery and acceptance | Actual lab, workshop, stage or receiving endpoint | per reference flow | Traceable lot or activity, measurement and overlap reconciliation |
| cp_puppet_armature | prepare_practical_set | puppet_armature | Scope-linked operational record | Spec and reusable asset ID, use across jobs, maintenance, all-use life and kit boundary | Trace checkout/reuse events against matched equipment inventory and maintenance evidence. | item | Each job or distinct material or equipment event | Job window and complete asset life | Actual lab, workshop, stage or receiving endpoint | per reference flow | Traceable lot or activity, measurement and overlap reconciliation |
| cp_incoming_scene_freight | prepare_practical_set | incoming_scene_freight | Scope-linked operational record | Packed mass, vehicle and loaded route length, beneficiary shares and carrier coverage | Use actual carrier docket and shipment scope for each leg. | t·km | Each job or distinct material or equipment event | Actual job intervals through both delivery and acceptance | Actual lab, workshop, stage or receiving endpoint | per reference flow | Traceable lot or activity, measurement and overlap reconciliation |
| cp_stage_lighting_electricity | animate_and_capture | stage_lighting_electricity | Meter or tested state | Luminaire and meter IDs, intervals and states, kWh or state kW, failed and repeated times | Measure actual fixture or circuit energy and correlate exposure and work-light states. | kWh | Each job or distinct material or equipment event | Actual job intervals through both delivery and acceptance | Actual lab, workshop, stage or receiving endpoint | per reference flow | Traceable lot or activity, measurement and overlap reconciliation |
| cp_capture_rig_electricity | animate_and_capture | capture_rig_electricity | Meter or tested state | Camera/rig/PC asset IDs, state intervals, actual meter values, capture and take log | Join device-state records to meters and actual take and rehearsal IDs. | kWh | Each job or distinct material or equipment event | Actual job intervals through both delivery and acceptance | Actual lab, workshop, stage or receiving endpoint | per reference flow | Traceable lot or activity, measurement and overlap reconciliation |
| cp_stage_utility_electricity | animate_and_capture | stage_utility_electricity | Meter or tested state | Area and occupied/held hours, HVAC state, parent and device metering, other beneficiaries | Reconcile the relevant residual with measured zone loads or evidenced area-hours. | kWh | Each job or distinct material or equipment event | Actual job intervals through both delivery and acceptance | Actual lab, workshop, stage or receiving endpoint | per reference flow | Traceable lot or activity, measurement and overlap reconciliation |
| cp_digital_still_camera | animate_and_capture | digital_still_camera | Scope-linked operational record | Device identity/model, separate lens or controller scope, use, all-life physical allocation driver | Reconcile serial and clock logs with purchase/rental scope and actual beneficial life. | item | Each job or distinct material or equipment event | Job window and complete asset life | Actual lab, workshop, stage or receiving endpoint | per reference flow | Traceable lot or activity, measurement and overlap reconciliation |
| cp_led_fixture | animate_and_capture | led_fixture | Scope-linked operational record | Fixture model and ID, actual operation and reservation, all-use life, rental contents | Use the actual equipment list, checkout and all-users asset ledger. | item | Each job or distinct material or equipment event | Job window and complete asset life | Actual lab, workshop, stage or receiving endpoint | per reference flow | Traceable lot or activity, measurement and overlap reconciliation |
| cp_motor_camera_rig | animate_and_capture | motor_camera_rig | Scope-linked operational record | Rig ID, booking and motor use, full life driver, physical coverage | Read actual motion-control log and inclusive asset inventory to allocate device life. | item | Each job or distinct material or equipment event | Job window and complete asset life | Actual lab, workshop, stage or receiving endpoint | per reference flow | Traceable lot or activity, measurement and overlap reconciliation |
| cp_assembly_electricity | verify_and_deliver | assembly_electricity | Meter or tested state | Site and meter/host, file and job IDs, measured kWh or measured state times, re-export and acceptance scope | Join operator, endpoint and task logs with electricity. Avoid duplicated device states. | kWh | Each job or distinct material or equipment event | Actual job intervals through both delivery and acceptance | Actual lab, workshop, stage or receiving endpoint | per reference flow | Traceable lot or activity, measurement and overlap reconciliation |
| cp_assembly_workstation | verify_and_deliver | assembly_workstation | Scope-linked operational record | Model and serial, integrated hardware boundary and measured job use, full beneficial life | Use the actual asset ledger and clock records. Partition concurrent jobs by measured use. | item | Each job or distinct material or equipment event | Job window and complete asset life | Actual lab, workshop, stage or receiving endpoint | per reference flow | Traceable lot or activity, measurement and overlap reconciliation |
| cp_shot_network | verify_and_deliver | shot_network | Scope-linked operational record | Actual bytes by direction, route, version, retry and supplied technology, included endpoints | Read observed route counters and supplier logs, reconciling covered boundaries. | GB | Each job or distinct material or equipment event | Actual job intervals through both delivery and acceptance | Actual lab, workshop, stage or receiving endpoint | per reference flow | Traceable lot or activity, measurement and overlap reconciliation |
| cp_temporary_shot_hosting | verify_and_deliver | temporary_shot_hosting | Scope-linked operational record | Storage supplier and region, allocated or occupied bytes, actual duration, copies and coverage | Verify host usage and coverage from object and billing records through both events. | GB·h | Each job or distinct material or equipment event | Actual job intervals through both delivery and acceptance | Actual lab, workshop, stage or receiving endpoint | per reference flow | Traceable lot or activity, measurement and overlap reconciliation |
| cp_accepted_stop_motion_shot | verify_and_deliver | accepted_stop_motion_shot | Scope-linked operational record | Commission and shot ID, take/frame-to-final mapping, final hash or equivalent, receipt and sign-off times | Join approved frame manifest and decoded checks with verified receipt and approval. | item | Each job or distinct material or equipment event | Actual job intervals through both delivery and acceptance | Actual lab, workshop, stage or receiving endpoint | per reference flow | Traceable lot or activity, measurement and overlap reconciliation |
| cp_strike_electricity | strike_and_account | strike_electricity | Meter or tested state | Strike date, state power/time, circuit and rental boundaries | Match teardown and sorting activity to measured circuits or verified bundled scope. | kWh | Each job or distinct material or equipment event | Physical closeout linked back to the job | Actual workshop, stage, carrier or approved waste recipient | per reference flow | Traceable lot or activity, measurement and overlap reconciliation |
| cp_return_scene_freight | strike_and_account | return_scene_freight | Scope-linked operational record | Packed tonnes, loaded route, carrier, return obligation and coverage | Use shipment records and distinguish already included roundtrip services. | t·km | Each job or distinct material or equipment event | Physical closeout linked back to the job | Actual workshop, stage, carrier or approved waste recipient | per reference flow | Traceable lot or activity, measurement and overlap reconciliation |
| cp_waste_cured_silicone | strike_and_account | waste_cured_silicone | Scope-linked operational record | Actual waste mass, condition, batch or asset origin and treatment route | Weigh each segregated batch and match its collection and treatment documents. | kg | Each job or distinct material or equipment event | Physical closeout linked back to the job | Actual workshop, stage, carrier or approved waste recipient | per reference flow | Traceable lot or activity, measurement and overlap reconciliation |
| cp_waste_plywood_offcuts | strike_and_account | waste_plywood_offcuts | Scope-linked operational record | Actual net mass by board/finish, stock ID, reuse or treatment route/receipt | Match offcut weight and stock classification to treatment documents. | kg | Each job or distinct material or equipment event | Physical closeout linked back to the job | Actual workshop, stage, carrier or approved waste recipient | per reference flow | Traceable lot or activity, measurement and overlap reconciliation |
| cp_shot_capture_identity | animate_and_capture | capture and sequence evidence | Frame and take log | Shot/take and version, pose index, planned and actual exposure passes, used/unselected frame IDs, elapsed movement/reshoot/hold intervals, output frame map | Join exposure logs and shift times to shot intent and check the accepted mapping for intentional holds and replacement frames. | frame; exposure; h | Each exposure, restage and rejected take | From setup through final accepted version | Actual stage and capture system | per reference flow | Take sheet, frame manifest and QC sign-off |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_throughput | Closed cohort, output count and activity denominator | Join unique activity and shot IDs. N is the number of distinct commissioned shots with verified first successful handoff and final authorization. For coherent periodic reporting, include only the same closed cohort's burdens and accepted items. Carry opening plus new activity less closing work in progress, and reconcile reversal on reopened output. Include finalized failures and booked strike when all corresponding activities can be closed. Divide attributed totals once by N only if positive. With no acceptance, disclose burden and zero count separately. | Order and shot ledger, activities/opening/closing work, receipt and acceptance, strike and disposals | Accepted items and normalized exchange totals | unsd-cpc3-stop-motion; novytska-revisions; ec-pef-allocation-2021 |
| c_stock | Same identified physical material and cohort | Reconcile measured stock issued plus added material to unused returns, material incorporated or retained, weighed waste and documented losses on the same mass/condition basis. Where multiple substances form a cured component, reconcile combined batch mass with recipe and process records. Trace unexplained variance rather than assigning it to a selected emission. Keep discarded process mass separate from the allocation of asset manufacture and end-of-life. | Scale and witnessed lot, issued and returned batches, conditioned stock, transfer/reuse and treatment evidence | Measured per-material mass reconciliation and identified exchanges per item | aardman-puppet-craft; aardman-prop-replacements; ec-pef-allocation-2021 |
| c_energy | All electricity stages | For each disjoint stage and site sum meter kWh or measured state kW multiplied by nonoverlapping actual hours. Retain idle and hold for the reserved production where causal. Subtract submeter kWh only within matched parent boundaries and same time. Allocate measured residuals by evidenced physical use across all beneficiaries; close for the same cohort and divide by N. | Tagged circuits and devices, state power, nonoverlap hours, all-user pool and attributed share | Allocated kWh per accepted service | dragonframe-capture; doe-metering-2010; nist-si-energy; ec-pef-allocation-2021 |
| c_asset | One identifiable physical asset | Multiply one item by job driver divided by that asset's evidenced all-purpose lifetime value of the same driver. Sum the relevant cohort shares and divide by N. Link each component only over its recorded lifespan and included scope. Convert using actual matching model mass only if required. Apply the same relevant allocated share to separate verified disposal mass where not already covered. | Asset, model, occupation/use/wear, contemporaneous full-life evidence, past and remaining use, EoL coverage | Fractional item or actual converted mass per service | ec-pef-allocation-2021 |
| c_freight | Specific movement and mode | Multiply documented gross tonnes attributable to this order by actual loaded kilometres for each matched leg and sum by compatible freight exchange. Distribute shared legs by actual physical consignments including other jobs. Do not relink the same transport already in a matching supplier inventory. | Route/leg and mode, packing and shipment masses, matched supplier boundaries | Mode-specific t·km per accepted service after dividing by N | menard-corona; ec-pef-allocation-2021 |
| c_data | Purchased transfer and staging | Use evidenced actual GB crossing a specified provider route including required previews and retries, and separately sum supported replica GB multiplied by service-window hours. Normalize each by N. Integrate metered onsite device/storage use with distinct external activities using supplier scopes. Use no general volume-to-power conversion. | Endpoint and route records, byte counters, occupancy, period/copies and provider scope | Separate GB and GB·h per accepted item | dragonframe-capture; novytska-revisions; ec-pef-allocation-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_commission | Shot applicability and comparison | Retain external commission and named shot, approved action and technical spec. Separate film-level contracts and the accepted stage/version of this shot. Specify which motion comes from physical poses and whether downstream effects are outside this item. Compare shot duration, stage scale and allocated scopes explicitly. | Dated brief or contract, shot list, source capture log and final version map |
| dq_take | Frame timing, continuity and acceptance | Inspect full delivered frame sequence, file specification and actual decoding. Check conscious frame holds, poses, timing, framing, focus, flicker/exposure consistency and any unapproved missing or duplicated frame. Trace final file identity/hashes and client receipt plus actual approval. Document successful but unused frames and repeated attempts. | Capture and reshoot logs, decoded frame manifest, QC signoff and traceable recipient confirmation |
| dq_resource | Site-specific effort and representativeness | Report shop and stage geography, shooting setup, stage area/time and actual separately metered work/exposure/control states. Document any shared supplier, local data stack and equipment asset estimates. Sensitivity-test stage hold, lighting usage, failed/unacceptable takes, reuse and expected asset lifetime where significant. Disclose uncertainty and assumptions. | Bench and circuit metering, reservations, assets and use logs, sensitivity records |
| dq_stock | Material, reusable goods and actual waste | Verify measured material receipt, returns and inventory change separately from amortized product burden. Trace treatment by actual material and route with transparent gaps for unknown type or fate. A modelled generic silicone or plywood exchange requires actual material verification. | Bill of materials, scale and custody records, reused or waste label, collection and provider evidence |

## 9. Validation Rules

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| v_identity | An accepted service item is claimed | Require one unique authorized shot from physically captured discrete exposures, aligned with the dated external commission and approved shot specification. Output manifest and verified first receipt plus actual acceptance are all required. Unapproved stage footage, preview-only approval and unapproved replacement deliveries do not create an accepted item. | unsd-cpc3-stop-motion; menard-corona; novytska-revisions |
| v_clock | Set, camera, lamps and utility resource hours | Reconcile pose, frame and retake logs with work-state hours, stage bookings and installed-set holds. Check matched circuits and time before subtracting child readings. A negative residual or mismatched allocation denominator requires correction or unresolved status, with no fictional hourly or per-frame factor. | dragonframe-capture; doe-metering-2010; nist-si-energy; ec-pef-allocation-2021; dragonframe-reshoot |
| v_actors | Purchased, borrowed or allocated activities or components | Check who owns each material, operation, trip and disposal boundary. Verify actual quantities and no overlap with provider, rental, life-cycle energy, stock manufacture or treatment. Require batch and mass reconciliation and close each tracked reuse history with one cumulative life share. | aardman-puppet-craft; aardman-prop-replacements; ec-pef-allocation-2021 |
| v_close | Reporting crosses delivery, acceptance or physical strike | Cut off active media support at the later of verified first successful receipt and authorized acceptance. Recognize required attributable strike or return once with the same item even if it follows digital delivery. Verify opening and closing work-in-progress and the paid or unbilled failure/redo ledger. Allocate only the closed cohort numerator to its accepted shot count. | dragonframe-capture; novytska-revisions; ec-pef-allocation-2021 |
| v_evidence | A benchmark or material/asset factor is used | Require applicable documented method and matching physical instance. Case project durations, campaign budgets, hand replacement counts and footage throughput are not transferable defaults. Verify each unresolved binding explicitly and avoid copying model-specific loads or material types without their actual site evidence. | menard-corona; brayleino-thatchers; aardman-puppet-craft; aardman-prop-replacements; dragonframe-capture; ec-pef-allocation-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Candidate unit process or suitable aggregate for one commissioned stop-motion shot |
| downstream_use | Physical animation shot input for an applicable production or editorial study |
| allowed_use | Comparable shot with client approval, matched physical and technical route, same boundary and actual evidence |
| excluded_use | Own-account production, projects lacking separate shot evidence, standalone effects, full film assembly or distribution and generic time-lapse |
| required_metadata | Reference qualifiers, stage and workshop, capture timing, physical material and reuse tracking, actual device and subcontract coverage, successful delivery and acceptance |
| required_quality_disclosure | Frame/retry reconciliation, closure of strike and treatment, under-coverage, whole-life uses, allocation drivers and unresolved flow UUIDs |
| update_trigger | Change in commissioned output, physical capture technique or supply route, format and handoff, stage setup or metering and materials |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-stop-motion | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, PDF p. 523, 96134–96136](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Animation techniques include claymation, distinguished from neighboring visual effects and captioning. No shot or quantitative factors. |
| menard-corona | literature | [Nicolas Ménard, Corona's History, opening production account and credits](https://www.nicolasmenard.com/projects/corona-history) | Director identifies a Corona Mexico and Observatory commission, practical fabrication after digital blueprints and studio shoot. Campaign-level account, no individual shot acceptance or transferable amounts. |
| brayleino-thatchers | literature | [Bray Leino, Bray Leino and Aardman create Pint Sized Perfection, campaign and agency/client statements](https://www.brayleino.co.uk/news/bray-leino-and-aardman-create-pint-sized-perfection/) | The brand agency documents external campaign delivery, miniature scene and model making. No input species, shot receipt or industry factor inferred. |
| aardman-puppet-craft | literature | [Aardman, Behind the Craft: Thatchers Cider, 26 May 2023, animation techniques and development](https://www.aardman.com/latest-news/2023/may/behind-the-craft-thatchers-cider-pint-sized-perfection/) | Producer distinguishes physical armatures, silicone casting, capture lighting and post-capture CG faces. Whole commercial combines methods; no per-shot quantities or materials beyond those identified. |
| aardman-prop-replacements | literature | [Aardman and Thatchers Cider collaborate on new campaign, 21 May 2024, on-set props and puppet hand replacement](https://www.aardman.com/latest-news/2024/may/aardman-and-thatchers-cider-collaborate-on-new-campaign/) | Producer identifies physical replacement work and part failure. Campaign figures, particular materials and throughput do not set inventory defaults. |
| dragonframe-capture | extension_guidance | [Dragonframe Software Features, Animation, Cinematography, DMX Lighting, Motion Control and Export](https://www.dragonframe.com/dragonframe-software/) | Technical workflow separates preview, camera exposure, work and capture lights and frame assembly/export. Capabilities do not identify equipment or actual use in cited campaigns. |
| dragonframe-reshoot | handbook | [Using Dragonframe, PDF pp. 162–163 (printed 146–147), Reshooting Frames from the Timeline](https://www.dragonframe.com/download/Using%20Dragonframe%202025.pdf) | Separate replacement exposures and frames from retained delivered positions. Tool workflow only, no case rate or actual consumption. |
| novytska-revisions | literature | [Kate Novytska, Client FAQ, revisions or changes and supplying props](https://www.katenovytska.com/client-faq) | Commercial example distinguishing reshoots correcting a provider error from a new separate paid job. No uniform contracting or rates inferred. |
| ec-pef-allocation-2021 | official_guidance | [European Commission Recommendation (EU) 2021/2279, corrected Annex I §§3.2.1, 4.4.4 and 4.5, PDF pp. 32, 59 and 87](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | Adapted functional reference, relevant capital and physical attribution. No animation factors. |
| doe-metering-2010 | official_guidance | [US DOE FEMP Operations & Maintenance Best Practices Guide 3.0, Chapter 8 §§8.4.5, 8.5.1 and 8.8](https://www1.eere.energy.gov/femp/pdfs/OM_8.pdf) | Planning and hierarchy of meters, not an equipment power or studio layout source. |
| nist-si-energy | standard | [NIST SP 811 Appendix B.9, Energy, kilowatt hour to megajoule](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9) | Unit conversion, 1 kWh = 3.6 MJ. |
