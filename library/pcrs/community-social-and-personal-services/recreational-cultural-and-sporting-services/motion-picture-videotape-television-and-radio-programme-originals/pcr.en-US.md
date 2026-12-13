---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.motion-picture-videotape-television-and-radio-programme-originals
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Own-account digital documentary feature originals for outright sale

## 1. Scope and Applicability

This PCR applies to a completed original of a digitally captured, live-action documentary feature created on the producer's own account for prospective outright sale with all attendant property rights in the documentary original. The producer initiates and controls creation, bears production risk and has no contract to create the original for another party. Require dated evidence of the whole-original sale objective during production, such as an approved investment or sales plan or an original offered for whole-rights acquisition, consistent with the actual grants, financing and property records. Conditional interest from a possible buyer does not establish a commission. A binding production obligation to an identified client, a whole-rights acquisition commitment before master completion, or a buyer's contractual control of production falls outside this narrower scope. Grant, donor or equity support can finance own-account creation if the underlying terms preserve producer responsibility and the evidenced sale objective. (`unsd-cpc3-film-originals`, `sundance-unrest-case`, `sec-documentary-rights-sale`)

The reference product is the first completed expressive original, identified by the reproducible audiovisual master and its documented producer-held rights. A transfer of a file, a temporary or territorial distribution licence, or the label “all-media rights” does not establish assignment of the complete property. Recognize acquired clip, music, contributor and underlying rights as documented conditions of the original. Do not require public exploitation or closing a sale to count a technically completed and verifiably deposited original. Unrest illustrates producer-initiated documentary development, field and remote recording and financing before release. Its documented window licences establish neither its whole-rights sale objective nor eligibility here. The recorded acquisition of two incomplete documentary properties illustrates the scope of assignment wording and remains outside the completed-original reference. (`sundance-unrest-case`, `pbs-unrest-interview`, `sec-documentary-rights-sale`, `oecd-film-originals`)

This PCR excludes contract production services for others including film/television (96121) and radio (96122), sound recordings as original outputs (96113), rough cuts, rushes, separately sold footage, pure archive-compilation without new live-action capture, fiction, animation-only and episodic television or radio. Screenings, platform adaptation, distribution copies and subsequent copyrights or rights transactions do not create another copy of the reference original. (`unsd-cpc3-film-originals`, `oecd-film-originals`, `dci-digital-master-142`)

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.motion-picture-videotape-television-and-radio-programme-originals |
| classification_refs | CPC 3.0 96123, narrower |
| covered_products | Own-account digitally captured documentary feature original created for prospective outright sale with its attendant property rights |
| excluded_products | Commissioned movies/television/radio, pre-completion acquisition commitments, incomplete projects and rough cuts, licensed uses, footage alone, fiction, archive-only compilation, copies and exhibition |
| representative_product | One first completed verified documentary original with picture and assembled soundtrack plus required master components |
| production_route | Producer-initiated development → actual original filming and sound acquisition → edit, conform, colour, sound and finish → verify and deposit first completed master |
| market_state | First completed master in documented custody, with evidence of producer risk and intended original-and-rights sale independent of actual closing date |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete and place in verified custody one first audiovisual master that embodies an eligible own-account documentary original |
| How much | One title and first approved version, containing its complete picture/sound presentation and required supporting components |
| How well | Actual producer and custodian criteria for picture, soundtrack, synchronization, subtitles where required, integrity and rights documentation |
| How long or cycle | Documented own-account development to later of final original approval and verified first master custody, with intervening work included |
| reference_flow_link | `completed_documentary_original` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed own-account digital documentary feature original |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | production entity and title ID; version and running time; field/remote acquisition and sites; master picture and sound and subtitle composition; own-account role with responsibility and risk; financing and any pre-completion obligations; dated whole-original sale objective and rights chain; producer approval and first verified master custody times; initial custody and storage scope; source content and supplier attribution |

Maintain title, master version, components and rights as distinct fields. A picture sequence, printmaster, subtitle file, checksum manifest, safety copy or unaltered export can belong to the same original. Eligible completed equivalents in a cohort count once per distinct original. Unfinished titles, discarded shoots and format reprints do not contribute completed counts.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `original_count` | reference product | Number of items | item | Use cp_master to count the unique title and first accepted master after content approval and verified custody. Retain outtakes, failed renders and revisions in the same project's relevant inventory. |
| `record_energy` | actual electricity | Energy | MJ | Keep source, voltage, stage, meter and original kWh. Convert attributable kWh to MJ by multiplying by 3.6. Internal generation and energy drawn from previously charged batteries must reconcile with their actual source. |
| `shot_and_device_time` | production and assets | Time | h | Capture equipment states and actual occupation. Separately record filming time, standby, edit, render and archiving. Finished runtime is descriptive and cannot alone indicate any stage energy. |
| `custody_units` | data or physical custody | Data volume, capacity-time or measured mass | GB, GB·h or kg | Record actual stored and transferred bytes and actual media mass separately. Declare decimal/binary convention. No generic conversion from bytes or storage-media mass to electricity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Producer starts attributable own-account development for an identified documentary project. Declare existing diary, footage, music, equipment and facilities with their provenance. |
| starting_condition_role | foreground_start |
| product_classification_scope | Digitally captured documentary feature original with first completed version, technical and editorial approval and verified initial master custody, created for full original-and-rights sale without contract manufacture for another actor |
| recursive_input_rule | Use a scoped upstream source inventory for externally made picture, independently made score or recording and contracted services when available. Internal new footage remains in this foreground. Link one evidenced attributable share and preserve the boundary between work, clips and carriers. |
| upstream_dataset_requirement | Match actual equipment, facility, transport, digital services, energy and materials by supply, period, scope and units. Retain missing source inventory as uncertainty; licences do not supply exchange amounts. |
| disclosure | Declare the role of independent producers, investors, prospective buyers and suppliers, finance/contract chronology, footage genealogy, master components and rights restrictions, custody and cutoff, and excluded downstream stages. |

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| `establish_own_account` | Before linking a dataset to this reference | Document producer risk and control, contemporaneous whole-original sale objective, other finance/approval obligations and absence of a prior production or acquisition contract for this master. Distinguish preliminary interest, component service procurement, co-production and actual pre-completion ownership obligations. Do not infer the absence of a contract from later acquisition or festival paperwork. | unsd-cpc3-film-originals, sundance-unrest-case, sec-documentary-rights-sale |
| `make_documentary` | Actual development, capture and finishing | Include story research, access scouting, rights/consent and editorial preparation, attributable field and remote capture of picture and sound, crew and gear movement, ingest, assembly and rework through picture lock, grade and conform, sound edit and mix, actual accessibility components and final quality review. Include actual failed development paths, unused shoots and render repeats that serve the same original. | pbs-unrest-interview, bafta-albert-accelerate-2025, oecd-film-originals |
| `account_custody` | Closing the first reference original | Document first approved complete master and first verified custody as separate events. Custody may be inside the producer's secure storage or with a designated master repository. Include attributable temporary backup, conformance repair and required first master transfer until both have occurred. A later distributor handoff, market servicing, licence, conversion or ongoing retention after both events is separate. | dci-digital-master-142, oecd-film-originals |
| `bind_suppliers` | Actual shared or outsourced operation | Include attributable mains and direct fuel, travel/accommodation, materials, screening utilities, asset equipment use, occupational facilities, and actual waste across all production actors. Use one reconciled inventory for each purchased operation or actor-executed task. Separate downstream cinema playout, replicating or packaging distribution copies, promotion and audience travel/viewing. | bafta-albert-accelerate-2025, ec-pef-allocation-2021 |

## 6. Process Inventory Structure

Keep one exchange per physical carrier, equipment identity, material, service, waste route or emission species. Source scores and prior recordings enter only as separately identified inputs. For a composite equipment kit record each distinct inventory boundary. Extend the listed cards where actual alternative supplies, source-media components, subcontracted studio services, cooling, water, fuel species or wastes cross the study boundary. A positive screen with missing quantity cannot be recorded as zero.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `develop_original` | Develop first documentary original | required | Actual independent story development, research, access and preparation | foreground_production | per reference flow |
| `acquire_documentary` | Capture field or remote picture and sound | required | New digital live-action picture, associated sound and related operations | foreground_production | per reference flow |
| `finish_original` | Edit, conform, grade and mix the first master | required | Actual picture, soundtrack, programme components and production finishing | foreground_production | per reference flow |
| `secure_original` | Verify and establish initial master custody | required | Final approved original and verified first custody, including work before the later event | foreground_production | per reference flow |

### Process: Develop first documentary original (`develop_original`)

#### Inputs

##### Product flows

###### Alternating current (`development_power`)

Assign actual research, access-planning and location logging workstation load plus attributable shared room power.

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

###### Existing identified digital video diary clip (`source_diary_footage`)

For episodes of video originally recorded before the defined film starts, record the independently identified clip, actual chronology and verified attributable original activity if available. Keep footage newly made for this film in foreground.

- Selected flow: Existing identified digital video diary clip
- Flow property / unit: Count / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_supplier`
- Sources: unrest-director-kit

### Process: Capture field or remote picture and sound (`acquire_documentary`)

#### Inputs

##### Product flows

###### Alternating current (`capture_power`)

Measure the actual capture and remote coordination load including field battery charging at the supplying point. Reconcile any studio or network provider coverage and keep generator output internal.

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

If actually used in a film site generator, reconcile primary fuel supply and generator load records. Link combustion only once and keep the stationary process distinct from vehicle activity.

- Selected flow: Petroleum diesel
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_site`
- Sources: bafta-albert-accelerate-2025

###### Passenger rail transport service (`crew_train`)

Use for actual production-related purchased rail travel. Retain route legs, passenger IDs and attributable round trips and use a compatible upstream service inventory.

- Selected flow: Passenger rail transport service
- Flow property / unit: Passenger-distance / person·km
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_trip`
- Sources: bafta-albert-accelerate-2025

###### Diesel light-van freight service (`equipment_van_service`)

For bought gear freight of this mode, record actual payload and loaded sections. Identify empty repositioning or return operation and split only if supplier scope requires it.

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

###### Hotel guest-room lodging service (`field_lodging`)

Where filming causes lodging, record actual occupied room nights and party share. Link a compatible supplier inventory and avoid treating participant travel and accommodation as one exchange.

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

###### Digital cinema camera body (`documentary_camera`)

Allocate each owned, borrowed or rented body by traceable use, including rehearsals and unused shots, over supported comparable lifetime use. Confirm optics and rigs included in the upstream kit.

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

###### Portable digital audio recorder (`field_sound_recorder`)

If used for synchronized or separate interview audio, retain recording-kit serial and lifetime share, reconciling any bundled microphone or supplier component.

- Selected flow: Portable digital audio recorder
- Flow property / unit: Count / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_asset`
- Sources: ec-pef-allocation-2021

###### Tablet computer (`remote_interview_display`)

If deployed as a remote interview monitor or guide, attribute actual use and lifetime share on the relevant recording or interviewer side. Account distinct network or endpoint operation only as evidenced.

- Selected flow: Tablet computer
- Flow property / unit: Count / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_asset`
- Sources: pbs-unrest-interview

###### LED video luminaire (`portable_led_share`)

Account for an actual owned or hired light by its appropriate lifetime share. Its current load belongs to capture electricity or the actual generator input.

- Selected flow: LED video luminaire
- Flow property / unit: Count / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_asset`
- Sources: ec-pef-allocation-2021

#### Outputs

##### Elementary flows

###### Fossil carbon dioxide to air (`generator_fossil_co2`)

If an operated fossil-fuel generator emits this species, use verified carbon balance or direct emissions evidence and avoid repeating the same separate combustion dataset. Screen each other emission separately.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_site`
- Sources: bafta-albert-accelerate-2025

### Process: Edit, conform, grade and mix the first master (`finish_original`)

#### Inputs

##### Product flows

###### Alternating current (`finishing_power`)

Include actual edit, sync, colour, sound edit, noise cleanup, render, review and redo loads until approval. Distinguish post-house power already included in supplier coverage.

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

###### Digital video editing workstation computer (`edit_workstation_share`)

Allocate the physical edit workstation and supported lifetime maintenance and retirement. Where used to develop, edit and verify, consolidate in one serial ledger.

- Selected flow: Digital video editing workstation computer
- Flow property / unit: Count / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_asset`
- Sources: ec-pef-allocation-2021

###### Licensed archival moving-image excerpt (`licensed_archive_clip`)

When used, identify exact excerpt ranges and archived version, record the legal scope separately and use one supported share of upstream original production. Never infer resources from the royalty.

- Selected flow: Licensed archival moving-image excerpt
- Flow property / unit: Count / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_supplier`
- Sources: oecd-film-originals

###### Contract audiovisual colour grading service (`contract_colour_grade`)

If bought, link actual supplier suite and processing workloads, including rerenders caused by this version. Reconcile infrastructure and energy with the producer’s own ending stages.

- Selected flow: Contract audiovisual colour grading service
- Flow property / unit: Service time / h
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_supplier`
- Sources: bafta-albert-accelerate-2025

###### External solid-state drive (`finishing_solid_state_drive`)

Account for actual local project storage on this media. Attribute lifetime occupancy for shared and reused drives, or charge a dedicated physically retained drive once if retained with the master.

- Selected flow: External solid-state drive
- Flow property / unit: Count / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_asset`
- Sources: ec-pef-allocation-2021

#### Outputs

##### Waste flows

###### Discarded external solid-state drive (`retired_solid_state_drive`)

If retired, record actual discarded drive mass and destination. Deduplicate compatible equipment life-cycle and separately documented waste inventories.

- Selected flow: Discarded external solid-state drive
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_finishing_ssd_retirement`
- Sources: ec-pef-allocation-2021

### Process: Verify and establish initial master custody (`secure_original`)

#### Inputs

##### Product flows

###### Alternating current (`custody_power`)

Measure attributable playback, integrity testing, re-render support and local data handoff until approval and initial custody are both confirmed.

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

###### Hosted digital video storage service (`master_hosted_storage`)

If employed, record only actual project files, copies and separately attributable custody support until both milestones. Identify included network services and exclude later archival operation.

- Selected flow: Hosted digital video storage service
- Flow property / unit: Capacity-time / GB·h
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_custody`
- Sources: dci-digital-master-142

###### Managed digital video-file transfer service (`initial_master_transfer`)

If used to move first original components into designated custody, record actual separate one-to-one data and retries. Exclude distribution DCP traffic and avoid overlapping hosting assignments.

- Selected flow: Managed digital video-file transfer service
- Flow property / unit: Data volume / GB
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_custody`
- Sources: dci-digital-master-142

#### Outputs

##### Product flows

###### Completed own-account digital documentary feature original (`completed_documentary_original`)

One verified complete approved documentary original in documented first custody, with retained dated evidence of risk, scope and whole-rights sale objective.

- Selected flow: Completed own-account digital documentary feature original
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_master`
- Sources: oecd-film-originals

## 7. Allocation and Co-product Handling

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_production` | Shared story research, locations, footage or supplier job | Subdivide by title, shot batch, production log and supplier task where possible. Allocate together only remaining shared physical effort, using traceable on-location use, recorded footage acquisition/production effort, or measured post workload as appropriate. Conserve each pool and document failed projects, outtakes and unused work. | bafta-albert-accelerate-2025, ec-pef-allocation-2021 |
| `single_original` | Components, formats or subsequent use | Picture, soundtrack, required subtitles, first-custody formats and backup copies associated with this first approved version represent one original. Distinguish an external work used as a component by version and upstream share. Reuse the same creation inventory if later derivative work or a distribution transaction references this original. | oecd-film-originals, dci-digital-master-142 |
| `conserve_asset` | Shared equipment, facility or local media | Attribute equipment manufacture, major repairs and retirement via consistent positive evidenced lifetime hours, uses, occupied capacity-time or equivalent facility driver. Preserve all other beneficiaries and unallocated or unresolved shares. A whole drive transferred into continuing dedicated custody counts once, with its subsequent operation outside the boundary after closure. | ec-pef-allocation-2021 |
| `divide_actor_work` | Overlapping crew, co-producer, facility, digital or travel supply | Reconcile date, site, itinerary, equipment ID, actor and boundary. Where a supplier includes underlying equipment, studio utilities, travel or render activity, link that supplier exchange or its measured components once. Keep different trip carriers or fuel species separate. Use physical rather than monetary relationships. | bafta-albert-accelerate-2025, ec-pef-allocation-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_rights` | develop_original | original eligibility and sale objective | producer authority and finance chronology | dated greenlight, risk owner, governing contracts, commissioner/prospect role, approvals, production obligations, copyright scope and sale intent | Examine executed terms and date-stamped producer records. Document the decision for financing, prospects, work-for-hire, limited licensing and full ownership transfer separately. Record verified absence of an earlier commissioning or acquisition obligation. | document or evidence record | at start and each rights or financing change | before production through initial master custody | producer and actual financing/rights actors | per reference flow | dated plan, executed instruments, project records and confidential evidence reference |
| `cp_master` | secure_original | completed-original count | master manifest and approvals | title and version, principal duration, components and checksums, QC, producer approval, recorded initial custody, rights decision, discarded status | Verify the first completed version and acceptance. Match recorded picture, sound, optional accessibility components and checksums with the first approved conforming master and its actual custodial receipt or verified in-house custody record. | item | each cut, final approval and custody | complete project to both final approval and first custody | production entity and designated initial custodian | per reference flow | master manifest, producer/technical signoff and verified receipt/log |
| `cp_energy` | acquire_documentary | electricity | site, interval and device ledgers | meter parent and end-use, timestamps, site and voltage, kWh, measured device power, operating state, charge source, shared room driver | Map office, shoot, remote unit, suite and initial storage/transfer electricity. Measure circuits and use measured state power multiplied by actual time when necessary. Reconcile grid, local batteries and generators, assigning primary supply once. | kWh, kW, h | each interval, shoot and finishing stage | full project and support until both final events, common meter periods included | all actual production actors and sites | per reference flow | calibration, invoice, load log, stage times and meter reconciliation |
| `cp_trip` | acquire_documentary | location and goods travel | schedules, telemetry and invoices | trip and segment IDs, responsible actor, mode, occupancy, mass hauled, distance, fuel or charge boundary, lodging and empty legs | Join itinerary, camera/crew logs, freight and room invoices. Identify attributable remote-unit and travel movements. Document treatment of co-travel, rentals and supplier-contained trip loads. | km, person·km, tonne·km or room-night | each trip, leg and stay | production, reshoots and initial custody support | all actual filming units and providers | per reference flow | movement records, ticket/dispatch, payload and lodging statements |
| `cp_site` | acquire_documentary | generator_diesel; generator_fossil_co2 | Generator fuel and emission ledger | generator ID; opening and closing stock; delivered, returned and combusted fuel; measured kg or L and verified fuel density if needed; timestamp and project; carbon content or matched direct CO₂ and method; other users and stock differences | Reconcile opening stock plus delivered fuel to returns, closing stock, measured losses and fuel combusted. Match the same generator and period to measured fossil CO₂ or an evidenced fuel-carbon balance, document the carbon basis and residual, and attribute fuel and releases to the same scoped job shares. Record supplier diesel production and self-generated electricity separately for scope and avoid a second purchased-electricity exchange. | kg; L | each delivery, operating interval and return | attributed field operation and its matched fuel/carbon balance | field generator, fuel supply and release points | per reference flow | invoices and tank or supply meters, generator logs, documented carbon evidence or direct emissions, reconciled custody and shared loads |
| `cp_finishing_ssd_retirement` | finish_original | retired_solid_state_drive | Retired drive and receiver ledger | persistent drive/assembly ID, model and configuration; number discarded; net kg, tare, calibration and original mass record; separately handled components; receiver, route and receipt; overlap with equipment and supplier treatment | Join the drive and component record to cp_asset. Weigh the segregated drive net of container, unrelated material and separately treated components, or use traceable net mass for the exact configuration and documented count. Reconcile disjoint component and whole-assembly mass to the actual disposal lot. Verify custody transfer and include treatment only where it is absent from the equipment, component or service-provider inventory. | kg; item | each retirement and handoff | recorded drive life and treatment transfer | finishing site and documented receiver | per reference flow | asset and component register, tared weighing or exact-configuration mass evidence, receiver proof and supplier scope reconciliation |
| `cp_asset` | acquire_documentary | equipment and infrastructure shares | serial and facility inventory | asset and kit ID, model, actual use and mode, estimated and known lifetime totals, repairs, replacement, other users, retirement or retained-media custody | Match component inventories and retained items. Match finishing SSD serial and component IDs to cp_finishing_ssd_retirement, excluding treatment already in equipment or provider inventories. Trace both remote sides and all local devices that serve the same title. Reconcile shared use across other titles and usable lifetimes, and test sensitive forecast assumptions. | item, h, m²·h or GB·h | each actual use, repair or retirement | entire asset life and actual project use | all owned, loaned, rented and third-party equipment | per reference flow | deployment record, manufacturer/owner data, service/retirement evidence |
| `cp_supplier` | finish_original | sourced content and purchased operations | work orders and source ledger | actor, source/clip identities, version and range, relevant rights, grade or other finishing scope, service time, equipment/energy/travel boundaries, overlap | Verify which acquisition or finishing operations actually contributed. Match compatible service and source inventories. Assign independently evidenced shares without copying embedded fuel, people movement or equipment. | h, item or verified supplier unit | each contract, source asset or service revision | documented film and source activity window | co-producers, remote crew and actual post vendors | per reference flow | contracts, clip manifests, operator logs and supplier coverage |
| `cp_custody` | secure_original | initial custody storage and transfer | file and supplier activity logs | file and checksum, retained bytes and copies, transfer bytes, retries, verified approval and custody timestamps, actor/supplier coverage | Join project file hashes to actual storage intervals and handoff logs. Include corrections and support before the later of master approval and verified first custody. Reconcile local drive, host and managed network boundaries. | GB, GB·h or h | each custody interval, upload and verification | active production files through the later event | producer, designated master custodian and provider | per reference flow | check manifest, utilization and provider interface evidence, first receipt |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_title` | all inventory rows | N equals the distinct count of qualifying first completed originals in the comparable study group with verified approval, custody and eligibility. N is positive and equals one for one qualifying title. Sum attributable exchange amounts across the matched original cycles and divide by N. Include unused material, retakes and repeats within those title cycles. Record cancelled independent projects separately and disclose any supported allocation of genuinely shared development. | cp_rights, cp_master, attributed project totals | quantity per reference flow | oecd-film-originals, ec-pef-allocation-2021 |
| `stage_electricity` | development_power, capture_power, finishing_power, custody_power | For each site and stage, add its disjoint attributable measured load. A residual after subtracting distinct child meter loads is assigned by measured device power × actual use or verified conditioned area-time for comparable support. Reconcile all other uses and losses before applying 3.6 MJ/kWh and normalize_title. Exclude duplicate downstream charging and self-generated output. | cp_energy, cp_site, stage meter map | MJ per reference flow by stage | bafta-albert-accelerate-2025, ec-pef-allocation-2021, nist-si-energy |
| `physical_asset_life` | documentary_camera, field_sound_recorder, remote_interview_display, portable_led_share, edit_workstation_share, finishing_solid_state_drive, retired_solid_state_drive | Multiply the represented physical quantity or matching inventory by evidenced project use divided by supported positive whole-lifetime use in the same unit. Track assigned, remaining and unresolved fractions whose sum equals one. Match realized retirement treatment once or retain an explicitly supported forecast, then apply normalize_title. Retained dedicated physical media has one identified owner and one inventory entry. | cp_asset, cp_finishing_ssd_retirement, cp_supplier, actual asset inventory | represented-equivalent asset amount and net retirement kg per reference flow | ec-pef-allocation-2021 |
| `travel_and_custody` | crew_train, equipment_van_service, field_lodging, master_hosted_storage, initial_master_transfer | Derive passenger-distance from actual rider × segment distance, freight movement from actual payload × segment distance, and lodging from used occupied room nights. For digital custody integrate attributable capacity over time and sum transferred bytes separately. Resolve shared legs, transfer retries, energy and overlapping actor coverage before normalize_title. | cp_trip, cp_custody, cp_supplier | distinct activity per reference flow | bafta-albert-accelerate-2025, ec-pef-allocation-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_eligibility` | own-account original | Retain dated non-commission evidence, production risk, whole-property sale objective and all limitations in relevant rights. A late media licence or a completed copy does not provide those facts. | producer records, contract/rights chronology and master manifest |
| `dq_completion` | first approved master | Inspect actual completeness, synchronization, integrity, version and custody. Reflect rights-bearing original and carrier/component distinctions in linkages. | signed QC/producer acceptance, technical file record, checksums and first receipt |
| `dq_physical_ledger` | production resources | Verify coordinated unit, range, time, actor, share and disposal, keeping data gaps and unused/off-system load separate. Report uncertainty and lifetime sensitivity. | actual meters, movement, equipment, supplier and custody records |
| `dq_retirement_ssd` | retired_solid_state_drive | Verify the same persistent drive/component, mass basis and custody transfer across the equipment, waste and provider records. Keep treatment coverage disjoint and use the same lifetime share and positive qualifying-original count. | cp_finishing_ssd_retirement, cp_asset, cp_supplier, cp_master |
| `dq_reuse` | pre-existing media and shared production | Verify precisely scoped earlier recordings, continuation films and actor boundaries. Match contributor records and technical components across title versions. | project logs, budgets as scope evidence only, shot logs, source IDs and linked upstream dataset |

## 9. Validation Rules

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| `valid_original_scope` | Candidate for this reference | Reject commissioned work, incomplete title, buyer-imposed pre-completion obligation and unverified own-account or whole-rights sale objective. Do not qualify a title merely from a proposed or completed distribution licence, prospective interest, awarded funding or a file labelled master. | unsd-cpc3-film-originals, sundance-unrest-case, sec-documentary-rights-sale |
| `valid_title_count` | Reference output and version | Reject zero/duplicate qualifying original counts, unapproved or unverified versions or master copies treated as original. Require actual QC approval and custody evidence, and link full project activity to both events. | oecd-film-originals, dci-digital-master-142 |
| `valid_inventory` | Stage, shared and lifetime records | Reject invalid units, double count of bought and measured operations, unexplained residual, boundary-excluded downstream activity, unfounded lifetime or an asset ledger that fails to conserve fractions. Include all in-scope revisions and energy/travel incurred to close the original. | bafta-albert-accelerate-2025, ec-pef-allocation-2021 |
| `valid_completeness` | Assertion of complete dataset | Report incomplete where actual emissions, untracked consumption, unsupported source-share or missing upstream provider coverage could be material. Document actual absence or an explicitly justified exclusion per applicable study method. | ec-pef-allocation-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Original creation unit process for one eligible own-account completed digital documentary feature |
| downstream_use | Connect one attributable title inventory to studies of the original, rights-holder production or documented subsequent exploitation without duplicating stages |
| allowed_use | Compare plainly scoped first-completed documentary originals only after aligning production routes, degree of new shooting, delivered version and study limits |
| excluded_use | Deem a rights assignment legally valid, model commissioning services, estimate library value, report distribution or exhibition, or infer career or asset lifetime |
| required_metadata | Reference qualifiers, contract and rights scope chronology, principal master components, stage/site and contract coverage, cutoff and matched measurement bases |
| required_quality_disclosure | Actual resource gaps, alternative providers, attribution uncertainty, reused source shares, noncompletion and supported asset lifetime sensitivity |
| update_trigger | Changed ownership scope, verified version or custody corrections, updated key measurement, equipment or work routes, or material change in title coverage |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-film-originals | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF p. 522, 96121–96123. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Original for outright sale with attendant property rights, separate from production contracted by others |
| sundance-unrest-case | literature | Sundance Institute, Distribution Case Study: Unrest, Development and Financing and festival deal chronology. https://www.sundance.org/case-studies/creative-distribution/unrest | Actual project development and funding and distinct release windows. Does not prove an outright sale objective for Unrest. |
| pbs-unrest-interview | literature | PBS Independent Lens, January 4, 2018, Jennifer Brea interview, remote and on-location filming answers. https://www.pbs.org/independentlens/blog/filmmaker-with-chronic-fatigue-investigates-her-own-medical-mystery-in-unrest/ | Actual self-recorded diary, remote direction and location cinematography workflow; no energy or travel factors |
| sec-documentary-rights-sale | literature | Midnight Movies Entertainment and Lux Digital Pictures, 14 April 2008 Asset Purchase Agreement, SEC-filed Exhibit 10.1, Schedule D Recital A and §§1, 4 and 6. https://www.sec.gov/Archives/edgar/data/1442376/000144237609000017/ex10_1.htm | Actual documentary project rights assignment and associated copyright/source material wording. Both projects were partly complete at the time. |
| oecd-film-originals | official_guidance | OECD, Handbook on Deriving Capital Measures of Intellectual Property Products (2010), Chapter V, §§32 and 33.3, PDF pp. 151–153. https://www.oecd.org/content/dam/oecd/en/publications/reports/2009/12/handbook-on-deriving-capital-measures-of-intellectual-property-products_g1ghbe74/9789264079205-en.pdf | Recognition of completed edited film as the original instead of uncoupled shots or material copies. No valuation applied. |
| dci-digital-master-142 | standard | Digital Cinema Initiatives, Digital Cinema System Specification 1.4.2, §§3.1.1–3.1.3, PDF pp. 23–24. https://dcss.dcimovies.com/0c0cff34d231b516cb89ae3fad352d5cf37a9515/dcss.pdf | Digital source master, picture/audio/subtitle components, and transformation to distribution packages. No universal delivery format implied. |
| bafta-albert-accelerate-2025 | literature | BAFTA Albert, ACCELERATE 2025, printed pp. 2–3, 12–13, 22–23, 28–29, 32–33 and 42–43. https://baftaalbert.org/wp-content/uploads/2026/04/ACCELERATE-2025-BAFTA-albert-report.pdf | Film and TV production energy, travel, materials and waste categories. Sector data mostly self-reported and unaudited; no transferred amounts. |
| ec-pef-allocation-2021 | official_guidance | Commission Recommendation (EU) 2021/2279 Annex I, §§3.2.1, 4.4.4 and 4.5, corrected PDF pp. 32, 59 and 87. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Functional reference, relevant capital and physical attribution hierarchy |
| nist-si-energy | standard | NIST SP 811, Appendix B.9, Energy (includes Work). https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9 | Exact kWh-to-MJ conversion |
| unrest-director-kit | literature | Unrest press kit, Director’s Statement, PDF pp. 3–4, May 2017 edition. https://www.thefilmcollaborative.org/films/img/epk/Press_Kit_Unrest_052317.pdf | Firsthand account of prior personal video diary developing into film production and actual on-location/remote acquisition. Separate case evidence from eligibility. |
