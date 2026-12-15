---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-sickness-maternity-or-temporary-disablement-benefit-schemes
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# First executed payment of a California State Plan Disability Insurance claim

## 1. Scope and Applicability

This PCR covers California Employment Development Department (EDD) administration of the initial actually executed positive benefit payment for one eligible State Plan Disability Insurance (DI) claim. The scoped event compensates temporary inability to work for a qualifying non-occupational reason under DI, including an applicable pregnancy or childbirth disability route when recorded as the claimant's own qualifying DI. Begin at EDD's first documented receipt of a case-linked claim submission or supporting item establishing a subsequently linked claim. End with the first verified executed benefit payment through the observed channel, including the actual administrative work needed to effect and evidence it. Exclude general staffing and statutory programme activities outside this interval.

The May 2026 EDD DI Fund report lists 687,865 State Plan First Claims Paid as the 2024 actual programme total in Table 2, excluding Paid Family Leave (PFL). The 2025–2027 columns are forecasts. The glossary describes First Claims Paid in terms of mailed payments. Use the published total as programme context. Establish the study cohort denominator N from de-identified records of eligible original claims and their first verified positive payment, checking actual direct-deposit, debit-card and mailed-check coverage for the observed cohort.

A benefit computation notice such as DE 429D gives preliminary benefit information, while eligibility determination and first-payment notification such as DE 2500E are procedural evidence. They do not by themselves prove execution. Match the first positive payment to the original eligible claim and an actual released direct deposit, debit-card funding transaction or officially dispatched check as applicable. Exclude queued, failed or voided-before-execution instructions, repeated and replacement issues after first execution, continued periodic payment, private claimant banking and cash use. Do not equate face value of benefits with administrative inventory. Keep PFL, unemployment or permanent disability benefits, voluntary plans, workers’ compensation and independent clinical care separate.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-sickness-maternity-or-temporary-disablement-benefit-schemes |
| classification_refs | CPC 3.0 91310 Administrative services related to sickness, maternity or temporary disablement benefit schemes (narrower scope) |
| covered_products | One first actually executed payment on an eligible EDD California State Plan DI claim for temporary non-occupational inability to work |
| excluded_products | Voluntary plan and other programme route, eligibility decision standing alone, periodic payments, replacements, maternity or caring leave in PFL, unemployment benefits, permanent disability, work injuries, treatment and private financial operations |
| representative_product | First executed benefit payment on an eligible California State Plan Disability Insurance claim |
| production_route | Linked paper or online receipt, EDD review of certification and wage/programme evidence, eligibility and payout authorization, first evidenced release or dispatch |
| market_state | Completed first payment on a public temporary disability benefit claim |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Administer one first positive State Plan DI benefit payment for an eligible temporary inability to work claim in California |
| How much | One distinct eligible original claim with verified first actual payment, counted once across retry or channel changes |
| How well | Verify State Plan DI programme identity, eligible temporary cause stratum, reviewed complete evidence, eligible payable decision and the recorded first completed payment by the actual channel |
| How long or cycle | From the first EDD case-linked submission receipt through the first verified actual payment execution, including only concurrent required initial proof or release work |
| reference_flow_link | `first_executed_state_di_payment` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First executed benefit payment on an eligible California State Plan Disability Insurance claim |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | EDD administering authority and State Plan DI; applicable time and programme procedure; verified non-occupational temporary inability-to-work stratum; deidentified original claim lineage; linked initial receipt and case evidence; favorable payable determination; verified first executed channel and event date; payment reversal or failed retry status where applicable; reporting cohort and delivery provider stage coverage |

Record each qualifier in dataset metadata, process statements or reference notes. Use only deidentified evidence and never publish an individual claim dossier.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_first_paid_claim | Original eligible claim and actual channel execution | Distinct first executed claim payments | item | Count one first positive, documented execution per distinct eligible State Plan DI claim. Match receiving or payment operator acceptance/completion and EDD release record for actual electronic funds load or transfer; for a check require actual authoritative dispatch of the effective instrument. Void or rejected instructions that never executed add no output. Claim continuation, multiple covered weeks, replacement after successful execution and downstream cashing or spend add no output. |
| timing_distinction | EDD claim and payment milestones | Confirmed receipt, assessment and execution with actual workload | recorded source unit | Distinguish received, complete, open, denied, approved payable and actual payment-executed states. Match original notice, first attempt and retries without adding outputs. Eligibility or waiting milestones and elapsed time are chronology only. Resource quantities require observed distinct work, media or ICT and cannot follow from weeks paid or fund values. |
| measure_admin_support | Physical agency, delivery and supplier stages | Disjoint physical resource quantity and matched workload basis | row unit | Track actual federal or California-linked data receipt and wage review only when necessary for the EDD claim path; measure office and supplier exchange amounts, case-specific printing or scanning, and authorization work by actual stage. A certifier's healthcare or the claimant's personal costs and financial transfer amount are not physical administrative quantities. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Earliest official EDD receipt of case-linked initial State Plan DI application material for the subsequently identified original claim. |
| starting_condition_role | Starts attributed intake, application completeness checks and administrative use of evidence. Independent production of wage, medical and other facts before the linked submission is outside. |
| product_classification_scope | CPC 3.0 91310 public social security administration for loss of income due to sickness, childbirth or temporary disablement. Scope is EDD State Plan DI limited to verified non-occupational temporary inability including an eligible DI pregnancy/childbirth condition. Separate PFL, health provision, permanent disability, workers’ compensation, and 91330 unemployment. |
| recursive_input_rule | Carry forward one original claim linkage and its necessary masked evidence and authorization dossiers. Model wage checks, review of signed clinical certification and approved payment operations as distinct administrative tasks. Exclude the source diagnosis, treatment and underlying employment and salary production. Use payment vendor's actual scoped service or disjoint underpinning operations and assets once. |
| upstream_dataset_requirement | Use real regional site measurements, observed intake and communication, payment-platform and external postal or execution service, actual carrier media, equipment and treatment with clear resource ownership. Choose disjoint technology, geography and provider stages. |
| disclosure | Only report deidentified identifiers or aggregated data, case route and programme edition, exact authority payment gate, period, physical provider scope, disjoint lifetimes and uncertainty. Disclose no personal medical, wage, card, account or payment credential information. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| linked_receipt | First linked administrative intake | Include electronic or physical receipt and logged scanning, completeness review, EDD case establishment, actual notice and communication support. State linked paper, digital or mixed route without requiring a fixed timing from applicant submission. Only the EDD or directly instructed physical document support is counted. Do not include the claimant's own independent preparation or upstream medical visits. | unsd-cpc3-2025, edd-di-benefits-and-payments, edd-di-claim-process, edd-de2501-2024, edd-document-management-2024 |
| admin_decision | Administrative evidence check, benefit assessment and approval | Include recorded EDD validation of submitted evidence, actual link/reconciliation of required wage and external records, classification of State Plan vs other routes, follow-up for incomplete evidence, and original payable decision. Compute notices are administrative estimate communications. Keep diagnostic, clinical certification production, treatment and employment records production outside. Where traceable, attributable in-agency corrections before the first qualifying release remain in the same case. Independent appeals are distinct. | edd-di-benefits-and-payments, edd-di-claim-process, edd-de2501-2024 |
| payment_execution | Actual positive first payment execution | Within the recorded initial channel require actual payer/processor release and operational confirmation of a transmitted deposit or paid/funded card event, or documented check issuance and dispatch by the authorized payment office. For a rejected direct deposit route or a failed card load before execution, track all attributable work and retain the first verified alternate execution as the only output. An unfunded new card may be preparatory only; card manufacture or mailing only enters when verified as an actual attributable activity before the first payment gate. A subsequent financial posting, cashing, lost-check replacement after dispatch and continued benefits do not add to initial output. | edd-di-benefits-and-payments, edd-di-claim-process, edd-benefit-payment-options, edd-direct-deposit, edd-deposit-launch-2024 |
| separate_support | Distinct in-gate operational and supplier contributions | Include actual claim processing, notice and first payment execution support, with measured tables for portal, scanning, mail, site, shared assets and matched supplier roles. Disclose relevant regional material or utility delivery, financial operator ICT and distinct printing/mailing stages. Exclude payroll tax collection, payment-system services to other programmes or periods, after-payment retention and independent healthcare or banking. Actual benefit money is evidence that a payment occurred but never an activity basis or inventory exchange. | edd-di-fund-forecast-may2026, edd-benefit-payment-options, edd-document-management-2024, eu-pef-2021, itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| receive_di_claim | Linked State Plan DI receipt, completeness and administrative evidence intake | required | Linked official EDD intake for an eligible original State Plan DI case | Match applicant submission and evidence receipt and link processing routes without disclosing contents | One linked original DI intake dossier |
| determine_di | EDD initial DI eligibility and payable authorization | required | Actual linked complete claim evidence within State Plan DI | Administrative wage or certification checks, notice and authorized initial payable scope | One eligible initial payment-ready claim dossier |
| execute_di_first | First actually executed eligible DI payment | required | Original payable claim with verifiable first agency or directed-operator execution | Validate release or authoritative dispatch linked to the same claim and actual channel | One first actually executed positive DI claim payment |
| first_payment_support | In-gate notice, platform, payment provider and physical support | required | Observed activities serving EDD intake through first actual payment | Reconcile shared agencies, channels, suppliers, equipment and actual physical boundary | One measured exchange bundle per first State Plan DI claim payment |

Match both internal dossier transfers for the same original eligible claim. Conditional rows enter only when actual occurrence is evidenced. Any other material resource, service or treatment requires a separate evidenced atomic exchange and disjoint operating and provider boundaries.

### Process: Linked State Plan DI receipt, completeness and administrative evidence intake (`receive_di_claim`)

#### Outputs

##### Product flows

###### Linked State Plan DI intake dossier (`initial_linked_di_intake`)

Deliver the complete linked original claim intake dossier with observed evidence states. Retain fragments or repeat submissions under the same original lineage.

- Selected flow: Linked State Plan DI intake dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_intake` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake`
- Sources: `edd-di-claim-process`, `edd-di-benefits-and-payments`

### Process: EDD initial DI eligibility and payable authorization (`determine_di`)

#### Inputs

##### Product flows

###### Linked State Plan DI intake dossier (`received_linked_di_intake`)

Reconcile the same claimant-masked original intake with the wage and evidence assessment task. Further materials do not create another claim at this step.

- Selected flow: Linked State Plan DI intake dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_intake` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake`
- Sources: `edd-di-claim-process`, `edd-di-benefits-and-payments`

#### Outputs

##### Product flows

###### Authorized initial State Plan DI payment dossier (`authorized_initial_di_payment`)

Transfer one verified eligible original claim with first payable state and appropriate route. Distinguish determination from payment release.

- Selected flow: Authorized initial State Plan DI payment dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_determine` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_determine`
- Sources: `edd-di-claim-process`, `edd-di-benefits-and-payments`

### Process: First actually executed eligible DI payment (`execute_di_first`)

#### Inputs

##### Product flows

###### Authorized initial State Plan DI payment dossier (`received_authorized_initial_di_payment`)

Accept the same initial pay authorization and original claim token. An authorized record, scheduled batch or payment notice is not actual execution.

- Selected flow: Authorized initial State Plan DI payment dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_determine` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_determine`
- Sources: `edd-di-claim-process`, `edd-di-benefits-and-payments`

#### Outputs

##### Product flows

###### First executed benefit payment on an eligible California State Plan Disability Insurance claim (`first_executed_state_di_payment`)

Count a verified executed first positive payment on this distinct eligible original claim once. Exclude additional first notices, retries before execution and replacements after execution as separate outputs.

- Selected flow: First executed benefit payment on an eligible California State Plan Disability Insurance claim
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_execute`
- Sources: `edd-di-fund-forecast-may2026`, `edd-di-benefits-and-payments`, `edd-benefit-payment-options`

### Process: In-gate notice, platform, payment provider and physical support (`first_payment_support`)

#### Inputs

##### Product flows

###### Contracted scanning service of paper DI claim records (`initial_di_scan_service`)

For actual externally supplied scanning use measured scanned images/pages and linked original and revised work. Identify scanner, energy, front-end digitization and storage coverage to prevent double counting EDD direct operations.

- Selected flow: Contracted scanning service of paper DI claim records
- Flow property / unit: Number of pages / page
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `edd-document-management-2024`, `edd-di-claim-process`, `eu-pef-2021`
- Range: Accepted scan delivery reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: page/page
  - Basis: Divide attributable delivered page count for scanning commissioned for initial State Plan DI casework by the positive total delivered pages of the same invoiced or accepted scan batch, with the same interpretation of a page for both. Deduplicate retransmissions and keep chargeable attempts and provider equipment scope separately.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Uncoated US letter-size office paper for actual DI work and notices (`initial_di_document_paper`)

Measure issue/return and actual consumed sheets for forms used by the authority and required first-work notices. Verify the stock specification and keep check substrate and postage media separate.

- Selected flow: Uncoated US letter-size office paper for actual DI work and notices
- Flow property / unit: Number of items / sheet
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `edd-di-claim-process`, `edd-di-benefits-and-payments`, `edd-document-management-2024`

###### Black dry office printer toner for DI administrative records (`initial_di_black_toner`)

Record evidence of actual printing and attributable toner consumed. Exclude casing and separate stock remaining from actual powder consumed.

- Selected flow: Black dry office printer toner for DI administrative records
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `edd-document-management-2024`, `eu-pef-2021`
- Range: Provisional dry black toner per monochrome impression
  - Range role: Default estimate (`default_estimate`)
  - Lower: 2e-05
  - Upper: 0.0002
  - Unit: kg/impression
  - Basis: Per actually printed side of standard monochrome office text near rated cartridge coverage. The provisional calculation divides 60–200 g net dry toner by 1,000–3,000 printed sides. Check net consumable and actual yields for the device and exclude cartridge housing. Observe reprints separately from delivered pages.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Unissued paper benefit check stock for a documented initial DI payment (`initial_di_check_stock`)

Use observed check blank counts on check routes only, balance issued, cancelled and retained stock. A printed and held check does not constitute a payment output.

- Selected flow: Unissued paper benefit check stock for a documented initial DI payment
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `edd-di-benefits-and-payments`, `edd-benefit-payment-options`, `eu-pef-2021`

###### Prepaid benefits debit card supplied for required in-gate activation support (`initial_payment_card_stock`)

Count actual new card stock allocated to this claim only if either issuing or required preparation occurred within the defined gate and attribution is documented. Existing or separately funded cards add no new stock by default.

- Selected flow: Prepaid benefits debit card supplied for required in-gate activation support
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `edd-benefit-payment-options`, `edd-di-benefits-and-payments`, `eu-pef-2021`

###### Uncoated paper envelope for actual in-gate DI claim notice or check dispatch (`initial_di_document_envelope`)

Count actual issued packages used by the authority for case notices or initial check dispatch by matching work order. Do not duplicate envelopes already part of a delivered mailing service.

- Selected flow: Uncoated paper envelope for actual in-gate DI claim notice or check dispatch
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `edd-benefit-payment-options`, `edd-di-claim-process`, `eu-pef-2021`

###### Contracted outbound road mail service within first DI claim administration (`initial_di_contract_mail`)

Measure actual attributable pre-gate or endpoint dispatch service for notices or first check via the observed road mode. Stop at authoritative payment dispatch where appropriate; keep later carriage and delivery separate unless a demonstrated stage is necessary to reach actual execution under the specified route.

- Selected flow: Contracted outbound road mail service within first DI claim administration
- Flow property / unit: Transport work / tonne-km
- Amount rule: Attributable quantity from `cp_dispatch` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_dispatch`
- Sources: `edd-di-claim-process`, `edd-benefit-payment-options`, `eu-pef-2021`

###### Contracted electronic direct-deposit execution for first State Plan DI payments (`initial_di_deposit_execution`)

Count actual operator executions on the eligible route and distinct failed work where linked. Match the payment ledger and operating service unit; exclude transferred money, beneficiary banking and all repeat after first actual execution.

- Selected flow: Contracted electronic direct-deposit execution for first State Plan DI payments
- Flow property / unit: Number of transactions / transaction
- Amount rule: Attributable quantity from `cp_execute` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_execute`
- Sources: `edd-benefit-payment-options`, `edd-direct-deposit`, `edd-deposit-launch-2024`, `eu-pef-2021`

###### Contracted prepaid benefits card funding execution for a first DI claim payment (`initial_di_card_funding`)

Use matched actual case-level funding work by the executing vendor up to the first positive load. Clearly delineate payment execution between the public authority and provider, card inventory and personal payment activity.

- Selected flow: Contracted prepaid benefits card funding execution for a first DI claim payment
- Flow property / unit: Number of transactions / transaction
- Amount rule: Attributable quantity from `cp_execute` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_execute`
- Sources: `edd-di-benefits-and-payments`, `edd-benefit-payment-options`, `eu-pef-2021`

###### Commissioned oral interpretation for DI intake clarification (`initial_di_case_interpretation`)

Include only authorized explicit case-linked delivered minutes. No medical conversation material or personal communication data belongs in environmental records.

- Selected flow: Commissioned oral interpretation for DI intake clarification
- Flow property / unit: Duration / min
- Amount rule: Attributable quantity from `cp_contact` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_contact`
- Sources: `edd-di-claim-process`, `eu-pef-2021`

###### Grid electricity supplied to DI administrative work sites (`initial_di_case_site_power`)

Meter observed in-scope site load and attribute its relevant physical share by measured source, office work and period. Exclude power already embedded in printing, mail, hosting or payment operator services.

- Selected flow: Grid electricity supplied to DI administrative work sites
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity from `cp_site` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `edd-document-management-2024`, `eu-pef-2021`, `itu-l1410-2024`
- Range: Allocated quantity against the reconciled parent meter
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Electricity attributed to initial DI from eligible shared site operations kWh divided by the positive residual kWh of the verified State Plan DI site meter over the workload interval. Subtract all separately assigned draws on that same parent meter and period first. Preserve the other compatible shares and the unassigned quantity and close the residual balance within measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Hosted virtual compute time for the initial DI claim workflow (`initial_di_hosted_case_processing`)

Record actual hosting only where observed for receipt, review or first authorization. Separate routine case platform workloads and provider payment operations by documented coverage, without presuming cloud delivery or technology.

- Selected flow: Hosted virtual compute time for the initial DI claim workflow
- Flow property / unit: Compute time / vCPU·h
- Amount rule: Attributable quantity from `cp_ict` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ict`
- Sources: `edd-di-claim-process`, `edd-document-management-2024`, `itu-l1410-2024`

###### Hosted record storage through the first DI payment gate (`initial_di_hosted_case_storage`)

Record actual data size and storage time for the traced in-gate claim scope, distinct from long-term retention or storage in another supplier stage.

- Selected flow: Hosted record storage through the first DI payment gate
- Flow property / unit: Storage-time / GB·h
- Amount rule: Attributable quantity from `cp_ict` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ict`
- Sources: `edd-document-management-2024`, `itu-l1410-2024`

###### Fixed-line voice service for verified DI casework contacts (`initial_di_authority_voice`)

Measure connected authority time for actual documented first claim checks and questions only, no phone numbers, medical evidence or connection credentials.

- Selected flow: Fixed-line voice service for verified DI casework contacts
- Flow property / unit: Duration / min
- Amount rule: Attributable quantity from `cp_contact` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_contact`
- Sources: `edd-di-claim-process`, `itu-l1410-2024`

###### Laptop computer used by State Plan DI handling staff (`initial_di_case_laptop`)

Allocate the observed attributable device-work share over full useful life covering all programmes and other operations. Keep provider ICT and laptop capital or operating stages disjoint.

- Selected flow: Laptop computer used by State Plan DI handling staff
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `edd-document-management-2024`, `eu-pef-2021`, `itu-l1410-2024`

###### Office document scanner used by EDD for actual paper DI records (`initial_di_document_scanner`)

Use actual in-house equipment only, with attribution by documented pages or time over an equivalent complete-life basis. Do not repeat a stage within an externally delivered scanning service.

- Selected flow: Office document scanner used by EDD for actual paper DI records
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `edd-document-management-2024`, `eu-pef-2021`

###### Office printer used for the first paper DI payment (`initial_di_check_printer`)

If separately evidenced actual card or check production stages are procured, do not count their printer in this row. Otherwise attribute office print hardware manufacture with a matching lifetime output/impression basis.

- Selected flow: Office printer used for the first paper DI payment
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `edd-benefit-payment-options`, `edd-document-management-2024`, `eu-pef-2021`

#### Outputs

##### Waste flows

###### DI casework office paper waste sent to documented recycling (`initial_di_recycled_work_paper`)

Distinguish retained documents, actual discards and receiving treatment. Only use this exchange for documented paper recycling; record all other or unresolved waste streams separately.

- Selected flow: DI casework office paper waste sent to documented recycling
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `edd-document-management-2024`, `eu-pef-2021`
- Range: Provisional mass per verified plain office sheet
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00422
  - Upper: 0.00604
  - Unit: kg/sheet
  - Basis: Per dry whole-sheet equivalent of identified plain office stock in the recorded discard stream. Use actual tared weight for mixed grades, altered moisture, attachments or other material, and verify the receiving route separately. The provisional conversion multiplies 0.2159 × 0.2794 m by 70–100 g/m².
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Waste office laptop delivered for evidenced electronics treatment (`initial_di_laptop_retirement`)

Link each retired laptop or counted homogeneous batch to the verified electronics treatment route. Record net kg of the hardware delivered to the receiving treatment boundary, with packaging tare deducted. Include installed parts as delivered and record separately routed accessories or components separately. Allocate the compatible net mass once using the documented case share of asset use. If a separately declared prospective scenario is used, substantiate net mass for the same device configuration and match the evidenced receiving route. Keep unresolved mass or route explicit.

- Selected flow: Waste office laptop delivered for evidenced electronics treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `edd-document-management-2024`, `eu-pef-2021`, `itu-l1410-2024`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| assign_operator_work | Direct and supplier casework | Attribute measured EDD and instructed payment, print, delivery or ICT work to qualifying case purposes and discrete stages. Deduplicate an agency activity recorded by both the EDD and partner. Use actual contracted payment execution inventory or its nonoverlapping physical stages. Exclude benefit dollars, personal accounts and downstream using benefits. Include certified-document administrative receipt and review only; no independently supplied diagnosis and treatment burden. | edd-di-benefits-and-payments, edd-di-claim-process, edd-benefit-payment-options, eu-pef-2021, itu-l1410-2024 |
| whole_shared_resources | Office, document management and payment shared resources | Resolve directly attributable tasks, actual meters and known service outputs first. Partition remaining shared loads using measured staff workload, occupied area-time, observed scanning pages or throughput where workloads are compatible, tracked mail payload or operator processing workload and actual provider service telemetry. Match periods, provider scope and all users including other programmes, no-output branches, continued payment and standby use or measurable idle shares. Keep non-DI and post-gate shares outside the final sum. Total statistics, fund value, waiting time and total benefit filings alone do not supply a compatible physical denominator. | edd-di-fund-forecast-may2026, edd-di-claim-process, edd-document-management-2024, eu-pef-2021, itu-l1410-2024 |
| cohort_and_carryover | Inactive, denied and payment retry cases across periods | Trace actual EDD administration in the eligible service family even for denied, withdrawn and cancelled cases and failed attempts. No completed first executed payments means zero outputs for those branches. For the first-execution cohort carry in linked earlier actual work and attributed physical share. If using an observation interval instead, reconcile opening and closing pending work, failed pre-execution and nonoutput outcomes under consistent units and retain attributable no-output work in the closed family only once. Material unobserved resources or no positive first-payment count prohibit deriving a normalized outcome. | edd-di-fund-forecast-may2026, edd-di-claim-process, edd-direct-deposit, eu-pef-2021 |
| allocated_lifecycle | Lifetime assets and distinctly scoped operator services | Use actual physical equipment hours or recorded compatible scanner/print throughput for relevant whole-life stage burdens, with complete useful-life denominator and all shared programmes/users. Use documented comparable whole-life capacity or occupancy-time for provider infrastructure and spaces if their stage is needed. Split manufacture, replacement, upkeep, energy and end-of-life and explicitly reconcile supplier stage coverage. | edd-document-management-2024, eu-pef-2021, itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake | receive_di_claim | Receipt and administrative evidence for linked original claims | Masked case and submission/evidence intake ledger | Case key, programme, initial receipt channel and date, field completeness and medical certification received status, same claim lineage, nonoutput outcome and workload | Use anonymous chronology and actual received documents or logged SDI Online events. Match all required prior evidence for the case, duplicate or supplemental submissions and waiting items. Track actual EDD stage hours/physical work and no-output branches without copying private documents. | item; task-hour | Each observed case event or reconciled interval | Earliest documented receipt through matched complete intake transfer | EDD intake points, authorized submission-processing sites and providers | per reference flow | Actual source receipt status with deidentified linkage and completion evidence |
| cp_determine | determine_di | Initial State Plan assessment and positive authorization | Masked claim status, administrative decision and initial benefit authorization | Scope/case key, State Plan flag and cause applicability category, completeness, wage and certification review states, EDD processing mode, date and task time, DE 429D/DE 2500E events where observed and determination/payment-ready status | Reconcile actual calculation notice and checks without using estimated amount or noticing as execution. Record staff time, requested evidence and service support only for administrative work. Confirm denied, duplicate, open and payable case states. Do not export wage amounts, clinical contents or eligibility records with identifying detail. | item; task-hour | Each observed case event or reconciled interval | From complete linked intake to initial payable approval or nonoutput branch | EDD qualified adjudication and directed administrative support | per reference flow | Dated anonymized state and documentation match for a first payment-ready case |
| cp_execute | execute_di_first | Payable approval, actual attempts and first executed disbursement | EDD release, payment operator status and check dispatch reconciliation | Case key and award version; channel; first instruction and status; execution confirmation or dispatch; hold, void and unsuccessful retry flags; confirmed first outcome date; payor, provider and workload; no benefit money amount needed beyond positive indicator | Match case-specific positive payment release with channel validation and acceptable execution evidence, or effective original check issuance and dispatch. Record retries and fallback as separate physical effort in the same case before first execution. Keep later settlement, spend, adjustment and duplicated release out of the initial count. Measure batch processing where observed. Link actual channel and fallback events with the same original claim key and count its earliest verified positive execution once across channels. | item; transaction; task-hour | Each observed case event or reconciled interval | Approved initial payment preparation through evidenced first positive execution | EDD issuer, appointed payment processor or verified check dispatch office | per reference flow | Actual payment status, posted/accepted execution or dispatch record and unique claim linkage |
| cp_media | first_payment_support | Claim media, physical check/card stock and digital conversion | Physical stock ledger, scan/print and actual treatment records | Observed delivered page/scan count, sheets or stock quantity and specification, actual check or card issue or void or retention, toner, packaging and discarded mass, treatment destination and provider coverage | Record physical route and vendor actual counts. Reconcile initial working paper, check and card-specific stocks, and treated or retained carriers as distinct materials. A replacement card or stock kept for general use is not automatically in scope. Confirm actual recycling path independently of discard. Measure once where document service includes material or equipment. | page; sheet; item; kg | Each observed case event or reconciled interval | Actual in-gate supply/consumption and its separate material treatment | EDD and directed document preparation or delivery suppliers plus relevant recipient | per reference flow | Per-batch stock balance, pages, actual route and receiving evidence |
| cp_dispatch | first_payment_support | Observed in-gate public-authority document transport and handoff | Masked issuer dispatch, actual transport and provider scope records | Actual origin/destination region, pay/notice type, sending and routing dates, mode, distance, payload, shared load, phase included and other users | For a dispatch that forms the payment endpoint separate the actual issuer handoff and measured transport before it from later carrier work. Count only traceable pre-gate notices or case-directed delivery actually needed for execution, with evidence for each stage, not requester collection or future cashing. Resolve physically distinct routes by mode, leg and full provider pool. | kg; km; tonne-km | Each observed case event or reconciled interval | Observed transport and verified gate chronology | Actual issuer and provider operation regions | per reference flow | Observed lot route/hand-off, measured payload and date corroboration |
| cp_contact | first_payment_support | Attributable authority or supplier contact workload | Masked actual contact event and supplier acceptance records | Role, contact type and channel, actual duration or ordered interpretation mode, date and intake/evidence verification gate, overlap provider boundaries | Record actual case-specific clarification work separately from a claimant's baseline contact, healthcare or later service. If a telephone platform already includes contracted administration or interpretation time, retain only disjoint physical exchanges and never retain personally identifying data. | min; task-hour | Each observed case event or reconciled interval | Actual up-to-execution casework contact period | Actual EDD or directed operator communicating region | per reference flow | Accepted role-appropriate service record and measured contact work |
| cp_site | first_payment_support | Metered DI administration facility shares | Utility and physical space/workload measurements by site | Location, facility role and scope, kWh interval, dedicated or shared area and time, other operators and programmes, actual meter or allocation assignment, idle or baseload | Reconcile measured total site load and documented dedicated quantities. Use measured all-user work-space occupation or matched time/load to partition DI support. Confirm applicable grid and full period. Do not count provider-embedded utility or unlinked facility functions. | kWh; m²·h | Each observed case event or reconciled interval | Matching real meter and actual work periods | Actual EDD case facility and supplier-owned spaces as applicable | per reference flow | Meter and reconcilable physical basis for complete relevant occupancy |
| cp_ict | first_payment_support | In-scope hosted and stored case information workflow | Service inventory and observed case workload/activity telemetry | Authority/referral role, authorised provider and actual geographic/technical scope, measured compute and storage-time, shared platform stages including active and idle usage and all served programmes, distinct payment processor scope | Confirm actual local work or external hosting and allocate observed activity by comparable real workloads. Separate externally supplied payment, scan or telephony from platform and record stock. Keep later claim maintenance, downstream payment activity and access details outside. Match geographic dataset and phases. | vCPU·h; GB·h; page | Each observed case event or reconciled interval | Observed first-claim handling and first-payment preparation intervals | Site-specific EDD activity and actual provider operating region | per reference flow | Directly collected or provider-confirmed workload and complete shared physical scope |
| cp_assets | first_payment_support | Disjoint whole-life office, document equipment and treatment | Equipment operation, maintenance, ownership and treatment records | Asset identification by type, observed utilization, service life and complete use, other-purpose usage and idle share, manufacturer/owner and actual treatment stage or applicable scenario | Allocate actual evidence-backed equipment activity for each separate life stage across all users and relevant life. Match physical unit and stage coverage for operator, facility and supplier procurement. A first-paid claim count does not replace physical full-life data. Do not include an asset already within a purchased provider inventory. For retired laptops, record device configuration or batch and item count, net kg with the tare measurement, and the corresponding treatment receipt or traceable configuration and receiving-route evidence for a declared scenario. | item; use-hour; kg | Each observed case event or reconciled interval | Actual linked use; full documented lifetime for capital attribution | Observed asset owner, supplier and treatment provider regions | per reference flow | Asset use and full-life basis, replacement and treatment coverage map |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| eligible_first_paid_count | Original eligible State Plan disability claims | N is the study denominator. Count each distinct eligible original claim once if its first verified positive State Plan DI payment falls within the declared cohort. Match actual direct-deposit, debit-card funding or effective mailed-check dispatch evidence to the claim key. Reconcile duplicate records, fallback channels, unsuccessful instructions, continuations and reissues against the original claim before counting. | Linked deidentified claim, authority decision and route-specific confirmation of first execution or effective check dispatch | Eligible first benefits paid, item | edd-di-fund-forecast-may2026, edd-di-claim-process, edd-di-benefits-and-payments, edd-benefit-payment-options |
| reconcile_claim_periods | Case-linked work in progress and closed cohorts | For each physical quantity in an observation period: eligible closed-family total = matched opening pending + observed accrued − verified closing pending after recording corrections and exclusions explicitly. Under a completed case cohort, link case-resource shares from preceding periods to the same first execution once and reconcile closed no-output work in its physical family. A pending or void instruction does not increment N. | Actual resource and date, open/closed state, payment and denied/retry ledgers | Closed resource scope and recorded carry-in/out amounts | edd-di-claim-process, edd-di-fund-forecast-may2026, eu-pef-2021 |
| share_measured_drivers | Shared authority and supplier exchanges | Allocated quantity = reconciled resource pool quantity × actual case workload on a physical driver / all compatible user workloads over that interval. Include allocated or explicitly recorded base/idle load and separate unassigned residuals. Match resource source and interval, and assign unrelated claimant services and later phase work to their own shares only. | Activity, physical staff/space/scan or platform data and true all-user physical pool | Allocated physical operating or service stage amount | edd-document-management-2024, eu-pef-2021, itu-l1410-2024 |
| convert_physical_amounts | Media, transportation and electronic storage | For observed paper use where needed, kg = sheets × sheet area m² × measured g/m² / 1000. Reconcile mass and counts to eligible issue, kept, spoiled, returned and treated units. For a physically attributable included road leg, tonne-km = actual tonnes × observed distance in km. GB·h storage is actual GB times elapsed storage hours for compatible in-gate activity. Do not count a shipment or database quantity twice in purchased service and direct rows. | Actual media records, source dimensions and measured physical totals or workloads | Compatible measured quantities per exchange and unit | edd-di-claim-process, edd-benefit-payment-options, eu-pef-2021, itu-l1410-2024 |
| share_whole_life | Full-life physical asset stage attribution | Attributed stage quantity = mutually disjoint total stage quantity × gate-attributable activity / complete-life physical activity using the same unit. Include every device usage, other programme, inactive time or workload where relevant, with actual or documented expected full useful life. Distinguish vendor-provided capital and disposal scopes from actual direct energy or treatment. | Verified asset-stage unit and full-life throughput/utilization | One disjoint allocated physical stage quantity | edd-document-management-2024, eu-pef-2021, itu-l1410-2024 |
| per_first_paid_claim | All nonfixed inventory exchanges | First-payment inventory per claim = (closed service-family directly observed amount + disjoint allocated amount) / N. Use complete physical coverage and N > 0. The reference output is one item; observed financial transfer value is never an inventory amount. | Actual direct operation records, allocated shares and verified first eligible executions | Physical input/output amount per qualifying first execution | edd-di-fund-forecast-may2026, edd-di-claim-process, eu-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_prove_execution | Actual initial State Plan payment | Match deidentified initial State Plan claim and route-specific approval with verified executable/payment event. Distinguish estimated or forwarded status, failed/voided event and later pay or cessation dates. Keep exact private payment data out of study evidence. | Independent equivalent release/dispatch confirmation and qualified original claim history |
| quality_real_suppliers | Actual EDD, operator and physical resource scope | Show agency versus supplier physical coverage and actual observable technology. Record active dates, observed estimate status, measured zero, actual non-applicability and explicit unknowns. Reconcile actual intended page, release and card/stock tracking with distinct physical treatment. | Authority and supplier stage evidence, tracked prints or card/check and physical use register |
| quality_no_forecast | Public count vs. measured cohort, shared sites and uncertainty | Keep 2024 actual Table 2 programme count distinct from forecast-labelled columns and case-specific activity. Do not assign provider workload or environmental quantities from estimates or related programme aggregate. Preserve named missing physical identity, all-user and complete asset service-life gaps. | Exact original data source, independent masked case metrics and full-use evidence |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_reference_execution | Original qualifying State Plan DI payment event | Require State Plan and qualifying temporary non-occupational scope, original linked positive eligibility state and actual first executed payment. Exclude separately denominated reissues or automatic continuation, PFL, permanent disability, unemployment benefits, workers’ compensation and treatment. Only the administrative event is counted; private grant value and wage replacement amounts are out of the inventory. | unsd-cpc3-2025, edd-di-fund-forecast-may2026, edd-di-claim-process, edd-de2501-2024 |
| validate_claim_and_route | Internal handoffs, medical evidence and delivery roles | Check the two linked internal case dossiers and match the issuer’s ledger or check dispatch evidence to the original claim and first verified positive execution. EDD identifies direct deposit, debit card and mailed check as routes and describes a switch to card or check if a deposit fails. Reconcile unsuccessful instructions, fallback attempts and replacements against the same claim. Reject a second count after the first verified effective issue. Use medical evidence only to verify the covered administrative scope and evidence state. | edd-di-claim-process, edd-benefit-payment-options, edd-direct-deposit |
| validate_physical_accounting | Matched atoms, full-life resources and actual closed-case pool | Check actual media types and route capacities, complete shared physical pool and separable stock/treatment, and resource continuity across actual pending, rejected/replaced and closed first payments. Any materially unmeasured physical basis prevents claiming qualified per-case results. Preserve unresolved rows and ranges rather than insert typical defaults. | edd-document-management-2024, edd-di-fund-forecast-may2026, eu-pef-2021, itu-l1410-2024 |
| validate_period_and_privacy | Evidence edition, cohort and confidentiality | Use the applicable rule period and verify actual payment channel and provider roles for the DI claim cohort. Require that N is reconciled to eligible original-claim keys and authoritative evidence of the first positive execution over the observed channels. Use Table 2 actuals and forecasts as programme context. Keep beneficiary records, condition narratives, wage or bank account data and access or transaction credentials outside the published inventory. | edd-di-fund-forecast-may2026, edd-di-benefits-and-payments, edd-benefit-payment-options, edd-deposit-launch-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use the per-claim inventory as an administrative input in a broader study of the same EDD State Plan DI procedure, or compare first-payment cohorts with equivalent route, population and issuing-provider coverage. |
| allowed_use | Compare equivalent verified initial payment administrations on compatible profiles and provider/execution boundaries. |
| excluded_use | Insurance fund financial performance, paid amounts, ongoing benefit delivery, clinical effectiveness, employment loss, permanent disability, and subsequent private financial service. |
| required_metadata | Authority and State Plan role, procedure period, verified eligible claim/event and actual payment route, site geography and supplier stages, physical resource status and lifecycle/cohort allocation. |
| required_quality_disclosure | Evidence and temporal/source limits, unmeasured and irrelevant physical categories identified separately, treatment and provider cutoffs, effects of shared-use denominator. |
| update_trigger | Substantial change in DI or payment operation, official programme rules or availability, physical hosting/printing and supplier boundary, or newly verified case evidence. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Frozen CPC 3.0 Explanatory Notes, PDF pp. 497–498. 91310 covers public benefits administration for income loss due to sickness, childbirth or temporary disability. |
| edd-di-fund-forecast-may2026 | official_guidance | https://edd.ca.gov/siteassets/files/unemployment/pdf/may-2026-di-fund-forecast.pdf | May 2026 EDD DI Fund report, PDF p. 6, Table 2 and footnote (1), and p. 9 glossary. Programme context for the actual 2024 State Plan First Claims Paid total of 687,865, excluding PFL, and the 2025–27 forecasts. The glossary describes first payments as mailed. Establish cohort and channel coverage from actual issue records. |
| edd-di-benefits-and-payments | official_guidance | https://edd.ca.gov/en/disability/faqs-benefits-payments | EDD DI Benefits and Payments FAQ, first benefit payment, options and Notice of Computation. Ordinary processing references are not actual work time. |
| edd-di-claim-process | official_guidance | https://edd.ca.gov/en/disability/DI_Claim_Process/ | EDD DI claim process steps, initial submission, certification, eligibility, first Electronic Benefit Payment Notification and continuing benefits. Receipt, award and first actual execution are distinct. |
| edd-benefit-payment-options | official_guidance | https://edd.ca.gov/en/about_edd/your-benefit-payment-options/ | EDD benefit payment options including direct deposit, debit card and mailed check. Observe actual route, participation, print/dispensing and first payer/processor event. No default channel or transit quantity. |
| edd-direct-deposit | official_guidance | https://edd.ca.gov/directdeposit | EDD direct deposit guidance, rejected deposit and fallback to card or mailed check, separate from later balance or account use. |
| edd-de2501-2024 | official_guidance | https://edd.ca.gov/siteassets/files/pdf_pub_ctr/de2501.pdf | EDD DE 2501 Rev. 82 (10-24), original PDF p. 3, payment method, separation of initial and continuing benefits and separate workers’ compensation. No personal data or actual claim form records adopted. |
| edd-document-management-2024 | official_guidance | https://edd.ca.gov/en/newsroom/benefitting-californians/2024/edd-is-modernizing-document-management-to-improve-service-delivery/ | EDD document-management publication, 2024, Document and Information Management Center observed mail, scanning and transactions across programmes. Aggregate or planned digital modernization does not establish any case modality or quantity. |
| edd-deposit-launch-2024 | official_guidance | https://edd.ca.gov/en/about_edd/archived-news-releases-2024/news-24-23/ | EDD June 17, 2024 direct deposit announcement includes DI. Date-specific programme availability does not establish direct deposit for any individual 2024 case. |
| eu-pef-2021 | standard | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Corrected EU 2021/2279 Annex I §§3.2.1, 4.4.3–4.4.4 and 4.5, functional unit, transport, capital and physical allocation. No reused intensities. |
| itu-l1410-2024 | standard | https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ITU-T L.1410 (11/2024), §§7.2.3.5 and 7.3.3.9, appropriate disjoint use and supplier stages for ICT equipment and services without assuming DI uses a particular configuration. |
