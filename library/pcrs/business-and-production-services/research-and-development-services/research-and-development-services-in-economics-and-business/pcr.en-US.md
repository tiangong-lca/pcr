---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-economics-and-business
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Commissioned labour economics impact evaluation of employment assistance

## 1. Scope and Applicability

This rule covers contracted research on one defined employment-assistance intervention. The provider estimates the causal effect of offering access to that intervention on participants' subsequent employment and earnings, using a documented assignment or comparison design and linked administrative employment and wage records. The sponsor receives and accepts a versioned evidence package for that question.

Document how the question seeks new findings, what is original in the hypothesis or design, what was uncertain before analysis, how the work was planned and recorded, and how the methods and evidence can be transferred or reproduced under the data access conditions. All five criteria in the Frascati Manual apply. Routine monitoring, routine reporting, market research, standalone advice or implementation consulting, and research originals created for the provider's own account fall outside this rule. The design must address labour market outcomes. Research primarily on teaching or curricula is outside scope. The service that job seekers receive and any environmental effects arising from the intervention or the sponsor acting on the findings fall outside the research inventory.

The WIA Gold Standard Evaluation is the reference case. Under contract DOLJ081A20678, Mathematica Policy Research submitted the 30-month report and technical supplement to the U.S. Department of Labor Employment and Training Administration (ETA), Office of Policy Development and Research. The example here is the randomized contrast between access to core plus intensive services and access to core services alone. The technical supplement documents the study design, sensitivity analyses, and National Directory of New Hires employment and earnings estimates for the contrast. Follow-up survey data contributed complementary evidence. The public reports document the research and recipient. A foreground model still requires actual acceptance evidence and records that separate this question's resources from the other comparisons and deliverables in the contract.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-economics-and-business |
| classification_refs | CPC 3.0 81211 Research and development services in economics and business, narrower scope |
| covered_products | Commissioned causal evaluation of one employment-assistance intervention using linked administrative employment and wage records and delivered to a named sponsor |
| excluded_products | Routine programme monitoring and reporting, market research, standalone advisory or implementation services, educational research as the main purpose, the intervention itself, unrelated comparisons and outputs, and standalone own-account research originals |
| representative_product | One commissioned evidence package on the employment and earnings effects of access to one employment intervention, delivered to and accepted by the designated sponsor |
| production_route | Agree the research question and protocol → establish assignment or comparison and secure record access → prepare and link records → estimate and test results → review and transfer the accepted version |
| market_state | Completed commissioned research with documented acceptance by the named sponsor or authorised delegate |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Produce and transfer one causal evidence package for the effect of offering access to a single employment intervention on employment and earnings relative to the specified comparator |
| How much | 1 accepted evidence package for one agreed question and reporting window |
| How well | Meet the sponsor's agreed deliverable criteria. The accepted version identifies the study population and comparator, analysis plan or design, data provenance and coverage, estimation method, results with uncertainty, sensitivity checks, limitations, and the permitted route for verification. |
| How long or cycle | From authorised start of research to documented sponsor acceptance of the specified version, including work contributing to that version before release. State the separate outcome follow-up window. |
| reference_flow_link | accepted_labour_evaluation |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted commissioned labour economics impact evaluation service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Commission or work order and provider, named sponsor and authorised approver, acceptance criteria and dated record, intervention and comparator, population and participating sites, observation and research periods, assignment or identification design, outcome definitions and administrative source coverage, document version and component register, data and methods access conditions, survey role if present, activity boundary and allocation |

Count the unique commissioning and acceptance record for this question and output as one item. Drafts, report volumes, follow-up waves, tables, revised copies and failed deliverable attempts within that acceptance pathway add no output count. Use a separate study only for a separately commissioned and accepted output with its own functional scope and separable inventory.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_accepted_evaluation` | accepted_labour_evaluation | Number of items | item | Use cp_acceptance to verify one authorised sponsor acceptance for the stated question and package version. Use that accepted-package basis for inputs and output. A page, respondent, observation, analysis run or hour cannot substitute for it. |
| `measure_electricity` | foreground_electricity | Energy | kWh | Record attributable kWh by supply and site, distinguishing office loads and provider-operated secure hardware. Convert kWh to MJ by multiplying by 3.6 if required by the matched supply dataset. Nameplate power or staff hours alone cannot establish kWh. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The sponsor authorises an evaluation work order defining the question, target population, intervention, comparator and deliverable. Record approvals for administrative access before processing the data. |
| starting_condition_role | The work order initiates the service. The intervention and ordinary administrative record creation already belong to their own systems. Include the resources for evaluation-specific data acquisition, linkage and analysis. |
| product_classification_scope | Commissioned labour economics research for the employment and earnings contrast of offering access to one employment intervention, ending at sponsor acceptance |
| recursive_input_rule | Cite prior research and register existing administrative extracts as evidence. Link separately supplied study-specific research or record preparation once using its attributable supplier inventory. Avoid re-creating entire earlier studies or recording repeated transfers as new research products. |
| upstream_dataset_requirement | Use time- and location-matched electricity, supplier compute and record-service datasets or substantiated supplier inventories. Track upstream scope and disaggregate shared service only where supported. Identify significant data gaps. |
| disclosure | Declare producer locations, provider and supplier responsibility, time interval, treatment of common work, any capital equipment or premises cut-offs, and any work outside the package boundary. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_design_and_records` | record_preparation | Include authorised study-specific protocol design, study recruitment or assignment work when required, secure receipt or access, extract preparation, linkage, and coverage and linkage checks. Record dataset vintage, linkage losses and coverage limits. Keep routine wage record generation and ordinary programme intake outside, except additional work performed for the evaluation. | `dol-wia-technical-2017`, `oecd-frascati-2015` |
| `sb_analysis_and_handoff` | analysis_and_delivery | Include workspace use, attributable secure storage during the service, preprocessing as applicable, estimation, robustness or replication runs, consultation on the agreed deliverable, disclosure checks, assembly, and corrections through sponsor acceptance. Exclude post-acceptance distribution, reading and policy implementation. | `dol-wia-technical-2017`, `ec-pef-2021` |
| `sb_survey_branch` | record_preparation | Include study-specific follow-up survey effort only when records show that the survey was conducted for, or provided documented evidence used by, the accepted evaluation. Trace the attributable wave and resources, including failed contacts. Existing survey material used as a citation establishes no new fieldwork. | `oecd-frascati-2015`, `dol-wia-main-2017`, `dol-wia-technical-2017`, `ec-pef-2021` |
| `sb_separate_programme` | mixed commissions | Separate documented evaluation effort from operating the employment intervention, unrelated analyses, independent surveys and routine compliance reporting. Do not measure impact estimates, participants' wages, programme payments, or avoided future burdens as inventory exchanges. | `unsd-cpc3-81211`, `dol-wia-technical-2017`, `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `record_preparation` | Study design and research record preparation | required | All covered evaluations, with survey work only where documented | foreground activity | per reference flow |
| `analysis_and_delivery` | Estimation, review and sponsor handoff | required | All covered evaluations, including attributable computing and desk work from both phases | foreground service | 1 item accepted commissioned labour economics impact evaluation service |

Study designs, linked working datasets and draft results are internal handoffs. Track them in the work ledger. Include additional observed material, transport, waste or direct emissions as distinct matched exchanges with evidence where relevant. A lack of a generic card does not establish zero.

### Process: Study design and research record preparation (`record_preparation`)

#### Inputs

##### Product flows

###### Commissioned wage-record extraction service (`wage_extract_service`)

Use this row when an external custodian provides an attributable study-specific extraction service for wage records. Record the requested extract vintage and receipt. An existing extract available under a data access agreement may require attributable preparation or hosting but carries no new extraction service if none was performed.

- Selected flow: Commissioned administrative wage-record extraction service
- Flow property / unit: Number of items / item
- Amount rule: Count documented discrete supplier extraction orders fulfilled for the evaluation, with an attributable share for common orders. Retain resources from attributable failed preparation via the supplier scope or separate evidence, as applicable.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_record_order`
- Sources: `dol-wia-technical-2017`, `ec-pef-2021`

###### Commissioned telephone interviewing service (`survey_interview_service`)

Use this row for outsourced telephone survey work within the documented survey branch. Track qualifying attempted contacts and interviewing effort even where it yields no usable response. Record the electricity and other observed resources for internally conducted surveys through the provider's own inventory.

- Selected flow: Commissioned follow-up telephone interviewing service
- Flow property / unit: Time / h
- Amount rule: Sum attributable and verified interview-service hours, including unsuccessful contact attempts billed or logged as part of the work.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_survey_work`
- Sources: `dol-wia-main-2017`, `dol-wia-technical-2017`, `ec-pef-2021`

### Process: Estimation, review and sponsor handoff (`analysis_and_delivery`)

#### Inputs

##### Product flows

###### Provider-operated electricity (`foreground_electricity`)

Collect electricity for attributable desk work, provider-operated secure storage and computing, and support load within the selected system boundary. Use job metering or measured device demand by operating state and recorded activity with reconciliation to the host meter. Keep site and supply quantities identifiable.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum site-specific measured or attributed kWh used by the producer-controlled resources across both phases, including justified shares of common load.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity`
- Sources: `ec-pef-2021`

###### Hosted processor execution service (`hosted_processor_service`)

Use this row when attributable compute is purchased as hosted virtual CPU execution. Include eligible jobs for record preparation or estimation, repeated checks and aborted jobs with actual billed or metered usage. Track the instance class, hosting geography, period and whether the matched supplier inventory includes support energy or storage. Account for separately supplied storage or other compute types by distinct exchange if present. For storage, collect region, reserved or metered capacity and its duration, and separate the scope of the hosting inventory from the provider’s own equipment.

- Selected flow: Hosted virtual CPU execution service
- Flow property / unit: Virtual processor time / vCPU-h
- Amount rule: Sum recorded vCPU-h for eligible workloads, including failed attempts. Split materially different instances; use matching supplier intensity for each. Log actual reserved but unused capacity where attributable.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosted_execution`
- Sources: `dol-wia-technical-2017`, `ec-pef-2021`

#### Outputs

##### Product flows

###### Accepted commissioned evaluation service (`accepted_labour_evaluation`)

The package includes a scoped results report and the supporting material defined in the work order. Link the accepted version and the named, authorised recipient's acceptance. Preserve reproducibility through the permitted access route without including protected microdata in the handoff by default.

- Selected flow: Accepted commissioned labour economics impact evaluation service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: `dol-wia-main-2017`, `dol-wia-technical-2017`, `dol-wia-release-2018`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_task_split` | shared research activities | Use directly tagged work, supplier orders, sessions and runs first. For remaining shared activity, use a causal, measured driver by resource and reconcile to the shared total. Examples include occupied device-hours with state-specific load for common desk energy and measured workload share for the same hosted resource class. If material common work for multiple research questions cannot be separated on an evidenced basis, withhold a complete result for this reference flow. | `ec-pef-2021` |
| `alloc_reruns` | corrections and unusable attempts | Assign observed in-scope protocol corrections, failed linkage attempts, reruns, unused sensitivity work and failed fieldwork that contributed to or were necessary attempts for the accepted question to that package. Use logs to tie them to the question and limit the numerator to incurred resources. Publication copies, report sections and run counts create no co-product. Retain inventories for abandoned commissions separately with zero accepted output and no per-item result. | `dol-wia-technical-2017`, `ec-pef-2021` |
| `alloc_supplier_boundary` | supplier services | Confirm whether the supplier dataset already includes equipment operation, cooling, storage or subcontracted work. Count bundled resources through that dataset once. Add only independently evidenced resources outside it. Participant counts and budget shares alone cannot demonstrate resource causality. | `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_acceptance | analysis_and_delivery | reference service output | commission and acceptance register | work order, research question, acceptance criteria, version and component identifiers, submitting provider, named recipient, approver role, handoff and approval timestamps, revisions and status | Match accepted version to the work order and attributable task register. Verify acceptance from the authorised party and discard duplicate copies or revisions of the same accepted output from the count. | item | at each handoff and acceptance | full commissioned cycle | producer and named sponsor | per reference flow | work order, version register and signed acceptance or equivalent attributable approval |
| cp_activity | analysis_and_delivery | resource attribution driver | work ledger and execution log | work package, phase, role and hours, site, task or run ID, purpose, attempt status, change reason, device or hosting reference | Reconcile design, desk, record linkage, estimation, failed attempts, review and delivery to contemporaneous task and run records. Hours are drivers when supported by resource evidence. | h | each logged task or run | from authorisation through acceptance | provider and identifiable supplier tasks | per reference flow | timesheets or work logs, version history and run ledger |
| cp_record_order | record_preparation | external wage-record extraction | authorised access, order and receipt records | custodian, permitted scope, administrative source and vintage, geographic and period coverage, order and receipt IDs, data linkage key specification, retry status, linkage completeness and supplier scope | Reconcile externally prepared extracts to unique study-specific orders. Document required corrections and the attribution of common extract preparation. Record record access and linkage evidence even when no extraction service is purchased. | item | each access, order and extract revision | agreed administrative window and processing cycle | authorised applicant and custodian | per reference flow | approval record, count reconciliation, receipt and supplier scope records |
| cp_survey_work | record_preparation | follow-up telephone interviewing | fieldwork log and supplier activity statement | wave and questionnaire, role in evaluation, project tag, attempt disposition, attributable interviewer hours, mode and dates, provider scope | Verify fieldwork purpose and use. Reconcile reported time, including abandoned or unsuccessful contacts, to logs by wave and provider. Identify nontelephone work separately when it occurs. | h | each survey wave or supplier billing interval | authorised data collection and pre-acceptance review | actual investigating locations and outsourced service | per reference flow | survey protocol and linkage to accepted version, provider logs and invoice scope |
| cp_electricity | analysis_and_delivery | attributable producer electricity | meter and power records | site, supply type, opening and closing meter or interval kWh, loads, operating-state power, active and idle hours, allocation share | Submeter or allocate measured demand with recorded operating time. Reconcile with the relevant meter and separate hosted loads. Include producer-operated support for both phases as warranted. | kWh | each meter interval or workload change | from project start through acceptance | offices and provider-operated equipment sites | per reference flow | checked meter record, measured load profile and task attribution |
| cp_hosted_execution | analysis_and_delivery | outsourced CPU execution | supplier usage log | supplier, site or region, resource class, billed or metered vCPU-h, job tag, run status and timestamps, reservation, support scope | Reconcile usage to attributable job and reservation logs. Split resource classes and retain consumed usage of timed-out or rejected runs. Match supplier coverage before adding separate storage, networking or other resources. | vCPU-h | each job or billing interval | preparation and analysis through approval | verified hosting region and supplier | per reference flow | tagged billing and scheduler records, supplier method and scope |

### Calculation Rules

| rule_id | applies_to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_accepted_package | all inventory rows | For one scoped commission, sum directly attributable exchange quantities and justified shared shares. Divide by the unique accepted package count of one for that question. If acceptance is absent, retain absolute activity and withhold the normalized result. | cp_acceptance, cp_activity, exchange records | exchange amount per reference flow | `ec-pef-2021` |
| allocate_shared_meter | foreground_electricity | Use separate readings first. Within a shared meter interval, multiply the measured in-boundary electricity by the package's share of measured load-weighted operating time for the same interval. Cover operating states and justified common load. Reconcile all assigned shares and explicitly unassigned load with the measured total. | cp_electricity, cp_activity, measured load by operating state | attributed kWh per reference flow | `ec-pef-2021` |
| reconcile_attempts | analysis_and_delivery | Reconcile activity and execution evidence against the version and task register. Tag failed, superseded and sensitivity runs and determine attributable consumption for each. Count each measured interval once, including work shared across accepted artifacts of the same package. | cp_activity, cp_hosted_execution, cp_acceptance | reconciled task and usage totals with unresolved differences | `dol-wia-technical-2017`, `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_research_and_boundary | scope and reference flow | Show a documented original, uncertain research question about labour market outcomes and a systematic comparison plan. Specify study sites, the follow-up window, outcome definitions, linkage coverage, missingness and authorised reproducibility. | award or work order, protocol, source versions, linkage and nonresponse evidence, release package |
| dq_resource_completeness | all inventory rows | Reconcile provider, sponsor-performed evaluation work and supplier contributions. Report primary coverage, geographic and temporal matching, failed work, shared drivers, unassigned amounts and uncertainty. A missing meter, time record or supplier footprint establishes no zero. | resource ledger, site and supplier coverage, reconciliation and sensitivity records |
| dq_data_custody | administrative data and optional survey | Maintain extract scope, version, access and linkage trail in authorised systems. Retain aggregate coverage and provenance in the LCA evidence. Model resource quantities separately from study observations or inference. | access approval, extract metadata and linkage audit, disclosed exclusions |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `vr_eligibility` | commission | Require the named provider and sponsor, authorised work order, one defined intervention and comparator, evidence for all five R&D criteria, and use of linked administrative employment and wage records. Confirm separability from programme delivery and other contract outputs. | `unsd-cpc3-81211`, `oecd-frascati-2015`, `dol-wia-technical-2017` |
| `vr_accepted_version` | accepted_labour_evaluation | Verify one qualifying approval for the asserted version, population, question and follow-up scope. Submission, publication, a valid report title or an observed impact do not establish acceptance by the designated authority. | `dol-wia-main-2017`, `dol-wia-technical-2017`, `dol-wia-release-2018` |
| `vr_flows_and_allocation` | all inventory rows | Verify each attributable resource and its basis, actual survey role if used, documented reruns and shared drivers, separation of local electricity from hosted resource usage, and protection against supplier double counts. Mark material gaps and withhold a complete result when material allocation remains unsubstantiated. | `dol-wia-technical-2017`, `ec-pef-2021` |
| `vr_interpretation` | dataset claim | Verify that the estimate describes resources to produce the evaluation. Attach no intervention-effect, programme-delivery or avoided-burden claim to the reference output. | `unsd-cpc3-81211`, `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Research-service input with matching commission scope and acceptance basis |
| allowed_use | Modelling the resource use of comparable commissioned evaluations when research design, administrative coverage, survey mode and role, compute route and scale, and acceptance scope are representative |
| excluded_use | Footprint or efficacy of the employment intervention, forecasts of earnings, a default factor for all economic and business R&D, or comparison of evaluations with materially different scope or case mix |
| required_metadata | All reference qualifiers, reference count, work and run logs by phase, physical resource and supplier coverage, site and period, and approved version identifier |
| required_quality_disclosure | Boundaries, fit of background supply datasets, common work and corrections, empirical coverage, omissions, and representativeness limits |
| update_trigger | Change in the accepted research purpose, study design, record linkage, survey role, computing supply, deliverable scope, or resource attribution basis |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-81211 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, p. 408, subclass 81211](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=408) | Source classification and limits of the narrower relationship |
| oecd-frascati-2015 | handbook | [OECD Frascati Manual 2015, chapter 2, paragraphs 2.5–2.8 and 2.102–2.103](https://doi.org/10.1787/9789264239012-en) | Five research criteria and application in social sciences |
| dol-wia-main-2017 | literature | [Fortson et al., 30-Month Impact Findings on the WIA Adult and Dislocated Worker Programs, Final Report, May 2017](https://www.dol.gov/resource-library/providing-public-workforce-services-job-seekers-30-month-impact-findings-wia-adult) | Commissioned WIA research, intervention contrast, study population, administrative data and follow-up surveys |
| dol-wia-technical-2017 | literature | [Rotz et al., WIA 30-Month Impact Findings Technical Supplement, May 2017, cover and appendices A, B and F](https://www.dol.gov/sites/dolgov/files/ETA/publications/ETAOP_2018-04_2-WIA-30m-TechSupplement_508_compliant.pdf) | Contract and recipient, research design, sensitivity work and NDNH employment and earnings analysis. Tables F.VI.1 and F.VI.2 document the selected contrast. |
| dol-wia-release-2018 | official_guidance | [U.S. Department of Labor ETA Training and Employment Notice 10-18](https://www.dol.gov/agencies/eta/advisories/training-and-employment-notice-no-10-18) | Sponsor's public release notice for the final report |
| ec-pef-2021 | official_guidance | [European Commission Recommendation (EU) 2021/2279, Annex I](https://eur-lex.europa.eu/eli/reco/2021/2279/oj/eng) | Inventory, allocation hierarchy, data quality and representativeness principles |
