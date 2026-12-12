---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.sound-editing-and-design-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Commissioned Foley recording and editing for locked picture

## 1. Scope and Applicability

This PCR covers separately commissioned sound-to-picture Foley for one specified locked live-action picture sequence. A studio reviews the supplied picture, identifies the cues, uses performers to create ordinary footsteps, clothing movement or handheld object sounds in a controlled studio, captures the new performances, and edits and verifies the cues against the locked picture. The client receives an independently editable Foley-only digital session with its required linked media and agreed track groups. Capture is a component of the commission. The supplied picture and any guide sound are existing reference materials. Record their version and use authority, and account for the actual reception, copy, playback, hosted storage, retrieval and transfer that this commission requires. Do not attribute the production of the supplied picture or guide to the Foley commission.

The CPC notes include sound element creation, recording and synchronization for audiovisual works. Foley First advertises project-specific recording and editorial delivery and can accept a partial cue brief for steps, props or clothing. Its cueing notes and edits demonstrate separate preparations for characters, playing surfaces and props, timing individual events and handing off non-destructive tracks. Foley Craft Studio independently describes prop and recording-surface choice, microphone setup, repeated takes, checking sync, and handoff of organised tracks before final mixing. The sources describe actual operations. Take counts, working times and file settings are recorded for the actual commission. [unsd-cpc-foley-post, foleyfirst-project, foleyfirst-cueing, foleyfirst-editorial, foley-craft-workflow]

Exclude recording-only studio sessions, location or live public-event capture, standalone sound recording originals as marketed sound products, dialogue replacement, dubbing, music composition or licensing, library-only sound design, hard effects, picture editing, rendering unrelated media, final mixing or printmastering, replication and distribution. The shared soundtrack may incorporate the delivered Foley as a contracted upstream process. Do not duplicate the same performance/recording burdens as a separate recording service or original. A change to the locked picture after a completed approved delivery is a separate commission or separately logged scope extension. A repair required to satisfy the same locked picture and scope remains part of the original commission.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.sound-editing-and-design-services |
| classification_refs | CPC 3.0 96137 Sound editing and design services, narrower candidate scope |
| covered_products | Commissioned studio performance, recording and synchronized editing of agreed ordinary Foley cues for one specified locked live-action sequence, with a separately editable digital Foley handoff |
| excluded_products | Recording-only orders, live capture, marketed originals, analogue-only delivery, soundtrack mix/master, independent composition or licensing, ADR/dubbing, picture editing, format conversion alone and distribution |
| representative_product | Accepted synchronized editable Foley-only session with its linked media for a specified locked picture sequence |
| production_route | Picture intake and cue map, prep and performed recording, take edit and timing checks, secure digital delivery and acceptance |
| market_state | Client-accepted post-production service for downstream sound mixing, with the specified media accessible |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Perform, record and edit the specified studio Foley cues to the client's locked picture sequence, and deliver a separate editable synchronized Foley-only session and linked media |
| How much | One accepted and successfully handed-off Foley editorial service package for the specified sequence |
| How well | Delivered session opens without missing contracted media, includes the agreed groups and cue coverage, matches the verified picture version, frame rate and start timecode, and meets the contracted playback, timing and technical criteria. Record actual timing tolerances and approved exceptions. Check that reference dialogue, guide audio and unrelated tracks cannot be mistaken for delivered Foley. |
| How long or cycle | From order-specific picture intake, preparation and cueing through both client technical/content acceptance and first successful handoff of the accepted version. Include actual re-takes, reconforming within the original scope, correction, QC and custody until both conditions hold. |
| reference_flow_link | accepted_foley_package |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted synchronized Foley editorial service for one locked picture sequence |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Client commission and sequence ID, locked picture version and timecode origin, frame rate and length, commissioned cue groups and count with exceptions, editable layout and link completeness, channel layout and media format/sample-rate/bit-depth, timing criteria and results, studio and period, studio performance and edit routes, storage and delivery mode, accepted package version and acceptance/handoff evidence |

Declare these qualifiers in foreground metadata. Count the agreed usable package once, independently of file count, number of delivery attempts, takes, playback time, or size. Compare only documented equivalent picture scope and cue coverage/complexity with matching quality and system boundaries.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_delivered_service | accepted_foley_package | Number of items | item | One unique item per commissioned sequence and accepted specified delivery. Neither media grouping, repeated transfers nor rework generates extra items. |
| time_and_volume_basis | hosted_foley_storage, wan_transfer | Digital volume and occupancy | GB h for storage, GB for transfer | Use measured retained data volume over each occupied time interval for storage and actual bytes transferred for network load. State decimal or binary units and convert each only once. Record replication and transfer retries without duplicate path segments. |
| electrical_boundary | prep_power, stage_power, edit_power, local_storage_power, room_grid_power | Energy | kWh | Use wall or circuit meter readings on documented measurement windows. Record operation, idle and included support. Reconcile parent and branch meters before splitting loads. Use measured device duty and power only when directly metering the whole event is impractical. |
| physical_prop_basis | paper_prop, gravel_bed_input, used_paper_prop, spent_gravel_bed | Mass | kg | Record net quantities on a comparable collected or as-used basis, with tare and condition. Return intact props to inventory, and reconcile consumed, transferred and in-stock quantities. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A contracted Foley scope and authorized locked digital picture or verified equivalent proxy with identified version, timebase and cue coverage. |
| starting_condition_role | Existing client-supplied creative inputs guide timing and content. Their original creation is outside the foreground Foley production scope. |
| product_classification_scope | Sound-to-picture Foley recording and synchronized editorial service, independently delivered before downstream mixing |
| recursive_input_rule | Link physical props and surfaces, consumables, equipment, utility supply, storage, transmission, and actual waste treatment to matching background or supplier inventories. Purchased subservices replace their same covered physical load only where coverage is verified. |
| upstream_dataset_requirement | Match grid, site and product vintage, composition, equipment and lifetime, digital provider/location and activity boundaries, and disposal destination. Existing picture and guide files carry no newly commissioned upstream creative production. |
| disclosure | State regions, recorded operating windows, title and version (or anonymized IDs), staff/contractor boundary, authorized handling, period closures, and unresolved data or selection gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_input | picture_intake | Start with project-specific media receipt or preparatory work tied to the locked picture brief, whichever occurs first. Verify equivalence of guide/proxy, picture version, duration, timecode start and frame rate before cueing or capture. Record supplemental media, provisioning and any changes by revision. | unsd-cpc-foley-post, foleyfirst-cueing, foley-craft-workflow |
| boundary_recording | foley_stage | Include project-specific ordinary Foley performance, real prop preparation and setups, repeated takes and their recording in a sound stage against picture. Exclude live capture and standalone sound asset creation. If some cue groups are outsourced, identify supplied inputs and scope and count their production once. | unsd-cpc-foley-post, foleyfirst-project, foley-craft-workflow |
| boundary_endpoints | sync_edit_delivery, digital_services | Close after the later of client acceptance and first successful handoff of that accepted version. If the first package fails, include the documented correction and replacement. Include provider data custody, copies, retries, reviewed versions and storage needed until both criteria hold. Archive, repeated dissemination and downstream mixing after closure fall outside the studied delivery. | foleyfirst-editorial, foley-craft-workflow, itu-l1410-ict |
| boundary_support | foley_stage, digital_services, shared_assets | Include attributable operation and life shares of equipment, fixed studio support, props, electricity and actual evidence-supported supply/transport and disposal. Document any remaining material heat, cooling, refrigerants, room outfitting or temporary fixture burdens and their boundaries. Staff commuting and client's reception-side creative work after handoff are outside the service. | pef-physical-allocation, itu-l1410-ict |
| boundary_variant | sync_edit_delivery | Sync edits and cue review that preserve the locked version stay in the same commission. Establish a separate scope for a subsequent replacement picture or final soundtrack integration. Allocate shared loads at the earliest available physical separation and compare equivalent definitions. | foleyfirst-project, foleyfirst-editorial, pef-physical-allocation |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `picture_intake` | Locked picture receipt and cueing | required | Receive referenced and authorized material, validate timebase and map the required cue groups before performances. | project input and prep | per reference flow |
| `foley_stage` | Prop preparation and studio Foley recording | required | Prepare the documented physical props and surfaces, record time-aligned performed cues and retakes, retain signed capture metadata. | performed sound capture | per reference flow |
| `sync_edit_delivery` | Picture-synchronized edit, review and handoff | required | Edit chosen takes, verify timing, track group and media completeness, and record acceptance and first successful handoff. | reference service output | per reference flow |
| `digital_services` | Project storage and transmission | required | Log actual local and external digital resources from preparation through closure and separate each purchased or measured path. | producer-side custody and transfer | per reference flow |
| `shared_assets` | Studio infrastructure and reusable equipment | required | Physically allocate enabling operation, equipment life and waste handling to the qualifying commission. | capital and facility support | per reference flow |

The cards specify representative exchanges. Include each exchange when its stated conditions occur. Verify its actual supplier or recipient.

### Process: Locked picture receipt and cueing (`picture_intake`)

#### Inputs

##### Product flows

###### Client-supplied locked picture reference package (`locked_picture_in`)

Register each accepted source reference package with version and verified timebase. A proxy with unchanged timeline is a representation of the same input. Track failed intake attempts in operational resource records. The package is pre-existing; carry only custody and processing burdens required by the Foley brief.

- Selected flow: Client-supplied locked picture reference package
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_picture.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_picture`
- Sources: `unsd-cpc-foley-post`; `foleyfirst-cueing`

###### Delivered grid electricity for media preparation and cueing (`prep_power`)

Apply when grid-supplied. Meter picture ingest, playback, and spotting workstation and monitor activity. Reconcile devices shared with recording or edit so a common meter reading is partitioned only once.

- Selected flow: Delivered grid electricity for media preparation and cueing
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_prep.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_prep`
- Sources: `foleyfirst-cueing`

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

### Process: Prop preparation and studio Foley recording (`foley_stage`)

#### Inputs

##### Product flows

###### Delivered grid electricity for Foley performance and recording equipment (`stage_power`)

Use on grid supply. Meter the performance playback system, powered microphone chain, audio interface, capture computer and monitoring at the outlet or circuit. Include setup, tests, repeated takes and attributable standby; separately metered support follows its own ledger.

- Selected flow: Delivered grid electricity for Foley performance and recording equipment
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_stage.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_stage`
- Sources: `foley-craft-workflow`

###### Uncoated paper stock used as a Foley prop (`paper_prop`)

Include net mass of actual uncoated paper consumed to perform cues when used. Document unconsumed issue returns, wet or other grades separately, and the actual supplier and waste routes. Cue sheets printed for studio use are a separate activity if material.

- Selected flow: Uncoated paper stock used as a Foley prop
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_paper.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper`
- Sources: `foleyfirst-cueing`

###### Loose gravel supplied for a Foley walking surface (`gravel_bed_input`)

Use for actual loose gravel addition or wear replacement when measured. Allocate a retained mobile bed over evidenced uses; transfer retained fill back to stock. Separate other textures and actual quantity changes.

- Selected flow: Loose gravel supplied for a Foley walking surface
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_gravel.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_gravel`
- Sources: `foley-craft-workflow`

###### Purchased performed-and-recorded Foley cue group (`subcontracted_foley_group`)

Include only for an individually specified cue subset supplied by another studio in the same Foley commission. Verify contract scope, physical assets and delivery/transport coverage. Include subcontract workloads once, with an explicit missing entry if unavailable.

- Selected flow: Purchased performed-and-recorded Foley cue group
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_subtask.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_subtask`
- Sources: `foleyfirst-project`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

###### Separately collected used uncoated paper Foley prop (`used_paper_prop`)

If actually sorted as a distinct outbound stream, weigh net used prop paper and match its destination. Where transferred within a mixed load, treat that mixed stream as one measured route with paper fraction observations.

- Selected flow: Separately collected used uncoated paper Foley prop
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_paper_out.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper_out`
- Sources: `foleyfirst-cueing`

###### Removed gravel from an exhausted Foley surface (`spent_gravel_bed`)

Record net measured mass actually discarded after surface retirement. Intact recovered fill returned to the prop store is internal stock. Link actual collection/transport and treatment.

- Selected flow: Removed gravel from an exhausted Foley surface
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_gravel_out.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_gravel_out`
- Sources: `foley-craft-workflow`

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Picture-synchronized edit, review and handoff (`sync_edit_delivery`)

#### Inputs

##### Product flows

###### Delivered grid electricity for Foley editorial and QC (`edit_power`)

Use on grid supply. Meter or subdivide the editing computer, video playback, monitoring and conditional package export/check from actual projects. Capture unsuccessful edits and re-exports before closure. Do not add workload proxy energy to already metered wall draws.

- Selected flow: Delivered grid electricity for Foley editorial and QC
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_edit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_edit`
- Sources: `foleyfirst-editorial`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

###### Accepted synchronized Foley editorial service for one locked picture sequence (`accepted_foley_package`)

Count unique accepted editable package once with final revision, verified picture sync, openable linked media, cue scope and first successful handoff of the accepted version. Record both endpoints even if they occur in either order.

- Selected flow: Accepted synchronized Foley editorial service for one locked picture sequence
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_accepted`
- Sources: `foleyfirst-project`; `foleyfirst-editorial`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Project storage and transmission (`digital_services`)

#### Inputs

##### Product flows

###### Delivered grid electricity for local project storage (`local_storage_power`)

Include dedicated local storage and backup equipment not in workstation meters. If a shared NAS is used, allocate power by physically related occupancy and IO where useful, retaining measured idle allocation. Idle or copied data are not additional service items.

- Selected flow: Delivered grid electricity for local project storage
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_local_disk.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_local_disk`
- Sources: `itu-l1410-ict`

###### Purchased hosted storage for project audio and picture media (`hosted_foley_storage`)

Use for storage held outside the producing studio through the close of both endpoints. Use actual occupancy and retention through closure; include traceable replicas by provider convention. Link documented provider boundary and actual region rather than assigning a default kWh per byte. Scope any transfer embedded in the supplier inventory.

- Selected flow: Purchased hosted storage for project audio and picture media
- Flow property / unit: Data capacity over time / GB h
- Amount rule: Attributable quantity per reference flow from cp_cloud_store.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cloud_store`
- Sources: `itu-l1410-ict`

###### Purchased wide-area network transfer of project media (`wan_transfer`)

Track actual uploads and downloads attributable to intake, work, reviews, successful handoff and failed retries through closure. Remove duplicated logs of the same transfer along included legs and distinguish onsite LAN electricity, provider egress and endpoint coverage.

- Selected flow: Purchased wide-area network transfer of project media
- Flow property / unit: Transferred data volume / GB
- Amount rule: Attributable quantity per reference flow from cp_network.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_network`
- Sources: `itu-l1410-ict`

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

### Process: Studio infrastructure and reusable equipment (`shared_assets`)

#### Inputs

##### Product flows

###### Professional condenser microphone for Foley capture (`sound_mic`)

Use when actual condenser equipment is deployed. Attribute a compatible life share by use hours or sessions; check whether a purchased stage package already includes the same hardware. Link substitute hardware classes separately when used.

- Selected flow: Professional condenser microphone for Foley capture
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_mic.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mic`
- Sources: `foley-craft-workflow`; `itu-l1410-ict`

###### External digital audio interface for Foley recording (`audio_interface`)

Allocate actual installed interface use and maintenance over consistent service-life duty. Count an integrated interface only within the supplied device dataset unless separately replaced.

- Selected flow: External digital audio interface for Foley recording
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_interface.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_interface`
- Sources: `foley-craft-workflow`; `itu-l1410-ict`

###### Digital audio workstation computer (`workstation`)

Allocate actual computer lifetime by logged shared-duty or dedicated occupancy over life under the same basis. Link capture and edit use of one physical device by asset ID and count its bill of materials once.

- Selected flow: Digital audio workstation computer
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_daw.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_daw`
- Sources: `foleyfirst-editorial`; `itu-l1410-ict`

###### Local solid-state project storage drive (`local_disk`)

Use only for a separate SSD not already inside the workstation or purchased storage service. Attribute its life by physically meaningful recorded utilization, available capacity-hours or occupancy with a consistent denominator across recipients.

- Selected flow: Local solid-state project storage drive
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_disk_life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_disk_life`
- Sources: `itu-l1410-ict`

###### Reusable pair of Foley footwear (`paired_foley_shoes`)

Include the actual prop footwear as a use share by matched deployments over the pair life. Record material and reuse condition. Represent other durable props individually when significant; keep personal clothing outside unless specifically used as performance material.

- Selected flow: Reusable pair of Foley footwear
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_shoes.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_shoes`
- Sources: `foleyfirst-cueing`; `foley-craft-workflow`

###### Reusable cotton cloth prop for clothing Foley (`cotton_foley_cloth`)

Include only actual identified cotton cloth used as the sound-producing object, with documented composition and repeated use. Attribute the share over compatible deployments and track washing, loss or discard when observed. Personal workwear remains outside this row.

- Selected flow: Reusable cotton cloth prop for clothing Foley
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_cloth.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cloth`
- Sources: `foley-craft-workflow`; `pef-physical-allocation`

###### Reusable wooden Foley walking panel (`wood_foley_surface`)

Include the life share of a reusable removable wooden panel where used. Record its build and reuse; fixed acoustic stage construction or permanent flooring stays with the corresponding facility asset. Include separate replacement stock as actually used.

- Selected flow: Reusable wooden Foley walking panel
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_panel.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_panel`
- Sources: `foleyfirst-cueing`; `foley-craft-workflow`

###### Delivered grid electricity for Foley studio common operation (`room_grid_power`)

Allocate attributable studio lighting, fans, grid-supplied HVAC and shared support after removing separately measured project loads. Use physically relevant coverage, not sound file length. If another energy carrier is used, split it as its actual carrier.

- Selected flow: Delivered grid electricity for Foley studio common operation
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_room.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_room`
- Sources: `pef-physical-allocation`; `itu-l1410-ict`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

###### Mixed discarded Foley performance props (`mixed_foley_prop_waste`)

When props are transferred as one actual mixed dry waste stream, weigh it once and disclose material makeup and receiver. No separate output for its constituent paper or gravel unless separately transferred.

- Selected flow: Mixed discarded Foley performance props
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_mixed_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mixed_waste`
- Sources: `foley-craft-workflow`

###### Separately retired solid-state project storage drive (`retired_storage_drive`)

When replacement and retirement are separately in scope, record weighed retired SSD equipment and documented secure handling and recovery route. Do not count a second retirement if the background equipment dataset or a provider inventory includes it.

- Selected flow: Separately retired solid-state project storage drive
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_drive_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_drive_waste`
- Sources: `itu-l1410-ict`

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocate_commission | closed orders and shared jobs | Record the actual order, picture version, cue groups, issue resolution and acceptance. Directly attribute work, storage, transfer and props to the relevant commission. Same-scope replacement takes, unusable edits, re-exports and transfer retries remain part of that commission. If started eligible jobs fail terminally, attribute measured burdens to the compatible productive cohort reaching closure, using site, route, time and workload evidence. Keep jobs in progress and other products separate and reconcile carryovers. | foleyfirst-editorial, pef-physical-allocation |
| allocate_stage | stage, room energy and support | Divide independently metered capture and preparation first. Assign shared stage energy in compatible use intervals using active metered equipment operation or occupied stage time where similar measured loads support it. Allocate common climate service by the actual zones and HVAC operating periods with measured or validated related driver, such as conditioned area-hours for comparable zones. Keep idle/setup energy assigned consistently or disclose the measured remainder. | foley-craft-workflow, pef-physical-allocation |
| allocate_digital | shared workstations, storage and transfer | Subdivide accessible task measurements. For unsplit computing or shared IO use recorded active device time or measured operation dependency. For storage split operational and manufacturing allocations where warranted, using allocated capacity-time and validated IO for dynamic work. Assign network activity by traffic at the stated actual boundary and reconcile shared providers with any inclusive bundles. A meter already covering the task requires no additional workload energy for the same device. | itu-l1410-ict, pef-physical-allocation |
| allocate_asset_life | capture, edit and reusable stage equipment | Express the share of each actual asset or prop as project use divided by documented total lifetime use on a consistent driver. Separate serial/model and maintenance. Choose time, capacity-time or recorded uses by device/prop type and verify use coverage and asset attribution. Match life cycle profiles to the supplied bill of materials. Use observed life histories or documented scenarios with uncertainty rather than an assumed universal asset life. Account for production and end-of-life once. | itu-l1410-ict, pef-physical-allocation |
| allocate_physical_props | stage materials and waste | Specify only actual prop use and condition. Recognize borrowing/return, durable or re-used stock and consumed quantity as distinct events. Normal cue variants and unused takes do not create another product. Route discarded materials by actual receiver and avoid assumed avoided-product credits. | foleyfirst-cueing, foley-craft-workflow, pef-physical-allocation |
| allocate_components | contractor and commissioned deliveries | A separated subset purchased from another studio is an input to the whole accepted Foley service. Use the supplier inventory once where technically and geographically suitable. Segregate client's existing sound elements and any separate co-delivered service with physical activity records. Track dedicated materials and files at receipt, handover and discard without assigning the pre-existing source production again. | unsd-cpc-foley-post, foleyfirst-project, pef-physical-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Maintain linked intake, cue, recording, edit, resource and delivery records keyed by anonymized order, locked sequence version, and terminal package version. Close the cohort using both endpoints, and carry the linked meter, data and prop records of open jobs to their eventual closure. Supply measurement or justified proxy uncertainty and the matching supplier scope for actual out-of-house activities.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_picture` | `picture_intake` | Client-supplied locked picture reference package | version receipt and cue brief | Order, client authorized files, picture hash/version, locked runtime, frame rate, start timecode, group and exceptions | Reconcile delivery checksum and timeline or verify equivalent proxy, timebase and media permissions. Register actual receipt retries and any changed picture. | item | Per accepted source and revision | Receipt window through validated scope | Producing studio intake boundary | per reference flow | Approved commissioning brief, version/hash and cue map |
| `cp_prep` | `picture_intake` | Delivered grid electricity for media preparation and cueing | meter and workstation log | Branch, meter period, asset ID, preparation tasks, playback, marker edits, idle state | Measure intake and spotting activities at matched device or branch; reconcile overlap with capture and editorial. | kWh | Per meter window and brief | Validated order and preparation interval | Ingest and cueing workstations | per reference flow | Verified device boundaries, meter calibration and scope linkage |
| `cp_stage` | `foley_stage` | Delivered grid electricity for Foley performance and recording equipment | stage meter and take log | Asset chain, picture/cue IDs, take and setup durations, failures, allocation window and measured electricity | Meter the outlet or circuit through stage setup, takes, standby and transfer to edit. Where shared, record synchronized duty and distinguish separately metered facilities. | kWh | Per booking/take window | All required capture and correction windows with same locked cut | Actual Foley studio chain | per reference flow | Stage log, audio metadata and electricity reconciliation |
| `cp_paper` | `foley_stage` | Uncoated paper stock used as a Foley prop | prop issue and net weighing | Paper grade and lot, issued and returned mass, actual consumption and waste route | Weigh actual uncoated paper issued less intact returns. Cross-check material kept for reuse and resulting separate or mixed loads. | kg | Per prop batch | Study orders and associated inventory balances | Producer prop store and stage | per reference flow | Actual procurement, tare and issue-to-waste reconciliation |
| `cp_gravel` | `foley_stage` | Loose gravel supplied for a Foley walking surface | surface build and opening/closing stock | Surface ID, aggregate type, dry/as-used condition, net addition, returned fill and actual use counts | Use calibrated net weights of actual new or loss replacement material. Track retained stock separately from inputs counted through documented reuse. | kg | Per build/refill/reclaim event | Complete surface use and recreation cycle or explicit stock carryover | Representative loose gravel bed only | per reference flow | Procurement and tared balance with reuse counts |
| `cp_subtask` | `foley_stage` | Purchased performed-and-recorded Foley cue group | supplier order and activity scope | Vendor, cue group scope, delivered recordings, paid activity, coverage of site energy and delivery, omissions | Match contracted subtask ID and media manifest. Verify provider inventory support and overlap with lead studio electricity, transport and digital service. | item | Per subcontract group | Linked actual work through integrated closure | External Foley stage and covered delivery | per reference flow | Supplier receipts, acceptance scope and energy boundary proof |
| `cp_paper_out` | `foley_stage` | Separately collected used uncoated paper Foley prop | separate collection and tared mass | Stream ID, paper grade/condition, tare, net transfer and receiver | Weigh only actually isolated discarded paper transferred to the recipient. Reconcile unconsumed props and paper within separately weighed mixed waste. | kg | Per separate collection | Related receipt, holding and outward transfer dates | Separately handled studio prop paper | per reference flow | Actual weigh ticket and recipient route |
| `cp_gravel_out` | `foley_stage` | Removed gravel from an exhausted Foley surface | retired surface material and manifest | Surface ID, exhausted material split, reuse return, tare, net waste and treatment destination | Weigh only fill leaving reusable stock and delivered to waste. Compare against measured surface build and retirement and any material in mixed collection. | kg | Per retirement or replacement load | Study demand plus linked retirement evidence | Separately managed spent loose surface material | per reference flow | Final net mass and actual transport/treatment record |
| `cp_edit` | `sync_edit_delivery` | Delivered grid electricity for Foley editorial and QC | task and power logs | Machine and circuit, session/version, cue edits, QC exports, playback, metered runtime, rework and power | Measure idle and active intervals assigned to each actual edit/QC job. Track reused machines and failed exports in the next packet's provenance. | kWh | Per edit or QC session | All reviews and rework through both endpoints | Audio edit, preview and export equipment | per reference flow | Matched device log, export trace and calibrated power data |
| `cp_accepted` | `sync_edit_delivery` | Accepted synchronized Foley editorial service for one locked picture sequence | package manifest and acceptance register | Client commission, cue coverage, sequence version, timeline, technical format, package revision, accepted contents, acceptance and successful handoff dates | Inspect media relink/playback and cue timing against picture under contract, then bind the successful transfer and acceptance to the same version or prove identical accepted media. | item | Per transfer, review and final acceptance | From documented intake to joint closure, including reopened same-scope cases | Eligible one-sequence Foley editorial output | per reference flow | Handoff and acceptance records, track list, QC observations and hash |
| `cp_local_disk` | `digital_services` | Delivered grid electricity for local project storage | storage meter, occupancy and IO | Drive or NAS ID, powered periods, logically retained capacities, activity counts, meter scope and idle | Use meter-supported duty capture and actual occupancy/IO logs, compare against workstation and facility meters. Record local replication purpose. | kWh | Per storage measurement window | Before closure of acceptance and successful handoff | Actual local storage outside other meters | per reference flow | Meter boundaries, occupancy and read/write history and cut-off |
| `cp_cloud_store` | `digital_services` | Purchased hosted storage for project audio and picture media | tenant audit and supplier scope | Resource region, period, path ID, observed GB and hours, protection/replicas, count and internal transfer inclusions | Read timestamped tenant volumes and storage/retention records; follow provider replica and overhead accounting. Verify whether transfer and server life are inside the supplied inventory. | GB h | Per occupancy window or billed interval | Relevant verified inventories and actual end of both endpoints | Purchased storage territory and service partition | per reference flow | Meter/tenant evidence, region, supplier scope and retention record |
| `cp_network` | `digital_services` | Purchased wide-area network transfer of project media | managed traffic counters | Path and job, upload/download, timing, transmitted bytes, retry/handoff, sender-receiver overlap, covered provider services | Reconcile transfers by unique event and provider boundary. Count total attributable actual traffic including retries, documenting management overhead if inside the measured service. | GB | Per transfer and billed period | Ingress and completion through both endpoints | Actual network sections excluding a duplicate local WAN service | per reference flow | Traffic records, supplier inclusions and acceptance/drop results |
| `cp_mic` | `shared_assets` | Professional condenser microphone for Foley capture | equipment register and capture duty | Mic identity and technology, stage use and lifetime duty, repairs and phase retirement | Register microphone use by actual capture bookings, including tests. Document reference model and life use basis, even if the same units serve additional routes. | item | Per recording booking and asset review | Record duty history and estimate basis if not retired | Compatible microphone stock | per reference flow | Model/asset list, capture sheets and maintenance history |
| `cp_interface` | `shared_assets` | External digital audio interface for Foley recording | device inventory and meter links | Model and separate/integrated status, capture duties, lifetime duty, service and replacement | Log actual use with recording sessions and reconcile component boundaries against purchased recorder or stage equipment inventories. | item | Per capture window and service event | Tracked use and comparable total lifetime | Installed separate digital audio interfaces | per reference flow | Fixed asset source, maintenance and later disposal log |
| `cp_daw` | `shared_assets` | Digital audio workstation computer | computer duty and lifetime allocation | Asset serial, purpose, activity durations, allocation share, system lifetime and replacement | Reconcile studio take and edit workstation records to one asset inventory; assign actual compatible duty or measured utilization and check its life basis. | item | Per relevant task and replacement | Track operating shift and total life use windows | Locally used editing/capture machines | per reference flow | Asset serial, usage, service and acquisition histories |
| `cp_disk_life` | `shared_assets` | Local solid-state project storage drive | drive capacity and life history | Drive ID, capacity/time occupancy, allocation driver, writes where relevant, replacement and reuse | Log the standalone drive's capacity and project occupancy during its documented service life, and attribute any distinct lifetime wear driver without repeating storage operations. | item | Per capacity window and replacement | Operational storage span and lifetime history | Separate on-site SSD devices | per reference flow | Lifecycle profile, measured occupancy and replacement records |
| `cp_shoes` | `shared_assets` | Reusable pair of Foley footwear | reusable prop inventory and duty | Pair ID, material, scenes/use times, rental/owned status, reuse count, lifetime or retirement | Use the paired footwear register linked to actual cue records and track issue/return and retirement separately. | item | Per deployment and prop replacement | Uses through matching pair lifetime or scenario | Actual Foley prop footwear | per reference flow | Prop log, reuse data, purchase or rental scope and disposal |
| `cp_cloth` | `shared_assets` | Reusable cotton cloth prop for clothing Foley | identified textile prop and repeat use | Prop ID, actual fabric composition, recordings using it, washes, retirements and lifetime uses | Link the cotton prop registration to each actual cue group. Track cleaned, re-used and retired stock apart from any single-use fabric. | item | Per issue and textile batch review | Observed successive deployments and compatible life or scenario | Cotton cloth used as a sound prop | per reference flow | Composition proof, cue sheets and reuse/retirement log |
| `cp_panel` | `shared_assets` | Reusable wooden Foley walking panel | equipment build bill and use log | Panel ID, build type/material, redeployments, lifetime deployments, repairs and end of life | Track actual removable surface deployments and replacements. Keep permanent facility flooring and one-time build supplies in matched separate accounts. | item | Per session/panel cycle and maintenance | Panel life evidence includes all use routes | Reusable timber panel not already in studio asset | per reference flow | Panel bill, actual deployment counts and treatment |
| `cp_room` | `shared_assets` | Delivered grid electricity for Foley studio common operation | building meters and submeter balance | Zone, room occupancy, conditioning hours, electrical demand and coincident demands | Reconcile common utilities with all measured branch loads. Use documented physical attribution to the served studio portion, separating other services and any material unassigned demand. | kWh | Per bill cycle and site observations | Include coincident idle and occupied stages | Shared systems at same studio location | per reference flow | Main meter, zone maps and actual measured basis |
| `cp_mixed_waste` | `shared_assets` | Mixed discarded Foley performance props | mixed material disposal and weighing | Container, included constituents, net mass, tare, receiver and rejected fractions | Record net mass and actual carrier/receiving pathway for inseparable mixed stream once. Check any sorted constituents against separate measured transfers. | kg | Per mixed waste manifest | Actual job waste, even when collected after digital closure | Documented mixed prop stream from fixed studio | per reference flow | Disposal slips and specimen composition check |
| `cp_drive_waste` | `shared_assets` | Separately retired solid-state project storage drive | retirement and authorized handling | Asset ID, net mass, secure custody/erasure record if applicable, actual receiver, upstream overlap | Match weighed retirement to the project allocation and real service handling delivered. Omit duplicate embedded capital end-of-life inventory. | kg | Per asset retirement | Full linked asset service and retirement record | Separately transferred solid-state media | per reference flow | Asset history, receiver record and supplier scope |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_closed_packages | accepted_foley_package | Let N be the number of unique eligible commissioning units for which acceptance and successful first handoff are recorded for the same locked sequence and accepted revision. A hotfix required by the original brief stays on the same unit. N must be positive and finite. | Closure ledger, locked versions, cue coverage and approved handoff | N accepted service items | foleyfirst-project, foleyfirst-editorial |
| normalize_foley_exchange | all inventory rows | Divide each attributed non-reference exchange total by N for the closed comparable cohort. The numerator contains direct physical quantities and verified allocated shares plus compatible failed or aborted work attributable to these outputs. Do not move observed quantities between unmatched periods or projects. | Recorded direct quantities, allocation shares, failure ledger, carry-ins and N | Actual quantity per reference flow | pef-physical-allocation |
| distribute_shared | prep_power, stage_power, edit_power, local_storage_power, room_grid_power | Subtract directly subdivided measured activities from the common source total. Multiply the physically matched remaining load by eligible driver share over the sum of all simultaneous or sequential beneficiaries served by that load. Preserve separately disclosed unassigned balances and maintain measured conservation. | Meter window, loads already direct, physical use drivers for all services | Attributed utility loads before normalization | pef-physical-allocation, itu-l1410-ict |
| size_digital_services | local_storage_power, hosted_foley_storage, wan_transfer | For external storage sum occupied GB multiplied by the corresponding hours of retention for each eligible data population per provider convention. For transfer sum actual measured GB of legally accessible scoped paths and transfer attempts, removing duplicate accounting per included network segment. Use these observed quantities as inventory drivers only over their documented scope. | Media and copy custody, billed time/size, traffic and transfer inclusions | Scoped storage occupancy and WAN transfer quantities | itu-l1410-ict |
| lifetime_share | sound_mic, audio_interface, workstation, local_disk, paired_foley_shoes, cotton_foley_cloth, wood_foley_surface | For each serialized asset or prop divide eligible recorded duty by total evidenced stable lifetime duty using the same units and definition. Apply shares to a technically compatible bill and service inventory to include manufacture and end-of-life once. Divide attributable equivalent units by N. | Asset/service inventory, actual duty per eligible project, useful life in matching duty, N | Asset equivalents per reference flow | itu-l1410-ict, pef-physical-allocation |
| reconcile_props | paper_prop, gravel_bed_input, used_paper_prop, spent_gravel_bed, mixed_foley_prop_waste | Reconcile opening stock plus delivered material against ending stock, measured outbound material and other documented physical losses or use. Convert counts only with tested item weights. Distinguish the measured original disposal event from fraction estimates and allocated burden shares. | Tared issue/return, component observation, compatible moisture basis and treatment receipts | Multiple non-overlapping actual waste and reuse routes | foleyfirst-cueing, foley-craft-workflow |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_picture_lock | input and output | Use the actual lock, or an equivalence-proven proxy with unchanged picture timing. Log cue groups, deliberate gaps and sync tolerance observations and version changes. | Authorized brief or contract, version hashes, cue and linked session manifest |
| quality_technical | delivered editorial package | Verify the editable session and links on compatible playback and test the required timeline, media formats, sample and channel settings, cue timing, intelligibility of ordinary detail and exclusion of guide tracks from the promised Foley. | Repeatable test, pass records and same-version client acceptance/handoff |
| quality_time | all foreground activities | Align actual equipment and room measurement windows, corrections, hosted copies, traffic and waste. Use positive, finite and same-basis physical allocation and life denominators with traceable inputs. | Cohort, meter, active/idle job, recycling and storage/provider ledgers |
| quality_material | props and capital | Document composition, supplier, replacement, maintenance, associated freight and endpoint. Add one atomic exchange per actual material flow (including additional prop textures, utility carrier, direct emissions, equipment or disposal) when significant. | Lot purchase and weights, use histories, outbound receipts and cut-off register |
| quality_provider | subcontract, storage, data and equipment supply | Assign measured, provider-linked, justified proxy, evidenced zero, inapplicable or missing states for each stage. Clearly expose any inaccessible vendor scope, missing factors, absence of matching identity or incomplete transfer coverage. Do not set an unobserved activity to zero. | Supplier boundaries and inventories, accounting reconciliation and sensitivity review |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_contract_and_scale | eligible service output | Reject the proposed output for an unspecified or mutable picture, a standalone capture, a mixed or delivered original master, or missing cue scope, version and editability evidence. Use positive accepted package count and declared project/cue length and technical basis. | unsd-cpc-foley-post, foleyfirst-project, foley-craft-workflow |
| verify_both_endpoints | accepted_foley_package, digital_services | Require independent presence and order/package links of acceptance and first successful handoff of accepted media. Confirm that rework, retries, opened/cancelled orders and producer copies/custody are accounted through the actual later endpoint; exclude subsequent post-closure archiving. | foleyfirst-editorial, itu-l1410-ict |
| verify_scene_and_media | picture_intake, foley_stage, sync_edit_delivery | Check same picture revision, verified timeline and guide handling, performed source/cue traceability, clear track grouping, no missing authorized links, and technical agreement compliance at handoff. Seek case review for overrun into changed picture scope or final mixing. | foleyfirst-cueing, foleyfirst-editorial, foley-craft-workflow |
| verify_no_duplicate_loads | digital_services, shared_assets | Check compatible meter and supplier coverage, allocation denominator including other beneficiaries, separately bundled services, life share and actual storage/transfer boundaries. Retain measured uncertainty and any unexplained remainder. | itu-l1410-ict, pef-physical-allocation |
| verify_material_routes | foley_stage, shared_assets | Check tared prop and equipment records and actual separate versus mixed routing, including reused materials, waste treaters and secure handling of retiring project storage when applicable. Record mass differences and relevant stock or loss evidence. | foley-craft-workflow, pef-physical-allocation |
| verify_comparability | normalized results | Compare equal contracted picture scope, cue coverage and timing, digital deliverable state, region, utility coverage and boundary, or explicitly document a sensitivity or qualified comparison. A minute of picture does not establish the same Foley workload. | foleyfirst-project, foleyfirst-cueing, pef-physical-allocation |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground commissioned Foley performance, recording and synchronized editorial delivery to locked picture |
| downstream_use | Model an equivalent client-specified Foley contribution to an audiovisual product as an upstream service |
| allowed_use | One closed compatible Foley package per specified live-action sequence with accepted synchronized editable media and traceable direct and shared inventories |
| excluded_use | Generic studio tracking, marketed sound originals, audio or audiovisual mix/master, unrelated soundtrack licensing, all post-production, broadcasting and distribution |
| required_metadata | Reference qualifiers, recorded studio and provider boundaries, measurements, assets, approved delivery and disclosed identity and evidence gaps |
| required_quality_disclosure | Lock and cue conditions, captures/retakes, usability and closure, meter and storage routes, life assumptions, unassigned loads and actual waste destination |
| update_trigger | Changed picture and deliverable, cue coverage, stage or asset route, digital boundary, physical allocation drivers or actual prop treatment |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-foley-post | official_guidance | United Nations Statistics Division CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF p. 524 (96137 and 96139) and pp. 521–522 (96111–96113). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Synchronized sound to picture and neighbouring classification boundaries. |
| foleyfirst-project | literature | Foley First, service homepage, FAQ on project charging, deliverable and partial cue coverage. https://foleyfirst.com/ | Actual commercial recording and editorial delivery offer, separate editable sessions and contracted cue groups. No case quantities used as defaults. |
| foleyfirst-cueing | literature | Foley First, How To Cue a Foley Session, 16 July 2021, “Surfaces”, “Characters” and “Spotting Props”. https://foleyfirst.com/blog/how-to-cue-a-foley-session/ | Firsthand cueing routine, physical playing surfaces and props. Actual quantities and inventory belong to the project's records. |
| foleyfirst-editorial | literature | Foley First, The Ultimate Guide for Beginner Foley Editors. Part 2, 28 August 2021, “Working with phases”, “Working with takes”, “Checking” and “Delivery”. https://foleyfirst.com/blog/the-ultimate-guide-for-beginner-foley-editors-part-2/ | Firsthand edit and alternative take selection, playback review and editable handoff. |
| foley-craft-workflow | literature | Lúcia Carvalho, Foley Craft Studio, How Is Foley Recorded?, 7 October 2026, steps 2–8. https://journal.foleycraftstudio.com/how-is-foley-recorded/ | Independent studio account of sound-to-picture cueing, prop and recording surface choice, microphone capture, retakes, alignment and organised tracks for downstream mixing. No technical default rates. |
| itu-l1410-ict | standard | ITU-T L.1410 (11/2024), §§7.1.5, 7.2.3.5 and 7.3.3.9, PDF pp. 31, 45 and 59 (printed pp. 19, 33 and 47). https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Equipment life, ICT service boundary and network/data-centre allocation principles. Site measurements and provider-specific datasets remain required. |
| pef-physical-allocation | method_factor | European Commission Recommendation (EU) 2021/2279, corrected consolidated text, Annex I §4.5, PDF pp. 87–88. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Allocation hierarchy, first subdivision and then a documented physical relationship where needed. |
