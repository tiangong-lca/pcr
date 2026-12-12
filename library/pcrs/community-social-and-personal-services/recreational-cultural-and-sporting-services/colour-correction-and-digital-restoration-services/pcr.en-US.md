---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.colour-correction-and-digital-restoration-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Commissioned digital colour grading of a pre-conformed live-action sequence

## 1. Scope and Applicability

Use this PCR for a commissioned colour grading service on one identified, pre-conformed, digitally supplied live-action picture sequence. The service adjusts the existing images electronically to achieve an agreed look and delivery colour specification. It includes checking the supplied sequence, interpreting its source colour information, balancing exposure and colour across shots, applying the agreed grade, rendering and checking one full-resolution graded version, and completing its delivery and acceptance. The frame order, shot boundaries, raster and playback cadence remain fixed. Local masks or tracked selections may control which pixels receive a colour adjustment. Altering picture content, editing, compositing, digital restoration, upscaling, reframing, sound finishing, stand-alone transcoding or master duplication, ownership of an original, and onward distribution are outside this service.

This service uses the electronic colour adjustment branch of CPC 3.0 96133. It covers a narrower route than the subclass, which also covers other colour correction and digital restoration. The Peachy Keen Colour case documents a separately commissioned grade of a supplied single pre-conformed sequence with no effects or compositing layers, brief, streamed client review, feedback and a high-resolution export uploaded for download. The case supports the workflow. Its files, hours, equipment and undisclosed colour specifications cannot supply default inventory or a universal acceptance test. The applicable display target, grade and quality checks come from the actual brief and documented configuration (unsd-cpc3-colour; peachykeen-jbl; blackmagic-colour; ebu-reference-monitor).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.colour-correction-and-digital-restoration-services |
| classification_refs | CPC 3.0 96133, narrower |
| covered_products | Commissioned electronic picture colour grading of one pre-conformed digital live-action sequence to one accepted full-resolution graded version |
| excluded_products | Shot assembly or timing changes, VFX and compositing, digital restoration, original audiovisual production, standalone conversion or duplication, and distribution |
| representative_product | One accepted grade of an identified pre-conformed sequence preserving its frame order, shot boundaries, raster and playback cadence |
| production_route | Ingest and checks, colour management and reference monitoring, shot adjustment, review rounds, final render and output QC, verified handoff and acceptance |
| market_state | File-based contracted colour service completed and accepted |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Electronic colour grading of one client-supplied pre-conformed live-action sequence under one contract scope, evidenced by one complete delivered and accepted graded version |
| How much | One item of accepted colour grading service for the specified sequence and delivery colour target |
| How well | Preserved frame order, shot boundaries, raster and cadence. Grade and output decode conform to the agreed look and target colour configuration; documented checks of transform, encoded signal and file integrity plus client sign-off. |
| How long or cycle | Project-specific intake, setup and any project media transfer through both the first successful handoff of the conforming grade and authorized acceptance, including intervening fixes. Record service calendar time and picture duration. |
| reference_flow_link | `accepted_grade` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted digital colour grading service for one pre-conformed live-action sequence |
| Reference flow property | Number of items (01846770-4cfe-4a25-8ad9-919d8d378345) |
| Reference unit group | Units of items (5beb6eed-33a9-47b8-9ede-1dfe8f679159) |
| Reference unit | item |
| Required qualifiers | commission scope and exact source sequence identity; frame count and duration and shot count; source and output raster and cadence; source and working and delivery colour configurations; accepted look and reference display state; output codec and container and bit depth and signal range; review rounds and failed or reworked runs; accepted version and integrity and receipt and sign-off; site and delivery mode and project window |

Keep the input version manifest, grade notes, QC and accepted version together. The delivery colour configuration includes the specified primaries, white point, transfer function and matrix where applicable, and the handling of levels and target luminance. Declare any pass-through audio and its unchanged role where present. Neither previews nor review rounds, internal proxies, redundant transfer copies, rerenders, approved stills or storage replicas count as extra service outputs. Separate independently contracted outputs and allocate shared work. Use picture minutes, shots and frame resolution for comparability and workload characterization.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_output | Accepted grade | Number of items | item | Each commissioned sequence and delivery colour target yields one service item on verified first handoff and actual acceptance. Preserve denominators for accepted service and picture minutes separately. |
| m_energy | Electricity by operating state | Energy | kWh | Use metered energy or measured kW multiplied by time in matching states. Only convert for an energy-based dataset, 1 kWh = 3.6 MJ (nist-si-energy). |
| m_devices | Equipment embodied burden | Number of items | item | Assign fractional use of a particular physical item over its complete beneficial life. Use observed or model-specific verified mass only when a linked dataset requires kg. |
| m_data | Bought storage and transmission | Information-time and information per separate exchange | GB·h and GB per separate exchange | Use 1 GB = 10^9 bytes. Separate actual provisioned/hot replica capacity over time from actual data transferred on a stated leg. Neither supplies power by itself. |
| m_waste | Discarded apparatus or consumed supplies | Mass | kg | Use measured mass or documented item count and verified model-specific net mass and identify treatment. Retired device fractions follow consistent asset and treatment cutoffs. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Client-provided locked live-action picture file plus source identifier, graded target brief and delivery requirements |
| starting_condition_role | Existing picture and cut are inherited. Start with actual project preparation or first project media traffic, whichever begins first. Count inbound traffic but attribute no original filming or editorial production burden to this service. |
| product_classification_scope | CPC 3.0 96133 electronic colour adjustment, restricted to the specified digital live-action sequence grade |
| recursive_input_rule | Link equipment supply and treatment shares, measured electricity supply, necessary consumables and transport, and scoped data services. Reconcile hosting, network, room and customer endpoint coverage in every included exchange. |
| upstream_dataset_requirement | Match timestamp, geography, equipment configuration, cutoff and lifetime conditions, and the supplied service's processing, energy, hardware and workload coverage. Identify unresolved flow identities. |
| disclosure | Record reference qualifiers, calibration and render conditions, actor/site boundaries, metering and provider coverage, WIP, failure burdens and excluded services. |

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| b_setup | Commissioned intake | Include versioned file receipt, storage and integrity checks, grade briefing, and configuration of the source-to-working-to-output transforms and preview target. Log separately supplier networking and on-premises endpoint power. | peachykeen-jbl; blackmagic-colour |
| b_grade | Colour grade and viewing | Include actual workstation and grading display use, verified reference setting and actual condition checks, and any required calibration, display measurement device and local room controls. Record preview/cache writes, grading operations including primary and secondary colour adjustment, and energy during booked review and retained support. Track reserved standby and any premises lighting or cooling causally tied to the job. | blackmagic-colour; ebu-reference-monitor; doe-metering-2010 |
| b_close | Review, render and handoff | Include working exports, streamed review activity required by the commission, receiving-side checks needed for acceptance, final encode/write and output QC, transfer/retransfer and temporary storage until both authorized acceptance and actual first successful handoff of the final version. If feedback precedes definitive file receipt, continue coverage through successful handoff. Post-completion distribution, audience playback and continuing archival storage are downstream. | peachykeen-jbl; blackmagic-colour; ec-pef-allocation-2021 |
| b_physical | Physical support, facilities and outsourced work | Include identifiable shares of equipment manufacture, maintenance and end-of-life, attributable facility utility and measured losses, and required travel, consumption and waste on their actual routes when present. Collect each material, heating utility or fuel, direct loss and treatment as a separate exchange if material. Separate creative editing, VFX processing and unrelated room activity from the grade, and reconcile every provider's coverage to avoid duplicating foreground device and energy burdens. | ec-pef-allocation-2021; doe-metering-2010; peachykeen-jbl |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| receive_sequence | Receive and prepare locked sequence | required | Project setup and receipt of the incoming picture and grade brief | foreground_production | per reference flow |
| grade_sequence | Grade and review the existing picture | required | Interactive grading, in-session verification, required reviews and corrections | foreground_production | per reference flow |
| finish_grade | Render, verify and hand off agreed colour grade | required | Working/finish renders and verification, required review and delivery support, successful final handoff and actual acceptance | foreground_production | per reference flow |


### Process: Receive and prepare locked sequence (`receive_sequence`)

#### Inputs

##### Product flows

###### Ingest electricity (`ingest_electricity`)

Meter the local endpoint receiving and decoding the supplied version and checking frame count, cut boundaries and source colour interpretation. Scope includes copying and attributable staging setup. Remove any processing measured at later stages.

- Selected flow: Purchased grid electricity for locked sequence intake
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ingest_electricity`
- Sources: peachykeen-jbl; blackmagic-colour; doe-metering-2010; nist-si-energy

###### Purchased media transmission (`grade_network`)

Record incoming assets, required review streams, uploaded previews, the delivered grade and failed transfers by direction, provider leg and geography. Split distinct transmission exchanges if the provider, technology or inventory coverage differs. Do not add local endpoint electricity if the purchased dataset already includes it.

- Selected flow: Purchased network transmission of commissioned grade project media
- Flow property / unit: Information / GB
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_grade_network`
- Sources: peachykeen-jbl; ec-pef-allocation-2021

### Process: Grade and review the existing picture (`grade_sequence`)

#### Inputs

##### Product flows

###### Interactive grading electricity (`interactive_electricity`)

Include workstation, active reference output/display, signal analysis, panel equipment and local preview or cache power for grading and calibration, with actual active and booked standby states. Measure the reference display under the job's selected configuration and representative content instead of deriving watts from pixel count or peak luminance.

- Selected flow: Purchased grid electricity for interactive colour grading
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_interactive_electricity`
- Sources: blackmagic-colour; ebu-reference-monitor; doe-metering-2010; nist-si-energy

###### Grading room support electricity (`suite_electricity`)

Include the attributable facility electrical share, such as room bias illumination or electrically powered cooling in the booked zone. Reconcile overlapping parent and device meters. Record separately metered non-electric utilities and material attributable direct coolant losses as actual distinct exchanges.

- Selected flow: Purchased grid electricity for grading room support
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_suite_electricity`
- Sources: ebu-reference-monitor; doe-metering-2010; ec-pef-allocation-2021; nist-si-energy

###### Grading workstation (`grading_workstation`)

Assign actual asset manufacture and use of replaced components over the physically supported work, including activity using this same machine for final renders. Add a separately tracked GPU only if outside the workstation inventory, and account for all-purpose lifetime usage.

- Selected flow: Digital colour grading workstation computer
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_grading_workstation`
- Sources: blackmagic-colour; ec-pef-allocation-2021

###### Grading reference monitor (`reference_monitor`)

Allocate the actual reference monitor across all sessions including non-grading uses. Relate use log to its colour target, measured display state and any QC on the same device. Distinguish controller displays or client review screens when material and separately supplied.

- Selected flow: Professional video reference monitor for critical colour grading
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_reference_monitor`
- Sources: ebu-reference-monitor; ec-pef-allocation-2021

###### Display calibration colorimeter (`display_colorimeter`)

Where an actual colorimeter is used, allocate the share of device life to its job-specific calibration or its common calibration for the benefiting sessions. A documented valid shared check can serve multiple jobs without charging a complete calibrator or calibration to each. Track a different physical meter separately.

- Selected flow: Display measurement colorimeter used for grading reference calibration
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_display_colorimeter`
- Sources: ebu-reference-monitor; ec-pef-allocation-2021

#### Outputs

##### Waste flows

###### Discarded grading reference monitor (`retired_reference_monitor`)

Use this waste exchange only if the monitor's treatment is separately modelled. Allocate observed or model-matched net disposal mass by the same relevant lifetime share as the capital item. Record actual treatment and screen separately retired unbundled equipment case by case.

- Selected flow: Spent professional video reference monitor sent for electronic waste treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_retired_reference_monitor`
- Sources: ec-pef-allocation-2021

### Process: Render, verify and hand off agreed colour grade (`finish_grade`)

#### Inputs

##### Product flows

###### Render, readback and final verification electricity (`render_electricity`)

Measure actual preview export and final encode, scratch writes and readback, recomputation, failed exports and technical QC. Separate render and QC states already measured at the grading workstation or included in verified purchased processing. Use per-job counters in shared concurrent render queues.

- Selected flow: Purchased grid electricity for colour grade rendering and QC
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_render_electricity`
- Sources: blackmagic-colour; peachykeen-jbl; doe-metering-2010; nist-si-energy

###### Acceptance endpoint electricity (`receiving_electricity`)

Measure sending and receiving endpoint activity for contracted preview review and successful grade handoff and acceptance. Include necessary redelivery and checks before both events. A required client's own review is in scope when it is the acceptance activity. Exclude later public or client playback and check supplier coverage.

- Selected flow: Purchased grid electricity for required local review and acceptance endpoints
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_receiving_electricity`
- Sources: peachykeen-jbl; doe-metering-2010; nist-si-energy

###### Separately tracked rendering computer (`dedicated_render_node`)

Apply only when a separate render computer is actually used and separately inventoried. Allocate by the workload or actual reserved device hours and include all non-grading users in the device denominator. Verify whether a supplier already embeds the equipment.

- Selected flow: Dedicated grade rendering computer
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_dedicated_render_node`
- Sources: blackmagic-colour; ec-pef-allocation-2021

###### Separate solid-state staging drive (`local_staging_ssd`)

Allocate separately tracked local storage hardware where used. Use capacity-time for provisioned storage or actual writes for evidenced write-limited life and the identical full-life quantity. Do not repeat a drive already included in a workstation, render node or hosting dataset, or count one lifecycle share twice with capacity and writes.

- Selected flow: Solid-state drive for local grade project and cache staging
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_local_staging_ssd`
- Sources: blackmagic-colour; ec-pef-allocation-2021

###### Temporary hosted project media storage (`temporary_grade_hosting`)

Use supplier storage only for source, working reviews, replicated working copies and final files through first successful handoff and acceptance, when its service was used. Count the replicas justified by the supplier unit or boundary once, and remove embedded network, facility, device and energy exchanges from any duplicate model.

- Selected flow: Purchased temporary grade project file hosting
- Flow property / unit: Information-time / GB·h
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_temporary_grade_hosting`
- Sources: peachykeen-jbl; blackmagic-colour; ec-pef-allocation-2021

#### Outputs

##### Product flows

###### Accepted digital colour grade service (`accepted_grade`)

Record one unique commissioned grade after both the actual handoff and authorized acceptance of the conforming full-resolution file. Keep source-to-output version and check manifest. Do not count previews, partial approvals, duplicate delivery files or failed and retried renders as output.

- Selected flow: Accepted digital colour grading service for one pre-conformed live-action sequence
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_accepted_grade`
- Sources: unsd-cpc3-colour; peachykeen-jbl; blackmagic-colour

## 7. Allocation and Co-product Handling

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| a_subdivide | Dedicated or physically separable documentable tasks | Assign actual activity to its project and scoped version first using order, timeline, render or file IDs. Split unrelated creative editing, VFX, restoration, alternate grades, optional distribution deliverables and independent project work off first. Allocate unavoidable common use using the physical relationship for that pool. Holding copies and required review versions remain intermediate. | peachykeen-jbl; ec-pef-allocation-2021 |
| a_pool | Shared suite, equipment or render queue | Use measured system or component loads where possible. Assign a grading workstation and display by logged occupied time if states are homogeneous or by measured state-weighted use. For common calibrations use benefiting session occupation. Allocate each render node by measured job resource use or attributable reservation. Allocate shared facility residual by metered physical zone demand or demonstrated area with occupied time. Include all other benefiting jobs in each denominator and partition concurrent use. | doe-metering-2010; ebu-reference-monitor; ec-pef-allocation-2021 |
| a_life | Asset manufacture, repair and retirement | For each physical asset use one evidenced driver over total all-user beneficial life, allowing for owned or leased, refurbished and replacement components within their documented supply boundaries. Include reserve capacity only for the work requiring that provision; record unused capacity and remaining-use estimate with uncertainty during service. At retirement reconcile total actual use across periods and customers so the cumulative shares of each included lifecycle burden equal one. Allocate separate disposal mass on the same relevant share basis when it is outside the dataset's treatment coverage. | ec-pef-allocation-2021; blackmagic-colour |
| a_completed_pool | Rework, unreleased and reopened jobs | Charge a rejected grade, faulty export, rerender and resubmitted file to the originating job. Retain finally failed commission burdens in the numerator for a representative homogeneous closed cohort. Track all unclosed work by order and activity IDs in opening and closing work-in-progress ledgers and carry its accumulated burdens once to its cohort at final acceptance or final failure. Reopenings reverse previously closed count and associated burdens before booking at final closure. A stand-alone failed job may disclose its burdens without a normalized service output. | peachykeen-jbl; blackmagic-colour; ec-pef-allocation-2021 |
| a_coverage | Purchased lab, render, hosted review or transfer | Assign one owner per activity and identify provider tier, relevant period, sites and covered devices and work. Use a verified bundled service inventory and add only physical exchanges confirmed to be outside its coverage. Alternatively reconstruct the entire service from nonoverlapping physical exchanges that together cover the full boundary. Origin, hosting, data transmission and remote review locations can differ. Record material unknown coverage explicitly and test impact using supported alternatives where possible. | peachykeen-jbl; doe-metering-2010; ec-pef-allocation-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_ingest_electricity | receive_sequence | ingest_electricity | Interval meter or recorded operating state | Site/meter/asset identifiers, timestamps, copy and inspection states, measured kWh or kW and hours | Use interval submeter or measured state power joined to intake logs. | kWh | Each job, state interval or asset event | Actual service window through both completion events | Actual site, supplier or recipient endpoint | per reference flow | Traceable versions, timestamped records and matched equipment or measurement scope |
| cp_grade_network | receive_sequence | grade_network | Provider activity and boundaries | Version IDs, volumes by content and direction, retries, technology, region and actual supplier coverage | Export metered actual transfers or equivalent log; reconcile hosted review supplier coverage and local endpoints. | GB | Each job, state interval or asset event | Actual service window through both completion events | Actual site, supplier or recipient endpoint | per reference flow | Traceable versions, timestamped records and matched equipment or measurement scope |
| cp_interactive_electricity | grade_sequence | interactive_electricity | Interval meter or recorded operating state | Circuit and device IDs, settings and reference target, cache activity, active and standby intervals, measured kWh or kW and hours | Submeter the desk/monitor chain or record states with actual power and timestamps, then reconcile shared circuits. | kWh | Each job, state interval or asset event | Actual service window through both completion events | Actual site, supplier or recipient endpoint | per reference flow | Traceable versions, timestamped records and matched equipment or measurement scope |
| cp_suite_electricity | grade_sequence | suite_electricity | Interval meter or recorded operating state | Meter hierarchy, submeter overlap, occupied area and time or service-specific load, other zone beneficiaries, residual origin | Deduct overlapping measured end uses and allocate only the relevant measured residual with a documented physical driver. | kWh | Each job, state interval or asset event | Actual service window through both completion events | Actual site, supplier or recipient endpoint | per reference flow | Traceable versions, timestamped records and matched equipment or measurement scope |
| cp_grading_workstation | grade_sequence | grading_workstation | Serial asset and usage/lifetime record | Model and serial, configured components and inventory coverage, attributed hours, complete lifetime driver and retirement evidence | Join serial-tagged checkout and machine records to job states including concurrent use; reconcile included components. | item | Each job, state interval or asset event | Study period plus full asset life | Actual site, supplier or recipient endpoint | per reference flow | Traceable versions, timestamped records and matched equipment or measurement scope |
| cp_reference_monitor | grade_sequence | reference_monitor | Serial asset and usage/lifetime record | Monitor model and serial, selected viewing mode and calibration evidence, attributed hours, lifetime use by all users | Join asset ledger, booking and actual monitoring records including checks on already measured states. | item | Each job, state interval or asset event | Study period plus full asset life | Actual site, supplier or recipient endpoint | per reference flow | Traceable versions, timestamped records and matched equipment or measurement scope |
| cp_display_colorimeter | grade_sequence | display_colorimeter | Serial asset and usage/lifetime record | Instrument identification, configuration, calibration and check timestamps, known beneficiary jobs, all-life measurement use | Use probe record and verified booking/beneficiary log; apportion the recorded common calibration before normalizing. | item | Each job, state interval or asset event | Study period plus full asset life | Actual site, supplier or recipient endpoint | per reference flow | Traceable versions, timestamped records and matched equipment or measurement scope |
| cp_retired_reference_monitor | grade_sequence | retired_reference_monitor | Serial asset and usage/lifetime record | Retired device identity and net mass, attributed lifetime share, route and treatment scope | Match serial/collection receipt and treatment supplier dataset against upstream included life stages. | kg | Each job, state interval or asset event | Study period plus full asset life | Actual site, supplier or recipient endpoint | per reference flow | Traceable versions, timestamped records and matched equipment or measurement scope |
| cp_render_electricity | finish_grade | render_electricity | Interval meter or recorded operating state | Render job ID, processor or node and site, measured state/interval power, cache and whole output records, duplicate scopes | Join export and playback logs to metering; allocate node loads with measured job time or active resource use. | kWh | Each job, state interval or asset event | Actual service window through both completion events | Actual site, supplier or recipient endpoint | per reference flow | Traceable versions, timestamped records and matched equipment or measurement scope |
| cp_receiving_electricity | finish_grade | receiving_electricity | Interval meter or recorded operating state | Order and media IDs, endpoint sites, preview/signoff activity, meter or measured state times, embedded energy coverage | Match required review minutes and file transfers to calibrated readings or measured device state profiles. | kWh | Each job, state interval or asset event | Actual service window through both completion events | Actual site, supplier or recipient endpoint | per reference flow | Traceable versions, timestamped records and matched equipment or measurement scope |
| cp_dedicated_render_node | finish_grade | dedicated_render_node | Serial asset and usage/lifetime record | Node ID, configured hardware, job driver, all-purpose lifetime driver including reservation, independently supplied scope | Read queue and asset logs and reconcile ownership and asset boundary before allocating. | item | Each job, state interval or asset event | Study period plus full asset life | Actual site, supplier or recipient endpoint | per reference flow | Traceable versions, timestamped records and matched equipment or measurement scope |
| cp_local_staging_ssd | finish_grade | local_staging_ssd | Serial asset and usage/lifetime record | Serial, host inclusion, provisioned bytes/time or write volume, matched all-user lifespan basis, asset retirements | Read local storage activity and match asset model and measured capacity or wear history. | item | Each job, state interval or asset event | Study period plus full asset life | Actual site, supplier or recipient endpoint | per reference flow | Traceable versions, timestamped records and matched equipment or measurement scope |
| cp_temporary_grade_hosting | finish_grade | temporary_grade_hosting | Provider activity and boundaries | Service tier, region, active bytes or provisioned capacity, copy policy, time, processing and transmission boundary | Read host object occupancy and order support time; capture supplier coverage through both events. | GB·h | Each job, state interval or asset event | Actual service window through both completion events | Actual site, supplier or recipient endpoint | per reference flow | Traceable versions, timestamped records and matched equipment or measurement scope |
| cp_accepted_grade | finish_grade | accepted_grade | Verified acceptance linked to version | Contract ID, input/cut identity, colour brief, final file ID and hash, QC fields, verified first receipt and acceptance | Match unique grade to approved look and technical file at first confirmed successful handoff and actual acceptance. | item | Each job, state interval or asset event | Actual service window through both completion events | Actual site, supplier or recipient endpoint | per reference flow | Traceable versions, timestamped records and matched equipment or measurement scope |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_closed | Exchange quantities and finished-service count | For each exchange, closed amount equals attributed opening work in progress plus this period's recorded activity minus closing work in progress for the same study cohort, reconciling reopened jobs once. N counts distinct contract/sequence/target combinations finally accepted with successful first handoff, with closed failures contributing activity and no items. Divide closed exchange amount by N only if positive. | Unique order and activity IDs, open/closed ledger, final receipt/sign-off, failures | Attributed amount per accepted service item | peachykeen-jbl; ec-pef-allocation-2021 |
| c_energy | Metered or supported operating energy | Sum measured kWh by nonoverlapping site, circuit and time window. For unmetered intervals multiply measured state kW by matching hours. In a parent meter subtract only submeter energy on overlapping intervals and loads. Distribute the relevant residual with a causal same-period all-user driver. Close each cohort and divide attributed kWh by N. Convert if required. | Device and utility meter map, actual intervals and kW where relevant, cohort ledger and allocation denominator | kWh per service item | doe-metering-2010; nist-si-energy; ec-pef-allocation-2021 |
| c_assets | Physical asset supply and nonoverlapping treatment | For one actual asset, multiply one item by this cohort's recorded use divided by the total same-driver all-user life use, then divide by N. Assign maintenance and replacements only within their actual life and separate inventory coverage. Convert via per-model verified mass only for mass-based datasets. Where separately linked disposal is necessary multiply the final fraction by actual or evidenced net treated mass and preserve actual collection and treatment evidence. | Asset model and serial, beneficial share and total-life time/capacity/wear, disposal record and supplier scope | Equipment items and distinct treatment mass per service item | ec-pef-allocation-2021; blackmagic-colour |
| c_digital | Data hosting and transfer pools | Sum each occupied or provisioned replica GB times its traced hours through both completion events in an applicable service tier. Convert bytes consistently and sum actual transferred GB by actual route including retries and required streams. Normalize each separate total by N. Use matched supplier inventories or measured facility activity with evidenced physical allocation. Reconcile identity, electricity, hosting, computing, network and endpoint coverage before combining. | File and replica logs, route-specific byte counters and endpoint boundaries, supplier coverage and site/region | Separate GB·h and GB per service item | peachykeen-jbl; blackmagic-colour; ec-pef-allocation-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_sequence | Sequence lock and applicability | Trace supplied and final sequence ID and versions. Keep an unchanged cut by checking frames, shot boundaries, time base and raster before and after. Examine full output for render faults and image continuity; picture content must differ only through the contract colour adjustments. Disclose track pass-through if present. | Contract brief, ingest/finish manifests, decoded output QC and cut comparison |
| dq_colour | Reference viewing and delivered configuration | Use a calibrated or recently verified reference configuration whose gamut, transfer function and luminance are suitable for the agreed target. Identify check date and monitor setting, scope readings, transform and output tags/range and documented inspection of decoded final output. A consumer or remote review screen can support feedback on the look but cannot on its own replace documented technical output checks. | Display state log/calibration evidence, grade notes, scopes and export/decode inspection |
| dq_delivery | Review and first successful handoff | Record authorized visual feedback, accepted version, times and format, actual final receipt and integrity verification by checksum or verified equivalent. If look approval used a proxy, check linkage to the final graded rendition and final file's technical conformity. A link posted without verified receipt is insufficient. | Approved notes, manifest/hash, confirmed download or client receipt/acceptance |
| dq_inventory | Representative inventory and sensitivity | Record device state, test date, actual meter locations and power coverage, site grid geography, all-user lifetime and remaining use estimates, actual locations of hosted/network process and actors, direct waste and treatment. Test sensitivity to monitor use and room energy, render and review effort, failed jobs, lifetime allocation and supplier omissions where material. Explain unavailable supplier or equivalent data. | Evidence-linked meters and asset logs, matched datasets, disclosed gaps and sensitivity |

## 9. Validation Rules

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | Comparable unit is claimed | Require one accepted colour grade of the contracted pre-conformed live-action sequence at the defined full-resolution colour target. Check that shot boundaries, frame order and output raster and cadence are unchanged and excluded services are not charged. | unsd-cpc3-colour; peachykeen-jbl; blackmagic-colour |
| v_full_gate | Candidate order extends across versions or periods | Count one accepted unit only after both authorized acceptance and successful final-grade handoff. Check opening and closing WIP, failed runs, booked standby, corrections and final receipt once. Staged copies and preview renditions do not increase N. | peachykeen-jbl; blackmagic-colour; ec-pef-allocation-2021 |
| v_balance | Meter and coverage reconciliation | Reconcile device, parent and residual utility energy by covered interval/location. Require every shared driver to have matched units and a common all-beneficiary denominator. Reject unsupported negative residuals, duplicate hosting/endpoint power and untraceable exclusions. | doe-metering-2010; ec-pef-allocation-2021 |
| v_supply | Equipment and waste claims | Check that each included asset covers specific accountable usage and that all beneficiary lifetime shares are conserved. Check each material waste or emission against actual fate, mass units and embedded-treatment exclusions. Keep unresolved bindings explicit. | ec-pef-allocation-2021 |
| v_compare | Comparison or transfer of method | Compare only matched cut length, picture and processing profile, quality requirements, coverage of review, delivery and capital goods, geography and evidence. Treat a different delivery target, codec or workload as a stated difference and review its materiality. Do not take training timings or case file size as normalization. | peachykeen-jbl; blackmagic-colour; ebu-reference-monitor; ec-pef-allocation-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Candidate unit process or suitable aggregate for commissioned colour grading of a locked digital live-action sequence |
| downstream_use | Service input to a post-production model needing a comparable accepted grade |
| allowed_use | Same service scope, functional reference, picture configuration, targets and compared data quality |
| excluded_use | Shared editing or enterprise overhead without allocation, grading of changing cuts, digital restoration, media solely transferred or distributed |
| required_metadata | Reference qualifiers, actors, energy and asset scopes, supplier and receiver coverage, QC and final receipts, same-scope denominator |
| required_quality_disclosure | Work in progress and failed activity closure, data representativeness, sensitivities, unmet data and identity evidence |
| update_trigger | Change in locked sequence or the qualifying service gate, colour or display configuration, active sites, data services, asset regimen or electricity |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-colour | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, PDF p. 523, 96131–96134](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Electronic colour adjustment branch, also distinguishing editing, format transfer, digital restoration and visual effects. |
| peachykeen-jbl | literature | [Peachy Keen Colour, JBL Quantum Guide Play Case Study, 13 May 2024, Process through Results](https://peachykeencolour.com.au/jbl-quantum-guide-play-case-study/) | The grader records client booking, pre-conformed incoming media, independent grade, preview, feedback and final file upload. The account does not establish download receipt, display and colour specification, power, or inventory quantities. |
| blackmagic-colour | handbook | [Blackmagic Design, The Colorist Guide to DaVinci Resolve 20, PDF pp. 71, 95, 197, 445, 449 and 470](https://documents.blackmagicdesign.com/UserManuals/DaVinci-Resolve-20-Colorist-Guide.pdf) | Colour continuity, scope checks, separate input/working/output targets, remote review and rendering/export. Software examples do not prescribe hardware, energy or accepted format. |
| ebu-reference-monitor | standard | [EBU Tech 3320 v4.1, §§1.1 and 2.1, pp. 8 and 21](https://tech.ebu.ch/docs/tech/tech3320v4_1.pdf) | Professional reference monitor roles for critical judgement. Cited for technical principles and separate display state, with no EBU conformity, project target or consumption inferred. |
| ec-pef-allocation-2021 | official_guidance | [European Commission Recommendation (EU) 2021/2279, corrected Annex I §§3.2.1, 4.4.4 and 4.5, PDF pp. 32, 59 and 87](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | Adapted functional unit, relevant capital goods and subdivision/physical attribution. No vendor, intensity or grade-specific allocation coefficients. |
| doe-metering-2010 | official_guidance | [US DOE FEMP Operations & Maintenance Best Practices Guide, Release 3.0, Chapter 8 §§8.4.5, 8.5.1 and 8.8](https://www1.eere.energy.gov/femp/pdfs/OM_8.pdf) | Meter planning and hierarchy. Adapted scope separation and timing, without reference display/device power or assumptions about local and supplier load. |
| nist-si-energy | standard | [NIST SP 811 Appendix B.9, Energy, kilowatt hour to megajoule](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9) | Physical conversion of 1 kWh to 3.6 MJ only. |
