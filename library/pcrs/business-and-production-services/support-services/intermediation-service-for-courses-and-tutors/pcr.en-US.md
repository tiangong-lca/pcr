---
pcr_id: pcr.business-and-production-services.support-services.intermediation-service-for-courses-and-tutors
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Digital intermediation for one-to-one postsecondary Calculus II tutoring

## 1. Scope and Applicability

This PCR covers the paid digital marketplace service that connects an adult postsecondary learner with an independent tutor and coordinates one delivered, accepted and financially closed one-to-one Calculus II lesson. CPC 3.0 subclass 85710 includes compensated matching for instruction or tutoring by a separate supplier. This PCR is limited to the specified course, age eligibility, individual lesson format and digital marketplace route. The marketplace arranges the session and reconciles its closure. The tutor supplies instruction under a separate engagement with the client.

A first-person featured review on Wyzant tutor profile 7725616 describes attending actual tutoring sessions for a college Calculus II course. The tutor responds on that profile. Wyzant's Davis Calculus listing also shows first-person receipt of tutoring during a separate intensive online Calculus II course, linked to profile 9988926. An online college course does not establish that the tutoring took place online. Wyzant's review policy requires at least one lesson with that tutor and ties review submission to a submitted lesson. Its Independent Tutor Agreement and payment policy establish the marketplace role, separate tutoring engagement, platform compensation and distinct payment records. The public cases support actual service delivery and platform connection. Learner age, teaching mode, exact session scope, applicable commercial terms, payer and financial closure require matched, nonpublic records for the modeled session.

Exclude primary or secondary school tutoring, underage learners, group tutoring, institutional contracts without a separately reconciled eligible session, platform-supplied teaching, university course provision, stand-alone advertising, stand-alone virtual-classroom software and independent payment processing. Record the actual lesson mode. This inventory covers digital coordination only. Quantify any material jointly supplied classroom or video function separately from the platform's mediation, based on observed resource use and compatible boundaries.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-service-for-courses-and-tutors |
| classification_refs | CPC 3.0 85710 Intermediation service for courses and tutors, narrower scope |
| covered_products | Paid digital intermediation of one completed one-to-one Calculus II lesson between an adult postsecondary learner and an independent tutor |
| excluded_products | Teaching, course enrollment and tuition, learning materials, other age or course categories, group classes, independent advertising, stand-alone classroom software and external payment processing |
| representative_product | One distinct booked, delivered, accepted and financially closed lesson intermediation |
| production_route | Verify marketplace match and scheduling, link the tutor's delivered lesson record, reconcile acceptance and attributable commercial closeout |
| market_state | Lesson occurred, the learner's acceptance is evidenced and the same episode's tutoring payment and marketplace compensation are reconciled at the stated cut-off |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Connect the learner with a separate tutor, coordinate and close one eligible paid tutoring arrangement |
| How much | One distinct eligible mediated lesson that actually occurred and closed |
| How well | Verify adult postsecondary eligibility, Calculus II, one-to-one instruction by a separate provider, actual marketplace action, learner acceptance and financial closeout of the same session |
| How long or cycle | From attributable marketplace search and coordination through the session's documented payment disposition and closure cut-off |
| reference_flow_link | `closed_lesson_mediation` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Closed digital intermediation for one-to-one postsecondary Calculus II tutoring |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | De-identified session and eligible learner status; Calculus II and one-to-one scope; independent tutor and client roles and platform role; marketplace action and separate actual lesson mode; acceptance and financial settlement evidence; remuneration coverage and payer role; closure cut-off and exception status; resource boundaries and material gaps |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_closed_lesson` | closed_lesson_mediation | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one distinct eligible closed episode. Account, offer and schedule records, lesson duration, different bill lines, rescheduling of one lesson and repeated submission do not increase this count. |
| `measure_power` | coordination_electricity, closeout_electricity | Energy | kWh | Use measured electricity or multiply measured power in kW by matching operating hours. Use nonoverlapping supply, period and resource scopes when combining records. |
| `measure_hosting` | coordination_compute | Service time | h | Use actual instance hours for a defined comparable hosted computing class and supplier boundary. Time spent receiving instruction is not a compute activity measurement. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A documented digital marketplace engagement for an eligible adult postsecondary learner seeking one-to-one Calculus II tutoring with an independent provider |
| starting_condition_role | foreground_start |
| product_classification_scope | Actual marketplace-side search, matching, communication and lesson coordination, plus attributable reconciliation and exception work through closure |
| recursive_input_rule | Link each purchased component once under its evidenced boundary. Link a purchased computing exchange only for the supplied activity reconciled with direct electricity. |
| upstream_dataset_requirement | Match electricity region or supplier resource class, period and physical unit to workload evidence. Document any shared classroom infrastructure and supplier resource overlap. |
| disclosure | Declare eligibility evidence, lesson mode, actual marketplace responsibilities, closure and exception cut-offs, supplier coverage, physical allocation and material gaps. Exclude private learner details, instructional content and payment amounts from publication. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_roles` | coordinate_lesson | Include digital matching and coordination with an independent tutor engaged by the client. Separate actual tutoring, teaching preparation, travel, premises, learning materials and course tuition from the platform process. Exclude advertising without actual mediation and independent instruction platforms. | `unsd-cpc3-85710` `wyzant-independent-agreement` `wyzant-college-calculus-profile` |
| `boundary_digital` | coordinate_lesson | Count evidenced platform-side catalog, search, scheduling, case communication and the matching purchased compute. Use actual functions and workload records to separate any shared video or virtual classroom electricity and hosting from mediation. Reject attribution based on course mode, lesson duration or assumed learner or tutor equipment. | `wyzant-calculus-listing` `wyzant-independent-agreement` `ghgp-product-standard` |
| `boundary_closeout` | reconcile_lesson | Include actual platform work to receive lesson records, reconcile acceptance and settlement, or resolve an exception. Keep tuition, tutor pay, fees, refunds and tax as contextual evidence, and treat independent payment processing separately. | `wyzant-payment` `wyzant-disputed-payment` `ghgp-product-standard` |
| `boundary_cutoff` | reconcile_lesson | Reconcile the actual session and documented applicable remuneration at the declared closure cut-off. A submitted lesson, prepayment, public review or pending dispute alone does not establish acceptance or financial closure. | `wyzant-review-gate` `wyzant-payment` `wyzant-disputed-payment` |

## 6. Process Inventory Structure

Document each other material provider exchange separately when evidenced, with a measured or collected quantity, compatible upstream coverage and a physical basis. Include actual additional mediation-only storage, data transfer, workplace utilities, equipment service or waste treatment with the same controls. Where material shared classroom loads cannot be separated using resource evidence, disclose the gap and withhold a representative mediation-only result for that case or cohort.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| coordinate_lesson | Coordinate an independent tutoring lesson | required | From attributable marketplace discovery through confirmed eligible scheduling and coordination | Bring independent tutor and adult learner together for a distinct individual lesson | Per closed_lesson_mediation |
| reconcile_lesson | Reconcile lesson and marketplace compensation | required | Through evidenced acceptance and financial closure or documented final cancellation disposition | Verify the delivered and settled episode, handle any documented platform exception and count eligible outputs | closed_lesson_mediation |

### Process: Coordinate an independent tutoring lesson (`coordinate_lesson`)

#### Inputs

##### Product flows

###### Marketplace coordination electricity (`coordination_electricity`)

Include electricity used by platform-operated resources to run eligible matching and coordination, reconciled with other workloads and purchased services.

- Selected flow: Grid electricity delivered to the marketplace coordination site
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable meter kWh or measured kW multiplied by matching operating hours from cp_coordination_power.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_coordination_power`
- Sources: `ghgp-product-standard`

###### Purchased marketplace coordination computing (`coordination_compute`)

Include actual purchased compute for eligible coordination when a compatible supplier inventory is available. Reconcile supplier-covered electricity and capacity with the foreground and other services.

- Selected flow: Purchased virtual computing service for lesson coordination
- Flow property / unit: Service time / h
- Amount rule: Use attributable instance hours from cp_coordination_compute for the matching capacity class, workload and coverage.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_coordination_compute`
- Sources: `ghgp-product-standard`

### Process: Reconcile lesson and marketplace compensation (`reconcile_lesson`)

#### Inputs

##### Product flows

###### Marketplace closeout electricity (`closeout_electricity`)

Include separately attributable provider electricity for settlement reconciliation or documented exception handling. Exclude electricity already attributed in coordination or covered by a purchased service.

- Selected flow: Grid electricity delivered to the marketplace closeout site
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable measured electricity or measured power and matching operating hours from cp_closeout_power.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_closeout_power`
- Sources: `wyzant-disputed-payment` `ghgp-product-standard`

#### Outputs

##### Product flows

###### Closed lesson intermediation (`closed_lesson_mediation`)

Count the paid marketplace service when the independent tutor delivered the distinct eligible lesson, the client accepted it and the tutoring payment and platform compensation have closed at the declared cut-off.

- Selected flow: Closed digital intermediation for one-to-one postsecondary Calculus II tutoring
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_lesson`
- Sources: `unsd-cpc3-85710` `wyzant-independent-agreement` `wyzant-payment` `wyzant-disputed-payment`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct` | exclusive platform resources | Subdivide by provider, responsibility and observed workload. Attribute exclusive resources directly, and reconcile purchased and foreground resources once. Keep tutor and learner instruction resources outside mediation. | `wyzant-independent-agreement` `ghgp-product-standard` |
| `allocate_shared` | shared marketplace resources | Allocate indivisible attributable totals using a documented physical driver for the same service class, such as comparable measured compute occupancy or measured work time at comparable load. Use a positive denominator across all users of the measured resource, including noneligible and classroom functionality where shared, and reconcile total and residual amounts. | `ghgp-product-standard` |
| `allocate_exceptions` | rescheduling, cancellation and settlement exceptions | Attach evidenced rescheduling, submission corrections, reversals and dispute work to the same episode when linked. Keep attributable work from canceled, rejected or failed comparable attempts in a defined closed cohort. A no-show or a fully reversed episode has zero eligible output even if a separate cancellation fee was collected. | `wyzant-payment` `wyzant-disputed-payment` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Use de-identified record links across the marketplace engagement, lesson delivery, acceptance and settlement. Record eligibility as a verified flag without identity or birth date. Record the latest evidenced disposition at the stated cut-off and keep an auditable status trail for changed dates, duplicates, refunds and cancellation. A partial price adjustment can preserve one output only if the eligible lesson was delivered and accepted, the final applicable tutoring payment and positive platform compensation are reconciled, and commercial closure is documented. A booking or charge by itself, including advance payment, does not prove service delivery. For cohort use, disclose the observation period and closure rule and withhold representative normalization while a material disposition or resource gap is unresolved.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_coordination_power | coordinate_lesson | coordination_electricity | Meter and coordination workload record | Meter scope, kWh or measured kW and matching operating time, workload class, shared and supplier coverage | Reconcile platform-operated use to the resource period and documented matching and scheduling workload | kWh | Each attributable resource period | Observed discovery and coordination work | Platform electricity supply region and operated boundary | per reference flow | Meter or measured load, workload and allocation records |
| cp_coordination_compute | coordinate_lesson | coordination_compute | Purchased compute activity record | Supplier boundary, defined capacity class, actual instance hours, eligible workload share and covered resources | Match supplier hours to workload and confirm capacity and electricity coverage in the linked inventory | h | Each supplier resource period | Actual contracted use for eligible coordination work | Supplier service region and covered operations | per reference flow | Actual service utilization and reconciled upstream inventory |
| cp_closeout_power | reconcile_lesson | closeout_electricity | Meter and closeout activity record | De-identified episode or cohort key, meter kWh or measured kW and duration, actual provider reconciliation activity, other-stage overlap | Match observed provider workload including documented exception work and remove supplier or prior stage overlap | kWh | Each applicable closeout period | Actual closeout and exception activity through cut-off | Marketplace closeout electricity supply region | per reference flow | Meter or measured power and scoped provider activity record |
| cp_lesson | reconcile_lesson | closed_lesson_mediation | Matched marketplace, lesson, acceptance and settlement records | De-identified episode key, verified eligibility, roles and actual coordination, lesson mode, delivery and acceptance, applicable terms and payer, settlement and adjustments, cut-off | Join actual marketplace and tutor records with learner acceptance and commercial settlement for the same distinct session and document the final disposition | Item(s) | Each closeout or evidenced status revision | Engagement start through declared closure cut-off | Eligible retail market and actual marketplace provider | per reference flow | Matched engagement, delivered lesson, acceptance and reconciled fee coverage and tutoring payment |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_closed` | closed_lesson_mediation | Count 1 Item(s) per distinct eligible delivered and accepted episode with evidenced paid platform work and closed settlement at the cut-off. Count zero for confirmed non-delivery, rejection or full reversal. Record unresolved episodes separately. | cp_lesson and matched lesson, acceptance and settlement records | Distinct eligible closed episodes | `wyzant-review-gate` `wyzant-payment` `wyzant-disputed-payment` |
| `calculate_power` | coordination_electricity, closeout_electricity | Sum attributable measured kWh or measured kW times matching operating hours, after reconciling overlapping scopes and applicable physical allocation shares. | cp_coordination_power, cp_closeout_power and documented allocation | Attributable kWh by supply and activity | `ghgp-product-standard` |
| `normalize_inventory` | all inventory rows | Divide reconciled physical exchange totals once by the positive count of eligible closed episodes for the same episode or closed cohort. Apply consistent temporal and provider scope. | Actual exchange totals and eligible episode count from cp_lesson | Inventory per declared reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_marketplace` | coordinate_lesson | Verify adult postsecondary and Calculus II eligibility, one-to-one scope, separate supplier engagement and actual marketplace coordination. Verify the actual teaching mode independently of the course modality. | De-identified eligibility flag, approved scope, provider role and coordination and lesson records |
| `quality_closeout` | closed_lesson_mediation | Require matched acceptance, service, tutoring payment, platform remuneration and settled disposition at the same cut-off. Deduplicate submissions, schedule changes and remittances. | cp_lesson and applicable terms and scoped settlement, delivery and acceptance records |
| `quality_resources` | all inventory rows | Verify physical units, matched period and coverage, shared resources and attribution. Distinguish an evidenced absence of use from an unresolved amount or boundary. | Calibrated or traceable resource records, workload attribution and supplier scope |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | coordinate_lesson | Verify digital intermediation with a separately engaged tutor and match the same session to documented adult eligibility, postsecondary Calculus II and actual one-to-one delivery. Exclude unmatched directory use and provider-supplied instruction. | `unsd-cpc3-85710` `wyzant-college-calculus-profile` `wyzant-independent-agreement` |
| `validate_output` | closed_lesson_mediation | Verify 1 Item(s) only for a distinct matching delivered session with evidenced client acceptance, platform remuneration and final financial closure. Flag unresolved payment or settlement disputes and avoid treating canceled bookings or pending reviews as output. | `wyzant-review-gate` `wyzant-payment` `wyzant-disputed-payment` |
| `validate_inventory` | all inventory rows | Require units, resource coverage, nonoverlapping provider and teaching boundaries, a positive denominator and justification for physical allocation. Flag unsupported measures, double counted loads and unresolved material resources. | `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Environmental inventory for one closed paid digital intermediation of eligible one-to-one Calculus II tutoring |
| downstream_use | background_dataset |
| allowed_use | Environmental accounting for comparable marketplace routes with documented roles, closure criteria and provider resource boundaries |
| excluded_use | Teaching, coursework or educational outcomes, payment or fee advice, tutor and learner devices, independent financial clearing and advertising inventories |
| required_metadata | De-identified reference qualifiers, delivery mode, participation and service eligibility, acceptance and closure cut-off and resource supplier evidence |
| required_quality_disclosure | Evidence gaps, confirmed exception treatment, workload and physical allocation scope, classroom separation and overlapping supplier coverage |
| update_trigger | Change in eligible service route, party responsibilities, lesson or settlement eligibility, classroom integration or actual resource attribution |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85710 | `official_guidance` | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, p.455, subclass 85710. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=455 | Compensation for bringing clients and tutors together, with instruction provided separately |
| wyzant-college-calculus-profile | `literature` | Wyzant tutor profile 7725616, Featured Review, first-person report of actual meetings for a college Calculus II course and tutor response, accessed 3 December 2026. https://www.wyzant.com/Tutors/NY/Coram/7725616/ | Actual college Calculus II tutoring and a platform record linking the learner and tutor |
| wyzant-calculus-listing | `literature` | Wyzant Davis Calculus tutors, card linked to tutor profile 9988926, featured first-person account of receipt of tutoring during an online Calculus II course, accessed 3 December 2026. https://www.wyzant.com/Davis_CA_calculus_tutors.aspx | Separate reported delivery example, with course mode independent of tutoring mode |
| wyzant-review-gate | `literature` | Wyzant Help Center, How do I write a review of my tutor?, eligibility and public posting, accessed 3 December 2026. https://support.wyzant.com/students-parents/lessons/how-do-i-write-a-review-of-my-tutor/ | At least one lesson with the tutor, tutor lesson submission and review moderation |
| wyzant-independent-agreement | `literature` | Wyzant, Independent Tutor Agreement, sections 1–6, accessed 3 December 2026. https://support.wyzant.com/tutors/tutor-account/independent-tutor-agreement/ | Independent instruction and separately compensated marketplace role |
| wyzant-payment | `literature` | Wyzant Help Center, How payment on Wyzant works, charge, receipt and refund sections, accessed 3 December 2026. https://support.wyzant.com/students-parents/student-account/how-payment-on-wyzant-works/ | Lesson submission and payment evidence including the distinction between prepayment and actual delivery |
| wyzant-disputed-payment | `literature` | Wyzant Help Center, Why is there no payment date for a lesson I just submitted?, accessed 3 December 2026. https://support.wyzant.com/tutors/tutor-payments/why-is-there-no-payment-date-for-a-lesson-i-just-submitted/ | Submitted lesson or cancellation fee subject to payment hold and later disposition |
| ghgp-product-standard | `standard` | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Boundary, physical data collection, allocation and disclosure |
