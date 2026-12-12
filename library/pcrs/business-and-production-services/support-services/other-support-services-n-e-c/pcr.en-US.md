---
pcr_id: pcr.business-and-production-services.support-services.other-support-services-n-e-c
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Certified digital deposition transcript from original stenographic attendance

## 1. Scope and Applicability

Apply this PCR to an external reporting provider that supplies one ordered, certified digital transcript from original stenographic attendance at an actual deposition. The provider accepts responsibility for stenographic capture, preparing and checking the transcript, handling the agreed review and correction steps, certification, and secure digital delivery to the authorized recipient. The reporter may attend in person or remotely with live stenographic capture. Record the actual mode and responsible roles. S.D. Fla. D.E. 191, pp. 11–13, describes a deposition actually taken, a Universal Court Reporting invoice for reporter attendance and the original and one certified transcript, and distinct charges for expedited turnaround, exhibit handling, litigation support and electronic processing and delivery. It establishes that the capture and transcript activities occurred and shows invoiced service distinctions. The costs recommendation supplies no recipient acceptance record, equipment, mode, power or transmission measurements. [Sources: `flsd-de191`]

CPC 3.0 subclass 85999 includes specialized stenotype services such as court reporting. This PCR covers a narrower deposition transcript service. CPC 85939 covers standalone document preparation, editing or transcription of documents and expressly excludes specialized stenotype services. Ordinary duplication is a separate service in CPC 85932. Exclude standalone transcription of previously supplied recordings, independently sold copy or printing services, audio-only or video-only capture and deliverables, captioning, public stenography without the defined deposition transcript, hearing reporting, adjudication, legal work, independent interpreter work, witness activities and venue-host services. Formatting and checking integral to the reporter's original transcript remain inside the service. [Sources: `unsd-cpc3-stenotype`, `unsd-cpc3-office`, `flsd-de191`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.other-support-services-n-e-c |
| classification_refs | CPC 3.0 85999, narrower association |
| covered_products | One independently ordered, certified and digitally delivered deposition transcript from original stenographic attendance by an external reporting provider |
| excluded_products | Standalone document or recording transcription, duplication, videography, exhibit handling sold separately, hearing reporting, legal proceedings and independently supplied roles |
| representative_product | An external reporter stenographically attends one deposition and supplies its accepted certified digital transcript to the ordering client or authorized recipient |
| production_route | Order and allocate responsibility → attend and take stenographic record → prepare, review and correct transcript → certify, securely deliver and verify acceptance |
| market_state | One completed, certified and accepted digital transcript service with documented handover |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply the certified digital transcript of one deposition attended by the reporting provider's stenographer |
| How much | One accepted certified digital deposition transcript |
| How well | Verify original stenographic coverage against the order and actual session record, complete the agreed review and correction steps, link certification to the delivered accepted version, and verify authorized recipient acceptance against the stated criteria |
| How long or cycle | From the provider's acceptance of the order and associated job preparation through actual attendance, preparation, review, certification and documented acceptance of the digital delivery |
| reference_flow_link | `accepted_transcript` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted certified digital deposition transcript service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Pseudonymous order and deposition keys; provider and reporter and certifier and authorized recipient roles and qualification status; actual attendance mode; attendance and serving locations or regions; actual reporting period; active capture duration; transcript coverage and page count convention; final version token; review and correction status; certification status; delivery mode and acceptance evidence; independently supplied roles and exclusions; resource measurement and shared-pool boundary |

The native reference unit is Item(s), written as `item` here. Count the accepted final version once per order and deposition. A draft, replacement of a defective version, resend, recipient download or copy of the same version adds no reference output. Duration and pages describe the service. S.D. Fla. D.E. 104, p. 20, records a separate actual certified hearing transcript whose billed page count includes preliminary, certification and index pages. State what the deposition transcript page count includes. [Sources: `flsd-de104`]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items | item | One qualifying final certified digital transcript per reference flow. Confirm same-order, same-deposition capture, certification, delivered version and acceptance using cp_release. |
| operational_basis | foreground exchanges | Original measured property | applicable exchange unit per reference flow | Normalize traced and allocated resource quantities to qualifying accepted transcripts in the same declared pool and period. Keep rejected attempts and attributable rework in its resource totals. Use duration and transmitted data as physical drivers only where supported for the specific resource. Report page count as descriptive metadata. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual order accepted by an independent reporting provider with an identified deposition and defined certification, review, delivery and acceptance requirements |
| starting_condition_role | Start with attributable preparation for original stenographic attendance and close upon acceptance of the final certified digital transcript, including required rework, retries and corrections within that order |
| product_classification_scope | CPC 3.0 85999 specialized stenotype court-reporting services, limited here to certified digital deposition transcripts from original attendance |
| recursive_input_rule | Trace procured reporter or back-office work to the same order and model either the procured service or its underlying inventory. Record internal handoffs as links to activities and count the final accepted order once. |
| upstream_dataset_requirement | Match each physical or purchased exchange to the actual technology, service coverage, unit, region and period. Reconcile electricity, equipment manufacture, maintenance and end of life, travel, and transmission against supplier coverage. |
| disclosure | Declare actual provider and supplier roles, site and service boundaries, included job activities, data gaps, delivery mode and independent co-services. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_primary_capture | original stenographic attendance | Include provider preparation, actual stenographic coverage, provider-operated equipment and its attributable travel and resource use. Segregate independently operated venue, remote hosting, witness, interpreter, counsel, adjudication and videography work. Include provider-purchased input shares only where required to deliver this transcript. | unsd-cpc3-stenotype; unsd-cpc3-office; flsd-de191 |
| b_close | transcript production and handover | Include preparation, formatting and checks integral to the original stenographic record, any agreed review or corrections, certification, and attributable secure delivery and retry activity through acceptance. Identify the applicable order and procedural criteria. U.S. federal Rule 30 illustrates separate review, certification and delivery steps on its own route. | flsd-de191; us-frcp30 |
| b_split | separately supplied outputs and host inputs | Separately identify independent copies, formatted exhibits, optional archival access after acceptance, litigation support and video. Include necessary provider setup or secure storage only for this service and only within its time boundary. If a venue or network supplier provides a material input for this service, include the attributable supplied share and document its ownership and overlap with measured provider loads. | flsd-de191; jrc-ilcd-allocation |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| capture_deposition | Prepare and attend the deposition | required | Provider works on the order and verifies an actual stenographic deposition session | Order setup, live capture, notes custody and attributable travel | per reference flow |
| prepare_transcript | Prepare and verify the original transcript | required | Provider transforms the stenographic record and completes its agreed review and corrections | Editing, verification and correction of the transcript | per reference flow |
| release_transcript | Certify and deliver the transcript | required | Certification and actual secure digital delivery are linked to accepted final version | Certification, version control, delivery and acceptance | per reference flow |
| operate_reporting | Quantify attributable operating resources | required | Trace direct and shared exchanges at serving sites and providers | Resource attribution, supply links and duplicate checks | per reference flow |

Connect the order, process records and resource pools without exposing transcript contents. The cards cover major identifiable exchanges. Screen actual provider travel by mode, facilities, purchased meeting and hosting services attributable to delivery, actual transport fuels, printing consumables, batteries, repairs, end of life and waste. Model each applicable material exchange separately using compatible supplier data or direct records. Keep labor hours, time and page counts as activity data, and include embodied assets and operational consumption once each. Document applicability and remaining gaps per route.

### Process: Prepare and attend the deposition (`capture_deposition`)

#### Inputs

##### Product flows

###### Stenotype equipment service life share (`stenotype_equipment`)

Attribute the actual machine's life-cycle share using verified use hours and service-life records. Reconcile any operating energy and maintenance already represented in the linked equipment inventory.

- Selected flow: Stenotype machine
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable stenotype machine life-cycle fraction from actual use and comparable life hours. See cp_stenotype.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stenotype`
- Sources: `unsd-cpc3-stenotype`, `jrc-ilcd-allocation`

###### Provider passenger rail travel (`reporter_rail_travel`)

Apply when the provider purchases rail travel attributable to the attendance. Trace actual eligible segments and riders. Independently supplied participant travel is external to the service.

- Selected flow: Passenger rail transport
- Flow property / unit: Passenger transport / passenger-km
- Amount rule: Attributable passenger distance from actual segments and provider riders. See cp_travel.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `jrc-ilcd-allocation`

### Process: Prepare and verify the original transcript (`prepare_transcript`)

#### Inputs

##### Product flows

###### Separate editing workstation service life share (`editing_workstation`)

Apply where a separate workstation performs editing and checking. Track actual use and avoid double counting a computer that is already part of the stenotype asset inventory.

- Selected flow: Transcript editing workstation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable editing workstation life-cycle fraction from actual use and comparable life hours. See cp_workstation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_workstation`
- Sources: `jrc-ilcd-allocation`

### Process: Certify and deliver the transcript (`release_transcript`)

#### Inputs

##### Product flows

###### Purchased secure digital file transmission (`secure_file_transfer`)

Apply where an external supplier delivers the file electronically for this order. Retain actual eligible provider-side transfer data through acceptance, including retries. Verify whether the matching supplier inventory includes delivery infrastructure, allocated storage, supplier electricity or recipient-side operations.

- Selected flow: Secure digital file transmission service
- Flow property / unit: Data volume / GB
- Amount rule: Actual eligible transmitted data volume at a documented service interface. Convert actual bytes to GB using the linked supplier dataset's documented unit convention. See cp_transfer.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_transfer`
- Sources: `flsd-de191`, `jrc-ilcd-allocation`

#### Outputs

##### Product flows

###### Accepted certified digital deposition transcript (`accepted_transcript`)

Count one service output for the accepted certified transcript released to the authorized recipient. Match capture, certification, handover and acceptance records for the same order and final version.

- Selected flow: Accepted certified digital deposition transcript service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_release`
- Sources: `unsd-cpc3-stenotype`, `flsd-de191`, `us-frcp30`

### Process: Quantify attributable operating resources (`operate_reporting`)

#### Inputs

##### Product flows

###### Provider grid electricity (`provider_grid_electricity`)

Record applicable electricity across provider capture, editing, verification, certification and delivery equipment and attributable facilities. Allocate only the physically used share of common loads and include source-side charging once.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Metered direct and attributable shared grid electricity including attributable active, standby and rework loads. See cp_electricity.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity`
- Sources: `jrc-ilcd-allocation`

## 7. Allocation and Co-product Handling

Subdivide capture, transcript work, certification and delivery to trace task-specific resources. Allocate a genuinely shared resource only using observed physical causality for its entire measured pool. Use measured device power by state and occupied time for mixed electrical loads, verified asset use hours for like equipment states, and service-specific capacity or transmission data only where it explains the measured or supplier-provided load. Shared digital storage needs its own coverage and duration where material. Record and reconcile the full measurement interval, all served jobs and co-services, and their drivers. Where no defensible driver or matching supplier boundary exists for a material exchange, identify that resource as incomplete.

Count the qualifying transcript once. Separate optional co-services with their own delivery and direct records. Retain resources for failed attempts, corrections and resends in the job or representative pool that generated them. Page counts, monetary line items, surcharges, fees and reimbursement are outside the allocation basis. [Sources: `flsd-de191`, `flsd-de104`, `jrc-ilcd-allocation`]

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_capture` | `capture_deposition` | original attendance and actual mode | redacted order, attendance and capture records | pseudonymous order and event keys, role and qualification status, locations or regions, actual attendance and capture mode, time by state, interrupted or repeated segments, supplier roles | Match the order to live stenographic attendance and capture records. Distinguish any separate remote connection, video, interpretation or venue service. | h | each attendance or attempt | preparation and actual attendance | provider and supplying sites or remote locations | per reference flow | timestamped matched records and coverage attestations |
| `cp_release` | `release_transcript` | `accepted_transcript` | redacted version, check, certification and acceptance records | pseudonymous order and event keys, actual page count convention, version token, review and correction outcomes, certification status and role, digital delivery status and time, recipient role, acceptance criteria and outcome | Match capture to certification for the final delivered version. Verify authorized receipt and acceptance through a redacted acknowledgment or equivalent acceptance record under stated criteria. | item | each order, version and delivery attempt | preparation to final acceptance | provider and authorized handoff interface | per reference flow | matching version keys and independent acceptance evidence |
| `cp_stenotype` | `capture_deposition` | `stenotype_equipment` | asset register, life and use records | asset class, measured or logged time by state, comparable life hours and uncertainty, geography, maintenance, end of life and linked inventory coverage | Trace asset active use to order and use equivalent states in the total life basis. Use verified manufacturer, fleet or asset records to bound supported life. | h | each asset use with periodic life review | order and comparable service life | actual stenotype machine used for capture | per reference flow | asset reconciliation and no duplicate energy or maintenance |
| `cp_workstation` | `prepare_transcript` | `editing_workstation` | asset register, life and use records | asset class, measured or logged time by state, comparable life hours and uncertainty, geography, maintenance, end of life and linked inventory coverage | Trace asset active use to order and use equivalent states in the total life basis. Use verified manufacturer, fleet or asset records to bound supported life. | h | each asset use with periodic life review | order and comparable service life | actual separate workstation used for transcript preparation | per reference flow | asset reconciliation and no duplicate energy or maintenance |
| `cp_travel` | `capture_deposition` | `reporter_rail_travel` | linked itinerary and travel records | actual route segments, distance, mode, provider riders, shared purposes and attributable portion | Reconcile actual rail segments to the served order and retain evidence for in-scope travel, including attributable return legs. | passenger-km | each eligible trip | actual provider movement linked to capture | serving rail route | per reference flow | anonymized travel and allocation reconciliation |
| `cp_transfer` | `release_transcript` | `secure_file_transfer` | redacted delivery and provider activity records | version token, logical interface and region, actual bytes at a defined interface, transfer timestamps and retry status, supplier coverage and unit convention | Track realized transfers that support the accepted delivery and use a compatible supplier coverage and unit. Reconcile retries and preserve the service handoff distinction. | GB | each delivery attempt | transfers through acceptance | included delivery supplier and measured interface | per reference flow | redacted transfer totals and supplier boundaries |
| `cp_electricity` | `operate_reporting` | `provider_grid_electricity` | meters, matched power and state records | site, supplier and voltage, measured kWh and times, measured power by state, state duration, pool total, eligible activities and nonoverlap | Prefer direct measured draw. For eligible loads estimated from measured power, match actual time and state and reconcile to the meter boundary. Disclose geography, shared coverage and gaps. | kWh | each job or shared resource period | preparation through acceptance and relevant shared intervals | serving provider facilities and delivery devices | per reference flow | meter identifiers, calibration or power evidence and coverage reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_accepted_transcripts | `accepted_transcript` | Reconcile same-order capture, certification and recipient acceptance records to identify the eligible final version. Assign one accepted output and retain earlier attempts as activity records. | `cp_capture`, `cp_release` | accepted transcript count | flsd-de191; us-frcp30 |
| attribute_shared_resources | `provider_grid_electricity`, `secure_file_transfer`, `reporter_rail_travel` | For each shared measured pool, assign total exchange quantity in proportion to each job's or co-service's observed causal driver over the sum for all jobs and co-services in that pool. Add disjoint direct quantities once. Include failed or cancelled jobs attributable to that comparable route and period in the resource total. Divide by the corresponding accepted output count only when aggregating comparable jobs. Withhold an intensity if that count is zero. Flag invalid or missing pool drivers and material gaps. | `cp_electricity`, `cp_transfer`, `cp_travel`, `cp_release` | attributable exchange quantity per reference flow | jrc-ilcd-allocation |
| attribute_asset_life | `stenotype_equipment`, `editing_workstation` | For each asset, divide attributable use hours by its evidenced comparable total service-life hours. Keep served loads assigned once across equipment and services. Aggregate the eligible asset shares per accepted transcript when job records are pooled. Flag any missing or nonpositive life basis. | `cp_capture`, `cp_stenotype`, `cp_workstation`, `cp_release` | attributable asset life-cycle shares per reference flow | jrc-ilcd-allocation |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_acceptance | reference flow | Require actual original attendance, a certified final version, secure delivery and acceptance for the same order and deposition. Distinguish a court costs decision, invoice, transfer initiation and billing status from qualifying evidence. | redacted and reconciled event, version, certification, delivery and recipient acceptance records |
| dq_route | physical foreground and supplier scope | Record actual mode, technology, resource geography, period, actual duration, power, equipment use and relevant transfer boundaries. Identify where separate co-services use resources. | meter, device, trip, transfer and supplier coverage evidence |
| dq_privacy | all evidence | Use pseudonymous job and version tokens, aggregate activities and role labels. Keep names, contents, exhibits, confidential records, access tokens and direct delivery addresses outside the dataset. | redacted demonstrator and access-control evidence |
| dq_gaps | quantity, range and exchange identities | Report unmeasured or unresolved applicable resource quantities and identities. Support any future range with matched actual foreground and a documented representative period. | scope review, measured records and disclosed limitations |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_accepted_reference | reference flow | Verify an actual stenographically attended deposition, one order, matching final version, certification, digital delivery and acceptance evidence. Reject output counts for cancelled orders, drafts, repeated transfers and independently sold copies. | flsd-de191; us-frcp30 |
| validate_physical_allocation | exchange amounts and resource pools | Verify direct and shared quantity reconciliation, units, service boundaries, causal drivers and actual service life. Retain applicable resource coverage for failed attempts and flag missing material evidence. Reject quantity conversions or allocations based on billed pages or fees. | flsd-de191; flsd-de104; jrc-ilcd-allocation |
| validate_handoff_boundary | role segregation, route and evidence | Check provider-to-client or authorized recipient handoff, actual reporter mode, certification and corrections against the declared route. Check overlap among travel, venue, energy, asset and transmission coverage. Keep adjudication, independent participants and additional independently sold products outside the reference. | unsd-cpc3-stenotype; unsd-cpc3-office; flsd-de191; us-frcp30 |
| validate_disclosure | dataset use | Require a verified flow identity for every linked exchange and disclose material gaps and uncertainty. Report completion using redacted role and activity evidence. | |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Unit process for one accepted certified digital deposition transcript from original stenographic attendance |
| downstream_use | Use in a broader service footprint with separated client, reporting provider, venue and digital-delivery boundaries |
| allowed_use | Model a comparable contracted certified digital transcript service with verified capture, certification and delivery scope |
| excluded_use | Estimates for the full CPC subclass, total litigation or hearing operations, standalone transcription, unrelated copies or video, and legal conclusions |
| required_metadata | Actual provider roles, pseudonymous job and version keys, attendance mode and geography, actual duration and page convention, credentials status, review and correction status, certification, delivery and acceptance, and resource coverage |
| required_quality_disclosure | Completeness of role and evidence reconciliation, missing material exchanges, equipment and supplier-system coverage, period, resource pools and allocation uncertainty |
| update_trigger | Change in capture mode, certification or handover criteria, delivery and retention, equipment, shared-resource attribution, or evidence quality |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-stenotype | official_guidance | [UNSD CPC 3.0 explanatory notes, 30 June 2025, p. 461, subclass 85999](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=461) | Scope of specialized stenotype services including court reporting |
| unsd-cpc3-office | official_guidance | [UNSD CPC 3.0 explanatory notes, 30 June 2025, pp. 458–459, subclasses 85932 and 85939](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=458) | Ordinary duplication, document preparation and exclusions for specialized stenotype services |
| flsd-de191 | official_guidance | [U.S. District Court, Southern District of Florida, D.E. 191, 17 July 2026, pp. 11–13](https://www.govinfo.gov/content/pkg/USCOURTS-flsd-1_24-cv-22787/pdf/USCOURTS-flsd-1_24-cv-22787-6.pdf#page=11) | Actual third-party deposition attendance and certified transcript, separate charges for related services and electronic delivery, and different costs treatment. No reconciled acceptance or physical measurements. |
| flsd-de104 | official_guidance | [U.S. District Court, Southern District of Florida, D.E. 104, 27 May 2010, p. 20](https://www.govinfo.gov/content/pkg/USCOURTS-flsd-1_09-cv-21538/pdf/USCOURTS-flsd-1_09-cv-21538-0.pdf#page=20) | Page-count composition in an actual distinct hearing transcript with certification page and invoice. No evidence of a second deposition service. |
| us-frcp30 | official_guidance | [United States Federal Rules of Civil Procedure, Rule 30(b)(3)–(5), (e) and (f)](https://www.govinfo.gov/content/pkg/USCODE-2024-title28/html/USCODE-2024-title28-app-federalru-dup1-rule30.htm) | Documentary examples of attendance and recording mode, review and correction, and certification and delivery on the applicable federal procedure |
| jrc-ilcd-allocation | handbook | [European Commission JRC, ILCD Handbook General Guide to LCA, 2010, §§7.9.2, 7.9.3.2](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | Subdivision and allocation using physical causality. Provider records supply actual drivers and quantities. |
