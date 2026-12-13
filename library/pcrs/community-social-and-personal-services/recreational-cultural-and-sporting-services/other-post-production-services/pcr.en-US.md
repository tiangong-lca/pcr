---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-post-production-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Commissioned encoding of a picture master into an HLS rendition set

## 1. Scope and Applicability

Apply this PCR to encoding and compressing one client-supplied, finished digital picture master into one specified on-demand HTTP Live Streaming (HLS) adaptive-bitrate package. The encoder decodes the supplied master, creates at least two distinct playable video bitrate variants and delivers the multivariant playlist, referenced media playlists and all segments or initialization files. Include technical handling of supplied audio and captions only where needed to deliver the contracted package. The picture programme and intended interval are inherited. Exclude changes to content or edit, live encoding, uncompressed or lossless preservation masters, preservation format transfers, standalone duplication and subsequent public hosting, CDN delivery and audience playback.

This scope is a narrower use of the compression branch of CPC 3.0 96139. CoStar reports previously buying combined transcoding and hosting and subsequently using a separately identifiable, file-based MediaConvert processing service within its customer-managed pipeline. The published workflow contains HLS and other formats. Use evidence of encoding jobs, object placement, callback and failures without assuming the entire system or its financial results apply to one HLS order. A provider completion callback does not itself verify conformity or final customer acceptance. The service may be supplied as a managed encoding job, as long as the order, completed files and separately verified receipt and acceptance are traceable (unsd-cpc3-compression; aws-costar; aws-output-groups; apple-hls-authoring).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-post-production-services |
| classification_refs | CPC 3.0 96139, narrower |
| covered_products | Commissioned file-based HLS adaptive video encoding and compression of a supplied master |
| excluded_products | Programme creation or editing, live encoding, preservation transfer, standalone duplication, persistent hosting or public content delivery |
| representative_product | One accepted HLS rendition set for one identified picture master and ordered specification |
| production_route | Source inspection, decode and analysis, encode and optional retries, segment and playlist authoring, QC and first handoff |
| market_state | Ordered file-based processing delivered and accepted |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One ordered encoding and compression service supplying a complete HLS adaptive-bitrate output set for one finished picture master and one specified programme interval |
| How much | One accepted rendition set for the identified order, master version and HLS specification |
| How well | A conforming multivariant package at the agreed bitrate ladder and image/track specifications, with matched time coverage, compatible and retrievable media and validated first delivery and acceptance |
| How long or cycle | From first order-specific setup, data transfer or ingest to the later of successful first handoff of the conforming package and authorized acceptance |
| reference_flow_link | `accepted_hls_set` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted commissioned HLS video rendition set encoding service |
| Reference flow property | Number of items (01846770-4cfe-4a25-8ad9-919d8d378345) |
| Reference unit group | Units of items (5beb6eed-33a9-47b8-9ede-1dfe8f679159) |
| Reference unit | item |
| Required qualifiers | order and master version and accepted programme interval; source duration and frame and picture characteristics; exact required and delivered bitrate ladder and codec profiles; container and segment and playlist specification; retained audio and caption tracks if required; QC and rejected attempts and final package receipt and acceptance; actual execution locations and provider and service window |

Declare the actual source-to-package mapping and each delivered variant's bitrate, frame rate, raster, codec, profile and colour configuration. If the order permits per-title ladder selection, retain the selection constraints and resulting ladder. Count one complete set after both events. Segments, manifests, audio groups, partial encodes, repeated jobs and copies are not extra service items.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_ref | Accepted order and workload | Number of items and time | item and min as separate metrics | Count sets as reference items. Preserve source minutes, rendition minutes, analyzed seconds, retry passes and resource-hours separately. Billing minutes and bitrate do not define energy. |
| m_energy | Matched device or facility electrical boundary | Energy | kWh | Prefer interval metering. Where actual power is evidenced for a matching state use measured kW times h. Convert only as needed, 1 kWh = 3.6 MJ (nist-si-energy). |
| m_asset | Shared physical device supply or retirement | Number of items or mass | item or kg as appropriate | Allocate a fraction of the actual model over like-for-like lifetime use. Use observed or documented unit mass only when required for an inventory or treatment dataset. |
| m_data | Purchased network and temporary object storage | Information and information-time | GB and GB·h respectively | Define 1 GB as 10^9 bytes. Use actual directional traffic and occupied or reserved bytes by interval and replication convention. Do not infer energy from them alone. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Client-owned finished master and an order specifying an HLS package and delivery requirements |
| starting_condition_role | Inherit master production and rights. Include order-specific receipt and preflight, necessary inbound traffic and processing setup. |
| product_classification_scope | CPC 3.0 96139 file-based HLS on-demand compression service |
| recursive_input_rule | Link matched electricity, computing and storage capital, processing/network/staging supply and separately evidenced equipment treatment once. |
| upstream_dataset_requirement | Match actual processing region and time, hardware and software encoding route, provider tier and resource coverage, network endpoints and storage interval. |
| disclosure | Identify measured and modelled resources, hardware lifetimes, provider coverage or gaps, output qualification, rejection and delivery records. |

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| b_encode | Order setup and encoding | Include source validation, decode and analysis, encoder tuning, actual passes by variant, scaling to agreed targets, packaging, writing, orchestration and failed workloads. For per-title encoding record all trial or analysis work which occurred, including discarded candidate variants. | aws-costar; aws-automated-abr; aws-output-groups |
| b_gate | Packaging and first acceptance | Include media/playlist conformance checks, test decoding and switching, readback, endpoint checks and fixes, plus temporary working copies and actual transfer only until both first successful receipt and authorized acceptance. Exclude later retention, origin/CDN serving and viewer traffic even on the same storage or network account. | apple-hls-authoring; aws-costar; ec-pef-allocation-2021 |
| b_supply | Supplier and facility boundaries | Include actual electricity supply and relevant server, hardware accelerator, storage and network asset and treatment burdens. Use a verified bundled processor inventory with only confirmed uncovered additions, or reconstruct its full boundary from disjoint components. Separate distribution and unrelated client activities by actual scope. | aws-costar; ec-pef-allocation-2021; doe-metering-2010 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| encode_and_package | Ingest, encode and package source | required | Source inspection, processing and all applicable attempts | foreground_production | per reference flow |
| verify_and_handoff | Verify and deliver complete rendition set | required | Checks, necessary working storage and handoff through actual acceptance | foreground_production | accepted_hls_set |


### Process: Ingest, encode and package source (`encode_and_package`)

#### Inputs

##### Product flows

###### Encoding and object write electricity (`encoding_electricity`)

Include source inspection, trial and final CPU or hardware encode, actual packaging, reads and writes and job control. Allocate measured cooling or power-system residual using matched meters and time, and remove energy included in verified purchased processor inventory.

- Selected flow: Purchased grid electricity for HLS encoding
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_encoding_electricity`
- Sources: aws-costar; aws-automated-abr; doe-metering-2010; nist-si-energy

###### Bought file-based transcoding (`purchased_encoding`)

Use actual matched provider job transactions. Retain paid and unbilled failures and retries in the underlying processing record. Document each job type, processed minutes by variant, settings and failed work. Split HLS from other formats using physical allocation. Provider job count is inventory activity, not the accepted output count. Do not link both an encompassing provider inventory and the operations it covers.

- Selected flow: Purchased file-based cloud video transcoding job
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_purchased_encoding`
- Sources: aws-costar; aws-output-groups; ec-pef-allocation-2021

###### Encoding server (`encoder_server`)

When separately inventoried, allocate the actual server model across all workloads and lifetime states. Partition concurrent work with measured resource use and reconcile integrated accelerator/storage components. Link actual repair and retirement once under the matching dataset.

- Selected flow: Physical compute server used for video encoding
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_encoder_server`
- Sources: aws-costar; ec-pef-allocation-2021

###### Separate encoding accelerator (`encoder_accelerator`)

Include the actual add-in device only if separately represented and unbundled from the server or services. Use its own workload and life denominator with reserves and other tenants. A software encoder records no card input without evidence.

- Selected flow: Discrete video encoding accelerator card
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_encoder_accelerator`
- Sources: ec-pef-allocation-2021

###### Local encoding solid-state drive (`encoding_scratch_ssd`)

Use only for a separate drive not embedded in a host model. Attribute using actual capacity-time or supported measured write wear over the all-use life, with one driver for an included burden. Track necessary QA reads and temporary staging as part of its actual workload.

- Selected flow: Solid-state drive for local HLS processing storage
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_encoding_scratch_ssd`
- Sources: aws-costar; ec-pef-allocation-2021

### Process: Verify and deliver complete rendition set (`verify_and_handoff`)

#### Inputs

##### Product flows

###### QC and transfer endpoint electricity (`qc_electricity`)

Measure QC workstations, necessary testing on the receiving endpoint, checksums and any local transfer/readback activity through both gate events. Reconcile with the encoder and provider boundary before adding a separate endpoint.

- Selected flow: Purchased grid electricity for HLS quality and handoff checks
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_qc_electricity`
- Sources: apple-hls-authoring; aws-costar; doe-metering-2010; nist-si-energy

###### Temporary encoding package storage (`staging_hosting`)

Track source working copies, intermediate segments, required QC and verified package copies through both gate events. Declare provisioned or occupied basis and replica inclusion. Exclude public origin storage and later archives even at the same provider.

- Selected flow: Purchased temporary object storage for HLS processing and delivery
- Flow property / unit: Information-time / GB·h
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_staging_hosting`
- Sources: aws-costar; ec-pef-allocation-2021

###### Purchased file transmission (`file_transfer`)

Record actual inbound and first package delivery bytes, required remote QC and failed/repeated transfers on documented routes. Split incompatible network routes. Exclude CDN and viewer traffic and suppress duplicates where provider inventory already includes these bytes.

- Selected flow: Purchased network transmission of HLS order files
- Flow property / unit: Information / GB
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_file_transfer`
- Sources: aws-costar; ec-pef-allocation-2021

#### Outputs

##### Product flows

###### Accepted HLS encoding set (`accepted_hls_set`)

Count one authorized conforming package after both verified actual successful receipt and acceptance. Link final manifest and package digest or equivalent evidence to the source version and applicable finished job IDs.

- Selected flow: Accepted commissioned HLS video rendition set encoding service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_accepted_hls_set`
- Sources: unsd-cpc3-compression; aws-output-groups; apple-hls-authoring

##### Waste flows

###### Discarded encoding solid-state drive (`waste_encoding_ssd`)

For separately modelled physical treatment, allocate actual net waste mass on the relevant drive-life share and document treatment. Deleting bytes creates no equivalent physical solid waste flow.

- Selected flow: Spent solid-state drive sent for electronic waste treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste_encoding_ssd`
- Sources: ec-pef-allocation-2021

## 7. Allocation and Co-product Handling

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| a_work | Direct or common processing | Assign analysis, encoding passes, failures, reads, writes and checking by job and actual activity. Subdivide HLS, other format outputs and CDN activity first. Allocate common decode or shared service hardware using measured physical workload. Use counters and an all-user denominator for a matching homogeneous resource such as processor- or accelerator-active time, or partition resource pools when operating profiles differ. | aws-costar; aws-automated-abr; ec-pef-allocation-2021 |
| a_facility | Server/facility and device overlap | Use matching end-use/parent boundaries and time windows. Separate attributable reserved and actual use from unrelated load. Only allocate relevant cooling and facility residual left after overlapping end-use readings. Allocate equipment with one causal driver per lifetime burden and total all-user useful lifetime use. Retain remaining-use uncertainty and at retirement reconcile cumulative shares to one. | doe-metering-2010; ec-pef-allocation-2021 |
| a_closed | Failed, unfinished and reopened orders | Track all attempts regardless of billing with unique job and activity identifiers. Use finalized failures from the same homogeneous population in the cohort numerator without adding accepted items. Track opening and closing work in progress and carry each open activity once to final acceptance or failure. Reverse prior allocation and accepted count on reopening before final rebooking. | aws-costar; ec-pef-allocation-2021 |
| a_scope | Supplier transaction or components | Use one verified provider inventory plus only confirmed uncovered activities, or reconstruct the full boundary from disjoint components. Cost, output duration or billing status is not an electricity factor. Record significant unknown scope explicitly and test plausible variation using evidenced alternatives. | aws-costar; aws-output-groups; ec-pef-allocation-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_encoding_electricity | encode_and_package | encoding_electricity | Interval meter or matched device state | Node/circuit, site, state kWh or kW and hours, actual resource allocation and failed-job IDs | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kWh | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_purchased_encoding | encode_and_package | purchased_encoding | Traceable order or supplier record | Order and provider job IDs, processing class, region and outcomes, metered workload and included hardware/electricity/storage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_encoder_server | encode_and_package | encoder_server | Traceable order or supplier record | Asset model/serial, component coverage, active and reserved use, all-user service life, repairs and end-of-life | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_encoder_accelerator | encode_and_package | encoder_accelerator | Traceable order or supplier record | Card ID, served jobs and concurrent driver, all-use life and host coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_encoding_scratch_ssd | encode_and_package | encoding_scratch_ssd | Traceable order or supplier record | Drive model and write/occupancy logs, all-purpose driver, supplier coverage and retirement | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_qc_electricity | verify_and_handoff | qc_electricity | Interval meter or matched device state | Endpoint, acceptance and file log, matched kWh or kW×h, provider scope | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kWh | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_staging_hosting | verify_and_handoff | staging_hosting | Traceable order or supplier record | Object IDs, tier/region, byte-time and replication scope, accepted window | Reconcile original site/activity or supplier measurements with the unique job and boundary. | GB·h | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_file_transfer | verify_and_handoff | file_transfer | Traceable order or supplier record | Sent and received byte counters, technology/site, direction and retries, endpoint coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | GB | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_accepted_hls_set | verify_and_handoff | accepted_hls_set | Traceable order or supplier record | Order/source/spec, delivered ladder, final package and QC report, actual receipt and authorization timestamps | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_waste_encoding_ssd | verify_and_handoff | waste_encoding_ssd | Traceable order or supplier record | Retired asset, net mass by model, allocation driver and treatment, bundled coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_normalize | Closed orders | N counts distinct accepted complete sets only after both receipt and sign-off. For each exchange reconcile opening activity plus new activity less closing WIP for the same population, with final failures and reopened order reversals accounted once. Divide total attributed exchanges by positive N only. A wholly failed standalone job reports actual burden and zero service output. | Order, version and activity IDs, WIP, final manifest and receipt | Accepted items and exchanges per item | unsd-cpc3-compression; aws-costar; ec-pef-allocation-2021 |
| c_energy | Energy and common node load | Sum disjoint metered kWh or measured state kW times actual h, at each site. Subtract only overlapping readings from facility parents. Allocate each common residual by its supported driver and all beneficiaries during the same interval, then divide its attributed value by N. | Energy readings, circuit map, physical per-job usage and elapsed time | kWh per accepted set | doe-metering-2010; nist-si-energy; ec-pef-allocation-2021 |
| c_life | Hardware and disposal | Multiply one actual asset item by attributable use divided by the same-unit full all-user lifetime use, then divide by N. If a separate treatment exchange is needed, apply the corresponding life share to actual net treated mass. Do not use both separate components and equipment inventories that already include them. | Model and serial, measured processing/occupancy/wear, full life and treatment records | Item share and distinct treatment mass per accepted set | ec-pef-allocation-2021 |
| c_data | Digital exchanges | Sum actual GB by stated transport boundary and retries, and separately sum GB multiplied by dwell time for staged replicas on the documented provider basis. Divide each by N. For non-physical provider job activity record actual job transactions and processing records without recasting them as accepted sets, GB or kWh. | File and region ledger, byte counters, object holding and provider job logs | Separate GB and GB·h and provider activity units per accepted set | aws-costar; aws-output-groups; ec-pef-allocation-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_input | Covered finished content | Check inherited source checksums and expected interval. Record input raster, cadence, bit depth/colour and authoritative track list. A corrupt source or partial interval requires documented correction or failed status. | Source and job manifest, parameters and probe output |
| dq_package | Conforming HLS package | Test that the multivariant manifest refers to all ordered playable variants, playlists and initialization or media segments. Check codec/profile, bitrate, track metadata, contiguous expected media times and switching on the contracted target. Inspect decoded output and required audio synchronization. Keep validated digest and actual successful first receipt and approval. A job COMPLETE code or posted link alone is insufficient. | QC and decode report, manifest graph, package version, receiver receipt and sign-off |
| dq_resource | Comparable inventories | Document hardware and actual regions, resource and elapsed clocks, performance profiles, and provider and local infrastructure overlap. Test materially different encoder modes, ladder sizes, repeated attempts, allocation to idle resources and missing provider data. Do not apply case pricing, failure rates or declared bitrates as consumption. | Provider scope, meter and asset logs, allocation and sensitivity results |

## 9. Validation Rules

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| v_ref | One item claimed | Verify one mastered interval, multi-bitrate package, authorized receipt and final acceptance, and concordance between output IDs and QC. Reject treating trial variants, retries and copies as accepted packages. | unsd-cpc3-compression; aws-costar; apple-hls-authoring |
| v_cut | Shared downstream and historical work | Separate technical compression and package delivery from master production and any later origin storage, CDN or playback. Keep measured work through both completion events with a version-specific WIP and failure ledger. | aws-costar; ec-pef-allocation-2021 |
| v_pool | Meter, provider and physical allocation | Match energy boundaries and time, verify no repeated host or facility components, use complete same-basis denominators and do not infer electricity from billing or transfer volume. Track end-of-life only for actual physically retired units. | doe-metering-2010; ec-pef-allocation-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Candidate unit process for commissioned HLS rendition set encoding |
| downstream_use | Encoding service input ahead of separate hosting or distribution |
| allowed_use | Comparable source role and target profile with actual acceptance |
| excluded_use | Public streaming delivery, preservation, live or editing operations |
| required_metadata | Reference qualifiers and supplier and lifecycle coverage |
| required_quality_disclosure | Failed and open orders, provider coverage and unresolved flow gaps |
| update_trigger | Material change in ladder, code path, provider topology or handoff |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-compression | official_guidance | [UNSD CPC 3.0 Explanatory Notes p. 524, 96139 and distribution neighbor](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Compression for audiovisual works is within 96139. No universal HLS profile or environmental figure. |
| aws-costar | literature | [AWS and CoStar, CoStar Group reduces costs by 80% using AWS Elemental MediaConvert, 12 August 2025, History, Output formats and resolutions, Transcoding video, Callback, Migration](https://aws.amazon.com/blogs/media/costar-group-reduces-costs-by-80-using-aws-elemental-mediaconvert/) | Actual supplier processing route, HLS outputs among other formats, completion callback and corrupt-source failures. No individual acceptance, metered energy or default capacity evidenced. |
| aws-output-groups | handbook | [AWS Elemental MediaConvert User Guide, Creating outputs](https://docs.aws.amazon.com/mediaconvert/latest/ug/output-settings.html) | Separate output groups, individual outputs and encoded files. One job can create more than one scope. |
| aws-automated-abr | handbook | [AWS Elemental MediaConvert User Guide, Automated ABR](https://docs.aws.amazon.com/mediaconvert/latest/ug/auto-abr.html) | Per-source video rendition selection and optional constraints. No case adoption or universal ABR count and power. |
| apple-hls-authoring | standard | [Apple, HLS authoring specification for Apple devices, Media Segmentation, Media Playlists and Multivariant Playlist](https://developer.apple.com/streaming/hls-authoring-specification-for-apple-devices.html) | Technical checks on segmentation, continuity, playlist entries, declared bitrate and rendition scope. Apply device-specific details only to compatible specifications. |
| ec-pef-allocation-2021 | official_guidance | [EC Recommendation (EU) 2021/2279, Annex I §§3.2.1, 4.4.4 and 4.5, PDF pp. 32, 59 and 87](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | Functional reference, equipment relevance and physical allocation adopted as principles only. |
| doe-metering-2010 | official_guidance | [US DOE Operations & Maintenance Best Practices Guide 3.0 chapter 8, §§8.4.5, 8.5.1 and 8.8](https://www1.eere.energy.gov/femp/pdfs/OM_8.pdf) | Meter hierarchy and planning. No compute load adopted. |
| nist-si-energy | standard | [NIST SP 811 Appendix B.9, Energy, kilowatt hour to megajoule](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9) | Energy unit conversion only. |
