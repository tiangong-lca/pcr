---
pcr_id: pcr.business-and-production-services.support-services.permanent-placement-services-other-than-executive-search-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Contingency placement for one permanent finance support hire

## 1. Scope and Applicability

This PCR covers a UK employer contracting directly with an external recruitment agency to fill a defined full-time, open-ended vacancy in operational accounting or finance support, such as an accounts assistant or purchase ledger clerk. The agency sources, screens and submits candidates against the employer's brief. The employer selects the candidate, employs them directly from their actual start and owes the agency a recruitment fee only on a successful placement. The completed service is the placement delivered to the employer. Agency screening within the engagement is in scope, including material subcontracted checks arranged for the placement. [Sources: `unsd-cpc3-permanent-placement`, `uk-gov-employment-agency-overview`, `transaction-finance-recruitment-peterborough`]

The scope is narrower than CPC 3.0 subclass 85112. It excludes other occupation groups, applicant-procured services, casting, executive or retained search under 85111, and work billed regardless of whether placement succeeds. It also excludes agency labour supply, fixed-term hires, transfer from temporary staffing, client-only recruiting, standalone checks, professional training, onboarding and the employee's work after the start. A campaign for several posts qualifies only when each vacancy, delivered placement and fee can be independently reconciled and the shared campaign work can be allocated. [Sources: `unsd-cpc3-permanent-placement`, `uk-gov-employment-agency-overview`, `ghgp-product-standard`]

Robert Half reports placing 11 permanent employees, including purchase ledger and finance support roles, over one month for a UK broadcaster relocating its finance team to the North of England. Grafton Banks Finance reports that Active Care Group's Sevenoaks recruitment programme filled two permanent accounts assistant posts alongside other vacancies. Its client confirms delivery of a tailored shortlist and progress to interviews and the offer stage. The reports evidence actual service and roles, with individual start, exact contract and fee still to be verified from engagement records. In a separate case, the UK Employment Tribunal recorded an actual start, employer payment to the recruitment agency and a refund inquiry for a David Higham Associates accounts assistant placement. The tribunal record leaves the exact original fee trigger, employment term and refund closeout unverified. Robert Half's group annual report and Transaction Recruitment's UK finance recruitment FAQ support the commercial route at provider level. Terms and outcomes must be established for the study engagement. [Sources: `robert-half-uk-finance-relocation`, `grafton-active-care-finance-placements`, `uk-et-2201125-2019`, `robert-half-annual-report-2024`, `transaction-finance-recruitment-peterborough`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.permanent-placement-services-other-than-executive-search-services |
| classification_refs | CPC 3.0 85112, narrower |
| covered_products | External employer-paid contingency placement of one directly employed, full-time, permanent UK operational accounting or finance support hire |
| excluded_products | Other occupations, candidate-paid or retained search, labour supply, temporary-to-permanent transfer, fixed-term hires, internal recruiting, standalone screening, onboarding, training and employment after hire |
| representative_product | One completed external placement of an accounts assistant or a purchase ledger clerk into a defined permanent vacancy with the UK employer |
| production_route | Accept vacancy brief under fee terms → source and screen candidates → submit qualified candidates and coordinate selection → confirm direct permanent start → verify fee and commercial closeout |
| market_state | One eligible agency placement with employer-confirmed start and separately reconciled placement fee and any guarantee |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver one employer-confirmed direct permanent placement in a defined full-time operational accounting or finance support vacancy |
| How much | One qualifying agency placement of one candidate into one approved vacancy with one employer |
| How well | The agency can evidence sourcing, screening and referral of the hired candidate. The employer confirms actual start under its full-time open-ended employment contract. The agency and employer records match a success-only fee and the final status of any credit, replacement or refund to that placement. |
| How long or cycle | From authorized acceptance of the vacancy brief through employer confirmation of the actual start, including repeat rounds. Reconcile the separate commercial period through the documented fee and any guarantee closeout. |
| reference_flow_link | `completed_placement` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed contingency placement for one permanent finance support hire |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Pseudonymous engagement/employer/vacancy/hire keys, job category and UK site, employment term and hours, signed success-only fee conditions, dated stages and screening scope, direct actual start evidence, fee and any credit or replacement status, resource coverage and activity dates, work mode and campaign allocation basis |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `placement_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one eligible placement per verified engagement, vacancy and confirmed start using cp_placement. Reconcile competing referrals and any linked replacement against the same vacancy before counting. Screens, interviews, offers and fee entries are activity or accounting records. |
| `passenger_distance` | car_travel, rail_travel | Passenger distance | pkm | Multiply distance on each completed leg by in-scope passengers and retain mode. Use evidenced occupancy only when linking to a vehicle-kilometre inventory. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorized vacancy brief and signed employer–agency terms defining direct permanent hiring and a fee payable only for successful placement |
| starting_condition_role | foreground_start |
| product_classification_scope | UK employer-procured, contingency-based recruitment service delivered for one direct full-time, open-ended operational accounting or finance support hire |
| recursive_input_rule | Treat prior candidate profiles as starting information. Include their current processing, sourcing activity and the assignment's share of actually used digital and physical supply. Deduplicate supplier-covered resources and prior work carried forward under the same vacancy. |
| upstream_dataset_requirement | Match measured resource, site, technology and period to supplier or background inventories. Reconcile hosted screening, recruitment advertising, interviews, support purchases and related travel to the activities each supplier inventory covers. |
| disclosure | Vacancy and actual start evidence, fee and guarantee periods, scope and dates by participant, rejected candidates and abandoned work, restart links, shared-resource drivers, site and supplier coverage and evidential gaps |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_placement_work` | Include documented briefing, advertising and outreach, screening, tests and referral, interview coordination, offer support and actual start confirmation performed for the vacancy. Include rejected prospects, withdrawals and repeat rounds belonging to the same engagement. Include agency-bought inputs and integral employer or candidate participation in commissioned activities, such as a required joint interview, with separate role tags. Exclude independent employer recruitment, ordinary hiring administration, future employee work, commuting, relocation and training. | `unsd-cpc3-permanent-placement` `robert-half-uk-finance-relocation` `grafton-active-care-finance-placements` `ghgp-product-standard` |
| `boundary_completion` | Use the employer-confirmed actual start as the delivery event. At closure, match the success fee to the same placement and document absent, expired or settled guarantee terms. Track post-start claims, credits, refunds and replacement work in linked records. Report material closeout and guarantee work as a separate part of the original placement's inventory when performed under its terms. Employee activity stays outside the boundary. A no-start, cancellation or fully reversed placement fee contributes zero eligible output. Leave disputed fees and unresolved guarantee outcomes pending. A partial credit whose final reconciliation leaves a fee earned for the placement changes the commercial record and creates no additional output. Reconcile any guarantee replacement with the original vacancy and fee. The linked replacement cannot add a second output. | `uk-et-2201125-2019` `transaction-finance-recruitment-peterborough` `robert-half-annual-report-2024` |
| `boundary_failed_work` | Keep closed unsuccessful engagements and their resources identifiable with zero eligible outputs. Include actual unsuccessful work within the target vacancy in its case inventory. For a representative agency cohort also include separately tracked failed engagements belonging to the same comparable service and closed cohort, once each. Track open and unrelated work outside that cohort and retain its share of pooled resources in denominator records. | `unsd-cpc3-permanent-placement` `ghgp-product-standard` |

## 6. Process Inventory Structure

Use one foreground process and log intake, sourcing, screening, placement and closeout by phase. Include material purchased job advertising, assessment, calls or hosting, paper, equipment, transport, utility and waste exchanges where evidenced. Use an atomic row for every distinct observed exchange and match it to an appropriate physical or service unit and collection record. Record a direct elementary release only where an actual foreground elementary exchange and receiving compartment are established. Record fees, credits, deposits, wages and reimbursements in the commercial records. Trace the actual service or resource behind each applicable billed purchase once.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| direct_placement | Source, screen and deliver the contracted direct placement | required | Eligible one-vacancy UK finance support placement with a confirmed permanent start and reconciled commercial outcome | foreground_production | per reference flow |

### Process: Source, screen and deliver the contracted direct placement (`direct_placement`)

#### Inputs

##### Product flows

###### Office and endpoint electricity (`work_electricity`)

Attribute measured electricity to integral agency, employer and candidate activities where material. Partition shared supplies by supply and interval.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Measured and attributed electricity per reference flow from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Source ids: `ghgp-product-standard`

###### Laptop production share (`laptop_share`)

Include the production share of the actual device where material and net of supplier overlap. Keep equipment operation in the applicable electricity or supplier inventory.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable laptop production item fraction per reference flow from cp_assets.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Source ids: `ghgp-product-standard`

###### Hosted recruitment platform service (`hosted_recruitment`)

Include the actual hosted screening or applicant-tracking service if used and material. Match the chosen inventory item to supplier coverage. Disaggregate platform components when they have different coverage or drivers.

- Selected flow: Hosted recruitment platform service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed supplier service inventory item fraction per reference flow from cp_hosting.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hosting`
- Source ids: `ghgp-product-standard`

###### Passenger car transport (`car_travel`)

Include evidenced completed car legs for integral recruitment work or interviews where material. Match vehicle class, energy source and occupancy when applying the transport inventory.

- Selected flow: Passenger car transport service
- Flow property / unit: Passenger distance / pkm
- Amount rule: Attributable car passenger-kilometres per reference flow from cp_travel.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_travel`
- Source ids: `ghgp-product-standard`

###### Passenger rail transport (`rail_travel`)

Include evidenced completed rail legs for integral recruitment work or interviews where material. Match route and traction where they affect the inventory.

- Selected flow: Passenger rail transport service
- Flow property / unit: Passenger distance / pkm
- Amount rule: Attributable rail passenger-kilometres per reference flow from cp_travel.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_travel`
- Source ids: `ghgp-product-standard`

#### Outputs

##### Product flows

###### Completed eligible placement (`completed_placement`)

Count the service once from linked agency delivery, employer-confirmed direct permanent start and closed commercial evidence. Retain only pseudonymous links and workload totals in the shared inventory.

- Selected flow: Completed contingency placement for one permanent finance support hire
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_placement`
- Source ids: `unsd-cpc3-permanent-placement` `uk-et-2201125-2019` `grafton-active-care-finance-placements`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `allocate_direct_work` | Attribute directly logged materials, travel and activity to the vacancy. Keep all attempts in the same engagement, including rejected candidates and no-start rounds. A shortlist, referral, invoice, replacement and the employee's future labour carry no independent co-product. | `unsd-cpc3-permanent-placement` `ghgp-product-standard` |
| `allocate_shared_resources` | Subdivide campaign, site, device and supplier pools first. Attribute each residual by a measured or demonstrated causal driver with a positive matched total, including open, failed and other work that used the same pool. Match device use, staffed workstation-hours or supplier workload units to the underlying resource. Use logged recruiter time only where the pool is demonstrably time-driven. Record any unassigned remainder and test materially plausible drivers. In a multi-vacancy campaign, retain separately traceable outputs and actual shared work. | `grafton-active-care-finance-placements` `ghgp-product-standard` |
| `deduplicate_physical_resources` | Trace separately paid, bundled and reimbursed activities to the same physical exchange using supplier coverage, meter boundaries and trip or service identifiers. Retain the invoice, fee and any credits as financial evidence. Placement fees, salaries and refund percentages cannot substitute for physical resource drivers. | `uk-et-2201125-2019` `robert-half-annual-report-2024` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_placement | direct_placement | completed_placement | Engagement, hiring and fee ledger | pseudonymous agency, employer, vacancy and candidate keys, signed brief and contingency conditions, employment terms and work schedule, sourced and screened workload, dated referral and start, start confirmation, fee and credit references, guarantee date and disposition, failed rounds, replacement and restart links | Reconcile the terms and stages to agency delivery and employer records for the same actual start. Reconcile the charge to the vacancy and record any guarantee closeout separately. | Item(s) | each vacancy and status event | authorized brief through confirmed start with commercial closeout separately dated | agency and UK employer interfaces | per reference flow | executed terms, screening and submission records, employer confirmation, and matched charge and closeout |
| cp_electricity | direct_placement | work_electricity | Meter and site-use records | site and interval, meter hierarchy, kWh, measured terminal load where separately evidenced, duration, role, phase, driver and matching pool total | Partition dedicated readings and subtract nested coverage. Match work logs and allocate residual by a verified resource driver. | kWh | each site and supply interval | actual placement work and separately tagged post-start work | covered work sites | per reference flow | traceable readings and hierarchy, use records and total reconciliation |
| cp_assets | direct_placement | laptop_share | Device register and use logs | device type, matched production inventory, lifetime use or a reconciled period share, logged campaign use and matched total use | Match asset records to inventory scope and track cumulative allocated shares. Use measured use time or equivalent documented use basis. | Item(s) | per asset and interval | evidenced periods of attributable agency or integral work | sites using the devices | per reference flow | device evidence, lifetime or reconciled interval basis and allocation ledger |
| cp_hosting | direct_placement | hosted_recruitment | Supplier scope and tenant workload | actual solution, interval, region, service inventory unit, covered hardware, electricity and network, attributable workload and matched total | Use measured tenant workload for each matching supplier inventory component, with coverage and double-count check. | Item(s) | each supplier interval | periods of attributable workload | service region and included components | per reference flow | supplier unit definition, matched workload and reconciled coverage |
| cp_travel | direct_placement | car_travel, rail_travel | Trip and reimbursement records | pseudonymous traveller role, unique leg, purpose, completed status, date, mode, class, distance, occupancy, reimbursement and supplier scope | Match completed legs to commissioned activity. Separate shared purposes and deduplicate tickets, invoices and reimbursement. | pkm | each actual leg | in-scope trips by phase | actual included routes | per reference flow | itinerary and distance basis, occupancy as applicable, and deduplication evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `attribute_power` | work_electricity | Sum attributable measured kWh, independently measured terminal kWh and attributed residual meter pools after removing nested and supplier-covered quantities. Multiply each residual by the engagement's driver share of that same metered interval. Convert measured watt-hours to kWh by dividing by 1000. | cp_electricity | Attributed electricity per reference flow (kWh) | `ghgp-product-standard` |
| `attribute_assets_platform` | laptop_share, hosted_recruitment | Multiply the relevant lifetime or period production inventory by attributable use divided by corresponding total use. Where the asset pool covers a period, use a reconciled production share for that period. Apply the same matched-share logic separately to each hosting inventory component and account for overlap with local electricity, networks and hardware. | cp_assets, cp_hosting | Attributed production or service inventory item fraction per reference flow | `ghgp-product-standard` |
| `attribute_travel` | car_travel, rail_travel | Sum documented leg distance times in-scope passengers by mode after reconciling multiple records and shared trip purposes. Where needed, link to vehicle inventory using verified occupancy. | cp_travel | Attributed travel per reference flow (pkm) | `ghgp-product-standard` |
| `normalize_outputs` | all inventory rows | Use actual attributable exchanges of the case, including unsuccessful rounds and any material linked closeout or guarantee work, for its single reference output. For an agency cohort, sum exchanges across all comparable closed engagements, including failures with no eligible output, then divide by the positive count of uniquely eligible placements in that cohort. Reconcile linked replacement work and exchanges once and tag post-start work separately. | cp_placement, attributed exchange quantities | Exchange amount per reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_placement` | completed_placement | Match the actual employer start to agency delivery records, executed success-only terms and identifiable fee closeout. An accepted offer, ad, payment or provider aggregate alone is insufficient. Verify alternative referral and replacement chains. | cp_placement, employer start confirmation and agency closeout evidence |
| `quality_coverage` | all inventory rows | Preserve geography, dates, technology, activity coverage and evidence for each material resource. Distinguish evidenced absence from unavailable measurements. Report role mix, work mode and allocation sensitivity. Keep incomplete resource coverage visible and withhold unsupported exchange amounts or ranges. | cp_electricity, cp_assets, cp_hosting, cp_travel, supplier boundary and cohort records |
| `quality_privacy` | all inventory rows | Record pseudonymous trace links and workload totals. Keep original candidate, employment and invoice records with authorized custodians. | Pseudonymous ledger and controlled source register |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_direct_route` | Verify employer and agency roles, executed contingency fee terms, actual sourcing, screening and submission, and direct full-time open-ended finance support employment. Reject labour supply, temporary conversion, fees due without success and unsupported job or fee scope. | `unsd-cpc3-permanent-placement` `uk-gov-employment-agency-overview` `transaction-finance-recruitment-peterborough` |
| `validate_placement_count` | Verify exactly 1 Item(s) linked to completed_placement with a unique employer-confirmed actual start, delivered agency work and a closed fee outcome traceable to the same vacancy. Keep a count pending during unresolved guarantee or fee disputes. Assign zero output to no-start and fully reversed cases. Reject duplicate claims for alternative referrals, payments or replacements. | `unsd-cpc3-permanent-placement` `uk-et-2201125-2019` `transaction-finance-recruitment-peterborough` |
| `validate_resource_reconciliation` | Require a traceable amount and unit for each included exchange and material coverage of failed work within the eligible scope. Check positive matched denominators, shared driver coverage of all pool users and absence of double counting across participant, meter, supplier and reimbursement records. Examine each excluded or unavailable material resource before claiming completeness. | `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Purchased placement service for one qualifying permanent accounting or finance support hire |
| downstream_use | Background service input for a UK hiring scenario with matching occupation, contractual boundary, resource scope and workload |
| allowed_use | Directly purchased completed contingency placement of a full-time permanent UK finance support hire using evidenced start, closed fee and actual resource records |
| excluded_use | Broad recruitment averages, agency labour supply, temporary conversion, retained search, wage- or fee-based footprints and post-start employment |
| required_metadata | Placement qualifiers and phase dates, case or complete closed cohort, confirmation and commercial evidence, work and travel mode, scope by participant, supplier coverage and allocation |
| required_quality_disclosure | Observed omissions and data gaps, failed work and replacements, case versus cohort scope, pool boundaries, attribution and sensitivity |
| update_trigger | Changes to occupation or hours, direct employment relation, success fee terms, selection and delivery procedure, geography, work mode, platform or other resource coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-permanent-placement | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 445–446, subclasses 85111, 85112 and class 8512. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=445 | Contingency fee, permanent hiring and agency activities, narrower scope and separation from retained search and labour supply. |
| uk-gov-employment-agency-overview | official_guidance | GOV.UK, Employment agencies and businesses, Overview, “Employment agencies” and “Employment businesses”. https://www.gov.uk/employment-agencies-and-businesses/overview | UK workplace roles and direct employer distinction. |
| robert-half-uk-finance-relocation | literature | Robert Half UK, Finance team relocation, “Business situation”, “Our approach” and “Value delivered”. https://www.roberthalf.com/gb/en/insights/case-studies/finance/finance-relocation | Actual targeted sourcing and multiple permanent UK finance placements. The unnamed client's individual starts, signed terms and fees are undisclosed. |
| grafton-active-care-finance-placements | literature | Grafton Banks Finance, Multiple vacancies with a growing company in Kent, Active Care Group and CFO account. https://graftonbanksfinance.co.uk/clients/case-studies/multiple-vacancies-growing-company.php | Named client and supplier, two filled permanent accounts assistant posts, tailored shortlist and interview and offer stages. Exact dates, individual start and fee evidence are undisclosed. |
| uk-et-2201125-2019 | literature | UK Employment Tribunal, London Central, case 2201125/2019, reserved judgment, paras. 2, 20, 23, 29 and 32–35. https://assets.publishing.service.gov.uk/media/5dd2b820ed915d085ecf17cf/Miss_R_Dixon_-v-_Brian_Statt___others_-_Case_Number_2201125_2019_-_Full.pdf#page=5 | Accounts assistant hired by David Higham Associates Ltd, actual 3 December 2018 start, recruitment fee paid by the employer and refund terms discussed. Signed original fee trigger, open-ended term and final refund disposition are unverified. |
| robert-half-annual-report-2024 | literature | Robert Half Inc., 2024 Annual Report, Part I, Item 1, Permanent placement talent solutions, PDF p. 14. https://www.roberthalf.com/content/dam/roberthalf/documents/us/en/indexed/investor-center/Robert%20Half_2024%20Annual%20Report.pdf#page=14 | Group evidence of employer-paid fees for successful full-time placements and finance and administrative service lines. Unlinked to terms of any specific case. |
| transaction-finance-recruitment-peterborough | literature | Transaction Recruitment, Peterborough finance recruitment, FAQ on roles, vetting, success-only employer fees, no retainer and rebate periods. https://www.transactionrecruitment.co.uk/locations/peterborough | UK provider's published finance recruitment route and conditional closeout. Exact terms vary by vacancy and require actual engagement records. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/product-standard | Boundary, activity evidence, subdivision and physical allocation. No default resource quantities or ranges. |
