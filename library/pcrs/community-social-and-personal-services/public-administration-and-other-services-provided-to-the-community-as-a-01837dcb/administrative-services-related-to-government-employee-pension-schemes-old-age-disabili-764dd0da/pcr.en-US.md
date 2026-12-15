---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-government-employee-pension-schemes-old-age-disabili-764dd0da
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Service Canada administration of a first basic Old Age Security pension payment

## 1. Scope and Applicability

This PCR covers the Canadian federal public administration service that produces the first successfully executed basic Old Age Security (OAS) pension payment in one newly established eligible entitlement episode processed by Service Canada. The service is within CPC 3.0 subclass 91320. Its product is the administrative delivery of the initial payment. The money transferred and the recipient's spending are outside the inventory.

Employment and Social Development Canada's (ESDC) departmental results report records 73.0% of basic OAS benefits paid within the first month of entitlement in FY2025–26 as an actual service indicator, separately from the target. It documents that payments occurred, without specifying the number of cases qualifying for this PCR, stage-specific resource use, or any individual's eligibility, entitlement date or receipt. The earlier Phase 1 OAS evaluation's FY2016–17 indicator for new pension beneficiaries used the first entitlement month or, for late applications, a window from receipt of application. Use each report only on its own historical basis. Timeliness against a target does not determine eligible counting. A late but successfully executed first basic pension payment can qualify.

Canadian law and Service Canada guidance distinguish voluntary application from automatic enrolment when the application requirement is waived and from separately notified eligibility decisions. In each study verify the actual intake, eligibility, decision and payment route. An enrolment or decision letter, an approved entitlement, a payment schedule or a batch instruction alone does not demonstrate successful execution. Exclude the Guaranteed Income Supplement (GIS), Allowances, contributory Canada Pension Plan (CPP) benefits, other pension and disability schemes, unrelated tax services, later OAS installments and case work after the first successful payment gate, except as evidence of whether that first attempt was valid.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-government-employee-pension-schemes-old-age-disabili-764dd0da |
| classification_refs | CPC 3.0 91320, narrower |
| covered_products | Administrative delivery of the first successfully executed basic OAS pension payment of one eligible new entitlement, by Service Canada. |
| excluded_products | GIS, Allowances, CPP, other pension and disability schemes, periodic payments, later reconsideration or account servicing, private financial services and the monetary transaction value. |
| representative_product | Verified Service Canada administration of an eligible first basic OAS pension payment. |
| production_route | Authorised automatic-enrolment data intake or application receipt, actual eligibility and decision handling, approved entitlement scheduling and verified executed first basic payment. |
| market_state | New basic pension entitlement with independently reconciled first valid payment execution. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | First successfully executed basic OAS pension payment administration by Service Canada. |
| How much | 1 item |
| How well | Match one qualifying new basic entitlement episode, recorded decision or waiver and eligible first executed payment event with evidence of its programme component, channel and status. |
| How long or cycle | From the first recorded authorised enrolment data intake or explicit application receipt for the case through the first valid execution under the recorded payment channel. |
| reference_flow_link | first_basic_oas_payment |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First successfully executed Service Canada basic OAS pension payment administration |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | administering programme and applicable rule period; de-identified new basic entitlement episode; actual enrolment or application path and any switches; eligibility and decision and effective start status; payment component and actual executed release with channel and status; cohort boundary and route-specific provider and data coverage |

Use a custodian-maintained de-identified entitlement key. Distribute only aggregate or de-identified evidence and avoid names, personal eligibility facts, account data or payment amounts in foreground datasets.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| unique_initial_basic_payment | reference product | Eligible first successfully executed basic pension payments | item | Count once per qualifying new entitlement episode. Reopening or resuming the same entitlement after an interruption does not reset the first-payment count. A scheduled batch, approval letter, failed or cancelled issue, known returned or void instrument and a separate installment give no extra output. Reconcile replacement and duplicate transactions against the same episode and count the earliest verified valid payment only. |
| case_route_and_medium | physical work and payment evidence | Actual documented activity and payment channel | stage, record date and stated flow unit | Observe actual automatic-enrolment, application and exception activity and distinct electronic or cheque channels. Separate intended start date and execution, and distinguish actual issue from personal receipt or cashing. Route or number of payment records has no fixed conversion to energy, paper, staff time or cash. |
| normalize_measured_cohort | actual resources and outputs | Physical exchange per completed initial service | physical row unit per item | Normalize materially distinct case and allocated exchanges once by the positive eligible executed count for the same cohort. Published targets and actual timeliness percentages give no output denominator or resource driver. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Recorded authorised intake of automatic-enrolment data for the case, or actual receipt of a basic OAS pension application. |
| starting_condition_role | Associates the real programme work from intake with the same new entitlement episode. Exclude unrelated origination of tax or civil registration data and applicant activities before intake. |
| product_classification_scope | Federal public basic old-age pension case administration through first successfully executed payment. |
| recursive_input_rule | Link intake, decision and execution records and keep market exchanges only for actual inputs. Model authorised mail, banking processing, utilities or ICT supplier use with one compatible provider profile or its observed constituent exchanges. |
| upstream_dataset_requirement | Match programme period, geography, supply technology, media and physical endpoints or supplier coverage. Reconcile fuel or electricity, premises, platform, banking and postal coverage once. |
| disclosure | Record the period, rule version, episode lineage and basic component, observed stage route and payment state, known or unknown physical modes, provider coverage and unresolved counts without exposing person-level data. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| intake_and_route | authorised automatic enrolment and actual applications | Include automatic eligibility-data handling, actual notice or waiver processing and exceptions. Separately include application intake from documented paper or online channels and actual handling. A candidate automatic match or programme notice may lead to an application. Where a switch occurs, link both actual activities to the same episode without adding a product. Exclude independently generated tax records, pre-intake applicant effort and general outreach. | oas-act-canada, service-canada-oas-apply, esdc-oas-phase1 |
| assess_and_prepare | entitlement check and approved basic payment preparation | Include documented provider eligibility, review, correction and authorisation work through the first basic pension payment preparation. Separate actual automated and staff-assisted resource activities. Include decision communication only if it occurred as part of the defined case. Exclude later benefit servicing, appeal services and unrelated review. | oas-act-canada, service-canada-oas-after-apply, esdc-oas-phase1 |
| successful_dispatch_gate | actual first electronic payment or physical cheque | Include actual provider and commissioned issuance activities for the first valid basic payment. Match a confirmed executed release status on the appropriate electronic rail, or an official released and dispatched cheque with reconciled valid status. Require more than a scheduled or generated transaction. Where a failed or superseded initial attempt leaves no valid payment, retain the work and count the first valid attempt when evidenced. No proof of private receipt is inferred from the executed record. | oas-act-canada, service-canada-oas-receiving, esdc-results-2025-26 |
| separate_schemes_and_support | shared payments platform, office and supplier support | Trace basic OAS separately from GIS and other scheduled or co-issued amounts. When one transaction contains different components, match the basic entitlement output once and assign actual processing at the shared workflow boundary. Distinguish direct workload from system or supplier coverage already modeled. Exclude payment value and recipient downstream activity. | esdc-oas-phase1, esdc-results-2025-26, eu-pef-2021, itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| enrolment_intake | Basic OAS authorised data or application intake | required | Evidence of programme intake and actual processing route | Link actual initial and any rerouted work to one new entitlement episode | One internal linked intake case for the continuing episode |
| entitlement_review | Service Canada eligibility decision and payment preparation | required | Actual decision work and an eligible new basic entitlement | Observe available case handling, required administrative checks, decision and actual communication | One recorded authorised basic-pension decision ready for payment |
| initial_payment | First basic OAS payment execution | required | Actual reconciled valid first basic pension payment for the eligible episode | Match initial authorisation, real payment activity and executed status | One first successfully executed Service Canada basic OAS pension payment administration |
| shared_resources | Shared physical, digital and operational support | required | Authority or provider resources demonstrably supporting eligible activities | Account for shared office and platform resources, physical documents, equipment and separate waste | Attributable physical exchanges per valid first basic pension payment |

The internal record exchanges trace case progression and do not represent additional market services. Physical exchange cards apply where case or cohort records identify real usage and an appropriate technology or service. Document other material measured exchanges individually.

### Process: Basic OAS authorised data or application intake (`enrolment_intake`)

#### Outputs

##### Product flows

###### Linked OAS intake record (`linked_oas_intake_record`)

Transfer the continuing episode’s intake and any documented earlier attempts or route switches under the same case key.

- Selected flow: Linked OAS intake record
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_intake` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake`
- Sources: `oas-act-canada`, `service-canada-oas-apply`, `esdc-oas-phase1`

### Process: Service Canada eligibility decision and payment preparation (`entitlement_review`)

#### Inputs

##### Product flows

###### Linked OAS intake record (`decision_intake_input`)

Match the internal record and any actual earlier activity to the same decision with no additional market service.

- Selected flow: Linked OAS intake record
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_intake` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake`
- Sources: `oas-act-canada`, `service-canada-oas-apply`, `esdc-oas-phase1`

###### Uncoated office copy paper (`actual_notice_copy_paper`)

Measure paper actually used for in-scope notices and records. Distinguish copy paper from cheque stock and paper already represented in supplier profiles. Use the specified at-plant supply flow for verified uncoated copy stock measured in kg. Account for delivery beyond the plant once when needed. Record other grades separately.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity calculated from `cp_mail` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_mail`
- Sources: `service-canada-oas-after-apply`, `eu-pef-2021`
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

###### Authorised basic OAS entitlement decision record (`basic_oas_decision_record`)

Transfer the authorised first-payment preparation record after eligibility handling. The decision alone does not establish a completed payment.

- Selected flow: Authorised basic OAS entitlement decision record
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_decision` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_decision`
- Sources: `oas-act-canada`, `service-canada-oas-after-apply`

### Process: First basic OAS payment execution (`initial_payment`)

#### Inputs

##### Product flows

###### Authorised basic OAS entitlement decision record (`first_payment_decision_input`)

Match the original authorisation to the actual release and distinguish scheduled, attempted, failed and valid execution.

- Selected flow: Authorised basic OAS entitlement decision record
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_decision` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_decision`
- Sources: `oas-act-canada`, `service-canada-oas-receiving`

###### Electronic funds transfer processing service (`actual_transfer_processing`)

Apply to actual documented processing. Measure attributable uses on the matched provider boundary and do not use transferred value or duplicate constituents of a full provider profile.

- Selected flow: Electronic funds transfer processing service
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_payment` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_payment`
- Sources: `service-canada-oas-receiving`, `eu-pef-2021`

###### Paper cheque form (`actual_paper_cheque_form`)

Record actual cheque forms only where physical cheques are used. Distinguish valid and spoiled forms, match their supply profile and exclude duplicate paper accounting.

- Selected flow: Paper cheque form
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_mail` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_mail`
- Sources: `service-canada-oas-receiving`, `eu-pef-2021`

#### Outputs

##### Product flows

###### First successfully executed Service Canada basic OAS pension payment administration (`first_basic_oas_payment`)

Count a verified first executed basic-pension service once per new entitlement lineage. Reconcile provisional, duplicate and reversed statuses first.

- Selected flow: First successfully executed Service Canada basic OAS pension payment administration
- Flow property / unit: Count / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_payment`
- Sources: `oas-act-canada`, `service-canada-oas-receiving`, `esdc-results-2025-26`

### Process: Shared physical, digital and operational support (`shared_resources`)

#### Inputs

##### Product flows

###### Paper letter envelope (`scoped_letter_envelope`)

Record actual envelope stock used for a documented in-scope decision notice or cheque. Exclude manufacture already included in a mail profile.

- Selected flow: Paper letter envelope
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_mail` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_mail`
- Sources: `service-canada-oas-after-apply`, `service-canada-oas-receiving`, `eu-pef-2021`

###### Letter postal delivery service (`documented_letter_dispatch`)

Use recorded dispatched letters and match actual services, printed contents and transport coverage. Automatic enrolment alone provides no proof of a particular letter dispatch.

- Selected flow: Letter postal delivery service
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_mail` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_mail`
- Sources: `service-canada-oas-after-apply`, `service-canada-oas-receiving`, `eu-pef-2021`

###### Administrative office grid electricity (`oas_office_grid_electricity`)

Use directly measured or physically attributed actual office electricity. Verify other programme use and any contracted premises or endpoint coverage.

- Selected flow: Administrative office grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity calculated from `cp_premises` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_premises`
- Sources: `eu-pef-2021`
- Range: Allocated quantity against the reconciled parent meter
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Electricity assigned to basic OAS intake and case service using observed covered office work kWh divided by the positive residual kWh of the common office electricity meter serving basic OAS and other users. Subtract all separately assigned draws on that same parent meter and period first. Preserve the other compatible shares and the unassigned quantity and close the residual balance within measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Potable tap water for office operation (`oas_office_water`)

Use verified office water associated with the actual workload. For shared supply use a compatible observed driver and exclude overlapping facilities profiles.

- Selected flow: Potable tap water for office operation
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity calculated from `cp_premises` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_premises`
- Sources: `eu-pef-2021`
- Range: Allocated quantity against the reconciled parent meter
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m3/m3
  - Basis: Potable water assigned to eligible basic OAS office work m3 divided by the positive residual m3 of the common office potable water meter serving the covered workplace. Subtract all separately assigned draws on that same parent meter and period first. Preserve the other compatible shares and the unassigned quantity and close the residual balance within measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Data centre grid electricity (`oas_processing_host_energy`)

Measure or allocate host electricity for actual intake, casework or payments using compatible all-user drivers. Exclude power already covered by any whole managed service profile.

- Selected flow: Data centre grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity calculated from `cp_digital` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `itu-l1410-2024`, `eu-pef-2021`
- Range: Allocated quantity against the reconciled parent meter
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Host electricity assigned to basic OAS intake, casework or first payment on the documented pool kWh divided by the positive residual kWh of the common host electricity meter covering actual OAS and other workloads. Subtract all separately assigned draws on that same parent meter and period first. Preserve the other compatible shares and the unassigned quantity and close the residual balance within measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `itu-l1410-2024`

###### Packet data transmission service (`oas_measured_network_service`)

Measure actual aggregate case-linked transfer. Use one matching network profile or its constituent exchanges and exclude overlapping platform and payment provider coverage.

- Selected flow: Packet data transmission service
- Flow property / unit: Data volume / GB
- Amount rule: Attributable quantity calculated from `cp_digital` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `itu-l1410-2024`, `eu-pef-2021`

###### Notebook computer (`oas_notebook_asset`)

Attribute actually used endpoint equipment by compatible case and lifetime service-hours. Reconcile manufacture, replacement and retirement with the applicable supplier scope.

- Selected flow: Notebook computer
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`, `eu-pef-2021`

###### Office building (`oas_premises_asset`)

Attribute the administrative building non-operating inventory using case and whole lifetime compatible area-hours. Exclude embodied effects already included in an in-scope rental profile.

- Selected flow: Office building
- Flow property / unit: Area / m2
- Amount rule: Attributable quantity calculated from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`

###### Rack-mounted compute server (`oas_server_capital`)

Include an actual attributable server only where relevant provider scope and compatible lifetime service hours are documented. Exclude already covered capital from managed platform or payment service instances.

- Selected flow: Rack-mounted compute server
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`, `eu-pef-2021`

#### Outputs

##### Waste flows

###### Segregated waste office paper (`oas_waste_office_paper`)

Measure actual in-scope discarded paper and match verified treatment. Keep archived records, mailed instruments and later generic document destruction separate.

- Selected flow: Segregated waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity calculated from `cp_mail` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_mail`
- Sources: `eu-pef-2021`
- Range: Provisional mass per verified plain office sheet
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00422
  - Upper: 0.00604
  - Unit: kg/sheet
  - Basis: Per dry whole-sheet equivalent of identified plain office stock in the recorded discard stream. Use actual tared weight for mixed grades, altered moisture, attachments or other material, and verify the receiving route separately. The provisional conversion multiplies 0.2159 × 0.2794 m by 70–100 g/m².
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| stratify_actual_routes | intake, decision and payment routes | Keep automatic intake, online application and paper or staff-assisted work identifiable, with exception and route-switch activities attached to the same episode. Measure actual provider-side physical work. Report the payment channel separately because electronic intake and electronic payment need not occur together. | esdc-oas-phase1, service-canada-oas-apply, service-canada-oas-receiving |
| compatible_all_use | provider and whole-platform operating pools | Directly assign observed dedicated workload and exchanges before sharing a residual. Match compatible physical usage and its total for all beneficiaries, including recurring OAS, GIS, CPP, refused or deferred cases, other workloads and actual failed or returned transaction work that used the same pool. Disclose unresolved and open work and carry linked cross-period work once. Avoid dividing shared resources by first-payment count before assigning the specific share. | esdc-results-2025-26, eu-pef-2021, itu-l1410-2024 |
| split_combined_transactions | co-issued or shared payment scope | Keep the basic pension episode identifiable even when a transfer is bundled with other benefits or arrears. Assign direct work and any common transaction service once by a documented physical driver on the actual provider boundary. No allocation by transfer value. If no reliable separation or matching pool basis exists, preserve the unresolved balance and disclose it. | esdc-oas-phase1, oas-act-canada, eu-pef-2021 |
| matching_lifetime_and_suppliers | equipment, buildings and contracted activities | Use case workload over compatible whole-life use for active equipment and assigned office floor-area-hours over the usable lifetime floor-area-hours for buildings. For a payment, postal or platform service with contractual coverage, account its verified whole boundary or constituent exchanges once. Document uncertainties in longevity, provider coverage and attribution. | eu-pef-2021, itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake | enrolment_intake | intermediate | Case register | De-identified episode key, dated route and statuses, actual staff or system activity | Link authorised automatic data intake or actual application arrival to one episode. Record repeated channels, route switches and staff minutes or actually measured compatible system usage at each touchpoint. | item | Each observed case event | Initial intake through transfer to review | All relevant intake work or systems | per reference flow | Route, key and interval match, including incomplete work |
| cp_decision | entitlement_review | intermediate | Determination register | Basic component, waiver or application decision, effective entitlement and actual task workload | Check the custodian's completed determination against the episode and capture actual work for review, interruptions and duplicate checks. Document distinguishable programme components and the real letter path when used. | item | Each decision and actual reviewed episode | Review receipt to decision and first-payment handoff | Decision teams and shared processing where evidenced | per reference flow | Actual status, dates and component lineage |
| cp_payment | initial_payment | reference output and attributable processing | Reconciled payment event records | Episode key, basic component, medium, dated execution, original and replacement statuses, physical processing driver | Require actual valid electronic execution in the competent ledger or issuance plus actual handoff of a valid physical cheque to dispatch. Reconcile failed, undelivered, cancelled, returned and replacement attempts on the same key. Count the earliest validated event once and capture distinct contracted or in-house work without duplicate coverage. | item | Event and cohort close or reconciliation update | Valid gate or unresolved monitoring at close | Service Canada and actually involved payment providers | per reference flow | Validated component release and route evidence without private identifiers |
| cp_mail | shared_resources | physical mail inputs and waste | Materials, dispatch and waste logs | Actual print stock, envelopes, cheque forms, dispatches, mass and disposal profile | Tag actual use to its benefit episode or staff work, reconcile materials against stock and weighed waste. Track actual dispatch separately and use coverage-matched supplier or mass, distance and mode evidence only when genuinely documented. | kg or item by row | Transaction or measured service period | Actual linked work or batch to valid first release | Actual offices, print or dispatch provider and waste treatment boundary | per reference flow | Reconciled stock, delivery records and supplier scope overlap check |
| cp_premises | shared_resources | office energy and water | Facility meters and occupancy logs | Same-window kWh and m3, office heat and scope where measured, total and eligible physical driver | Isolate the matching provider and meter boundary, allocate by metered zone or supported occupied area-hours and activity drivers, and reconcile users of workspaces even when their case gives no output. | kWh or m3 by row | Representative matched office meter and occupation period | Actual case work in same-window shared operations | Verified facility zones of actual providers | per reference flow | Meter readings, facility use scope and complete users |
| cp_digital | shared_resources | hosting resource and network service | Physical meter or provider usage logs | kWh, validated storage or compute activity, bytes and full matched user pool | Obtain actual measured hosting electricity and supplier coverage. Allocate separately by compatible measured resource usage with all tenants, including exceptions. Convert measured bytes to decimal GB by dividing by 1000000000. Use representative network profile matched to actual service. | kWh or GB by row | Measured period matched to case activity | Actual computing and transmission intervals | Distinct hosting and network service providers | per reference flow | Same-window telemetry, scope and route identity, all-use evidence |
| cp_assets | shared_resources | attributable asset service | Asset and lifetime use register | Actual asset quantity, supported service life and matched case and total uses, supplier overlap | Tag actual asset use to compatible service-hours or occupied area-hours and all users across full life. Use records, maintenance history or measurable capacity schedules as evidenced. Keep uncertain asset service and bundled inventory explicit. | item or m2 by row | Lifecycle and actual usage window | Asset life with scoped case work | Actual provider property and covered equipment | per reference flow | Asset and lifetime use traceability and documented exclusions |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| first_basic_count | eligible basic payment count | N counts unique new basic OAS episodes with an authorised decision or applicable waiver, valid executed first basic payment trace, and linked route records. Exclude invalid or duplicate attempts and any known voided or returned initial issue. If later evidence invalidates an already counted release, reconcile the original period and use the earliest verified valid payment. | cp_intake, cp_decision and cp_payment with matched decision and execution status and time precision | verified unique eligible first payments N | oas-act-canada, service-canada-oas-receiving, esdc-results-2025-26 |
| remaining_pool_share | physical or supplier operating pool k | A_case,k = Q_k × x_case,k / X_all,k. First detach direct exchange quantities and matching activity drivers. X represents positive observed compatible use across all beneficiaries of the remaining pool, including non-output or out-of-scope cases. Match supplier and time boundaries. Keep an unresolved pool balance if the driver is incompatible or missing. | cp_premises, cp_digital and cp_payment operating and supplier total with matched activity shares | attributed kWh, GB or actual service quantity | eu-pef-2021, itu-l1410-2024 |
| paper_exchange | measured physical letters and cheques | Use actual material weighing or actual sheet count × measured sheet area in m2 × supported grammage in g/m2 divided by 1000. Measure envelopes and distinct printed instruments individually and reconcile retained paper, stock and collected waste. | cp_mail, actual print materials and dispatch evidence | actual paper use and attributed mail exchange | eu-pef-2021, service-canada-oas-receiving |
| case_asset_share | relevant institutional capital | C_case = C_asset × U_case / U_life. Use total measured or supported case and lifetime use on a compatible unit and scope with U_life greater than zero. Charge equipment already covered by an administered service only there. | cp_assets physical asset coverage and documented compatible life-use evidence | Physical asset quantity per studied case | eu-pef-2021, itu-l1410-2024 |
| one_time_cohort_normalization | actual in-scope monitored resources | Sum distinct actual and allocated physical inputs and outputs over the same eligible completion cohort and divide once by N when positive. N = 0 permits reporting absolute workload only. Preserve non-award and voided or unresolved activities outside the eligible count and maintain continuing case balances. | linked provider and case inventory and matched executed cohort | physical row unit per eligible first payment administration | esdc-results-2025-26, eu-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| verify_valid_component | eligibility, basic pension and first execution | Match the new eligible episode to the actual route and first reconciled valid basic-pension release. Robustly distinguish the surrounding government benefit and subsequent payment records. Do not use publicly reported overall measures for person-level confirmation. | De-identified intake and decision and payment evidence with exact component, dated status and event linkage |
| physical_channel_evidence | manual and digital work and actual payment medium | Record actual workflow combinations and supplier boundaries. An enrolment notice, payment schedule, statement of programme process or preparation record cannot prove a successful payment or its physical resource quantities. | Source processing record or aggregate verified activity, supplier invoices or usage without private data |
| reconciled_user_pools | operational resources and capital | Verify complete same-basis users, route and episode linkage, cycle windows and any failed/uncertain work. Identify evidence precision, uncertainty, embedded supply boundaries and missing physical quantities. | All-usage audit and representative capital life evidence with programme tagging and reconciliation |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| qualifying_basic_service | reference product | Reject an output without evidence linking a new eligible basic pension episode to a first successful payment on the actual route. Count the basic entitlement once when a payment includes other components. Reject counting a notice, approval, invalid transaction, recurring instalment, duplicate release or reversal without valid reissue as an output. | oas-act-canada, service-canada-oas-after-apply, service-canada-oas-receiving |
| measured_not_monetary | physical inventory and public context | Reject inventory quantities without route-matched, physically evidenced supplier or process data, or that use benefit amounts, prices or reported first-month service performance as physical proxies. Keep other programmes and personal identifiers outside the public inventory. | service-canada-oas-receiving, esdc-results-2025-26, eu-pef-2021 |
| complete_use_basis | pool and per-item footprint | Reject a per-item result without positive N, an all-user physical driver or reconciled non-output and unassigned balances. Reject overlapping government and supplier stages counted more than once. | eu-pef-2021, itu-l1410-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use the per-payment inventory as an administrative input to a broader study of new basic OAS pensions, or compare verified Service Canada first-payment cohorts with equivalent case routes and provider coverage. |
| allowed_use | Model measured new basic OAS entitlement processing through first valid payment execution within stated federal and temporal boundaries. |
| excluded_use | Benefit size or timing advice, social entitlement eligibility prediction, recurring pension delivery, other programmes or monetary transfer footprint. |
| required_metadata | Non-sensitive episode lineage, programme and rules, intake route and decision status and payment evidence, provider and cohort boundaries, actual physical and supplier coverage. |
| required_quality_disclosure | Case-route uncertainty and changes over periods, failed or unresolved events, scoped allocations, capital assumptions and overlap or omission. |
| update_trigger | Changes in statutory process, delivery service architecture, initial effective payment evidence or data, technology and physical allocation. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc-3-2025 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | UNSD CPC 3.0 explanatory notes, pp. 497–498, public administrative coverage of subclass 91320. |
| oas-act-canada | standard | https://laws-lois.justice.gc.ca/eng/acts/O-9/FullText.html | Old Age Security Act, Part I, sections 5 and 8, waiver of application and commencement of payment. |
| service-canada-oas-apply | official_guidance | https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/apply.html | Service Canada guidance on automatic enrolment and actual online or paper application routes. |
| service-canada-oas-after-apply | official_guidance | https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/after-apply.html | Application processing and decision notice contents, including an initial planned date. |
| service-canada-oas-receiving | official_guidance | https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/while-receiving.html | Receiving your pension, including direct deposit and cheque administrative modes. |
| esdc-results-2025-26 | official_guidance | https://www.canada.ca/en/employment-social-development/corporate/reports/departmental-results/2025-2026.html | FY2025–26 actual basic OAS first-entitlement-month payment service indicator and its reporting limits. |
| esdc-oas-phase1 | official_guidance | https://www.canada.ca/en/employment-social-development/corporate/reports/evaluations/oas-program-phase-01.html | Phase 1 evaluation sections 6.1–6.2 and Table 5, separate historical enrolment and application routes and late-application timing. |
| eu-pef-2021 | method_factor | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Annex I sections 4.4.3, 4.4.4 and 4.5, physical logistics, capital scope and allocation criteria. |
| itu-l1410-2024 | standard | https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ITU-T L.1410 sections 7.1.5, 7.2.3.5 and 7.3.3.9, ICT service, usage and life allocation. |
