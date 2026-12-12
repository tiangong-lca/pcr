---
pcr_id: pcr.business-and-production-services.legal-and-accounting-services.accounting-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Annual special-purpose financial statement compilation for one Australian private entity

## 1. Scope and Applicability

This PCR covers an external accountant in public practice commissioned under the applicable APES 315 edition to compile historical annual special-purpose financial statements for one Australian private entity eligible to prepare those statements. Document the entity's eligibility and reporting basis under its applicable financial reporting requirements, the purpose and intended users, and separately identifiable compilation terms and resources. The accountant uses information provided by management or those charged with governance to compile the agreed statements and notes, performs the firm's pre-issuance review and provides a dated, signed non-assurance compilation report. The client retains responsibility for its underlying information and reporting judgments. Require the client's written acknowledgement of those responsibilities and dated evidence that the actual final package was delivered and accepted under the engagement. [Sources: `unsd-cpc3-accounting`, `apes315-2023`]

Exclude a financial audit, a limited-assurance financial-statement review, attestations, valuations, prospective or general-purpose statements, bookkeeping and payroll processing, standalone corporate tax work, inseparable bundled work, and use of the completed statements for financing, tax filing or acquisition due diligence. CPC 3.0 places limited-assurance reviews and some tax-return/statement packages under Accounting services. The mapping covers the compilation route only. Internal review performed as part of a compilation remains within that compilation's activity. [Sources: `unsd-cpc3-accounting`, `apes315-2023`]

The transaction exhibit for Nisus Payroll Pty Ltd records Verus Advisory Pty Ltd's compilation for the year ended 30 June 2023, addressed to the client and dated 27 October 2023. It identifies a balance sheet, profit and loss statement, policies and notes. Note 1 records the directors' determination that the client was a non-reporting entity and that the statements were prepared to meet its members' needs. The name Nisus Payroll identifies the client receiving the compilation service. The exhibit also contains a tax-return listing and a separately signed director's declaration. The public copy identifies the compiler and report date. A visible compiler signature, the applicable edition from actual commencement, written responsibility acknowledgement, acceptance, fee terms and resource quantities require separate evidence. The 2023 Holloway Aged Care Services Incorporated annual statements show an actual signed and dated APES 315 non-assurance compilation report by Hotchkin Hughes Pty Ltd. These examples establish the service route and output form. Use the subject engagement's records for evidence of its eligibility and inventory. [Sources: `nisus-compilation-2023`, `holloway-compilation-2023`, `apes315-2023`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.legal-and-accounting-services.accounting-services |
| classification_refs | CPC 3.0 82221, narrower |
| covered_products | Externally commissioned annual special-purpose financial statement compilation for one Australian private entity with a signed non-assurance report and documented client acceptance |
| excluded_products | Assurance, in-house preparation, bookkeeping, payroll, separately commissioned tax work, inseparable bundles and downstream statement use |
| representative_product | One single-entity annual package with balance sheet, profit and loss statement, relevant policies and notes and a signed non-assurance compilation report |
| production_route | Confirm terms and reporting basis → receive closing balances and schedules → map, adjust and reconcile → obtain acknowledgement and review final package → sign, deliver and record acceptance |
| market_state | Completed external compilation with its final statement package and signed report accepted by the commissioning client |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver one completed non-assurance compilation of annual special-purpose financial statements for one Australian private entity |
| How much | One accepted engagement for one eligible Australian private entity and one annual reporting period |
| How well | The agreed statement and note set reconciles to the compilation working papers, with documented corrections, client responsibility acknowledgement, firm pre-issuance review and the same signed final report version delivered and accepted |
| How long or cycle | Actual engagement work from the authorized compilation kickoff to client acceptance and initial file closeout, including attributable iterations before acceptance |
| reference_flow_link | `completed_compilation` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted annual special-purpose financial statement compilation for one Australian private entity |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Pseudonymous engagement and entity keys; annual reporting period and actual work dates; external provider and client roles; applicable APES 315 edition and basis of applicability; agreed reporting basis and purpose and intended users; statement and note set; accounting system and closing-balance batch; documented compilation terms and separately identifiable fees; written client responsibility acknowledgement; firm pre-issuance review; signed final report and matched delivery and acceptance; activity geography and onsite or remote work; material supplier and retained-record coverage; treatment of revisions or withdrawal |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `compilation_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count the accepted engagement, entity and annual period combination once using cp_engagement. Delivering more statements, pages, copies or versions adds no output. Currency, booked financial amounts, work hours and software activity establish context or support measured resources. |
| `travel_distance` | car_travel | Passenger distance | pkm | Multiply documented leg distance by in-scope passengers for that leg. Use documented occupancy when linking to a vehicle-kilometre inventory. Reconcile trips and reimbursements by leg. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorized start of work under documented terms for one external annual special-purpose compilation with identifiable fee scope. Record actual receipt of the client's period-close files as the intake milestone. |
| starting_condition_role | foreground_start |
| product_classification_scope | Single private entity and single annual period, from engagement-specific kickoff through accepted signed compiled statements and initial file closeout |
| recursive_input_rule | Treat existing ledgers, payroll totals, prior statements and schedules as information. Include actual extraction and transfer for this engagement, current compilation work and separately sourced support once. Trace physical upstream inputs independently of the client's accounting entries. |
| upstream_dataset_requirement | Match actual supply geography, technology, use interval and dataset scope for office energy, equipment, supplier operations, transport, materials and treatment. Identify significant uncovered operations and avoid nested supplier or facility inventories. |
| disclosure | Reporting basis and statement package, engagement and reporting dates, client/compiler role split, actual rework, confidentiality and retention cutoff, supplier coverage, work mode, shared-resource drivers and data gaps |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_compile` | Include engagement-specific planning, actual secure intake of close balances and schedules, file conversion, account mapping to the agreed presentation, review of anomalies, client clarification and documented corrections, reconciliation to the source data, drafting of statements and notes, and firm quality review, signature, delivery and initial archive. Include attributable preparation of the agreed data export and client responses, written acknowledgement and acceptance as separate role-tagged work. | `apes315-2023` `nisus-compilation-2023` `ghgp-product-standard` |
| `boundary_separate` | Exclude generating the client's routine ledger and payroll, independently maintaining its books, separate assurance and tax engagements, and later statement use. If bundled, require separately identifiable terms and subdivided activity with actual resource lineage for the compilation. Tag any third-party compilation support once and reconcile activities already covered by its inventory. | `unsd-cpc3-accounting` `apes315-2023` `ghgp-product-standard` |
| `boundary_close` | Retain all linked iterations until acceptance and initial archive. A withdrawal, draft, rejected handoff or invoice alone creates no eligible output. Track separately documented work on abandoned engagements without assigning their output to completed engagements. For later corrections of an accepted package or continuing confidential retention and disposal, keep a linked resource record and declare observed or modelled coverage and its cutoff. These records add no output. Exclude continued use by the client or a third party. | `apes315-2023` `ghgp-product-standard` |

## 6. Process Inventory Structure

Use one foreground process with separate activity records for intake, data conversion and compilation, rework and review, delivery and closeout. Closing files, conversion workbooks, interim values, adjusted balances, fees, statements and acknowledgements are trace records for the compilation. Screen additional material auxiliary flows if evidenced, including actual office heat, external support, equipment or network operation outside existing coverage, other transport modes, consumables and electronic waste. Represent each material exchange with a separate concrete flow and disclose missing source or amount evidence. When hosted processing or storage is only available as a documented aggregate service, use its verified unit and covered components without dividing a fee or inventing separate quantities. Direct releases require foreground evidence and the actual receiving compartment.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| compile_statements | Compile and close the annual special-purpose statements | required | One eligible annual compilation with matched signed final output and acceptance | foreground_production | per reference flow |

### Process: Compile and close the annual special-purpose statements (`compile_statements`)

#### Inputs

##### Product flows

###### Office electricity (`office_electricity`)

Record attributable grid electricity at used sites and for endpoints serving the engagement, including actual necessary client collaboration. Check whether a larger facility meter or supplier inventory includes those endpoints.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Measured or attributed kWh per reference flow from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Source ids: `ghgp-product-standard`

###### Laptop production share (`laptop_share`)

Assign a use share of production for actual laptop assets when they are represented separately. Attribute operating electricity through the relevant electricity or supplier inventory.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Documented production share per reference flow from cp_device.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_device`
- Source ids: `ghgp-product-standard`

###### Hosted processing service (`hosted_compute`)

Where independently measured and separable, include processing in the hosted compilation workspace for data conversion, reconciliation and report generation. Keep covered hosting components in the supplier's own scope.

- Selected flow: Hosted virtual processor service
- Flow property / unit: Virtual processor time / vCPU h
- Amount rule: Verified supplier vCPU h per reference flow from cp_compute where this basis matches the purchased service.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_compute`
- Source ids: `ghgp-product-standard`

###### Hosted secure storage service (`hosted_storage`)

Include separately covered, evidenced storage for engagement-specific copies, working papers and initial archive. Identify the coverage of backups and any continuing retention period.

- Selected flow: Hosted data storage service
- Flow property / unit: Storage volume-time / GB month
- Amount rule: Verified supplier GB month per reference flow from cp_storage where this basis matches the purchased service.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_storage`
- Source ids: `ghgp-product-standard`

###### Printing paper (`printing_paper`)

Record paper physically used for working drafts or actual hard-copy delivery if it occurs. Separate any copy already accounted for in outsourced printing.

- Selected flow: Uncoated office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Measured or converted paper mass per reference flow from cp_printing.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_printing`
- Source ids: `ghgp-product-standard`

###### Engagement motor-car travel (`car_travel`)

Include actual required car journeys for this specific engagement. Exclude ordinary commuting. Match each trip to the compiled service and its role.

- Selected flow: Passenger car transport service
- Flow property / unit: Passenger distance / pkm
- Amount rule: Attributable passenger-kilometres per reference flow from cp_travel.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_travel`
- Source ids: `ghgp-product-standard`

#### Outputs

##### Product flows

###### Accepted annual compilation (`completed_compilation`)

The completed service is the single accepted annual package, including the signed non-assurance compilation report. Its contents and copies are evidence of the same output.

- Selected flow: Accepted annual special-purpose financial statement compilation for one Australian private entity
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_engagement`
- Source ids: `unsd-cpc3-accounting` `apes315-2023` `nisus-compilation-2023` `holloway-compilation-2023`

##### Waste flows

###### Confidential waste paper (`confidential_paper_waste`)

Account for paper actually discarded under controlled handling, with verified handover and treatment route. Exclude sheets delivered to the client or still retained at the declared cutoff.

- Selected flow: Confidential waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Measured or attributed discarded paper mass per reference flow from cp_shredding.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_shredding`
- Source ids: `apes315-2023` `ghgp-product-standard`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `assign_direct_work` | Assign directly traced hours and physical resources by engagement, role, work phase, device or supplier and time record. Keep adjustments, report drafts, statements, acknowledgements and copies under the same final service. Fees, salaries, financial-statement amounts, payments and taxes are financial information. A fee or invoice can evidence scope and commercial terms but is no physical quantity or allocation key. | `apes315-2023` `nisus-compilation-2023` `ghgp-product-standard` |
| `allocate_residual_pool` | After subdivision, allocate shared office energy, equipment or supplier inventory by measured causal use within a consistent pool, period and unit. Examples include occupied workstation time for occupancy-driven loads, measured device use, hosted processor time and stored-volume time for their respective assets. Include all concurrent users, separate tax and bookkeeping work, open and withdrawn jobs in the matched total wherever they use that pool. Reconcile shares and disclose material residuals or alternative-driver sensitivities. | `ghgp-product-standard` |
| `avoid_overlap` | Match utility and supplier system boundaries before adding endpoint power, data transfer, hosting, hardware or outsourced compilation. Use an aggregate supplier service or its mutually exclusive covered components once. Deduplicate utilities and service receipts, including client-paid spending that the accountant later recharges or credits. | `apes315-2023` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_engagement | compile_statements | completed_compilation | Restricted engagement, workspace and delivery records | Pseudonymous engagement/entity keys, annual period, dated terms and identifiable fee scope, applicable edition and reporting basis, received balance and schedule versions, conversion and reconciliation records, clarification and correction events, work time by actor, written client acknowledgement, pre-issuance firm review, signed report and delivered and accepted version, retention and later correction links | Join term, intake, working-paper, report and dated client records by entity, period and engagement keys. Verify final delivery against acknowledgement, version-specific receipt and acceptance under the agreed terms. Keep raw business records under access control. | Item(s) | Each engagement and scope, input, revision, issuance or acceptance event | Actual kickoff through accepted delivery and initial closure with later work separately linked | External provider, subcontractor and integral client interfaces | per reference flow | Dated terms and fee evidence, restricted workpaper lineage, client acknowledgement and acceptance, matching signed report and statement package |
| cp_electricity | compile_statements | office_electricity | Meter and operating-use records | Site, supply, meter hierarchy, interval, kWh, measured watts and time if used, role-tagged occupied time, pool drivers and coverage | Collect interval readings grouped by actual supply and site. Reconcile nested meters. Where no direct reading isolates an endpoint, link measured load and use or an evidenced pool and causal work driver. | kWh | Each site and interval | Actual included work and recorded archive interval | Provider and integral work sites | per reference flow | Meter or calibrated measurement records, occupancy and allocation ledger, no overlapping energy |
| cp_device | compile_statements | laptop_share | Equipment and use record | Asset model, coverage of production dataset, attributed use, total evidenced life use or reconciled inventory-period share, matching pool use | Match device register, supplier production coverage and logs to hours on the engagement, then reconcile earlier allocations of the same asset. | Item(s) | Each device and work interval | Actual included work and matched lifetime or inventory period | Actual device geographies | per reference flow | Asset register, measured or logged use, comparable lifetime data or reconciled interval record |
| cp_compute | compile_statements | hosted_compute | Hosted processing telemetry and supplier boundary | Workspace, tasks and interval, provider region, captured vCPU h, shared pool totals and included hardware, operation and network | Obtain task-linked provider telemetry or a metered attributable workload share, verify the native unit and remove components already covered in the same aggregate service. | vCPU h | Each workload and billing or measurement interval | Actual included compilation and anchored closeout activity | Hosting provider region | per reference flow | Supplier technical inventory, measured task or pool evidence, actual unit and boundary |
| cp_storage | compile_statements | hosted_storage | Secure-hosting storage log and supplier boundary | Workspace, unique storage tier and object class, region, volume over time, interval definition, backup coverage, retention cutoff and supplier boundaries | Integrate measured storage over the matching supplier interval, with stated GB convention and month definition. Reconcile covered backups, replication and retention separate from downstream access. | GB month | Each storage tier and interval | Actual active work and explicitly declared storage cutoff | Hosting and backup regions | per reference flow | Supplier unit, service coverage, access-controlled records and separate attribution of continuing retention |
| cp_printing | compile_statements | printing_paper | Document print log and material specification | Unique job, sheets actually consumed including spoiled sheets, grade, size, area and grammage or verified mass, internal or supplier production | Match paper issue or print history to physical sheets, direct mass or grade-specific mass per sheet. Split by grade and remove nested service coverage. | kg | Each print job and paper grade | Actual in-scope activity | Printing location | per reference flow | Print/material evidence and traceable mass or paper specification |
| cp_travel | compile_statements | car_travel | Travel log and trip evidence | Purpose, date and unique leg, actual distance, in-scope travellers, occupancy, vehicle and geography, fare or reimbursement cross-reference | Match completed legs and purpose to the engagement, verify occupancy when linking vehicle-distance data and deduplicate payer records. | pkm | Each completed leg | Actual included work and delivery | Travel geographies | per reference flow | Dated trip evidence, verified route and occupants |
| cp_shredding | compile_statements | confidential_paper_waste | Secure destruction or treatment record | Waste type and actual mass, batch, engagement share, entry and exit period, treatment and collection boundary | Match weighed or documentably attributed waste to dispatch and treatment. Reconcile consumed paper with retained, delivered and discarded quantities and check supplier overlaps. | kg | Each documented batch | Actual included disposal or separately linked cutoff | Generating site and treatment geography | per reference flow | Weight and chain-of-custody records, destination and treatment evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `attribute_electricity` | office_electricity | Sum direct measured kWh and separately attributed residual kWh after reconciling nested measurements. Convert a measured load in watts times matched operating hours to kWh by dividing by 1000. For each residual pool multiply the net kWh by engagement use divided by total use for the same causal driver and period. | cp_electricity | attributable kWh per reference flow | `ghgp-product-standard` |
| `attribute_devices` | laptop_share | For each asset, assign production by engagement use divided by evidenced lifetime use or multiply a reconciled interval production share by the corresponding engagement share of interval use. Reconcile device shares over the matching life or period. | cp_device | attributable item fraction per reference flow | `ghgp-product-standard` |
| `attribute_hosting` | hosted_compute, hosted_storage | Sum metered attributable usage after removing overlaps. Where usage comes from a shared pool, multiply that pool's quantity by the matched attributable fraction for processor time or stored-volume time, respectively. Use the measured unit and matched supplier model, and keep each workload, data region and interval distinct where they change coverage. | cp_compute, cp_storage | attributable vCPU h and GB month per reference flow in separate records | `ghgp-product-standard` |
| `calculate_print_and_waste` | printing_paper, confidential_paper_waste | Sum actual paper mass by grade or multiply evidenced physical sheet count by sheet area in square metres and mass per area in grams per square metre, then divide by 1000 to obtain kg. Separately sum measured or attributed waste kg within the declared cutoff and reconcile the paper disposition. | cp_printing, cp_shredding | attributable input and waste kg per reference flow in separate records | `ghgp-product-standard` |
| `attribute_travel` | car_travel | Sum completed attributable passenger-distance legs once using the distance rule above. Assign a multipurpose leg only with a documented attributable share. | cp_travel | attributable pkm per reference flow | `ghgp-product-standard` |
| `normalize_compilation` | all inventory rows | Sum actual in-boundary quantities attributed to the one accepted compilation. For comparable cohorts divide the sums by the positive number of distinct accepted engagement, entity and period combinations. Keep later linked resource records distinct and prevent duplicate counts. | cp_engagement, attributed exchange quantities | exchange amount per reference flow | `apes315-2023` `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_eligibility` | completed_compilation | Verify actual authorization, the private entity covered by the statements and its applicable annual period, signed report and statement version, written client responsibility acknowledgement and dated acceptance evidence. Verify separately documented fee scope with actual engagement records. A public copy or invoice alone cannot substantiate all conditions. | cp_engagement, dated agreement and fee scope, matched working papers, signed report and acceptance record |
| `quality_resource_coverage` | all inventory rows | Document technology, region, actual work interval, scope, direct use and matched drivers for each material row. For remote work, shared hosting and ongoing archive coverage test overlap and omissions. Distinguish documented absence from a missing material quantity and disclose any dataset or evidence gap. | cp_electricity, cp_device, cp_compute, cp_storage, cp_printing, cp_travel, cp_shredding |
| `quality_confidentiality` | all inventory rows | Export pseudonymous engagement and source keys and aggregated physical quantities. Retain client ledgers, report contents, fee amounts, acknowledgements and access logs in a restricted evidence register controlled by the authorized custodian. | Source-to-row reconciliation and restricted register |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_compilation_route` | Require one external compiler, one Australian private entity eligible to prepare special-purpose statements, one historical annual period, a documented reporting basis and the applicable APES 315 edition. Verify that the output expresses no assurance. Reject out-of-scope reviews, financial audits, routine books or payroll, separate tax work and inseparable bundles. | `unsd-cpc3-accounting` `apes315-2023` |
| `validate_accepted_output` | Match the accepted package version and client acknowledgement to the reporting period, firm pre-issuance review and dated signed compilation report. Require dated delivery and acceptance and separately identifiable terms and fees. Reconcile inputs, corrections, workpapers, final release and closure under the same engagement key. Count exactly 1 Item(s) linked to completed_compilation once. | `apes315-2023` `nisus-compilation-2023` `holloway-compilation-2023` |
| `validate_resource_attribution` | Require enough measured or verified records to substantiate material quantities and causal drivers. Check positive matched denominators, mutually exclusive supplier coverage, material remote resource treatment, declared retention cutoff and non-overlapping separately commissioned work. Missing flow identity or amounts remain coverage gaps. Reject substitution of financial totals for physical quantities. | `apes315-2023` `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Purchased external annual special-purpose financial statement compilation with one accepted non-assurance package |
| downstream_use | Background service input for comparable externally commissioned annual compilations with documented workload and physical resource coverage |
| allowed_use | Same jurisdiction and applicable APES 315 compilation route, single entity and annual period, with comparable scope and resource coverage |
| excluded_use | Whole accounting-subclass averages, assurance, bookkeeping, payroll, acquisition, tax preparation and modelling directly from fees or financial statement amounts |
| required_metadata | Reference qualifiers, actual terms and completion evidence, scope split, selected statement basis and output, provider sites and supply regions, shared resource drivers and retention cutoff |
| required_quality_disclosure | Measured and allocated coverage, actual or modelled retention, exclusions, supplier duplication checks, limitations and unresolved material flow or quantity gaps |
| update_trigger | Change in compilation standard, reporting scope, entity complexity, provider, client interface, infrastructure, retention practice or delivery conditions |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-accounting | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, subclasses 82210 and 82221–82223 and group 823, PDF p. 412, printed pp. 411–413. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=412 | Basis for the narrower compilation scope and separation from audit, bookkeeping, payroll and distinct tax activities. |
| apes315-2023 | standard | APESB, APES 315 Compilation of Financial Information, March 2023, §§1.2, 2–12, and appendices 3–4. https://apesb.org.au/wp-content/uploads/2023/03/APES_315_March_2023.pdf | Effective for engagements commencing 1 April 2023 onward, with earlier adoption allowed. Sets the non-assurance role, terms, reporting basis, workpapers, review, client responsibility, signing and post-report action. |
| nisus-compilation-2023 | literature | Braiin Ltd SEC exhibit 2.10, Restated Share Sale Agreement, Schedule 3 Company Accounts, Nisus Payroll Pty Ltd 2023 Special Purpose Compilation Report dated 27 October 2023, Director's Declaration, Note 1, and Annexure A. https://www.sec.gov/Archives/edgar/data/2076975/000149315226001917/ex2-10.htm | Historical client, supplier, annual statement type, purpose and non-assurance disclaimer. Annexure A lists trial balance files in the data room, without establishing production-workspace use for the target year. No visible preparer signature, proof of fee or acceptance, or resource quantities. |
| holloway-compilation-2023 | literature | Holloway Aged Care Services Incorporated, financial statements for 30 June 2023, signed declaration on printed p. 22 and Hotchkin Hughes Pty Ltd compilation report dated 1 September 2023 on printed p. 23 (physical PDF p. 22). https://irp.cdn-website.com/77433653/files/uploaded/2023%20Financial%20Statements%20%28signed%29.pdf#page=22 | A signed historical annual non-assurance compilation for an Australian incorporated association. Establishes output and responsibility pattern. No engagement fee, separate acceptance or physical usage measurements. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/product-standard | Boundary, data collection, physical resource allocation and coverage reconciliation. No accounting-service coefficients. |
