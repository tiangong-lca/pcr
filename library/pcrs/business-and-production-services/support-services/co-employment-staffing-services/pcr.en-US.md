---
pcr_id: pcr.business-and-production-services.support-services.co-employment-staffing-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Completed U.S. co-employment payroll and employer-services cycle

## 1. Scope and Applicability

Apply this PCR to one completed scheduled payroll and employer-services cycle for a defined payroll group in an existing U.S. client workforce, delivered under an effective signed client service agreement (CSA) with a professional employer organization (PEO). The parties share or allocate employer obligations for the same worksite employees. The PEO holds employer responsibilities for paying covered employees and administering the associated payroll tax and contracted benefits functions. The client retains the employees' work, supervision and worksite operation. Include employer administration actually delivered within contract scope. Include recruitment advice or employee onboarding records only when assigned and delivered as part of this co-employment service. The broader CPC subclass covers basic to full-service PEO arrangements. This PCR additionally requires U.S. worksite co-employment of the client's own workforce, the combined payroll and benefits administration scope, and verified delivery for a scheduled cycle. [Sources: `unsd-cpc3-coemployment`, `insperity-10k-2014`, `insperity-10k-2024`]

The executed January 23, 2014 merger agreement records California corporation Payment Processing, Inc. as a U.S. co-employer with Insperity PEO Services, L.P. (formerly Administaff Companies II, LP) under a CSA dated January 1, 2008 as amended. It identifies a separate agreement dated January 19, 2006 with PEO Canada. The January 1, 2014 combined employee and sales representative roster is referenced but does not provide a U.S. paid cohort or individual cycle in the public exhibit. Insperity's FY2014 filing corroborates periodic actual PEO payroll and the provider/client role split for its portfolio in that period. The FY2024 filing documents the later portfolio operation, including paid worksite employee statistics. These filings leave customer-specific scope, cycle dates and any continuation beyond the case record to foreground evidence. [Sources: `ppi-merger-2014`, `insperity-10k-2014`, `insperity-10k-2024`]

In a separate U.S. case, Celsius Network LLC and affiliated debtors report that Insperity PEO Services, L.P. co-employed covered U.S. staff and administered payroll, withholding and benefits, with historical service activity and charges for June 2022. The filing identifies separate non-U.S. payroll processors. Its general U.S. workforce group can include independent contractors and its combined charges cannot yield a closed eligible cycle or physical quantities. The interim order authorized continuation and payments. Verify cycle completion independently using both operating and delivery records. [Sources: `celsius-wages-motion-2022`, `celsius-wages-order-2022`]

Exclude software or bureau payroll, employer-of-record or extended payrolling without the documented joint employer arrangement, standalone placement, supplies of temporary or contract personnel and temporary-to-permanent staffing. The hired labour and the client's products or service outputs remain in the client's own system. [Sources: `unsd-cpc3-coemployment`, `insperity-10k-2024`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.co-employment-staffing-services |
| classification_refs | CPC 3.0 85125, narrower |
| covered_products | One closed scheduled payroll and associated employer-services cycle covering one defined pay group under an active U.S. co-employment CSA |
| excluded_products | Payroll-only processing or software, extended payrolling without shared employer duties, employment placement, temporary and contract personnel supply, worksite production and supervision |
| representative_product | PEO administration of one regular pay period, with payroll released and reconciled, and due employer administration delivered for the covered U.S. worksite cohort |
| production_route | Verify active agreement and covered payroll group → receive agreed client payroll records → perform PEO payroll and assigned employer administration → deliver payroll and due deliverables → reconcile closure |
| market_state | Delivered and closed scheduled cycle with at least one eligible paid co-employed worksite employee and documented delivery for that pay group |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the contracted PEO payroll and due employer administration for one U.S. client payroll group under documented co-employment |
| How much | One completed scheduled cycle covering one defined pay group with a positive verified count of eligible paid co-employed worksite employees |
| How well | Link the effective CSA, approved group roster and input data to the final reconciled payroll, released payment or settlement confirmation and available output to the client. Verify delivery of the payroll tax and benefits administration due by closure and client acknowledgment where the CSA requires it. Resolve delivery-blocking exceptions. An invoice or mere payment authorization alone establishes no output. |
| How long or cycle | Actual contractual payroll period and its documented delivery and closeout window, from preparation of the period's agreed payroll information through release, delivery and reconciliation. Record pay-period dates, cadence, actual closeout date and any later scheduled or corrective work. |
| reference_flow_link | `completed_cycle` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed U.S. co-employment payroll and employer-services cycle |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Pseudonymous IDs for agreement/client/payroll group/period and applicable CSA version, U.S. jurisdictions and employer duty split, covered benefits and due deliverables, pay cadence and dates, roster inclusion rules and paid co-employed employee count, workload by activity and exception status, payroll release and closeout evidence, dates and scope of any off-cycle work, provider and integral client roles, delivery sites, supplier coverage and allocation basis |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `cycle_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one delivered and closed scheduled cycle once for the active agreement, client, pay group and covered period using cp_cycle. Dedupe runs, retries, payment lines, tax or benefits filings and corrections under that identity. An agreement amendment or a split payroll run adds no cycle for the same pay group and period. Count each eligible employee actually paid for that period once in the locally reconciled cohort. Exclude contractors, employees outside the CSA or pay group, and employees with no completed payment record for that period from that count. |
| `physical_units` | office_electricity, office_paper, paper_waste | Energy or mass as specified by row | kWh or kg | Record electricity as actual or physically attributed kWh, and each paper stream by its own mass in kg. Convert sheet counts only using measured or specified mass for the same stock and retain the original record. Keep waste treatment weights and input stock weights separate. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Signed and effective U.S. co-employment CSA allocating payroll, related employer administration and client responsibilities, with an authorized scheduled pay period and covered worksite pay group |
| starting_condition_role | foreground_start |
| product_classification_scope | Closed scheduled cycle for one employer-services pay group of an existing U.S. client workforce, with PEO payroll and due assigned employer administration |
| recursive_input_rule | Treat the CSA and existing covered roster as starting information. Include the current work and recurring resources for delivering the period, including documented corrections attributable to it. Trace material contracted suppliers once and keep unrelated onboarding initiatives, software rollouts, abandoned cycles and client production identifiable. |
| upstream_dataset_requirement | Match electricity supply and delivery geography, equipment manufacture and service life, actual hosting and other purchased resources, materials, and each waste treatment route. Reconcile each supplier's covered process scope against foreground amounts. |
| disclosure | Record legal duty split, payroll group and cadence, paid cohort count and delivered workload, start and closeout evidence, provider and integral client activity, office and hosting coverage, failure and correction handling, shared pools and gaps. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_employer_work` | Include coverage and payroll input checks, payroll computation, exception resolution, release, client reporting and reconciliation. Include payroll tax preparation and remittance administration, benefits eligibility or enrollment, filing or remittance administration, and workers' compensation administration if due under the CSA. Include assigned recruiting advice or onboarding administration only when it forms part of the measured PEO delivery. Attribute periodic work outside the pay dates to its originating cycle or matched cohort using actual service records without duplicating it on settlement or filing dates. | `unsd-cpc3-coemployment` `insperity-10k-2014` `insperity-10k-2024` `celsius-wages-motion-2022` |
| `boundary_client_and_money` | Include integral client payroll-data preparation and approval when they are required to deliver the contracted cycle. Keep these records identifiable by party. Exclude the workers' core output, worksite production assets and energy, routine worksite supervision, commuting, client-only HR and employees' use of medical or other benefits. Wages, taxes, contributions, premiums, insurance claims, trust transfers, fees and reimbursements are financial records. Include physical resources for their contracted administration and link any separately represented supplier administration once. | `ppi-merger-2014` `insperity-10k-2024` `celsius-wages-motion-2022` `ghgp-product-standard` |
| `boundary_exceptions` | Assign a failed attempt subsequently made good, a payroll reversal and replacement, or an off-cycle adjustment tied to an eligible regular period to the originating cycle. Include linked resources once and add zero output. Record after-close corrections separately with linkage and a declared follow-up cutoff, then reconcile under the same cycle when including them. Keep an abandoned or unclosed scheduled cycle and any independent unscheduled service in distinct zero-reference-output records for this PCR. Disclose their burdens and the treatment of shared resources. | `celsius-wages-motion-2022` `celsius-wages-order-2022` `ghgp-product-standard` |

## 6. Process Inventory Structure

Keep payroll, tax, benefit, eligible personnel administration and client input approval distinguishable in one foreground process. Screen actual office and endpoint electricity, other material workplace utilities, devices, hosted processing and storage, office consumables, delivery activities, and waste by site and party. Add one separate exchange for each material factual input or output omitted from the example rows, such as metered heat, air travel or a purchased records-destruction service, with its own collection evidence, traceable conversion, supplier scope and matched upstream inventory. If a supplier inventory already includes an activity, reconcile or omit the overlapping exchange explicitly. Recognize direct elementary emissions only with evidence of the actual release and receiving compartment.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| peo_cycle | Administer and close one co-employment payroll cycle | required | U.S. co-employment CSA and one delivered and closed scheduled pay-group cycle | foreground_production | per reference flow |

### Process: Administer and close one co-employment payroll cycle (`peo_cycle`)

#### Inputs

##### Product flows

###### Office and endpoint electricity (`office_electricity`)

Include attributable electricity supplied to offices and endpoints performing included employer administration. Separate supply, site and voltage and reconcile nested meters.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Measured or physically attributed electricity per reference flow from cp_energy.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy`
- Source ids: `ghgp-product-standard`

###### Laptop production share (`laptop_production`)

Where represented separately, attribute production of actual laptops used for included work. Account for their operational electricity through the metered or covering electricity inventory.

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

###### Purchased payroll application hosting (`payroll_hosting`)

Include the observed tenant share of purchased payroll application hosting. An item is one documented supplier inventory service unit. Use measured computing or storage records matched to the relevant supplier resource pool and confirm its contents.

- Selected flow: Payroll application hosting service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable fraction of a supplier service inventory item per reference flow from cp_hosting.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hosting`
- Source ids: `celsius-wages-motion-2022` `ghgp-product-standard`

###### Office paper consumed (`office_paper`)

Include office paper actually consumed for the covered processing and reporting stages when material. Retain specific grade, stock and format.

- Selected flow: Office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable office printing paper mass per reference flow from cp_paper.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper`
- Source ids: `ghgp-product-standard`

#### Outputs

##### Product flows

###### Delivered and closed cycle (`completed_cycle`)

The reference output is recognized when payroll is released and reconciled, due employer services have documented delivery, and the client can obtain the results with acknowledgment where the CSA requires it. Use a confidential audit reference for the source records.

- Selected flow: Completed U.S. co-employment payroll and employer-services cycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_cycle`
- Source ids: `unsd-cpc3-coemployment` `insperity-10k-2024` `celsius-wages-motion-2022`

##### Waste flows

###### Discarded printing paper (`paper_waste`)

Link actually discarded office printing paper to the documented destination. Track confidential collection, treatment sequence and final route separately by actual waste stream. Paper retained or delivered to the client generates no foreground disposal entry.

- Selected flow: Waste office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable discarded printing paper mass per reference flow from cp_paper.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper`
- Source ids: `ghgp-product-standard`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `allocate_activity` | Assign separately metered or logged activities to the originating client, pay group and covered period first. Subdivide shared payroll, benefits and compliance operations into resource pools with a causal physical driver such as administration time or metered computing demand. Pay entries and participant or case counts can serve as workload drivers only within homogeneous activities with documented comparable processing demands. Use matched site, system, time window and workload in numerator and denominator, with each denominator positive and including other users of that pool. | `ghgp-product-standard` `insperity-10k-2024` |
| `allocate_workload` | Treat payroll, tax, benefit records and client reports as parts of the single delivered reference service, with zero additional product outputs. Separate unrelated recruiting, payroll-only contracts, client production, and other services and caseloads before attributing shared resources. Reconcile the total distributed workload and quantities, including open, abandoned or excluded work. Do not use wage amounts, premiums, fees or claim values, or credit the client's output or any benefits funded by wages. | `unsd-cpc3-coemployment` `insperity-10k-2024` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_cycle | peo_cycle | completed_cycle | CSA and cycle delivery register | Pseudonymous agreement, client, group and period keys, version and effective dates, jurisdictions and activity owners, pay cadence and group scope, eligible paid and other roster counts, run and status keys, release, delivery, approval and close dates, service workload, corrections and links | Check the signed CSA and period roster, reconcile unique eligible paid employees in the restricted system, and match payroll release, final reconciliation, client receipt or contract-required acknowledgment and due administration evidence. Retain confidential details at source. | Item(s) | Each scheduled pay period | Period start through documented closeout and declared later follow-up cutoff | U.S. covered workforce and declared provider, integral client and supplier business sites | per reference flow | Match agreement, payroll calendar, group summary, reconciliation and delivered work. Dedupe and record open or excluded activity separately. |
| cp_energy | peo_cycle | office_electricity | Meter and office activity records | Meter and site identity, supply and voltage, interval kWh, nested meter coverage, measured endpoint demand and time, activity driver and matched pool workload, inclusion by party | Read meters and usage logs, reconcile parent and submeter boundaries, and separate supplier-covered energy. | kWh | Each metering interval | Matched work period and attributed adjustment windows | Included offices and documented endpoints | per reference flow | Meter records, measured power and time where used, workload and coverage reconciliation |
| cp_assets | peo_cycle | laptop_production | Device and service-life register | Asset model, production inventory scope, dates, lifetime use basis, cycle-attributed and total use, covered sites and electricity overlap | Reconcile device use and documented lifetime or measured shared use, with use units and supplier boundaries. | Item(s) | Each asset period | Matched use window and documented lifetime | Sites carrying included PEO and integral client activity | per reference flow | Asset ledger, lifetime rationale, site use records and matched production scope |
| cp_hosting | peo_cycle | payroll_hosting | Supplier inventory and metered tenant workload | Supplier unit and data region, component coverage, compute time or storage capacity-time, tenant and matched pool totals, interval and exclusions | Link supplier coverage to metered workload for each relevant pool and split components when their physical drivers differ. | Item(s) | Each hosting interval | Actual hosting use for the cycle and linked correction windows | Declared service provider region and service boundary | per reference flow | Supplier inventory and matched workload logs, coverage and duplication review |
| cp_paper | peo_cycle | office_paper, paper_waste | Consumables and waste registers | Stock type, issued quantity and mass basis, records by activity, waste stream, custody, measured mass and treatment route | Trace issues and actual waste weights. Reconcile beginning and end stock and allocate each shared batch to observed consumptions or supported stream share. | kg | Each issue or collection | Matched administration and documented disposal | Attributable PEO and integral client sites and receiving facilities | per reference flow | Stock issues, paper weights, treatment receipts and allocation record |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `attribute_energy` | office_electricity | Sum directly metered kWh and attributed shared meter kWh after extracting nested or separately covered loads. Attribute each shared residual by cycle driver divided by the matched total driver. For independently measured endpoint power outside meter coverage multiply kW by hours, or W by hours divided by 1000. | cp_energy | Attributable kWh per reference flow | `ghgp-product-standard` |
| `attribute_device_and_hosting` | laptop_production, payroll_hosting | Use cycle device use divided by documented lifetime device use in the same unit for the production share. Use the covered supplier inventory item amount multiplied by the attributable workload divided by matched total workload for each hosting component and period. Retain the evidence of component coverage and exclude activity already counted separately. | cp_assets, cp_hosting | Attributable item fractions per reference flow | `ghgp-product-standard` |
| `attribute_paper` | office_paper, paper_waste | Use measured mass or documented sheet count multiplied by mass per sheet of the same stock for the input. Use measured waste mass or the supported share of a uniquely measured matching collection stream for the output. Preserve separate mass balances and boundaries for consumption, stock, holding and treatment. | cp_paper | Attributable kg per reference flow | `ghgp-product-standard` |
| `normalize_completed_cycles` | all inventory rows | Attribute every resource to its qualifying cycle using the closed-cycle key and link correction work without increasing output. An individual cycle has a denominator of 1. For a matched set, sum the attributed resource quantities of comparable completed cycles and divide by the positive number of those distinct cycles. Retain the paid worker count, pay cadence, period and due service workload as comparability qualifiers. Exclude open or abandoned cycles from the denominator and keep their direct burdens and any pool share accounted for in separate records. | cp_cycle, attributed quantities | Exchange quantity per completed cycle | `insperity-10k-2024` `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_closed_cycle` | completed_cycle | Verify the eligible cohort and contract, actual positive eligible paid count and release and delivery/closeout for the same period. Keep authorized but not closed and closed-with-later-correction states distinct. Do not replace the local paid count with the provider's portfolio or customer's total workforce. | cp_cycle, signed CSA, local paid-cohort summary, payroll close and delivery record |
| `quality_comparability` | all inventory rows | Compare like pay cadence, eligible caseload, local duty split, delivery channels, adjustments and supplier scope, and record effects of material differences. Distinguish gaps from evidenced absences. Retain the activity data, measured resource basis and sensitivities for shared pools and missing supplier coverage. | cp_cycle, cp_energy, cp_assets, cp_hosting, cp_paper and coverage review |
| `quality_privacy` | all inventory rows | Retain only aggregate counts and pseudonymous non-person identifiers in shared foreground datasets. Allow authorized custodians to reconcile restricted records locally. | Aggregate extracts, scope and custody records |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_service_contract` | Require the effective signed U.S. CSA and matching covered client workforce records to establish both parties' employer roles, the PEO wage and payroll tax role and benefits administration. Reject standalone placement, payroll software or payroll operation without the joint employer duties, and supply of temporary or contract personnel. | `unsd-cpc3-coemployment` `ppi-merger-2014` `insperity-10k-2024` `celsius-wages-motion-2022` |
| `validate_cycle_output` | Verify exactly 1 Item(s) of completed_cycle for an individual eligible cycle with one client, pay group and scheduled period, at least one eligible paid employee and evidenced release, reconciliation and delivery of schedule-due work. Check acknowledgment when required. Reject duplicate count for off-cycle runs, reissues, reopened filings, abandoned cycles or interim authorizations. | `insperity-10k-2014` `insperity-10k-2024` `celsius-wages-motion-2022` `celsius-wages-order-2022` |
| `validate_resource_totals` | Reconcile included physical amounts to the same periods, sites and pool denominators, suppliers and corrections. Check comparable case loads before combining cycles. Ensure financial transfers and client production do not enter the PEO resource amounts. Disclose missing material records, unverified flow identity and any overlap or omitted workload before claiming a complete inventory. | `insperity-10k-2024` `celsius-wages-motion-2022` `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | U.S. PEO payroll and contracted employer-services inventory per closed scheduled cycle |
| downstream_use | Purchased co-employment employer-services input for one comparable U.S. cycle, with documented workload and system boundary |
| allowed_use | Comparable active CSA, duty split, cycle cadence, covered paid worksite group and closure evidence, and compatible physical and supplier coverage |
| excluded_use | Generic personnel supply or standalone payroll, worksite production, employee benefit use, spend-based footprints and conversion from invoices or wages |
| required_metadata | All reference qualifiers, payroll caseload and activity evidence, party and geographic scope, calculation basis and actual supplier coverage |
| required_quality_disclosure | Matched denominator evidence, incomplete cycles, post-close cutoff and corrections, measured or estimated activity, attribution sensitivities, material gaps and exclusions |
| update_trigger | Change in CSA or jurisdiction, payroll calendar or caseload, benefit or duty scope, closeout practice, providers or digital and office resources |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-coemployment | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, printed pp. 446–447, subclasses 85121–85125 and cross-reference to 82223. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=446 | Contractual co-employment of the client's workforce and basic to full service scope, distinguishing adjacent staff supply and payroll processing. |
| ppi-merger-2014 | literature | Payment Processing, Inc. and Global Payments Inc. et al., Agreement and Plan of Merger, dated 23 January 2014, Exhibit 2.1, preamble and §§4.16(g), 4.21(a)–(b). https://www.sec.gov/Archives/edgar/data/1123360/000112336014000021/ex21agreementandplanofmerg.htm | Actual named U.S. client and PEO, effective historical arrangement described at signing, and separate Canadian arrangement. The public exhibit gives no eligible paid payroll group or closed period. |
| insperity-10k-2014 | literature | Insperity, Inc., FY2014 Form 10-K, Item 1, Client Service Agreement, and Item 7, Revenues. https://www.sec.gov/Archives/edgar/data/1000753/000100075315000008/document-12312014x10k.htm | Contemporaneous portfolio operations, periodically delivered payroll and employer-duty allocation. No client-specific records or physical inventory. |
| insperity-10k-2024 | literature | Insperity, Inc., FY2024 Form 10-K, Item 1, PEO HR Outsourcing Solutions, Other Product and Services Offerings, Client Service Agreement, and Item 7, Revenues. https://www.sec.gov/Archives/edgar/data/1000753/000100075325000008/nsp-20241231.htm | Later operating evidence for actual periodic payroll and portfolio worksite employee statistics, role split, contracted HR coverage and distinction from separate traditional payroll and recruiting. No customer-level coefficients. |
| celsius-wages-motion-2022 | literature | Celsius Network LLC et al., Debtors' Wage and Benefits Motion, U.S. Bankruptcy Court S.D.N.Y., No. 22-10964, Dkt. 19, filed 14 July 2022, ¶¶8, 17–19, 31 and 38. https://cases.stretto.com/public/x191/11749/PLEADINGS/1174907142280000000050.pdf#page=7 | Named recipient's description of the ongoing U.S. Insperity CSA and historical payroll, tax and benefits administration, separate non-U.S. processors and combined payroll processing and hosting charges. No cycle-level completion record or attributable amounts. |
| celsius-wages-order-2022 | literature | U.S. Bankruptcy Court S.D.N.Y., In re Celsius Network LLC et al., No. 22-10964, Dkt. 61, interim order entered 19 July 2022, ¶¶3–4, 7, 9–10, 14 and 19–20. https://cases.stretto.com/public/x191/11749/PLEADINGS/1174907192280000000096.pdf | Interim authorization for continuation, certain replacement payments and PEO administration. Authorization alone does not establish cycle closure. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 6–9. https://ghgprotocol.org/product-standard | Boundary, primary collection, subdivision and physical allocation approach. No sector quantities. |
