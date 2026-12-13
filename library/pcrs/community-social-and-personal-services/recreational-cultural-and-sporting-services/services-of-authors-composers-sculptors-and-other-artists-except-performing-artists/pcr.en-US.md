---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.services-of-authors-composers-sculptors-and-other-artists-except-performing-artists
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Commissioned composition and delivery of an original concert score

## 1. Scope and Applicability

An identified commissioner engages a composer or composition team to create one new notated concert work. The service comprises the commission-specific brief, composition and revision, notation and proofing, and successful delivery and acceptance of the agreed digital PDF score package. Include distinct performance parts if the brief requires them. Include internal playback or a short internal reading used to check notation only when it is performed for the score milestone and its resources can be isolated. Record sources, permits or other supplied content as practical commissioning inputs where applicable. The commissioner and commissioning agreement exist before the study's new composition work. The service is delivered through a notated work for future use.

United Nations notes place composer services in 96320 and distinguish performing artists and own-account originals. The Texas Music Teachers Association identifies actual named commissions under a programme that includes premiere performances. The MTNA form describes the score and parts, independent performance/recording obligations, and fee timing linked to delivery and a scheduled premiere. MTNA's later selection upload carries both score and audio. These examples support extracting a separately evidenced score milestone from a bundle. Yale's template independently identifies complete electronic PDF score and parts, possible progress review, final written acceptance and separate premiere rights. MuseScore documents one technical route to export selected parts for reading in PDF. The forms and examples establish credible operations and carry no default time, print and electricity values. [unsd-cpc-composer, tmta-awarded-commissions, mtna-contract, mtna-commission-rules, yale-music-commission, musescore-notation-export]

Exclude a pre-existing score merely licensed or transcribed, an own-account original intended for sale without a contract or known buyer, commissioned standalone arranging of another work, separate typesetting-only services, physical-edition printing/distribution, album production, recorded masters, performance as an output, public rehearsal, premiere, event promotion, broadcast and post-delivery venue use. Exclude audio releases, mock-up deliveries as separate product outputs and standalone rights transfers. A commission with additional duties is eligible only where the accepted score milestone and work for it are identifiable and separable. Document which work a score supplier undertakes and identify any later separately commissioned changes.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.services-of-authors-composers-sculptors-and-other-artists-except-performing-artists |
| classification_refs | CPC 3.0 96320 Services of authors, composers, sculptors and other artists, except performing artists, narrower candidate scope |
| covered_products | Contracted creation and digital PDF delivery of one new concert score for one identified commission, with agreed parts where required |
| excluded_products | Own-account originals, independent reproduction, a rights transaction alone, existing-work transcription and arrangement, performance, recording and distribution |
| representative_product | One accepted commissioned original concert score service package |
| production_route | Contracted brief, score creation and review, notation and proofing, secure handoff of the verified package and commissioner acceptance |
| market_state | Accepted service delivered to the named commissioner as playable notation documents for downstream use |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Compose, revise, prepare and offer for acceptance one contractually specified original concert work as a complete digital score package for its identified commissioner |
| How much | One accepted commissioned concert score service package |
| How well | Verify agreed instrumentation and musical scope, the full score and each required part synchronized to that revision, readable and complete PDF pages, and required identification, performance instructions and credits. Log both commissioning acceptance and access to the exact agreed package. Count accepted scope and exclusions, not musical acclaim. |
| How long or cycle | From earliest identifiable commissioning-specific preparation through both first successful delivery of the accepted package and documented commissioner acceptance. Include corrections and in-scope digital custody until both endpoints have occurred. |
| reference_flow_link | accepted_score_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted commissioned original concert score creation service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Commission and work identifiers, identified buyer and milestone, instrumentation and movements, agreed performance duration and complexity, parts and pages in approved PDF package, version and technical checks, acceptance and successful access dates, actual project sites and subcontracted scope, storage and transfer, materials and disposal and uncertainty |

Count the accepted commission package once. Concurrent co-commissioners of the same work share a single package count. Supporting parts, extracts, superseded versions, trial pages, credit variants and duplicates do not add another item. Treat new works as separate only with documented distinct scope and acceptance. Recorded page count, expected played length and time spent are workload descriptors. They do not replace the delivered package or establish equivalent performances.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_accepted_score | accepted_score_service | Number of items | item | Count one linked package with distinct underlying commission scope, accepted version, completed delivery and approval. Corrected export or re-delivery stays on that count. |
| measure_electric_loads | compose_grid, proof_grid, local_store_grid, shared_office_grid | Energy | kWh | Measure or attribute actual wall or branch energy over active and idle project intervals using verified device/site records. A device rating or human working time alone is insufficient. |
| proof_material_basis | proof_paper, proof_toner, discarded_proof_paper, retired_toner_cartridge | Mass | kg | Use net actual issued or discarded quantity, with tared mass and labels. Where counting sheets, verify the stock's measured sheet mass and multiply once. |
| transfer_and_retention_units | score_wan_transfer, hosted_score_storage | Data volume and duration | GB or GB h as listed | Use actual transferred bytes and timestamped stored capacity-time, documenting decimal/binary basis and provider replication. Keep them separate from electrical energy. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An identified commissioner and a distinct contract or evidenced commission with approved creative and technical brief and ownership/usage responsibilities. |
| starting_condition_role | Existing prompt, approved reference materials and contract rights define the work. Do not reassign original creation of previously produced references. |
| product_classification_scope | Original concert-music composition and accepted PDF score/parts provision under commission |
| recursive_input_rule | Link actual equipment, venue operation, energy, proof materials, contracted engraving/proof work, data handling and residual treatment to comparable local or supplier records. Use one path for each directly supplied digital or printed activity. |
| upstream_dataset_requirement | Match actual device and lifetime, supply region and background electricity, stocks/formulations, contract providers/inclusions, transfer and holding boundary, and verified treatment destinations. |
| disclosure | Declare effective contract and related roles, accepted scope and versions, gates, analog sketches and digital workflow, work sites, material/energy sources and cuts. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_commission | compose_score | Confirm this is creation ordered by an identified commissioning party before the studied creative work. Keep previously existing compositions and client reference assets separate, and include actual handling and permission-related office work required for the brief. | unsd-cpc-composer, mtna-contract, yale-music-commission |
| boundary_bundles | compose_score, engrave_proof | Record a written split of score writing and preparation from the performance, recording, award submission, event promotion and rights-only activity. Use project logs and supplier evidence to separate bundled processes. If the physical score work cannot be separated with evidence, hold the package for applicability review. | tmta-awarded-commissions, mtna-contract, mtna-commission-rules, yale-music-commission |
| boundary_closure | deliver_package | Close at the later of documented commissioner acceptance and first successful receipt of that accepted version. If a corrected version is needed, include revision, export, proof, storage, transfer retry and acceptance of the corrected package. Payment, premiere and award submission do not define the score gate. | mtna-contract, mtna-commission-rules, yale-music-commission |
| boundary_support | support_assets | Attribute actual premises, devices, proofing and any pre-closure data handling. Exclude staff commuting and downstream rehearsal, reproduction, archiving, performance and distribution. Identify lifecycle coverage of capital and verifiable waste treatment of in-boundary production. | pef-physical-allocation, itu-l1410-score |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `compose_score` | Commission brief, composing and revision | required | Track a distinct original work from approved brief and source inputs through composition, review and actual score-specific revisions. | creative service production | per reference flow |
| `engrave_proof` | Notation, parts preparation and proofing | required | Prepare the agreed score/parts and check notation, consistency and export; divide out any independently outsourced tasks. | score and delivery package preparation | per reference flow |
| `deliver_package` | Delivery and confirmed acceptance | required | Connect same-version approval and successful access, and retain pre-closure storage and retries within scope. | reference service output | per reference flow |
| `support_assets` | Shared workspaces and equipment life | required | Attribute installed assets and shared premises on physical records, including actual maintenance and retired items. | resource and equipment support | per reference flow |

The cards specify representative exchanges. Include each exchange when its stated conditions occur. Verify its actual supplier or recipient.

### Process: Commission brief, composing and revision (`compose_score`)

#### Inputs

##### Product flows

###### Delivered grid electricity for commission-specific composing (`compose_grid`)

Record AC energy for active composition, keyboard/monitor operation and related idle or review sessions where actual. Count the whole metered device chain once and partition it if the same device later supports other tasks.

- Selected flow: Delivered grid electricity for commission-specific composing
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_compose.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_compose`
- Sources: `itu-l1410-score`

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

### Process: Notation, parts preparation and proofing (`engrave_proof`)

#### Inputs

##### Product flows

###### Delivered grid electricity for notation, PDF export and in-house proofing (`proof_grid`)

Measure practical engraving and preparation of parts, software rendering, internal playback and self-run proof printing where used by the commission. Keep any branch already attributed to composition or a supplier out of this entry.

- Selected flow: Delivered grid electricity for notation, PDF export and in-house proofing
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_proof.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_proof`
- Sources: `musescore-notation-export`; `itu-l1410-score`

###### Uncoated office paper for score proofing (`proof_paper`)

Use when the provider actually prints or marks proof pages with this stock. Count failed or replaced sheets as used and link actual suppliers and re-use or waste. Separate other stocks where present.

- Selected flow: Uncoated office paper for score proofing
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_paper.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper`
- Sources: `musescore-notation-export`

###### Dry laser toner used for score proof printing (`proof_toner`)

Use for separately linked in-house dry-toner powder. Keep net actual powder consumption separate from whole cartridge mass and from any inventory already included in the supplied cartridge. Match printer and actual coverage; record an alternative formulation in its own exchange if used.

- Selected flow: Dry laser toner used for score proof printing
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_toner.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_toner`

###### As-supplied laser printer toner cartridge used for proofing (`supplied_toner_cartridge`)

Use the actual sourced cartridge when needed. Attribute consumable life across compatible documented printing usage. If the linked cartridge inventory includes supplied powder, preserve powder as a physical reconciliation field and do not count it as a second burden.

- Selected flow: As-supplied laser printer toner cartridge used for proofing
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_cartridge_in.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cartridge_in`

###### Purchased music notation engraving for the commissioned score (`contracted_engraving`)

Include one documented supplier work package only when separable engraving or parts production is procured for the commission. Connect its actual operator boundary and energy/media handling, and omit direct device or proof costs already included in its inventory.

- Selected flow: Purchased music notation engraving for the commissioned score
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_engraving.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_engraving`
- Sources: `yale-music-commission`; `mtna-contract`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

###### Separately discarded printed score proof paper (`discarded_proof_paper`)

If physically separated and handed to a receiver, weigh actual discarded proofs by net mass and log print stock, security disposal handling, condition and waste fate. Where disposed as a mixed stream record only its measured actual mixed flow and classify this card as not applicable for that stream.

- Selected flow: Separately discarded printed score proof paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_paper_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper_waste`

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Delivery and confirmed acceptance (`deliver_package`)

#### Inputs

##### Product flows

###### Delivered grid electricity for dedicated local score storage (`local_store_grid`)

Meter or allocate local storage and backup power through acceptance and first successful receipt of the accepted version. Account for copy and backup device duty only outside already measured workstation or office branches.

- Selected flow: Delivered grid electricity for dedicated local score storage
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_local_store.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_local_store`
- Sources: `itu-l1410-score`

###### Purchased hosted digital storage for the commissioned score files (`hosted_score_storage`)

Apply only to real separately allocated hosting and retain the provider's region and storage boundary. Use actual capacity-time extending no later than closing both accepted delivery and approval gates. Account for replicas once within the declared provider profile.

- Selected flow: Purchased hosted digital storage for the commissioned score files
- Flow property / unit: Data capacity over time / GB h
- Amount rule: Attributable quantity per reference flow from cp_hosted.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hosted`
- Sources: `itu-l1410-score`

###### Purchased wide-area network transfer of commissioned score files (`score_wan_transfer`)

Use when a separately attributable network path is part of the commission. Record actual approved-version and review traffic and retries through closure. Reconcile receiver and sender records, local equipment draw and any bundled storage egress once per actual physical scope.

- Selected flow: Purchased wide-area network transfer of commissioned score files
- Flow property / unit: Transferred data volume / GB
- Amount rule: Attributable quantity per reference flow from cp_network.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_network`
- Sources: `itu-l1410-score`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

###### Accepted commissioned original concert score creation service (`accepted_score_service`)

One service package with the final PDF score and any agreed separate parts under one commission identifier, both deemed usable/approved and successfully accessed. Count linked deliveries and revisions once and retain date and version proof.

- Selected flow: Accepted commissioned original concert score creation service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_handoff`
- Sources: `yale-music-commission`; `mtna-contract`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Shared workspaces and equipment life (`support_assets`)

#### Inputs

##### Product flows

###### Computer used for score notation and composition (`notation_workstation`)

Represent the actual workstation, integral components and physically matched useful-life share. For a device shared by composing and proofing count hardware production and retirement once, and record replacement components separately when sourced apart.

- Selected flow: Computer used for score notation and composition
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_computer_life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_computer_life`
- Sources: `musescore-notation-export`; `itu-l1410-score`

###### Electronic MIDI keyboard controller for composition input (`midi_keyboard`)

Only if used at composition or verification with an identified unit. Attribute lifetime load by compatible use hours or equivalent deployments, and avoid counting dedicated hardware featured in another equipment bundle.

- Selected flow: Electronic MIDI keyboard controller for composition input
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_keyboard_life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_keyboard_life`
- Sources: `pef-physical-allocation`

###### Laser printer used for internal score proofing (`proof_laser_printer`)

Use only if internal hard-copy proofing is performed. Attribute equipment by actual comparable impressions or suitable measured duty against evidenced useful life. Do not repeat printer manufacture if covered by a purchased print/engraving service.

- Selected flow: Laser printer used for internal score proofing
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_printer_life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_printer_life`
- Sources: `musescore-notation-export`; `pef-physical-allocation`

###### Delivered grid electricity for attributable writing-office operation (`shared_office_grid`)

Reconcile whole workspace loads with devices already measured. Allocate eligible lighting, ventilation and distribution power and idle by measured zone and demand or validated physical driver. The entirety of the home or studio utility bill cannot be assigned to the score.

- Selected flow: Delivered grid electricity for attributable writing-office operation
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_office.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_office`
- Sources: `pef-physical-allocation`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

###### Separately collected spent toner cartridge from score proofing (`retired_toner_cartridge`)

Weigh the discarded returnable unit with any retained contents. Record whether actually returned, recycled or treated and ensure upstream cartridge profile or printing service has not already counted that handling.

- Selected flow: Separately collected spent toner cartridge from score proofing
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_cartridge_out.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cartridge_out`

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocate_project | distinct commissions, attempts and WIP | Use commission and revision records to assign directly observable work, failed drafts and resubmission attempts. Track open projects with their original resource records until closure. Attribute irreversible termination burdens to the same representative completed commission cohort when demonstrably part of providing that service; report scope and keep speculative proposals, unrelated works and standalone performances separately handled. | yale-music-commission, pef-physical-allocation |
| allocate_separable_tasks | bundled production and subcontracting | Prefer direct physical subdivision of composing/engraving and other contracted tasks. Link a supplier engraving package once for the covered tasks and document remaining workloads. A separate recording, premiere or publication obligation is not part of the score inventory merely because a contracted fee bundles it; hold scope if the work cannot be resolved. | mtna-contract, yale-music-commission, pef-physical-allocation |
| allocate_workspace | compose_grid, proof_grid, local_store_grid, shared_office_grid | Reconcile devices with parent circuits, split direct task loads first and use a verified physical driver for the remainder, such as equivalent active device-duty for shared tasks and conditioned area-times for comparable occupied zones. Allocate idle to all operational beneficiaries as appropriate. Do not use quote, fee percentage or elapsed contract time as a substitute. | itu-l1410-score, pef-physical-allocation |
| allocate_life | notation_workstation, midi_keyboard, proof_laser_printer, supplied_toner_cartridge, retired_toner_cartridge | Attribute each actual asset or consumable by matched project use against compatible lifetime use. Follow serial/model, condition, repair and purchase boundaries. For a shared printer and cartridges, use actual comparable impressions or physically related duty and assess uncertainty where print coverage differs. Do not repeat production/retirement under a supplier profile. | itu-l1410-score, pef-physical-allocation |
| allocate_media | local_store_grid, hosted_score_storage, score_wan_transfer | Match pre-closure digital quantity scope with actual activity boundaries. For shared storage consider recorded capacity-time and I/O when they reflect the operation. Meter actual traffic if possible, identify failed uploads or revisions, disjoint transmissions and covered supplier paths. Do not add a default kWh per GB. | itu-l1410-score, pef-physical-allocation |
| allocate_existing_material | joint commissioners and creative source assets | Treat multiple commissioners' contributions and copies of the same work as one service scope. If reused client material is required, record actual reception and handling; the original production of the existing material is outside the assigned creation burden. Document a physical split for independent additional services or newly delivered works. | unsd-cpc-composer, mtna-contract, pef-physical-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Link brief, composition, proofs, authority, asset logs, package revision, supplier receipt and actual handoff with a stable commission key. Use primary measurements and logged boundaries before justified proxies. Never collapse handwritten sketch, internal checking, separately contracted work and different delivered outputs into one assumed resource rate.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_compose` | `compose_score` | Delivered grid electricity for commission-specific composing | device power and creative task log | Commission ID, site, draft version, active and idle devices, meter period, private/non-scope use | Match actual composition intervals to device AC readings including corrections and testing. Subdivide any same-device usage for other tasks. | kWh | Per session or measured sample | All eligible revisions through closure | Home/studio composition station under provider control | per reference flow | Meter/demo boundaries, calibrated device readings and task activity log |
| `cp_proof` | `engrave_proof` | Delivered grid electricity for notation, PDF export and in-house proofing | preparation/export activity and power log | Score version, part work, proofing mode, retries, engine or printer, electricity and overlap | Directly meter useful workstation, display and proof printer duties or subdivide bounded observed loads. Check alternative uses. | kWh | Per preparation, revision or proof print | Include all represented versions through accepted scope | Notation workstation and attributable proof equipment | per reference flow | Score version and export/print log plus meter calibration |
| `cp_paper` | `engrave_proof` | Uncoated office paper for score proofing | stock issue and actual sheet weights | Stock/lot/size, labels, clean issue, reuse or rejects and net batch weight | Weigh net used paper or use measured same-lot sheet mass to convert counts. Reconcile test/rejected print and finished proofs. | kg | Per batch or proof period | Matched stocks and held/output windows | Actual internal proof papers | per reference flow | Net stock records and scale calibration |
| `cp_toner` | `engrave_proof` | Dry laser toner used for score proof printing | printer supply weight and inventory log | Formulation, cartridge grouping, meter or weights, coverage, residuals and eligible pages | Measure net toner consumed excluding packaging or use verified extraction from cartridge service records; allocate checked printer activity. | kg | Per printer supply change or observed batch | Include reruns and tracks across device service | In-house device using dry toner | per reference flow | Net use, actual formulation, packaging and toner separation |
| `cp_cartridge_in` | `engrave_proof` | As-supplied laser printer toner cartridge used for proofing | SKU stock and used print duty | Cartridge model, supplied bill and powder inclusions, actual operations, impressions and use until replacement | Use invoice, compatible actual activity and demonstrated useful consumable life. Reconcile replacement and residual powder and avoid duplicate physical inputs. | item | Per consumable issue/change | Documented actual use through turnover | Same in-house proof device and supplier | per reference flow | Supplier/material inclusion and usage-counter evidence |
| `cp_engraving` | `engrave_proof` | Purchased music notation engraving for the commissioned score | actual paid subcontract record | Vendor and milestone, task specification, accepted scope, supplied data, included physical scope | Read actual separable vendor declaration and invoice including scope and receipts. Do not repeat tasks already in separate device and utility exchanges. | item | Per documented work package | Project activity and boundary matching accepted score | Commissioned production of specified score/parts only | per reference flow | Supplier declaration, order and material/work/delivery scope |
| `cp_paper_waste` | `engrave_proof` | Separately discarded printed score proof paper | tared separated proof waste and receipt | Proof stock, tare, net disposed, hold, separate/mixed state, receiver | Weigh actual paper stream and verify real end receiver with any security handling. Do not count within mixed outlet twice. | kg | Per waste batch and pickup | Within measured production or linked later actual transfer | Only independently transferred proof paper | per reference flow | Weigh log, outbound tracking and disposition evidence |
| `cp_local_store` | `deliver_package` | Delivered grid electricity for dedicated local score storage | meter and active/idle storage occupancy log | Local fixture, active/idle schedule, used capacity-time, copy locations and closure | Meter local retained-device draw, partition workload/idle shares when shared and compare existing workstations, office and supplier coverage. | kWh | Per actual storage observation | Start of custody until both endpoints occur | Onsite and provider-controlled storage circuits | per reference flow | Known circuit scope, storage timing and actual close-out |
| `cp_hosted` | `deliver_package` | Purchased hosted digital storage for the commissioned score files | contract tenancy occupancy and region | Service region, byte unit, retention windows, copies, provider energy/hosting and network inclusions | Use timestamped tenant/provider logs for actual occupied capacity and duration. Check copies, retention, and duplicated transfer scope. | GB h | Per retained window or applicable invoice | Use before the acceptance and delivery closure | Offsite purchased storage actually used | per reference flow | Provider region and declaration, activity export and scoped invoice |
| `cp_network` | `deliver_package` | Purchased wide-area network transfer of commissioned score files | file transfer and network scope log | Authorized event IDs, bytes and unit basis, client version, first and failed delivery attempts and links | Measure event traffic by attributable route with actual receipt and include failed transfers. Deduplicate different records from the same segment. | GB | Per network event or provider period | Review, receipt attempts and eventual agreed delivery/acceptance | Selected external WAN paths only | per reference flow | Version and transfer event logs, provider included scope |
| `cp_handoff` | `deliver_package` | Accepted commissioned original concert score creation service | contract and accepted-version delivery record | Work and commission, total score/parts and checksum, digital contents, acceptance, successful access and open/closed state | Inspect actual score file and part manifest, confirm same accepted version is accessible to commissioner, and link written approval and successful receipt. Count once. | item | Per delivery/rework and closure | Whole traced order with approved and received revision | Identified commissioned score package | per reference flow | Agreement, PDF checks, acceptance and delivery record |
| `cp_computer_life` | `support_assets` | Computer used for score notation and composition | computer asset serial and duty/useful life | Node serial, configuration, measured active and standby, expected or measured life, replacement and EOL | Link actual equipment through composition and engraving supply, deduplicate same serial and select documented comparable life duty. | item | Per equipment change and qualifying duty | Matching actual representative duty and asset life | Existing and purchased workstations actually used | per reference flow | Asset serial, purchase and measured use; treatment boundary |
| `cp_keyboard_life` | `support_assets` | Electronic MIDI keyboard controller for composition input | keyboard asset and use evidence | Equipment identity, actual use time/deployments, condition, lifetime use and retirements | Record used standalone keyboard and allocate via actual use over the compatible proof of life. Separate use and materials of distinct instrument classes. | item | Per recorded deployment | Lifetime record and actual eligible project | Only electronic MIDI controller when used | per reference flow | Inventory, activity logs, retirement data or declared scenario |
| `cp_printer_life` | `support_assets` | Laser printer used for internal score proofing | proof printer impression and inventory records | Model, owned/leased, actual impression or duty, installed parts and life/use | Track actual counter/duty and compatible supported useful life. Reconcile any purchased service tasks with the same asset path. | item | Per counter reading and maintenance | Supported useful life and eligible proof use | Only actual in-house proof equipment | per reference flow | Counter history, asset and service invoices |
| `cp_office` | `support_assets` | Delivered grid electricity for attributable writing-office operation | workspace submeter and physical activity split | Workspace, circuit total and metered-excluded operations, lighting and air duty, user splits | First reconcile direct devices to parent meter, then measure actual comparable physical driver for eligible common activity only. | kWh | Per bill window and actual duty sample | Schedule, weather and concurrent occupants | Shared home, office or studio premises | per reference flow | Main meter, branch/calibrations and actual reconciled residual |
| `cp_cartridge_out` | `support_assets` | Separately collected spent toner cartridge from score proofing | retirement return and actual net disposal | Cartridge model/net mass, remaining contents, sender and actual receiving treatment | Tare waste package net of the external transport box, confirm actual reuse/treatment and whether already covered by procurement. | kg | Per actual return, disposal and recorded event | Consumable use interval through verified transfer | Standalone replaced cartridge from in-scope printing | per reference flow | Receipt and net weight with asset and purchase links |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_closed_scores | accepted_score_service | Let N be the integer count of distinct eligible score packages for which access and acceptance of the same final version are both documented in the closed cohort. N must be positive. | Contract, accepted manifest, package/version identity and receipt | N score service packages | mtna-contract, yale-music-commission |
| project_normalization | all inventory rows | For each non-reference exchange divide the closed cohort's attributed direct and validated shared activity by N. Include compatible failed work and retries as documented. Keep open work and out-of-scope segments separate rather than creating unaccepted output. | Observed exchange amounts, matched allocation, failure record, N | Actual quantity per reference flow | pef-physical-allocation |
| power_subdivision | compose_grid, proof_grid, local_store_grid, shared_office_grid | Subtract nonoverlapping directly assigned loads from corresponding metered pool totals. Assign the common remainder through physically validated eligible demand over total qualifying and other demand served by that meter. Reconcile direct, excluded, allocated and unassigned amounts to observed total. | Continuous or device meter data, work duties, coverage across occupants | Reconciled direct and allocated energy | itu-l1410-score, pef-physical-allocation |
| asset_fraction | notation_workstation, midi_keyboard, proof_laser_printer, supplied_toner_cartridge, retired_toner_cartridge | For each item use its eligible duty over its evidence-backed total lifetime duty on the same basis, then divide its portion by N. Before applying portions check the bill of supplied components and whether manufacture or end-of-life is already captured. | Actual task use, supported technical life and service boundaries, N | Asset-unit or separately allocated retired mass per reference flow | itu-l1410-score, pef-physical-allocation |
| digital_quantities | local_store_grid, hosted_score_storage, score_wan_transfer | Sum GB multiplied by retained hours over evidenced storage intervals through closure. Sum actual network GB across disjoint included events/routes with failures. Physical energy/treatment belongs to its measured device or linked provider activity, not the aggregate capacity as a universal energy coefficient. | File occupancy, timestamps, network bytes, provider boundaries | Capacity-time and network activity quantities | itu-l1410-score |
| material_proof_balance | proof_paper, proof_toner, supplied_toner_cartridge, discarded_proof_paper, retired_toner_cartridge | Reconcile actual issue, return and held inventory to proof work and disposal. Report paper and powder physically even where a contracted bundle includes their burden. Use actual material routing per outbound stream, allowing reuse but not assumed recycling credits. | Stock/weights and actual receiving records | Material flows and verified disposal routes | pef-physical-allocation |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_commission | contract and work provenance | Verify an identified responsible buyer and original commissioned creation scope before writing. Document agreed instrumentation, musical scope, conditions for work/copyright, and contracted exclusions. | Agreement or written commission record, work and version evidence |
| quality_notation | accepted deliverable | Check required number and version of score and parts, order, legibility, correct instrument titles and transpositions when required, consistent directions, PDFs opening on a supported reader, and accepted delivery. | Agreed checklist, independent or recorded technical proofing, receipt and acceptance |
| quality_load | all material activity | Preserve actual active/idle and storage/circuit windows, provider coverage, shared meters, digital paths, asset lives and stock. Where actual devices produce separate paper, ink, balancing services, air emissions, heat or transport of material significance, add one atomic exchange for each and report unsupported measurements. | Meter calibrations and logs, supplier declaration, workspace physical drivers and material receipts |
| quality_assertions | result interpretation | State which quantities were measured, linked, justified proxies, evidenced zero, outside scope or missing. Keep rates special to this production and retain uncertainties and performance-context differences. | Transparent inventory and provider scope, technical metadata, sensitivity records |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_scope | compose_score, engrave_proof | Require identified commissioning party and original directed score creation. Reject a pre-existing score sale or license, separate arranging/recording, or a bundle for which the score work is not distinguishable. Do not derive market scope from payment forms alone. | unsd-cpc-composer, tmta-awarded-commissions, mtna-contract, yale-music-commission |
| verify_gate | accepted_score_service, deliver_package | Confirm a unique accepted usable package and successful receipt of that version before/at closure. Require all required parts and same work identity. Do not count partial, failed or unapproved versions as delivered output. Premiere, awards and payment are separate milestones. | mtna-contract, mtna-commission-rules, yale-music-commission, musescore-notation-export |
| verify_resources | compose_score, engrave_proof, support_assets | Require equivalent time and physical basis of each allocation, vendor boundary, device bill and supported positive duty denominators. Include closed-process retries, correct held work, device overlap and actual ingredient and waste routing. Do not turn physically unknown amounts into zero. | pef-physical-allocation, itu-l1410-score |
| verify_storage_closure | local_store_grid, hosted_score_storage, score_wan_transfer | Inspect retention/export and replica coverage through the later of acceptance and successful receipt of the accepted version. Exclude subsequent publishing or archiving and avoid duplicate storage or network burdens. | itu-l1410-score, mtna-commission-rules |
| verify_comparable_output | results | Require comparable commissioned workload scope, instrumentation, format, quality criteria, expected playing duration, proof/part requirements and delivery/support boundaries for comparisons. Distinguish an accepted score from an actual recording or performance. | yale-music-commission, unsd-cpc-composer |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground commissioned original concert composition and accepted score delivery |
| downstream_use | Model the identifiable score-making service as an input into future authorized uses or compatible commissioning comparisons |
| allowed_use | Matching original commissioned scope with proved technical package and acceptance/receipt, documented supporting resource boundaries |
| excluded_use | Own-account originals, copyright reassignment alone, generic writing/arts labor, printing or media manufacture, performance or recording footprint |
| required_metadata | Reference qualifiers, scoped contract and revision logs, actual electricity/physical materials, cloud and disposal, and exclusions |
| required_quality_disclosure | Comparability conditions, WIP/failures, equipment scope and life, actual digital/store/transport scope and unresolved identity or process evidence |
| update_trigger | Change in supplied role, accepted deliverable, archive/delivery closure, contractual split, actual equipment or representative work and accounting conditions |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-composer | official_guidance | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, PDF p. 526 (96310, 96320, 96330 and own-account note). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Separate commissioned composer services, performing artists and own-account score originals from each other. |
| tmta-awarded-commissions | literature | Texas Music Teachers Association, “Commissioned Composer”, selection/commission and “Past Winners”. https://www.tmta.org/pages/commissioned-composer | Real association commission assignments together with a programme premiere. No score-only executed contract, actual resources or acceptance receipts are implied. |
| mtna-contract | literature | Music Teachers National Association, “MTNA Commissioned Composer Contract”, PDF p. 1, Exhibit A p. 3 and Rights p. 4. https://www.mtna.org/_Library/_documents/samplecommissioningcontract.pdf | Model commission, independently described production and delivery of score/parts, premiere, recording and payment timing. |
| mtna-commission-rules | literature | Music Teachers National Association, “Commissioning Rules & Regulations”, score and recording submission and archive. https://www.mtna.org/Commissioning_Rules_and_Regulations.html | Distinct score and recording deliveries for later award submission. The portal timing is not the score-only service gate. |
| yale-music-commission | literature | Yale University Music Commission Agreement Form 3210 FR.09, revised January 12, 2021, PDF p. 1 §§1–3. https://your.yale.edu/sites/default/files/2025-03/3210_fr.09_yale_university_music_commission_agreement.pdf | University's form for original commission, complete digital PDF scores/parts, progress review and separate final written acceptance and premiere rights. |
| musescore-notation-export | handbook | MuseScore Studio Handbook, “File export”, “Exporting your score” and “Graphical formats: PDF”. https://handbook.musescore.org/file-management/file-export | Software example of exporting specific parts and readable PDF scores. No device, capacity or material rate adopted. |
| itu-l1410-score | standard | ITU-T L.1410 (11/2024), §§7.1.5 and 7.3.3.9, PDF pp. 31 and 59 (printed pp. 19 and 47). https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT asset operating life and network/data centre traffic/transaction allocation principles. No composer-specific energy or default data factor. |
| pef-physical-allocation | method_factor | European Commission Recommendation (EU) 2021/2279 corrected consolidated text, Annex I §4.5, PDF pp. 87–88. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Subdivide shared load first and attribute remaining physical activity. |
