---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-government-personnel
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# First activation of a Canadian federal surplus employee’s statutory priority registration

## 1. Scope and Applicability

This PCR covers the first approved activation of a Priority Information Management System (PIMS) registration administering the statutory surplus priority of one Canadian federal civilian employee on an indeterminate appointment who has been formally declared surplus. Start with the home organization’s casework on receipt of the formal surplus declaration for the specific entitlement. Include eligibility confirmation, the applicable manager attestation, voluntary consent, linked registration preparation, home-organization validation and any documented Public Service Commission (PSC) review needed before activation. End when the validated record is first evidenced as Active. In-scope evidence captures event status and timing without retaining personal case contents.

The statutory home-organization surplus route derives from section 40 of the Public Service Employment Act, with the distinct regulatory priority under section 5 of the Public Service Employment Regulations for other organizations as explained by the PSC. The qualifying entitlement arises independently of PIMS and is already in force at the qualifying activation, even if dates coincide. Consent authorizes registration processing and activation. It does not confer the legal entitlement. An official declaration, portal draft, completed submission or identification/notification about a vacancy is not the reference output. Do not count both types of priority arising from the same surplus case as two first activations.

The PSC’s public CFPPSC_PIMS01 CSV for fiscal 2023–24 reports 15 new entitlements and 9 appointments in the surplus employee category. The general PIMS technical notes define new registrations as counts of priority entitlements and distinguish them from counts of unique people. The carry-over note for the separate public-service total dataset, CFPPSC_PIMS02, records that some registrations received late in March were activated after the new fiscal year began. Use the CSV figures as evidence of reported registration and appointment activity. Count first activations for the narrower route under the 1 April 2025 Directive using verified case records. The PSC’s later annual report separates surplus persons reported after workforce adjustment from registration and appointment totals. Use case-edition activation evidence and activity measurements. Exclude military or RCMP priority routes, employment insurance, actual appointment, recruitment delivery, payroll and workforce reduction decisions.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-government-personnel |
| classification_refs | CPC 3.0 91191 Administrative services related to government personnel (narrower scope) |
| covered_products | First activated, consented and validated PIMS statutory surplus referral administration record of an eligible indeterminate federal civilian employee |
| excluded_products | Creation of surplus or collective workforce decisions, regulatory-only or other priority types as separate services, duplicate or renewed cases, public unemployment benefits, private recruitment, payroll, job matching, appointment and clearance after activation |
| representative_product | First active PIMS statutory surplus priority administration record |
| production_route | Formal surplus case intake, applicable manager attestation and consent, complete registration, home-organization validation and first PIMS activation |
| market_state | First available active administrative PIMS record |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Prepare and activate the first PIMS administration record of an eligible federal civilian employee's statutory surplus priority |
| How much | One verified first activation for a qualifying distinct statutory surplus entitlement record, not a headcount or appointment |
| How well | Confirm legal priority basis and original expiry state where applicable, formal surplus notice, home authority and original authorized attestation or documented authorized exception, consent and first active record evidence |
| How long or cycle | From home-organization commencement of the recorded formal surplus case through first actual activation of the verified registration in PIMS |
| reference_flow_link | `first_activated_surplus_priority_record` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First active PIMS statutory surplus priority administration record |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Canadian federal civilian indeterminate employment and original home authority; applicable legal entitlement basis and procedure edition; anonymous unique statutory surplus case; effective declaration and legal entitlement date; applicable manager attestation or authorized exception; recorded consent and actual registration route; home-organization validation and any actual PSC role; first active state and verifiable activation date; cohort and measured site and supplier stage coverage |

Declare all qualifiers in dataset metadata, process statements or reference-flow descriptions. Use deidentified or safely aggregated event evidence without publishing personal documentation.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| valid_first_activation | Eligibility, registration and activation milestones | Distinct eligible statutory surplus registration first activated | item | Count one qualifying version transitioning to Active for the first time with matched consent, attestation/authorized exception, active entitlement and verification. Match particular entitlement lineage, not user profile or calendar-year registration count. Do not count a replacement form, renewal, change of responsible manager or dominant status, repeat notice, identification for a vacancy or subsequent appointment. |
| measure_actual_casework | Eligibility and activation work, staff and support | Actual administrative tasks and physical quantities by stage | recorded source unit | Separate legal start, actual registration, verification and first activation. Retain actual stage handling for home organization, shared platform or PSC support and qualifying notices with observed work times and supplies. Do not equate statutory or procedural waiting days to observed activity or infer it from counts. |
| measure_physical_resources | Shared systems, facility operations, materials and asset workload | Matched direct physical quantity and common physical basis | row unit | Use observed task hour, occupied space-time, provider compute or storage use, metered use, actual carrier units and complete life quantities by stage. Link provider, activity/location and interval without copying personal evidence. A shared quarterly registration total is not a physical denominator. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | First home-organization intake of the documented formal surplus declaration for an eligible indeterminate civilian employee leading to the scoped statutory record. |
| starting_condition_role | Opening of distinct applicable casework. Only subsequent receipt, validation or traceable record administration is counted. Workforce planning and the prior decision establishing surplus and legal status are separately bounded. |
| product_classification_scope | CPC 3.0 91191 public personnel administration and implementation of civil service regulations. The scoped output is original statutory surplus administration in PIMS after a formal surplus declaration, distinct from public unemployment social security, regulation of external labour markets, employee compensation and personnel service supply. |
| recursive_input_rule | Carry the same masked entitlement and initial validation dossier forward once using observed work. Actual authority and instructed-service activities can be modeled with distinct stage-specific provider evidence or disjoint foreground exchanges. Do not include creating generic employment, salary or legal records; include directly handled in-boundary administrative use where evidenced. |
| upstream_dataset_requirement | Use compatible electricity, premises, ICT platform usage and support, document carriers, equipment and real treatment datasets from observed providers and actual source geography. Distinguish role-specific home-organization and PSC responsibilities and quantified disjoint support. |
| disclosure | Provide only safely aggregated counts or deidentified event identifiers, case stage and physical data fit for environmental accounting. Report applicability of each source edition and case route, and distinguish pre-activation documentation from subsequent mandated forwarding. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| formal_surplus_intake | Legal status and commencement of case administration | Include documented receipt of the existing formal declaration, review of qualifying indeterminate civilian employment and home-organization statutory entitlement, and specific written notice about that entitlement where issued in the service. Exclude declaring a position surplus, labour reduction, grievance and regulation of non-government employment. Do not import military, RCMP or other priority categories where concurrent. | unsd-cpc3-2025, canada-psea-section-40, canada-pser-section-5, psc-priority-administration-2025, psc-surplus-priority-guide |
| consented_registration | Responsible manager and eligible registration route | Include the applicable pre-registration manager’s attestation or actual documented authorized exception, case consent handling, support where the authority completes the full record, or associated portal submission when the person completes part. Verify consent before activation and the authorized handling facts using status evidence only. No-consent self-referral remains outside PIMS; directly attributable administrative work of an abandoned or cancelled initial registration must still be reconciled with the service family. | psc-priority-administration-2025, psc-surplus-priority-guide, psc-priority-portal-manual, psc-general-priority-guide, psc-priority-program-changes-2018 |
| validation_and_gate | Home-organization and any documented PSC pre-activation role | Include actual verification, correction and approval by the home organization to first Active status, plus separately recorded PSC consultation or pre-activation exception work if it directly serves that output. The PSC’s proof-of-entitlement requirement for later appointment clearance is outside the activation outcome. The Directive measures its supporting-document transmission deadline from registration and the surplus guide from activation. Keep these source wordings distinct, use the applicable authoritative edition and actual timestamps, and do not treat a deadline or transmission as an output. Include only pre-gate preparation or transmission that actually occurs, retaining any after-gate transfer separately outside this boundary. | psc-priority-administration-2025, psc-surplus-priority-guide, psc-priority-portal-manual, psc-general-priority-guide |
| support_division | Observed platform, physical and other shared support | Include actual case and portal processing and attributable administrative support by the home organization and PSC only through first activation. Separate actual first-state confirmation from formal matching, notifications of opportunities, later renewals and appointments. Do not combine shared data centre, office facilities, documentation delivery and original equipment stages when provider coverage overlaps. Keep independent downstream staffing work, legal status and salary/placement outcomes outside. | psc-priority-administration-2025, psc-surplus-priority-guide, psc-priority-portal-manual, psc-sustainability-2024-25, eu-pef-2021, itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| qualify_surplus | Formal surplus case intake and eligibility confirmation | required | Eligible existing declaration with a marked statutory surplus case | Link legal effective status and eligible employment to a distinct home-organization record | One verified statutory surplus case intake dossier |
| prepare_registration | Attestation, consent and preparation of the PIMS registration | required | Actual home organization or linked partial portal registration route | Obtain applicable attestation and appropriate linked consent evidence, reconcile submitted version | One case-linked consented statutory surplus registration package |
| validate_activation | Validation, approval and first confirmed activation | required | Actual first active state recorded for the validated and consented eligible record | Verify linked record and actual approval; account for any traceable PSC pre-activation work | One first activated statutory surplus priority administration record |
| case_support | Home-organization and PSC operational and provider support | required | Observed support attributable to this first activation gate | Reconcile physical facilities and digital, materials, asset and transport stages across roles | One set of measured exchanges per first activated record |

Match the two internal dossier pairs to the same qualifying initial registration. Use physical rows only when actual occurrences and material activities are evidenced. Additional material observed products, energy, equipment, services or treatment require separate atomic exchanges, measurements and disjoint provider stages.

### Process: Formal surplus case intake and eligibility confirmation (`qualify_surplus`)

#### Outputs

##### Product flows

###### Verified statutory surplus case intake dossier (`formal_surplus_intake`)

Transfer a masked case linked to the existing formal declaration, applicable entitlement and home-organization verification. Earlier workforce consideration is an upstream fact, not a service output.

- Selected flow: Verified statutory surplus case intake dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_eligibility` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_eligibility`
- Sources: `canada-psea-section-40`, `psc-priority-administration-2025`, `psc-surplus-priority-guide`

### Process: Attestation, consent and preparation of the PIMS registration (`prepare_registration`)

#### Inputs

##### Product flows

###### Verified statutory surplus case intake dossier (`received_surplus_intake`)

Receive the same coded declaration and eligible record in the registration route. Link cases that require correction or have no consent without increasing intake outputs.

- Selected flow: Verified statutory surplus case intake dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_eligibility` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_eligibility`
- Sources: `canada-psea-section-40`, `psc-priority-administration-2025`, `psc-surplus-priority-guide`

#### Outputs

##### Product flows

###### Consented initial statutory surplus PIMS registration dossier (`prepared_surplus_registration`)

Issue the case-linked registration for validation after observed consent and preceding applicable manager attestation or documented permitted handling. Treat actual revisions as one version family.

- Selected flow: Consented initial statutory surplus PIMS registration dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_register` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_register`
- Sources: `psc-priority-administration-2025`, `psc-general-priority-guide`, `psc-priority-portal-manual`

### Process: Validation, approval and first confirmed activation (`validate_activation`)

#### Inputs

##### Product flows

###### Consented initial statutory surplus PIMS registration dossier (`received_surplus_registration`)

Accept the same consented case package with recorded proposed first effective state and validation evidence path. Receipt does not imply active status.

- Selected flow: Consented initial statutory surplus PIMS registration dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_register` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_register`
- Sources: `psc-priority-administration-2025`, `psc-surplus-priority-guide`, `psc-priority-portal-manual`
- Range: Final dossier handoff completeness
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: item/case
  - Basis: One consented dossier per matched final handoff to activation validation. Revisions and repeated contacts are case work, with no additional final transfer. Test per candidate case lineage at the handoff cutoff. Count zero only where the ledger confirms no completed final handoff by that cutoff. The range applies to the linked case state before normalization.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `psc-surplus-priority-guide`

#### Outputs

##### Product flows

###### First active PIMS statutory surplus priority administration record (`first_activated_surplus_priority_record`)

Deliver the verified first active record for a distinct eligible statutory surplus entitlement registration. Reference quantity depends on actual first active status, not entitlement or submission date.

- Selected flow: First active PIMS statutory surplus priority administration record
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_activate`
- Sources: `canada-psea-section-40`, `psc-priority-administration-2025`, `psc-surplus-priority-guide`, `psc-priority-portal-manual`

### Process: Home-organization and PSC operational and provider support (`case_support`)

#### Inputs

##### Product flows

###### Authority-commissioned written translation for surplus registration support (`surplus_priority_written_translation`)

Use only accepted work on case-specific early documents or explanations within the service, with delivered words and route recorded. Keep confidential document text out.

- Selected flow: Authority-commissioned written translation for surplus registration support
- Flow property / unit: Number of words / word
- Amount rule: Attributable quantity from `cp_contact` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_contact`
- Sources: `psc-priority-administration-2025`, `eu-pef-2021`

###### Authority-commissioned interpretation for required registration consultation (`surplus_priority_interpretation`)

When used, record observed or supplied minutes for direct registration or confirmation support, not placement or later human-resource support.

- Selected flow: Authority-commissioned interpretation for required registration consultation
- Flow property / unit: Duration / min
- Amount rule: Attributable quantity from `cp_contact` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_contact`
- Sources: `psc-priority-administration-2025`, `eu-pef-2021`

###### Externally supplied room service for actual priority entitlement casework (`priority_admin_meeting_room`)

For an actually procured consultation venue use observed area and time spent by the service. Keep venue-included utilities and equipment separate from offices and providers' online services.

- Selected flow: Externally supplied room service for actual priority entitlement casework
- Flow property / unit: Area-time / m²·h
- Amount rule: Attributable quantity from `cp_contact` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_contact`
- Sources: `psc-priority-administration-2025`, `psc-sustainability-2024-25`, `eu-pef-2021`

###### Uncoated A4 office paper for actual surplus registration paperwork (`priority_admin_a4_paper`)

Use issued/returned sheets or measured mass for actual letters, consent, attestation or authorized working records before activation. Digital-only routes need no assumed sheets.

- Selected flow: Uncoated A4 office paper for actual surplus registration paperwork
- Flow property / unit: Number of items / sheet
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `psc-surplus-priority-guide`, `psc-priority-administration-2025`, `psc-sustainability-2024-25`, `eu-pef-2021`

###### Black dry toner consumed in priority registration office printing (`priority_admin_black_toner`)

When printing is confirmed, measure toner consumed within the scoped workflow. Reconcile stock and exclude unused mass and cartridge casing from toner quantity.

- Selected flow: Black dry toner consumed in priority registration office printing
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `psc-sustainability-2024-25`, `eu-pef-2021`

###### Uncoated paper envelope used for evidenced pre-activation document dispatch (`priority_admin_document_envelope`)

Count only actual packaging used in a required authority dispatch before the activation gate. Distinguish the evidence preparation and physical carrier from letter printing and transport.

- Selected flow: Uncoated paper envelope used for evidenced pre-activation document dispatch
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `psc-surplus-priority-guide`, `psc-priority-administration-2025`, `eu-pef-2021`

###### Purchased road courier transport for verified pre-activation evidence transfer (`priority_admin_pregate_road_courier`)

Record actual home-organization or PSC directed paper carrier delivery only if before the activation gate. Use measured route distance and carried mass by shared leg or an equivalent documented delivery workload. Later supporting documents must be kept separate.

- Selected flow: Purchased road courier transport for verified pre-activation evidence transfer
- Flow property / unit: Transport work / tonne-km
- Amount rule: Attributable quantity from `cp_dispatch` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_dispatch`
- Sources: `psc-priority-administration-2025`, `psc-surplus-priority-guide`, `eu-pef-2021`

###### Grid electricity delivered to an in-scope priority casework office (`priority_admin_grid_electricity`)

Measure actual site energy and attribute the observed share for priority registration work. Keep local sites and externally supplied facilities or ICT distinct.

- Selected flow: Grid electricity delivered to an in-scope priority casework office
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity from `cp_site` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `psc-sustainability-2024-25`, `eu-pef-2021`
- Range: Reconciled residual-pool share
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Divide the allocated shared priority-case office grid kWh before PIMS activation by the independently recorded matching residual total after subtracting directly assigned uses from quantity and driver. Require a positive balance, compatible site/provider, period, stage and unit, and reconcile noncase and unassigned use. Add disjoint direct use separately. Zero means a documented zero share.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `psc-sustainability-2024-25`, `eu-pef-2021`

###### Metered municipal drinking water supplied to the priority administration office (`priority_admin_tap_water`)

Use observed attributable volume if PIMS serving staff occupy shared office space and actual water service is material. Describe real location and supplying region, without doubling outside venue service.

- Selected flow: Metered municipal drinking water supplied to the priority administration office
- Flow property / unit: Volume / m³
- Amount rule: Attributable quantity from `cp_site` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `psc-sustainability-2024-25`, `eu-pef-2021`
- Range: Reconciled residual-pool share
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m³/m³
  - Basis: Divide the allocated shared potable water volume for priority office activity before first activation by the independently recorded matching residual total after subtracting directly assigned uses from quantity and driver. Require a positive balance, compatible site/provider, period, stage and unit, and reconcile noncase and unassigned use. Add disjoint direct use separately. Zero means a documented zero share.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Hosted virtual compute for pre-activation PIMS and portal case processing (`pims_case_compute`)

Use provider telemetry for scoped active and shared case work only if actually hosted, and state real coverage of energy and capital stages. Other platform phases are separate.

- Selected flow: Hosted virtual compute for pre-activation PIMS and portal case processing
- Flow property / unit: Compute time / vCPU·h
- Amount rule: Attributable quantity from `cp_platform` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_platform`
- Sources: `psc-priority-portal-manual`, `itu-l1410-2024`
- Range: Reconciled residual-pool share
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: vCPU·h/vCPU·h
  - Basis: Divide the allocated shared pre-activation compute on the same verified virtual instance class and billing interval, excluding direct jobs and reconciling idle and unassigned usage by the independently recorded matching residual total after subtracting directly assigned uses from quantity and driver. Require a positive balance, compatible site/provider, period, stage and unit, and reconcile noncase and unassigned use. Add disjoint direct use separately. Zero means a documented zero share.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `itu-l1410-2024`

###### Hosted record storage for pre-activation PIMS case materials (`pims_case_record_storage`)

Attribute actual data-volume by residence time through first activation. Billing period alone or file count does not provide physical usage. Exclude active lifecycle maintenance and vacancy matching storage.

- Selected flow: Hosted record storage for pre-activation PIMS case materials
- Flow property / unit: Storage-time / GB·h
- Amount rule: Attributable quantity from `cp_platform` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_platform`
- Sources: `psc-priority-portal-manual`, `itu-l1410-2024`

###### Fixed-network voice service during priority registration administration (`priority_case_fixed_voice`)

For documented contact concerning employer attestation, consent or record validation collect actual provider minutes in the scoped period. Do not store phone numbers or dialogue.

- Selected flow: Fixed-network voice service during priority registration administration
- Flow property / unit: Duration / min
- Amount rule: Attributable quantity from `cp_platform` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_platform`
- Sources: `psc-priority-administration-2025`, `itu-l1410-2024`

###### Office laptop computer used for priority casework (`priority_case_laptop`)

Allocate the asset manufacturing burden and separately evidenced full-life stages from observed utilization and all-user life workload. Do not include a laptop in a service that already includes the same stage.

- Selected flow: Office laptop computer used for priority casework
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `psc-sustainability-2024-25`, `eu-pef-2021`, `itu-l1410-2024`

###### Office laser printer used for in-scope priority records (`priority_case_office_printer`)

Use actual print impressions or physical duty time and full life for production/maintenance share. Split consumed power and ink stage scope.

- Selected flow: Office laser printer used for in-scope priority records
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `psc-sustainability-2024-25`, `eu-pef-2021`, `itu-l1410-2024`
- Range: Single asset-stage allocation limit
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: item/item
  - Basis: Attributed items per verified priority case printer for this separate stage. Use actual cohort printer impressions or compatible operating hours divided by positive, compatible full-life all-user printer impressions or compatible operating hours. Reconcile the total of all users each time an asset or stage is split. Multiply by each asset separately before adding case quantities.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`, `itu-l1410-2024`

###### Administrative office fit-out used by priority file staff (`priority_admin_fitout`)

If separately material and evidenced, allocate share of actual fit-out over full life area-time use. Exclude duplication with leased offices or procured venue service.

- Selected flow: Administrative office fit-out used by priority file staff
- Flow property / unit: Area / m²
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `psc-sustainability-2024-25`, `eu-pef-2021`

#### Outputs

##### Waste flows

###### Office paper waste from priority registration sent to evidenced recycling (`priority_admin_waste_paper`)

Distinguish retained evidence and discarded paper, include only confirmed recycling in this row and record other or unknown waste routes separately.

- Selected flow: Office paper waste from priority registration sent to evidenced recycling
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `psc-sustainability-2024-25`, `eu-pef-2021`
- Range: Documented paper discard balance
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: Divide the measured mass in kg of priority registration working paper discarded through this exchange’s documented treatment route by the independently reconciled positive mass in kg of matching paper issued to the same work. Use dry paper substrate mass for both quantities and match the lot and period. Include opening stock actually used, exclude returns, and reconcile retained records, dispatched records and other treatments separately. Remove or correct for toner, moisture, bindings and contaminants. Enter zero only when the disposition ledger confirms zero discarded mass for this exchange’s route. Paper sent to another documented route is recorded there.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `psc-sustainability-2024-25`, `eu-pef-2021`

###### Waste office laptop sent to documented electronics treatment (`priority_case_laptop_waste`)

Assign measured asset treatment or a traceable relevant life-end scenario when this phase is not covered in the owner/proprietor or device dataset.

- Selected flow: Waste office laptop sent to documented electronics treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `psc-sustainability-2024-25`, `eu-pef-2021`, `itu-l1410-2024`
- Range: Provisional bare office laptop mass screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 1
  - Upper: 3.5
  - Unit: kg/item
  - Basis: Per complete priority casework office laptop with its integral battery and no accessories, shipment packaging or other electronics. Screening assumes a 0.2–0.6 kg battery plus 0.8–2.9 kg of display, enclosure, boards and other internals for ordinary office portables. Replace with the exact model or receiving weight. Use actual records for other device classes and separately removed batteries.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| alloc_role_boundaries | Direct administrative activities and mixed support | Assign measured home-organization staff and documented PSC tasks by actual actor, case stage, purpose and resources. Attribute only linked portal participation and commissioned support for the authority service. Exclude independent beneficiary work, ordinary HR staffing and post-activation activities and matching. For supplied services either use a scoped provider inventory or distinguish underlying direct exchanges and assets by stage. Avoid duplicating the same verification, transport or host operation reported by two organizations. | psc-priority-administration-2025, psc-surplus-priority-guide, psc-priority-portal-manual, eu-pef-2021, itu-l1410-2024 |
| alloc_shared_pools | Common authority, platform and site resource pools | Subdivide observed direct tasks first. In every shared remainder use demonstrable physical staff-task time, comparable case activity, meter loads or occupied space-time, separate compute workload and storage time by actual process. Include other teams, other entitlement routes, open and cancelled cases, noncase uses and standby or idle shares when applicable. Allocate common physical loads over the whole compatible population; quantify and disclose material residuals instead of assuming zero, a fixed case count ratio or use of fees. | psc-priority-administration-2025, psc-priority-portal-manual, psc-sustainability-2024-25, eu-pef-2021, itu-l1410-2024 |
| alloc_closed_outcomes | No-consent and inactive work; completion cohort across years | For the chosen complete first-activation cohort trace earlier qualifying case and shared work and reconcile previously consumed resources of closed nonoutput work from abandoned, nonconsenting or invalid cases in the same service family. For an observation period instead bridge verified carry-in and carry-out eligible work, including pending corrections and still-inactive files. Do not count an inactive file or a reactivation as an original output, drop its measured work, or charge open-case resources to two periods or another completed file. Report time compatibility and keep materially unresolved quantity or denominator open. | psc-pims-data-methodology, psc-pims-2023-24, psc-priority-administration-2025, eu-pef-2021 |
| alloc_lifetime_stages | Disjoint lifecycle stages of assets and suppliers | For each actual device, fit-out or provider infrastructure use the case's relevant workload share over all user activity throughout the complete useful life with the same physical unit. Document evidence and nonoverlap for manufacture, replacement/upkeep and end-of-life. Reflect other units, corporate functions, parallel workloads and operational reserve. An annual aggregate or equipment contract expenditure does not supply full-life denominator data. | psc-sustainability-2024-25, eu-pef-2021, itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_eligibility | qualify_surplus | Formal surplus and statutory case eligibility | Masked case opening and eligibility event ledger | Anonymous case key; authority and region; applicable rule and edition; legal start and formal declaration reception; indeterminate employment confirmed; case receipt and source record status; staff handling time | Verify declared surplus and case eligibility from dated status summaries, then link the applicable legal scope and masked case lineage. Track withdrawn, nonconsenting, ineligible or pending branches for measured resource completeness. Do not retain declaration text, employee identity or individual dates in the public inventory. | item; task-hour | Each observed event or reconciled interval | First home-authority intake through documented eligibility handoff | Actual home-organization HR or responsible authority and area | per reference flow | Linked declaration confirmation, authority basis and verified anonymized intake data |
| cp_register | prepare_registration | Consented completed first PIMS registration dossier | Recorded consent, manager attestation and submission statuses | Anonymous status key, prior attestation or documented permitted PSC handling, authority and legal type, evidence of informed consent, actual paper/electronic route, registration status and correction events, observed use and work time | Link the actual full home-organization or partial portal route and version. Verify actual attestation/permission and consent timing without retaining personal documents. Record no-consent and cancelled work or rework on the same version lineage. Count participation only within this commissioned public administrative activity and distinguish material supplied by the authority, PSC or support supplier. | item; task-hour | Each observed event or reconciled interval | Intake dossier verified through actual submitted case version | Actual home-organization or designated portal and any instructed provider | per reference flow | Linked declared applicable route, deidentified consent and validated submissions |
| cp_activate | validate_activation | Documented first active record and case validation | PIMS authorization and status event record with masked references | Masked original statutory case key, eligibility and consent states, submitted and final version, source reference, linked approval and PSC pre-activation event if used, actual Active timestamp and status, other changes and physical activity timing | Use the actual approved first state transition to Active. Role, approval and data scope are verified from institutional summaries and log linkage. Evidence may be a deidentified state record or correlated initial activation confirmation. Later copy/transmission, job opportunity notifications, dominant-entitlement changes or appointments are not counted. Keep separate post-activation confirmation activities where observed. | item; task-hour | Each observed event or reconciled interval | Validation through actual first active state | Actual home authority, attributable PSC function or portal operators | per reference flow | Timestamped eligible active event and case-role status match |
| cp_contact | case_support | Actual administrative language support and meeting resources | Task and attendance log, supplier delivery and occupancy records | Activity ID and stage, participants as roles only, language service mode and delivered words/minutes, actual room area/time and supplier stage scope | Confirm approval and receipt of a distinct administrative translation or interpretation, count physical service workload and actual space by purpose. A provider's facility/service burden where included already is not counted again with office site stages. Do not record correspondence text or individual attributes. | word; min; m²·h | Each observed event or reconciled interval | Actual cases through first activation | Home or PSC site and commercial public-contract support if applicable | per reference flow | Commission acceptance and observed service and room usage |
| cp_media | case_support | Initial paperwork, consumables and disposition | Media stock and actual print or packing records, discard and receiving logs | Type, actual chronology, stock issue/return and net sheets/envelopes, carrier dimension and grammage, consumed toner mass, retained waste split and actual receiving/treatment route | Reconcile material issue, consumption, retained records, returned stock and discard. Quantify packaging independently of freight. Link pro rata observed in-scope work where shared issuance happens. Distinguish recycling with documents, other treatment and unresolved destinations. A digital record does not inherently consume paper. | sheet; item; kg | Each observed event or reconciled interval | Actual media work through first activation and verified dispositions | Authority office, supported provider and waste recipient | per reference flow | Stock/issue evidence and distinct return/retention/waste destination logs |
| cp_dispatch | case_support | Documented pre-gate delivery of authority evidence or notices | Shipping and actual receipt records indicating causal role | Case token, event and stage, shipment actual date and first activation date, physical item mass/count, actual mode and distance or provider workload, other shipments and direction scope | Verify that mailing or courier service was actually performed as qualified pre-activation work. Allocate physical shipment fractions in real provider scope. Separate preparations, scanned transmissions and actual courier carriage. Compare proof transmission time to activation and separately record later action outside the gate. If a shipment crosses activation, use only independently supported pre-gate physical stages and keep the rest outside. | kg; tonne-km | Each observed event or reconciled interval | Observed delivery work before actual first activation and disjoint later stages | Actual authority sending office and courier service region | per reference flow | Date and actual carrier route evidence reconciled to consumed goods and case gate |
| cp_site | case_support | Administrative office occupancy and metered local resources | Workplace meters and physical users' activity/occupancy | Facility role and locality; meter basis, business electricity and water; actual occupancy/working time; complete onsite and noncase activity; idle/base and external room overlap | Use actual observed case activities to split office metered and shared services within comparable period and site. Capture all occupants and uses, direct measurements and allocated common/background portions. Document any material load not allocable. Keep landlord or external supplier coverage and facility-specific energy markets separate. | kWh; m³; m²·h | Each observed event or reconciled interval | Meter interval aligned with observed case stages | Identified home-organization and PSC office or other instructed provider | per reference flow | Site meter records, actual case use and physical full-user denominator |
| cp_platform | case_support | Case administration ICT work and communication | Masked platform or telecom telemetry and supplier stage declaration | Stage and anonymous workflow token, role, route, regional energy/provider, observed compute, storage size and residence, calling service minutes and all active/idle workloads, complete systems/provider handoff scope | Use observed work in the home-organization and permitted PSC phases, including matched portal actions supported by logs. Split actual platform, data storage and communication resource share by physical workload and reconcile with all users and covered time, excluding post-gate job matching and staff outcomes. Avoid app configuration and actual user accounts in environmental records. | vCPU·h; GB·h; min | Each observed event or reconciled interval | Observed case workload through verified first activation | Actual internal digital service or instructed supplier, by actual region | per reference flow | Anonymous matched functional telemetry and reconciled resource stage/provider scopes |
| cp_assets | case_support | Authority and provider asset-use and treatment shares | Whole-life asset and utilization records and e-waste receipts | Verified asset type, operation, lot or job duty, useful life, observed case workload, complete workloads and inactive/reserve time, maintenance/replacement, actual disposal amount and destination | Use the asset's complete actual or documented expected physical-use basis across all users and stages. Share separately for applicable manufacture, installed fit-out, operation, maintenance and retirement. Verify lessor, room and hosting stage coverage to prevent overlap. | item; m²; use-hour; kg | Each observed event or reconciled interval | Full useful life for denominators; actual in-gate use for numerators | Verified asset owner, technology/location and disposal provider | per reference flow | Asset life and with-coverage use ledger, independent verified treatment if included |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| first_activation_count | Unique qualifying first events | N = count of distinct scoped statutory surplus case keys with actual first consented, home-validated activation within the declared cohort. Deduplicate routes for the same entitlement, updates, changes of responsible manager and reactivation. A new entitlement in a separate genuine statutory case qualifies only if independently evidenced. | Masked declaration, route and consent, attestation, linked verified activation date and status | Eligible first active registrations, item | canada-psea-section-40, psc-priority-administration-2025, psc-surplus-priority-guide, psc-priority-portal-manual |
| reconcile_work_period | Unit-specific open/closed-case bridge | Closed eligible service-family quantity = matched opening work in progress + observed newly measured quantity − matched closing pending work, with any excluded or shifted work documented separately. Under a completion cohort move actual earlier phase work to the same verified activation once. Reconcile nonconsenting closed work as a nonoutput part of the same physical pool. | Matched case registry and period data by physical exchange, pending and closed statuses | Reconciled cohort quantity of each resource type | psc-pims-data-methodology, psc-priority-administration-2025, eu-pef-2021 |
| share_physical_pool | Shared building and technology workloads | Allocated case quantity = disjoint pool quantity × matched case physical workload / all comparable physical activity using the pool. Use the same workload unit and compatible interval. Record actual noncase and each in-scope share with facility reserve or idle states and reconcile to meter or provider totals. | Observed physical workload, full actor/site pool, mode and compatible actual units | An attributable measured and reconciled quantity | psc-sustainability-2024-25, eu-pef-2021, itu-l1410-2024 |
| convert_route_and_materials | Observed route, digital and media units | When needed, sheet mass kg = sheet count × observed sheet area m² × grammage in g/m² / 1000. Reconcile retained records, returned stock and actual discard separately. Tonne-km = attributable transported mass in tonnes × actual supported in-boundary distance on each leg. Storage GB·h = sum of observed extents in GB × duration in hours over the actual scope. Do not count both provider delivered service and related raw conversions if the same stage is already included. | Actual sheets and specifications, cargo and route evidence, distinct time/amount telemetry | Observed count, kg, tonne-km or GB·h independently by flow | psc-surplus-priority-guide, eu-pef-2021, itu-l1410-2024 |
| allocate_life_stage | Whole useful life stage quantity | Assigned stage quantity = exact disjoint asset stage gross quantity × observed attributable in-gate use / complete physical lifetime use for all linked users. Use actual or justified expected lifecycle activity with maintenance, replacement and final treatment scope. Do not replace a total useful life pool with an annual count. | Confirmed asset stage and actual work; recorded or warranted lifetime observations | One attributable physical exchange quantity from a specific stage | psc-sustainability-2024-25, eu-pef-2021, itu-l1410-2024 |
| per_verified_activation | Every variable row amount | Quantity per first activation = (reconciled direct service-family resources + nonoverlapping allocated resources) / N. Require positive N, explicit closed/open-work treatment and materially adequate physical evidence. Reference output is fixed at one item. | Reconciled physical quantities, matched role boundaries and verified first-activation count | Compatible physical quantity per activated registration | psc-pims-data-methodology, psc-priority-administration-2025, eu-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_statutory_status | Legal start, declaration and completed PIMS status | Match the specific legal basis, role and editions, documents without contents, registration and first actual activation, with unequivocal distinction from the reporting dates and public data counts. | Linked masked event or status evidence for an eligible original civilian case |
| quality_disjoint_activity | Case workload, active period and case/physical status | Document fully attributable actual supply, usage and stage scope. Mark observed zero, estimated, gap or inapplicable separately. Use the mandatory supporting-document submission as a separate recorded operation whose actual time may fall outside the represented activation boundary. | Original record or regional unit evidence, provider statements, chronology linking event to activity without personal content |
| quality_inclusive_pools | All uses, full service life and incomplete/boundary outcomes | Check completeness by matched time, location, shared use and program roles. End of life and maintenance must match disjoint scopes. Reject stand-in numerical defaults from historic registrations, appointment counts or departmental green statistics. | Disjoint supplier and physical reconciliation, case chronology and lifecycle denominator evidence |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_original_active | Statutory priority administration output | Verify formal surplus status, applicable attestation or authorized exception, consent and submission for the same statutory entitlement. Use the PSC portal manual’s Active Status definition and a timestamped PIMS state record or matched initial activation confirmation to verify that home-organization approval moved the registration to Active for the first time. Reject a pending submission, update to an already active record, later reactivation or appointment as a first activation. | unsd-cpc3-2025, canada-psea-section-40, psc-priority-administration-2025, psc-surplus-priority-guide, psc-priority-portal-manual |
| validate_provider_and_case | Domestic actors, shared records and service phases | Verify the two matched internal dossiers and one documented first activation. Subdivide joint home-organization, PSC and external service activities and keep employer actions after activation and other statutes' benefits outside. Confirm official case regime and indicate unresolved case milestones without personal records. | canada-psea-section-40, canada-pser-section-5, psc-priority-administration-2025, psc-surplus-priority-guide, psc-general-priority-guide |
| validate_balance_and_gaps | Measured carriers and asset/host scope | Check physical material and timing records, all-user and cross-period pool reconciliation, independent provider scopes and lifecycle allocations. Distinguish retained paper, actual waste and confirmed separate treatment. A missing material flow identity or typical quantity is a candidate gap, not evidence of a default. | psc-sustainability-2024-25, eu-pef-2021, itu-l1410-2024 |
| validate_stats_and_privacy | Cohorts, reported volumes and evidence limits | Verify that observed first activations are linked by protected, non-identifying event keys or safely aggregated evidence. Show pending and closed non-output activity and prevent duplicate resource attribution. Use the FY 2023–24 CFPPSC_PIMS01 surplus employee rows for programme context only: CSV line 52 reports 9 appointments and line 53 reports 15 new entitlements. The first-activation denominator requires verified events. Exclude personal case details from the published inventory. | psc-pims-data-methodology, psc-pims-2023-24, psc-annual-report-2025-26, psc-priority-administration-2025, eu-pef-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use the per-activation inventory as one public administration input in a broader life-cycle study, or compare matched Canadian federal statutory surplus priority cohorts with equivalent procedure, geography and provider boundaries. |
| allowed_use | Compare equivalent original statutory priority administrative activation outputs with matched timing and provider boundaries. |
| excluded_use | Measure statutory rights, total surplus headcount, job filling, payroll or employment insurance intensity, system matching or general data availability. |
| required_metadata | Home authority, applicable legal and procedural instruments, anonymized records and gates, actual role and route, geographic and supplier coverage, complete denominator and lifetime scope. |
| required_quality_disclosure | Observed reference events and timing, starts and updates, material gaps, supplier nonoverlap and open/closed allocation, and physical resource quantity status. |
| update_trigger | Changes to authority-specific priority regime, official activation evidence, observed route technology/service provider or applicable verified resource data. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Frozen CPC 3.0 Explanatory Notes, PDF p. 494, 91191 public personnel administration and civil service regulatory implementation. |
| canada-psea-section-40 | official_guidance | https://laws-lois.justice.gc.ca/eng/acts/P-33.01/section-40.html | Public Service Employment Act, section 40, statutory priority in the original deputy head's jurisdiction subject to the applicable circumstances and qualifications. |
| canada-pser-section-5 | official_guidance | https://laws-lois.justice.gc.ca/eng/regulations/SOR-2005-334/section-5.html | Public Service Employment Regulations, section 5, regulatory surplus priority and its statutory-period distinction from PIMS activation. Consult the case-date edition. |
| psc-priority-administration-2025 | official_guidance | https://www.canada.ca/en/public-service-commission/services/information-priority-administration/priority-administration-directive.html | PSC Priority Administration Directive effective 1 April 2025, §8.2.1 and supporting notes, home-organization attestation, consent, activation and later PSC support/evidence. |
| psc-surplus-priority-guide | official_guidance | https://www.canada.ca/en/public-service-commission/services/information-priority-administration/public-service-commission-guide-priority-administration/public-service-commission-guide-priority-administration-part-chapter-2-surplus-employees.html | PSC Priority Administration Guide Part II, chapter 2, §§2.2–2.3 and 2.9, home statutory scope vs regulatory priority elsewhere, activation and anticipated supporting-document submission. |
| psc-general-priority-guide | official_guidance | https://www.canada.ca/en/public-service-commission/services/information-priority-administration/public-service-commission-guide-priority-administration/public-service-commission-guide-priority-administration-part-general-information-applicable-priority-entitlement-types.html | PSC Priority Administration Guide Part I, §§1.4.1–1.4.2, consent, attestation and documented PSC discussion/impact decision when needed before registration and activation. |
| psc-priority-program-changes-2018 | official_guidance | https://www.canada.ca/en/public-service-commission/corporate/about-us/letters-heads-human-resources/priority-entitlements-program-changes.html | PSC historical notice on the 15 February 2018 program changes. Shows surplus-specific attestation and updated privacy consent independently of the 2025 edition. Historical applicability still requires a case-era record. |
| psc-priority-portal-manual | official_guidance | https://www.canada.ca/en/public-service-commission/services/information-priority-administration/priority-portal/priority-portal-user-manual/priority-portal-user-manual-priority-persons.html | PSC Priority Portal User Manual, registration scenarios and Draft, Pending Approval and Active statuses, initial submission and actual activation distinction. No platform configuration studied. |
| psc-pims-data-methodology | official_guidance | https://www.canada.ca/content/dam/psc-cfp/documents/data-donnees/ar-ra/2016/pims-sgip/pims-sgip-documentation-eng.pdf | PSC PIMS dataset technical documentation pp. 1–2. Page 1 defines the general new-registration count as priority entitlements and identifies CFPPSC_PIMS01 as the new-entitlements and appointments series. Page 2 records cross-fiscal-year activation in the CFPPSC_PIMS02 carry-over note. |
| psc-pims-2023-24 | official_guidance | https://open.canada.ca/data/dataset/83dcf122-d050-4def-8456-d23b718c6b22/resource/91947b62-867e-43b6-9bdd-a10d3b375b8d/download/medically-released-and-surplus-employees-2023-2024.csv | Original PSC CFPPSC_PIMS01 CSV lines 52–53 for FY 2023–24, surplus employees category. The two rows report 9 appointments and 15 new entitlements respectively. |
| psc-annual-report-2025-26 | official_guidance | https://www.canada.ca/en/public-service-commission/services/publications/annual-reports/annual-report-2025-2026.html | PSC FY2025–26 annual report, Persons with a priority entitlement. Workforce-adjustment surplus persons, new priority registrations and appointments are different published metrics. |
| psc-sustainability-2024-25 | official_guidance | https://www.canada.ca/en/public-service-commission/services/publications/2024-2025-departmental-sustainable-development-strategy-report.html | PSC 2024–25 department sustainability reporting, Goal 12, monitored shared device fleet and energy-efficient device replacement. Organizational figures do not establish site or individual case data. |
| eu-pef-2021 | standard | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Corrected EU Recommendation 2021/2279 Annex I §§3.2.1, 4.4.3–4.4.4 and 4.5, reference units, physical transport/capital and shared activity methods; no numeric assumptions adopted. |
| itu-l1410-2024 | standard | https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ITU-T L.1410 (11/2024) §§7.2.3.5 and 7.3.3.9 matching ICT device and provider phases and allocation; no particular system technology or amount. |
