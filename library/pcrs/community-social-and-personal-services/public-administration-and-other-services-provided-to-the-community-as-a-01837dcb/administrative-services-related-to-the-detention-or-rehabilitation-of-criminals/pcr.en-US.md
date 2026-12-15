---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-the-detention-or-rehabilitation-of-criminals
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# First approved and filed initial Correctional Plan after admission to a Canadian federal penitentiary

## 1. Scope and Applicability

This PCR covers Correctional Service Canada (CSC) case administration that delivers one initial Correctional Plan for a distinct qualifying admission to a Canadian federal penitentiary. Start at actual, documented reception linked to the initial plan case. Include assembling and checking the information used for planning, actual planning consultations and administrative assessments or corroboration, drafting and revision through the first authorized approval, and filing that operative version so it is first available for authorized institutional use. Declare the governing edition and site, actual role and timestamps through first availability. Filing a draft alone, monitoring progress or opening a program assignment cannot complete this gate.

CSC's public evaluation of intake assessment and institutional supervision from April 2016 to March 2020 reports that 95% of the reported cases had a Correctional Plan completed on time. The report separately describes an Offender Management System analysis cohort of 17,232 sentences for admissions through December 2019. These statements confirm that initial plan completion occurred and that its timeliness was reviewed. Do not multiply the statistic by the wider cohort to estimate qualifying first filed plans. The historical observation does not prove an individual approval or filing time, activity hours or an exact study denominator.

Section 15.1 of the Corrections and Conditional Release Act distinguishes consultation-based initial development from later maintenance. Commissioner’s Directive 705-6, bearing an effective date of 15 April 2019 in the reviewed copy, distinguishes initial preparation and later updating. CD 705-5 describes authorized review and approval to confirm required supplementary results are reflected. Use only the approval, quality review and initial-use evidence applicable to the operative case edition and route. Exclude sentencing, actual detention and custody operations, healthcare and educational services, delivery or supervision of programs, later plan review or revision, transfer without a new qualifying initial-plan case, release and community supervision. Evidence for environmental accounting uses deidentified operational counts and quantities, without personal records or facility controls.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-the-detention-or-rehabilitation-of-criminals |
| classification_refs | CPC 3.0 91280 Administrative services related to the detention or rehabilitation of criminals (narrower scope) |
| covered_products | One CSC original initial Correctional Plan first approved and filed available to authorized institutional users for an eligible federal penitentiary admission |
| excluded_products | Judicial sentencing and decisions, clinical or educational services, custody operations, delivery or supervision of programs, plan updates, transfer/reception without a qualifying new initial plan, parole/release and ongoing follow-up |
| representative_product | First approved initial Correctional Plan filed for authorized use after Canadian federal penitentiary admission |
| production_route | Linked penitentiary admission and information assembly, planning consultation and attributable review, initial approval and first authorized institutional filing |
| market_state | Completed and initially available corrections administrative outcome |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Prepare, approve and make a first institutional corrections plan available to authorized users for the qualifying admission |
| How much | One distinct original approved and first operationally filed initial plan per qualifying federal penitentiary admission |
| How well | Confirm governing edition and actual case evidence for eligible reception, consultation, mandated initial planning and completed quality control, operative approval and posted or recorded authorized use status |
| How long or cycle | Documented reception opening the qualifying intake through first operative approval and initial authorized filing and availability for institutional use |
| reference_flow_link | `initial_correctional_plan_available` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First approved initial Correctional Plan filed for authorized use after Canadian federal penitentiary admission |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Canadian federal CSC authority and penitentiary site; applicable time and instruments; deidentified unique admission lineage and initial-plan eligibility; confirmed input evidence and consultations; applicable quality review and approval; original operative plan version; first authorized institutional availability and dated evidence; actual regional facility and supplier scope; completion cohort with declared allocation boundaries |

Declare every qualifier in dataset metadata, process descriptions, reference documentation or equivalent fields. Use deidentified evidence without case text or personal identifiers.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_initial_plan | Verified original admission and first authorized plan status | Distinct initial plans approved and first made available | item | Count one plan for its distinct qualifying admission when the approval and operational filing records are both verified and matched to that inaugural operative version. If events are separate use the later timestamp. Transfers, readmission review of an existing plan, duplicate copies, meetings, distribution events and subsequent changes produce no additional initial outputs. |
| measure_planning_workload | Assembly, consultation, corroboration, review and attributable ICT load | Matching measured active tasks, physical resource and scoped support | recorded source unit | Separate actual active shared or direct workload and materials from calendar elapsed time and standard deadlines. Record observed casework by admission token, work package, stage and organization; include part-completed or omitted outputs in resource reconciliation without adding a plan. Do not infer resource use from the reported rate or number of admissions. |
| measure_physical_basis | Media, meeting, office services and equipment | Actual physical quantity for each exchange with matched scope | row unit | Use compatible area-time, energy or water volume, carrier quantity/mass, measured digital and service activity and independently recorded proof of treatment. Separate case-related administrative space from joint detention operations and separate supplier coverages. Record used material, stocks and waste routes without personal details. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | First recorded federal penitentiary reception of the qualifying admission for which an initial CSC plan is to be prepared. |
| starting_condition_role | Defines the intake case and starts counting plan-related administrative work. Only in-boundary receipt or processing of already existing records counts, even when source records predate reception. |
| product_classification_scope | CPC 3.0 91280 expressly includes public corrections administration related to detention or rehabilitation. This service ends before supervision or program delivery. Court and sentencing decisions, treatment and education are distinct. |
| recursive_input_rule | Carry matched original intake evidence and preapproval plan dossier once. Existing clinical, educational, legal or disciplinary records contribute only directly observed administrative receipt, consultation or evidence use in the plan case. A contracted activity is attributed once as assessed provider scope or mutually disjoint operations. |
| upstream_dataset_requirement | Use regional physical facility, support meetings, office materials, communications, equipment and verified supplier service, maintenance and treatment. Take shares within actual authorized planning activity and distinguish correctional institution totals, other authorities and providers. |
| disclosure | Report route and applicable instruments, masked case outcome and tracked stage timestamps, provider and geographic coverage, recorded staff and support activity for resource attribution, unmeasured exchanges and uncertainty. Do not collect personal data, underlying assessments or security controls in the public inventory. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| reception_initial_scope | Qualifying reception and case input evidence | Include initial federal reception records only as they open the linked planning case, administration of actual requests for necessary authorized records and validation of the in-scope evidence bundle. Keep judicial or sentencing work, detention decisions and conditions, actual operation of custody and clinical or schooling process outputs outside. Limit field collection to anonymized workflow evidence and physical quantities. | unsd-cpc3-2025, canada-ccra-section-15-1, csc-case-management-evaluation, csc-directive-705-6 |
| planning_consultation | Actual initial CSC planning and contribution | Include actual case planning contact with the person whose plan is being developed and authorized team, administrative evidence coordination and assessment, substantive case drafting and preapproval revisions. Include externally supplied administrative interpretation only if authorized and delivered in scope. For clinical, educational or separately controlled substantive assessments or other services, account for actual administrative collection, receipt and use of their outputs only. Do not build or disclose individual assessment content, diagnosis or supervision details. | canada-ccra-section-15-1, csc-directive-705-6, csc-directive-705-5, csc-case-management-evaluation |
| approval_and_handoff | First applicable clearance and usable record filing | Include the original plan approval and quality review evidenced under the applicable case edition, correction of required deficiencies before first approval and first administrative filing so authorized users can act from the operative plan. Where separate, verify the matching effective plan version and first official availability. Do not require unrelated signed approvals or proof of a program, referral outcome or release. File a copy for the purposes of evidence only when it is part of completing initial administrative delivery. | canada-ccra-section-15-1, csc-directive-705-6, csc-directive-705-5, csc-case-management-evaluation |
| exclude_and_allocate_support | Institutional space, equipment and provider roles | Include only actually attributable planning and filing tasks and documented corresponding space, staff activity, provider and asset life. Keep surrounding detention, security, facility-wide noncase space, program operation and tracking, healthcare, education and maintenance of the plan after first availability outside. Resolve shared resources by the complete physical user and workload pools, disjoint stages and complete service life. | unsd-cpc3-2025, canada-ccra-section-15-1, csc-case-management-evaluation, csc-sustainable-development-report, eu-pef-2021, itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| record_intake | Initial plan case reception and authorized evidence assembly | required | Qualifying federal reception linked to an initial plan case | Open one distinct masked record and verify authorized evidence and prerequisites | One linked initial intake planning dossier |
| plan_consult | Initial correctional planning, consultation and evidence assessment | required | Actual case planning linked to the qualifying intake | Record actual consultation, evidence use, case drafting and corrections before approval | One preparation dossier for review of the initial plan |
| approve_plan | Initial plan approval and quality review | required | Initial dossier and applicable approving authority with evidence | Verify authorized quality review and first approval for an identified active plan version | One first approved initial plan dossier |
| file_plan | First authorized institutional availability of the approved plan | required | Approved operative initial plan and first authorized opening evidence | Record authorized institutional filing and first availability up to documented completion | One verified approved and first available initial Correctional Plan |
| plan_support | Case-attributable office, supplier and asset support | required | Measured resources serving the approved initial planning gate | Reconcile linked planning, office and digital resources, regional providers, devices and treatment across actual user populations | One set of attributable physical exchanges per qualifying plan |

Match the three internal dossier transfers to the same tracked initial case. Physical flows require evidenced use. Where additional actual materials, energy carriers, assets, logistics, wastewater or waste treatment are material, describe each as a concrete separate atomic exchange with attributable quantities outside background detention operations.

### Process: Initial plan case reception and authorized evidence assembly (`record_intake`)

#### Outputs

##### Product flows

###### Linked initial intake planning dossier (`initial_intake_planning_dossier`)

Transfer a distinct initial planning dossier identified by the masked qualifying admission. Attach only the verified administrative evidence state needed for review.

- Selected flow: Linked initial intake planning dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_intake` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake`
- Sources: `canada-ccra-section-15-1`, `csc-directive-705-6`, `csc-case-management-evaluation`

### Process: Initial correctional planning, consultation and evidence assessment (`plan_consult`)

#### Inputs

##### Product flows

###### Linked initial intake planning dossier (`received_intake_planning_dossier`)

Match the same admission dossier on first receipt for central case planning. Routine record retrievals and copied evidence do not produce additional dossier handoffs.

- Selected flow: Linked initial intake planning dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_intake` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake`
- Sources: `canada-ccra-section-15-1`, `csc-directive-705-6`, `csc-case-management-evaluation`

#### Outputs

##### Product flows

###### Prepared initial Correctional Plan review dossier (`case_preapproval_plan_dossier`)

Transfer one case-linked plan review package after documented preparation and consultation. Keep early drafts linked to the same initial version lineage. Count one linked initial reviewed plan package per distinct authoritative case lineage where this specific stage is evidenced as reached. Deduplicate amendments, re-uploads and repeat transmissions. Keep distinct cases without a final output; this stage identity does not constrain their cohort total per final output.

- Selected flow: Prepared initial Correctional Plan review dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_consult` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_consult`
- Sources: `canada-ccra-section-15-1`, `csc-directive-705-6`, `csc-directive-705-5`, `csc-case-management-evaluation`

### Process: Initial plan approval and quality review (`approve_plan`)

#### Inputs

##### Product flows

###### Prepared initial Correctional Plan review dossier (`received_preapproval_plan_dossier`)

Match the same prepared dossier at entry to authorized quality review. Separate rechecking the same stage from a distinct output.

- Selected flow: Prepared initial Correctional Plan review dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_consult` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_consult`
- Sources: `canada-ccra-section-15-1`, `csc-directive-705-6`, `csc-directive-705-5`

#### Outputs

##### Product flows

###### First approved initial Correctional Plan dossier (`approved_first_plan_dossier`)

Transfer the operative initial version with its dated approver-role evidence for first authorized filing. An internal approval alone does not establish availability.

- Selected flow: First approved initial Correctional Plan dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_approve` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_approve`
- Sources: `csc-directive-705-6`, `csc-directive-705-5`

### Process: First authorized institutional availability of the approved plan (`file_plan`)

#### Inputs

##### Product flows

###### First approved initial Correctional Plan dossier (`received_approved_first_plan_dossier`)

Receive the first approved operative version and reconcile it against official filing and authorized availability records. Keep subsequent revision lineage separate.

- Selected flow: First approved initial Correctional Plan dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_approve` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_approve`
- Sources: `csc-directive-705-6`, `csc-directive-705-5`

#### Outputs

##### Product flows

###### First approved initial Correctional Plan filed for authorized use after Canadian federal penitentiary admission (`initial_correctional_plan_available`)

One first authorized and operationally filed initial plan is delivered for the distinct qualifying admission. Verify the approval and first availability on the same operative version.

- Selected flow: First approved initial Correctional Plan filed for authorized use after Canadian federal penitentiary admission
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_file`
- Sources: `canada-ccra-section-15-1`, `csc-directive-705-6`, `csc-directive-705-5`, `csc-case-management-evaluation`

### Process: Case-attributable office, supplier and asset support (`plan_support`)

#### Inputs

##### Product flows

###### Authority-commissioned spoken interpretation for initial plan consultation (`commissioned_intake_interpretation`)

Include actually delivered interpreter time attributable to consultation for the initial plan. Separate service, mode, and physical travel if applicable. Preserve no dialogue or identity details.

- Selected flow: Authority-commissioned spoken interpretation for initial plan consultation
- Flow property / unit: Duration / min
- Amount rule: Attributable quantity from `cp_meeting` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_meeting`
- Sources: `canada-ccra-section-15-1`, `csc-directive-705-6`, `eu-pef-2021`

###### Externally supplied meeting-room service for actual initial plan consultation (`plan_external_room_occupation`)

Only use when this service is externally purchased and linked to case consultation or its authorized review. Record room area and actual occupation with embedded energy, capital or treatment kept separate from own-site inventory.

- Selected flow: Externally supplied meeting-room service for actual initial plan consultation
- Flow property / unit: Area-time / m²·h
- Amount rule: Attributable quantity from `cp_meeting` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_meeting`
- Sources: `csc-directive-705-6`, `csc-sustainable-development-report`, `eu-pef-2021`
- Range: Contracted room occupancy attribution check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m²·h/m²·h
  - Basis: Actual contracted area-hours attributed to eligible initial-plan consultation or review divided by positive area-hours of the same shared room hire after removing excluded bookings and directly assigned portions. Use a compatible floor-area convention and mutually exclusive room intervals or disjoint spatial shares where concurrent users occupy the room.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Grid electricity delivered to office space serving initial plan casework (`initial_plan_office_grid_electricity`)

Allocate actual measured electricity for recorded office activity under the correct regional electricity scope. Exclude detainee accommodation and prison operations, and separately reconcile directly metered meeting or purchased hosting resources.

- Selected flow: Grid electricity delivered to office space serving initial plan casework
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity from `cp_site` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `csc-sustainable-development-report`, `eu-pef-2021`
- Range: Allocated quantity against the reconciled parent meter
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Office electricity attributed to initial plan work by eligible operated area-hours or measured use kWh divided by the positive residual kWh of the separately defined casework office meter, excluding residential detention and unrelated services. Subtract all separately assigned draws on that same parent meter and period first. Preserve the other compatible shares and the unassigned quantity and close the residual balance within measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Metered municipal drinking water supplied to casework office space (`initial_plan_office_water`)

Allocate verified supply volume actually serving offices. Require the site's observed all-user basis and water type, separate from detention space or shared provider consumption.

- Selected flow: Metered municipal drinking water supplied to casework office space
- Flow property / unit: Volume / m³
- Amount rule: Attributable quantity from `cp_site` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `csc-sustainable-development-report`, `eu-pef-2021`
- Range: Allocated quantity against the reconciled parent meter
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m³/m³
  - Basis: Potable office water attributed to initial plan work m³ divided by the positive residual m³ of the separately verified potable office-supply meter, excluding detention space. Subtract all separately assigned draws on that same parent meter and period first. Preserve the other compatible shares and the unassigned quantity and close the residual balance within measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Uncoated A4 office paper used for initial plan case records (`plan_a4_working_paper`)

Measure actual stock released and consumed for paper-based drafts and authorized first records. Keep retained evidence sheet records distinct from discarded sheets. No paper assumed for electronic handling.

- Selected flow: Uncoated A4 office paper used for initial plan case records
- Flow property / unit: Number of items / sheet
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `csc-directive-705-6`, `csc-sustainable-development-report`, `eu-pef-2021`

###### Black dry toner used in office printing for initial plan work (`plan_black_dry_toner`)

Verify actual printer route and attributable consumed toner mass after separating cartridge casing and unconsumed stock. Do not assume prints from plan count.

- Selected flow: Black dry toner used in office printing for initial plan work
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `csc-sustainable-development-report`, `eu-pef-2021`
- Range: Provisional dry black toner per monochrome impression
  - Range role: Default estimate (`default_estimate`)
  - Lower: 2e-05
  - Upper: 0.0002
  - Unit: kg/impression
  - Basis: Per actually printed side of standard monochrome office text near rated cartridge coverage. The provisional calculation divides 60–200 g net dry toner by 1,000–3,000 printed sides. Check net consumable and actual yields for the device and exclude cartridge housing. Observe reprints separately from delivered pages.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Supplied fixed-network voice calling for actual initial plan casework (`initial_plan_office_voice`)

Collect only count and actual duration of authorized operator or case planning voice contact, tied to the case stage by a masked event identifier. Record no phone number or call content.

- Selected flow: Supplied fixed-network voice calling for actual initial plan casework
- Flow property / unit: Duration / min
- Amount rule: Attributable quantity from `cp_ict` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ict`
- Sources: `csc-directive-705-6`, `itu-l1410-2024`

###### Hosted virtual compute for initial plan file and casework activity (`initial_plan_compute`)

Measure the hosted workload only if this way of delivery is used. State whether provider power and hardware stages are included, and avoid duplicate local or communications accounting.

- Selected flow: Hosted virtual compute for initial plan file and casework activity
- Flow property / unit: Compute time / vCPU·h
- Amount rule: Attributable quantity from `cp_ict` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ict`
- Sources: `csc-case-management-evaluation`, `itu-l1410-2024`
- Range: Hosted compute workload reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: vCPU·h/vCPU·h
  - Basis: Divide vCPU-hours logged for initial Correctional Plan workloads by positive independently recorded all-user vCPU-hours on that same provider billing pool and interval, using the same execution or reservation definition for both. Exclude separately metered pools and reconcile all other workloads and the unassigned remainder.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `itu-l1410-2024`

###### Hosted record storage service for case file through first plan availability (`initial_plan_storage`)

Measure actual storage size and elapsed storage in the scoped period. Account separately for subsequent plan upkeep, unrelated platform content and any separate transfer service.

- Selected flow: Hosted record storage service for case file through first plan availability
- Flow property / unit: Storage-time / GB·h
- Amount rule: Attributable quantity from `cp_ict` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ict`
- Sources: `csc-case-management-evaluation`, `itu-l1410-2024`

###### Supplied data transmission for remote initial plan consultation (`initial_plan_video_transfer`)

When actual remote video consultation is independently supplied and material, record only transmitted data quantity attributable to the case. Split provider live conferencing, hosted recording and local device operation without overlap.

- Selected flow: Supplied data transmission for remote initial plan consultation
- Flow property / unit: Data volume / GB
- Amount rule: Attributable quantity from `cp_ict` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ict`
- Sources: `csc-directive-705-6`, `itu-l1410-2024`

###### Office laptop computer used for initial plan casework (`initial_plan_casework_laptop`)

Use actual in-boundary device workload and a complete physical all-user useful-life denominator for attributable manufacture and other disjoint asset stages.

- Selected flow: Office laptop computer used for initial plan casework
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `csc-sustainable-development-report`, `eu-pef-2021`, `itu-l1410-2024`

###### Office laser printer for actual plan paper records (`initial_plan_office_printer`)

Allocate the verified share of an actual printer used from comparable impressions or duty time over the complete asset lifetime. Attribute its operation separately only where outside the supplied scope.

- Selected flow: Office laser printer for actual plan paper records
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `csc-sustainable-development-report`, `eu-pef-2021`, `itu-l1410-2024`

###### Office fit-out serving institutional initial plan work (`initial_plan_office_fitout`)

Allocate a physical fraction of the actual administrative office fit-out using useful-life area-time. Keep whole institution, real property asset dataset and externally supplied room stages disjoint.

- Selected flow: Office fit-out serving institutional initial plan work
- Flow property / unit: Area / m²
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `csc-sustainable-development-report`, `eu-pef-2021`

#### Outputs

##### Waste flows

###### Discarded office paper sent to documented recycling from initial plan work (`plan_office_paper_recycling`)

Distinguish retained administrative files and discarded paper. Count this recycling exchange only for an evidenced receiving route. Keep other or unknown paper-waste routes and quantities separate.

- Selected flow: Discarded office paper sent to documented recycling from initial plan work
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `csc-sustainable-development-report`, `eu-pef-2021`
- Range: Provisional mass per verified plain office sheet
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: Per dry whole-sheet equivalent of identified plain office stock in the recorded discard stream. Use actual tared weight for mixed grades, altered moisture, attachments or other material, and verify the receiving route separately. The provisional conversion multiplies 0.210 × 0.297 m by 70–100 g/m².
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Waste laptop computer delivered for documented electronics treatment (`initial_plan_retired_laptop`)

Link each retired laptop or counted homogeneous batch to the verified electronics treatment route. Record net kg of the hardware delivered to the receiving treatment boundary, with packaging tare deducted. Include installed parts as delivered and record separately routed accessories or components separately. Allocate the compatible net mass once using the documented case share of asset use. If a separately declared prospective scenario is used, substantiate net mass for the same device configuration and match the evidenced receiving route. Keep unresolved mass or route explicit.

- Selected flow: Waste laptop computer delivered for documented electronics treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `csc-sustainable-development-report`, `eu-pef-2021`, `itu-l1410-2024`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| alloc_scope_work | Distinct CSC administrative and directed provider tasks | Directly assign actual case-gate reception, plan preparation, consultation and approval workload to the relevant participant and provider once. Exclude creation of source legal or clinical/educational records and actual program or housing operation. Where an authorized official or contracted service contributes to multiple purposes, count distinct task segments using verified participant hours, measured provider load or delivered service quantities. Keep supplier-reported gross quantities and underlying scopes disjoint. | canada-ccra-section-15-1, csc-directive-705-6, csc-case-management-evaluation, eu-pef-2021 |
| alloc_joint_physical | Whole site and shared workload | Split dedicated meters or activities before assigning common pools. In each shared facility, service and ICT pool use the measured relevant area-time, device/CPU workload, clocks, metered volume or similarly documented full physical driver. Include all occupants, units and active and idle duty uses in the reconciled denominator; subtract dedicated nonplan work or carry it as a distinct allocation share, without counting these resources as plan burdens. Facility overall bed occupancy, persons admitted and registry case counts do not provide adequate common-resource denominators. | csc-case-management-evaluation, csc-sustainable-development-report, eu-pef-2021, itu-l1410-2024 |
| alloc_no_output | Work across plan cohorts, periods and no-output groups | Measure resources consumed by all applicable outcomes: approved and filed, still pending, initial work superseded before completion, refused or cancelled. No-output work adds no units to the first-availability count, and its matching shared load remains with the relevant administrative service family. With a declared complete first-availability cohort trace earlier linked case and allocated stages. For bounded periods reconcile carry-in and carry-out pending work without double use. Do not discard missing or partly observed quantities or silently label them zero. A zero-output or materially unreconciled period totals physical amounts and gaps without reporting a per-plan result. | csc-case-management-evaluation, canada-ccra-section-15-1, eu-pef-2021 |
| alloc_lifetime | Disjoint full-life equipment, fit-out and ICT stages | Apply each asset's matching physical driver within the CSC plan boundary and over the complete actual or defensibly justified useful life in the denominator. Include other office, case, service and occupants' workloads, and keep active/idle or replacement assumptions explicit. Preserve disjoint manufacturing, replacement, maintenance and measured operational or end-of-life boundaries. Where bundled provider inventory includes an equipment, hosting or treatment stage, avoid repeating the stage in internal activity. | csc-sustainable-development-report, eu-pef-2021, itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake | record_intake | Linked reception and authorized initial-plan dossier | Anonymized admission and intake evidence registry | Random event ID, site region, case lineage and governing edition, associated intake variant, acceptance and source status with timestamps, protected-record handling workload | Use randomly assigned case tokens or aggregate verified case linkage and activity. Do not export personal file material. Identify a genuinely new qualifying initial plan; track incomplete, duplicate or revised-only outcomes. Link requested, valid, unavailable and late evidence states without transferring their content. | item; task-hour | Each observed in-scope event or reconciled reporting interval | Verified eligible reception through in-scope planning dossier transfer | CSC federal penitentiary intake and authorized records office | per reference flow | Dated receipt and anonymized new-case linkage, evidence received with version status |
| cp_consult | plan_consult | Actual consultation, corroboration and initial planning work | Deidentified planning work and consultation log | Intake ID and source genre, evidence received status, event time and modality, activity type, role hours and eligibility of any outside support, version and correction state | Count actual plan drafting and person/team consultation, not program delivery. Reconcile relevant administrative assessment and receipt of existing evidence to observed tasks. Split information gathering and interpretation or shared room by actual staffing/use. Keep medical or educational decisions and reports as outside outputs. | item; task-hour; min | Each observed in-scope event or reconciled reporting interval | Linked intake dossier received through operative draft ready for approval | Authorized CSC case administration positions and documented commissioned support | per reference flow | Dated deidentified consultation activity, confirmed evidence use and draft lineage |
| cp_approve | approve_plan | Applicable quality review and original approval | Administrative plan review and authorization ledger | Deidentified case token and matching version, applicable route, authorized role, review type/times, evidence received and correction status, original approval time | Verify distinct completed authorized checks and original approval under the governing version. Measure actual time and handling; do not take a deadline as processing duration or keep deliberation contents. Reconcile corrected drafts before approval and distinguish later plan maintenance. | item; task-hour | Each observed in-scope event or reconciled reporting interval | Initial draft review through original operational approval | Applicable approving authority and quality-review contributors | per reference flow | Version and authorization validation and deidentified stage timestamps |
| cp_file | file_plan | Verified first filed, first operatively available initial plan | Official operative-plan approval and filing/availability event metadata | Case token, initial-approved version identifier and timestamps, first authorized use evidence/status, filing medium and distinct case count | Match authorized approval, first official availability and exact case version. Record the later event when steps differ. Verify institutional access without storing credentials or the underlying plan. Confirm no output increment for draft posting, corrective updates, duplicates, referrals or transfers already tied to an initial case. | item | Each observed in-scope event or reconciled reporting interval | First approval through actual initial filed availability | Authorized CSC receiving and recordkeeping function | per reference flow | Independent linkage of masked approval and first operative filing event with timestamps |
| cp_meeting | plan_support | Authorized initial-plan consultation facility and language assistance | Observed attendance, provider time and meeting-room evidence | Coded task, actual in-person or virtual modality, official participation time, externally supplied interpretation minutes, room area and occupation duration, supplier coverage interval | Measure actual linked planning or approval meeting work and external assistance, with no dialogue or personal identifiers. Take shares for other work, time and users, venue facilities and occupancy. Keep external room-embedded operation distinct from office meters and other purchased services. | task-hour; min; m²·h | Each observed in-scope event or reconciled reporting interval | Verified in-gate meeting and work duration | Actual authorized meeting site and recorded provider boundary | per reference flow | Reconciled room booking with actually observed time or provider acceptance |
| cp_site | plan_support | Administrative sites' electricity and municipal water | Site utility and administrative occupancy or job log | Meter period, kWh and supply type/volume, all measured mixed users/areas, time-of-use and physical workload, building and utilities boundaries including unrelated institution work | Resolve dedicated office or metered room use and shared building pools from matching periods. Report full relevant usage basis and method to distinguish other occupants and detention operations. Measure linked office water only with verified source and attributable usage. Leave material inseparable loads unresolved. | kWh; m³; m²·h | Each observed in-scope event or reconciled reporting interval | Matching actual resource reporting and administrative use interval | Relevant CSC office or actual directed supplier premise, by compatible data region | per reference flow | Meter and occupancy reconciliation with observed CSC activity and stage coverage |
| cp_media | plan_support | Actual case document carrier and office waste | Issue/return stock log, consumed material or print records and offsite disposition | Actual route, material and retained version; sheets, gram weight and area or measured mass, toner consumed, duplicate use, retained/waste split, actual recipient and destination | Reconcile all physically issued and consumed media with returned stock, retained records and actual discarded categories. Report treatment only where evidenced, otherwise separate disposal destination or unresolved gap. Distinguish printing and media quantity without recording plan contents. | sheet; kg | Each observed in-scope event or reconciled reporting interval | Actual media and collection during preparation and first availability | Authorized office print/media operations and observed waste receiver | per reference flow | Carrier records plus physical stock and waste-route evidence |
| cp_ict | plan_support | Separate actual case processing, data retention and communications services | Masked operational transaction telemetry and carrier/provider scope records | Stage and workload token, actual compute time, storage size/time, transmission bytes and fixed-line minutes, provider stages and regions, physical all-users and idle/active loads | Use aggregate workload/time and verify route and marginal or shared resources. Reconcile all current users and idle capacity and split case storage and actual communication under disjoint provider or site datasets. Exclude stored personal details and any control architecture from the public evidence and environmental model. | vCPU·h; GB·h; GB; min | Each observed in-scope event or reconciled reporting interval | Observed linked ICT use and storage to first authorized access | Actual internal office or region-specific contracted supplier | per reference flow | Disjoint provider stage declaration and audited activity/pool totals |
| cp_assets | plan_support | Complete-life office equipment and premises purposes | Asset register with use and treatment records | Asset type and owner, manufacture, useful life, case/all use and idle, other operations, replacement and upkeep, disposal treatment and mass with stage limits | Use traced actual device workload or appropriate occupancy/space across all users and full life. Reconcile ownership and membership of purchased ICT or venue stages. Attribute manufacture, in-use stages, replacement, upkeep and treatment once, using observed or justified expected asset life and disposal assumptions. For retired laptops, record device configuration or batch and item count, net kg with the tare measurement, and the corresponding treatment receipt or traceable configuration and receiving-route evidence for a declared scenario. | item; m²; m²·h; use-hour; kg | Each observed in-scope event or reconciled reporting interval | Actual gate usage in numerator and documented complete useful life in denominator | Observed office asset holder, equipment supplier and receiving treatment stage | per reference flow | Asset use with observed or justified useful life work records and treatment provenance |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_first_plan_count | First approved and filed plan cohort | N = count of distinct eligible admission IDs with the same initial approved plan version first available to authorized users within the declared cohort. For separate events use the actual later event. A missed deadline does not by itself change eligibility. A subsequent changed version cannot add to N. | Anonymized linked intake, approval and official first-availability events | Eligible initial plan quantity (item) | canada-ccra-section-15-1, csc-directive-705-6, csc-directive-705-5, csc-case-management-evaluation |
| calc_cohort_bridge | Closed-family physical quantity and pending rollover | Eligible closed service-family quantity in each physical unit = verified linked opening work in progress + observed newly accrued quantities − verified case-linked closing work in progress, after recording visible adjustments and separate exclusions. Link reopened qualifying work and later periods on the same lineage. For completion cohorts trace precompletion direct and allocated work without duplication. | Period and actor ledgers, admission linkage and outcomes with documented compatible measurement units | Matched physical quantities with no-output, incomplete and completed work identified | csc-case-management-evaluation, eu-pef-2021 |
| calc_pool_share | Administrative space, host systems and external suppliers | Attributed exchange quantity = total disjoint physical pool × verified case scope physical activity / full physical activity for all comparable uses. Match source, location, work type and interval. Document base load share and reconcile residual with the full pool. | Utility meters, measured activities, actual room and provider use and denominator data | One attributable physical quantity by exchange and unit | csc-sustainable-development-report, eu-pef-2021, itu-l1410-2024 |
| calc_compatible_units | Material, digital, consultation and equipment quantities | Reconcile actual net sheets issued with case consumption and returned or retained stocks and observed treatment paths. If conversion is needed, mass kg = sheets × verified sheet area m² × recorded grammage g/m² / 1000, without converting again after allocating kg. Time-weighted storage in GB·h is the sum of actual size in GB times occupied time for each observed period. Area-time uses actual area and duration. | Material dimensions and mass, asset occupation, provider size and elapsed resource holding logs | Documented physical row units with one conversion basis | csc-sustainable-development-report, eu-pef-2021, itu-l1410-2024 |
| calc_full_lifecycle | Confirmed asset stage quantities | Assigned stage quantity = complete stage quantity × verified in-scope plan activity / total physical use over full asset life. Use the same asset attribution unit across numerator and denominator, and include competing users and periods. Evidence prior use, damage, replacements and track the receiving treatment if allocated separately. | Full-life physical activity, verified stage pool, relevant in-boundary use and scope breakouts | Separate complete-life stage share for asset-related flows | csc-sustainable-development-report, eu-pef-2021, itu-l1410-2024 |
| calc_per_initial_plan | Each nonfixed inventory amount | Reference quantity per plan = (reconciled direct work resource quantity + independently nonoverlapping allocated resource quantity) / N. Include attributed no-output workload in the relevant closed family but open work only through the documented matching bridge. Positive N and materially complete reconciled physical denominators are required. | Matched measurement, shared activity and verified first approved available plan count | A distinct physical exchange per qualifying initial plan | csc-case-management-evaluation, eu-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_initial_case | Qualifying actual CSC initial output | Provide edition-specific evidence tying the unique masked admission to consultation, approval and initial filing and authorized availability. State outstanding timing or version differences. Record a later approved version separately without original output increment. | Reconciled stage-level official recorded status and timestamp with provider and cohort |
| quality_consumption | Measured all actual route and supplier exchange stages | Match observed facility/admin scope, actual case workload and regional technology. Report if each material row is observed, estimated, zero, inapplicable or unresolved separately. Avoid treating departmental waste or energy reports and evaluation timing measures as a file-hour or per-plan intensity source. | Original consumption or scoped service records with attributable site, timeline and invoked media |
| quality_pool_and_privacy | Complete and disjoint physical bases and evidence protection | Confirm full-site/user and full-life denominators, no-output and open cases and supplier-stage presence and nonoverlap. Retain anonymized event identifiers or aggregated evidence in study outputs, with no clinical or security data and no resident personal files. | Meter/all-user and complete lifecycle records without personal or facility security details |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_initial_output | Identity and endpoint evidence | Verify a distinct CSC federal reception and first approved and filed initial Correctional Plan. Match actual operative version and initial authorized availability. Exclude review-only re-admission, custody transfers without qualifying initial plan, care, decisions after initial planning and judicial orders as outputs. | unsd-cpc3-2025, canada-ccra-section-15-1, csc-directive-705-6, csc-directive-705-5 |
| validate_planning_and_route | Actual case preparation, approval and authorized administrative use | Verify three paired dossier handoffs, actual consultation and any supplementary evidence use for the same case, role distinctions, linked approval and initial filing under applicable policy versions. Exclude independent assessments and program delivery as standalone foreground activity. Report observed quantities with all material source and unit limits. | canada-ccra-section-15-1, csc-directive-705-6, csc-directive-705-5, csc-case-management-evaluation |
| validate_actual_exchanges | Measured physical rows, site boundary and provider accounting | Check atomically stated quantities, material balance and treatment destination, scoped administration-site resource, actual route technology and distinct suppliers. Hold unresolved UUID matches or physical range gaps for study qualification; no unmeasured volume or case identity can be fabricated. | csc-sustainable-development-report, eu-pef-2021, itu-l1410-2024 |
| validate_alloc_and_data | Temporal cohort, whole-life use and public evidence | Verify included incomplete and no-output work and temporal continuity, all-user physical pools and lifecycle activities with compatible units. If physical coverage is incomplete, treat normalized burden as unresolved. Disclose only deidentified or aggregate evidence relevant to the LCA without any residents' data or operational custody detail. | csc-case-management-evaluation, csc-sustainable-development-report, eu-pef-2021, itu-l1410-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Upon publication, `secondary_dataset` for one eligible initial Correctional Plan first approved and filed in the Canadian federal penitentiary system. |
| downstream_use | Use one approved and filed plan as an administrative input in a downstream correctional-services LCA. Reconcile office and assessment resources already included in the study. |
| allowed_use | Reuse for comparable post-admission plan cases with a matching CSC role, governing edition, institutional setting, physical operating scope and evidenced first filed availability of the approved plan. |
| excluded_use | Facility-level detention modelling, recidivism, effectiveness, progress monitoring, healthcare, education or program activity intensity, and later judicial or release functions. |
| required_metadata | CSC scope, authority case edition and geography, deidentified output gate, evidence/role route coverage, resource acquisition, supplier stage and temporal allocation. |
| required_quality_disclosure | Material missing or unavailable events, true status of quantity and observed usage, uncertainty of all-user and lifecycle allocation, explicit treatment and record limits. |
| update_trigger | Changed statute, directives, administrative approval or filing practice, resource/service delivery system or newly verified physical quantities or methodology. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Frozen UNSD CPC 3.0 Explanatory Notes pp. 496–497, 91280 corrections public administration with 91270 and 91290 adjacent. |
| canada-ccra-section-15-1 | official_guidance | https://laws-lois.justice.gc.ca/eng/acts/C-44.6/section-15.1.html | Federal CCRA §15.1(1) and (2), institutional duty to prepare after reception with consultation and the distinct ongoing maintenance. Consolidated version, not assumed to govern all historical admissions. |
| csc-directive-705-6 | official_guidance | https://www.canada.ca/en/correctional-service/corporate/acts-regulations-policy/commissioners-directives/705-6.html | CSC CD 705-6, effective date specified as 15 April 2019 in reviewed copy. Responsibilities for initial preparation, consultation and quality control, paragraphs 7–8 on initial plan and later update. No security or personal case procedures adopted. |
| csc-directive-705-5 | official_guidance | https://www.canada.ca/en/correctional-service/corporate/acts-regulations-policy/commissioners-directives/705-5.html | CSC CD 705-5, effective 23 January 2017 in the reviewed copy, responsibilities paragraph 3. Evidence for authorized review and approval incorporating results of supplementary assessment when required, not for clinical unit use. |
| csc-case-management-evaluation | official_guidance | https://www.canada.ca/en/correctional-service/corporate/transparency/evaluation-reports/evaluation-offender-case-management.html | CSC Evaluation of Offender Case Management, Evaluation scope, Methodology and Development of Correctional Plan. Reports on-time completion of the initial Correctional Plan in 95% of reported cases. The evaluation gives separate results for supplementary assessments and describes the broader analysis cohort separately. Use case records for first-filing evidence and measured activity quantities. |
| csc-sustainable-development-report | official_guidance | https://www.canada.ca/en/correctional-service/corporate/transparency/reporting/sustainable-development-strategy/2024-2025.html | CSC 2024–25 departmental sustainable development report, Goals 12 and 13, actual institutional waste audit evidence and operational real-property resource reporting. Category corroboration only. |
| eu-pef-2021 | standard | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Corrected EU Recommendation 2021/2279 Annex I §§3.2.1, 4.4.4 and 4.5, applicable general service unit, capital and physical allocation method, with no reused quantities. |
| itu-l1410-2024 | standard | https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ITU-T L.1410 (11/2024), §§7.2.3.5 and 7.3.3.9, ICT goods and supplier service allocation, without specific CSC systems or unit assumptions. |
