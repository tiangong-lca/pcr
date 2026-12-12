---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.transfers-and-duplication-of-masters-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---
# Commissioned VHS transfer to a digital preservation master

## 1. Scope and Applicability

Apply this PCR to a commissioned conversion of a specified recording on a prerecorded analog VHS cassette into one accepted file-based preservation master package. The provider plays back the physical tape, digitizes the recovered video and audio in their agreed source time order, writes uncompressed or mathematically lossless video with lossless audio, verifies the package and delivers it. At least the recovered programme interval, native temporal structure and recorded audio channels in scope must be retained. Establish the allowable treatment of carrier defects before transfer, and report unrecoverable signal and capture deviations at acceptance. Document the use of any time-base corrector and signal settings needed for stable faithful capture. Exclude creative editing, programme reassembly, upscaling, retiming for a new presentation, colour grading, digital image restoration and manufacture of a new original work (unsd-cpc3-vhs-transfer; bavc-vhs-transfer; cci-vhs-bulletin).

The proposed narrower CPC 3.0 96132 scope uses the preservation-format transfer branch. Exclude other source carriers, transfers to analog tape or optical video disc, lossy-only acquisition or output, bulk reproduction, standalone storage, access-copy production or distribution, audience use and rights transactions. Separately identify and allocate physical support shared with these activities. Rahvusarhiiv documents an actual procured VHS transfer, supplier QC, file transfer and client checks, followed by separate client editing. The project record does not identify the codec or establish conformity with this PCR's preservation package criteria. BAVC documents the eligible service offering for NTSC VHS and Canadian Conservation Institute (CCI) documents the transfer equipment and workflow. These sources supply operating practices, with site-specific quantities collected under this PCR (rahvusarhiiv-vhs-project; bavc-vhs-transfer; cci-vhs-bulletin).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.transfers-and-duplication-of-masters-services |
| classification_refs | CPC 3.0 96132, narrower |
| covered_products | Commissioned analog VHS to uncompressed or lossless file-based preservation master transfer |
| excluded_products | Other carriers, lossy capture, creative post-production, audiovisual originals, standalone storage, reproduction runs and distribution |
| representative_product | One accepted transfer of the agreed recorded interval on one submitted analog VHS cassette to one preservation master package |
| production_route | Carrier inspection and preparation, real-time VHS replay and digitization, master file writing, verification and first handoff |
| market_state | Specified service completed and accepted by the client or authorized archive |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Commissioned transfer of the complete agreed recording interval from one prerecorded VHS cassette to one accepted uncompressed or lossless digital preservation master package with its manifest and transfer log |
| How much | One accepted transfer service for the agreed interval of one source cassette |
| How well | Actual source television standard and playback mode identified. Document agreed source time order, captured geometry and temporal structure, video and audio format and precision, audio track coverage, approved exceptions, completeness inspection and matching delivery checksums. |
| How long or cycle | From physical project dispatch or first project-specific prep, whichever starts first, through both first successful handoff and contract acceptance. Record programme minutes and actual elapsed service time separately. |
| reference_flow_link | `accepted_transfer` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted VHS preservation master transfer service |
| Reference flow property | Number of items (01846770-4cfe-4a25-8ad9-919d8d378345) |
| Reference unit group | Units of items (5beb6eed-33a9-47b8-9ede-1dfe8f679159) |
| Reference unit | item |
| Required qualifiers | authenticated source cassette or traceable coded identifier and recorded interval; source television standard and playback mode; approved recorded minutes and actual delivered minutes; video encoding and container and raster and temporal structure and sample precision; audio encoding and sample rate and bit depth and channel coverage; signal defects and approved exceptions; verification and first successful handoff and acceptance records; sites and service window and delivery mode |

Record agreed start/end markers or a full-recording specification, a source-to-package manifest and any client-authorized change to coverage. Splitting a preservation master across files, adding a checksum sidecar or recapturing part of a tape does not multiply the service. Multiple eligible cassettes in an order count individually once accepted. A rejected or unreadable order without an accepted interval gives no reference output. Do not reduce the ordered interval silently to match recovered length.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_service | Accepted transfer | Number of items | item | Count once per eligible cassette and agreed interval as evidenced by acceptance. Programme minutes, file count, delivery copies and deck time are separate physical descriptors. |
| m_electricity | Metered electrical import | Energy | kWh | Use interval energy or matched measured kW and hours by state. Convert only for an energy-based dataset, 1 kWh = 3.6 MJ (nist-si-energy). |
| m_hardware | Individually tracked physical equipment | Number of items | item | Attribute a fractional item by recorded use over full useful life for the specific model and replaceable components. Use measured mass or model-specific documented mass only if the underlying dataset requires kg. |
| m_mass | Material, packaging and end-of-life exchange | Mass | kg | Weigh each material or derive from actual item counts and verified per-item masses. Do not infer mass from duration, file size or price. |
| m_transport | Specified carrier transport service | Mass-distance | t·km | Use allocated gross consignment tonnes and loaded route kilometres by mode and leg. |
| m_hosting | Purchased temporary storage service | Information-time | GB·h | Sum occupied or reserved bytes times elapsed hours by service tier and replica basis. Declare 1 GB = 10^9 bytes. |
| m_network | Purchased network transmission service | Information | GB | Use metered transmitted bytes for the selected route, direction and endpoint boundaries. Declare 1 GB = 10^9 bytes. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Existing customer VHS cassette with a specified recorded interval, plus the commission and its capture and acceptance specification |
| starting_condition_role | Starting condition at commissioning. Track any earlier project-specific setup and physical shipment for the transfer, with existing recording content and lifetime manufacture of the customer's cassette carried into the service without allocating them to it. |
| product_classification_scope | CPC 3.0 96132 preservation-format transfers, restricted to faithful analog VHS to uncompressed or lossless data-file master service |
| recursive_input_rule | Link electricity supply, physical materials, share of equipment manufacture and retirement, transport and purchased services within their evidenced scope. Avoid repeated upstream chains across site and supplier boundaries. |
| upstream_dataset_requirement | Match location and period for electricity, model and lifetime boundaries for capital items, mode and route for freight and tier, geography, coverage and time for hosted work. Record unmatched inputs and missing supplier terms. |
| disclosure | Record start, successful handoff, acceptance, actual sites, measured modes, data gaps, source item custody, pack and deliverables, customer checks and bundled work removed or allocated. |

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| b_start | Tape custody and preparation | Include project-specific carrier identification, inspection, safe routine preparation, deck setup and calibration, failed passes, storage while awaiting transfer, and allocated cassette shipping to the transfer site regardless of payer. Log any source shipment already inventoried by the client. The incoming and returned cassette is the same customer-owned loaned carrier, tracked by custody record. | bavc-vhs-transfer; cci-vhs-bulletin; rahvusarhiiv-vhs-project |
| b_capture | Signal adaptation | Include VHS reading, time-base stabilization as required for faithful transfer, analogue-to-digital conversion, audio capture, file encoding and writing, supervised signal monitoring, format and checksum verification, and recapture or re-encoding attributable to the order. Inventory power, materials, attributable room support, capital and waste through the covered activities. | bavc-vhs-transfer; cci-vhs-bulletin; ec-pef-allocation-2021 |
| b_stop | Master verification and handoff | Include staging and project reserve copies, successful delivery to the client, retries, receiving-side integrity and acceptance checks and support through the later of successful first handoff and actual acceptance. If return of the source or a physical master carrier is contracted as part of completion, include packaging and transport to its first contracted destination and require completed receipt to close the handoff. Subsequent repository retention, migration, indexing for access and user playback are downstream. | bavc-vhs-transfer; cci-vhs-bulletin; rahvusarhiiv-vhs-project |
| b_site | Multiple suppliers or facilities | Record transfer, item custody, QA, network, receiving and equipment site boundaries. Include actual visitor or technician travel and room utilities if required to provide the transfer. For physical delivery or supplier work that adds a distinct input, model its documented flows one at a time. Show any unavailable or screened burdens and the significance basis. | rahvusarhiiv-vhs-project; ec-pef-allocation-2021; doe-metering-2010 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare_source | Receive and prepare the VHS cassette | required | Each eligible tape including failed inspection or preparation attributable to the batch | Custody, preparation, equipment readiness and logistics | Attributed preparation per reference flow |
| capture_signal | Replay, digitize and write the source signal | required | All VHS reads, supervised real-time capture runs, retries and final master encoding | Signal path and file production | Attributed capture per reference flow |
| verify_master | Verify and stage the master package | required | Every successful master and verification of abandoned versions within covered jobs | Review, fixes, staging and inventorying | Attributed verification per reference flow |
| deliver_master | Complete handoff and acceptance | required | First successful handoff and actual acceptance, including contracted carrier return as required for contracted completion | Delivery and reference service output | accepted_transfer |


### Process: Receive and prepare the VHS cassette (`prepare_source`)

#### Inputs

##### Product flows

###### Carrier road freight (`incoming_road_freight`)

For outsourced road legs bringing tapes to the lab or returning them under the contract, include the gross consignment share on the actual route once regardless of payer. Use separate cards for other modes or direct fleet fuel.

- Selected flow: VHS cassette transport by road freight vehicle
- Flow property / unit: Mass-distance / t·km
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_incoming_road_freight`
- Sources: rahvusarhiiv-vhs-project

###### Preparation electricity (`preparation_electricity`)

Meter equipment inspection, safe cleaning, readiness testing and allocated preparation-room support. Deck tests booked here are removed from capture intervals.

- Selected flow: Purchased grid electricity for VHS preparation
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_preparation_electricity`
- Sources: bavc-vhs-transfer; doe-metering-2010; nist-si-energy

###### Polyester head-cleaning swab (`cleaning_swab`)

Include this specific type only when the deck's approved head-cleaning procedure actually uses it. Identify each actual alternative material or approved cleaning fluid separately. This exchange does not authorize direct application to the tape.

- Selected flow: Lint-free polyester head-cleaning swab
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cleaning_swab`
- Sources: bavc-vhs-transfer; cci-vhs-bulletin

###### Corrugated shipping carton (`shipping_carton`)

Record cartons used for carriage of customer tapes and contracted delivery media. Assign reusable carton supply and retirement over their full actual or documented use and identify other pack components separately.

- Selected flow: Corrugated fibreboard VHS shipping carton
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_shipping_carton`
- Sources: rahvusarhiiv-vhs-project; ec-pef-allocation-2021

#### Outputs

##### Waste flows

###### Spent polyester head-cleaning swab (`spent_cleaning_swab`)

Record spent swab waste if generated and assign its actual treatment. Report other cleaning waste by specific material and fate.

- Selected flow: Spent lint-free polyester cleaning swab
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_spent_cleaning_swab`
- Sources: cci-vhs-bulletin; ec-pef-allocation-2021

### Process: Replay, digitize and write the source signal (`capture_signal`)

#### Inputs

##### Product flows

###### Capture electricity (`capture_electricity`)

Include VHS deck, any TBC, converter, monitoring, capture computer, encoding, writing and attributable utilities while in capture. Include preview, standby reserved for the job, discarded attempts and recapture when their intervals belong to this process.

- Selected flow: Purchased grid electricity for signal capture
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_capture_electricity`
- Sources: bavc-vhs-transfer; cci-vhs-bulletin; doe-metering-2010; nist-si-energy

###### VHS playback deck (`vhs_deck`)

Record equipment supplied for playback by model and serial. Assign the lifetime share of manufacture, attributable repair and retirement for preparation, playback and any attributable QC use. Keep original VHS cassette manufacture outside this exchange.

- Selected flow: VHS videotape playback deck
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_vhs_deck`
- Sources: bavc-vhs-transfer; cci-vhs-bulletin; ec-pef-allocation-2021

###### Standalone time-base corrector (`time_base_corrector`)

Use only for a separately inventoried device in the transfer path. Keep integrated stabilization hardware in the parent device dataset when already covered.

- Selected flow: Standalone video time-base corrector
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_time_base_corrector`
- Sources: bavc-vhs-transfer; cci-vhs-bulletin; ec-pef-allocation-2021

###### Analog video capture card (`adc_card`)

Attribute a card share only when separately inventoried and absent from the host hardware dataset. Identify a different physical converter as its own input when used.

- Selected flow: Analog-to-digital video capture card
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_adc_card`
- Sources: cci-vhs-bulletin; ec-pef-allocation-2021

###### Capture workstation (`capture_workstation`)

Use the actual workstation lifetime and partition its simultaneous uses. If the same workstation verifies files, include those hours once in this asset ledger. Separate physically distinct QC workstations and displays where material.

- Selected flow: Video capture and encoding workstation
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_capture_workstation`
- Sources: cci-vhs-bulletin; ec-pef-allocation-2021

### Process: Verify and stage the master package (`verify_master`)

#### Inputs

##### Product flows

###### Verification and staging electricity (`verification_electricity`)

Measure local QC processing, second-pass reading, correction verification, checksum creation and staged write, hold and read power. Separate timing from the already measured capture circuit and exclude bundled provider energy already modelled.

- Selected flow: Purchased grid electricity for master verification
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_verification_electricity`
- Sources: bavc-vhs-transfer; cci-vhs-bulletin; doe-metering-2010; nist-si-energy

###### Staging hard disk drive (`staging_drive`)

For a separately tracked local drive include its lifetime manufacturing and retirement share based on capacity use and a distinct throughput driver for demonstrable additional wear. Choose the actual medium, with a separate flow for an SSD or an LTO cartridge when used. A drive included in a host or vendor model is reconciled there.

- Selected flow: Internal hard disk drive for staging VHS preservation masters
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_staging_drive`
- Sources: cci-vhs-bulletin; ec-pef-allocation-2021

###### Temporary supplier file hosting (`temporary_hosting`)

Include purchased staging through both successful handoff and acceptance. Include provider replicas according to its capacity and dataset conventions, identifying whether billed capacity already includes them. Reconcile energy, storage assets and transfer coverage before linking.

- Selected flow: Purchased temporary storage of a VHS preservation master
- Flow property / unit: Information-time / GB·h
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_temporary_hosting`
- Sources: bavc-vhs-transfer; cci-vhs-bulletin; ec-pef-allocation-2021

### Process: Complete handoff and acceptance (`deliver_master`)

#### Inputs

##### Product flows

###### Handoff and acceptance electricity (`handoff_electricity`)

Measure attributable sending, first successful copying, receiver integrity checking and re-deliveries before both completion tests. Count local energy once and separately from purchased network or hosting when those exclude local endpoints.

- Selected flow: Purchased grid electricity for master handoff and acceptance
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_handoff_electricity`
- Sources: bavc-vhs-transfer; rahvusarhiiv-vhs-project; doe-metering-2010; nist-si-energy

###### Master transmission service (`master_transmission`)

Include actual byte traffic for the first handoff and failed attempts and required corrections within the service. Match the underlying dataset's route and coverage. File volume alone does not determine power.

- Selected flow: Purchased network transmission of a VHS preservation master
- Flow property / unit: Information / GB
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_master_transmission`
- Sources: bavc-vhs-transfer; rahvusarhiiv-vhs-project; ec-pef-allocation-2021

###### Physical master delivery SSD (`delivery_ssd`)

For a new SSD supplied with the package include the actual drive count attributable to the delivery. For a reusable courier drive use evidenced full-life usage share. If none is supplied, retain no amount for this flow. Track a different actual carrier in a separate card.

- Selected flow: External solid-state drive supplied to the client for VHS master delivery
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery_ssd`
- Sources: cci-vhs-bulletin; ec-pef-allocation-2021

#### Outputs

##### Product flows

###### Accepted VHS preservation master transfer (`accepted_transfer`)

Count one eligible service with evidence of both successful first handoff and acceptance. The manifest, recorded carrier and constituent master files describe the service.

- Selected flow: Accepted VHS preservation master transfer service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_accepted_transfer`
- Sources: unsd-cpc3-vhs-transfer; bavc-vhs-transfer; rahvusarhiiv-vhs-project

## 7. Allocation and Co-product Handling

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct | Dedicated or separately measured work | Subdivide work orders and assign equipment states, metered energy, consumables, packaging and freight to the relevant cassette, failed run or separately ordered output first. Reconcile timestamps against run and job IDs when equipment has more than one function. | ec-pef-allocation-2021; doe-metering-2010; bavc-vhs-transfer |
| a_shared_batch | Shared batch equipment or room support | For a shared physical pool use measured per-channel use or service-specific occupied minutes for deck and capture time, workstation activity for computing and attributable zone area-hours or measured load for facility support. The denominator is the same driver for every beneficiary over the same pool window, including other jobs and bundled activities. Allocate only the overlapping residual at parent meters. | ec-pef-allocation-2021; doe-metering-2010 |
| a_life | Shared physical assets | Allocate one physical asset's manufacture, eligible repair and retirement over its whole evidenced useful life across all jobs including non-VHS uses and maintenance when attributable. Use device-occupation hours for decks and capture hardware and capacity-time for provisioned staging space. Track queue idle, shared wear or unassigned capacity explicitly and reconcile its allocation to the use that caused the provision. If wear or refresh is the governing life limit use the evidenced driver for that component and the comparable all-use lifetime denominator. For an asset still in service, keep a ledger of its allocated shares and remaining provisioned use with estimated remaining life and uncertainty. At retirement reconcile manufacture, repair and treatment boundaries and adjust the lifetime driver against actual use. The cumulative share of each included lifetime burden must equal one across all periods and users. | cci-vhs-bulletin; ec-pef-allocation-2021 |
| a_failed | Failed transfer or rejected order | Assign preparation, failed runs, recapture, verification and redelivery to the relevant order before counting accepted services. In a representative homogeneous cohort include finally failed orders' attributable burden in the closed cohort numerator. For a stand-alone failed job disclose the actual burden separately and do not report a normalized service with no accepted output. Reconcile opening and closing work in progress by order ID and carry accumulated activity for each unclosed order once to the cohort where it reaches final acceptance or final failure. Exclude open orders from both the closed numerator and N. If a previously counted order is reopened, reverse its prior quantity and associated attribution before rebooking all its work at final closure. | bavc-vhs-transfer; cci-vhs-bulletin; ec-pef-allocation-2021 |
| a_bundle | Bundled edits, access copies or finished storage | Separate the work whose output is a distinct excluded service. Where physical work remains indivisible, allocate using a physical relationship such as measured processor time, storage capacity-time or transmitted bytes for each pool. Use an alternative relationship only with evidence, documented sensitivity and independent review. Transfer logs, acceptance checks and required package sidecars belong to the one service. | bavc-vhs-transfer; cci-vhs-bulletin; ec-pef-allocation-2021 |
| a_provider | Subcontractor, host, carrier, access network or client | Obtain the operation map and assign each activity to one inventory owner. Link a bundled supplier dataset once for its covered geography, equipment, energy, delivery and any end-of-life. Add separate foreground exchanges for confirmed uncovered flows only. Include any material unknown supplier coverage as a gap with a bounded estimate and sensitivity if defensible. | rahvusarhiiv-vhs-project; ec-pef-allocation-2021; doe-metering-2010 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols


| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_incoming_road_freight | prepare_source | incoming_road_freight | consignment and route record | Gross package mass by cassette, route leg, loaded km and carrier share | Collect actual source record with job and time linkage | t·km | Each job, batch or asset event | Covered order intervals to both completion events | Actual provider or receiving endpoint and leg | per reference flow | Raw ID-linked record with calibration or reconciliation as applicable |
| cp_preparation_electricity | prepare_source | preparation_electricity | preparation session meter | Circuit and meters, timestamps, states, measured kWh or matched kW and h, room share | Use interval submeter or measured load by state; reconcile parent and child | kWh | Each job, batch or asset event | Covered order intervals to both completion events | Actual supplying lab, site or host asset | per reference flow | Raw ID-linked record with calibration or reconciliation as applicable |
| cp_cleaning_swab | prepare_source | cleaning_swab | consumable issue log | Actual material and count, single-item measured or documented mass, batch issue | Collect actual source record with job and time linkage | kg | Each job, batch or asset event | Covered order intervals to both completion events | Actual supplying lab, site or host asset | per reference flow | Raw ID-linked record with calibration or reconciliation as applicable |
| cp_shipping_carton | prepare_source | shipping_carton | packing log | Material, component mass, carrier ownership, actual or evidenced lifetime uses | Collect actual source record with job and time linkage | kg | Each job, batch or asset event | Covered order intervals to both completion events | Actual provider or receiving endpoint and leg | per reference flow | Raw ID-linked record with calibration or reconciliation as applicable |
| cp_spent_cleaning_swab | prepare_source | spent_cleaning_swab | waste collection record | Actual waste mass, contamination if any, collection destination and treatment route | Collect actual source record with job and time linkage | kg | Each job, batch or asset event | Covered order intervals to both completion events | Actual supplying lab, site or host asset | per reference flow | Raw ID-linked record with calibration or reconciliation as applicable |
| cp_capture_electricity | capture_signal | capture_electricity | capture equipment meter | Device and meter IDs, state times, kWh or matched kW and h, actual attempts, support share | Use interval submeter or measured load by state; reconcile parent and child | kWh | Each job, batch or asset event | Covered order intervals to both completion events | Actual supplying lab, site or host asset | per reference flow | Raw ID-linked record with calibration or reconciliation as applicable |
| cp_vhs_deck | capture_signal | vhs_deck | serial asset and use ledger | Asset ID and model, preparation and playback clock, all lifetime occupancy, rebuild and retirement evidence | Collect actual source record with job and time linkage | item | Each job, batch or asset event | Study period and all-use lifetime | Actual supplying lab, site or host asset | per reference flow | Raw ID-linked record with calibration or reconciliation as applicable |
| cp_time_base_corrector | capture_signal | time_base_corrector | serial asset and use ledger | Model and serial, signal-path configuration, job and all lifetime occupied hours | Collect actual source record with job and time linkage | item | Each job, batch or asset event | Study period and all-use lifetime | Actual supplying lab, site or host asset | per reference flow | Raw ID-linked record with calibration or reconciliation as applicable |
| cp_adc_card | capture_signal | adc_card | capture device asset ledger | Converter model and integration, job and lifetime occupancy, component inclusion evidence | Collect actual source record with job and time linkage | item | Each job, batch or asset event | Study period and all-use lifetime | Actual supplying lab, site or host asset | per reference flow | Raw ID-linked record with calibration or reconciliation as applicable |
| cp_capture_workstation | capture_signal | capture_workstation | workstation use and asset record | Model and asset ID, full-use lifetime, allocated setup, capture, encoding and QC usage | Collect actual source record with job and time linkage | item | Each job, batch or asset event | Study period and all-use lifetime | Actual supplying lab, site or host asset | per reference flow | Raw ID-linked record with calibration or reconciliation as applicable |
| cp_verification_electricity | verify_master | verification_electricity | verification meter and job file | New read/verification/write and local staging states, meters, timestamps, utility share | Use interval submeter or measured load by state; reconcile parent and child | kWh | Each job, batch or asset event | Covered order intervals to both completion events | Actual supplying lab, site or host asset | per reference flow | Raw ID-linked record with calibration or reconciliation as applicable |
| cp_staging_drive | verify_master | staging_drive | staging asset and capacity log | Drive model and serial, inclusion in server dataset, job byte-hours, complete lifetime usage | Collect actual source record with job and time linkage | item | Each job, batch or asset event | Study period and all-use lifetime | Actual supplying lab, site or host asset | per reference flow | Raw ID-linked record with calibration or reconciliation as applicable |
| cp_temporary_hosting | verify_master | temporary_hosting | provider occupancy and coverage record | Service tier, region, actual occupancy and copies, hours, meter and coverage terms | Export occupancy and check provider scope against billed capacity | GB·h | Each job, batch or asset event | Covered order intervals to both completion events | Actual supplying lab, site or host asset | per reference flow | Raw ID-linked record with calibration or reconciliation as applicable |
| cp_handoff_electricity | deliver_master | handoff_electricity | handoff and acceptance meter record | Sending and receiving site/device, timestamps, kWh or kW and h, confirmed endpoint scope | Use interval submeter or measured load by state; reconcile parent and child | kWh | Each job, batch or asset event | Covered order intervals to both completion events | Actual provider or receiving endpoint and leg | per reference flow | Raw ID-linked record with calibration or reconciliation as applicable |
| cp_master_transmission | deliver_master | master_transmission | network counter and provider scope | Direction, transmitted bytes and retries, route region, included endpoints and storage operations | Read route counters and supplier transfer logs | GB | Each job, batch or asset event | Covered order intervals to both completion events | Actual provider or receiving endpoint and leg | per reference flow | Raw ID-linked record with calibration or reconciliation as applicable |
| cp_delivery_ssd | deliver_master | delivery_ssd | delivery manifest and carrier issue record | Device model and count, carried to client or returned, issue or full reusable uses | Collect actual source record with job and time linkage | item | Each job, batch or asset event | Covered order intervals to both completion events | Actual supplying lab, site or host asset | per reference flow | Raw ID-linked record with calibration or reconciliation as applicable |
| cp_accepted_transfer | deliver_master | accepted_transfer | acceptance and delivery record | Cassette and interval identity, package manifest, QC and fixity checks, first successful handoff and acceptance dates | Reconcile unique IDs to acceptance and delivery evidence | item | Each job, batch or asset event | Job and completion dates | Actual provider or receiving endpoint and leg | per reference flow | Raw ID-linked record with calibration or reconciliation as applicable |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_output | Accepted cohort | N counts each eligible commissioned cassette and interval once when both first successful handoff and actual acceptance are documented. Join the opening ledger and new activities by unique order/interval ID and activity ID. For a period calculation the closed numerator equals opening accumulated activity plus this period activity minus closing accumulated activity, with revisions to any reopened accepted job reconciled once. Include closed failures in the same homogeneous cohort numerator and divide by N only if N is positive. | Cassette register, unique packages, opening and closing work-in-progress ledgers, batch and rejection crosswalk, delivery and acceptance records | Accepted service items and normalized exchanges | unsd-cpc3-vhs-transfer; bavc-vhs-transfer |
| c_power | Direct and shared electricity | Sum measured interval kWh or disjoint measured state kW times hours. Subtract simultaneous covering submeter energy from the parent only for matched circuits and intervals. Allocate relevant residual using the same driver across all beneficiaries and reconcile parent and child totals. Divide attributed kWh by N and convert to MJ only if required. | Meter hierarchy, disjoint state intervals including failure and standby, actual meter location, driver ledger | kWh per item | doe-metering-2010; nist-si-energy |
| c_asset | Specific equipment or reusable carrier | For asset j multiply one item by the cohort driver divided by its same-unit all-purpose full-life driver, then divide by N. Multiply by independently evidenced per-item mass only to link a mass-based dataset. Use separately tracked components or bundled asset life once. End-of-life treatment is additional only where the linked dataset excludes it. | Serial ledger, counterpart uses, projected remaining use and uncertainty or observed retirements, model mass if applicable, supplier system boundary | Fractional equipment item per service or evidenced converted mass | ec-pef-allocation-2021; cci-vhs-bulletin |
| c_ship | Specific freight route and packing component | For each purchased leg multiply allocated gross tonnes by loaded route km and divide by N. If the carrier data include fuel and vehicle assets avoid an extra link to either. Mass of different packing materials is computed from measured actual component mass and issue/return records, using lifetime share for returned reusable packaging. | Leg and mode, shipped and returned mass, actual pack component use, supplier coverage | t·km and component kg per item as distinct exchanges | rahvusarhiiv-vhs-project; ec-pef-allocation-2021 |
| c_data | Staging and transfer | Sum actual GB times retained hours for each staged replica in the covered window using the host's declared capacity basis. Sum actual GB crossing the stated network boundaries for necessary transmissions and retries. Divide each separate total by N. Link matched supplier inventory or derive electricity from its measured facilities and load allocation. Do not add both or use a generic GB-to-kWh factor. | Objects and replicas, byte and time ledger, route endpoints, measured provider coverage | GB·h and GB per item as distinct exchanges | bavc-vhs-transfer; cci-vhs-bulletin; rahvusarhiiv-vhs-project; ec-pef-allocation-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_trace | Comparable service | Require signed scope or verified equivalent and source identity, contract changes, recovery exceptions, exact master format and duration. Compare only with aligned source condition, signal standard, agreed interval and target fidelity; distinguish accepted minutes from capture hours. | Contract or work order, source and file manifests, job QC logs |
| dq_fidelity | Acceptance | Verify package decoding, agreed raster and field order, audio channels, interval completeness, signal and timing defects, and file fixity. Check dropped or repeated frames against the agreed acceptance criteria and distinguish source defects from transfer faults. Compare sender and receiver checksums with algorithm identified. Record accepted source limitations and any redelivery. | Playback and format QC record, checksum manifests, receiver confirmation and acceptance |
| dq_resource | Foreground data | Give the actual geographic sites, period and metered circuits, validity of meters, run state clocks, actual hardware model and whether operating, manufacturing and disposal coverage overlap. Track purchased service scope, evidence quality and primary-data gaps. No default device power, tape length, machine mass, lifetime, file size or generic inventory range. | Timed records, supply terms, metering coverage and asset histories with uncertainty |
| dq_gaps | Uncertainty and representativeness | Test variation of replay retries, dedicated/shared facility energy, electrical source, equipment life and hosting/freight coverage where significant. Identify newer versus refurbished equipment, narrow source tape population and exceptions. Disclose unresolved flows and unmeasured burdens and their effect on intended use. | Sensitivity records, asset logs, representative boundary and dataset limitations |

## 9. Validation Rules

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| v_ref | A normalized dataset is claimed | Require one traceable accepted service item per source cassette and eligible agreed interval. Confirm that native recovered time order and preservation encoding are declared, that each output maps to its source and that the final total N is positive. Tape replay, failed runs, logical replicas and file count shall not inflate N. | unsd-cpc3-vhs-transfer; bavc-vhs-transfer; cci-vhs-bulletin |
| v_cutoff | Completion or multiple organizations | Verify where preparation started, the first successful handoff and actual acceptance, any contracted return shipments and separate customer editing. Count support through both tests and trace failed deliveries. Exclude format changes or archive work beyond the specified transfer. | bavc-vhs-transfer; rahvusarhiiv-vhs-project; cci-vhs-bulletin |
| v_balance | Meter, carrier or supplier overlaps | Reconcile each local meter interval and allocated residual, matching shipper/recipient freight records and supplier coverage. Reject scope overlaps and negative residuals without verified correction. Check hours and other allocation drivers use a consistent numerator and all-beneficiary denominator. | doe-metering-2010; ec-pef-allocation-2021; rahvusarhiiv-vhs-project |
| v_life | Hardware, material or downstream treatment | Check one identity per actual equipment or exchange, observed/documented lifetime scope, no duplicate integrated asset, and correct physical amount and any treatment linkage. Document unmatched flows without guessed UUIDs. | ec-pef-allocation-2021; cci-vhs-bulletin |
| v_qual | Claim of comparison or substitution | Require alignment on material source and signal differences, captured interval and quality, preservation format class, work included through acceptance, geography and data quality. Review any claimed proxy explicitly. | bavc-vhs-transfer; cci-vhs-bulletin; ec-pef-allocation-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Candidate unit process or equivalent aggregate for commissioned VHS preservation master transfer |
| downstream_use | Input where an eligible archival digitization service is required |
| allowed_use | Same carrier, signal and quality envelope and boundary with evidence of acceptance |
| excluded_use | VHS manufacturing, own-account originals, lossy access-only transfer, audiovisual editing, archiving after acceptance and first successful handoff or distribution |
| required_metadata | Reference qualifiers, site and period, meter boundaries, selected equipment models, carrier and supplier coverage, cutoff records |
| required_quality_disclosure | Failed work, treatment and supplier scope, data gaps, allocation total/used shares, sensitivities and unmatched flow UUIDs |
| update_trigger | Change in capture signal chain, target format, scope of accepted interval, delivery and storage coverage, equipment or energy basis |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-vhs-transfer | official_guidance | [UNSD Central Product Classification Version 3.0, explanatory notes, p. 523, 96131–96133](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Preservation-format transfer and adjacent editing/colour correction classes; no operational quantities. |
| bavc-vhs-transfer | extension_guidance | [BAVC Media, Preservation, Transfer Services, Video Formats, At Transfer and On Delivery](https://www.bavc.org/programs/preservation/) | Provider's NTSC VHS offering, real-time monitored capture, lossless or uncompressed file, separate QC and delivery evidence. No default power, material inputs or formal client acceptance term. |
| cci-vhs-bulletin | official_guidance | [Canadian Conservation Institute, Technical Bulletin 31, Digitization Set-up Three, figs. 19–20, Backups, Masters, Edited Masters and Access Files, and Appendix A Video Head Clog](https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/technical-bulletins/digitization-vhs-video-tapes.html) | VHS signal path, options for compression, first master versus edited/access versions, machine maintenance. Examples are not universal quantities or requirements. |
| rahvusarhiiv-vhs-project | official_guidance | [Rahvusarhiiv, Riigikogu istungite videosalvestised 1999–2012 VHSidel, procurement, physical transport and pre/post-delivery checks](https://www.ra.ee/projektid-ja-koostoo/kultuuriparandi-digiteerimine/riigikogu-istungite-videosalvestised-1999-2012-vhsidel/) | Actual third-party VHS file conversion and workflows before separate client editing. Public report does not name the codec or verify full PCR eligibility. |
| ec-pef-allocation-2021 | official_guidance | [European Commission Recommendation (EU) 2021/2279, Annex I §§3.2.1, 4.4.4 and 4.5](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | Adapted system boundary, capital goods screening and multifunctionality hierarchy; not a service-specific factor. |
| doe-metering-2010 | official_guidance | [US DOE FEMP Operations & Maintenance Best Practices Guide 3.0, Ch. 8 §§8.4.5, 8.5.1 and 8.8](https://www1.eere.energy.gov/femp/pdfs/OM_8.pdf) | Adapted location and hierarchy of meter readings and metering plans; no default power or demand. |
| nist-si-energy | standard | [NIST SP 811 Appendix B.9, Energy, kilowatt hour to megajoule](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9) | kWh to MJ conversion only. |
