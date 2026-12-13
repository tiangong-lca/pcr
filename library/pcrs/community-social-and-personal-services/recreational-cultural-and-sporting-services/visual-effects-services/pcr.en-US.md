---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.visual-effects-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Digital chroma-key compositing of a supplied live-action shot

## 1. Scope and Applicability

This PCR covers a commissioned visual-effects service after principal photography. The provider prepares and keys one supplied live-action foreground plate shot against a green or blue screen, uses an alpha matte to integrate it with one already supplied background image or flat image sequence, and renders and delivers one accepted combined shot. An eligible job uses local interactive compositing and provider-controlled local rendering. Separate render nodes on the provider's metered site qualify when linked to the job. Inputs and final images are exchanged digitally. The client supplies both plates in usable form or accepts a documented resupply. Shot-specific masking, marker removal, despill, tracked alignment and colour, focus or grain matching are included where this integration requires them.

In a first-person account for No Time To Die shot 56 at Framestore, Andrea Geremia records keying, despill, integration of a matte painting and footage with the plate, and artifact correction. Daniel J. Lee demonstrates foreground extraction, core and edge mattes, selective despill, background integration and self-QC for a green-screen shot. These accounts evidence technical tasks, without establishing the complete supply, delivery or measured resource boundary of either example. Foundry documentation supports a node-based key, over composite and render-to-file path. Require order and actual workflow evidence for this narrower service. Sources: `geremia-shot`; `lee-keying`; `foundry-key`; `foundry-merge`; `foundry-write`.

Frozen CPC 3.0 subclass 96134 covers visual effects introduced after principal photography, including other digital and optical work. This PCR excludes shooting and on-set effects, editorial cutting and conform (96131), grade-only colour correction and digital restoration (96133), creating original animation (96135) or generating new CG backgrounds, captioning/titles (96136), sound (96137), standalone transfer and duplication of masters (96132), and distribution (96140). A pre-existing rendered background may be used as a flat input; generating or re-rendering its 3D scene is outside the service. Keying alone, general multisource/deep image compositing, whole-sequence grading, and externally hosted compute/rendering are also outside this version. Source: `unsd-96134`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.visual-effects-services |
| classification_refs | CPC 3.0 96134, narrower. Post-photography digital visual-effects work on a supplied live-action shot. |
| covered_products | Commissioned chroma-key separation and integration of one supplied foreground plate over one supplied background, with a locally rendered accepted composite delivered digitally. |
| excluded_products | Photography and on-set effects; new CGI, original animation and background manufacture; stand-alone editorial or grading; deep/multi-element shots; hosted compute; archive, release mastering and distribution. |
| representative_product | An accepted green-screen actor shot with a supplied replacement background image sequence, selectively despilled, locally composited and delivered in the client's image-sequence specification. |
| production_route | Verify ingest and shot specification → prepare and extract keyed matte → align and merge into supplied background → review and revise → render, validate, deliver and obtain approval. |
| market_state | One client-accepted composite shot and its usable matching files, with confirmed receipt for the approved version at the declared receiving endpoint. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Commissioned digital composite of the declared shot ID and required versions of its deliverable files. |
| How much | One accepted shot scoped by editorial frame range and any contracted handles. State output resolution, timebase, frame count and delivered channels separately. |
| How well | Confirm the approved foreground/background integration across the shot and its required handles. Inspect edge and motion stability, spill, transparency, retained fine detail and matching of the supplied plate and background under the agreed display transform. Verify frame IDs and count, file readability, channel and colour encoding, and agreed format. Link the approval and usable receipt to the same version. |
| How long or cycle | Intake to the later of usable delivery and documented acceptance of its exact version. Track contract-required handover support performed before closure. Further storage or use by the receiving client is outside this gate. |
| reference_flow_link | `accepted_composite` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted commissioned chroma-key composite shot |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Site and period; unique shot and client specification; foreground and background IDs and provenance; ordered frame range and handles and timebase; resolution and output channels; input and working and output colour spaces and review display transform; matte and edge acceptance; attempt and render and approved version logs; usable delivery point and date; review and storage boundary; utility and transfer and asset allocation. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_completed` | reference service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count the unique commissioned shot ID once when release and actual client acceptance are evidenced for the same version. Frame files, handles, passes, matte exports, revisions, redundant files and transfer copies are supporting work. |
| `technical_extent` | frame sequence and render workload | Number of frames and time | frame; s; h | Record ordered frames, distinct rendered frames by attempt, required handles and any explicit gaps. Continuous inclusive range a through b has b − a + 1 frames. For a constant timebase, duration is frames divided by the exact frames-per-second ratio. Distinguish attempted render-frame events and wall clock or device-hours from final frame counts. |
| `electrical_basis` | site electricity | Energy | kWh | Use integrated metered energy or measured load and time. Separate circuits, phases, actual sites and utilities. If using power records in watts and intervals in hours, sum W × h / 1,000. CPU/GPU hours, installed wattage, throughput and exported bytes do not establish electricity without a measured mapping. |
| `data_bases` | supplied, cached and delivered assets and external transfer | Data volume and capacity time | GB; GB·h | Use decimal GB = bytes / 1,000,000,000. Use actual endpoint traffic including real retries for network attribution and actual occupied storage times for storage. Separate local replicas, temporary renders and provider copies with their own duration and physical boundaries. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Client supplies a licensed live-action green/blue-screen plate, one already finished background image or sequence, and an identifiable shot brief and handover specification. |
| starting_condition_role | Establish custody, shot timing, source versions, expected appearance and compatibility. Prior creation of these separately supplied images does not enter this incremental service. |
| product_classification_scope | Commissioned digital post-photography replacement of the screen in one live-action shot using a supplied flat background. |
| recursive_input_rule | Link repeat keys, revisions, restarts, renders, QC, uploads and in-boundary working copies to the related shot. A distinct new commissioning scope requires a new identified order; extra versions of the same contracted shot do not create output. |
| upstream_dataset_requirement | Link attributable electricity, physical endpoint equipment and ICT services with matching location, time, boundary, asset configuration and actual service mode. Link retirements to the actual recovery and disposal where counted separately. |
| disclosure | State client endpoint, included transfers and storage cuts, facility and render configuration, effective technical specification, accepted version, retry and cancellation allocation, and provider coverage plus known omissions. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `bounded_source_to_comp` | supplied imagery through composite preparation | Include copies and verification by the service, preprocessing, alignment, edge and core matte work, screen-spill cleanup, premultiplication as appropriate, blending and local look matching needed to integrate the single shot. Verify input and working transfer functions to avoid mismatched alpha operations or colour management. Exclude client asset creation and work outside the contracted image integration. | `unsd-96134`; `geremia-shot`; `lee-keying`; `foundry-key`; `foundry-merge` |
| `approved_render_gate` | review, rendering, QC and transfer | Include review proxies, failed and full or partial repeat renders, file-based verification, provider-controlled digital transfer and working/backup storage through declared closure. Confirm delivery against the final frame and version manifest and receiving acceptance. Separate optional client archive or distribution after that gate. | `lee-keying`; `foundry-write`; `itu-ict` |
| `meter_and_asset_cut` | operator utilities and service-supplied endpoints | Include direct electricity for workstations, displays, separate render nodes and storage or network devices, plus evidenced facility cooling or lighting and asset life activities and actual retirement treatment. Allocate shared work by causation. For any external hosted transfer or review portal service include evidenced contracted activities, geography and inventory coverage. A bundled service may replace components documented as included. Internal energy already represented by direct metering or inside a provider inventory is counted once. | `itu-ict` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `ingest` | Plate receipt and shot preparation | required | Verify both input plates and actual brief; include copies, checks and failure recovery. | source custody | per reference flow |
| `composite` | Matte extraction and background integration | required | Key the approved plate; refine alpha, despill and integrate with the supplied background. | image transformation | per reference flow |
| `output` | Local render, acceptance and digital handover | required | Track review and final jobs, technical checks, receipt and matching approval. | reference service delivery | per reference flow |
| `support` | Local facility, equipment and external digital services | required | Attribute actual shared loads and asset use; external transfer/storage only with real activity and verified scopes. | enabling technology and retirement | per reference flow |

The inventory distinguishes custody inputs from equipment or utility purchases. In a subdivided model link in-process digital transfers by shot and version. In an aggregate model track them internally. Split any added material exchange by actual identity and give it a matching quantity protocol.

### Process: Plate receipt and shot preparation (`ingest`)

#### Inputs

##### Product flows

###### Supplied live-action chroma-key foreground plate (`supplied_foreground_plate`)

Track the received plate and replacements by version, files, frame range and permission. Custody of the existing source is separate from procurement of equipment or the production of that plate.

- Selected flow: Supplied live-action chroma-key foreground plate
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_shot_ingest`
- Sources: `unsd-96134`; `lee-keying`

###### Supplied flat background image or sequence (`supplied_background_plate`)

Count the one background plate identity associated with the target shot. Confirm usable files and no in-scope creation of its 3D scene. Versioned resubmissions and copies are tracked as activity.

- Selected flow: Supplied flat background image or sequence
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_shot_ingest`
- Sources: `geremia-shot`; `lee-keying`

###### Grid electricity for local plate ingest and preparation (`intake_electricity`)

Assign copying, validation, actual conversion and initial proxy preparation by equipment/time. Remove any component already included in a phase or support meter on the same circuit.

- Selected flow: Grid electricity for local plate ingest and preparation
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy_ingest`
- Sources: `foundry-merge`; `itu-ict`

#### Outputs

### Process: Matte extraction and background integration (`composite`)

#### Inputs

##### Product flows

###### Grid electricity for local matte and compositing workstations (`artist_electricity`)

Meter interactive workstation and display duty for tests, frame previews, edge work, despill, tracking and integration. Record distinct device/time coverage and attribute preview or review where the device genuinely runs.

- Selected flow: Grid electricity for local matte and compositing workstations
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy_composite`
- Sources: `lee-keying`; `itu-ict`

#### Outputs

### Process: Local render, acceptance and digital handover (`output`)

#### Inputs

##### Product flows

###### Grid electricity for local shot rendering (`render_electricity`)

Bind actual device/site energy to preview and final render jobs, including reuse, cache hits, aborts and partial retries. If the artist machine performs rendering, split distinct time or workload and reconcile its meter once.

- Selected flow: Grid electricity for local shot rendering
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy_output`
- Sources: `foundry-write`; `itu-ict`

###### Grid electricity for technical QC and digital turnover (`qc_handoff_electricity`)

Record electricity for opening final files, checking specification, operator QC and endpoint handoff. Separate energy already measured for renders, local storage/network nodes and external providers.

- Selected flow: Grid electricity for technical QC and digital turnover
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy_output`
- Sources: `foundry-write`; `itu-ict`

#### Outputs

##### Product flows

###### Accepted commissioned chroma-key composite shot (`accepted_composite`)

One actual accepted and usable shot for the same delivered version. Multiple files, handles, optional alpha, repeated delivery or multiple review notes do not multiply the output.

- Selected flow: Accepted commissioned chroma-key composite shot
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `generic`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_shot_output`
- Sources: `unsd-96134`; `geremia-shot`; `foundry-write`

### Process: Local facility, equipment and external digital services (`support`)

#### Inputs

##### Product flows

###### Attributable fixed-network data transfer service (`network_transfer_service`)

Identify the contracted route and provider geography; measure actual path endpoint traffic for ingest, approved review and final delivery including service-caused retries. Use compatible provider/supplier scope. Do not add endpoint energy already represented or duplicate traffic at two ends.

- Selected flow: Attributable fixed-network data transfer service
- Flow property / unit: Data volume / GB
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_data`
- Sources: `itu-ict`

###### External portal working-file storage service (`portal_storage_service`)

When contracted before closure, allocate actual occupied capacity and time for the review or delivery workspace and its evidenced provider copy scope. Do not also add components included in a documented composite hosted service. Client archive is outside the gate.

- Selected flow: External portal working-file storage service
- Flow property / unit: Capacity time / GB·h
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_data`
- Sources: `itu-ict`

###### Grid electricity for local storage and network support (`local_storage_power`)

Use actual local storage/network meters and reconcile load against peak activity and service periods. Apply split drivers only where measured. Components inside a workstation meter are already covered there.

- Selected flow: Grid electricity for local storage and network support
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy_support`
- Sources: `itu-ict`

###### Grid electricity for local equipment-room cooling (`cooling_power`)

Use attributed local cooling only when part of the facility route. Use measured circuit energy or a measured causal heat/cooling driver by period and user. Facility totals are not added to the included IT energy.

- Selected flow: Grid electricity for local equipment-room cooling
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy_support`
- Sources: `itu-ict`

###### Grid electricity for local operator-room lighting (`lighting_power`)

Record the applicable room scope and measured or physically attributed electricity. Use occupied area-hours only where they drive an identified separate light load.

- Selected flow: Grid electricity for local operator-room lighting
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy_support`
- Sources: `itu-ict`

###### Installed compositing workstation equipment share (`composite_workstation`)

Use actual configured assets and attributable activity over total lifetime. Do not independently count an integrated GPU, drive or installed display included in the chosen upstream system.

- Selected flow: Installed compositing workstation equipment share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict`

###### Installed reference review display equipment share (`review_display`)

Use a physically distinct display and its whole-life duty with matching configuration. Omit this share if already included in a complete equipment system.

- Selected flow: Installed reference review display equipment share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict`

###### Installed local render node equipment share (`render_node`)

Use only physically separate local render nodes. Separate system scope from the workstation and shared facility. Attribute full-node drives and memory only once.

- Selected flow: Installed local render node equipment share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `foundry-write`; `itu-ict`

###### Installed local shared image storage appliance share (`local_storage_equipment`)

For a distinct physical storage appliance use installed configuration and evidenced total lifetime contribution. Allocate by occupied capacity-time or separately demonstrated I/O activity appropriate to assigned burden, including actual mirrors and all users.

- Selected flow: Installed local shared image storage appliance share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict`

#### Outputs

##### Waste flows

###### Retired stand-alone solid-state drive from local render or cache (`retired_render_storage`)

If separately removed and managed, record actual drive mass and retirement destination, not the stored data size. Link recovery or disposal once outside a supplier inventory only where it excludes this end-of-life stage.

- Selected flow: Retired stand-alone solid-state drive from local render or cache
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict`

###### Retired local compositing workstation destined for electronics treatment (`retired_workstation`)

Measure the retired system net of separately handled parts. Reconcile custody and actual disposal or reuse. Attribute retirement to its lifetime users without adding a second treatment when covered by the selected asset inventory.

- Selected flow: Retired local compositing workstation destined for electronics treatment
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `split_activity_and_power` | shared processing and facilities | Subdivide by shot-linked workstation user events, measured circuits and render-node runs first. Assign simultaneous renders by direct job energy or incremental workload and measured resource time, with a justified allocation of shared base load and no overlap of CPU/GPU device boundary. Assign remaining cooling by measured equipment heat or cooling demand and lighting by causal occupied area/time. Reconcile to the whole matched interval for every load, including concurrent unrelated work and eligible idle. Billing, theoretical capacity and equal per-shot division do not replace physical evidence. | `foundry-write`; `itu-ict` |
| `rework_and_unfinished` | retries, abandoned tasks, accepted versions and shared media | Follow attempts, local previews and failed/dropped jobs through completion or cancellation by shot and version; count accepted versions only once per unique commissioned shot. Rework and retries stay with their affected shot. Attribute abandoned attempts of this route to the documented eligible closed cohort, even if the client never approves them. Track opening and closing work in progress and carry its accrued burden once into the correct closure cohort. Shared file replicas or reusable mattes are internal work. Allocate measured shared activity if actually reused without an avoided-product credit. | `lee-keying`; `foundry-write`; `itu-ict` |
| `asset_use_share` | ICT equipment and retirement | Allocate manufacture, installation, standalone replacements and retirement for each actual asset by one consistent whole-life driver per attributable inventory component. Use measured active use and justified standby for workstations, displays or render nodes, and actual occupied capacity-time or demonstrated I/O activity for independent storage, when causal for the included burden. Include all users, prior periods, current and evidenced remaining use. Keep nonoverlapping device boundaries and periods and close lifetime user shares to one at retirement. If an upstream inventory embeds electricity, remove compatible overlap or use separable upstream stages. Apply actual retirement separately only if that stage is outside the selected asset inventory. | `itu-ict` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_shot_ingest` | ingest | supplied_foreground_plate; supplied_background_plate | Source plate custody and shot brief | Shot and source IDs, regions and frame range, source versions and permissions, receipt and usable source checks | Reconcile each received foreground and background asset to the shot brief and retain revised/replaced version lineage. Use asset IDs to link the subsequent composite and keep receipt independent of final acceptance. | item; frame | Record each plate receipt, replacement and usable-source check. | From initial plate receipt through preparation of both sources for the shot; retain any subsequent replacements or exceptions before usable delivery and matching approval, or cancellation. | Client sending endpoint and actual operator/provider intake and verification systems for foreground and background plates. | per reference flow | Shot brief and scope, authorization and versioned custody manifest with plate hashes, frame ranges and checked exceptions; dated receipt and usable-source check at the intake endpoint. |
| `cp_shot_composite` | composite | Shot version, actual composition and retry checks before rendering | Composition version and rework log | Shot and source versions, mask/key decisions, frame ranges, actual composition attempts, revisions, retries and internal check status | Link each assembly to the actual source versions and trace revisions, set-aside attempts and the approved working composition passed to render. Only final acceptance can count the reference output. | item; frame | Log each keying or compositing attempt, version, internal review and revision, including abandoned attempts. | From first keying through mask, edge, spill and integration checks, including reopened work after release, until the later of usable receipt and documented approval of the same version, or cancellation. | Actual compositor workstations and reference displays used for keying, integration and internal review. | per reference flow | Shot brief and version/frame audit linked to the two received plates; dated review and correction records identifying checked alpha, edge/motion and colour under the agreed display transform; internal sign-off on the version sent to render. |
| `cp_shot_output` | output | accepted_composite | Rendered shot delivery and acceptance ledger | Shot and composition version, rendered range and checksum, format/colour specs, QC/retake results, actual delivered copy and client acknowledgement | Match the approved composite to the actual rendered output, check delivery integrity and acceptance against the agreed range, and count the accepted shot once. Associate transfer and render retries without increasing output. | item; frame | Record each review or final render, validation, retake, transfer attempt and approval event. | From the first render or review export through the later of usable receipt and documented approval of the same version, or cancellation; retain render, correction and transfer attempts even when approval is absent. | Actual local render nodes and operator QC/export systems, the contracted transfer system when used, and the client's agreed receiving endpoint. | per reference flow | Render diagnostics and version/frame manifest covering the full required frame range and handles; agreed format, colour and channel QC and checksums; signed review or client approval and timestamped endpoint receipt/read check for the same version; retain rejected or aborted attempts. |
| `cp_energy_ingest` | ingest | intake_electricity | Stage equipment meter and activity log | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for plate ingestion, verification, file preparation and local endpoint equipment, standby and supplier boundary | Record actual electricity for plate ingestion, verification, file preparation and local endpoint equipment using meter differences or measured power integrated over compatible operating intervals. Match parent and interval IDs to other activities for closure; record this attributable branch once and exclude embedded provider loads. | kWh; W; h | Read each metered interval and log each plate transfer, verification or preparation task that it covers. | Match the shot cohort and site operating period to receipt, verification and preparation of both plates, including standby, parallel tasks and replacement or failed transfers before service closure. | Actual local ingest workstations, file preparation devices and transfer endpoint inputs or circuits at the operator sites involved in plate receipt. | per reference flow | Calibration records and synchronized meter traces linked to transfer, verification and work logs; document matched benchmark and validated estimation period if needed; reconcile cohort and residual loads to relevant bills or submeters with uncertainty. |
| `cp_energy_composite` | composite | artist_electricity | Stage equipment meter and activity log | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for artist workstation and display during actual keying and compositing, including retries, standby and supplier boundary | Record actual electricity for artist workstation and display during actual keying and compositing, including retries using meter differences or measured power integrated over compatible operating intervals. Match parent and interval IDs to other activities for closure; record this attributable branch once and exclude embedded provider loads. | kWh; W; h | Read meter intervals and log each keying, compositing or review session, including recomputation. | Cover keying and compositing for the matched shot and site operating period, including simultaneous jobs, idle time, stopped attempts and attributable reopened work after release, through the later of usable receipt and documented approval of the same version, or cancellation. | Artist workstation and reference display inputs at the actual compositing sites, retaining separate device boundaries where independently metered. | per reference flow | Calibration and synchronized measured-state traces matched to versioned session/review logs, including reopened work; reconcile by job, parent meter and interval with render and QC records so the same load is counted once. Preserve matched benchmark and model-period validation, concurrent and residual loads, and uncertainty. |
| `cp_energy_output` | output | render_electricity; qc_handoff_electricity | Stage equipment meter and activity log | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for render node and separate QC/export/handoff devices with measured job states, standby and supplier boundary | Record actual electricity for render node and separate QC/export/handoff devices with measured job states using meter differences or measured power integrated over compatible operating intervals. Match parent and interval IDs to other activities for closure; record this attributable branch once and exclude embedded provider loads. | kWh; W; h | Read each metered interval and capture each render, QC review, export and handoff event. | Cover the matched operating period from first review or render through usable delivery and approval, or cancellation; include partial, aborted and resubmitted renders, standby and any work between the two closure endpoints. | Actual local render nodes and separate reference display, QC, export and operator delivery endpoint inputs or their respective subcircuits. | per reference flow | Calibrated, synchronized power and job records with frame attempts, review/export and endpoint times; validated period and matched benchmark for estimates; reconcile distinct node and QC totals and residuals against parent meters and exclude compositing load already attributed for the same job and interval. Document uncertainty. |
| `cp_energy_support` | support | local_storage_power; cooling_power; lighting_power | Shared-site metering and load allocation | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for shared local storage, cooling and lighting, with disjoint auxiliary circuits, standby and supplier boundary | Measure shared local storage, cooling and lighting, with disjoint auxiliary circuits by circuit. Reconcile the parent and child intervals once; close all directly assigned stages, shared attributable loads, losses and unrelated uses to the parent. Exclude already included provider supply. | kWh; W; h | Read each metered circuit interval and log each storage occupancy, cooling or lighting duty interval used for physical attribution. | Cover shared loads for the matching closure cohort during the site operating period, from plate intake through both usable delivery and approval, or cancellation, including concurrent work and idle loads. | Actual site storage inputs, facility cooling and lighting circuits or zones and their common parent supply; identify disjoint auxiliary branches. | per reference flow | Calibrations and synchronized circuit totals matched to storage, cooling and occupancy logs; validate any estimate for the corresponding period; reconcile bills or submeters, all users, assigned loads and unexplained residuals with documented uncertainty. |
| `cp_data` | support | local working storage and externally supported transfer/storage | local and provider metering, transfer and retention logs | shot/version, byte basis, activity type, direction and matched endpoints, provider/region, duplicate path, timestamps and actual copies, compressed transport size, service coverage and overlapping components | Separate actual ingress, reviews, delivery, retries and temporary data. Sum unique observed traffic at one defined boundary per transfer path and integrate real occupancy over time. Confirm point-to-point and provider inventory boundaries and reconcile any bundled coverage. Keep working storage, endpoint transfers and contracted portal activity in a common shot and file-version ledger. Reconcile sender, receiver and provider records to one transfer and account for each retained copy as evidenced. | GB; GB·h | each transfer or occupancy interval | during the declared service gate; record later client data separately | endpoint systems and contracted external transfer or file storage | per reference flow | provider scope, logs and measured utilization with coverage and replication limits. |
| `cp_assets` | support | independent equipment supply, repair and retirement | installation, usage and waste acceptance logs | serial/model, asset configuration, repair history, actual and projected use, idle assignment, allocation driver per inventory component, all user/period share totals, joint system boundary, net retired mass and destination | Trace configuration and supplier system boundaries; use past logs, contemporaneous duty and evidenced remaining duty. Keep embedded parts and unique replacements distinct. Weigh or retain compatible documentation for retired parts and equipment actually sent to the declared treatment or known reuse. Attach the composition, render and review run records to the same persistent hardware and component IDs. Reconcile all-job allocation plus remaining use to the supported asset life. Count equipment, repair, parts and treatment only once across the asset, supplier and receiver records. | item; h; GB·h; kg | commission, duty periods, changes, retirement | complete actual or estimated service life by asset | actual distinct physical local asset and receiving retirement chain | per reference flow | asset register, supplier stage boundaries, matched life/repair records, waste and receiving documents. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `matched_service_normalization` | all inventory exchanges | Sum each allocated activity from a matched closure cohort and divide by its positive number of unique accepted shots. Count an approved and received version once even if both events occurred on different dates. Include assigned retries and failed or abandoned attempts. Move accumulated activity of open orders with their shot IDs across period boundaries and verify that closure retrieves it only once. | cp_shot_ingest; cp_shot_composite; cp_shot_output; matched stage activities; opening and closing jobs | Exchange in its own unit per reference flow | `geremia-shot`; `foundry-write`; `itu-ict` |
| `interval_energy` | overlapping electricity loads | For each measured time block start from an independent metered kWh total or integrate synchronized measured watts over hours and divide by 1,000. Allocate each parent boundary in full across foreground operations, unrelated uses and causally attributed idle; subtract independently accounted subcircuits only with a consistent parent boundary. Sum distinct allocated intervals before normalization. | cp_energy_ingest; cp_energy_composite; cp_energy_output; cp_energy_support; matched render/job states | kWh by role and site, with closure and uncertainty | `foundry-write`; `itu-ict` |
| `data_allocation` | digital transfer and storage | Divide bytes by 1,000,000,000 for decimal GB and multiply occupied GB by corresponding occupied hours for each storage interval. Sum nonoverlapping intervals, real required replicas, and actual transmission events separately, including retries. Quantify resource or treatment from a verified provider boundary and compatible inventory, not activity units alone. | cp_data; provider activity and inventory scope | separate GB and GB·h service inputs and overlap check | `itu-ict` |
| `lifetime_activity` | capital and electronics treatment | Multiply the compatible asset inventory or discrete asset quantity by attributable cohort driver divided by full-life driver across all services for the same asset. Apply a separately measured retirement quantity under the same compatible lifetime-share basis when excluded upstream. Keep past, current and remaining shares auditable, and close at retirement before final reconciliation. | cp_assets; cp_energy_ingest; cp_energy_composite; cp_energy_output; cp_energy_support; cp_data | attributable asset item share or disposal mass per study basis | `itu-ict` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `source_and_acceptance_trace` | applicability and output | Link original inputs, required ability to make a key, actual worked frame set, colour and channel metadata, version-specific QC, client acceptance and usable receipt. Keep evidence of cancelled, failed and in-progress tasks. No visual threshold is adopted outside the order and its recorded tests. | order and input manifest, compositor check, final technical validation and confirmed delivery. |
| `meter_and_provider_scope` | energy, transfer and storage | Establish measured or validated timing and equipment conditions. Document the actual provider service coverage, geography, data replication and dependencies. Disclose coverage and uncertainty where the model estimates remaining shares. | matched submeters and event logs, operations and service evidence, uncertainty, no duplicate interfaces. |
| `capital_reconciliation` | equipment and electronic waste | Use installed asset and actual receiving identities, whole-life scope, all users, nonoverlapping phases and a representative data boundary. Reconcile cumulative attribution and exclude duplicate operations and retirement. | supplier inventory scope, integrated/separate parts register, normalized shares, retirement records. |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_compositing_route` | applicability | Reject unsupported input/plate origin, missing chroma key or missing supplied background, full CG creation, externally hosted rendering, general multielement or deep-shot processes, editorial or grading-only outputs, and unverifiable job/phase boundaries. | `unsd-96134`; `geremia-shot`; `lee-keying`; `foundry-key`; `foundry-merge` |
| `validate_turnover` | quality and service output | Reject incomplete frame sequence or media, untested colour/format requirements, missing actual matched acceptance and usable receipt, and duplicate output of one shot by repeated versions. Compare only compatible route, effect/edge complexity, frame handles, technical extent, acceptance requirements and service boundary. | `lee-keying`; `foundry-write` |
| `validate_resource_closure` | energy, outsourced services, stocks and assets | Reject nonpositive reference denominator, unsupported assumptions based on device spec or traffic only, unidentified metering overlaps, missing opening/closing work, lost failed attempts, duplicated provider boundaries or full asset burdens assigned without complete driver reconciliation. Document material unquantified activity as incomplete. | `itu-ict`; `foundry-write` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Model commissioned single-shot chroma-key visual effects from supplied live-action and background image custody through verified acceptance and receipt. |
| allowed_use | Attributional inventory of an evidenced local composite/render route and agreed output, with compatible geography and upstream dataset coverage. |
| excluded_use | Generic per-frame emission factor, new CGI or photography, grading and editing services, long-term distribution or archive, and incomplete or unapproved versions as reference output. |
| required_metadata | Declared item, scope and technical qualifiers, matched approved/version delivery, project retries and period closure, energy and provider boundaries, installed asset activity and data quality. |
| required_quality_disclosure | Representativeness, exclusions and estimation ranges, data availability and privacy-preserving version evidence, lifetime uncertainty, source applicability and unidentified substantive activity. |
| update_trigger | Change to core capture inputs, plate route or effect complexity, output or handover specification, graph/compute boundaries, equipment/geography, or evidence for energy/ICT allocation. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-96134 | official_guidance | UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 523–524, subclasses 96131–96140. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Post-photography visual effects classification and adjacent editing, grading, animation, mastering and other service boundaries. |
| geremia-shot | literature | Andrea Geremia, Showreel Breakdown, Shot by Shot, Earlier breakdown, shot 56, No Time To Die, Framestore, accessed 10 December 2026. https://www.andreageremia.it/breakdown.html | First-person commercial-production shot credit for keying and despill, matte-painting/footage integration and curtain artifact correction. No contract, client custody, render route or measurements are given. |
| lee-keying | literature | Daniel J. Lee, Green Screen Keying, Objective through Finishing Touches, accessed 10 December 2026. https://danieljlee.com/green-screen.php | Technical example of preparation, edge/core matte, selective despill, integration and self-QC. Extra screen work described in the example does not define this scope and no inventory/default is adopted. |
| foundry-key | handbook | Foundry, Nuke 17.0 Reference Guide, Keylight, Usage and controls. https://learn.foundry.com/nuke/17.0/content/reference_guide/keyer_nodes/keylight.html | Documents tested screen matte and foreground, core/edge cleanup and spill processing controls. The methodology requires actual shot evidence and sets no values from the software defaults. |
| foundry-merge | handbook | Foundry, Nuke 15.1v4 Getting Started, Key Concepts, Images, Compositing and Rendering. https://learn.foundry.com/nuke/15.1v4/content/getting_started/meet_nuke/key_concepts.html | Supports reading images, distinct foreground/background inputs and use of the over operator in a node-based composite. |
| foundry-write | handbook | Foundry, Nuke User Guide, Output (Write) Nodes, Rendering Output and Render dialog, accessed 10 December 2026. https://learn.foundry.com/nuke/current/content/comp_environment/rendering/output_write_nodes.html | Supports format, output resolution, write/render range and engine mode as actual settings to record. Does not specify the case's configuration or energy. |
| itu-ict | standard | ITU-T Recommendation L.1410, November 2024, §§7.1.5, 7.2.3.5 and 7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT lifetime, applicable production/use/end-of-life boundaries and transparent allocation across ICT services. Study meters, actual equipment and provider boundaries still required; no intensity provided. |
