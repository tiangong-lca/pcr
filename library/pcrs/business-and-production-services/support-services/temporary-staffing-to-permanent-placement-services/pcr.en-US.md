---
pcr_id: pcr.business-and-production-services.support-services.temporary-staffing-to-permanent-placement-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Temporary staffing through one permanent office support hire

## 1. Scope and Applicability

This PCR covers a US private employer commissioning an external staffing agency to fill one non-executive accounting, clerical or administrative support vacancy through a temporary trial intended to lead to direct permanent employment. The initial agency–client order specifies the vacancy, trial and possible conversion before the trial starts. The agency supplies and keeps the worker on its payroll during the trial. The same client supervises the trial, decides to hire the worker, and confirms the worker has started directly in a full-time position with no agreed end date. The service includes the agency's work to arrange and administer the trial and transfer, and material client participation required by the agreed service. [Sources: `unsd-cpc3-trial-staffing`, `minnesota-masterson-uroplasty`, `texas-accountemps-ryan`, `washington-aston-norco`]

CPC 3.0 subclass 85124 covers a wider set of occupations and includes temporary trials that end without a permanent hire. The PCR covers completed transactions for the specified employer and vacancy type. Exclude direct permanent recruitment without an agency-payrolled trial, casual or stand-alone temporary staffing with an incidental later hire, extended staffing or payrolling, transfers to another agency, co-employment, executive search, and hires by an affiliate or another employer. The worker's productive tasks at the client, ordinary commuting, employer-only onboarding and continuing employment belong outside the staffing service inventory. Include attributable trial evaluation and agency-arranged screening or training when the initial order or documented amendment requires them for this service. [Sources: `unsd-cpc3-trial-staffing`, `texas-accountemps-ryan`, `washington-aston-norco`, `ghgp-product-standard`]

The Minnesota Court of Appeals records Masterson Personnel placing a receptionist assistant with Uroplasty on an expressly temp-to-hire basis on 23 April 2007. Uroplasty notified Masterson on 10 August that the worker was being hired permanently and subsequently put the worker on its payroll. The opinion leaves the complete staffing terms, precise direct start date, work schedule, commercial closeout and physical resources undisclosed. [Sources: `minnesota-masterson-uroplasty`]

The Texas Fourteenth Court of Appeals describes a signed Accountemps assignment for Ryan Construction Services, agency confirmation of the end of temporary supply and subsequent permanent employment with that same client. It also describes a later screening step and undisclosed work for an affiliate. The public record leaves the complete trial and charge terms unresolved. The Connecticut Superior Court records a permanent full-time hire by Empire Paving after four weeks of supply by Professional Employment Temporaries. It distinguishes paid hourly staffing charges from a separately invoiced conversion charge awarded to the agency. Receipt of the award and the vacancy-specific intent recorded at intake are unverified. A Washington federal order records Aston Carter supplying a worker to Norco under a temp-to-hire arrangement and subsequent direct permanent employment with Norco. It leaves the occupation, staffing order, schedule and payment unreported. Aston Carter's separate Florida accounting case reports a programme designed to trial workers before hiring and actual full-time conversions. It gives aggregate outcomes without evidence of individual employment terms. Each study verifies the required conditions for its own case. [Sources: `texas-accountemps-ryan`, `connecticut-professional-empire`, `washington-aston-norco`, `aston-accounting-center`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.temporary-staffing-to-permanent-placement-services |
| classification_refs | CPC 3.0 85124, narrower |
| covered_products | An employer-purchased integrated temporary trial supply and direct permanent hire service for one US private-sector accounting, clerical or administrative support vacancy |
| excluded_products | Direct recruitment, unrelated temporary staffing, post-hoc hires outside an original trial-to-hire order, extended staffing, payrolling, co-employment, agency transfers and the worker's client production |
| representative_product | One agency-payrolled office support trial that ends in a verified full-time permanent start with the same client |
| production_route | Authorize trial-to-hire order → source and place on agency payroll → supply and administer agreed trial → close trial and hand over to same client → confirm direct permanent start and reconcile agency service closeout |
| market_state | Completed integrated case with an eligible permanent start, documented agency supply and auditable inventory |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the agreed temporary trial staffing service through one verified transition to direct permanent employment with the same private client |
| How much | One completed integrated service for one eligible vacancy and one verified start |
| How well | Parties document trial-to-hire intent before temporary work begins. Agency assignment and payroll records establish actual trial supply. Agency closeout and client records identify the same worker's actual direct full-time start in the specified vacancy with no agreed end date. |
| How long or cycle | From the earliest evidenced case-specific agency work under the authorized trial-to-hire order through the actual direct start. Any material contracted closeout after start is included and separately dated. Record actual trial length and timing rather than assuming a standard period. |
| reference_flow_link | `completed_conversion` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed temporary staffing through one permanent office support hire |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Pseudonymous case and matching worker keys, staffing agency and hiring client roles, US work sites and vacancy category, dated original trial-to-hire order and approved changes, actual agency-payrolled trial start and end, attributable agency activities and phase dates, client confirmation of full-time direct start without a fixed end date, linked prior work and temporary staffing coverage, commercial closeout status, physical resource coverage and allocation basis |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_conversion` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one verified integrated case per original trial-to-hire order, eligible vacancy, worker and permanent start using cp_case. Trial days, time sheets, offers, invoices and payroll transfers without a verified start are supporting records. |
| `measure_car_travel` | admin_car_travel | Passenger distance | pkm | Multiply each included car leg's distance by the evidenced number of in-scope passengers. Use actual vehicle occupancy when converting to a matched vehicle-kilometre inventory. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorized case-specific agency–client trial-to-hire order and contemporaneous evidence of the first attributable work |
| starting_condition_role | foreground_start |
| product_classification_scope | One completed temporary supply and permanent transition for a non-executive US private-sector office support vacancy |
| recursive_input_rule | Include the case's share of contemporaneous sourcing, screening, staffing administration and handoff. Existing reusable records are starting information. Trace actual prior work for this same order when it was carried over, and reconcile overlap with separately inventoried staffing and purchased services. |
| upstream_dataset_requirement | Match actual site and interval, input technology and supplier coverage. Include material supply and treatment inventories for physical and service exchanges and subtract amounts already covered in another included process. |
| disclosure | Original intent and amendments, phase dates and tasks, responsibilities and included supplier boundaries, case-specific pre-trial work and repeated attempts, closure evidence and commercial status, separately accounted temporary service, resource gaps and allocation |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_initial_order` | eligibility and intake | Establish at intake that the order is for trial supply with a possible permanent start at the same client. Reconcile the dated order, assignment and payroll evidence to one vacancy. Include intake, attributable sourcing and screening, referral and failed attempts within that same order, including evidenced early work already booked against another case system. A standing conversion clause or a late direct hire by itself establishes neither the original intention nor a qualifying case. | `unsd-cpc3-trial-staffing` `minnesota-masterson-uroplasty` `texas-accountemps-ryan` `connecticut-professional-empire` `aston-accounting-center` |
| `boundary_trial_admin` | trial staffing phase | Include the agency's assignment administration, time verification, payroll administration, agreed progress and suitability reviews, and integral client participation for the trial. Include gross labour hours and payroll status as service evidence. Inventory the work used to administer the trial. Record the worker's client task production, its equipment and materials, and routine commuting outside this boundary. If a separate temporary staffing dataset is linked, include only the traceable in-scope administration share, and reconcile the included exchange record once. | `unsd-cpc3-trial-staffing` `connecticut-professional-empire` `ghgp-product-standard` |
| `boundary_handoff` | conversion and closeout phase | Include the agency's role in the decision, commissioned checks, notifications, payroll-end reconciliation, transfer confirmation and required administrative closeout where evidenced. The employer confirms the actual direct start and employment term. Exclude unrelated onboarding, the client's future employment activity and an affiliate's separately delivered work. Record charge status as billed, settled, waived, disputed or inapplicable as evidenced, and record an unknown status explicitly. The conversion count is determined from delivery and the confirmed start. | `minnesota-masterson-uroplasty` `texas-accountemps-ryan` `washington-aston-norco` `uk-eas-transfer-case` |
| `boundary_incomplete` | case completeness | A rejected trial, declined offer or cancelled transfer contributes zero output. Retain attributable work on interrupted attempts within the same order if it ends in an eligible start. Keep open work and failed standalone orders identifiable in shared resource pools. Withhold a complete reference case while trial or start evidence is missing. | `unsd-cpc3-trial-staffing` `ghgp-product-standard` |

## 6. Process Inventory Structure

Use one foreground process with three activity tags: pre-trial case work, trial staffing administration, and conversion and closeout. Keep accounting and service evidence alongside the exchanges. Staff hours, temporary pay, conversion fees and reimbursements represent workload, delivery or financial evidence. Trace each material purchased resource or service once to the activity it supplies. Add a distinct row for each other material observed product, waste or elementary exchange, such as a distinct purchased transport mode, metered heat, or a separately purchased assessment service. Require the actual exchange identity, unit, source and scope before claiming full inventory coverage.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| integrated_staffing | Arrange, administer and close one trial-to-hire staffing case | required | Authorized trial-to-hire order, agency-payrolled supply and verified actual permanent start with the same US client | foreground_production | per reference flow |

### Process: Arrange, administer and close one trial-to-hire staffing case (`integrated_staffing`)

#### Inputs

##### Product flows

###### Office electricity (`admin_electricity`)

Include attributable electricity for agency and integral client service activities using reconciled site and meter coverage.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed metered kWh per reference flow from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Sources: `ghgp-product-standard`

###### Administrative laptop share (`admin_laptop`)

Include the attributable production share of the laptop used for the case when material. Match operating electricity independently to its supply coverage.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed device production fraction per reference flow from cp_laptop.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_laptop`
- Sources: `ghgp-product-standard`

###### Hosted staffing software (`hosted_staffing`)

Include the purchased hosting service if it supports case workflows. The reference unit applies only to one documented supplier-defined account-day with a matching service inventory. For other measured supplier units, retain a distinct exchange and its actual unit.

- Selected flow: Hosted staffing workflow software service
- Flow property / unit: Account use over time / account-day
- Amount rule: Supplier-inventory-matched account-days per reference flow from cp_software.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_software`
- Sources: `ghgp-product-standard`

###### Contracted background screening (`background_check`)

Include a job-related background report purchased by the agency for the trial or handoff where actually required and supplied. Record order and fulfilment metadata and omit personal contents.

- Selected flow: Purchased employment background screening report
- Flow property / unit: Number of items / Item(s)
- Amount rule: Count actual matched purchased reports per reference flow from cp_screening.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_screening`
- Sources: `texas-accountemps-ryan` `ghgp-product-standard`

###### Printing paper (`admin_paper`)

Include office printing paper demonstrably consumed in case administration. Track its actual grade and mass.

- Selected flow: Office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable paper mass per reference flow from cp_paper.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper`
- Sources: `ghgp-product-standard`

###### Passenger car travel (`admin_car_travel`)

Include evidenced trips for agency intake, assessments or service handoff where material. Record completed legs and their shared purpose.

- Selected flow: Passenger car transport
- Flow property / unit: Passenger distance / pkm
- Amount rule: Attributable passenger-kilometres per reference flow from cp_travel.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_travel`
- Sources: `ghgp-product-standard`

#### Outputs

##### Product flows

###### Completed integrated service (`completed_conversion`)

Count one integrated service when the original order, actual trial and client-confirmed direct permanent start reconcile.

- Selected flow: Completed temporary staffing through one permanent office support hire
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_case`
- Sources: `unsd-cpc3-trial-staffing` `minnesota-masterson-uroplasty` `texas-accountemps-ryan` `washington-aston-norco`

##### Waste flows

###### Discarded office paper (`discarded_paper`)

Include the attributable mass of discarded printing paper by observed handling and treatment route. Preserve secure-handling and actual treatment evidence.

- Selected flow: Waste office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable discarded paper mass per reference flow from cp_paper.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper`
- Sources: `ghgp-product-standard`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_phase_work` | all inventory rows | Subdivide directly recorded case work by phase first. Keep separate tags for trial staffing administration and conversion work. Attribute linked early work and unsuccessful rounds that served the same qualifying order. Treat the transferred employee, billed trial hours, payroll movement and charge as non-output records for this reference case. | `unsd-cpc3-trial-staffing` `connecticut-professional-empire` `ghgp-product-standard` |
| `allocate_shared_admin` | shared exchanges | Subdivide by participant, resource, supplier, site and time before using a causal driver for residual use. Use matching attended equipment time, documented transaction workload or another demonstrated physical driver. Include all actual users of the same pool in its denominator, even when their staffing orders are open, failed or outside this PCR. Disclose residuals, causal rationale and material driver sensitivity. | `ghgp-product-standard` |
| `deduplicate_trial_and_transfer` | overlapping exchanges and billing | Match meter, supplier, travel or equipment coverage to the same phase and exchange. When hourly staffing charges and a conversion invoice cover overlapping administration, attribute the actual exchange once. If trial staffing is a separately inventoried service, use either the traceable included trial administration data or its distinctly documented component from that inventory. Keep responsibility and excluded scope visible. Use measured activity for allocation and keep fees, wages and charge outcomes in the financial ledger. | `connecticut-professional-empire` `uk-eas-transfer-case` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | integrated_staffing | completed_conversion | Staffing delivery and hire ledger | pseudonymous worker, order, vacancy and organization links, original terms and authorized changes, dated early work references, agency payroll status and trial time records, hiring decision, last agency-supplied day, actual client start and employment term, in-scope activities, linked aborted attempts, temporary and conversion charge statuses and overlap | Match contemporaneous order to agency assignment, payroll and closeout. Match the same trial worker and vacancy to independent client start confirmation, without exporting identifiable records. Verify contract and time scope of separately accounted activities. | Item(s) | each case and dated stage | earliest attributable authorized work through actual start and separately tagged contracted closeout | agency and same US private client's participating sites | per reference flow | original terms, trial time and payroll evidence, agency handoff record, client actual start and documented coverage and closeout status |
| cp_electricity | integrated_staffing | admin_electricity | Meter and work records | site and interval, meter hierarchy, gross kWh, covered desks or equipment, phase and applicable driver totals | Partition nested meters and remove quantities accounted for by suppliers or other included processes. Allocate the residual by matched workload over its metering interval. | kWh | each site and interval | actual included case work by phase | documented supply sites | per reference flow | meter records, resource boundary and reconciled driver pool |
| cp_laptop | integrated_staffing | admin_laptop | Asset and usage register | device, matched production inventory, usage by phase, total lifetime use or reconciled period production share and period use | Identify the attributable device production share from asset and matched resource-use records. | Item(s) | per asset and allocation period | actual case use and matching device period | sites using the devices | per reference flow | accountable asset records, usage driver and production coverage |
| cp_software | integrated_staffing | hosted_staffing | Supplier and tenant workload records | supplier service, measurement unit and unit definition, timeframe, region, included hosting resources and matching account workload by phase | Resolve the measured tenant account-day and included supplier inventory. Allocate the purchased coverage by matched workload and reconcile overlap. | account-day | each in-scope supplier interval | phase-specific workload during each supplier interval | service region and covered infrastructure | per reference flow | matched unit and scope documentation, activity and total use records |
| cp_screening | integrated_staffing | background_check | Purchase and fulfilment records | pseudonymous order, report identifier, supplied scope and stage, verified delivery and supplier boundary | Match each actually delivered purchased report to the trial-to-hire order and reconcile bundled claims. | Item(s) | each actual report | applicable screening or handoff stage | ordering site and supplier scope | per reference flow | redacted purchase and fulfilment match |
| cp_paper | integrated_staffing | admin_paper, discarded_paper | Supply, printing and waste records | site, period, paper grade, mass or sheet count and grammage, waste weight, observed disposal route, attributable workload and total | Reconcile paper consumption and discard separately. Use measured masses or documented sheet area and grammage for consumption. Verify discard mass, destination and material retained in files. | kg | each site and collection period | periods covering included work and its waste | actual use and waste collection sites | per reference flow | purchase and use records, weight basis, waste route and allocation reconciliation |
| cp_travel | integrated_staffing | admin_car_travel | Trip records | unique leg key, phase, purpose, date, distance basis, eligible passengers and relevant occupancy, vehicle and duplicate claims | Link actual completed legs to commissioned tasks. Remove coincident duplicate claims and allocate mixed purposes on an evidenced basis. | pkm | each completed included leg | actual included business trips by case phase | evidenced travel routes | per reference flow | travel log, distance and occupancy evidence, and matched reimbursement coverage |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `attribute_metered_use` | admin_electricity | Sum dedicated kWh plus each reconciled residual pool multiplied by its case share of the same site's driver over the same interval. Remove nested measurements and supplier-covered amounts of the same exchange before summing. Divide measured watt-hours by 1000 to obtain kWh. | cp_electricity | Attributed electricity per reference flow in kWh | `ghgp-product-standard` |
| `attribute_asset_and_software` | admin_laptop, hosted_staffing | Multiply each matched device production inventory by the case share of its lifetime use, or its documented period production share by the case share of use within that period. Multiply matching purchased account-days by the case workload divided by total workload in the same service scope and interval. Reconcile double coverage between supplier and local inventories. | cp_laptop, cp_software | Exchange amounts per reference flow in Item(s) or account-day respectively | `ghgp-product-standard` |
| `attribute_paper_and_waste` | admin_paper, discarded_paper | Sum directly measured mass and the case share of measured residual pools for use and discard separately. For unweighed sheets used, multiply count by actual sheet area in square metres and grammage in grams per square metre, then divide grams by 1000. Use evidenced discard mass and actual treatment coverage. | cp_paper | Attributed use and discard per reference flow in kg | `ghgp-product-standard` |
| `attribute_travel` | admin_car_travel | Multiply each completed included leg's distance in km by its included passengers and documented case-purpose share, then sum unique legs. Keep vehicle occupancy and supply scope for matching vehicle inventories. | cp_travel | Attributable passenger distance per reference flow in pkm | `ghgp-product-standard` |
| `normalize_case` | all inventory rows | Count the qualified case from cp_case. Sum the in-scope exchange quantities over all phases, with one total per physical exchange and unit. Divide by one eligible reference output for this case. Link background screening to the delivered report count. Zero-output and unresolved cases cannot yield a per-conversion dataset. | cp_case, cp_screening, phase-tagged attributed exchange quantities | Amount of each exchange per reference flow | `unsd-cpc3-trial-staffing` `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_case` | completed_conversion | Independently reconcile the authorized initial order, payroll and trial activity, agency handoff and actually commenced permanent employment. Verify early work, trial dates, direct start, contract term and party identities before accepting the case. | cp_case and controlled client and agency records |
| `quality_exchange` | all inventory rows | Verify which material inputs and wastes actually occurred, the activity coverage, period, location, technology, unit and provenance, and all overlaps. For missing material quantities, report availability and completeness gaps. Assign zero only from documented absence and withhold default values or ranges lacking case evidence. | measured quantities, matched service and supplier inventories, coverage table, pool and exclusion evidence |
| `quality_privacy` | all inventory rows | Share only pseudonymous links and activity totals. Keep original assignment, payroll, screening and client employment files under controlled access. | controlled evidence register and redacted joins |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_trial_route` | applicability | Require original evidence of the case-specific intent for potential permanent hiring, actual temporary agency supply with the worker on the agency payroll and the same client supervising the trial. Confirm the covered vacancy and distinguish any subsequent client affiliate or second agency. Decline classification from a fee clause, generic staffing agreement or subsequent employment alone. | `unsd-cpc3-trial-staffing` `minnesota-masterson-uroplasty` `texas-accountemps-ryan` `connecticut-professional-empire` `washington-aston-norco` |
| `validate_count` | completed_conversion | Require 1 Item(s) for the linked eligible case. Check original order, documented agency contribution, actual trial end, and independently confirmed permanent full-time direct start without a fixed end date. Use one unique output across in-house and provider records. Assign zero completed output to a trial with documented non-hire and keep unverified outcomes pending. Check commercial status and investigate any conflict with evidence of actual delivery. | `unsd-cpc3-trial-staffing` `minnesota-masterson-uroplasty` `texas-accountemps-ryan` `washington-aston-norco` `uk-eas-transfer-case` |
| `validate_inventory` | all inventory rows | Verify phase coverage, prior work links, measured exchange types and units, actual quantities, positive matched pool denominators and excluded client task production. Trace overlap across linked staffing, handoff, supplier, meter and reimbursement records. Flag any unverified material amount or sole use of fees or pay as physical evidence. | `connecticut-professional-empire` `ghgp-product-standard` |
| `validate_evidence_privacy` | shared evidence | Require pseudonymous case links and reproducible activity totals and keep personal records within controlled access. Verify case eligibility from actual contemporaneous documents and disclosed coverage. Historical examples establish service routes and evidence needs. | `texas-accountemps-ryan` `washington-aston-norco` `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Purchased integrated temporary-to-permanent staffing service case |
| downstream_use | Background service input when the US office vacancy, trial and conversion terms, time, phase activities and resource coverage are comparable |
| allowed_use | One verified completed case with documented original intent, trial supply, direct permanent start and full material resource coverage |
| excluded_use | Generic temporary labour or direct placement, average staffing market, impacts of the worker's productive activity, employment after hire and estimates based solely on a fee or wage |
| required_metadata | Parties and work sites, vacancy type, actual time scope by phase, original order and subsequent changes, actual start evidence, treatment of prior work, staffing ledger boundaries, supplier scope and allocation |
| required_quality_disclosure | Scope and location, evidence boundaries, trial duration, data and resource gaps, workload and sensitivity, exclusions and coverage reconciliation |
| update_trigger | Changes to trial purpose, role, employer or agency payroll relation, service administration, resource technology, data coverage, contract closeout work or geographic context |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-trial-staffing | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, printed p. 446, subclass 85124, with adjacent staffing classes on pp. 445–447. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=446 | Trial employment with a permanent-work expectation, agency payroll until client hiring decision, optional supporting services and distinction from adjacent categories. |
| minnesota-masterson-uroplasty | literature | Minnesota Court of Appeals, A08-1606, 11 August 2009, pp. 2–3, Facts. https://www.mn.gov/web/prod/static/lawlib/live/archive/ctapun/0908/opa081606-0811.pdf#page=2 | Named supplier and client, office support assignment explicitly conducted on a temp-to-hire basis, notice of permanent hiring and actual transfer to client payroll. Full case records and physical inventory are undisclosed. |
| texas-accountemps-ryan | literature | Texas Fourteenth Court of Appeals, majority opinion, No. 14-16-00181-CV, 16 November 2017, pp. 2–4, “The Parties’ Agreement” and “Temporary Placement to Permanent Placement.” https://law.justia.com/cases/texas/fourteenth-court-of-appeals/2017/14-16-00181-cv.html | Actual agreed accounting staffing, acknowledged terms and trial time sheets, conversion letter and direct permanent employment with Ryan Construction Services. Complete original trial terms, payment and physical inventory are undisclosed. |
| connecticut-professional-empire | literature | Connecticut Superior Court, Professional Employment Temporaries, Inc. v. Empire Paving, Inc., No. CV-01-0458733 S, 13 December 2002, memorandum pp. 16118–16120 and judgment p. 16124. https://hallapproved.com/ct/cases/superior-court/2002/3338383/ | Actual trial supply and full-time permanent hire after four weeks, employer-approved time records and separately accounted staffing invoices and conversion fee. Judgment does not establish fee receipt or case-specific trial intent at intake. |
| washington-aston-norco | literature | US District Court, Western District of Washington at Seattle, C25-2028RSM, docket 16, 2 June 2026, pp. 1–2 and 4. https://docs.justia.com/cases/federal/district-courts/washington/wawdce/2%3A2025cv02028/353806/16 | Documents Norco's description of the Aston Carter temp-to-hire arrangement and trial-to-direct employment sequence. The ruling records that Norco was Aston Carter's client and later became the worker's direct employer. Full staffing terms, occupation, schedule and charge data remain unverified. |
| aston-accounting-center | literature | Aston Carter, “Finance and Accounting Support to Build Out a Shared Services Center,” “Our Solution” and “Results.” https://www.astoncarter.com/insights/case-studies/accounting-and-finance-support-to-build-out-a-shared-services-center | Supplier's account of actual change to a contract-to-permanent staffing approach and aggregate full-time conversions for an unnamed client in Florida. Individual starts, terms and inventory are undisclosed. |
| uk-eas-transfer-case | official_guidance | UK Employment Agency Standards Inspectorate, Annual Report 2020–2021, PDF p. 12, “Case study 2.” https://assets.publishing.service.gov.uk/media/62a3708e8fa8f503921c160c/eas-annual-report-2020-2021.pdf#page=12 | Observed direct employment after temporary supply and an invoiced conversion charge later withdrawn after regulatory inquiry. The report supplies no evidence of receipt or of a qualifying US case. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/product-standard | Boundary, data collection, subdivision and allocation principles. Physical quantities depend on observed case data. |
