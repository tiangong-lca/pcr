---
pcr_id: pcr.business-and-production-services.legal-and-accounting-services.legal-advisory-and-representation-services-concerning-other-fields-of-law
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Plaintiff-side civil wage and overtime representation through court-approved settlement

## 1. Scope and Applicability

Apply this PCR to an external legal service provider retained by one plaintiff or a documented group jointly served on the plaintiff side in a U.S. federal district court proceeding. The service concerns civil wage or overtime claims under the Fair Labor Standards Act (FLSA). The provider performs representation from the recorded start of the engagement through entry of the district court order approving the negotiated wage settlement and dismissing the covered claims. Use the recorded later entry if approval and dismissal occur in separate orders. Multiple clients count together only when engagement records establish one shared service obligation. The modelling rules concern service delivery and its life cycle inventory.

In S.D. Fla. case 1:22-cv-22017, the magistrate judge's January 20, 2023 report describes plaintiff counsel's billing records, the parties' settlement submission, and work on disclosures, discovery and a conditional certification motion. The report cites 82.1 total counsel hours and records separately reported charges for translation, process service and filing, plus a flat copying and postage charge. The hours and charges describe the filed record. They provide no verified activity total specific to one retained wage engagement and no physical inventory quantities. The January 30 district order approved the wage settlement for Counts I–IV and dismissed and closed the action. The separate confidential retaliation settlement for Counts V–VI falls outside the eligible scope. The district order retained enforcement jurisdiction through March 16, 2023. The January 30 docket entry establishes the historical cutoff. Engagement records are required to verify when work began, who was jointly served, attribution to Counts I–IV and actual resources through cutoff. See `sdfla-22017-report` and `sdfla-22017-order`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.legal-and-accounting-services.legal-advisory-and-representation-services-concerning-other-fields-of-law |
| classification_refs | CPC 3.0 82120 Legal advisory and representation services concerning other fields of law (narrower scope) |
| covered_products | One retained external provider's plaintiff-side civil wage or overtime representation in a U.S. federal district proceeding through court approval and dismissal of the covered negotiated settlement |
| excluded_products | Defense-side representation, standalone advice or certification, criminal representation (82110), independent arbitration or conciliation (82191), court operation, separate retaliation work, stand-alone translation procured by a client, merits judgment or non-approved settlement as completion, and later payment administration, enforcement or appeal |
| representative_product | One eligible plaintiff-side engagement completed through entered district court approval of a negotiated wage settlement and dismissal of the covered claims |
| production_route | Accept the scoped engagement → review records and develop the case → negotiate and submit settlement and handle related matters through docketed approval and dismissal |
| market_state | Supplied representation at entry of the final required qualifying order, with the provider's activity and boundaries traceable through that date |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | provide one retained plaintiff-side engagement for the defined civil wage or overtime claims through district court approval of the negotiated settlement and dismissal of the covered claims |
| How much | 1 completed eligible engagement |
| How well | Match provider, recipient scope and case to a recorded engagement and actual service records, with signed district approval and entered dismissal covering the same wage claims. For joint representation verify one common service obligation. |
| How long or cycle | From the accepted engagement's recorded effective start through entry of the qualifying approval and dismissal. Record both dates and verify the later entry if separate. |
| reference_flow_link | completed_wage_representation |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed plaintiff-side wage and overtime representation service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Federal district and service jurisdiction, provider and plaintiff-side recipient roles, de-identified engagement and case keys, covered claims and documented joint or individual scope, effective start and entered approval and dismissal dates, outcome and route exits, sites and supplier boundaries, attribution of mixed work, and significant data gaps |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_completed_engagement | completed_wage_representation | Number of items | Item(s) | Count a completed qualifying engagement once under cp_engagement. Claims, plaintiffs within a documented common engagement, filings, document revisions and personnel each have separate record keys where needed for attribution. |
| convert_counsel_electricity | counsel_electricity | Energy | kWh | Preserve the metered amount, electricity source and period. For a compatible upstream inventory in MJ, apply 1 kWh = 3.6 MJ. |
| measure_supplier_storage | hosted_matter_storage | Stored data over time | GB·h | Sum observed occupied byte-hours over covered periods and divide by 10^9 for decimal GB·h. Match the logical or replicated storage basis to the supplier coverage. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Provider accepts the scoped plaintiff-side wage engagement, with existing case information available as input to representation |
| starting_condition_role | Treat existing payroll, timekeeping and other underlying case records as information. Include provider work and resources for obtaining, reviewing and using them during the declared interval. |
| product_classification_scope | One plaintiff-side civil wage or overtime representation engagement through entered approval and dismissal. CPC 3.0 82120 covers wider noncriminal judicial and quasi-judicial legal advice, representation and related services, including other civil and administrative matters. |
| recursive_input_rule | Assign counsel and staff work to the same engagement once. For services procured or subcontracted under the engagement, use either a supplier inventory or its underlying exchanges at the same scope. |
| upstream_dataset_requirement | Match actual sites, electricity markets, supply and treatment routes, and purchased services by period, geography, technology, amount basis and coverage. Record significant coverage gaps. |
| disclosure | Record start, end, site, actor, procurer, joint or separate engagement status, mixed-claim splits, route exits, and resource and coverage evidence in privacy-preserving form. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_engagement_cutoff | Provider scope and completion | Include documented engagement work on the covered claims, including case preparation, filing, exchanges, negotiation, handling the approval record, retries and failed steps through the cutoff. Keep work on later settlement administration, payment, enforcement or appeal outside this interval. | `sdfla-22017-report`, `sdfla-22017-order` |
| b_actor_and_procurement | Actors and supplier boundaries | Include the retained provider and attributable work by its counsel and staff. Include verified upstream services procured within its obligation, even if client funds cover the cost. Model separately procured client translation, the opposing side's representation, independent neutral conciliation or arbitration, and court operation as distinct services. A joint filing counts only as evidence of the selected provider's work where attribution is established. | `unsd-cpc3-82120`, `sdfla-22017-report`, `ec-pef-2021` |
| b_money_and_mixed_work | Claims and payment records | Keep counsel fees, reimbursements, court filing fees, taxes, alleged amounts and claimant settlement transfers as financial or administrative information. Use records of work and supplier activity for inventory. Separate other claims, including separately settled retaliation, using protected task records and disclose unresolved mixed work. | `sdfla-22017-report`, `sdfla-22017-order`, `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| counsel_representation | Plaintiff-side case work and settlement closeout | required | Scoped engagement is accepted on the eligible route | Intake and case preparation, communications, filings, negotiations, and work through entered approval and dismissal | completed_wage_representation |
| purchased_support | Purchased litigation support | conditional | Provider procures an attributable third-party service for covered work through cutoff | Supplier activity supports counsel and is linked once at the documented procurement and attribution boundary | completed_wage_representation |

### Process: Plaintiff-side case work and settlement closeout (`counsel_representation`)

#### Inputs

##### Product flows

###### Worksite electricity (`counsel_electricity`)

Include attributable facility and device electricity at actual work sites. Reconcile measured device usage and allocated facility load, accounting for each measured load once. Assign different supply markets separately.

- Selected flow: Low-voltage purchased electricity
- Flow property / unit: Energy / kWh
- Amount rule: Meter eligible load or reconcile measured device power by operating state and duration, together with the allocated remainder of the facility meter.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_electricity`
- Sources: `ec-pef-2021`

###### Office paper (`counsel_paper`)

Record printer paper consumed on covered work where physical copies are made, including documented duplicates and discarded drafts.

- Selected flow: Office printer paper
- Flow property / unit: Mass / kg
- Amount rule: Weigh consumed sheets or multiply the attributable sheet count by measured sheet mass. If using verified area and grammage, multiply sheet count by area per sheet and grammage and convert grams to kilograms.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper`
- Sources: `sdfla-22017-report`, `ec-pef-2021`

#### Outputs

##### Product flows

###### Completed scoped representation (`completed_wage_representation`)

The service is supplied to the retained plaintiff-side client or documented common client group. Entry of the qualifying district court order or orders fixes the end event.

- Selected flow: Completed plaintiff-side wage and overtime representation service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_engagement`
- Sources: `sdfla-22017-order`

##### Waste flows

###### Confidential office paper waste (`counsel_paper_waste`)

Record actual office paper discarded from in-scope work through cutoff and trace its confidential collection and treatment. Record retained documents separately as stock where relevant to prevent an assumed disposal.

- Selected flow: Confidential office paper waste
- Flow property / unit: Mass / kg
- Amount rule: Weigh attributable waste or reconcile supported mass estimates against the actual volume and weight of collected paper, including documented mixed-stream attribution.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper`
- Sources: `ec-pef-2021`

### Process: Purchased litigation support (`purchased_support`)

#### Inputs

##### Product flows

###### Purchased written translation (`purchased_translation`)

Include written translation contracted under the selected provider's obligation when the supplied work is documented and attributable. Track repeated delivered versions if they represent actual extra supplier work.

- Selected flow: Contracted human document translation service
- Flow property / unit: Number of words / word
- Amount rule: Count documented source words actually processed for the service, including supported rework. Use a compatible source-word-based supplier inventory or the measured underlying supplier exchanges.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_translation`
- Sources: `ec-pef-2021`

###### Contracted service of process attempt (`process_service_attempt`)

Include attempts actually performed by a supplier commissioned within the selected provider's obligation. Retain both served and unsuccessful attempts and document the supplier's travel coverage.

- Selected flow: Contracted in-person service of process attempt
- Flow property / unit: Number of items / Item(s)
- Amount rule: Count unique performed attempts by outcome under cp_process_service. Link to supplier inventory with matching activity and outcome coverage, or use the supplier's underlying measurements.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_process_service`
- Sources: `sdfla-22017-report`, `ec-pef-2021`

###### Hosted matter storage (`hosted_matter_storage`)

Collect hosted document storage occupied by the eligible engagement during the defined period when purchased and materially used. Resolve overlap with other supplier inventories.

- Selected flow: Hosted digital document storage service
- Flow property / unit: Stored data over time / GB·h
- Amount rule: Apply measure_supplier_storage using cp_storage. A capacity entitlement or bytes transferred does not establish occupied storage time.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_storage`
- Sources: `ec-pef-2021`

Record additional material exchanges where evidenced, each as a separate atomic row and linked to the actual procurement or operating boundary. Assess provider work travel by mode and distance, mail or courier services, on-site heat or fuel, material equipment use, conferencing and transfer services, and other matter-specific supplier operations. A bundled copying or postage charge establishes neither paper mass nor delivery activity. Attribute captured supplier resources once. For example, an in-person process service inventory may already cover supplier travel.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_traced_first | Case work, other claims and shared resources | Subdivide and directly assign recorded activity first. Where resources serve multiple matters or purposes, allocate by a supported physical driver, such as metered equipment use, device time or occupied space-time for appropriately shared facility loads. Reconcile assigned totals to meters and activity records. Split mixed claims and distinct engagements using auditable activity. Preserve unbilled, discounted and unsuccessful work actually performed. Disclose unresolved or sensitive assignments and test material driver choices. | `sdfla-22017-report`, `ec-pef-2021` |
| a_joint_output | Reference output and transfer reconciliation | Count one common engagement when scope records show one retained obligation, with no client-level split of the product. For multiple distinct engagements with shared resources, assign actual work once and verify their scopes separately. Pleadings and interim filings are intermediate work, and settlement transfers, fees, claims and court charges stay in financial records. | `sdfla-22017-report`, `sdfla-22017-order`, `ec-pef-2021` |
| a_cohort_losses | Route cohort | For a route-average dataset, use a matched cohort defined at accepted intake. Retain repeat work and resources of eligible failed or abandoned engagements through their documented exit. After a route changes, scope subsequent work to the new route. Disclose open matters and defer complete cohort results until disposition. Identify single-engagement observations as such. | `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_engagement | counsel_representation | Engagement and completion | Protected engagement register, task records and court entries | Pseudonymous provider, client or client-group, engagement and case keys, specific obligation, start, task claim tags and actual time, approval entry or exit evidence, dismissal and scope splits | Reconcile all selected intake records to actual activities, approval and dismissal entries or other verified outcomes. Consolidate work records for one jointly retained obligation and reconcile duplicate or interrupted activity. | Item(s) | Each activation, material event and end event | From accepted effective start through last qualifying entry or route exit | Selected provider and covered co-counsel, staff and suppliers | per reference flow | Scope records, protected activity ledger, event dates and documented outcome reconciliations |
| cp_electricity | counsel_representation | Worksite electricity | Meter and activity records | Site, market, period, meter data, device power and recorded durations, shared load and overlap | Reconcile direct readings or time-weighted measured power and separately traced shared load against the meter. Allocate residual load on an evidenced physical driver. | kWh | Each meter interval and work session | Eligible work through cutoff or route exit | Recorded office and remote work sites | per reference flow | Meter boundaries, measured device evidence and reconciled allocation |
| cp_paper | counsel_representation | Office paper and waste | Print, paper stock and waste records | Matter or group key, paper grade, sheet count and mass basis, measured waste, retained material and treatment | Reconcile in-scope print and stock records with weighed or supported waste amounts and the actual confidential treatment route. | kg | Each print batch, stock period and waste pickup | Eligible use and disposal through cutoff or route exit | Selected work sites and waste handoff | per reference flow | Print account, measured mass or grammage and treatment ticket |
| cp_translation | purchased_support | Procured written translation | Supplier work order, deliveries and quantity record | Purchaser, supplier, scope, versions, source words actually processed, dates and supplier boundary | Match ordered and delivered work and documented reprocessing to the engagement. Retain separate evidence of incomplete work where underlying resource use is attributable. | word | Each submission and delivery | Covered work supplied through cutoff or route exit | Actual supplier operations | per reference flow | Protected deliverable or acceptance reference, supplier activity record and inventory coverage |
| cp_process_service | purchased_support | Procured process service | Vendor order and service-return or attempt log | Procurer, recipient scope, supplier, dates, attempt and outcome keys, service mode and travel coverage | Reconcile requested and performed attempts, including unsuccessful work. Match transport and operating inputs to actual coverage and count each attempt once. | Item(s) | Each performed attempt | Covered attempts through cutoff or route exit | Place and vendor route of actual service | per reference flow | Supplier log, verified outcome and compatible coverage evidence |
| cp_storage | purchased_support | Hosted document storage | Supplier usage and system scope records | Matter key, actual occupied bytes, interval hours, data region, replication and billing or tenant boundary | Reconcile occupancy by time and relevant scope to supplier operations and coverage. | GB·h | Each supplier usage interval | Covered storage through cutoff or route exit | Actual hosting region and service tiers | per reference flow | Provider telemetry with occupancy period and boundary |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_completed_engagements | all inventory rows | Sum each exchange separately across the reconciled intake cohort, including eligible failed or repeated work through the applicable end. Divide once by the positive count of completed qualifying engagements. For a single qualifying case observation use its recorded attributable exchanges and one completed engagement. | Traced exchange quantities, cp_engagement, qualifying completion count | Exchange quantity per reference flow | `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_confidential_evidence | Engagement scope and attribution | Keep engagement, time and supplier linkage in controlled records accessible only to authorized reviewers. Export pseudonymous keys, aggregate activity and permitted evidence locators. Suppress client names, privileged content, identifying task narratives and confidential settlement terms. | Protected crosswalk, evidence custodian, scope and claim attribution checks |
| dq_matched_route | Cohort and route comparability | Screen cohort at accepted intake before examining outcomes. Disclose start and stop rules, time and geography, client group scope, case and process variation, exit and open counts, major supplier and activity gaps, and cutoffs and attribution uncertainty. | Intake reconciliations, route/status counts and documented sensitivity analysis |
| dq_observed_resources | Exchange evidence | Require actual measured or traceable activity and compatible upstream inventory. Keep unknown material quantities identifiable and substantiate observed absence. A billed amount or headline hours without matching activity coverage cannot establish resource quantities. | Metering, workflow and supplier use records, material evidence, coverage reconciliations and gap register |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope_and_endpoint | completed_wage_representation | Verify the retained plaintiff-side scope and supplier/recipient linkage. Match the signed and docketed approval and dismissal for the covered claims. Check the recorded cutoff, separate claims and later enforcement and payment records. Reject recommendation-only, unresolved and out-of-route cases as completions. | `unsd-cpc3-82120`, `sdfla-22017-report`, `sdfla-22017-order` |
| v_count_and_allocation | Engagement cohort and shared work | Verify the engagement key, common mandate evidence, positive unique completion count and full intake reconciliation for route averages. Check that repeat and eligible failed activities are retained, distinct claims and actors split, and a physical driver and matched period support shared attribution. Check protected evidence access and release disclosures. | `sdfla-22017-report`, `sdfla-22017-order`, `ec-pef-2021` |
| v_material_inventory | All inventory rows | Verify physical amounts and units against collection and calculation records and validate supplier and treatment coverage. Flag observations that apply monetary transfers as amounts or allocation drivers, duplicate procurement or supplier activity, replace missing material quantities with zero, or omit major out-of-boundary distinctions from disclosure. | `sdfla-22017-report`, `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground inventory of retained plaintiff-side civil wage and overtime representation to district court approval and dismissal |
| downstream_use | secondary_dataset, background_dataset |
| allowed_use | Use for a documented equivalent U.S. federal district court settlement route, matched to case mix, client group scope, activity dates, work sites and procurement boundaries. |
| excluded_use | Other sides or litigation routes, generic legal services, separately procured services, entire-court inventory, case merit or outcomes assessment, and claims of environmental benefits from legal outcomes |
| required_metadata | Reference qualifiers, counted completions, observed waste treatment and route outcomes, case or cohort label, sites and mode, physical activity, data origin, procurement and confidentiality controls |
| required_quality_disclosure | Identify single-engagement observations and their limits, excluded and open work, material gaps and unresolved identities, attribution basis, sensitivity and restrictions protecting recipients. |
| update_trigger | Changes in the eligible approval or completion route, provider or procurement scope, data custody, facilities or digital services, or material shifts in cohort outcomes or resource use |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-82120 | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 410 subclass 82120 and p. 411 subclass 82191. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=410 | Civil party representation scope and neutral conciliation and adjacent service boundaries |
| sdfla-22017-report | official_guidance | U.S. District Court, S.D. Fla., case 1:22-cv-22017-KMW, D.E. 35, magistrate judge report and recommendation, 20 January 2023, pp. 1–4 and cited D.E. 33-1 and 33-2. https://www.govinfo.gov/content/pkg/USCOURTS-flsd-1_22-cv-22017/pdf/USCOURTS-flsd-1_22-cv-22017-0.pdf#page=3 | Evidence of services actually performed, counsel billing and cost scope, settlement filing and recommended disposition |
| sdfla-22017-order | official_guidance | U.S. District Court, S.D. Fla., case 1:22-cv-22017-KMW, D.E. 38, district order entered 30 January 2023, pp. 1–2, p. 1 n. 1 and p. 2 directives 2–5. https://www.govinfo.gov/content/pkg/USCOURTS-flsd-1_22-cv-22017/pdf/USCOURTS-flsd-1_22-cv-22017-1.pdf#page=2 | Actual approving and dismissing order, covered wage claims and disclosure of separate claims and limited enforcement jurisdiction |
| ec-pef-2021 | official_guidance | European Commission Recommendation (EU) 2021/2279, Annex I §§3.2, 4.5 and 4.6.1. https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng | Functional unit, service boundaries, subdivision and physical allocation, and foreground activity data principles |
