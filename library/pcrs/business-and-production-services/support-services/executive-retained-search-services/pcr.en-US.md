---
pcr_id: pcr.business-and-production-services.support-services.executive-retained-search-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Completed retained executive search for one position

## 1. Scope and Applicability

This PCR covers an external search firm engaged as the sole search provider for one named executive or senior management vacancy, with a professional fee payable for the search work even if the client makes no hire. The firm agrees the role profile with the client, actively identifies and contacts prospects, assesses candidates against the profile, and presents a confidential shortlist and assessment record. Include the contracted interview coordination, offer support or closeout work completed within the documented assignment. The client retains the selection and appointment decision. [Sources: `unsd-cpc3-retained-search`, `cornell-search-firm-guide`, `fresno-fire-chief-search-2022`]

One completed service requires evidence of delivery and client acceptance of the agreed search work for that vacancy. A completed search may end without a hire when the client accepts the contracted deliverables and records that outcome. Cancellation, a hold, a vacancy filled independently and a final invoice establish no output by themselves. Exclude placement paid solely on hire, acting appointments and temporary staffing, client-only recruiting, grouped vacancies without separately contracted and accepted search outputs, onboarding, employee work and post-hire follow-up. Warranty replacement after acceptance is separate rework of the original service and adds no output under this PCR. [Sources: `unsd-cpc3-retained-search`, `cornell-search-firm-guide`, `tamus-gallagher-retained-agreement-2022`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.executive-retained-search-services |
| classification_refs | CPC 3.0 85111, narrower |
| covered_products | One client-accepted, externally supplied, exclusive retained search for one executive or senior management vacancy |
| excluded_products | Success-only permanent placement, client-only recruiting, temporary staffing, bundled vacancies without separately accepted outputs, abandoned assignments, onboarding and standalone post-hire work |
| representative_product | Accepted retained search for one senior vacancy with delivered confidential shortlist, assessment and contracted closeout |
| production_route | Agree role and retained mandate → research and approach candidates → screen and assess → present confidential shortlist → complete and record agreed closeout |
| market_state | Completed retained search service with agreed deliverables accepted for one vacancy |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver one completed external retained executive search with confidential candidate assessment and accepted closeout |
| How much | One accepted assignment for one defined senior vacancy |
| How well | The client verifies agreed screening, documented delivery of the confidential shortlist and assessment, and completion of the agreed closeout, with a recorded disposition |
| How long or cycle | Actual assignment from authorized role-specific kickoff through client acceptance following delivery and contracted closeout, including repeat work before acceptance |
| reference_flow_link | `completed_search` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed retained executive search for one position |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Pseudonymous engagement and vacancy IDs; role seniority; agreed geography and recruitment channels; exclusivity and hire-independent fee evidence; dates and evidence for actual kickoff through delivery and acceptance; screening criteria and actual workload with counting rules; contract-specific closeout and appointment or no-hire disposition; any cancellation or restart and warranty status; provider and integral customer activity split; remote and onsite work and travel coverage; supplier and shared-resource coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `search_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count each delivered and accepted engagement–vacancy combination once using cp_search. Prospects, interviews, shortlist versions, fee milestones and appointments are workload, commercial or outcome records. Include the work of repeat rounds under that reference flow. |
| `travel_units` | air_travel, car_travel | Passenger distance | pkm | Use itinerary leg distance times the number of in-scope travellers on that leg for passenger-kilometres. Use verified vehicle occupancy for a vehicle-kilometre source inventory. Reconcile separate legs without applying passenger and vehicle distance twice. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Signed single-vacancy mandate with role requirements, exclusivity and terms showing the fee for contracted search work does not depend solely on the client making a hire |
| starting_condition_role | foreground_start |
| product_classification_scope | Standalone client-accepted retained executive search for one defined vacancy through delivery and agreed closeout |
| recursive_input_rule | Earlier search reports or reusable prospect records are starting information. Include current use of shared systems and work for the target mandate and trace separately purchased support once. Keep a separate abandoned engagement and its recorded burden distinct unless the client documents a continuation under the same or superseding mandate. |
| upstream_dataset_requirement | Match supply geography and technology to observed electricity, asset production, recruitment platform and transport resources. Use coverage records for actual purchased supporting services and do not duplicate supplier-covered operations. |
| disclosure | Assignment and vacancy IDs, actual activity and acceptance timeline, screened and rejected workload, cancelled or repeat work, scope split, digital and travel coverage, shared allocation and missing records |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_search_work` | Include work for the mandate from role briefing and profile approval through research, any agreed advertising, outreach, screening, verification, shortlist presentation and contracted interview or negotiations support and closeout. Include all actual rounds, including time and resources spent on prospects who decline or are rejected. Retain linked delivery and acceptance records for the same vacancy. | `unsd-cpc3-retained-search` `fresno-fire-chief-search-2022` `tamus-gallagher-retained-agreement-2022` |
| `boundary_responsibility` | Include the firm's attributable operations and any customer- or candidate-side resources specifically required to deliver the commissioned search, such as a joint role briefing or approved interview trip. Keep separately the customer's independent sourcing, final hiring decision, employment contract, onboarding and subsequent employee activity. Screen service delivery and any distinct purchaser-side resources separately to preserve comparability and avoid overlap. | `cornell-search-firm-guide` `fresno-fire-chief-search-2022` `tamus-gallagher-retained-agreement-2022` |
| `boundary_completion` | An agreed pause or repeat round carried under the same vacancy and continuing mandate stays on that assignment. A terminated assignment with no accepted agreed delivery generates zero reference output. Store its attributable resources in a separate record. When reopening, use documented continuity and resource lineage to decide which prior work belongs to the completed mandate, then reconcile each included record once. A new mandate without that continuity starts a separate record. Record later warranty work separately linked to the original search, with its own cutoff and zero additional output. | `tamus-gallagher-retained-agreement-2022` `fresno-fire-chief-search-2022` `tamu-single-role-search-2017` `ghgp-product-standard` |

## 6. Process Inventory Structure

Use one foreground search process with separate work records for briefing, research and outreach, screening and verification, shortlist and interview support, and closeout. Candidate files and shortlist copies evidence work inside that process. Include material purchased advertising, verification, videoconferencing or other ancillary services, rail or hotel services, utilities, consumables and waste where evidenced, with a separate exchange for each actual flow and documented supplier coverage. Record a direct elementary release only for an evidenced foreground exchange and named receiving compartment.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retained_search | Run and close the commissioned executive search | required | One eligible single-vacancy assignment with accepted deliverables | foreground_production | per reference flow |

### Process: Run and close the commissioned executive search (`retained_search`)

#### Inputs

##### Product flows

###### Office and endpoint electricity (`work_electricity`)

Attributable electricity drawn from the grid at the recruiter and any sites performing integral search work. Split actual supplies and reconcile nested meters.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Metered and allocated electricity per reference flow from cp_resources.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resources`
- Source ids: `ghgp-product-standard`

###### Laptop production share (`laptop_share`)

Include the documented share of production of each laptop used for the search if separately represented. Keep its operation in the metered electricity or covering supplier inventory.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable laptop production share per reference flow from cp_assets.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Source ids: `ghgp-product-standard`

###### Hosted recruitment platform service (`hosted_recruitment`)

Include when an actual hosted recruitment platform supports the search and its coverage can be reconciled. A tenant service interval may be expressed as a fraction of a documented supplier inventory item. A fee, login count or invoice line alone cannot support that fraction.

- Selected flow: Hosted recruitment platform service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Allocated supplier inventory item fraction per reference flow from cp_hosting.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hosting`
- Source ids: `ghgp-product-standard` `tamus-presidential-search-order-2023`

###### Search-related air passenger service (`air_travel`)

Include evidenced flights for agreed search work and interview travel. Keep distinct route and cabin assumptions where they affect upstream inventory. Exclude commuting and relocation.

- Selected flow: Air passenger transport service
- Flow property / unit: Passenger distance / pkm
- Amount rule: Attributable flight passenger-kilometres per reference flow from cp_travel.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_travel`
- Source ids: `tamus-gallagher-retained-agreement-2022` `fresno-fire-chief-search-2022` `ghgp-product-standard`

###### Search-related car passenger service (`car_travel`)

Include evidenced car travel for agreed search work and interviews. Match vehicle and actual occupancy to the selected inventory and exclude commuting and relocation.

- Selected flow: Passenger car transport service
- Flow property / unit: Passenger distance / pkm
- Amount rule: Attributable car passenger-kilometres per reference flow from cp_travel.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_travel`
- Source ids: `tamus-gallagher-retained-agreement-2022` `fresno-fire-chief-search-2022` `ghgp-product-standard`

#### Outputs

##### Product flows

###### Delivered and accepted search (`completed_search`)

The completed service leaves the provider boundary when the client has received and accepted the agreed shortlist, assessments and search closeout. Keep confidential records under access control and expose only a traceable pseudonymous link in the inventory.

- Selected flow: Completed retained executive search for one position
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_search`
- Source ids: `unsd-cpc3-retained-search` `cornell-search-firm-guide` `fresno-fire-chief-search-2022`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `allocate_to_assignment` | Use mandate and vacancy keys to assign directly logged resources. Include sourcing, evaluation and closeout for both selected and rejected candidates in that search. Use candidate counts and time as workload evidence. A shortlist, person, appointment, payment or reused file carries no independent co-product. | `unsd-cpc3-retained-search` `fresno-fire-chief-search-2022` `ghgp-product-standard` |
| `allocate_shared_work` | Subdivide shared work, sites and supplier resource pools where records permit. Allocate residuals by a causal resource driver on the same pool and interval, such as attributable device use, occupied workstation time, measured platform resource demand or logged recruiter time for a genuinely time-driven office pool. Include all consumers, open and abandoned searches and non-search work in the matching total. Document exclusions, unassigned residuals and alternative-driver sensitivity where material. Do not substitute divided client fees or candidate counts for resource use. | `ghgp-product-standard` |
| `reconcile_reimbursement` | Deduplicate the underlying transport or support purchase by receipt or trip leg, role and service interval. Trace customer-paid, recruiter-paid, reimbursed and fee-inclusive records to one physical exchange. If a supplier inventory already covers the exchange, reconcile that scope before adding any separate resources. Monetary service fees, milestones, expense reimbursements and employee compensation are accounting records. | `tamus-gallagher-retained-agreement-2022` `tamus-presidential-search-order-2023` `fresno-fire-chief-search-2022` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_search | retained_search | completed_search | Signed mandate, stage ledger and delivery and acceptance evidence | pseudonymous assignment and vacancy keys, fee and exclusivity terms, role specification and required milestones, dated activity and scope changes, delivered version, receipt and acceptance, outcome, pauses, repeat rounds and cancellation or warranty links | Reconcile uniquely keyed phase and outcome records to the agreed deliverables and client acceptance. Verify who performed each activity and preserve access-controlled underlying records. | Item(s) | each mandate and scope or acceptance event | kickoff through accepted closeout | provider and integral client interfaces | per reference flow | signed terms, approved role and dated acceptance record for actual delivery |
| cp_resources | retained_search | work_electricity | Meter and use-time records | site, supply and period, meter hierarchy and kWh, operating power and device time where metering is unavailable, work and occupancy hours by role and phase, pool totals and coverage | Extract attributable meter readings and reconcile to site records. Integrate recorded operating time and measured load where appropriate, then allocate the residual pool using a consistent denominator. | kWh | each interval and site | actual commissioned activity | provider and integral client work sites | per reference flow | meter/measurement and scoping evidence, time records and partition reconciliation |
| cp_assets | retained_search | laptop_share | Asset register and utilization records | model, production inventory scope, lifetime use or independently measured inventory-period share, logged mandate use and total use in the same basis | Match actual device and production inventory records. Work from evidenced cumulative life or an audited period share. Track preceding allocations. | Item(s) | each device and period | actual commissioned activity with lifetime reconciliation | provider and integral client work sites | per reference flow | asset register, use logs, lifetime or interval evidence and allocation ledger |
| cp_hosting | retained_search | hosted_recruitment | Supplier boundary and tenant resource records | tenant or workload key, region and interval, measured process/storage demand, matching pool totals, unit and supplier coverage of operations, network and hardware | Match demand and supplier coverage for the same technology and interval. Retain separate component shares where drivers differ and reconcile overlap with separately recorded resources. | Item(s) | each supplier interval | actual assignment-attributable hosting | declared provider and data region | per reference flow | supplier unit definition and scope, workload logs, reconciled activity |
| cp_travel | retained_search | air_travel, car_travel | Meeting itinerary, receipt and reimbursement ledger | mandate and traveler role, agreed activity, unique leg ID, completed status, mode and class, measured or documented origin and destination distance, occupants, payer, refund and supplier coverage | Match actual travelled legs to agreed activity and reconcile all payment and reimbursement records for the same leg. Allocate multi-purpose journeys with documented physical attribution. | pkm | each completed leg | actual search work through completion | all included route geographies | per reference flow | dated trip evidence and distance basis, occupancy and coverage, duplicate reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `attribute_electricity` | work_electricity | Sum directly measured kWh, separately measured endpoint load times operating hours divided by 1000 when measured in watts, and the attributed residual meter pool after removing nested components. Apply the assignment driver divided by total pool driver to each residual interval. | cp_resources | attributable kWh per reference flow | `ghgp-product-standard` |
| `attribute_assets_and_hosting` | laptop_share, hosted_recruitment | Determine device production share by mandate use divided by evidenced lifetime use or by multiplying a reconciled interval production share by the matching within-interval use share. For hosting multiply a supplier inventory amount by attributable use divided by corresponding total use for the same resource and interval. Enforce positive matched denominators and reconcile attributed shares. | cp_assets, cp_hosting | attributed item fraction per reference flow | `ghgp-product-standard` |
| `attribute_travel` | air_travel, car_travel | Sum the included passenger-kilometres from actual legs per mode after deduplication and any documented purpose allocation. When applicable, link to a matched vehicle inventory using evidenced occupancy and preserve the original passenger-distance basis. | cp_travel | attributable pkm per reference flow | `tamus-gallagher-retained-agreement-2022` `ghgp-product-standard` |
| `normalize_assignment` | all inventory rows | Sum exchanges over the completed mandate, including unsuccessfully screened candidates and linked repeat rounds before acceptance. For a cohort divide the sum of attributable resources by the positive count of unique eligible completed assignments of comparable scope. Keep abandoned engagements and later warranty work visible in separate linked records. | cp_search, attributed exchange quantities | exchange amount per reference flow | `ghgp-product-standard` `tamus-gallagher-retained-agreement-2022` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_acceptance` | completed_search | Verify the mandate, the version of each agreed delivered record and independent client acceptance. Search firm appointment or hiring announcements may establish a milestone but cannot substitute for deliverable acceptance evidence. | cp_search, client-side acceptance, signed agreement, matched search keys |
| `quality_coverage` | all inventory rows | Preserve interval, geography, technology, supplier scope and workload evidence. Compare equivalent seniority, search scope, mode and travel conditions. Document missing data and material exclusions and distinguish them from evidenced absence. | cp_resources, cp_assets, cp_hosting, cp_travel |
| `quality_privacy` | all inventory rows | Retain only pseudonymous trace keys and workload totals in the foreground data package. Keep restricted candidate records with the authorized custodian. | pseudonymous record export and restricted evidence register |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_retained_mandate` | Require signed evidence of one vacancy, exclusivity and a professional fee for search work that is independent of making a hire. Reject a contingency-only placement, staff supply, client-only recruitment and inseparable multiposition engagements. | `unsd-cpc3-retained-search` `cornell-search-firm-guide` |
| `validate_assignment_output` | Verify exactly 1 Item(s) linked to completed_search, the same assignment and vacancy on the mandate, deliverables and acceptance, and use of the agreed closeout disposition. Stop when there is only a signed procurement document, hire announcement, final invoice, pause or termination without evidenced acceptance. Reconcile resumed work, repeated rounds and warranty records and reject duplicate reference outputs. | `cornell-search-firm-guide` `fresno-fire-chief-search-2022` `tamus-gallagher-retained-agreement-2022` `tamus-presidential-search-record-2023` `tamus-presidential-appointment-2023` `tamu-single-role-appointment-2018` |
| `validate_assignment_inventory` | Verify unique attributable resource records, matched positive allocation denominators, full actual stage coverage including rejected candidates, evidenced separation of independent client hiring, and no overlap of reimbursements, suppliers or nested meters. Treat materially incomplete records as inventory gaps and disclose the effect on comparability. | `tamus-gallagher-retained-agreement-2022` `fresno-fire-chief-search-2022` `tamu-single-role-search-2017` `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | External retained executive search service inventory, one completed single-vacancy mandate |
| downstream_use | Background purchased-service input for comparable executive recruitment scenarios with declared resource coverage |
| allowed_use | An accepted exclusive, hire-independent retained search meeting the reference flow and equivalent scope, delivery and allocation requirements |
| excluded_use | General recruitment averages, fee-based footprints, contingency or internal recruiting, staffing and number-of-candidates or hires as the denominator |
| required_metadata | All reference qualifiers, workload and scope coverage, proof of mandate and accepted output, actual site and supplier coverage, travel inclusion, allocation and exclusions |
| required_quality_disclosure | Limits of measurements and supplier inventories, evidence gaps and material exclusions, scope and driver sensitivities, open, cancelled and warranty work treatment |
| update_trigger | Changes to mandated scope, screening and acceptance, provider, shared-resource pattern, screening channels, work mode, travel or platform coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-retained-search | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, subclasses 85111 and 85112, PDF p. 445. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=445 | Specialized retained search stages, fee independent of hire, client decision, distinction from contingency placement, and basis for the narrower proposal. |
| cornell-search-firm-guide | official_guidance | Cornell University HR, Executive Search Firms, agreement requirements and retained versus contingency FAQ. https://hr.cornell.edu/people-leaders/hiring-transitions/advertising-recruiting/executive-search-firms | Client procurement and role-specific contract evidence, including distinction by fee structure and exclusivity. |
| fresno-fire-chief-search-2022 | literature | City of Fresno and Ralph Andersen & Associates, consultant agreement, 6 December 2022, Exhibit A, pp. 1–4. https://documents.fresno.gov/WebLink/DocView.aspx?dbid=0&id=13787215&repo=LF-Repository | Signed single-role commissioning terms covering position profile, proactive outreach, screening, search report, fee milestones, candidate expenses, repeat outreach and closeout. |
| tamus-gallagher-retained-agreement-2022 | literature | Texas A&M University System and Gallagher, Retained Executive Search Agreement AB0745920, effective 8 July 2022, Terms and Guarantee, p. 1, signatures p. 2. https://assets.system.tamus.edu/files/budgets-acct/pdf/SB20_Contracts/AB0745920.pdf | Signed multi-position evidence for role specification, screening, finalist presentation, invoice versus service closure, approved direct expenses and replacement search. It establishes no single-vacancy output. |
| tamus-presidential-search-order-2023 | literature | Texas A&M University System, WittKieffer purchase order AB0776853, 10 January 2023, line items 1–3. https://assets.system.tamus.edu/files/budgets-acct/pdf/SB20_Contracts/AB0776853.pdf | Procurement of one presidential search and separate treatment of technology, research and reimbursable expense lines. No verified physical quantities, exclusivity or acceptance. |
| tamus-presidential-search-record-2023 | literature | Texas A&M University–San Antonio, Presidential Search, official search record and search firm listing, 2023. https://www.tamusa.edu/about-us/office-of-the-president/president-search/index.html | Client identifies WittKieffer, links the role profile and reports finalist selection for the same post. |
| tamus-presidential-appointment-2023 | literature | Texas A&M University System Board of Regents, 14 June 2023 meeting minutes, Minute Order 136-2023, printed p. 2. https://hub.tamus.edu/regents/wp-content/uploads/sites/28/2024/06/2023-06-14-Special-Telephonic-F.pdf#page=4 | Documents the public appointment outcome for the one commissioned position. Formal service acceptance and signed terms require separate evidence. |
| tamu-single-role-search-2017 | literature | Texas A&M University and Witt/Kieffer, assignment letter of 24 May 2017 for Associate Vice President and Chief Information Security Officer, pp. 1–3, acknowledged 7 July 2017. https://spar.tamu.edu/Transparency/GetFile?dir=ContractDocs&id=8005#page=1 | Signed single-role commissioning, professional fees billed before an eventual hire, prior fees payable on cancellation, same-role restart, expense responsibilities and warranty work. |
| tamu-single-role-appointment-2018 | literature | Texas A&M University Division of Information Technology, announcement of associate vice president and chief information security officer, 12 January 2018. https://today.tamu.edu/news/2018/01/12/division-of-it-names-michael-sardaryzadeh-associate-vp-for-cybersecurity/ | Public outcome of the national search for one role. It does not establish search firm exclusivity or formal acceptance of contracted deliverables. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/product-standard | Basis for boundary, data collection, resource attribution and subdivision before physical allocation. No sector coefficients. |
