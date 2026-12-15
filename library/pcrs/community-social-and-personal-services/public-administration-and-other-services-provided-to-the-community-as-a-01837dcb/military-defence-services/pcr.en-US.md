---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.military-defence-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# First approved regular Class A Reserve Force payroll posting in Canada’s Department of National Defence

## 1. Scope and Applicability

This PCR covers the retrospective office administration of one first approved regular Class A Reserve Force payroll case posting by Canada's Department of National Defence (DND) for one distinct eligible person and payroll record period. Begin with official administrative receipt of existing evidence of eligible paid attendance as linked to a payroll case. Include case verification, relevant authorized approval, recording or transcription, actual reconciliation and documented acceptance into the regular approved payroll record. End at the first verified operative posting for the case. Count the service performed by the payroll administration. Payroll cash, disbursement, other reserve classes and any underlying military duty are outside.

DND's archived 2017 Review of Military Reserve Payroll reported that auditors examined 56 Class A attendance sheets at three units. The auditors compared recorded signatures with Revised Pay System for the Reserves (RPSR) pay entries. The 56 sheets comprised 38 older and 18 newer templates. The audit documents actual office records and reconciliation. It did not independently verify attendance or establish the number of unique people, first approved posted cases, or case resource needs. Observation 1 separately describes the historic regular office process and the exception-only local or contingency payment routes.

Use the actual applicable historical policy edition and masked event/status record for each studied case. A draft entry, accepted attendance record, approved roster, review output, periodic batch total or bank payment is not the reference output. Separate unpaid or volunteer activity, Class B/C, access/profile enrollment, contingency or exceptional cheque payments, review-only or correction-only events after the first posting, and pensions and other downstream uses of pay data. Public or study output records contain only nonidentifying office evidence and resource quantities and no timing, location or details of military duty.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.military-defence-services |
| classification_refs | CPC 3.0 91240 Military defence services (narrower scope) |
| covered_products | Historical first approved regular Class A posting of one qualifying DND payroll case and recording period |
| excluded_products | Unpaid/volunteer activity, Class B/C, underlying duty, separate civilian HR, exception checks or contingency, enrollment or later corrections, actual financial disbursement, pension or veteran assistance |
| representative_product | First approved regular DND Class A Reserve Force payroll case posting |
| production_route | Existing paid-attendance administrative evidence receipt, case linkage and verification, routine entry and reconciliation, authorized first operative ledger posting |
| market_state | Historically confirmed first approved regular-payroll posting |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete administrative processing of one first authorized regular payroll record for eligible Class A Reserve Force pay |
| How much | One independent eligible masked person and payroll recording period with first approved regular Class A posting |
| How well | Verify applicable historical rules, paid attendance evidence status, actually completed verification and authorization, and first operative regular payroll posting in the official record |
| How long or cycle | From first administrative receipt of linked eligible payroll evidence to the first approved routine posting, including only case support contemporaneous with this boundary |
| reference_flow_link | `first_class_a_regular_payroll_posting` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First approved regular DND Class A Reserve Force payroll case posting |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Canadian DND historical regular-pay authority and applicable policy; Class A paid eligibility status; masked distinct person and payroll recording period key; approved case evidence linkage at actual intake; verified office reconciliation and actual authority approval; actual first approved routine posting status; explicit excluded correction or exception state; administrative scope of local and central roles; case cohort with disjoint site and provider stage coverage |

Declare all qualifiers in dataset metadata, process statements or reference-flow notes with anonymized evidence about administrative office work only.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_first_approved_posting | Distinct person and payroll recording period | Eligible first approved regular Class A case postings | item | Count once per verified paid Class A case key and the recording period when both original approval and actual routine posting have occurred. Link multiple support documents, manual pay transactions or bulk rows to the same reporting key. Do not infer count from attendance sheets, signatures, paid hours, remuneration or number of people. A correction or duplicate posting after the first posting does not add to count. |
| distinguish_actual_checks | Administrative receipt and authorized reconciliation chronology | Approved, held, failed or withdrawn phase evidence and observed task resources | recorded source unit | Match actual reconciliation or intake completion states, grant of authority and operative RPSR posting evidence under the applicable historical edition. Distinguish rules from proven checks in a case. Report only actual processing/holding chronology and measured workload, with no underlying military attendance times or positions. |
| measure_office_activity | Office, supplier and shared operations through posting | Matched actual physical quantities and allocation workloads | row unit | Measure actual physical/digital carrier use, verified office processing time, procurement service quantities and scoped technology use. Preserve site facility, RPSR workload or supplier role quantities separately, with disjoint physical and lifetime coverage. Do not use posted pay, pay hours or Reserve staffing statistics as physically measured input. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | First administrative receipt of existing authorized or reviewable Class A paid-attendance evidence linked to an eligible distinct regular payroll case and period. |
| starting_condition_role | Starts the historical office payroll case. Independent duty, attendance performance and generation of operational records remain upstream facts. Include only office evidence receipt and case verification. |
| product_classification_scope | CPC 3.0 91240 expressly includes administrative services for reserve forces within defence. Scope is a verified regular Class A first payroll posting, distinct from service itself, civil public workforce administration, military aid, general safety, pensions and operational support. |
| recursive_input_rule | Transfer the same case and masked pay-period records without counting a repeated transfer, additional attendance document or analytical report as a different service output. Occurring office and directly instructed provider tasks may be modeled as actual disjoint stages, excluding underlying activities and later reuse. |
| upstream_dataset_requirement | Use electricity, communications, computing, actual office media or supplier services, equipment and material scopes from observed relevant regional sources. Include separable scoped useful life and treatment. Do not collect workplace or event locations, pay identifiers, or technology controls beyond the nonidentifying dataset-region and actual physical accounting data. |
| disclosure | Report only verified historical programme edition, anonymous case period and status references, records required to show ordinary approval and posting, actual administrative quantities and allocated scopes without duty details, precise operational times, workplace references or names. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| regular_class_a_intake | Existing Class A eligibility and office intake | Include administration to receive and identify actual paid Class A eligibility, apply the recorded policy edition and link the evidence to the original individual-period case. Class B/C, volunteer/unpaid attendance, enrollment, civilian employment administration and any underlying duty or attendance support are outside. Do not record precise attendance details. Distinct evidence templates and older signatures should be assessed using actual authority and period records, not a newly imposed signature requirement. | unsd-cpc3-2025, dnd-review-reserve-payroll-2017, dnd-reserve-pension-evidence-2020 |
| verify_record_and_authority | Case entry, relevant source comparison and approval | Include actual clerical transcription/handling, distinct comparison to supporting evidence, recorded case validation and authorized regular approval sufficient in the selected historical case and edition. The audit distinguishes policy controls from evidence that they were performed. Verify real approvals, actual preposting correction and actual full introduction to the regular payroll record. Keep roster or eligibility authorization, data entry and unverified batch states distinct from a proven first approved posting. | dnd-review-reserve-payroll-2017, dnd-reserve-pension-evidence-2020, eu-pef-2021 |
| first_regular_posting_cutoff | Regular posting and distinct later operations | Use the recorded actual first authorized regular ledger event and contemporaneous administrative evidence. Exclude money transfer instructions, bank clearing, exceptional local or contingency issue, subsequent salary adjustments, follow-up audit, pension processing and service training. An initially held or failed entry on the regular route may contribute pre-gate work without a posting count. If the only successful transaction is exception-only, classify no eligible regular first output in the study cohort. | dnd-review-reserve-payroll-2017, dnd-reserve-pension-evidence-2020 |
| office_supply_distinct_stages | Administration-only resources and privacy | Measure actual payroll offices, tangible documents and stores, devices, recorded electronic services and disjoint resource ownership for verified local and central roles. Include contemporaneous office recording needed to evidence the first approved posting only and exclude later archiving or pension uses. Prevent dependence on physical document contents, duty timing or operational data. Report no military-site linkage or named personnel, and no invented payroll configuration, role timings or security details. | dnd-review-reserve-payroll-2017, dnd-reserve-pension-evidence-2020, eu-pef-2021, itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| receive_paid_attendance | Administrative intake of existing Class A pay evidence | required | Verified ordinary historical paid Class A evidence with masked case key | Link qualifying status and payroll recording period without use of duty details | One verified Class A pay intake dossier |
| validate_routine_payroll | Ordinary Class A payroll entry, reconciliation and approval | required | Actual case document registration and applicable authorized release into payroll processing | Separate and reconcile evidence validation, routine clerical handling and actual authority decision | One reconciled initial Class A regular approved payroll dossier |
| post_first_regular_payroll | First approved operative regular payroll posting | required | Documented authorized and operative first posting in the original pay case | Verify status and first version match in authoritative payroll records | One first approved regular Class A posting |
| payroll_office_support | Local and central office and supplier support | required | Measured documented in-gate office resources | Reconcile codes for actual administrative support, shared sites, ICT and equipment across all relevant users | One allocated physical resource set per verified first posting |

Match the two paired office dossier transfers for the same masked case. Conditional exchanges require evidence of actual historical administrative activity. Independently list each other material observed energy carrier, product, asset, service or waste along with its physical quantity, collection and disjoint supplier stage.

### Process: Administrative intake of existing Class A pay evidence (`receive_paid_attendance`)

#### Outputs

##### Product flows

###### Verified historical Class A regular payroll intake dossier (`verified_class_a_pay_intake`)

Transfer the masked case matched to eligible professional payroll intake records and a distinct recording period. Prior duty or source attendance production is outside.

- Selected flow: Verified historical Class A regular payroll intake dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_reception` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_reception`
- Sources: `dnd-review-reserve-payroll-2017`, `dnd-reserve-pension-evidence-2020`

### Process: Ordinary Class A payroll entry, reconciliation and approval (`validate_routine_payroll`)

#### Inputs

##### Product flows

###### Verified historical Class A regular payroll intake dossier (`received_class_a_pay_intake`)

Match the same linked masked case and acknowledged payroll evidence for actual clerical entry and review; additional documents support the same file.

- Selected flow: Verified historical Class A regular payroll intake dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_reception` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_reception`
- Sources: `dnd-review-reserve-payroll-2017`

#### Outputs

##### Product flows

###### Reconciled authorized regular Class A payroll dossier (`approved_class_a_pay_dossier`)

Transfer the internally approved original case version, with actual reconciliation evidence and the applicable authority confirmation.

- Selected flow: Reconciled authorized regular Class A payroll dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_review` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_review`
- Sources: `dnd-review-reserve-payroll-2017`, `dnd-reserve-pension-evidence-2020`

### Process: First approved operative regular payroll posting (`post_first_regular_payroll`)

#### Inputs

##### Product flows

###### Reconciled authorized regular Class A payroll dossier (`received_approved_class_a_pay_dossier`)

Accept the same approved, reconciled version in the routine payroll record. Match original approval rather than infer it from a later statement.

- Selected flow: Reconciled authorized regular Class A payroll dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_review` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_review`
- Sources: `dnd-review-reserve-payroll-2017`

#### Outputs

##### Product flows

###### First approved regular DND Class A Reserve Force payroll case posting (`first_class_a_regular_payroll_posting`)

Deliver one verified first approved operative regular payroll posting for the eligible distinct case and recording period. Do not count copying, financial disbursement or later correction.

- Selected flow: First approved regular DND Class A Reserve Force payroll case posting
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_post`
- Sources: `dnd-review-reserve-payroll-2017`, `dnd-reserve-pension-evidence-2020`

### Process: Local and central office and supplier support (`payroll_office_support`)

#### Inputs

##### Product flows

###### Uncoated letter-size office paper used for verified Class A payroll documents (`class_a_office_paper`)

Measure actual office-issued or printed sheets used in case intake, reconciliation and contemporaneous posting support. Keep attendance sheets as historical payroll input records without inferring original production within this boundary.

- Selected flow: Uncoated letter-size office paper used for verified Class A payroll documents
- Flow property / unit: Number of items / sheet
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `dnd-review-reserve-payroll-2017`, `dnd-reserve-pension-evidence-2020`, `eu-pef-2021`

###### Black dry office printer toner consumed for regular Class A payroll casework (`class_a_printer_toner`)

Record only observed consumed toner of the specified product type. Separate casing or remaining stock from the actual powder taken.

- Selected flow: Black dry office printer toner consumed for regular Class A payroll casework
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `dnd-review-reserve-payroll-2017`, `eu-pef-2021`

###### Paper envelope used for documented pre-posting office payroll transfer (`class_a_preposting_envelope`)

Use counted actual packaging from a documented authorized pre-posting office-to-office transfer when it is part of the approved payroll process. Keep authority and supplier packing scopes disjoint.

- Selected flow: Paper envelope used for documented pre-posting office payroll transfer
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `dnd-review-reserve-payroll-2017`, `eu-pef-2021`

###### Externally supplied scanning service for qualifying payroll documents (`class_a_scanned_pages_service`)

Use actually delivered per-page or equivalent measured unit for a verified outsourced administrative scanning job. Partition supplier electricity and equipment without adding the same in direct office operation.

- Selected flow: Externally supplied scanning service for qualifying payroll documents
- Flow property / unit: Number of pages / page
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `dnd-review-reserve-payroll-2017`, `dnd-reserve-pension-evidence-2020`, `eu-pef-2021`

###### Hired road courier transport of actual pre-posting payroll documents (`class_a_office_courier`)

Include only verified authority-directed carriage within the administrative gate. Use aggregated and deidentified shipment data or equivalent physically supported workload, not postal addresses or operational routes. Exclude pay cheque delivery or post-posting archives.

- Selected flow: Hired road courier transport of actual pre-posting payroll documents
- Flow property / unit: Transport work / tonne-km
- Amount rule: Attributable quantity from `cp_transfer` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transfer`
- Sources: `dnd-review-reserve-payroll-2017`, `eu-pef-2021`

###### Grid electricity supplied to payroll-serving offices (`class_a_office_grid_electricity`)

Use observed metered and allocated administrative electricity by broad compatible grid region. Exclude operations consumption and already embedded ICT or supplier power.

- Selected flow: Grid electricity supplied to payroll-serving offices
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity from `cp_site` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `dnd-review-reserve-payroll-2017`, `eu-pef-2021`, `itu-l1410-2024`
- Range: Reconciled residual-pool share
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Divide the allocated shared historical payroll-office electricity on administration-only submeters or a verified administrative pool by the independently recorded matching residual total after subtracting directly assigned uses from quantity and driver. Require a positive balance, compatible site/provider, period, stage and unit, and reconcile noncase and unassigned use. Add disjoint direct use separately. Zero means a documented zero share.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`, `itu-l1410-2024`

###### Externally supplied office meeting-room occupancy for payroll review (`class_a_payroll_room_service`)

Use actual purchased room occupancy area-time only for administrative reconciliation or correction before first posting. No operational meeting work or procurement default is inferred.

- Selected flow: Externally supplied office meeting-room occupancy for payroll review
- Flow property / unit: Area-time / m²·h
- Amount rule: Attributable quantity from `cp_site` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `dnd-review-reserve-payroll-2017`, `eu-pef-2021`

###### Attributable processor time supplied to the historical RPSR payroll workflow (`class_a_rpsr_compute`)

Require observed or supported measured processing time for the selected payroll job, linked to actual technology and operator scope. A web-based system label does not prove cloud or virtual CPU use.

- Selected flow: Attributable processor time supplied to the historical RPSR payroll workflow
- Flow property / unit: Compute duration / CPU·h
- Amount rule: Attributable quantity from `cp_platform` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_platform`
- Sources: `dnd-review-reserve-payroll-2017`, `itu-l1410-2024`

###### Data storage service for actual payroll records through first approved posting (`class_a_payroll_record_storage`)

Measure attributable stored volume and residence time only during the original period. Keep contemporaneous creation of proof separate from later archiving or pension records and other platform uses.

- Selected flow: Data storage service for actual payroll records through first approved posting
- Flow property / unit: Storage-time / GB·h
- Amount rule: Attributable quantity from `cp_platform` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_platform`
- Sources: `dnd-review-reserve-payroll-2017`, `dnd-reserve-pension-evidence-2020`, `itu-l1410-2024`

###### Fixed-network voice service for actual ordinary payroll reconciliation (`class_a_office_voice`)

Measure actual pre-posting call duration solely for approved casework. Retain aggregate work durations only, with no identifying participants, site or issue detail.

- Selected flow: Fixed-network voice service for actual ordinary payroll reconciliation
- Flow property / unit: Duration / min
- Amount rule: Attributable quantity from `cp_platform` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_platform`
- Sources: `dnd-review-reserve-payroll-2017`, `itu-l1410-2024`

###### Office laptop computer used for attributable payroll work (`class_a_casework_computer`)

Allocate the relevant equipment stage by measured casework shares through total useful life including all other users. Keep operating electricity or externally supplied ICT stages from overlapping.

- Selected flow: Office laptop computer used for attributable payroll work
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `dnd-review-reserve-payroll-2017`, `eu-pef-2021`, `itu-l1410-2024`
- Range: Single asset-stage allocation limit
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: item/item
  - Basis: Attributed items per verified historical payroll laptop for this separate stage. Use actual cohort active device-service hours divided by positive, compatible full-life all-user active device-service hours. Reconcile the total of all users each time an asset or stage is split. Multiply by each asset separately before adding case quantities.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`, `itu-l1410-2024`

###### Office laser printer used for historical payroll casework (`class_a_office_printer`)

Use the documented printer attributable throughput or operating time and whole-life capacity used by all other jobs. Exclude separately procured paper document production stages already including this equipment.

- Selected flow: Office laser printer used for historical payroll casework
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `dnd-review-reserve-payroll-2017`, `eu-pef-2021`

###### Office fit-out for space serving actual Class A payroll casework (`class_a_payroll_office_fitout`)

If separately important and evidenced, use observed attributable occupancy and matched full-life area-time. Retain no building identity and avoid overlapping premises lease or meeting venue coverage.

- Selected flow: Office fit-out for space serving actual Class A payroll casework
- Flow property / unit: Area / m²
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `dnd-review-reserve-payroll-2017`, `eu-pef-2021`

#### Outputs

##### Waste flows

###### Discarded payroll office paper sent for documented recycling (`class_a_waste_paper_recycling`)

Measure attributable actual discarded office paper where the treatment route confirms recycling. Retained records and other or unverified discard destinations stay distinct.

- Selected flow: Discarded payroll office paper sent for documented recycling
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `dnd-review-reserve-payroll-2017`, `eu-pef-2021`
- Range: Documented paper discard balance
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: Divide the measured mass in kg of historical payroll office paper discarded through this exchange’s documented treatment route by the independently reconciled positive mass in kg of matching paper issued to the same work. Use dry paper substrate mass for both quantities and match the lot and period. Include opening stock actually used, exclude returns, and reconcile retained records, dispatched records and other treatments separately. Remove or correct for toner, moisture, bindings and contaminants. Enter zero only when the disposition ledger confirms zero discarded mass for this exchange’s route. Paper sent to another documented route is recorded there.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `dnd-review-reserve-payroll-2017`, `eu-pef-2021`

###### Waste office laptop delivered to confirmed electronics treatment (`class_a_retired_payroll_laptop`)

Attribute actual validated or documented life-end treatment for the scoped device if not embedded in another supplied stage. Keep reused or retained equipment distinct from recognized waste.

- Selected flow: Waste office laptop delivered to confirmed electronics treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`, `itu-l1410-2024`
- Range: Provisional bare office laptop mass screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 1
  - Upper: 3.5
  - Unit: kg/item
  - Basis: Per complete historical payroll office laptop with its integral battery and no accessories, shipment packaging or other electronics. Screening assumes a 0.2–0.6 kg battery plus 0.8–2.9 kg of display, enclosure, boards and other internals for ordinary office portables. Replace with the exact model or receiving weight. Use actual records for other device classes and separately removed batteries.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| actual_payroll_roles | Direct office work and provider attribution | Assign actual paid-Class-A evidence handling, transcription, reconciliation, approval and posting once by the linked historical case, office role, workload and stage. Shared central and local confirmations of the same activity are one physical event. Count supplier output and underlying workload only with mutually exclusive stages. A later pension user of the same record does not contribute to initial payroll burdens. | dnd-review-reserve-payroll-2017, dnd-reserve-pension-evidence-2020, eu-pef-2021, itu-l1410-2024 |
| allocate_all_users | Whole administrative pool and separable uses | Subdivide actual direct office tasks, site and digital resources first. Allocate only documented shared quantities using compatible physical clerical time, office space-time, measured electricity/ICT use, material throughput or actual transport load. Include other pay routes, office users, nonpayroll uses and idle or baseload purpose shares in the applicable all-user basis, assigning their shares outside the reference service. Do not use military service time, number of signatures, headcount without equivalent workload evidence, or pay amounts as physical attribution. | dnd-review-reserve-payroll-2017, eu-pef-2021, itu-l1410-2024 |
| closed_no_output_work | Incomplete, exception and nonposting case branches | Track held, failed, incomplete, refused and cancelled work of the regular Class A service family without adding outputs. Nonregular contingency-only or local-issued cases produce no qualifying output, and any separately identifiable nonregular branch work remains outside. Reconcile failed or abandoned regular-route effort attributable to the closed service family and actual pending eligible work across study periods. Use a complete cohort with linked earlier work or a consistent interval bridge for pending resources, without omitting or duplicating measured physical work. Disclose incomplete shared pools and leave material unsupported quantities unresolved. | dnd-review-reserve-payroll-2017, eu-pef-2021 |
| whole_life_staff_assets | Office asset and provider full useful life | For each actual attributable capital and disposal stage use the same measured or supported full-life unit as its case-use numerator. Include administrative and other eligible uses and idle/base fractions covering full documented life. Keep asset production, upkeep, replacements, operations and separately documented treatment disjoint. An annual case count is not whole-life evidence and later observed technology is not a substitute for historical quantities. | dnd-review-reserve-payroll-2017, eu-pef-2021, itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_reception | receive_paid_attendance | Qualifying historical paid Class A intake and administrative period | Masked existing evidence and intake case ledger | Nonidentifying person-period key; eligible paid Class A status and applicable history/edition; evidence receipt and version quality; observed office handling event and time; masked cohort and nonoutput status | Confirm historical authorized case intake using covered scope, official receipt and evidence linkage without reproducing source attendance or identifying detail. Keep incomplete submissions, unpaid cases and pending eligibility states traceable to physical office workload where relevant. Require records independent of the number of forms or signatures. | item; task-hour | Each documented historical event or reconciled interval | Administrative receipt through eligible intake transfer | Covered historical local or central payroll administrative function only | per reference flow | Verified masked evidence status, policy applicability and reconstructed administrative intake linkage |
| cp_review | validate_routine_payroll | Routine payroll entry, reconciliation and approved decision dossier | Historical documented office intake/transcription, actual reconciliations and authorized decisions | Anonymous key and input versions; applicability of historical evidence and controls; initial transcription, adjustment and review status; administrative task effort and whether a historical rule was actually evidenced; eligibility and approval state | Trace documented actual entry, comparison and authority review. Use each actual recipient's scope and record any verification or work completed and confirmed without rule-based presumption. Match case and authorized evidence version before first posting. Do not capture source military attendance, system settings or personal payroll details. | item; task-hour | Each documented historical event or reconciled interval | Verified intake handover until applicable case approval | Observed payroll processing and approval functions | per reference flow | Deidentified approval and completed comparison status under documented historical policy |
| cp_post | post_first_regular_payroll | Confirmed actual first approved regular Class A posting | Anonymized historical ordinary payroll status and original posting evidence | Masked distinct person-period key; regular route, approval provenance and case version; first operative posting record/status and chronologically matched accounting period; held/exception/correction labels; confirmation sufficient to distinguish first posting from other actions | Use a masked historical ledger confirmation, check actual authorized operative first posting for the same original individual and recording period. If approval or posting evidence is unavailable, keep outcome unresolved. Do not store amounts, bank details, workplace information or dates of any operational activities. Exclude only-prepared, only-exception and postapproval-only correction records from the strict count. | item | Each documented historical event or reconciled interval | Authorized routine case evidence through historical first regular posting | Ordinary payroll authorization and accounting office roles | per reference flow | Linked original approval and effective first ordinary posted status |
| cp_media | payroll_office_support | Actual administrative paper, scan work and discard/retention | Office materials, printing/scan log and accepted treatment ledger | Actual medium type and quantity; issued, retained or returned stock, disposal and receiving route; toner mass; separable scanner throughput, provider scope and matched work unit; aggregate case attribution | Measure only actual office carrier usage through the posting gate and attributable treatment. Distinguish document receipt, local copy, existing outside-origin form, issued stock, retained paper and disposed materials. Count only documented paper recycling in recycling rows. Do not reproduce contents or assume all old documents were physically recopied or scanned. | sheet; item; page; kg | Each documented historical event or reconciled interval | Gated actual use and associated material treatment only | Payroll administrative office and documented paper provider or treatment role | per reference flow | Observed historical office stock, consumed factual quantity and real disposition evidence |
| cp_transfer | payroll_office_support | Actual inter-office administrative carriage | Deidentified authorized transport evidence | Verified date interval within administrative gate, media type and load, physical activity/distance aggregate, delivery provider and scope, share of total trip/load across case work and other uses | Where actually evidenced, assign courier or office dispatch work from preposting administrative support. Use aggregate physical distance and load or comparable provider work with nonoverlapping custody. Keep any site-specific routes and later pay or archive transport out of model inputs. | kg; tonne-km | Each documented historical event or reconciled interval | Preposting administrative evidence transfer only | Applicable broad provider geography and role | per reference flow | Anonymous invoice/activity and gate period reconciliation to actual use |
| cp_site | payroll_office_support | Actual historical office resource use | Meter, relevant masked occupancy and work share log | Broad utility market, administrative measure period, actual metered electricity, other official user groups and facility-purpose split, room occupancy area-time and provider coverage where used | Reconcile actual supported office floor/resource use with all appropriate shared facility users and idle or base load. Do not extrapolate historical energy from a current site average or allocate duty/installation services to payroll. Record only broad regional grouping and masked physical workload. Separate verified room embeds and platform electricity. | kWh; m²·h | Each documented historical event or reconciled interval | Observed historical office work and compatible resource pool | Historical payroll office groups and actual service/utility supplier | per reference flow | Meter coverage, verified all-user administrative physical denominator and supplier boundary |
| cp_platform | payroll_office_support | Historical payroll ledger administrative ICT and communications load | Masked ICT work telemetry and observed case service/provider scopes | Processor and storage-time or voice service physical amounts for matching case interval; technology and supplier stage coverage at aggregate level; actual shared payroll and other work usage and idle/reserved load | Collect and reconcile aggregated physical quantities for actual historical case support, using disjoint provider and in-office boundaries. Use verified RPSR workload where supported. Do not infer deployment, security controls or capacity from audit description; no personal profiles, duty records, technical credentials or administrative account details. | CPU·h; GB·h; min | Each documented historical event or reconciled interval | Actual measured administrative handling through first posting | Broad supply/hosting coverage or internal support role | per reference flow | Corroborated time/workload source, physical service measure and supplier-stage scope |
| cp_assets | payroll_office_support | Observed asset scope and full-life physical quantities | Lifecycle, actual office utilization and treatment evidence | Equipment or fit-out type, actual procurement/usage stage boundary, observed office duty, compatible all-user lifetime activity and idle/maintenance, incurred waste and treatment records | Match observed in-boundary case resource use with comparable complete documented asset life. Distinguish leased building, external service or ICT capital inputs and actual disposal/retirement scope. Do not expose unit assignments, serial numbers, site identity or source public-sector payroll amounts. | item; m²; use-hour; kg | Each documented historical event or reconciled interval | Full useful life as denominator, real in-gate use as numerator | Broadly recorded asset holder and documented supplier or destination | per reference flow | Asset stage evidence, observed or justified full life and actual treatment chain trace |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_first_posting_count | Distinct approved regular payroll events | N = distinct masked eligible original person-and-recording-period case keys with valid authorization and earliest operative regular posting in the declared cohort. Link repeated corroboration and multiple data entry rows under the same case key. Neither sheets/signatures nor dollar disbursements count as eligible outputs. | Masked eligible case records, actual approval and confirmed first regular ledger posting | Eligible first postings, item | dnd-review-reserve-payroll-2017, dnd-reserve-pension-evidence-2020 |
| calc_closed_cohort | Match completion cohort or work-in-progress interval | Within the same physical unit, closed-family activity = verified pending opening quantity + measured current work − matching verified closing pending quantity after separately documenting adjustments. For a completed posting cohort attribute earlier verified in-scope work to its same masked original lineage only once. Keep closed regular no-output work in its applicable resource family; separate outside exception work. | Matched anonymous roles and cohort, pending/closed work quantity, period logs | Reconciled closed-family quantity per material physical exchange | dnd-review-reserve-payroll-2017, eu-pef-2021 |
| calc_local_and_central_share | Comparable shared support allocation | Attributed quantity = observed disjoint resource pool quantity × attributable scope physical activity / all compatible user physical activity. Match process, source and same time basis. Reconcile idle load, noncase work shares and any unassigned measured residual with the source pool. | Actual energy, asset and workload observations for matched case and all pool users | Attributable physical same-unit activity amount | dnd-review-reserve-payroll-2017, eu-pef-2021, itu-l1410-2024 |
| calc_physical_units | Paper, transport and storage quantities if used | For actual paperwork when needed, kg = sheets × each sheet area m² × measured g/m² / 1000. Reconcile issued material with actual consumption, retained records, returned stock and discarded material with correct receiving pathway. Office transport tonne-km = attributable carried tonnes × observed aggregate distance km for compatible legs. Storage GB·h = actual occupied GB × actual period hours, summed over distinct intervals. | Observed activity-compatible stock, transport and ICT records with no military particulars | Compatible observed or converted physical row quantity | dnd-review-reserve-payroll-2017, eu-pef-2021, itu-l1410-2024 |
| calc_asset_share | Whole useful life stage share | Case stage quantity = complete distinct asset stage quantity × verified physical in-gate use / full-life use in same unit across all relevant users. Resolve included manufacture, operation, renewal and waste treatment source before assigning separate physical stage outputs. | Actual asset stages plus useful life utilization and focused office work | A physically assigned and distinct capital or treatment stage quantity | eu-pef-2021, itu-l1410-2024 |
| calc_per_approved_case | All variable exchanges | Physical result per first posted case = (reconciled direct quantity + nonoverlapping allocated quantity for the closed service family) / N. Require positive N and adequate observed material coverage; the reference flow is one item. Do not compute a result from audit sample counts or disbursement. | Observed resource amounts, reconciled physical shares and verified count N | Compatible physical exchange quantity per approved first posted case | dnd-review-reserve-payroll-2017, dnd-reserve-pension-evidence-2020, eu-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_original_cutoff | Historic documented approval and ordinary posting | Verify applicable historical edition, actual routine posting and eligibility, validated approval state, matched evidence, and actual authorizing office role. Neither review sampling nor bank settlement is proof by itself. | Original anonymized status linkage and temporal evidence for both stage authorities |
| quality_resources_and_scope | Verified administrative technology and physical resource stages | Record measured, estimated, zero, inapplicable and unresolved exchanges separately. Audit describes actual historical workflow and discrepancies; it does not establish site utility, quantities, staffing levels or uniform approval. Reveal only nonidentifying role-level workload evidence. | Observed document and equipment/resource parameters, actual geography grouping and provider coverage |
| quality_complete_and_disjoint | Office shared loads, omitted branches and full-life resources | Check user group coverage, disjoint output and provider definitions, temporal compatibility, supplying useful-life work and treatment evidence. Do not move unobserved historical quantities, later corrections or pension support into the first posting to fill a gap. | All-user workload reconciliation, historical scoped asset and treatment statements and limits |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_reference | Eligible ordinary count | Require historical eligible paid Class A status, unique masked original individual-period case, actual administrative approval and first confirmed ordinary posting. Reject unpaid, only drafted, duplicate, only local cheque or contingency, correction-only and pensions or disbursement as original outputs. | unsd-cpc3-2025, dnd-review-reserve-payroll-2017, dnd-reserve-pension-evidence-2020 |
| validate_actual_observation | Evidence of actual processing and edition | Confirm both matched internal dossier handoffs, actual source linkage, reconciliation and approved posting evidence per scope and applicable historical policy. A template with a signature block or one recorded signature is not proof of payroll authorization or operational attendance. Do not use the sample of 56 as a study denominator. | dnd-review-reserve-payroll-2017, dnd-reserve-pension-evidence-2020 |
| validate_physical_boundary | Nonoverlapping office flows and supplier work | Confirm physical paper and equipment balances where applicable, real consumption and full-life use, actual operator scope, and covered case work with the complete all-user physical denominator. An unconfirmed flow identity or unmeasured quantity remains an explicit unresolved item. Model an actual administrative site share only, not defence activities or site-wide work. | dnd-review-reserve-payroll-2017, eu-pef-2021, itu-l1410-2024 |
| validate_temporal_privacy | Historically scoped anonymous outputs | Reconcile actual nonposting and pending work, retained administrative evidence, and distinct later exception or pension stages. Check that no specific duty, personnel, fine-grained location or operational time can be reconstructed from the study report. Record actual posting case counts only for the historical deidentified interval. | dnd-review-reserve-payroll-2017, dnd-reserve-pension-evidence-2020, eu-pef-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Upon publication, `secondary_dataset` for one eligible historical Class A Reserve Force regular payroll case first approved and actually posted by Canada’s Department of National Defence. |
| downstream_use | Use one approved and posted case as a payroll-office administrative input in a downstream environmental study within the verified historical period and region grouping. |
| allowed_use | Reuse for equivalent ordinary Class A cases with matching historical rules, original approval and actual posting, administrative roles and supplier coverage. Reconcile shared office and payroll-system inputs already counted elsewhere. |
| excluded_use | Military activity, attendance-performance or force metrics, underlying duty hours and locations, monetary payroll/cash amounts, and life-cycle pensions or recruitment. |
| required_metadata | Historical authorizing/payroll regime, anonymized personnel/period linkage and actual administrative endpoint, physical office work, operator scope, region grouping and cohort/allocation. |
| required_quality_disclosure | Real supported data, case timing state, unresolved physical identity or amounts, complete general administrative usage and full-life boundaries, and findings about data consistency. |
| update_trigger | New authenticated historical payroll or conduct evidence, changed historical period scope, actual verified resource quantities or revised interpretation of the approved routine office route. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Frozen CPC 3.0 Explanatory Notes, PDF p. 495, subclass 91240 and its inclusion and exclusion notes. The subclass includes administrative services for reserve and auxiliary forces attached to the department of defence. |
| dnd-review-reserve-payroll-2017 | official_guidance | https://www.canada.ca/en/department-national-defence/corporate/reports-publications/audit-evaluation/review-military-reserve-payroll.html | Archived DND 2017 Review of Military Reserve Payroll, Scope and Observations 1–2. Actual ordinary office work and distinct exceptions. 56 Class A attendance sheets comprised 38 older and 18 newer templates; sample is not a count of first approved postings or people. |
| dnd-reserve-pension-evidence-2020 | official_guidance | https://www.canada.ca/en/department-national-defence/corporate/reports-publications/audit-evaluation/audit-supporting-info-reserve-force-pension-plan.html | DND October 2020 Audit of Supporting Information for the Reserve Force Pension Plan, Scope and §2.1 HR & Pay Information. Historical payroll record reuse and manually handled paperwork confirm distinct later pension processing; no inference of individual attendance/posting or environmental quantities. |
| eu-pef-2021 | standard | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Corrected EU Recommendation 2021/2279 Annex I §§3.2.1, 4.4.3–4.4.4 and 4.5. Functional reference unit, actual transport and capital information, and physically supported allocation only. No quantity borrowed. |
| itu-l1410-2024 | standard | https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ITU-T L.1410 (11/2024), §§7.2.3.5 and 7.3.3.9. Distinct matched ICT device and provider service stages, without inferring historical system implementation. |
