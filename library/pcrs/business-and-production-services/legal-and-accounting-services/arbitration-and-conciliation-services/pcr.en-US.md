---
pcr_id: pcr.business-and-production-services.legal-and-accounting-services.arbitration-and-conciliation-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Institution-administered documentary commercial arbitration to electronic award delivery

## 1. Scope and Applicability

Use this PCR for a private, domestic business-to-business arbitration administered by an institution, with two parties that agree to a documents-only merits process and one neutral human arbitrator at a time. The neutral conducts the review and decides the submitted dispute on the record. The institution delivers the signed final merits award electronically to both parties or their designated representatives, with delivery documented. Remote procedural conferences for organizing the written record are eligible. The American Arbitration Association (AAA) supplies U.S. domestic commercial arbitration, and its cited Commercial Rules document agreement to a documentary route, appointment of one arbitrator, the written award and electronic delivery. Apply the PCR only when case records show those characteristics under the documented institution and rules edition.

The wider CPC subclass includes arbitration and mediation of disputes among businesses, between labour and management, and among individuals. This PCR covers only the stated commercial route. It excludes party representation, standalone legal documentation or certification, escrow, ad hoc arbitration, cross-border cases, multi-member tribunals, oral merits hearings, AI-led merits review, and separate mediation or conciliation, negotiated settlements and consent awards. An award that grants no relief may still qualify if it satisfies the declared merits and delivery criteria. This PCR provides life cycle inventory rules for a supplied service.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.legal-and-accounting-services.arbitration-and-conciliation-services |
| classification_refs | CPC 3.0 82191 Arbitration and conciliation services, narrower scope |
| covered_products | Institution-administered domestic business-to-business documentary arbitration with a sole neutral and a signed final merits award delivered electronically |
| excluded_products | Representation of a disputant under CPC 82120, criminal advice or representation under 82110, standalone legal drafting or certification under 82130, escrow and other residual legal services under 82199, court proceedings or enforcement, and the other arbitration and settlement routes excluded in section 1 |
| representative_product | One documentary arbitration case completed through documented electronic delivery of a signed final merits award |
| production_route | Accept an eligible filed case → appoint a neutral and administer written submissions → review and decide on the record → issue and deliver the signed final merits award electronically |
| market_state | Supplied arbitration service at recorded completion of electronic delivery to both parties or their designated representatives |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Administer and decide a documentary arbitration case and deliver the signed final merits award electronically |
| How much | 1 completed arbitration case |
| How well | The record establishes the agreed documentary route, a sole neutral, a signed final merits award, and completed electronic delivery to both parties or their designated representatives |
| How long or cycle | From documented institutional intake through completed electronic delivery of the award. Record the actual activity period and use the matched cohort defined in section 8. |
| reference_flow_link | completed_documentary_arbitration |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed documentary commercial arbitration service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Institution, rules and edition, domestic jurisdiction and two-party commercial scope, recorded agreement to the written merits route, sole-neutral appointment and any serial replacement, procedural conference and service modes, case intake and end dates, electronic delivery evidence for both recipients, cohort and route outcomes, institutional and neutral sites, platform boundary and attribution, and material coverage and gaps |

The reference unit item corresponds to the Tiangong count unit `Item(s)` for one completed case.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_completed_case` | completed_documentary_arbitration | Number of items | item | Count one eligible completed case under cp_case once. Multiple claims, parties, recipients, versions, notices, redelivery attempts and linked refilings do not create additional reference outputs. |
| `measure_electricity` | institution_electricity, neutral_electricity | Energy | kWh | Use read or metered kWh, or integrate measured device power by recorded activity state and duration and reconcile it with the applicable meter boundary. Convert kWh to MJ using 1 kWh = 3.6 MJ only when the linked dataset requires it. |
| `measure_storage` | hosted_document_storage | Stored data over time | GB·h | Use actual occupied byte-hours divided by 10^9 for decimal GB·h. Match tenancy, storage class, region, time window and replication basis to the upstream service. A transfer volume or nominal storage quota alone cannot establish occupation over time. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Institution records intake of a submitted commercial demand and the arbitration agreement for the declared documentary route, with the existing dispute and submissions available as case information |
| starting_condition_role | Case information is the pre-existing subject of the service. Include institutional acceptance checks and subsequent handling, together with the physical resources they require. |
| product_classification_scope | Institution-administered action and attributed work by a sole neutral through electronic delivery of a signed final merits award in one domestic commercial case |
| recursive_input_rule | Link each internal handoff and repeated activity to the same case. Use a bounded supplier process for a purchased component and avoid adding a second whole arbitration dataset for institutional or neutral work already included. |
| upstream_dataset_requirement | Match electricity by supply location and period, match purchased digital services by activity and coverage, and link documented consumed materials and actual treatment routes. When an external neutral supplies a bounded inventory, use it once for the neutral stage and reconcile it against measured or attributed records. |
| disclosure | Declare intake and delivery events, institution and neutral operating sites, provider infrastructure and geography, cohort outcomes and time coverage, data gaps and cut-offs. Document the treatment of equipment manufacture and shared premises and any coverage limits. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_admin` | case_admin_delivery | Include eligible intake screening, appointment support, case administration and document handling, arranging any remote procedural conference, award transmission and retries through completed delivery, or through closure or documented route exit for an attempt without a qualifying award. | `aaa-commercial-rules-2022`, `ec-pef-2021` |
| `sb_neutral` | neutral_review_decision | Include attributable appointment and disclosure work, any remote procedural conference, reviewing the record, decision and preparation of the written award by the appointed neutral. Include resource use by a sequential replacement for the same case where recorded. Resolve overlap between institutional and neutral inventories. | `aaa-commercial-rules-2022`, `ec-pef-2021` |
| `sb_exclusions` | parties, courts and other services | Keep parties' own participation, counsel and separately commissioned experts outside the institution-and-neutral service. Exclude preparation of the dispute or submissions by the parties, separate mediation, court activity, performance of remedies, post-delivery correction and appeal, enforcement and post-delivery retention. Keep fees, deposits, damages, interest and other financial transfers and awarded obligations outside the physical inventory. Use supporting records to identify activities where relevant. | `unsd-cpc3-82191`, `aaa-commercial-rules-2022`, `ec-pef-2021` |
| `sb_digital` | digital activity and ancillary exchanges | Include supported service-side device use and the attributable upstream burdens of hosting, transfers or remote conferences where used. State whether supplier evidence already covers electricity, infrastructure, replication, network or platform components and include each contribution once. Track actual service-side printing, waste and other resources where evidenced even in a documentary case. | `aaa-commercial-rules-2022`, `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| case_admin_delivery | Institutional administration and delivery | required | From eligible case intake to electronic delivery, closure or route exit | Intake, appointment coordination, electronic record management and release | completed_documentary_arbitration |
| neutral_review_decision | Neutral review and decision | conditional | From appointment while work occurs on the covered route | Attributed review, procedural coordination and signed award preparation | Neutral activity linked by case identifier |

### Process: Institutional administration and delivery (`case_admin_delivery`)

#### Inputs

##### Product flows

###### Institution electricity (`institution_electricity`)

Use a separate supply record for each material operating site or supply mix. Exclude electricity already represented in external platform data.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed site electricity across the cohort divided by the matching positive completion count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_institution_electricity`
- Sources: `ec-pef-2021`

###### Hosted electronic case-document storage (`hosted_document_storage`)

Include this input if a third-party storage service is used and its case-document storage can be identified separately. Where the only auditable upstream inventory is for a bundled platform, represent that bounded service once and use the storage records for attribution where appropriate.

- Selected flow: Hosted electronic case-document storage service
- Flow property / unit: Stored data over time / GB·h
- Amount rule: Measured or supplier-documented storage occupation attributed to the cohort and divided by the matching positive completion count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_storage`
- Sources: `ec-pef-2021`

#### Outputs

##### Product flows

###### Completed documentary commercial arbitration service (`completed_documentary_arbitration`)

Count the service at the documented completion of electronic delivery to both parties or their designated representatives.

- Selected flow: Completed documentary commercial arbitration service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_case`
- Sources: `unsd-cpc3-82191`, `aaa-commercial-rules-2022`

### Process: Neutral review and decision (`neutral_review_decision`)

#### Inputs

##### Product flows

###### Neutral electricity (`neutral_electricity`)

Include electricity attributed to the neutral's case work at the actual operating location. For shared premises, reconcile the portion to the institution's or neutral supplier's inventory.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed electricity for neutral activity across the cohort divided by the matching positive completion count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_neutral_electricity`
- Sources: `ec-pef-2021`

Where the institution or neutral uses an additional material or separate purchased service, record one exchange per actual input, such as consumed uncoated office paper, an acquired network data transfer service or a separately supplied remote conference service. Record one net output and actual treatment link for each observed waste stream, such as separately collected office paper waste. Record direct elementary flows only when attributed to the foreground. Emissions from grid generation belong to the electricity supply inventory. Register the corresponding activity and unit evidence per exchange.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_physical` | shared premises, devices and provider resources | Subdivide with direct metering and case or supplier records first. Allocate unavoidable shared resources using measured load and tracked operating-state hours, occupied byte-hours for comparable storage, or another verified physical driver fitted to the resource. Reconcile allocated shares to their source totals and document the driver, period and sensitivity. Staff hours serve as a driver only when supported by a measured relationship. | `ec-pef-2021` |
| `alloc_case_outcomes` | eligible intake cohort | Include same-route administrative and neutral work for attempts ending without a qualifying award, with an output count of zero for these attempts. Include rework and retries once. Keep distinct services and any work after a documented route change in their own inventories. The completed arbitration case is the sole reference output. Award amounts, fee splits, claim values and parties' shares provide no physical allocation basis. | `aaa-commercial-rules-2022`, `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Select an intake-period cohort from the complete eligible route register before considering outcomes. Follow each entry through completed delivery, terminal closure without qualifying delivery, or documented route exit. Include attributable work on the intended route up to that event, including work after the intake period. Keep open cases and their measured activity visible and defer a representative cohort result until the cohort is reconciled. Report delivered, closed without delivery, and exited cases and resource contributions separately. A signed or issued award with a failed transmission or a missing delivery record contributes no completed output unless delivery is later documented. Include suspended cases only to the extent of recorded activity, following their subsequent closure or resumption. A consent award or separate mediation has zero qualifying output and its own activity after the recorded transition. Deduplicate a reopened or refiled case linked to the original attempted service. Treat a genuinely new engagement as distinct only when the obligation and records support it. Disclose one-case observations as cases, with the limits of using them as route averages.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | case_admin_delivery | case outcome and reference output | pseudonymized intake, appointment, activity and award-delivery records | case key and linked refiling keys, intake date, institution, rules edition, jurisdiction, route agreement, neutral appointment and replacement, procedural format, event timestamps, award identifier and version, service confirmation for both recipients, terminal or exit status and date | Reconcile the complete eligible intake register to case events, the signed award evidence and institution's delivery record. Check both required recipients and deduplicate repeated attempts and versions. | item | each intake, status transition and delivery | full intake cohort observed to disposition | assigned institution and neutral case boundary | per reference flow | auditable registry totals, controlled award and delivery evidence, reconciliation of non-award, exit and open outcomes |
| cp_institution_electricity | case_admin_delivery | institutional electricity | meter and institutional activity records | supply site, meter or device, kWh, measured power by state and duration where used, total metered load, case or group key and attributed share | Use direct metering where available. Otherwise integrate measured operating-state power over matched recorded time and reconcile shared loads and overlaps against facility and supplier boundaries. | kWh | each active period and meter interval | matched cohort activity through recorded end events | administration and delivery work locations | per reference flow | submeter readings or device measurements, timed records, attribution and meter reconciliation |
| cp_storage | case_admin_delivery | identifiable third-party document storage | platform tenancy usage and supplier scope records | case or group key, occupied bytes, interval hours, hosting region and storage class, replicated or logical count, supplier boundary and overlap | Sum byte-hours for occupied in-scope storage to each recorded end event. Reconcile use and potential overlap with platform and facility inventories. | GB·h | logged usage interval | case activity through end event | covered case tenancy and reported hosting location | per reference flow | provider telemetry and scope statement, custody and supplier reconciliation |
| cp_neutral_electricity | neutral_review_decision | neutral electricity | neutral activity and power records | linked case key, task and logged duration, supply site, measured kWh or measured power by state, shared coverage and overlap with institution | Obtain traceable work and energy evidence for every neutral who served. Reconcile direct and attributed electricity and any agreed supplier inventory to each actual operating location. | kWh | each work period and meter interval | matched neutral activity through each end event | case-specific on-site or remote neutral work | per reference flow | neutral activity evidence, power or meter records, supply and overlap reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_cases | all inventory rows | Sum each distinct in-scope exchange over the reconciled entry cohort and divide once by the number of unique qualifying cases with completed electronic delivery to both recipients. Require a positive count and retain no-award and pre-exit attempted work in the numerator. | supported case exchange totals, completed case count, cp_case | exchange quantity per reference flow | `aaa-commercial-rules-2022`, `ec-pef-2021` |
| storage_occupation | hosted_document_storage | Multiply measured occupied bytes by the corresponding interval length in hours and sum over the eligible custody period. Divide by 10^9 to express decimal GB·h before applying the cohort denominator. | cp_storage | GB·h for cohort storage | `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_case_trace | case eligibility, outcomes and count | Retain verifiable case links in a protected ledger. Publish only appropriately aggregated, de-identified qualifiers and evidence references. Report omitted or open cases and reconcile counts against the full eligible intake register. | controlled case and service logs, time coverage, cohort reconciliation |
| dq_resource_trace | institutional and neutral inputs and wastes | Document time, site, measurement and supplier scope per exchange. Preserve activities attributable to failed attempts and report overlaps removed and significant gaps. An observed absence requires evidence. | meter records, activity and supplier scopes, waste evidence, gap register |
| dq_comparability | representative cohort | Describe observed variation in duration, document and digital activity, disputes and procedural complexity, and case outcomes. Disclose cut-offs, geographic and temporal representativeness, uncertainties and use limits. | cohort distributions, activity coverage, sensitivity and background data provenance |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `vr_scope_output` | completed_documentary_arbitration | Verify a documented eligible agreement and appointment, documentary merits route, signed final merits award and completed electronic delivery to both parties or their designated representatives. Count one linked case once. Flag mixed proceedings and missing delivery or appointment evidence. | `unsd-cpc3-82191`, `aaa-domestic-commercial-service`, `aaa-commercial-rules-2022` |
| `vr_cohort` | cohort and normalization | Reconcile all eligible intake records to qualifying delivery, closure, route exit or open status. Verify full recorded activity through the relevant boundary and retention of eligible aborted work and retries. Reject a normalized result when the reconciled denominator is zero. Keep incomplete cohort coverage explicit. | `aaa-commercial-rules-2022`, `ec-pef-2021` |
| `vr_inventory` | all inventory rows | Verify separately attributable administrator, neutral and supplier activity, units, upstream and treatment links, absence evidence, and matching cohort boundaries. Check for duplicate charges of shared electricity, hosting, or internal handoffs and for currency applied as a physical quantity or allocation driver. Flag missing material evidence as incomplete. | `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground inventory for a completed institution-administered documentary commercial arbitration case |
| downstream_use | secondary_dataset, background_dataset |
| allowed_use | Use for a documented equivalent domestic two-party, sole-neutral documentary route and electronic delivery boundary, matched to period, provider geography, co-served outcomes and case mix. |
| excluded_use | Generic legal practice, stand-alone ADR administration, party representation, court litigation, mediation or settlement, oral merits hearings, panels, cross-border arbitration, enforcement, and comparative claims about justice outcomes or avoided court burdens |
| required_metadata | Reference qualifiers, cohort and positive completion count, intake-to-disposition period, route and parties' service boundary, administrator and neutral supplier scope, geography and digital infrastructure links, resource records, and outcome/retry reconciliation |
| required_quality_disclosure | Distinguish cohort and individual-case observations. Report incomplete attribution, unresolved identities, omissions, background coverage and sensitivity of shared-resource drivers and closure outcomes. |
| update_trigger | Changed rules or case supply route, neutral configuration, delivery mode, facility or platform supply, recording and allocation criteria, or materially changed case mix or outcome frequency |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-82191 | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 410–411, especially subclass 82191. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=411 | Classification coverage and distinction from party representation and other legal services |
| aaa-domestic-commercial-service | handbook | American Arbitration Association, Commercial Dispute Resolution, domestic commercial clause and commercial arbitration service description. https://www.adr.org/industries/commercial/ | Evidence of an institution offering domestic commercial arbitration as a supplied service |
| aaa-commercial-rules-2022 | standard | American Arbitration Association, Commercial Arbitration Rules and Mediation Procedures, rules effective 1 September 2022, R-4, R-17–R-21, R-45, R-48–R-54, R-55–R-59 and E-4, E-6. https://www.adr.org/media/lwanubnp/2025_commercialrules_web.pdf | Intake, neutral appointment and replacement, documentary process, signed award, electronic delivery and distinctions among consent awards, courts, fees and possible termination |
| ec-pef-2021 | official_guidance | European Commission Recommendation (EU) 2021/2279, Annex I §§3.2, 4.5 and 4.6.1. https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng | Functional unit and boundary, subdivision and physically based allocation, company-specific activity evidence |
