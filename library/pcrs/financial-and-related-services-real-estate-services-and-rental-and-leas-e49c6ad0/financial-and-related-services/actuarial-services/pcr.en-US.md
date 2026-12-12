---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.actuarial-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# External actuarial memorandum for individual health insurance rate filing

## 1. Scope and Applicability

Apply this PCR when a issuer of US individual-market private health insurance commissions an external consulting actuary to develop and deliver the Part III actuarial memorandum, supporting exhibits and actuarial certification for one single-risk-pool rate filing cycle. The actuary receives issuer records, checks their suitability for the assigned analysis, develops and reconciles the rate support, and delivers the reviewed package to the issuer or to an authorized recipient on its behalf. The issuer owns the filing. State and federal reviewers use the memorandum to assess the filing [cms-rate-review-data].

The July 23, 2019 public redacted memorandum for Community Health Choice's Texas individual filing effective January 1, 2020 identifies Milliman as the consulting firm and Community Health Choice as the client. Exhibit 1 names the Texas Department of Insurance and federal CCIIO as intended review users, describes the link with Part I and records a revision after new information and assumption changes. Exhibit 8 identifies the single risk pool. Exhibits 3–5 and 12 show use of experience records, actuarial assumptions and premium development calculations. Exhibits 19 and 20 document the actuary's limited reasonableness and consistency review of issuer data, reliance on the issuer and the actuarial certification. The public filing evidences the delivered work and roles. Collect client acceptance, version history and environmental quantities from the actual engagement being modelled [milliman-community-2020].

Exclude insurance coverage and risk-bearing, operation of health plans and provision of care, claims adjudication, sales and brokerage, the issuer's filing administration, regulator work, in-house preparation and separately commissioned actuarial advice, valuation, reserving or pension management. The service's environmental inventory uses resources consumed to prepare and deliver the package. Premiums, claims, projected morbidity and other healthcare or pricing data are analytical information [unsd-cpc3-2025, milliman-community-2020].

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.actuarial-services |
| classification_refs | Proposed narrower subset of CPC 3.0 71630. The subclass includes calculating insurance risks and premiums [unsd-cpc3-2025]. |
| covered_products | A completed external actuarial package for one issuer, one state, one US individual-market single risk pool and one defined rate filing cycle. |
| excluded_products | Insurance and claims handling, healthcare provision, brokerage, filing administration and regulator review, internal actuarial work, small-group and other insurance markets, standalone advice, reserving, pension and solvency work. |
| representative_product | A dated, certified Part III actuarial memorandum with required exhibits, reconciled to the matching Part I inputs and delivered and accepted for the issuer's use. |
| production_route | Receive and review issuer data, develop and check risk and premium projections, review and certify the memorandum, deliver and complete in-scope revisions. |
| market_state | Accepted by or on behalf of the issuer for its agreed filing purpose. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | External actuarial service delivering a certified Part III premium memorandum package for one US individual-market single-risk-pool rate filing cycle. |
| How much | One accepted package for one commissioning issuer, one state, one declared single risk pool and one declared effective period within one filing cycle. |
| How well | The package identifies the filing and effective period, documents assumptions and data reliance, provides the contracted exhibits and actuarial certification, and reconciles the relevant Part I values. Retain dated evidence of issue and acceptance by the insurer or its authorized representative. An issuer-linked filing record can evidence authorized use when it identifies the issued version. A public copy alone supplies neither acceptance records for another engagement nor a regulator approval criterion. |
| How long or cycle | Start at the documented engagement and preparation for receipt of filing-specific data. End with acceptance of the completed package after any commissioned revisions for that cycle. Report work start, first and final delivery, acceptance, effective period and any reopening dates. The insurance effective period is a scope qualifier. |
| reference_flow_link | `accepted_memorandum` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted external individual health insurance rate-filing actuarial memorandum service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Pseudonymous engagement and issuer identifiers; state and market and single-risk-pool identifier; filing and effective periods; evidence identifiers and dates for mandate and issue and authorized acceptance; agreed exhibits and certification scope; plan and rating-area counts or bands; data periods and scope of extracts and model runs and revisions; work and hosting regions; handling of other deliverables; closure stratum and case counts for pooled results. |

The counted item is the accepted package. Export the verified native count support with the reference unit Item(s).

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_package_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Use cp_engagement to count one accepted package once per issuer, state, single risk pool and rate filing cycle. Treat exhibits, plan rates, analysis runs, draft versions and corrections in the same mandate as parts of that single delivery. Count a new cycle only when separately commissioned and completed. |
| energy_unit_consistency | electricity and heating energy | Energy | kWh or MJ | Preserve the delivered carrier, local meter boundary and original unit. Multiply kWh by 3.6 where MJ is required. Document the billing heat basis for gas and retain each carrier as a distinct exchange. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The external actuary has a documented commission from a health insurance issuer for a defined individual-market single-risk-pool filing and receives or is given controlled access to the issuer's relevant data. |
| starting_condition_role | The commission and matched data extracts establish the service work boundary. Claims and coverage records carry information about the insurer's experience. |
| product_classification_scope | Calculation and documentation of insurance risk and rates within the external actuary's agreed Part III deliverable for one issuer-state-pool-cycle. |
| recursive_input_rule | When the lead actuary commissions part of the production, model the actual contracted task with its own workload, boundary and traceable supplier data. Substituting a full actuarial memorandum profile for a partial model review or licensed dataset introduces unrelated activities and is disallowed. |
| upstream_dataset_requirement | Match supporting electricity and heating, ICT equipment life cycle, hosted computing and storage, networks, outsourced tasks and any material transport or materials to place, time, technology, unit and boundary. |
| disclosure | Declare actual work and storage locations and periods, consented evidence identifiers, the consultant and supplier division of responsibility, inventory coverage and uncertainty, and the activity or dataset boundary for each included supply. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_delivery | commissioned production | Include actuary-side extract receipt and handling, limited validation as agreed, model preparation, assumption and scenario runs, reconciliation with relevant Part I figures, exhibit preparation, review, certification, secure handover and in-scope rework. Include amendments commissioned within the same filing cycle even when the first issue has already been submitted. Show each revision as activity under the same engagement. | milliman-community-2020, cms-rate-review-data |
| boundary_upstream | facilities and suppliers | Include attributable office and work-at-home energy and space conditioning, equipment life cycle, endpoint and hosted ICT, commissioned data preparation and review upstream, and actual material travel, printing and waste. Capture only the incremental resources for a bespoke commissioned data extract when it is prepared on the actuary's behalf. Existing issuer records establish data provenance. Screen additional material suppliers, infrastructure, secure working storage and disposal and document supported cut-offs. | ec-pef-2021, itu-l1410-2024, milliman-community-2020 |
| boundary_excluded | adjacent activities and analytical data | Exclude the issuer's routine data creation, insurer filing administration and coverage, regulators, care, ordinary commuting, and separately commissioned work. Keep premiums, fees, projected claims, member-months, risk adjustments and actuarial rating factors in the analysis records where authorized. Health outcomes and amounts paid generate neither physical exchanges nor environmental credits for the memorandum. | unsd-cpc3-2025, cms-rate-review-data, milliman-community-2020, ec-pef-2021 |
| boundary_overlap | local, hosted and outsourced work | Map each actual workload and its equipment manufacture, power, cooling, network, storage and retirement coverage to the provider profile and local inventory. Include only uncovered components separately. If a compatible bundled supplier profile includes compute and storage, use its measured service basis once and record both rows' coverage. | itu-l1410-2024, ec-pef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare_data | Receive and check experience extracts | required | Agreed filing-specific data is transferred or made accessible | Check scope, format, reconciliation and reasonableness within the reliance agreement | Work linked to one engagement |
| model_rates | Develop and reconcile premium support | required | Prepare the contracted actuarial analysis for the defined risk pool | Develop and apply assumptions, calculate and test rates, reconcile to supporting filing inputs and log reruns | Work linked to the same engagement |
| issue_package | Review, certify and deliver memorandum | required | Completed output requires a dated, accepted version of the package | Perform review, secure delivery and contracted rework, and retain certification and acceptance evidence | 1 accepted package |
| operating_support | Workplace, equipment and purchased support | conditional | Record each applicable supply based on actual use and supplier scope | Trace local and purchased exchanges once and attribute them to the three work stages | per reference flow |

### Process: Receive and check experience extracts (`prepare_data`)

Retain the scope and vintage of issuer premium, claims and enrollment extracts, receipt/version references, and evidence of the agreed consistency and reasonableness checks and limitations. Use engagement and activity identifiers to trace transfer, validation and purchased extract work. Raw data and staging outputs passed between these stages remain internal work records.

### Process: Develop and reconcile premium support (`model_rates`)

Retain model and assumptions versions, scenario and rerun logs, coverage of populations and plan options, and the reconciliation to relevant Part I inputs. Capture actual local device and hosted workload separately where boundaries permit. Model projections and premium calculations as work activities using the recorded resources, with analytical data kept out of environmental exchanges.

### Process: Review, certify and deliver memorandum (`issue_package`)

Track technical review, certification, approved versions, delivery and revisions by the same engagement identifier. Retain restricted records of the delivery and authorization evidence. Record actual task-specific supplier and workplace inputs in `operating_support`.

#### Outputs

##### Product flows

###### Accepted actuarial memorandum package (`accepted_memorandum`)

Count one when the commissioning issuer's documented acceptance or traceable authorized use matches the completed package, the issued version and the agreed filing cycle.

- Selected flow: Accepted external individual health insurance rate-filing actuarial memorandum service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_engagement`
- Sources: `milliman-community-2020`, `cms-rate-review-data`

### Process: Workplace, equipment and purchased support (`operating_support`)

The rows below specify resources to check against actual records. Add separately identified exchanges for other material supplies and releases, each with its own quantity basis and linked data. Direct on-site fuel combustion requires direct elementary emissions where the linked supply dataset only covers fuel delivery. Separate different work locations and technology routes where they affect the upstream link.

#### Inputs

##### Product flows

###### Workplace electricity (`office_electricity`)

Measure or allocate electricity for office and remote work, including local equipment and electrically powered space conditioning where covered by the meter.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Electricity attributable to filing work, including only its share of common loads.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `ec-pef-2021`, `itu-l1410-2024`

###### Gas-fired workplace heating (`office_gas`)

Include where the site burns metered natural gas for space heating. Account for upstream gas and direct boiler emissions using the recorded fuel supply and installation.

- Selected flow: Pipeline natural gas
- Flow property / unit: Energy / MJ
- Amount rule: Actual gas energy attributed to occupied workspace within the metered period, with the heating value basis recorded.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`
- Sources: `ec-pef-2021`

###### Purchased district heat (`district_heat`)

Include where the actual site purchases heat via a hot-water network. Record other delivered heating routes separately if present.

- Selected flow: District hot-water heat
- Flow property / unit: Energy / MJ
- Amount rule: Metered delivered district heat attributed to the engagement's workspace and time window.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_heat`
- Sources: `ec-pef-2021`

###### Laptop hardware share (`laptop_hardware`)

Use a documented hardware profile that covers the observed model or a justified equivalent. Reconcile use-phase energy with the workplace meter.

- Selected flow: Laptop computer
- Flow property / unit: Number of devices / item
- Amount rule: Laptop share from recorded engagement device time divided by evidenced lifetime use on each matched device.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_device`
- Sources: `itu-l1410-2024`

###### Hosted virtual-machine computing (`hosted_compute`)

Apply to matched virtual machine instance types used for intake, analyses or reruns. Confirm whether the provider data use allocated or active processors, and use the same basis in the matched inventory.

- Selected flow: Virtual machine computing service
- Flow property / unit: Virtual processor time / vCPU-h
- Amount rule: Compute demand from tagged instance and processor telemetry, including attributable reruns and dedicated idle capacity when the linked profile covers it.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_compute`
- Sources: `itu-l1410-2024`

###### Managed object storage (`hosted_storage`)

Use where object storage is separately measured and separately covered. Capture attributable working files and required retention inside the commissioned scope. Apply the provider's capacity-time convention.

- Selected flow: Managed object storage service
- Flow property / unit: Storage capacity × time / GB-month
- Amount rule: Attributable object-storage capacity integrated over actual usage and contracted retention time, after bundling reconciliation.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_storage`
- Sources: `itu-l1410-2024`

###### Separately covered WAN data transfer (`network_transfer`)

Include secure extract and deliverable transfers only for a network profile whose activity covers an otherwise uncovered physical network segment.

- Selected flow: Wide-area network data transfer service
- Flow property / unit: Data volume / GB
- Amount rule: Data transferred on the separately modelled segment, using a matched direction, regional scope and payload or billed-byte basis.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_network`
- Sources: `itu-l1410-2024`

###### External actuarial calculation review (`subcontract_review`)

Include purchased technical checking of the rate analysis performed for the lead consultant. Subdivide any other separately purchased task by its actual output and supplier coverage.

- Selected flow: Contracted actuarial calculation review service
- Flow property / unit: Service time / h
- Amount rule: Supplier-recorded checking hours matched to the review-only supplier profile and attributed to the commissioned filing.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_review`
- Sources: `ec-pef-2021`, `milliman-community-2020`

###### Purchased passenger-car transport (`travel_car`)

Include documented journeys required to deliver the commissioned work using this transport mode. Separate any observed additional modes by their own basis.

- Selected flow: Passenger-car transport service
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Attributed vehicle distance by actual booked leg, with shared legs allocated once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `ec-pef-2021`

###### Uncoated copier paper (`copy_paper`)

Include actual case printing where material, including spoiled prints. Treat secure digitized delivery according to its observed ICT route.

- Selected flow: Uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Mass from actual sheets consumed and evidenced sheet mass for the matched grade.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper`
- Sources: `ec-pef-2021`

#### Outputs

##### Waste flows

###### Discarded office paper (`paper_waste`)

Include separately collected paper arising from the work, including cases where secure destruction precedes actual recovery or disposal. Record the treatment route.

- Selected flow: Source-separated office paper waste
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured waste mass with the destination and treatment route identified.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ec-pef-2021`


## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocate_task_first | individual tasks and bundled contracts | Subdivide using engagement and task codes. Assign dedicated data handling, run, review and delivery quantities directly before allocating shared resources. Treat exhibits, Part I reconciliation and authorized reissues as work on the single output. Separate independently delivered advice, insurer filing services and reserving work by task and output. Where genuine joint consumption remains, use the measured driver with a matching period and population. | ec-pef-2021, milliman-community-2020, cms-rate-review-data |
| allocate_activity_driver | common facilities, ICT and providers | Use attributable loaded device time or energy for devices, metered space or supported occupied area-time for conditioning, and actual compute capacity time, storage capacity time or transfer quantity for the corresponding hosted component. Denominators cover all users of each shared resource. Reconcile to the same meter, supplier boundary and period. Engagement revenue, premium volume and member counts do not determine resource shares. | ec-pef-2021, itu-l1410-2024 |
| allocate_matched_cohort | representative service datasets | Group comparable closed engagements by filing rule context, deliverable scope and complexity, geography and workload model. Include work on cancelled or rejected cases in the same equivalent stratum with zero accepted output for each. Carry open work to its eventual closure stratum and retain the activity periods. Divide only by the positive unique count of accepted packages in that stratum. Report a zero-output stratum separately without a per-package result. An individual accepted case study must disclose its single-case scope and any shared production overhead. | ec-pef-2021, milliman-community-2020 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_engagement | issue_package | accepted output and case population | Mandate, version and delivery register | Pseudonymous issuer, case, pool and filing IDs, effective period, exhibits and certification, mandate and version dates, authorized acceptance or use evidence, review and delivery activity references, closure status | Reconcile engagement and released version, including corrections and rejected, cancelled and open work. Confirm issuer acceptance or trace authorized use to that version. | item | Each engagement and status or version change | Mandate through accepted final delivery and any reopened work for that cycle | Consultant, authorized client recipients and actual providers | per reference flow | Dated acceptance or version-linked issuer use, authorization and review record, uniqueness and status reconciliation |
| cp_extracts | prepare_data | data provenance and task attribution | Extract transfer and issue log | Pseudonymous extract and case IDs, data owner and scope, experience period, transfer time, observed preparation and validation time and device, completeness and consistency checks, limited-reliance record, dedicated supplier task and attribution keys | Reconcile source versions and access, flag data gaps and corrections, and link work and network logs without copying claims or enrollment records into the lifecycle dataset. | h | Each extract, refresh and review interval | Complete actual preparation window | Authorized collection and computing locations | per reference flow | Source and version register, reliance limits, extract and validation activity cross-check |
| cp_runs | model_rates | model and review workload attribution | Versioned model-run and reconciliation log | Case, model, assumption and scenario identifiers, compute region and device, resources used, run/retry times and Part I reconciliation status | Match file and run versions to task and actual provider or device records, including unsuccessful runs and later corrections. Record activities and their drivers. | h | Each run and check | From initial model setup through commissioned reruns | Actual local and hosted sites | per reference flow | Run/reconciliation logs, matching telemetry, allocations and coverage of revisions |
| cp_power | operating_support | workplace electricity | Meter, utility bill and contemporaneous work and occupancy log | Site, interval, grid region, kWh, meter scope and attributed and total device or space loads or activity | Reconcile meter scope with local device and space loads. For remote work collect attributable device and workspace records and a supported shared share. | kWh | Meter or billing interval | All intervals with work in scope | Actual office and remote power regions | per reference flow | Utility or calibrated meter evidence, time and scope match, shared load reconciliation |
| cp_gas | operating_support | workplace natural gas | Gas meter, invoice and served-space log | Fuel, metered consumption, billed or measured heat basis, boiler type and period, attributed and total served area-time or heat | Use the metered or invoiced gas supply, harmonize units and apply compatible space or measured heat drivers. Trace recorded boiler combustion separately when upstream data omit it. | MJ | Meter or billing interval | Heat supply during the scoped work periods | Actual gas supply and combustion sites | per reference flow | Carrier and billing heat basis, allocation, boiler scope and emissions boundary |
| cp_heat | operating_support | district hot-water heat | Heat bill and workspace log | Network, period, delivered heat, original unit and occupied area-time or measured delivered share | Match supplier and delivered meter boundaries and allocate with consistent served-space use. | MJ | Meter or billing interval | Heat supply during scoped work periods | Actual district network and workspaces | per reference flow | Supplier meter evidence and separate heat and power boundaries |
| cp_device | operating_support | laptop life-cycle share | Device asset and observed use log | Device class, acquisition and retirement or supported lifetime, total lifetime usage hours, task-use hours, energy and end-of-life coverage | Match documented assets and recorded or sampled task use to a compatible regional life-cycle profile. Test the effect of the evidenced lifetime range. | item | Asset change and observed use interval | In-scope task use and observed or justified lifetime service | Actual device fleet and sites | per reference flow | Asset trace, usage measurement and footprint boundary reconciliation |
| cp_compute | operating_support | hosted virtual-machine compute | Account telemetry, instance catalogue and supplier profile | Tenant/region, tagged job, machine and vCPU basis, active or allocated time, retries, any untagged shared usage and supplier footprint coverage | Match equivalent workload and processor-time basis. Attribute reserved or shared capacity using task traces and actual allocation evidence. Reconcile bundled and separately covered components. | vCPU-h | Each run or telemetry interval | From extract handling through reruns and in-scope delivery | Actual supplier compute region or regions | per reference flow | Usage export, allocation and billed capacity reconciliation and supplier lifecycle scope |
| cp_storage | operating_support | managed object storage | Object-store usage telemetry and retention record | Region, service and storage class, allocated bytes, duration, retention/deletion times, backup or replication coverage and packaged components | Match usage over time for work copies and contracted retention, taking account of what capacity and replication the provider profile includes. | GB-month | Each metered interval or retention change | Relevant working and agreed retention periods | Actual storage and replication regions where known | per reference flow | Meter conventions, region and duplication check, retention evidence and uncertainty |
| cp_network | operating_support | separately modelled network transfer | Secure transfer log and network profile | Case, direction, transferred bytes, transfer window, network region and segment, overlap with hosting | Match measured activity and upstream boundary using the same definition of GB. Separate segments only when their recorded coverage supports it. | GB | Each transfer or matching usage interval | In-scope receipt, remote work and delivery | Actual service routes and network regions | per reference flow | Transfer evidence, boundary and direction audit, no bundled overlap |
| cp_review | operating_support | subcontracted technical review | Task statement, review record and supplier hours | Review task scope, case identifier, working locations, specific hours and actual supplier coverage | Reconcile contracted review to delivered work and direct supplier foreground records or a compatible disclosed profile. Use invoices only to confirm scope and task linkage. | h | Each review milestone or recorded interval | In-scope commissioned checking periods | Actual subcontractor sites | per reference flow | Task acceptance trace, hours basis and upstream boundaries |
| cp_travel | operating_support | purchased car travel | Booking, itinerary and service log | Purpose, distance and vehicle class per leg, linked participants and engagements, shared travel records | Reconcile measured or documented route distance and allocate common legs using actual shared service use. Deduplicate round-trip records. | vehicle-km | Each in-scope leg | Commissioned service work window | Actual transport routes | per reference flow | Purpose and mode evidence, covered transport profile, distances reconciled |
| cp_paper | operating_support | office copy paper input | Print ledger and paper specification | Case share, consumed sheets with spoilage, stock type and measured or documented sheet mass | Attribute actual sheet records to jobs, then convert each stock using its evidenced mass per sheet. | kg | Each job or matched ledger interval | Actual printing periods in scope | Actual print locations | per reference flow | Work order and stock mass evidence |
| cp_waste | operating_support | office paper waste output | Waste weights, destruction log and treatment ticket | Paper mass, linked task or allocated batch, destination and treatment including certified destruction where used | Match waste to print sites and dates, subtract retained or transferred stock in material balance checks, and trace treatment. | kg | Each pickup or weighed waste interval | In-scope waste collection and handling | Actual offices and treatment routes | per reference flow | Weighing and destination evidence, documented batch allocation and treatment |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| package_normalization | all inventory rows | For one case, attribute actual quantities up to closure and express them per accepted package. For a comparable representative cohort, sum each exchange for accepted and closed unsuccessful engagements in the same stratum and divide by the strictly positive number of accepted packages in that cohort. Keep pre-closure activity in its actual historical support periods. | cp_engagement, exchange protocol totals, cohort and period | Exchange quantity per reference flow | ec-pef-2021, milliman-community-2020 |
| shared_resource_attribution | office_electricity, office_gas, district_heat, hosted_compute, hosted_storage, network_transfer, travel_car | For each site, provider and period, multiply a shared total by the relevant case driver divided by the total driver for the matching resource pool. Add directly measured quantities that are outside the shared total. | cp_power, cp_gas, cp_heat, cp_compute, cp_storage, cp_network, cp_travel, cp_extracts, cp_runs, direct quantities and complete matching driver population | Attributed quantity by case and resource | ec-pef-2021, itu-l1410-2024 |
| device_life_share | laptop_hardware | For each matched laptop divide attributable task-use hours by evidenced total lifetime use hours and sum compatible shares. Match the hardware profile and reconcile any use energy the profile includes. | cp_device, cp_extracts, cp_runs | Attributable laptop share | itu-l1410-2024 |
| hosted_activity_basis | hosted_compute, hosted_storage, network_transfer | Integrate matched processor counts over recorded run or reserved time and storage capacity over recorded occupancy time. Sum measured bytes over the defined non-overlapping network interval. Apply provider-specific unit conventions and use each quantity with its corresponding dataset. | cp_compute, cp_storage, cp_network, provider boundary and coverage record | Attributed vCPU-h, GB-month and GB as separate quantities | itu-l1410-2024 |
| paper_mass | copy_paper | Multiply consumed sheets by the evidenced mass per sheet for each paper type and sum only like stock in one exchange. Cross-check observed discards with retained and delivered stock. | cp_paper, cp_waste | Attributed mass by stock in kg | ec-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_case_trace | Reference and case workload | Check that the commissioned scope, final certified version, acceptance and attributed activities point to the same issuer, state, pool and filing cycle. Establish whether the result represents one case or a comparable cohort. | Redacted mandate, chronology and delivery register, certified version identifier and status roll-up |
| quality_workload_trace | Resource use | Reconcile site meters, job and supplier usage records and activity shares. Test the impact of material shared-resource, hosting and device-life assumptions. The public filing provides work evidence and supplies no environmental activity amounts or typical ranges. Missing data remain identified gaps until measured or linked to a justified, documented proxy. | Utility, asset, service and task records with exclusions, coverage and uncertainty identified |
| quality_confidentiality | Case records and downstream disclosure | Keep source extracts, working premiums, identifiers of insured persons and restricted workpapers with the authorized custodian. Use non-identifying scope descriptors, cohort totals and approved reference or version tokens in the lifecycle data, preserving traceability for authorized review. | Restricted provenance register and approved redacted evidence with identifiers and access controls |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| verify_package | Reference flow | Verify the commissioning issuer, external actuary, state, individual market, single risk pool and cycle. Check delivered certification, matching intended scope and dated issuer acceptance or linked authorization evidence. A draft, a regulator decision alone or a rate table alone cannot substantiate the accepted service. | unsd-cpc3-2025, milliman-community-2020, cms-rate-review-data |
| verify_work_and_count | Case and cohort | Match each submitted quantity to the documented work window and package population. Check a positive and unique count for each reported intensity and retain all in-scope corrections under the same case. Keep unmatched or open work visible and exclude it from the current closed-cohort calculation pending closure. | milliman-community-2020, ec-pef-2021 |
| verify_activity_scope | Environmental inventory | Match each modelled material or service to actual use, a compatible unit and period, and an evidenced non-overlapping background scope. Verify the metered or attributed shares and look for missing or overlapping local, upstream and contracted resources. Flag missing material amounts, mismatched routes and unsupported suppliers or proxies. | ec-pef-2021, itu-l1410-2024 |
| verify_privacy_exclusions | Boundaries and disclosure | Confirm that money, modelled health experience and premiums, coverage, claims handling, issuer filing administration and regulatory review have no environmental exchange entries. Confirm that shared results carry permitted redacted evidence and disclose data gaps and material exclusions. | unsd-cpc3-2025, milliman-community-2020, cms-rate-review-data, ec-pef-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | One external individual-market single-risk-pool actuarial memorandum package per accepted filing-cycle delivery, as an input to a study with comparable commissioned scope. |
| allowed_use | Match issuer-market and filing scope, complexity, model workload, release cadence, actual work and hosting regions and type of evidence. Match a one-case profile only where its specific scope and data quality are representative of the use. |
| excluded_use | Insurance policy or healthcare footprint, regulatory review or filing-service dataset, rate-setting advice, claims estimate, or proxy for all actuarial services. |
| required_metadata | Declared reference and case or cohort scope, receipt and acceptance evidence types, periods, inventory and supplier scope, geographic and technology coverage, allocation drivers and open-work treatment. |
| required_quality_disclosure | Measured and matched proxy coverage, allocation reconciliation, confidential data treatment, major gaps, supplier overlap checks and sensitivity to material workload and lifetime choices. |
| update_trigger | Material change in filing deliverables, data or revision workload, computational or supplier architecture, location or input evidence that affects comparability. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), PDF page 393, subclass 71630 and adjacent subclasses 71620 and 71640 | Scope of calculating insurance risks and premiums and its separation from claims adjustment and pension fund management. |
| milliman-community-2020 | literature | [Milliman, Community Health Choice Part III Actuarial Memorandum, public redacted version, July 23, 2019, effective January 1, 2020](https://ratereview.healthcare.gov/files/1322947_27248_01012020_IND_AM_Redacted_20190528.pdf), cover and exhibits 1, 3–5, 8, 12, 19–20 | An actual commissioned and filed package, its client and regulator audiences, single risk pool, data inputs and limited review, premium modelling, revision and certification. The source supplies no consultant resource totals, contract acceptance log or environmental factors. |
| cms-rate-review-data | official_guidance | [US CMS, Rate Review Data](https://www.cms.gov/marketplace/resources/data/rate-review-data), description of Parts I–III and Rate Filing Justification for Single Risk Pool Plans | Part III is supporting documentation about actuarial assumptions and methods for the rate filing. The website distinguishes filing information from review status and is not a supplier operating record. |
| ec-pef-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELLAR%3A867f763f-01d7-11ed-acce-01aa75ed71a1), §§3.2.1–3.2.2, 4.5 and 4.6 | General lifecycle functional unit, boundaries, inventory and allocation principles. The cohort and acceptance rules here apply these principles to the specified actuarial engagement. |
| itu-l1410-2024 | standard | [ITU-T L.1410 (11/2024)](https://www.itu.int/rec/T-REC-L.1410-202411-I/en), §§7.2–7.3, Annex K | ICT lifecycle and shared equipment, network and service boundary context. It supplies no typical resource amounts for actuarial work. |
