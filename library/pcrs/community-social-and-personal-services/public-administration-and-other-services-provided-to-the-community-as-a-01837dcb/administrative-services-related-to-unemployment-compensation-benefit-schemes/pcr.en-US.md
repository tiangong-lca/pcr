---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-unemployment-compensation-benefit-schemes
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# California regular state unemployment insurance first-payment administration

## 1. Scope and Applicability

This PCR covers California Employment Development Department (EDD) administration of one regular state unemployment insurance (UI) claim through actual issuance of the first positive claimant payment for the first compensable week of a benefit year. Start at first official EDD receipt of the linked claim. Include actual intake, review, necessary notices and fact-finding, first relevant weekly certification, determination, authorization and issuance. Model EDD and documented commissioned administrative providers only. Separate a verified release into the selected electronic payment channel or actual dispatch by mailed check from a pending instruction, an adjudication, a printed check or a scheduled batch.

Use the ETA 9050 first-compensable-week logic to identify the reference week. The first week paid may be a continued week when the first compensable week was never paid. California normally requires an unpaid waiting week, which may be certified in the same submission as a payable week. A denial, appeal, delayed issuance, combined week batch or reopened claim does not change the case key. If a reversal makes the reference week payable and its first positive issuance is verified, attribute actual linked EDD pre-issue rework to that case. Document genuine full offsets, intercepts and other cases recognized in broader reporting separately. A full offset or intercepted amount with no positive release to the claimant contributes zero output under this PCR.

The May 2026 EDD UI Fund forecast, PDF page 7 Table 2, reports 1,014,774 First Payments for calendar 2024. New Claims and Weeks Compensated are distinct rows, and the table's footnote (a) qualifies New Claims. Neither the Table 2 aggregate nor newer entries establish this narrower positive-payment population, a headcount, claimant route mix or physical administrative quantities. The federal handbook defines reporting logic and the EDD Step 5 and Step 6 guides describe the certification and payment choices documented in their own edition. Combine them with actual case records only for the study period and applicable route.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-unemployment-compensation-benefit-schemes |
| classification_refs | CPC 3.0 91330 Administrative services related to unemployment compensation benefit schemes (narrower scope) |
| covered_products | California EDD regular state-law UI administration through first qualifying positive issuance for the first compensable week |
| excluded_products | UCFE, UCX, federally defined extended or disaster programmes, Work Sharing, training or career services, eligibility-only cases, disability and Paid Family Leave, independent appeals tribunals, continuing payments, reissues, consumer banking and the cash transfer amount |
| representative_product | California regular state unemployment insurance first positive payment administration for the first compensable week |
| production_route | EDD case intake and notices, certification and weekly determination, authorized claimant payment execution and contemporaneous issuance evidence |
| market_state | Regular public UI first-payment administration completed at evidenced positive issuance |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Administer a California regular state UI case and issue its first positive claimant payment for the first compensable week |
| How much | One distinct eligible claimant benefit-year case with linked first qualifying positive issuance |
| How well | Verify state programme, benefit-year lineage, earliest compensable week under currently applicable case evidence, first positive amount released for that week, and executed issuance by observed route |
| How long or cycle | First official claim receipt through actual first qualifying issuance and creation of its contemporaneous execution record |
| reference_flow_link | `first_regular_ui_payment_issue` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | California regular state unemployment insurance first positive payment administration for the first compensable week |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | California regular state UI programme and case stratum; deidentified claimant benefit-year key; linked official initial claim and applicable certification; documented waiting-week and earliest compensable-week status; linked authorization and positive release status for that week; actual release channel and execution date; batch and offset and delayed or corrected issuance status as applicable; declared cohort and claim stage coverage; actual provider stages and allocation completeness |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| benefit_year_first_issue | One qualifying first payment | Unique claimant benefit-year case count | item | Count at actual first positive issue for the supported first compensable week, once per distinct eligible benefit-year case. Claim receipt, electronic or paper certification, a determination, an unpaid waiting week, an issue attempt that never executed, a full offset with no positive issue and a later continued payment do not add to the count. |
| linked_payment_weeks | Combined or delayed issuance evidence | Linked benefit week and issue event | item | Use the actual week-ending period identified in the case and match the positive release to that week. Separate the date of collection, determination, issue and check dispatch. A combined release spanning multiple weeks is one output when it includes the case's genuine first qualifying issuance. Never count each week, notice, correction or electronic settlement entry as an administrative product. |
| physical_workload_basis | Administrative execution and resources | Observed physical quantities and stage-specific workloads | row unit | Use real case-linked task counts or active time, paper and mail item counts, facility meter or area-time, provider workload and asset stages. The qualifying net positive status is gate evidence. Payment dollars, benefit amount or claimant waiting duration are not physical exchanges or attribution bases. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | First linked official EDD receipt of a regular California UI application starting the declared benefit-year case. |
| starting_condition_role | Starts actual government programme work. Initial claimant preparation and an employer's operations are support evidence external to the represented producer. |
| product_classification_scope | Public administration under CPC 3.0 91330. Use the narrower California regular state UI initial issuance scope. Separate other unemployment programmes, welfare (93530), sickness or temporary disablement (91310) and private administration. |
| recursive_input_rule | Carry the verified claim dossier and approved first-week payable instruction as internally matched records. Reuse only actual foreground and separately supplied disjoint support for the documented programme and release period. |
| upstream_dataset_requirement | Use applicable region and period for office energy, observed certification and issuance channels, document media, carrier, ICT and equipment services. Check supplied service boundaries before adding included functionality or energy again. |
| disclosure | Disclose programme, claim stratum, actual case gates, date and mode categories, physical pools and limits with deidentified records. No claimant, employment, account, address, raw payment records or internal systems access data in published inventory. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| intake_and_weekly_decision | Case intake, certification and decision | Include actual EDD receipt and record linkage, monetary and nonmonetary checks, relevant weekly certification, actual claimant or employer contact on EDD's side, case notices and adjudication needed for this first issue. Do not assume all channels or fact-finding occur, and exclude unrelated employer or household operations, training, career and independent appeals services. | eta-claimant-status, edd-ui-certify, eta-handbook-9050 |
| eligibility_and_population | Programme and claimant benefit-year stratum | Restrict to ordinary California state-law UI. Keep intrastate and interstate administration separate when actually included and supported as California benefit liability. Preserve new, additional and transitional statuses as applicable without duplicating the same benefit year. Exclude Work Sharing, UCFE, UCX, other federal or temporary programmes, disability and family leave. Do not read Table 2 footnote (a) as the First Payments population. | unsd-cpc3-2025, eta-handbook-9050, edd-ui-fund-may2026 |
| actual_release_gate | Positive issue and cut-off | Include route-specific EDD processing, recorded authorized provider handoff and first electronic release or actual check dispatch for the supported week. Keep mere authorization, printed but unsent checks and pre-release failures open. Support a late first issue on the same case if the same week is restored or verified. Claimant bank use, withdrawal, delivery monitoring after issue, subsequent corrections or recovery, reissue after valid release and later benefit administration are outside. | eta-handbook-9050, edd-ui-first-payment, eta-claimant-status |
| provider_only_resources | In-gate physical support and payment amount | Include only documented in-gate staff-side communication, authorized payment execution, provider and office support against actual work. Model disjoint supplier service stages where supported. Do not include grant-equivalent dollars, wages, tax collections, personal repeated withdrawals or unrelated fund management as foreground physical quantities. | edd-ui-fund-may2026, edd-ui-first-payment, eu-pef-2021, itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| receive_ui_claim | Official regular UI claim intake and case linkage | required | Actual EDD receipt tied to a California regular state UI benefit-year claim | Register initial claim and verified lineage and link administrative intake work | One linked UI claim dossier |
| certify_and_determine_ui | First compensable week certification and payment decision | required | Claim and related certification with validated programme and week statuses | Check eligibility, actual notices and first-week contribution and authorize supported positive release | One authorized first-week payable instruction dossier |
| execute_first_ui_issue | First documented actual EDD benefit payment issuance | required | Actual verified route and positive release execution for the first compensable week | Verify weekly linkage, execute or receive issuance evidence and distinguish first release from duplicates | One qualifying first issuance |
| first_ui_issue_support | Measured casework, provider and administrative office support | required | Actual attributable workload with known stage and boundary before or at first complete issuance | Assign disjoint physical flows for actual documentation, mailing, issuance, office and ICT | Attributable physical resources per reference issue |

Match the two internal dossier transfers to the same case lineage and applicable version and eliminate them upon consolidation. Use conditional rows only for the actual route. Keep check stock and dispatch, electronic execution, activity and asset stages disjoint.

### Process: Official regular UI claim intake and case linkage (`receive_ui_claim`)

#### Inputs

#### Outputs

##### Product flows

###### Linked regular state UI claim dossier (`linked_regular_ui_claim`)

Pass the verified benefit-year lineage and actual original intake forward once. Additional case documents are revisions in the same case.

- Selected flow: Linked regular state UI claim dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_intake` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake`
- Sources: `eta-claimant-status`, `edd-ui-certify`

### Process: First compensable week certification and payment decision (`certify_and_determine_ui`)

#### Inputs

##### Product flows

###### Linked regular state UI claim dossier (`received_regular_ui_claim`)

Match the original masked docket and version with intake output and do not count a duplicated submission.

- Selected flow: Linked regular state UI claim dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_intake` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake`
- Sources: `eta-claimant-status`, `edd-ui-certify`

#### Outputs

##### Product flows

###### Authorized first compensable week payment instruction dossier (`authorized_first_week_instruction`)

Link the applicable certifications, waiting status, decision and approval that govern this case's first positive issue, whenever verified.

- Selected flow: Authorized first compensable week payment instruction dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_cert` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cert`
- Sources: `eta-handbook-9050`, `edd-ui-certify`

### Process: First documented actual EDD benefit payment issuance (`execute_first_ui_issue`)

#### Inputs

##### Product flows

###### Authorized first compensable week payment instruction dossier (`received_first_week_instruction`)

Match this internal input to the same approval and reference benefit week. A correction before release replaces the prior instruction without counting a new case.

- Selected flow: Authorized first compensable week payment instruction dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_cert` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cert`
- Sources: `eta-handbook-9050`, `edd-ui-certify`

#### Outputs

##### Product flows

###### California regular state unemployment insurance first positive payment administration for the first compensable week (`first_regular_ui_payment_issue`)

The administrative reference records the first qualifying positive payment actually issued for the first compensable week by EDD or its authorized provider. Count once per verified benefit-year case. The payment amount is admissible gate evidence only.

- Selected flow: California regular state unemployment insurance first positive payment administration for the first compensable week
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_issue`
- Sources: `eta-handbook-9050`, `edd-ui-first-payment`, `edd-ui-fund-may2026`

### Process: Measured casework, provider and administrative office support (`first_ui_issue_support`)

#### Inputs

##### Product flows

###### Commissioned direct-deposit issuance transaction (`first_issue_direct_deposit_service`)

Measure actual paid-route transactions or measured work for EDD's commissioned direct deposit issuance. Count service delivery only to the agreed issuance stage and distinguish operations after release.

- Selected flow: Commissioned direct-deposit issuance transaction
- Flow property / unit: Number of items / transaction
- Amount rule: Attributable quantity from `cp_rail` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_rail`
- Sources: `edd-ui-first-payment`, `eu-pef-2021`

###### Commissioned prepaid card credit transaction (`first_issue_debit_credit_service`)

Use only when the actual first payment uses the prepaid card rail and case-linked credit administration can be identified. A card mailed as program stock or a personal replacement is a different event.

- Selected flow: Commissioned prepaid card credit transaction
- Flow property / unit: Number of items / transaction
- Amount rule: Attributable quantity from `cp_rail` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_rail`
- Sources: `edd-ui-first-payment`, `eu-pef-2021`

###### Uncoated letter-size office paper for claim notices (`notice_office_paper`)

Record actual sheet issues, print runs or usable direct counts for in-gate paper notices and forms. Include actual misprints in the material balance.

- Selected flow: Uncoated letter-size office paper for claim notices
- Flow property / unit: Number of items / sheet
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `edd-ui-certify`, `eu-pef-2021`

###### Blank check form stock (`issued_check_stock`)

Measure actually consumed check stock or disjoint provider-supplied forms on the check route. Keep void stock in material reconciliation without creating an issued payment case.

- Selected flow: Blank check form stock
- Flow property / unit: Number of items / sheet
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `edd-ui-first-payment`, `eu-pef-2021`

###### Paper mailing envelope (`case_postage_envelope`)

Use actual envelopes for administrative notices, documented claimant response materials furnished by EDD or issued checks. Distinguish EDD-supplied envelopes from a mail supplier bundle.

- Selected flow: Paper mailing envelope
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `edd-ui-certify`, `edd-ui-first-payment`, `eu-pef-2021`

###### Black dry toner used for printed notices or checks (`admin_printer_toner`)

Attribute actual consumed toner using measured stock change or device data and comparable printed use. Do not include a supplier's consumables a second time.

- Selected flow: Black dry toner used for printed notices or checks
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `edd-ui-certify`, `eu-pef-2021`
- Range: Provisional dry black toner per monochrome impression
  - Range role: Default estimate (`default_estimate`)
  - Lower: 2e-05
  - Upper: 0.0002
  - Unit: kg/impression
  - Basis: Per actually printed side of standard monochrome office text near rated cartridge coverage. The provisional calculation divides 60–200 g net dry toner by 1,000–3,000 printed sides. Check net consumable and actual yields for the device and exclude cartridge housing. Observe reprints separately from delivered pages.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Actual administrative letter dispatch service (`notice_letter_dispatch`)

Measure actual pre-issue case letters or first check dispatch events, excluding later case mail and downstream track-and-collect activities. Match independent service units with supplier coverage.

- Selected flow: Actual administrative letter dispatch service
- Flow property / unit: Number of items / dispatch
- Amount rule: Attributable quantity from `cp_post` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_post`
- Sources: `edd-ui-certify`, `edd-ui-first-payment`, `eu-pef-2021`

###### Outsourced document scanning (`admin_record_scan`)

Use actual distinct delivered scan pages for case intake or certification where externally performed. Exclude internally processed pages already included in another quantity.

- Selected flow: Outsourced document scanning
- Flow property / unit: Number of pages / page
- Amount rule: Attributable quantity from `cp_post` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_post`
- Sources: `edd-ui-certify`, `eta-claimant-status`, `eu-pef-2021`

###### Metered grid electricity for case administration (`edd_admin_grid_electricity`)

Use actual observed EDD administrative meter load or evidenced physical workload share over the relevant period. Provider-bundled energy is excluded from the office meter share.

- Selected flow: Metered grid electricity for case administration
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity from `cp_facility` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_facility`
- Sources: `eu-pef-2021`, `itu-l1410-2024`
- Range: Allocated quantity against the reconciled parent meter
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Office electricity assigned to verified eligible claim administration kWh divided by the positive residual kWh of the EDD office electricity meter matching the eligible first-issue cohort and other same-meter uses. Subtract all separately assigned draws on that same parent meter and period first. Preserve the other compatible shares and the unassigned quantity and close the residual balance within measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Hosted compute for actual claim and issuance records (`first_issue_case_hosted_compute`)

Model observed provider compute usage across eligible stages when external compute is distinct from the program or payment service. Declare included provider hardware and energy stages.

- Selected flow: Hosted compute for actual claim and issuance records
- Flow property / unit: Compute time / vCPU·h
- Amount rule: Attributable quantity from `cp_ict` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ict`
- Sources: `eta-claimant-status`, `itu-l1410-2024`
- Range: Hosted compute workload reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: vCPU·h/vCPU·h
  - Basis: Divide vCPU-hours logged for case work through EDD first regular UI payment issue by positive independently recorded all-user vCPU-hours on that same provider billing pool and interval, using the same execution or reservation definition for both. Exclude separately metered pools and reconcile all other workloads and the unassigned remainder.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `itu-l1410-2024`

###### Hosted case-record storage through issue (`first_issue_case_hosted_storage`)

Model the actual occupied storage capacity over in-gate elapsed time for claim, certification and issuance records. Do not include later retention.

- Selected flow: Hosted case-record storage through issue
- Flow property / unit: Storage-time / GB·h
- Amount rule: Attributable quantity from `cp_ict` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ict`
- Sources: `eta-claimant-status`, `itu-l1410-2024`

###### Fixed-network voice service for actual case contacts (`verification_voice_service`)

Attribute measured calls handled on the declared route for verification, certification or pre-issue checks. Do not assume phone use or count it as elapsed processing duration.

- Selected flow: Fixed-network voice service for actual case contacts
- Flow property / unit: Duration / min
- Amount rule: Attributable quantity from `cp_ict` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ict`
- Sources: `edd-ui-certify`, `itu-l1410-2024`

###### Office workstation used for actual claim casework (`ui_case_office_computer`)

Use validated in-scope physical workstation use against comparable complete useful-life activity, with disjoint production, maintenance and retirement treatment, as applicable.

- Selected flow: Office workstation used for actual claim casework
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`, `itu-l1410-2024`

###### Office laser printer used for case documents (`ui_cases_office_printer`)

Use actual case share of lifetime printer work and report when a provider already accounts for this asset. Printer hardware and toner are distinct.

- Selected flow: Office laser printer used for case documents
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`, `itu-l1410-2024`

###### Office fit-out used in claim administration (`ui_claim_office_fitout`)

Identify actual in-gate room occupancy and allocated relevant fit-out cycles against measured full-life area-time, with the same included stages as the recorded asset inventory.

- Selected flow: Office fit-out used in claim administration
- Flow property / unit: Area / m²
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`

#### Outputs

##### Waste flows

###### Discarded administrative paper sent to verified recycling (`ui_case_discarded_paper_recycling`)

Use actual discarded paper sent to a documented recycling recipient. Distinguish retained paper, paper otherwise treated and unresolved destinations. Do not assign the recycling result to unknown disposal.

- Selected flow: Discarded administrative paper sent to verified recycling
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `eu-pef-2021`
- Range: Provisional mass per verified plain office sheet
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00422
  - Upper: 0.00604
  - Unit: kg/sheet
  - Basis: Per dry whole-sheet equivalent of identified plain office stock in the recorded discard stream. Use actual tared weight for mixed grades, altered moisture, attachments or other material, and verify the receiving route separately. The provisional conversion multiplies 0.2159 × 0.2794 m by 70–100 g/m².
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Retired office workstation sent to documented electronics treatment (`ui_case_retired_office_workstation`)

Allocate measured retired hardware mass only when the specific asset's actual treatment boundary is not already included in a supplied stage.

- Selected flow: Retired office workstation sent to documented electronics treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`, `itu-l1410-2024`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| direct_case_and_route | Case-linked work and authorized handoff | Subdivide actual scope by EDD intake, week review, issue and commissioned provider role. Directly assign worked time, delivered documents, verified transaction events and observed material use where supported. A call, printed form, dispatch or provider execution reported by two parties enters once. Distinguish paper, digital and telephone cohorts when their physical profiles differ. | eta-claimant-status, edd-ui-certify, edd-ui-first-payment, eu-pef-2021 |
| physical_pool_causal_shares | Shared administrative and provider resources | Assign site, documentation, communications and ICT from distinct matched physical pools. Include all uses in the pool denominator, including other programmes, routes and pending cases plus idle/base loads with a documented physical attribution. Use active service workload, observed energy or occupied space-time when causal and comparable. An equivalent transaction driver requires verified comparability; payments, claimant receipt times and benefit dollars are not allocation factors. | eu-pef-2021, itu-l1410-2024 |
| no_output_casework_and_bridge | Eligible population, case versions and period bridge | Capture the actual administrative casework performed by EDD or its commissioned provider on claims within the same service population that were denied, abandoned, invalidated, fully offset or otherwise closed without payment. Assign comparable terminal no-output work to the same documented service population without crediting reference items. Keep still-open or incompletely adjudicated work in the work-in-progress bridge until its case closes or qualifies for recognition. A late first issue carries earlier traceable work once and remains tied to its original benefit-year key and actual issuance period. | eta-handbook-9050, edd-ui-fund-may2026, eu-pef-2021 |
| asset_and_provider_life | Full-use assets and declared ICT services | For each included asset stage, physically allocate measured case use over compatible complete useful-life use across all users and activity including non-UI, other benefit stages and idle use. Record actual disposal or documented decision to keep unknown. Do not use financing, asset value or common open hours when a causal physical driver is missing. Count separately covered production, replacements, maintenance and retirement only once across equipment, site and provider boundaries. | eu-pef-2021, itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake | receive_ui_claim | Official claim intake and case linkage | Deidentified intake and case ledger | Benefit-year key, programme and state liability layer, observed intake channel and date, signed or accepted record class, version, defective or repeated submissions, actual work/time | Match the original receipt and linked continuations, reinstatements and transitions. Distinguish no-output cases and actual administrative work. Measure attributable EDD-side tasks. | item; task-hour | Each evidenced event or comparable observation interval | Official first receipt through verified dossier handover | EDD or actual directed intake service | per reference flow | Official receipt, documented case linkage and observed work |
| cp_cert | certify_and_determine_ui | First relevant certification and payment decision | Certification, eligibility/authorization and casework ledger | Benefit-year and week key, actual channel and date, waiting status, monetary and nonmonetary checks, offset/denial and restored status, notices, authorization and timed real work | Determine the first compensable week using case evidence and applicable reporting rules. Distinguish payable and nonpayable weeks in combined certifications. Keep outside appeal decisions separate from EDD's own measured pre-issue rework. | item; task-hour; sheet; min | Each evidenced event or comparable observation interval | Verified receipt to original or revised applicable payment authorization | EDD certification and decision roles and actual determined partners | per reference flow | Traceable first-week determination, work and applicable authorization |
| cp_issue | execute_first_ui_issue | First actual positive claimant payment issue | Anonymous issuance ledger and executed route record | Benefit-year and week key, approved version, combined line items, actual positive claimant amount status, authorized branch and issuance date, rejection or void before release, repeat and reissue status | Match actual electronic release or check dispatch with approved first-week scope. Count the original eligible first event even if paid with several weeks. When a prior attempt never released, count the first verified executed release once and retain attributable earlier work. Anonymize all case evidence. | item; task-hour | Each evidenced event or comparable observation interval | Authorization through actual qualifying first issue | EDD and authorized issuing provider role through release | per reference flow | Case–week–issue match, actual route and nonduplicated proof |
| cp_rail | first_ui_issue_support | Commissioned payment execution activity | Masked provider execution and scope ledger | Executed route, attributable services and transactions, stage coverage, complete provider batch and shared physical pools | Use executed observable transactions or measured stage work for each appropriate branch. Distinguish provider service from public office work, subsequent consumer operations and authorizations never executed. | transaction; task-hour | Each evidenced event or comparable observation interval | Actual route activity through first executed issue | EDD-authorized paying service only | per reference flow | Actual branch and provider records with overlap and batch scope reconciliation |
| cp_media | first_ui_issue_support | Form, check stock, envelope and material disposal | Actual material stock, production, use and destination ledger | Paper type, actual sheets/counts or measured grammage/mass, check stock, envelopes, toner, retained and unused media, discarded mass/destination and provider stage | Reconcile physical stock and actual issue, damaged prints, retained copies and discarded paper. Recycling applies on evidence of actual outgoing recycling; keep other waste and unknown destinations separate. Do not infer printing per certification or payment. | sheet; item; kg | Each evidenced event or comparable observation interval | Actual in-gate media use and disjoint attributable treatment | EDD or separately documented print, fulfilment or disposal provider | per reference flow | Actual quantities, reconciliation and traceable destination |
| cp_post | first_ui_issue_support | Actual case letters, first check dispatch and scans | Dispatch and accepted document service records | Actual handed-over letter or check event, actual delivered scan pages, attributable case/doc class, service scope and included consumables | Reconcile EDD and supplier evidence once for each dispatch or delivered document service. Limit notices and first check dispatch to the covered window. Exclude later receipt, claimant travel and duplicate or routine post-gate mail. | dispatch; page | Each evidenced event or comparable observation interval | In-gate preparation through actual first issue | EDD plus actual carrier intake or scan provider scope | per reference flow | Verified dispatch or delivered pages and disjoint supplier bounds |
| cp_facility | first_ui_issue_support | Administrative electricity and spatial use | Meter and all-user physical activity record | Actual kWh, facility role/region/period, measured occupied area and hours or other appropriate active workload, complete related and other use and base load | Subdivide by metered role where supported. Apply physical causal shares within comparable periods for all uses and idle/base load. Avoid buying the same energy a second time via premises or ICT services. | kWh; m²·h; task-hour | Each evidenced event or comparable observation interval | Matching metered or documented use interval | Actual EDD and disjoint verified administrative facilities | per reference flow | Complete workloads and known supplier energy coverage |
| cp_ict | first_ui_issue_support | Hosted administration and actual communications | Measured government or provider workload records | Observed compute hours, occupied GB and elapsed hours, call minutes, programme role and period, full provider use and bundled energy/hardware | Attribute actual distinct work and compare against compatible all-user bases. Do not assume a particular installed system or per-case rate. Keep bundled electricity and hardware from being included again. | vCPU·h; GB·h; min | Each evidenced event or comparable observation interval | Active or occupied work through first issue | EDD and approved provider segments in their actual regions | per reference flow | Matched workload and evidenced service scope |
| cp_assets | first_ui_issue_support | Workstation, printer, fit-out and eventual treatment | Asset type, physical use and retirement evidence | Asset count or area, attributable use or prints or area-time, complete life and all co-users, actual manufacturing, replacements and treatment coverage, recorded retirement mass/destination | Use compatible full-life physical workloads by device or building stage. Include documented separate replacement or disposal and avoid stages already in a provider or premises dataset. Keep unknown use and disposal open. | item; m²; kg; use-hour; m²·h | Each evidenced event or comparable observation interval | Actual in-gate use with the complete useful-life basis for allocation | EDD or independently disclosed asset owner | per reference flow | Comparable full-life workload, stage and treatment proof |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_qualified_cases | Unique first qualifying benefit-year outputs | N = count of distinct eligible benefit-year case keys with the first verified actual positive claimant issue for the first compensable week in the declared issue cohort. Combine notices, certifications, weekly line records and payment dispatch under the same case. A chronologically earlier continued-week payment, waiting credit, full offset, duplicate or unsuccessful attempt gives no reference item. Never derive N from Table 2. | Verified programme and case key, first-week record, authorized actual release proof | Count of qualified original issuances, item | eta-handbook-9050, edd-ui-fund-may2026, edd-ui-first-payment |
| case_cohort_bridge | Physical in-period administrative quantities | For compatible activity scope and each unit, eligible closed-cohort work = opening attributable work in progress + current attributable measured work − closing attributable work in progress. Include actual EDD or commissioned-provider administrative work on terminal no-output cases from that same service population in the cohort numerator. Shift traceable early work to the later original qualifying closure once. State any incompleteness instead of assigning unrelated work or reusing previously allocated quantities. | Physical resources, pending opening/closing case lineage and terminal statuses | Reconciled programme-related quantities, by unit | eta-handbook-9050, eu-pef-2021 |
| physical_share | Distinct shared site or provider pool | Attributed quantity = pool quantity × attributable measured case workload / total compatible workload across all eligible and other users of that pool. Use independently evidenced stage and idle/base load reconciliation. For storage, sum observed occupied GB × in-gate hours over disjoint intervals. For a validated paper type, mass in kg = measured count × verified sheet area in m² × grammage in g/m² / 1000. | Observed complete pool, actual driver and dimensions, matched region/period and material dimensions | Compatible attributed physical exchange amount | eu-pef-2021, itu-l1410-2024 |
| media_balance_no_double_issue | Printed issues, unused stock and discarded media | For matching medium and period, opening unused stock + actual receipts from outside stock = closing unused stock + net issues + disclosed residual. Match net issues to retained, dispatched, in-use or discarded quantities without duplication. Reduce recorded issues for unused returns only if they were previously issued and physically put back in stock. Record disposal route separately. Physical payment forms and programme dollars remain separate. | Stock and used media on the same measurement basis, including actual logged waste | Physical inventory and disclosed material discrepancy | edd-ui-certify, edd-ui-first-payment, eu-pef-2021 |
| full_use_stage_share | Manufacturing, fit-out and treatment stages | Attributed asset stage = distinct stage quantity × actual case use / total compatible physical use over complete useful life. Include all owners' uses within the declared asset or supplier segment, including outside stages and idle service as applicable. No normalization if life scope or stage duplication is unresolved. | Actual asset stage and physically comparable complete lifetime use | Nonoverlapping allocated stage quantity | eu-pef-2021, itu-l1410-2024 |
| normalize_per_first_issue | Physical resources per benefit-year output | For each observed exchange, quantity per output = (direct reconciled administrative quantity + nonoverlapping allocated administrative quantity) / N. Require N > 0 and complete material pools, with excluded stages and any remaining gaps identified. Keep reference amount fixed at one item and treat the transfer amount solely as protected case evidence. | Positive verified N and complete, compatible in-gate unit sums | One compatible administrative inventory per qualified case | eta-handbook-9050, eu-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_case_and_week | Complete case key, first week and issue proof | Document the original and versioned cash-eligibility decision, first compensable week, proof of actual positive authorized release and first event in scope. When denial remains or first-week linkage fails, the reported first paid week may be a continued payment. Reconcile later-filed forms, reopening and ignored duplicate routes on the same benefit-year key. | Masked case–week–issue chain and applicable programme strata |
| quality_physical_measurements | Material and workload channels | Record actual usage, site/route and period, supplier scope, measured value, evidenced zero and unresolved quantity separately. The official sources describe selectable routes and aggregate counts with no default inventory quantity or guaranteed all-channel mix. Do not use value transfers or elapsed claimant waiting time as measured labour. | Comparable resource/provider and all-user physical work record |
| quality_full_scope | Study cohort and reporting correspondence | Declare actual administrative scope, first qualifying cohort and case bridge per physical material/stage. Apply Table 2 aggregate and ETA 9050 logic only within their definitions. Evidence privacy is maintained using abstract references and redacted categories rather than person data or raw financial records. | Scope reconciliation, external source version and deidentified data provenance |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_earliest_compensable_positive | Earliest compensable week vs first week paid | Verify ordinary state coverage, authorized actual positive claimant issue for the first compensable week and distinct benefit-year key. Waiting credit and unresolved denial can precede ordinary continued payments without a first compensable-week issue. Do not include zero-net intercepts or offsets, no-output cases, ordinary later-payment administration or reissues. | eta-handbook-9050, edd-ui-certify, edd-ui-first-payment |
| validate_release_and_branch | Actual payment route and custody of execution evidence | Match the two internal administrative records to the approved first compensable week and to EDD or its authorized issuer’s evidence of actual positive release on the observed route. For electronic delivery require an executed release status. For a check require actual dispatch. Reject instructions still pending, rejected transactions, printed but unsent checks and duplicated releases as completed issuances. Track any separately commissioned work and keep later clearing and claimant banking outside the boundary. | eta-handbook-9050, eta-claimant-status, edd-ui-first-payment |
| validate_public_stats_limits | Observed and projected reporting scope | Check May 2026 Table 2 original year and row: 2024 calendar First Payments 1,014,774. Footnote (a) follows New Claims. Do not normalize from this figure or substitute forecast-labelled columns, regulatory report counts, claimant headcounts, certification counts, number of compensated weeks or payment dollars. | edd-ui-fund-may2026, eta-handbook-9050 |
| validate_atomic_and_full_life | Quantities, media, sharing and no-output work | Check atomic units, stock/disposal and attributable stage consumption, pool coverage, life-use denominator and closed or outstanding relation to N. Verify only observed flows and supplier boundaries, with candidate identity gaps, state route differences, and no separate data for transfer dollars or post-gate activity. | eu-pef-2021, itu-l1410-2024, edd-ui-first-payment |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use the per-case inventory as a public administrative input in a broader study of California regular state UI, or compare first-payment cohorts with equivalent first compensable week rules, periods, routes and issuer scopes. |
| allowed_use | Combine with a compatible observed case boundary and actual week-level issuance and provider evidence |
| excluded_use | Whole UI programme statistics, other benefit programmes, training, claims-side banking or the environmental impact of transfers or claimant spending |
| required_metadata | Applicable California programme and claimant stratum, documented claim-week–first-issue link, actual release channel, scope and period, asset and other provider boundaries |
| required_quality_disclosure | Explain exclusions and no-output state handling, completeness of atomic physical data and provider scope, distinct case key and evidence preservation, unknown nondefault physical values |
| update_trigger | Substantive change in programme boundary, acceptance of certification, first-week reporting or payment-gate definition, verified dominant physical supply routes, or material case evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Frozen UNSD CPC 3.0 original PDF p. 498, subclass 91330 and excluded welfare services. |
| edd-ui-fund-may2026 | official_guidance | https://edd.ca.gov/siteassets/files/unemployment/pdf/2026-may-ui-fund-forecast.pdf | EDD May 2026 UI Fund Forecast, PDF p. 7 Table 2, actual calendar 2024 First Payments and distinct actions and footnotes. No case- or route-level quantity derived. |
| eta-handbook-9050 | official_guidance | https://www.dol.gov/sites/dolgov/files/ETA/handbooks/2017/ETHand401_5th.pdf | U.S. Department of Labor UI Reports Handbook 401 July 2017, ETA 9050 §§D–E, original PDF pp. 230–232 (printed V-1-228–230). First compensable week, broader categories and paid-week distinctions. |
| eta-claimant-status | official_guidance | https://www.dol.gov/agencies/eta/ui-modernization/customer-experience/claims-status/implement/claimant-friendly-tool | ETA official claimant-friendly status implementation guidance. Distinguishes initial claim processing and actual weekly payment state across roles and systems; general documentation only. |
| edd-ui-certify | official_guidance | https://edd.ca.gov/en/unemployment/step-5-certify-for-benefits/ | EDD Step 5, certification guidance: application precedes certification; online, phone and mail options where applicable. No observed case-specific chosen route. |
| edd-ui-first-payment | official_guidance | https://edd.ca.gov/en/unemployment/step-6-receive-your-first-payment/ | EDD Step 6, Waiting Period, Pending Claim Status and Payment Options. Unpaid waiting week and selectable payment modes at the documented snapshot. No actual route for any case asserted. |
| eu-pef-2021 | standard | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | EU Recommendation 2021/2279 corrected Annex I §§3.2.1, 4.4.4 and 4.5, compatible service denominator, capital goods and physical allocation. No numeric reuse. |
| itu-l1410-2024 | standard | https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ITU-T L.1410 November 2024 §§7.2.3.5 and 7.3.3.9, ICT lifecycle and service provider scope. No prescribed EDD hardware or numeric reuse. |
