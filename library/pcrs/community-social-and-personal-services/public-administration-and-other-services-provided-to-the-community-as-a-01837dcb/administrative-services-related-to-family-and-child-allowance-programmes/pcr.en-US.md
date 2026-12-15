---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-family-and-child-allowance-programmes
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# CRA administration of a first Canada Child Benefit payment

## 1. Scope and Applicability

This PCR covers the Canada Revenue Agency (CRA) administration of the first actually issued Canada Child Benefit (CCB) payment for one newly approved family entitlement case in Canada. The covered product falls within CPC 3.0 subclass 91340. The Canada Child Benefit transfer value and what the family subsequently does with the payment are outside the inventory.

The 2021 Office of the Auditor General report documents actual CCB payments, identifies first payments and records some later risk-based eligibility validations. It describes automated partner applications transmitted using data from birth registration, online My Account applications and mailed applications. It also records CRA preparation and transmission of payment data to Public Services and Procurement Canada (PSPC), cheque printing and mailing preparation, and manual issue in some circumstances. A study must establish which of these operations actually served its case and whether another verified route applied.

CRA reported 85% of digital and 64% of paper CCB applications processed within their respective service standards in FY2025–26. These application measures cover a notice and payment where applicable, and include outcomes without a payment. They cannot identify the count, route share or workload of first issued payments. The audit describes historical timing from receipt in §4.44 and from processing for digital routes in §4.57. Record the actual intake, processing, authorisation and issue events separately. A service target or elapsed wait cannot substitute for a measurement of active resource use.

Include eligibility and clarification work actually necessary to reach the case's initial approval and release. Later risk-based verification is a distinct activity even when it relates to the original determination. Exclude recurring disbursements, later entitlement maintenance and recovery, separate provincial or territorial benefits, routine birth registration, unrelated tax records, household child care and maternity income support.

Under the Income Tax Act §§122.6 and 122.61(1.1), two eligible shared-custody parents may each receive a CCB amount calculated for their own circumstances. For example, when one parent is already receiving CCB for a child, a custody change can update that parent’s entitlement and result in a separate new award for the other parent. Include the other parent’s case when its first actual valid payment is verified. Record the first parent’s update as maintenance.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-family-and-child-allowance-programmes |
| classification_refs | CPC 3.0 91340, narrower |
| covered_products | CRA administration through first actual issue of one newly approved CCB family case. |
| excluded_products | Subsequent instalments and cases of ongoing CCB, related but separate programmes, actual birth registration, tax filing, child care and monetary transfer value. |
| representative_product | Verified first issued CCB payment administration with the linked family entitlement case. |
| production_route | Authorised partner data, actual My Account submission or delivered paper application, followed by initial approval, payment preparation and actual issue under the recorded channel. |
| market_state | New approved family entitlement with reconciled first actual federal disbursement issue. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | CRA's first actually issued CCB family payment administration. |
| How much | 1 item |
| How well | Match a newly approved CCB family case with dated initial authorisation and an authoritative valid first issue event under the recorded channel. |
| How long or cycle | From actual CCB intake through the first valid release by the accountable authority or payment issuer. |
| reference_flow_link | first_issued_ccb |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First issued Canada Child Benefit payment administration for a newly approved family case |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | CCB programme and applicable rule period; de-identified link to the verified eligible recipient and that recipient’s newly approved CCB entitlement record; actual intake pathway and changes; initial eligibility authorisation and first-issue statuses; actual issuer and payment channel including batch relationship; study cohort and provider inventory boundary |

Use a de-identified key maintained by the responsible data custodian that pairs the verified eligible recipient with the CRA-linked record of that recipient’s newly approved CCB entitlement. Link repeat applications, children and payment attempts to the same entitlement when CRA records show they belong together. Share only de-identified case evidence or aggregates.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| first_issue_count | reference product | New approved family cases with a valid first payment issuance | item | Count one first valid release for each distinct pair of verified eligible recipient and newly approved CCB entitlement record. Group children, repeat filings and instalment or catch-up components under the same entitlement. In shared custody, count the verified first valid release for each independently approved recipient case. Record custody, death or household changes to an existing entitlement as maintenance and reconcile repeat or invalid issue attempts to the original case. |
| preparation_vs_release | CRA batch and issuer confirmation | Dated authoritative events | item | Distinguish positive determination, approved instructions, a confirmed nonvoid electronic release or a valid cheque with actual handoff for dispatch. A posted schedule, print record or PSPC data acceptance alone leaves issuance unverified. Reconcile rejected instructions and replacements to the earliest valid event. |
| workload_and_physical_units | supplier and programme foreground | Compatible actual workload and inventory exchange | item, kg, kWh, GB or m2 by row | Capture actual completed and non-output work by channel and provider. Record elapsed queue days separately from actual staff activity and any measured physical equipment, logistics or ICT units. No benefit amount or application service percentage may be a physical driver. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | CRA receives the authorised CCB partner submission or the case's actual online or paper application. |
| starting_condition_role | Attribute partner transmission only when dedicated to CCB and separable. Exclude the original vital-registration service and applicant activity before receipt. |
| product_classification_scope | Public administration of a new family child allowance case ending at first confirmed issue. |
| recursive_input_rule | Use verified actual route and subordinate or commissioned service scope. Internal dossier and agency-to-agency transfer rows serve linkage and never create separate market products. |
| upstream_dataset_requirement | Match supplier location, technology, coverage of issuance and mail handoff and study period. Prevent duplication where print, mail or payment services already cover material and energy exchanges. |
| disclosure | Report case acceptance proof, rule version, actual pathways and exceptions, date distinctions, provider roles, unresolved cohort and physical inventory quality, using privacy-safe data. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| partner_and_applicant_paths | provincial or territorial interface, online and paper intake | Observe authorised partner submission and validation at the CCB interface, or actual online entry or provider logging and conversion of paper receipt. Model only attributable transmission and actual partner or CRA work. Join duplicate submissions and route switching before normalization. | oag-ccb-report-4, cra-ccb-audit-response |
| approval_and_release_authority | CRA checks and first authorisation | Include initial eligibility checks, clarifications, determination, actual review and calculation needed before release. Treat later risk-based validation and any recovery or ongoing monitoring as outside the initial output scope. Verification that a previously attributed event was in fact void is an outcome reconciliation, with subsequent risk operations remaining outside the numerator. | oag-ccb-report-4, cra-ccb-payment |
| real_issuer_route | actual CRA and PSPC release or evidenced alternative | Link the initial award to the actual instruction and authoritative event. Include case-attributable PSPC handling of received instructions, print and actual dispatch work under the paper route where evidenced, or verified electronically executed release work. Include a manual issuance exception only where the provider confirms its actual route and covered work. Stop at valid issuer release or actual cheque handoff to postal dispatch. Later delivery or bank use is outside the foreground and any paired supplier coverage must be disclosed. | oag-ccb-report-4, cra-ccb-payment |
| scope_item_and_carryover | first payment and unsuccessful issue records | Use the verified recipient and corresponding approved CCB entitlement record to link mixed instalments, catch-up payments and issue attempts to the original case. When a shared-custody filing updates one recipient’s existing entitlement and opens a newly approved case for the other recipient, record the update as maintenance and retain the other case through its verified first issue. Preserve actual preparation, corrections and release attempts for the same case through the effective gate. Maintain separate non-output and carryover ledgers and distinguish subsequent eligibility changes from issuance errors. | oag-ccb-report-4, cra-ccb-service-standards, canada-income-tax-act-eligible-individual, canada-income-tax-act-shared-custody-payment |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| ccb_application | CCB partner or applicant receipt | required | Receipt logged against a new candidate family case and actual route | Link the actual authorised submission, verify intake and keep amendments | One linked CCB application case for actual work |
| ccb_initial_approval | Initial CCB eligibility and payment determination | required | Case activity to establish initial approved eligibility and authorised benefit terms | Assess eligibility, process actual clarification and authorise an initial payment record | One linked approved CCB initial payment record |
| ccb_issuer_handoff | First-payment batch preparation and validation | required | Documented release preparation and actual handoff to the accountable issuer, including internal manual route where verified | Build and verify the linked first payment instruction and reconcile mixed batches | One initial CCB issue instruction aligned to the accountable issuer |
| ccb_issue | Actual CCB first release | required | Valid electronic release or officially dispatched valid cheque against approved case | Verify release in the issuer records and handle any reissue before the first valid release against the same case | One first-issue administrative service per verified recipient and new approved entitlement pair |
| ccb_provider_support | Agency and issuer accommodation, ICT and capital support | conditional | Resources used within the actual matching physical and service boundary | Measure and allocate shared physical processes across complete user and batch populations | Attributable flows per linked eligible first CCB issue |

Use actual route and physical quantities for electronic, physical or shared exchanges. Report internal linking records without counting them as additional public administration outputs.

### Process: CCB partner or applicant receipt (`ccb_application`)

#### Inputs

##### Product flows

###### Authorised CCB partner data transfer (`ccb_partner_transfer`)

Use only measured CCB-specific payload or compatible shared transport telemetry. Exclude stand-alone birth registration.

- Selected flow: Authorised CCB partner data transfer
- Flow property / unit: Data volume / GB
- Amount rule: Actual attributed quantity calculated from `cp_application` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_application`
- Sources: `oag-ccb-report-4`, `cra-ccb-audit-response`, `itu-l1410-2024`

#### Outputs

##### Product flows

###### Linked initial CCB family application (`ccb_application_record`)

Join actual partner, online or paper submissions and their corrections to the same case.

- Selected flow: Linked initial CCB family application
- Flow property / unit: Count / item
- Amount rule: Actual attributed quantity calculated from `cp_application` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_application`
- Sources: `oag-ccb-report-4`

### Process: Initial CCB eligibility and payment determination (`ccb_initial_approval`)

#### Inputs

##### Product flows

###### Linked initial CCB family application (`linked_application_input`)

Trace the real programme entry and its de-identified state.

- Selected flow: Linked initial CCB family application
- Flow property / unit: Count / item
- Amount rule: Actual attributed quantity calculated from `cp_application` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_application`
- Sources: `oag-ccb-report-4`

###### Office paper for actual CCB processing and notice (`ccb_preissue_office_paper`)

Measure actual sheets consumed. Paper application does not imply paper notice. Scanning received paper does not entail consumption of new paper.

- Selected flow: Office paper for actual CCB processing and notice
- Flow property / unit: Mass / kg
- Amount rule: Actual attributed quantity calculated from `cp_cra_notice` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cra_notice`
- Sources: `oag-ccb-report-4`, `cra-ccb-payment`, `eu-pef-2021`
- Range: Provisional mass per verified plain office sheet
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00422
  - Upper: 0.00604
  - Unit: kg/sheet
  - Basis: Per whole sheet of confirmed plain uncoated copy stock. Multiply by measured attributable net sheet consumption with actual grade and size; log spoilage without counting discarded stock as a second material input. The provisional conversion multiplies 0.2159 × 0.2794 m by 70–100 g/m².
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

#### Outputs

##### Product flows

###### Approved initial CCB payment record (`ccb_initial_authorisation`)

Record initial determination and payment authorisation separately from later risk validation.

- Selected flow: Approved initial CCB payment record
- Flow property / unit: Count / item
- Amount rule: Actual attributed quantity calculated from `cp_approval` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_approval`
- Sources: `oag-ccb-report-4`, `cra-ccb-payment`

### Process: First-payment batch preparation and validation (`ccb_issuer_handoff`)

#### Inputs

##### Product flows

###### Approved initial CCB payment record (`ccb_approval_input`)

Match the approved case to actual batch or authorised manual handling.

- Selected flow: Approved initial CCB payment record
- Flow property / unit: Count / item
- Amount rule: Actual attributed quantity calculated from `cp_approval` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_approval`
- Sources: `oag-ccb-report-4`, `cra-ccb-payment`

###### Data transmission for actual payment instruction (`ccb_authority_network`)

Reconcile sender and receiver. Count measured network volumes once at the same physical boundary and exclude volumes already assigned under another supplier profile.

- Selected flow: Data transmission for actual payment instruction
- Flow property / unit: Data volume / GB
- Amount rule: Actual attributed quantity calculated from `cp_batch` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_batch`
- Sources: `oag-ccb-report-4`, `itu-l1410-2024`

#### Outputs

##### Product flows

###### Verified CCB payment instruction to issuer (`ccb_issuer_instruction`)

Track both accepted and rejected handoffs. Acceptance of the instruction does not prove release. Count one linked initial instruction lineage handed off to the issuer per distinct authoritative case lineage where this specific stage is evidenced as reached. Deduplicate amendments, re-uploads and repeat transmissions. Keep distinct cases without a final output; this stage identity does not constrain their cohort total per final output.

- Selected flow: Verified CCB payment instruction to issuer
- Flow property / unit: Count / item
- Amount rule: Actual attributed quantity calculated from `cp_batch` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_batch`
- Sources: `oag-ccb-report-4`

### Process: Actual CCB first release (`ccb_issue`)

#### Inputs

##### Product flows

###### Verified CCB payment instruction to issuer (`ccb_issue_instruction_input`)

Verify the original approval and issuer relationship even in mixed batches.

- Selected flow: Verified CCB payment instruction to issuer
- Flow property / unit: Count / item
- Amount rule: Actual attributed quantity calculated from `cp_batch` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_batch`
- Sources: `oag-ccb-report-4`

###### Blank government cheque form (`ccb_paper_cheque_stock`)

Log forms consumed or rejected. Exclude material already in the actual print-service profile.

- Selected flow: Blank government cheque form
- Flow property / unit: Count / item
- Amount rule: Actual attributed quantity calculated from `cp_issue_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_issue_media`
- Sources: `oag-ccb-report-4`, `eu-pef-2021`

###### Envelope for CCB cheque dispatch (`ccb_issue_envelope`)

Count consumed envelopes and document actual material specification where observed.

- Selected flow: Envelope for CCB cheque dispatch
- Flow property / unit: Count / item
- Amount rule: Actual attributed quantity calculated from `cp_issue_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_issue_media`
- Sources: `oag-ccb-report-4`, `eu-pef-2021`

###### Government instrument printing service (`ccb_print_service`)

When a compatible supplier inventory replaces internal print exchanges, use actual printed articles. Avoid overlap with electricity, stock and equipment.

- Selected flow: Government instrument printing service
- Flow property / unit: Count / item
- Amount rule: Actual attributed quantity calculated from `cp_issue_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_issue_media`
- Sources: `oag-ccb-report-4`, `eu-pef-2021`
- Range: Supplier printed article delivery reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: item/item
  - Basis: Divide the attributable accepted printed articles by the positive total of accepted articles measured at the same supplier handoff for the same print lot and article definition. Preserve other work and duplicates or rejects separately. Use this check only when this supplier profile replaces the corresponding internal print stages.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Mail acceptance and dispatch preparation service (`ccb_postal_handoff`)

Use the verified handoff count and a service profile ending at dispatch. An inseparable last-mile profile is unresolved.

- Selected flow: Mail acceptance and dispatch preparation service
- Flow property / unit: Count / item
- Amount rule: Actual attributed quantity calculated from `cp_issue_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_issue_media`
- Sources: `oag-ccb-report-4`, `eu-pef-2021`

###### Electronic government payment execution service (`ccb_electronic_execution`)

Record actual electronic processing events including attempts where observed. Exclude transfers of money and later household banking.

- Selected flow: Electronic government payment execution service
- Flow property / unit: Count / item
- Amount rule: Actual attributed quantity calculated from `cp_release` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_release`
- Sources: `oag-ccb-report-4`, `cra-ccb-payment`, `itu-l1410-2024`

#### Outputs

##### Product flows

###### First issued Canada Child Benefit payment administration for a newly approved family case (`first_issued_ccb`)

Count a single verified first valid issue for the case. Require issuing authority and actual channel evidence.

- Selected flow: First issued Canada Child Benefit payment administration for a newly approved family case
- Flow property / unit: Count / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_release`
- Sources: `oag-ccb-report-4`, `cra-ccb-payment`

##### Waste flows

###### Segregated waste office paper (`ccb_rejected_print_waste`)

Use actual measured reject mass and evidenced disposal pathway. Do not assume treatment.

- Selected flow: Segregated waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Actual attributed quantity calculated from `cp_issue_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_issue_media`
- Sources: `oag-ccb-report-4`, `eu-pef-2021`
- Range: Provisional mass per verified plain office sheet
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00422
  - Upper: 0.00604
  - Unit: kg/sheet
  - Basis: Per dry whole-sheet equivalent of identified plain office stock in the recorded discard stream. Use actual tared weight for mixed grades, altered moisture, attachments or other material, and verify the receiving route separately. The provisional conversion multiplies 0.2159 × 0.2794 m by 70–100 g/m².
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

### Process: Agency and issuer accommodation, ICT and capital support (`ccb_provider_support`)

#### Inputs

##### Product flows

###### Administrative and printing facility grid electricity (`ccb_facility_electricity`)

Use actual office or print meter coverage. Reconcile it with the hosting and bundled printing profiles.

- Selected flow: Administrative and printing facility grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributed quantity calculated from `cp_operations` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operations`
- Sources: `oag-ccb-report-4`, `eu-pef-2021`
- Range: Allocated quantity against the reconciled parent meter
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Divide residual electricity (kWh) allocated to covered CCB casework and non-overlapping printing work by the positive residual kWh of the office or print meter serving the documented work and all compatible users. First subtract every directly assigned draw from that same parent meter and period. Use observed area-hours or machine activity to allocate shared meter loads, including printing work without a dedicated meter. Preserve other compatible shares and unassigned electricity, and reconcile the residual within measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Data centre grid electricity for benefit processing (`ccb_host_grid_electricity`)

Use separately evidenced electricity and complete compatible computing workloads, including cases with no eligible output.

- Selected flow: Data centre grid electricity for benefit processing
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributed quantity calculated from `cp_host` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_host`
- Sources: `itu-l1410-2024`, `eu-pef-2021`
- Range: Allocated quantity against the reconciled parent meter
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Hosting electricity assigned to the included CCB cohort using complete compatible workloads kWh divided by the positive residual kWh of the verified common host electricity meter serving the actual benefit workloads. Subtract all separately assigned draws on that same parent meter and period first. Preserve the other compatible shares and the unassigned quantity and close the residual balance within measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `itu-l1410-2024`

###### Administrative notebook computer (`ccb_computer_capital`)

Allocate actual capital production within scope by all-use lifetime service-hours.

- Selected flow: Administrative notebook computer
- Flow property / unit: Count / item
- Amount rule: Actual attributed quantity calculated from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`, `eu-pef-2021`

###### Administrative office building (`ccb_office_capital`)

Allocate actual floor area using comparable supported occupancy area-hours over its useful life.

- Selected flow: Administrative office building
- Flow property / unit: Area / m2
- Amount rule: Actual attributed quantity calculated from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`

###### Institutional cheque printer (`ccb_print_capital`)

Use supported whole-life run hours or comparable print units. A bundled print profile that includes the printer receives no additional asset.

- Selected flow: Institutional cheque printer
- Flow property / unit: Count / item
- Amount rule: Actual attributed quantity calculated from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `oag-ccb-report-4`, `eu-pef-2021`

## 7. Allocation and Co-product Treatment

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| case_before_batch_sharing | actual intake, approval and corrections | Assign dedicated exchanges by case key first. Record partner data transfer, online intake and paper handling separately from payment channel. Include actual repeat efforts in the linked case. Keep identifiable unsuccessful or open application workloads in their own accounts rather than shifting them into the eligible numerator. | oag-ccb-report-4, cra-ccb-service-standards, eu-pef-2021 |
| all_issuer_batch_uses | CRA to issuer batches and physical dispatch | Allocate shared production against complete compatible physical activity at the same provider and time window. Use comparable print units or measured machine time for print batches. Include recurring payments, other represented benefits, rejects and actual replacement, incomplete or invalid uses. Neither funds, incompatible item counts nor calendar days allocate resources. | oag-ccb-report-4, eu-pef-2021 |
| shared_accommodation_and_ict | provider operations and facilities | Use direct actual workload or occupied area-hours for matching office space, measured compute or transmitted usage for hosts and actual print activity for production. Reconcile all users, across programmes and unresolved work as applicable, and reconcile electricity and bundled supplier boundaries. | eu-pef-2021, itu-l1410-2024 |
| capex_multi_provider | shared office, processing and print capital | Use total measured or evidenced full-life comparable utilisation as basis, across users. Distinguish CRA, PSPC and external assets. Assign each profile once and report useful life, repair treatment and gaps. | eu-pef-2021, itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_application | ccb_application | intake | Channel and partner log | De-identified recipient key and linked CCB entitlement record, new case or existing entitlement update status, authority, actual receipt and validation timestamp, channel, active activity and scoped traffic | Link all authorised entries and repeats to the verified recipient’s case. Reconcile shared-custody submissions separately for each recipient. Separate registration from the dedicated partner transfer and log actual active handling by route. | item, min or GB by record | Per received case and route event | Receipt and any duplicate entry reconciliation | CRA and attributable partner interfaces | per reference flow | Dated consented submission and case lineage |
| cp_approval | ccb_initial_approval | linked initial decision | Dated initial case determination | Recipient and entitlement link, initial approval or existing entitlement update status, actual pre-issue review and processing, activity minutes, separate later validation flag | Reconcile the positive authorisation and distinguish active pre-issue validation from activities after issue. Use stated deadlines only as context. | item or min by record | Each recorded determination and actual clarification | First eligibility review to release preparation | Actual CRA programme teams | per reference flow | Approval record, elapsed dates separately from measured actual work |
| cp_batch | ccb_issuer_handoff | batch preparation and handoff | CRA and issuer instructions, batch activity | Case and batch keys, first-issue flag, actual data transmission, sender and receiver flags, handling time | Match preparation and instruction at sender and issuer. Record accepted and invalid records. For telemetry, take decimal gigabytes by dividing the measured bytes by 1000000000 and avoid duplicate inclusion of the same transfer. | item or GB by row | Each actual handoff or evidenced manual preparation | First award instruction and dependent preparation or correction until issue | Participating CRA, PSPC or actual accountable issuer | per reference flow | Reconciled issuer and CRA status and dates |
| cp_release | ccb_issue | issued unit, electronic processing | Issuing ledger, transaction status and applicable handoff | Recipient and approved entitlement pair and correlated batch, payment channel, actual valid release, first and reversal flags, supplier activity count | Check actual released electronic payment under the competent authority or valid physical cheque with actual dispatch handoff. Reconcile invalid or superseded attempts and retain workload telemetry. Do not disclose person-level identifiers, bank records or amounts in the study. | item | Each initial release and correction status | From instruction validation to verified effective first issue | Competent payment issuer and agency ledger | per reference flow | Original authorisation and authoritative release or actual dispatch record |
| cp_cra_notice | ccb_initial_approval | paper used for actual first-issue work | Stock and observed notice or processing activity | Sheet count, actual grammage and area or measured mass, linked job or volume, profile boundary | Log actual printing and processing materials, excluding page duplication, applicant originals and communications that follow first issue. | kg | Each job or matched actual stock interval | Before and through initial issue only | Actual CRA or notice supplier | per reference flow | Stock-use reconciliation and supplier coverage |
| cp_issue_media | ccb_issue | paper route products and rejects | Printing, packing and dispatch logs and waste tally | Print and reject records, form and envelope count, weight of rejects, actual dispatch event, supplier profile coverage | Capture observed items or measured reject mass. Separate preparation, actual handoff and subsequent transportation. Track all actual batches and distinguish product stock already counted by a print provider from additional inventory. | item or kg by row | Every actual issuer batch with route meter period | Initial printing through actual valid dispatch handover | PSPC or observed issuer print and dispatch chain | per reference flow | Physical records and shared all-use stock reconciliation |
| cp_operations | ccb_provider_support | facility operations | Actual facility meter and utilisation logs | Metered kWh, zone, interval and actual all-use occupied area-hours or machine activity | Directly meter zones where available. Use compatible actual facility or machine activity to apportion remaining electricity. Capture all relevant tasks and do not include supplier activity twice. | kWh | Comparable meter and actual utilisation windows | Actual work periods with linked cohort coverage | Separate CRA, PSPC and other physical zones | per reference flow | Meter scope and all-use checks including rejected work |
| cp_host | ccb_provider_support | digital operations | Host electricity and compute usage | Measured electricity by site, task and total compute driver by actual platform and window | Attribute platform electricity by scoped compatible use with all benefit, non-output and recurring loads that used the same service. Report separation from external supplier profiles. | kWh | Matched provider utilisation and site meter periods | Dedicated and shared digital work through first release | Verified hosts and network separately scoped | per reference flow | Measured host scope, compute driver and all cases sharing the service |
| cp_assets | ccb_provider_support | relevant capital | Provider asset and full-life usage ledger | Verified asset quantity, physical scope, usable life, activity of case or batch and all compatible lifetime use | Measure compatible occupancy, print throughput or device usage on the same unit for the studied task and all lifetime users. Identify assets already covered in supplier services. | item or m2 by row | Asset inventory cycle with actual use evidence | Full service life with actual study activity shares | CRA, PSPC and other relevant supplied assets | per reference flow | Physical inventory, demonstrated life and supplier overlap check |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_approved_first_issues | verified eligible recipient and approved CCB entitlement with a linked first release | For each distinct pair of eligible recipient and newly approved entitlement record, find the earliest authoritative valid first issue and count the pair in N if that issue falls in the close-out window. Apply the test separately to each independently approved shared-custody recipient. Classify changes to an existing recipient’s entitlement as maintenance. Preserve the official instruction, actual electronic release or cheque handoff, operator dates and channel. If an event is confirmed void, recompute the count in the corresponding window and count the earliest verified valid release once. | cp_application, cp_approval, cp_batch and cp_release | first issued family cases, item | oag-ccb-report-4, cra-ccb-payment, canada-income-tax-act-eligible-individual, canada-income-tax-act-shared-custody-payment |
| provider_batch_share | measured heterogeneous batch or provider pool | F_case = F_pool × D_case / D_all. First split physically distinguishable electronic and physical operations and separately scoped office or production activities. Require compatible D_all greater than zero with no-output, recurring and outside-scope work included when they use the same pool. Document leftover and uncertain amounts for the pool; do not allocate by benefit payments or route percentages. | cp_batch, cp_issue_media, cp_operations and cp_host in compatible intervals | allocated actual exchange in its own physical unit | oag-ccb-report-4, eu-pef-2021, itu-l1410-2024 |
| derive_print_mass | actual programme paper stock and discards | Use actual mass or actual sheet count × measured area per sheet in m2 × supported grammage in g/m2 divided by 1000. Keep materials and weighed rejects distinct, and reconcile supplier profile coverage before summing. | cp_cra_notice and cp_issue_media | scoped paper equivalent mass, kg | oag-ccb-report-4, eu-pef-2021 |
| asset_service_share | capital for administration and issuer | C_case = C_asset × U_case / U_life. Both usage quantities must have the same physical basis, and U_life includes all actual or evidence-backed uses and is greater than zero. Keep actual company or authority asset ownership and print-service inventory coverage distinct. | cp_assets and matching asset inventory | allocated asset amount on its own unit | eu-pef-2021, itu-l1410-2024 |
| closed_cohort_normalization | closed eligible case cohort | Sum directly linked and allocated physical amounts from all matched providers over the qualifying cohort and divide once by positive N. For N = 0 report actual absolute workload and no unit result. Close or carry forward non-issued cases and prior-period activity explicitly. Reconcile supplies, work excluded from the eligible numerator and unassigned balances. | matched cp_application, cp_release and attributed provider inventory | actual physical quantity per eligible first issue | oag-ccb-report-4, eu-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| trace_first_family_issue | eligibility, issuer and release | Reconcile the de-identified recipient and initial entitlement record with the approval and authoritative issue or dispatch evidence. For shared custody, verify each recipient’s case history and distinguish a newly approved entitlement from a change to one already in payment. Confirm the dates and actual channel against the issuer records. | Privacy-safe authoritative records for recipient and entitlement linkage, dates and states |
| provider_work_and_disjoint_scope | CRA, PSPC and supplier work or material lines | Use actual workload, media, energy and inventory boundary evidence. Retain elapsed time separately and distinguish pre-release processing from post-release risk work. Disclose inseparable or unknown exchange scope and validate allocation totals. | Batch and provider reconciliation, facility evidence and documented overlap assessment |
| applicability_of_period_evidence | audit and service indicator applicability | Keep distinct approval, release, processing and receipt clocks for the actual historical or present period. Only infer actual workload from measured activity. An application timing percentage or historical aggregate cannot define the unit denominator. | Versioned rules and actual process logs |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| eligible_first_release_only | reference product | Reject an output without a verifiable eligible recipient and newly approved CCB entitlement pair, dated approval and issuer evidence of the first valid release. In shared custody, reconcile each recipient’s entitlement separately. Reject child-only or household-only keys and counts based on existing-entitlement updates, programme aggregates, later instalments, duplicates, failed issues or notices without effective release. | canada-income-tax-act-eligible-individual, canada-income-tax-act-shared-custody-payment, oag-ccb-report-4, cra-ccb-payment |
| physical_cf_reconciliation | all-use physical inventory and supplier boundary | Reject per-item results without a positive N, a compatible all-use denominator or distinct provider records. Reject overlapping inventory and supplier stages, and reject dollars or elapsed days used as physical exchange quantities. | eu-pef-2021, itu-l1410-2024 |
| scope_and_privacy | programme, period and case evidence | Reject an initial-administration inventory that includes post-issue risk validation, lacks de-identified cohort or actual route evidence, or publishes personal case details. Use aggregate application service statistics only as programme context. | oag-ccb-report-4, cra-ccb-service-standards |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use the per-entitlement inventory as a public administrative input in a broader study of the Canada Child Benefit, or compare verified CRA first-issue cohorts with equivalent eligibility, application and issuer coverage. |
| allowed_use | Specific Canadian CRA first-family-case approval and issue, with observed partner and issuer stages. |
| excluded_use | Other family benefits, overall application throughput, subsequent awards and cycles, transfers in dollars, childcare and private receipt estimates. |
| required_metadata | Programme and date scope, auditable de-identified recipient and entitlement linkage, actual routes, first issue proof, provider and batching scope, asset and resource coverage. |
| required_quality_disclosure | Data sourcing and aggregation, stage and branch uncertainty, reconciled output and no-output cases, actual physical scope and unresolved assets or loads. |
| update_trigger | Changes in eligibility routing, issuers and proof of release, physical capacity or data, or changes to partner and postal service boundaries. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| oag-ccb-report-4 | official_guidance | https://open.canada.ca/data/dataset/3425acd7-dc78-4e42-a7ef-c8e6f669e7ed/resource/c74f6f4c-abc0-409b-a5cb-7d6badae173c/download/parl_oag_202102_04_e.pdf | Report 4, physical PDF pp. 9–10, 12–16 and 18, §§4.17–4.19, 4.28, 4.30, 4.34–4.36 and Exhibit 4.2, §§4.43–4.47 and 4.55–4.57. Observed application routes, custody changes and verification, first payments, post-issue risk checks and CRA to PSPC workflow. |
| canada-income-tax-act-eligible-individual | official_guidance | https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-122.6.html | Income Tax Act §122.6 definitions of eligible individual and shared-custody parent. Verify which study-period provisions apply. |
| canada-income-tax-act-shared-custody-payment | official_guidance | https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-122.61.html | Income Tax Act §122.61(1.1), calculation of CCB for an eligible individual in shared custody. Link each approval and actual first release to the corresponding recipient’s entitlement. |
| cra-ccb-payment | official_guidance | https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/payment-dates.html | Public first payment, direct deposit and progress instructions. Use study-period official evidence for route and availability. |
| cra-ccb-service-standards | official_guidance | https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/service-standards-cra/service-standards-2025-26.html | FY2025–26 benefits digital and paper standards, time to issue notice and payment where applicable. Counts application outcomes, including outcomes without payment. |
| cra-ccb-audit-response | official_guidance | https://www.canada.ca/en/revenue-agency/corporate/about-canada-revenue-agency-cra/transparency-proactive-disclosure-canada-revenue-agency/disclosure-briefing-binders-parliamentary-appearances/standing-committee-public-accounts-2021-05-04.html | Historical parliamentary briefing, Canada Child Benefit, application partnerships and agency response to audit. |
| oag-ccb-summary | official_guidance | https://www.canada.ca/en/auditor-general/our-work/audit-reports/parl-oag-202102-04-e.html | 2021 independent audit overview, actual administration and policy significance of the first payment. |
| unsd-cpc-3-2025 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | UNSD CPC 3.0 explanatory notes p. 498, family and child allowance programmes. |
| eu-pef-2021 | method_factor | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Annex I §§4.4.3, 4.4.4 and 4.5, logistics, capital coverage and physical allocation. |
| itu-l1410-2024 | standard | https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ITU-T L.1410 §§7.1.5, 7.2.3.5 and 7.3.3.9, scoped ICT service, meter and user support. |
