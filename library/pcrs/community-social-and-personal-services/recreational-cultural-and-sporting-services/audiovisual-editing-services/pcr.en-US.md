---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.audiovisual-editing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract picture editing of supplied documentary footage

## 1. Scope and Applicability

Apply to a separately commissioned picture-editing service for one declared documentary sequence assembled from client-provided digital live-action footage, typically synchronized interview and supporting footage. The editing provider organizes and selects shots, makes the assembly and revisions on a local nonlinear editing workstation, locks timing and shot order, and hands off the agreed relinkable timeline package and matching review picture. Existing production audio may remain synchronized for editorial checking. This route ends after both first successful handoff and authorized acceptance of the same package. Optional hosted project review and file transfer are included through that endpoint when used. [Sources: `unsd-cpc3-editing-2025`; `newdoc-picture-editorial`; `story-client-footage-case`; `adobe-ingest-proxy`; `adobe-xml-turnover`]

Exclude new filming and whole audiovisual programme production, completed-work transfers or duplication as the service, colour grade/restoration, VFX, animation, caption/titling, creative soundtrack editing/design or mix, and standalone compression or transcoding. These are distinct supplies even when combined in one project. Incidental proxies, temporary guide audio and the locked-cut reference render support picture editing. They are not independent output units. A paid deliverable is the completed editorial service at picture lock, not the final programme, release master, ownership or licence sale. [Sources: `unsd-cpc3-editing-2025`; `newdoc-picture-editorial`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.audiovisual-editing-services |
| classification_refs | CPC 3.0 96131 Audiovisual editing services; narrower contracted picture editorial |
| covered_products | Independent local nonlinear picture editing of client-supplied documentary footage to a verified accepted locked-cut package |
| excluded_products | Original filming/production, stand-alone transfers, copying, colour/restoration, effects, animation, captions, dedicated sound editing and separate encoding |
| representative_product | One authorized accepted and delivered cut with its relinkable timeline and matching reference picture |
| production_route | Inventory and ingest source → optional proxies and selects → assemble, review and recut → lock, relink-check and deliver |
| market_state | Completed contracted editorial handoff verified against declared approval and the received file version |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the picture-locked edited sequence, with a relinkable agreed timeline interchange or native project and an exact corresponding timecoded reference picture |
| How much | One accepted editorial service for one declared locked sequence scope |
| How well | Approved shot order and frame timing, correct media/timecode mapping, complete agreed tracks and handles where relevant, playable reference and a validated import/relink in the recipient's declared workflow |
| How long or cycle | From actual receipt of editable source to the later of first successful delivery and authorized acceptance; include processing, failed versions and storage or corrections between both endpoints |
| reference_flow_link | `accepted_picture_edit` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted contracted documentary picture edit |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | service and approved sequence ID; footage owner and permission scope; input media IDs and source timecodes; declared edited duration and sequence timebase; native and proxy formats and link state; revision and final lock version; reference export and timeline interchange; receiving system and relink test; actual first successful delivery and acceptance times; workstation and support sites and periods; hosted transfer and retention scope; shared equipment and service allocation |

Compare services only across comparable supplied coverage, edited duration, scope and revision/turnover requirements. Source clips, exports, approval cycles, duplicates, project files and media duration do not create additional completed services.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `unit_edit_output` | reference product | Number of items | item | Use cp_accept for one actual accepted locked sequence package. Only a separately contracted and accepted sequence qualifies as another service. |
| `unit_power` | editor and support electricity | Energy | kWh | Meter actual input or pair measured operating-state power with matched time. Convert kWh to MJ using 3.6 MJ/kWh if the linked supply requires it. |
| `unit_digital` | file transfer and hosted service | Data volume and data volume time | GB; GB·h | Declare decimal GB or convert GiB explicitly; maintain original, proxy, working cache, references, backup and provider replicas by scope and time. Do not use bytes or compute hours as energy. |
| `unit_timecode` | incoming media and cut | Time and order | frame; timecode | Retain source and sequence frame/clock basis, start timecode and drop-frame status and validate relink, duration and continuity without forcing fixed settings. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Contract, supplied existing footage and consent/use instructions are received for an editable documentary sequence |
| starting_condition_role | foreground_start |
| product_classification_scope | Creative shot selection, ordering and timing of supplied footage with a verified picture-lock editorial handoff |
| recursive_input_rule | Link pre-existing source assets by provenance; retain accountable upstream burdens when modelling the combined audiovisual product, with no repeated filming inventory in the isolated editorial increment |
| upstream_dataset_requirement | Match actual electricity sources, workstations, monitors, storage, review/transfer and other relevant provider inventories with geography, allocation and lifespan evidence |
| disclosure | Source rights and owner, editor/finisher boundary, versions and scope, capture exclusions, electricity and ICT/provider scope, actual lock/delivery/acceptance dates and outstanding evidence |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_ingest` | customer and supplied footage | Verify media identity, permission scope and source production stage. Trace actual transport or data transfer into local storage, copying, integrity checks, backup, proxy generation and logging. Include only new activities in the incremental editorial inventory. In a combined production model link the verified already-created source inventory once. Do not infer copyright clearance from technical access or treat an incurred permission fee as a physical inventory. | story-client-footage-case; adobe-ingest-proxy; eu-pef-annex-i |
| `boundary_edit` | sequence selection and revision | Account for actual assembly, rough/fine cuts, client/editor review, failed or superseded renders and corrections through the accepted sequence. Keep separate scopes for grading, effects, animation, captions, original soundtrack and release finishing. An incidental render or proxy serves the cut. | newdoc-picture-editorial; adobe-ingest-proxy; unsd-cpc3-editing-2025 |
| `boundary_handoff` | lock and closure | Lock and validate one agreed version with a compatible recipient handoff. Record initial successful receipt and authorized acceptance separately, and use the later of both timestamps. Include related work, storage, access, retry/re-export and review until both are complete. Archiving after closure and downstream finishing/distribution are separate service stages. | adobe-xml-turnover; story-client-footage-case |
| `boundary_ict` | local and provider activity | Trace local ingest/proxy/edit/render/verify and attributable display, storage, network endpoints and facility support. When hosted review/transfer is used, retain provider compute, occupancy and transport coverage and avoid duplication. Model applicable manufacturing, replacement and retirement of material equipment and any documented direct releases or source transport. | itu-ict-lca-2024; eu-pef-annex-i |

## 6. Process Inventory Structure

Use actual route-specific exchanges; ownership and provider scopes determine whether a linked supply already includes energy, infrastructure and disposal. Media traffic, backups and renders contribute activity without producing extra reference outputs. Screen additional distinct assets, carriers, transport, chemicals, backup power and any actual emissions rather than inventing quantities. Existing footage is tracked through custody and upstream provenance.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| ingest | Receive, inventory and prepare source footage | required | Actual supplied rights/media and any verified copies or proxies | foreground_production | per reference flow |
| cut | Assemble, revise and lock the picture | required | Local editorial computation, versions and checks | foreground_production | per reference flow |
| turnover | Verify interchange and hand off the accepted cut | required | Recipient compatibility, delivery and acceptance agree | foreground_production | per reference flow |
| support | Attribute durable equipment and infrastructure | required | Actual equipment and utilized linked provider scope | foreground_support | per reference flow |

### Process: Receive, inventory and prepare source footage (`ingest`)

#### Inputs

##### Product flows

###### Existing client-supplied documentary footage set (`supplied_footage`)

Identify the source corpus by file/clip IDs, permission and custody, including rejected unusable clips. The incremental edit does not newly produce the footage.

- Selected flow: Existing client-supplied documentary footage set
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_source`
- Sources: `adobe-ingest-proxy`

###### Grid electricity for source ingest and local proxies (`ingest_electricity`)

Meter data copying, checksum, local proxy and working storage during preparation. Retain failed copies and identify local endpoints.

- Selected flow: Grid electricity for source ingest and local proxies
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power_ingest`
- Sources: `adobe-ingest-proxy`

###### Physical media carriage by petrol light van (`source_courier`)

Use only when a matched petrol van physically transports source or delivery media. Verify whether the operation is already covered by a provider inventory or another service. Distinguish other modes/fuels and linked legs.

- Selected flow: Physical media carriage by petrol light van
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_logistics_ingest`
- Sources: `eu-pef-annex-i`

### Process: Assemble, revise and lock the picture (`cut`)

#### Inputs

##### Product flows

###### Grid electricity for picture edit and local revision renders (`cut_electricity`)

Track workstation, display and in-scope local device power while editing and rendering. Include capture-free playback, failed or duplicate iterations and actual shared idle allocation.

- Selected flow: Grid electricity for picture edit and local revision renders
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power_cut`
- Sources: `itu-ict-lca-2024`

### Process: Verify interchange and hand off the accepted cut (`turnover`)

#### Inputs

##### Product flows

###### Grid electricity for picture lock verification and turnover (`handoff_electricity`)

Measure actual import/relink testing, reference exports, local checks, storage and retries through the later of successful receipt and authorized acceptance. Meter only where not already included in the local edit-stage share.

- Selected flow: Grid electricity for picture lock verification and turnover
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power_turnover`
- Sources: `adobe-xml-turnover`

###### External SSD transferred with the editorial package (`delivery_ssd`)

Use only when actual physical media is supplied. Record one new item or a justified used-asset share; record actual ownership and separable packaging and transport.

- Selected flow: External SSD transferred with the editorial package
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_logistics_turnover`
- Sources: `eu-pef-annex-i`

#### Outputs

##### Product flows

###### Accepted contracted documentary picture edit (`accepted_picture_edit`)

An authorized accepted and delivered picture-locked editorial timeline and matching reference picture constitutes one service. Temporary versions, transfer copies and separately contracted specialist finishing remain distinct.

- Selected flow: Accepted contracted documentary picture edit
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_accept`
- Sources: `newdoc-picture-editorial`

### Process: Attribute durable equipment and infrastructure (`support`)

#### Inputs

##### Product flows

###### Fixed broadband audiovisual data transfer service (`network_transfer`)

Use actual transferred volume for the identified provider and endpoints, including retries up to closure. Avoid double-counting covered cloud transfer and network equipment.

- Selected flow: Fixed broadband audiovisual data transfer service
- Flow property / unit: Data volume / GB
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_data`
- Sources: `itu-ict-lca-2024`

###### Managed review video file storage service (`hosted_review_storage`)

Trace actual hosted volumes and residence time for review copies and provider-hosted working originals. Account for actual provider replication in its inventory, with clear local/host separation.

- Selected flow: Managed review video file storage service
- Flow property / unit: Capacity time / GB·h
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_data`
- Sources: `story-client-footage-case`

###### Hosted review-video preview transcode service (`hosted_review_compute`)

Record separately when it is a documented hosted preview workload of the editing review, with matched service and machine data. Shared accelerator routes need their own unit. Exclude an independently contracted final encoding service.

- Selected flow: Hosted review-video preview transcode service
- Flow property / unit: Processor time / CPU·h
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_data`
- Sources: `itu-ict-lca-2024`

###### Grid electricity for editing room lighting (`lighting_electricity`)

Include separately attributable measured lighting not already in stage meter totals. Allocate via traced zones and related sessions.

- Selected flow: Grid electricity for editing room lighting
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power_support`
- Sources: `eu-pef-annex-i`

###### Grid electricity for editing suite cooling (`cooling_electricity`)

Include separately attributable ventilation/cooling electricity based on actual thermal and facility scope. Separate any measured refrigerant release from purchased energy.

- Selected flow: Grid electricity for editing suite cooling
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power_support`
- Sources: `itu-ict-lca-2024`

###### Desktop nonlinear editing workstation (`editor_workstation`)

Link the installed or rented configuration using comparable active/idle assigned device-hours. Count components separately only where the parent equipment inventory does not already include them.

- Selected flow: Desktop nonlinear editing workstation
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict-lca-2024`

###### LCD picture editing monitor (`edit_monitor`)

Link the installed or rented configuration using actual operating display-hours and use. Count components separately only where the parent equipment inventory does not already include them.

- Selected flow: LCD picture editing monitor
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict-lca-2024`

###### Solid-state drive for local edit cache (`local_cache_ssd`)

Link the installed or rented configuration using supported storage capacity-time and read/write workload. Count components separately only where the parent equipment inventory does not already include them.

- Selected flow: Solid-state drive for local edit cache
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict-lca-2024`

###### External hard disk drive for editorial backups (`media_backup_hdd`)

Link the installed or rented configuration using supported occupancy-time and write activity for all uses. Count components separately only where the parent equipment inventory does not already include them.

- Selected flow: External hard disk drive for editorial backups
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict-lca-2024`

###### Fixed local-site broadband router (`site_router`)

Link the installed or rented configuration using recorded scoped active and shared occupancy time with justified physical driver. Count components separately only where the parent equipment inventory does not already include them.

- Selected flow: Fixed local-site broadband router
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict-lca-2024`

#### Outputs

##### Waste flows

###### Discarded solid-state drive from editorial storage (`retired_cache_ssd`)

Record the actual attributable retirement and real e-waste handling or defensible future path. A secure deletion or reused drive is not disposal. No second treatment if embodied asset inventory already includes it.

- Selected flow: Discarded solid-state drive from editorial storage
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_logistics_support`
- Sources: `eu-pef-annex-i`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_compute` | local editing and shared workspace | Subdivide power, runtimes and support by job before allocating. When shared, trace active/idle/standby using measured operating-state power and actual machine/device activity; use CPU/GPU records only where they match causal load. Reconcile editing, other work, idle and support to measured totals; separate zoned cooling/lighting and report material unallocated amounts. | itu-ict-lca-2024; eu-pef-annex-i |
| `allocate_storage` | media and hosted review | Separate local and hosted working data, proxies, review copies and backup. Use recorded attributable occupied capacity and retention time, read/write/transfer activity, and supported service or energy profiles. Check whether storage/transfer records already include replication, host processing, network or facility overhead. Allocate linked review playback once when part of contract; include material gaps and do not multiply bytes by a universal factor. | itu-ict-lca-2024; story-client-footage-case |
| `allocate_life` | actual equipment | Maintain persistent IDs and separate manufacture, repair, service and end-of-life boundaries. Allocate lifetime effects with physical workload such as comparable device-hours, storage capacity-time and validated active time with appropriate idle assignment. Include all jobs, other users, past and remaining life. Past and present attributed plus remainder must sum to 1; reconcile final realized cumulative shares to 1 at retirement and record justified sensitivity. Observation windows use their evidenced share only; never reset the asset. | itu-ict-lca-2024; eu-pef-annex-i |
| `allocate_output` | accepted cuts and reuse | Assign attributable rejected or repeated work, shared sources and actual support to the contracted scope, and retain cancelled jobs without output. Subdivide unrelated bundled service activities. Document distinct contractual outputs where present and reconcile residual physical activity. The same source footage and locked sequence inventory must not be entered again as new physical production simply because the reference or delivery form changes. | newdoc-picture-editorial; eu-pef-annex-i |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_source | ingest | supplied_footage | Custody and version manifest | media ID and hashes; owner/licence scope; format, duration and timecodes; transfer type; verified native/proxy mappings | Compare source IDs, scope and integrity; record copies, duplicates, missing files and permitted uses without publishing sensitive source content | item; GB; frame | every incoming batch and substitution | actual receipt through final verified linkage | client/editor file endpoints | per reference flow | source inventory, permission record and integrity check |
| cp_power_ingest | ingest | ingest_electricity | Stage equipment meter and activity log | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for source ingest, checksum and proxy generation equipment, standby and supplier boundary | Record actual electricity for source ingest, checksum and proxy generation equipment using meter differences or measured power integrated over compatible operating intervals. Match parent and interval IDs to other activities for closure; record this attributable branch once and exclude embedded provider loads. | kWh; W; h | Read each meter interval or log each discrete receipt, copy, checksum or proxy-generation task. | Cover first source receipt, repeated transfers and integrity checks, ingest backups and proxy or linkage corrections until verified; retain any further ingest work attributable before closure. | Actual editor ingest stations, local storage and proxy equipment inputs or their metered circuits; identify the associated site and electricity supply. | per reference flow | Calibration records for meters or power instruments; timestamped power traces matched to receipt, proxy and checksum logs; reconcile assigned ingest, standby and other loads to the parent total. |
| cp_power_cut | cut | cut_electricity | Stage equipment meter and activity log | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for editing workstation, display and project playback in actual cut states, standby and supplier boundary | Record actual electricity for editing workstation, display and project playback in actual cut states using meter differences or measured power integrated over compatible operating intervals. Match parent and interval IDs to other activities for closure; record this attributable branch once and exclude embedded provider loads. | kWh; W; h | Record each metered interval or work block for editing, playback or a draft export. | Cover assembly, rough and fine cuts, review, idle or standby and failed or superseded exports through lock, including corrective editing before receipt and acceptance close. | Actual editing workstations, their displays and project playback equipment or circuits at the editing facilities used for the job. | per reference flow | Calibrated power traces or measured operating-state profiles; sequence and task logs identifying review, idle, correction and export attempts; reconcile measured totals and job allocations. |
| cp_power_turnover | turnover | handoff_electricity | Stage equipment meter and activity log | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for QC playback, eligible export and delivery/verification equipment, standby and supplier boundary | Record actual electricity for QC playback, eligible export and delivery/verification equipment using meter differences or measured power integrated over compatible operating intervals. Match parent and interval IDs to other activities for closure; record this attributable branch once and exclude embedded provider loads. | kWh; W; h | Read each meter interval or log each compatibility check, eligible export, delivery or retry separately. | Cover lock verification, eligible exports, playback and delivery activity until both successful initial receipt and authorized acceptance, retaining re-export, storage and review between those recorded endpoints. | Editor-controlled QC playback, export and transfer endpoint inputs or circuits at the actual turnover sites; identify linked supply and included provider scope. | per reference flow | Calibration records and dated power traces; link to QC playback, export/retry logs and the receipt and acceptance records for the same version; close assigned totals to the shared meter where applicable. |
| cp_power_support | support | lighting_electricity; cooling_electricity | Shared-site metering and load allocation | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for shared premises lighting and cooling loads distinct from direct editing devices, standby and supplier boundary | Measure shared premises lighting and cooling loads distinct from direct editing devices by circuit. Reconcile the parent and child intervals once; close all directly assigned stages, shared attributable loads, losses and unrelated uses to the parent. Exclude already included provider supply. | kWh; W; h | Read each lighting or cooling meter interval and log each associated zone-use or operating-state interval used for allocation. | Cover attributable lighting and cooling from ingest through the later of the recipient's initial successful receipt of the locked cut and authorized acceptance of the same version, including standby, rework and operations between those endpoints. | Actual editing premises and shared lighting and cooling zones; record facility parent and relevant lighting and cooling circuit meters separately from device loads. | per reference flow | Calibration and interval traces for supply and branch meters; zoned occupancy and operating logs; reconcile stage, support, loss and unrelated shares against the common measured total and check the cutoff against matching-version receipt and acceptance records. |
| cp_data | support | local and hosted occupancy and transfer | Storage and portal activity | capacity and job path IDs; primary/proxy/render/cache bytes and occupancy time; provider replicas and coverage; upload/download and reattempt sizes; host region and compute work | Read job/source, provider storage, meter/transfer/compute logs. Trace occupied capacity/time and provider system boundary, recording whether indirect network/energy/hosting is already included Use one service-side ledger for local occupancy, inbound and outgoing transfers and temporary hosted work. Key copies by job, file version and endpoint, reconcile both ends to one transfer and distinguish provider electricity already included. | GB; GB·h; CPU·h | every transfer and status interval | Cover initial source receipt, review, transfer and temporary retention through the later of the recipient's initial successful receipt of the locked cut and authorized acceptance of the same version. | local storage and actual provider systems/endpoints | per reference flow | Time and region logs, provider and source scope and transfer deduplication; match the successful receipt and authorized acceptance records for the delivered version to verify the retention cutoff. |
| cp_assets | support | workstation, display, storage and network assets | Asset and end-of-life register | ID, installed configuration, all workloads, hours or capacity-time, manufacturing, repair, estimated/realized life, prior/current/remainder shares and retirements | Reuse persistent ID and verify actual drivers, full-life scope and real lifetime evidence; link maintenance and disposal separately where outside the upstream boundary | item; h; GB·h | each work period and asset event | actual full life or supported estimated life with reconciliation | local or provider assets used | per reference flow | asset register, matching supplier scope and share total |
| cp_accept | turnover | accepted_picture_edit | Approval, delivery and playback manifest | locked sequence/version; scope, duration, tracks, handles and hashes; expected recipient system; result/issue logs; acceptance authority/time; successful receipt/time | Check file checksum, import and relink against native sources, compare sample and critical cuts, exact runtime/timecodes and reference playback; log corrections until both endpoints | item; frame | each handoff or rejection | until receipt and acceptance of same successful version | editorial and recipient check endpoints | per reference flow | delivered file manifest, compatibility report and acceptance record |
| cp_logistics_ingest | ingest | source_courier | Shared physical-media vehicle transport ledger | Order, media/custody, trip and leg IDs; receipt, delivery, redelivery or related return; actual vehicle mode and fuel, loaded or empty status, distance, payload and provider inventory coverage | Use one vehicle ledger for source-media receipt and editorial delivery or redelivery. Match each actual leg to its order and media or custody IDs. For source_courier, attribute only legs of a matching petrol light van, including job-caused empty and return legs. Record other modes and fuels separately. Count each physical leg once across both stages, and exclude mileage already covered by a carrier inventory or another service. | vehicle-km; tonne-km; item | Record each actual physical-media receipt, delivery and redelivery leg and each related empty or return leg. | Cover transport from source-media dispatch through the later of initial successful receipt of the locked cut and authorized acceptance of the same version. Include attributable correction and redelivery within that window, and allocate any related return or empty leg triggered by those movements once, even if completed after closure. | Actual source dispatch and editor intake points, editor dispatch and recipient custody points, and the included transfer points and routes, including related empty or return routes. | per reference flow | Match order and media custody records to dispatch and recipient receipts, including failed attempts. Verify leg IDs, distances, mode/fuel, load and related return or empty legs against trip or carrier records, and reconcile the operator and provider inventories to one vehicle entry per physical leg. |
| cp_logistics_turnover | turnover | delivery_ssd | Turnover SSD handoff ledger | Order, drive and version IDs, new/reused status, ownership, units issued and custody acknowledgement; shared transport ledger leg IDs when applicable | Record each physical SSD by drive ID and link its version and custody to cp_accept. Distinguish a new item from documented attributable reuse. Link transport by order, media and leg IDs to cp_logistics_ingest. Repeated handoffs of the same SSD do not add an item, and SSD counts do not add vehicle trips or carrier activity. | item | Log each drive issue, physical transfer and return, including any replacement delivery of the locked cut. | Cover preparation and transfer of physical delivery SSDs through the later of initial successful receipt and authorized acceptance of the same locked cut, including attributable redelivery. Use supported life for any reused drive share and the shared transport ledger for the coverage and attribution of linked vehicle legs. | Actual operator stocking and dispatch points, physical delivery routes and recipient custody or return points. | per reference flow | Media stock and custody records with drive and version IDs, ownership and new/reused evidence. Match recipient acknowledgement and acceptance to the successful version and reconcile any trip or carrier records to cp_logistics_ingest by leg ID. |
| cp_logistics_support | support | retired_cache_ssd | Cache SSD retirement record | Persistent asset ID and configuration, retired units, tared net kg, measuring record or comparable exact-configuration net kg, separate components, receiver and provider treatment coverage | Join the actual drive and retirement receipt to cp_assets. Verify net drive mass after excluding packaging and independent parts. Include only disjoint equipment and provider treatment, multiply net waste mass by the evidenced compatible lifetime share and divide once by the positive accepted picture-edit count. | kg; item | Record each cache-drive retirement, segregated weighing and handover to a receiver. | Cover cache SSD use associated with the project up to service closure, linked to the actual retirement event and supported whole-life record used to allocate waste. | Facilities where the drive was used and retired, weighing or collection point, and actual waste receiver and treatment provider. | per reference flow | Persistent drive and asset IDs and lifetime share reconciliation; traceable tare and net mass for the exact configuration; stock retirement record, custody receipt and provider treatment proof. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_accepted` | all inventory rows | Sum exchanges assigned to the same scope, including rework and rejected drafts; divide by the count of comparable fully accepted and handed-off scopes only when multiple comparable jobs are combined. One accepted package represents one item. A cohort with no accepted package is incomplete. | cp_accept; attributed exchange totals | exchanges per reference flow | newdoc-picture-editorial; eu-pef-annex-i |
| `reconcile_energy` | local power | Sum actual attributable timed meter use or matched measured-state power multiplied by state duration. Reconcile exclusive, shared, idle, support and unrelated use with observed totals; avoid counting on-site provider energy twice. | cp_power_ingest; cp_power_cut; cp_power_turnover; cp_power_support; cp_assets | kWh per reference flow | itu-ict-lca-2024; eu-pef-annex-i |
| `reconcile_data` | storage, review and transfer | Compute occupied capacity-time from actual intervals and sum transfers at consistent endpoints; separate primary and versions, retries and realized replica use. Use provider-supported service activity for electricity and infrastructure attribution when covered; quantities in GB alone do not establish environmental burdens. | cp_data; cp_source; cp_accept | actual GB, GB·h and linked service inputs per reference flow | itu-ict-lca-2024; story-client-footage-case |
| `reconcile_asset_use` | owned and provider equipment | Apply each verified attributable driver share to the matching supported lifetime denominator and inventory. Reconcile all cumulative and remaining shares, and disposal only once. Use prospective assumptions with sensitivity and subsequent correction. | cp_assets; cp_logistics_ingest; cp_logistics_turnover; cp_logistics_support; cp_power_ingest; cp_power_cut; cp_power_turnover; cp_power_support | durable quantities and waste per reference flow | itu-ict-lca-2024; eu-pef-annex-i |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_scope` | project and lock | Verify version lineage, permissions, technical editorial scope and closure; record source clips that do not resolve and any post-production activities separately. | cp_source; cp_accept |
| `quality_activity` | energy, ICT and routes | Preserve measured intervals/sites and provider equipment, regions and boundaries. Report whether reviews, retries, idle and replicas are measured or estimated. Unknowns stay explicit. | cp_power_ingest; cp_power_cut; cp_power_turnover; cp_power_support; cp_data; cp_assets; cp_logistics_ingest; cp_logistics_turnover; cp_logistics_support |
| `quality_shares` | durable allocations | Require complete attribution totals and remainder or full retirement reconciliation, source dates, uncertainty ranges for assumptions and matching upstream scopes. | cp_assets; cp_power_ingest; cp_power_cut; cp_power_turnover; cp_power_support; itu-ict-lca-2024 |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_editorial` | eligible service | Require independent contracted picture editorial using supplied footage and a shot selection/arrangement deliverable. Reject standalone duplication, encoding, grade/restoration, effects, animation, captions, sound-design/mixing, full production and unclear service scope. | unsd-cpc3-editing-2025; newdoc-picture-editorial |
| `validate_inputs` | supplied rights and data | Require source IDs, permission for disclosed processing, native media and authenticated version linkage. Retain gaps and do not claim licensing approval, shared-provider coverage or a recreated source inventory without evidence. | adobe-ingest-proxy; eu-pef-annex-i |
| `validate_lock` | closed package | Require correct accepted edit sequence, linked source or explicit handles, reference-file agreement and both receipt and acceptance timestamps. Reject mismatched versions, significant unresolved import/relink or continuity problems, individually counting review drafts, and using later archive or distribution as service output. | adobe-xml-turnover; story-client-footage-case |
| `validate_attribution` | power, assets and hosted services | Reject nameplate or nominal storage size as measured usage, aggregate power without allocation, unsupported GB-to-energy or equally spread asset charges, reset lifetime shares and duplicate provider links. Incomplete material evidence prevents a complete footprint claim. | itu-ict-lca-2024; eu-pef-annex-i |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | contracted_documentary_picture_editing |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Link one closed, traceable picture-editing supply to an audiovisual production with matching creative stage, input and delivery boundary |
| excluded_use | Whole programme footprint, original capture, released master, specialized separate post-production, stock licence, distribution and permanent archive |
| required_metadata | Scope/qualifiers, source lineage, approved cut and delivery timeline, equipment and provider coverage and dates, disaggregated energy and allocation |
| required_quality_disclosure | Retried activity and storage, unsettled identities/shares, data or provider linkage gaps, attribution sensitivity and upstream dataset coverage |
| update_trigger | Different sequence scope, version or turnaround, workstation/host, electricity region, transfer route, data topology or verification/acceptance contract |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-editing-2025 | official_guidance | United Nations Statistics Division, CPC Ver. 3.0 Explanatory Notes, 30 June 2025, PDF pp. 522–524, classes 9612–9613. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification of creative editing versus production, originals and specialized post-production |
| newdoc-picture-editorial | literature | New Doc Editing, editing service FAQ, “Does editing include other tasks such as color correction and sound mix?” and “What are the stages of your post-production?”. https://newdocediting.com/about/faq-about-our-editing-service/ | Independent documentary editing offering, assembly, rough, fine and picture lock, excluding specialist grade/mix; no deadlines or resource values adopted |
| story-client-footage-case | literature | Story Productions, “Remote post-production: virtual business conference”, 2021, “Workflow and cloud-based tech”. https://www.storyproductions.com/remote-post-production-new-york-client | Actual isolated editing stages from supplied interviews, local edits, hosted review/revisions and handoff. Bundled animated graphics and translated subtitles are outside this PCR |
| adobe-ingest-proxy | handbook | Adobe Premiere, “Ingest and proxy workflows”, sections “Ingest workflow” and “Proxy workflow”. https://helpx.adobe.com/premiere/desktop/organize-media/ingest-proxy-workflow/ingest-and-proxy-workflow.html | Conditional copies, local cache and proxy association; software example without prescribed settings |
| adobe-xml-turnover | handbook | Adobe Premiere, “Export a project as a Final Cut Pro XML file”, “Before you begin” and “Export to XML”. https://helpx.adobe.com/uk/premiere/desktop/render-and-export/export-files/export-a-project-as-a-final-cut-pro-xml-file.html | One native/interchange route, linked media and verification of conversion losses; not a mandated file dialect |
| itu-ict-lca-2024 | standard | ITU-T L.1410, November 2024, §§7.1.5, 7.2.3.5 and 7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT equipment lifetime, life-cycle boundary, usage, data centre and provider allocation only; no universal energy intensity |
| eu-pef-annex-i | official_guidance | European Commission Recommendation (EU) 2021/2279, corrected Annex I §§4.2, 4.5, 4.6.5, PDF pp. 39–40, 87–88 and 100. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | General life-cycle scope, subdivisions, physical allocation and data quality |
