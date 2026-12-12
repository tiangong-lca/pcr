---
pcr_id: pcr.business-and-production-services.legal-and-accounting-services.financial-auditing-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Statutory external audit of a UK private company's annual financial statements

## 1. Scope and Applicability

This PCR covers an independent statutory external audit under applicable UK law and ISAs (UK) of one UK-registered private limited company's own annual financial statements. The company's members are the report addressee. A subsidiary's separate statutory audit qualifies when it has its own identifiable engagement scope, signed report and resource inventory. An audit of consolidated statements or work solely for another auditor's group opinion is outside scope. The deliverable gives the opinion or applicable statutory reporting outcome for the specified statements, period and reporting framework. [Sources: `unsd-cpc3-audit`, `uk-act-audit-report`, `frc-isa700`, `frc-isa705`]

The filed FCC Environment Developments Limited accounts illustrate a statutory audit of the company's own statements for the year ended 31 December 2025. The report to the members identifies Ernst & Young LLP and the senior statutory auditor and is dated 28 August 2026. It describes inquiries, examination of supporting documents and board minutes, and risk-based selection and testing of manual journal entries. The filing separately identifies the directors' preparation responsibilities. The filed copy evidences the report and these procedures. Actual time, travel, remote work, system use and signature/issue and completion controls come from the engagement's own records. [Sources: `fcc-statutory-audit-2025`, `uk-act-audit-signature`, `uk-act-published-copy`]

Exclude ordinary client bookkeeping, drafting or preparing the accounts, standalone accounting review or agreed-upon procedures, internal or management audit, separate income tax preparation or filing, and other non-audit work. Testing a tax balance within the audited statements is part of this audit. Include only the incremental client-side work needed to support the audit. [Sources: `unsd-cpc3-audit`, `fcc-statutory-audit-2025`, `frc-isa700`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.legal-and-accounting-services.financial-auditing-services |
| classification_refs | CPC 3.0 82210, narrower |
| covered_products | Independent statutory external audit of one UK-registered private limited company's own annual financial statements, ending in an issued report to its members and controlled file assembly |
| excluded_products | Consolidated group audit, component work solely for a group audit, bookkeeping, preparing financial statements, standalone accounting review and agreed-upon procedures, internal or management audit, and separate income tax preparation or filing |
| representative_product | Completed entity-level annual statutory external audit with a dated and signed independent auditor's report issued to the members |
| production_route | Agree engagement and independence → plan and assess risk → obtain evidence and resolve review points → sign and issue report → assemble and close the audit file |
| market_state | Issued report for the agreed annual financial statement scope with documented initial administrative file closeout |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Produce one completed external statutory audit of the company's own annual financial statements and issue the independent auditor's report to the members |
| How much | One issued audit per legal entity, annual financial reporting period and declared statutory statement scope |
| How well | Audit procedures, reviews and conclusions are documented against the applicable standards. The dated and signed report identifies the audited statements and the actual reporting outcome. The issued version is traceable and the initial audit file assembly is closed. |
| How long or cycle | One declared annual financial reporting period. Include actual attributable engagement work from agreement and independence checks through signed report issue and documented initial file assembly, including work outside the financial year. |
| reference_flow_link | `issued_statutory_audit` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Issued single-entity statutory financial statement audit |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | pseudonymous entity identifier and private-company status; reporting period start and end; entity-only statutory statement scope; financial reporting framework; applicable audit standards; engagement and report version identifiers; actual audit outcome; report addressee; report signature date; report issue date; initial file assembly date; workload by engagement stage; division of client and provider responsibilities; work mode and sites; coverage of shared work and travel and digital services |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `audit_count` | issued_statutory_audit | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count each legal entity, annual period and statutory statement scope key once using cp_completion. Multiple copies, draft or superseded versions, amendments for the same key, sampled items and hours are not extra output. Track any attributable replacement effort once under the same key and disclose the dataset cutoff. |
| `trip_basis` | rail_field_trip, petrol_car_field_trip | Transport performance | passenger-km or vehicle-km by exchange | Count actual legs once. Use traveller count with leg distance for rail. Count vehicle distance once for a shared car and allocate the vehicle trip across the served engagements. Match each amount to an upstream dataset with the same mode and transport basis. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Agreed reporting period and entity-level scope, recorded engagement acceptance and independence checks, and access to the client's existing statements and accounting records as they become available |
| starting_condition_role | foreground_start |
| product_classification_scope | One company's own annual statutory external financial statement audit through report issue and initial administrative audit file assembly |
| recursive_input_rule | Treat a prior-year audit report as evidence, not an additional current output or a default current input inventory. Where documented prior or shared audit work is used, include only the separable work or share attributable to this engagement under the allocation rules. Reject inseparable group or component work as a standalone dataset. |
| upstream_dataset_requirement | Match actual energy supply, device production, external hosted services, travel and other material flows to the relevant technology, geography, unit, interval and upstream coverage. Include no inventory already present in another supply or transport dataset. |
| disclosure | State the reporting year and actual activity dates, issue and file assembly evidence, version and opinion category, separation from group and other services, provider and client contributions, work locations and travel, digital supplier coverage, omissions and uncertainty. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_planning` | statutory_audit | Include engagement acceptance, independence and terms, risk and materiality planning, and setup of the evidence request and workpaper environment for this audit. Treat client source records and financial statements as evidence. Include the incremental effort to retrieve, clarify and transmit them for this audit. | `frc-isa300` `fcc-statutory-audit-2025` |
| `boundary_evidence` | statutory_audit | Include examination and corroboration, applicable sampling or other selection, workpapers, client inquiries, audit specialists, review, follow-up, attributable rework and the auditor's assessment of the final statements and disclosures. Include work performed at the client site or remotely if attributable. Exclude the client's underlying bookkeeping, preparation and amendment of accounts, ordinary IT operations and later use of statements. | `fcc-statutory-audit-2025` `frc-isa530` `frc-isa230` `ghgp-product-standard` |
| `boundary_closeout` | statutory_audit | Include opinion formation, final review and communication, report signing and documented issue, and initial administrative file assembly and lock. Record issue and closeout as separate dates. Exclude routine long-term statutory retention after initial assembly and separately commissioned later work. Disclose any post-issue event affecting the output or inventory and trace applicable amendments to the original key. | `frc-isa230` `frc-isa700` `frc-isa705` |
| `boundary_resources` | statutory_audit | Screen attributable provider and client office, home, field and hosted activity. Include actual electricity, device manufacture share, hosted audit workpaper resources and attributable field travel when present. Add separately identified atomic exchanges for further relevant resources or wastes, including other travel modes, networks, consumables and relevant direct releases with a supported substance and compartment. Reconcile supplier coverage and distinguish evidenced absence, justified omission and unknown activity. | `itu-ict-lca-2024` `ghgp-product-standard` |

## 6. Process Inventory Structure

Track acceptance and planning, evidence work and follow-up, and report and closeout as stages of one engagement. The stage tags let the producer distinguish directly attributable and shared work. Transfers, workpapers, draft opinions, board minutes and journal values are audit evidence or internal artifacts. Screen waste and elementary flow headings against the observed inventory and linked supplier coverage before deciding if any flows apply.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| statutory_audit | Conduct and report on the entity's annual statutory audit | required | Record actual engagement acceptance, planning, evidence work, review, report issue and initial file assembly by stage | foreground_production | per declared reference flow |

### Process: Conduct and report on the entity's annual statutory audit (`statutory_audit`)

#### Inputs

##### Product flows

###### Worksite electricity (`work_electricity`)

Include attributable electricity at provider and client sites and home workstations. Reconcile endpoint meters, office meters and supplier inventories. Use a separate exchange for each distinct supply technology or geography.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered or calculated electricity from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Laptop manufacture share (`laptop_share`)

Include when a laptop is used and its manufacture is outside supplied inventories. Select the manufacturing inventory for the device and split other device types into distinct exchanges. Count operating electricity through its actual supply once.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable manufacturing inventory share from cp_device.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_device`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Hosted audit workpaper application (`hosted_workpapers`)

Include when an external supplier hosts the secure audit workpaper application. This row uses a supplier inventory for one tenant-month with documented coverage. If the supplier inventory has a different unit or separate measured components, model those actual units and components as distinct exchanges. For on-premises use, screen its electricity and equipment as separate exchanges. Sufficient activity and coverage evidence is required to quantify a share.

- Selected flow: Hosted audit workpaper application service
- Flow property / unit: Tenant service time / tenant-month
- Amount rule: Attributable tenant service share from cp_host for the covered supplier interval.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_host`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Passenger rail field visit (`rail_field_trip`)

Use for an actual rail leg to carry out included audit duties. Split rail supplies when the verified dataset requires different technology or regional coverage.

- Selected flow: Passenger rail transport service
- Flow property / unit: Passenger transport performance / passenger-km
- Amount rule: Attributable rail passenger-distance from cp_rail.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_rail`
- Sources: `ghgp-product-standard` `ghgp-business-travel`

###### Petrol passenger-car field visit (`petrol_car_field_trip`)

Use for an actual petrol car leg with a verified vehicle-distance inventory covering operations and its declared upstream scope. Record other powertrains separately. Where actual fuel or electricity is modelled directly, use its specific exchanges and reconcile or replace overlapping parts of the vehicle-distance inventory.

- Selected flow: Petrol passenger-car transport service
- Flow property / unit: Vehicle transport performance / vehicle-km
- Amount rule: Attributable petrol passenger-car vehicle distance from cp_car.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_car`
- Sources: `ghgp-product-standard` `ghgp-business-travel`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Issued entity-level statutory audit (`issued_statutory_audit`)

Require the report issued to the company's members and an engagement record identifying the same signed version and the closeout. Record the report outcome and retain separate comparison groups where the audit scope, qualifications or disclaimer are materially different.

- Selected flow: Issued single-entity statutory financial statement audit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_completion`
- Sources: `fcc-statutory-audit-2025` `frc-isa700` `frc-isa705` `frc-isa230` `uk-act-audit-signature`

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `separate_engagements` | statutory_audit | Subdivide actual activities by audit key and stage before allocating. Assign attributable third-party specialist and client response work once. Allocate shared procedures reused for other audits or non-audit services only from contemporaneous records that show what work each service uses. Identify and reconcile shared group-level work across engagement records. Exclude group-only work and place unresolved material shared work under review. | `ghgp-product-standard` `frc-isa230` |
| `resource_allocation` | work_electricity, laptop_share, hosted_workpapers, rail_field_trip, petrol_car_field_trip | Directly attribute measured activity where possible. For each shared site, device, supplier component or trip, use a documented physical driver for the same resource and interval. Use recorded time only where it represents the resource driver or measured equipment operating state. For shared travel, allocate one trip across its documented audit purposes. Record the covered total, all recipient shares and the excluded share. Reject fee, wage, billed seats and financial balance as physical drivers. | `ghgp-product-standard` `itu-ict-lca-2024` |
| `single_output` | issued_statutory_audit | Treat workpapers, required communications, samples, report copies and reissued versions for the same key as part of one service. Recognise no co-product for management letters or group support created by required steps of the audit. Separately commissioned outputs require separate records and inventories. | `fcc-statutory-audit-2025` `frc-isa700` `frc-isa230` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_completion | statutory_audit | issued_statutory_audit | Terms and engagement register, restricted workpaper metadata and issue and closeout log | pseudonymous key, period, framework and standards, stage dates, planned and actual procedure types, selection records where used, review or rework status, approved report version and outcome, signatory role, member addressee, signature, issue and assembly dates, amendment status | Cross-check the agreed scope against the report, signature and issue evidence and versioned file assembly record. Record control metadata only. Keep the audit evidence under restricted access. | Item(s) | each engagement and report version | acceptance to verified initial file assembly; track amendments by cutoff | auditor and directly supporting client work | per declared reference flow | reconciled engagement key, sign-off, issue and file lock metadata with a protected version locator |
| cp_electricity | statutory_audit | work_electricity | Meter, supplier and activity records | site, supply, metering period, measured electricity or measured device power and time by state, audited engagement and stage, shared-driver totals and supplier overlap | Match measured increments or time in measured operating states. Separate submeter and premises values, then attribute documented shared electricity with the applicable physical driver. | kWh | daily activity and each metering interval | actual activities through initial file assembly | provider sites, client support and home work where applicable | per declared reference flow | meter and time reconciliation, supply geography and boundary |
| cp_device | statutory_audit | laptop_share | Asset register, use records and manufacturing inventory | asset model, usage by engagement and total, actual or substantiated expected lifetime use, manufacturing inventory boundary and uncertainty | Tie device activity to the asset register and calculate the manufacturing share from cumulative use with a documented lifetime basis. | Item(s) | per asset and work interval | actual device use through initial file assembly | sites where the device is used | per declared reference flow | manufacture-only upstream inventory and traceable lifetime and use basis |
| cp_host | statutory_audit | hosted_workpapers | Supplier inventory and secure workspace activity metadata | supplier and tenant identifier, hosting region, interval, applicable components and units, engagement and total compute or storage activity, infrastructure and backup coverage | Link the actual component activity to the supplier's declared tenant-period inventory. Verify location and coverage for operating electricity, equipment, processing, storage and backup and keep different component shares separate. | tenant-month | each provider interval | actual covered workspace use through initial file assembly | supplier region and included workspace | per declared reference flow | scope statement and attributable-to-total activity reconciliation |
| cp_rail | statutory_audit | rail_field_trip | Ticket, itinerary and work log | unique leg, date, rail mode and route, actual leg distance, number of travellers, engagement purpose and shared allocation evidence | Reconcile ticketed and actually travelled legs to the recorded visit and count each travelled passenger leg once. | passenger-km | each leg | actual engagement fieldwork | actual itinerary | per declared reference flow | trip ledger, ticket or route evidence and work log |
| cp_car | statutory_audit | petrol_car_field_trip | Vehicle and mileage log plus work log | unique leg, date, car powertrain, travelled distance, passengers, engagement purpose and shared allocation evidence | Trace actual vehicle mileage per leg to the audit visit. Record car sharing and remove duplicate mileage claims before attributing the trip. | vehicle-km | each leg | actual engagement fieldwork | actual itinerary | per declared reference flow | mileage evidence, vehicle type and allocation record |

### Calculation Rules

| rule_id | applies_to | formula_or_rule | inputs | output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_outputs` | issued_statutory_audit | Count one unique key when an eligible signed report is issued and initial file assembly is evidenced. Reconcile any amended report with the original key and preserve one counted output. | cp_completion | positive count of completed, issued audits | `frc-isa700` `uk-act-audit-signature` `frc-isa230` |
| `attribute_resources` | work_electricity, laptop_share, hosted_workpapers | Add directly attributable quantities to the nonoverlapping shared resource totals multiplied by the engagement's covered driver share for the same component and interval. For laptops, use attributable lifetime workload fraction on the manufacturing inventory. Require a positive and reconciled total and disclose any extrapolated lifetime use. | cp_electricity, cp_device, cp_host, measured resource and driver totals | resource amount attributed to the audit key | `itu-ict-lca-2024` `ghgp-product-standard` |
| `attribute_trips` | rail_field_trip, petrol_car_field_trip | For actual rail legs, multiply travelled leg distance by included traveller count and apply the attributable share. For each car leg, multiply travelled vehicle distance by the engagement share once. Sum in the matched mode and unit separately. | cp_rail, cp_car, leg distances and recorded shares | travel quantities attributed to the audit key | `ghgp-product-standard` `ghgp-business-travel` |
| `normalize_engagements` | all inventory rows | For one audit use its attributed total by exchange. For an intentionally grouped dataset, first demonstrate comparable service scope and resource coverage, then divide each matching exchange total by the positive count of unique eligible audits. Declare the scope, workload and outcome mix and never normalize using fees, counts of sampled items or audit hours. | cp_completion, attributed quantities, scope and outcome records | quantities per declared reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | applies_to | requirement | evidence |
| --- | --- | --- | --- |
| `quality_engagement` | issued_statutory_audit | Check traceability from agreed scope and audit stages through issue, report version and initial closeout. Record documented selection approach and actual testing workload when available, including other risk-based selection where sampling is not used. Include actual rework and identify evidence gaps. Publish no client workpapers or identifiable account records. | cp_completion, access-controlled workpaper index, review logs and release metadata |
| `quality_resources` | all inventory rows | Match supplier boundary, timing, technology, geography and units. Reconcile site, system and trip records to the engagement activity window. Keep evidenced zero use distinct from unknown quantities and disclose material gaps and effects on results. | cp_electricity, cp_device, cp_host, cp_rail, cp_car and completeness screen |
| `quality_comparability` | issued_statutory_audit | Compare only audits with comparable statement scope, size and risk-related workload, reporting outcome, scope changes, work mode and site, and included physical systems. Report start and end dates and account for setup, interim work, follow-up and rework. | agreed scope, metadata, stage records and disclosed comparison groups |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | statutory_audit | Require one UK-registered private limited company, its own annual financial statements, the applicable statutory and standards basis, and an independent report to its members. Reject consolidated or component-only products and indistinguishable accounting, internal audit, non-audit review or tax bundles. | `unsd-cpc3-audit` `uk-act-audit-report` `frc-isa700` `fcc-statutory-audit-2025` |
| `validate_count` | issued_statutory_audit | Require 1 Item(s) at issued_statutory_audit, matching the entity, period and statutory statement scope in the signed report, documented issue and initial administrative file closeout. Require version, actual opinion category or disclaimer and evidence of applicable review. Do not count drafts, unsigned or unissued work, duplicate keys, copies or replacements. | `uk-act-audit-signature` `frc-isa700` `frc-isa705` `frc-isa230` |
| `validate_inventory` | all inventory rows | Require traceable activity and matching upstream units, reconcile allocated resource shares, check repeat trips, nested meters, duplicate supplier coverage and shared audit work, and distinguish unknown or omitted inputs from verified absence. Unresolved material quantities or allocations prevent a complete inventory claim. | `ghgp-product-standard` `itu-ict-lca-2024` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Statutory external financial statement audit service inventory |
| downstream_use | background_dataset |
| allowed_use | Model a purchased standalone UK private-company statutory audit with comparable scope, workload, work mode, reporting outcome and upstream coverage |
| excluded_use | Group audit, internal audit, other assurances, non-audit services, fee-based footprinting, audit-quality or legal-compliance conclusions and the audited company's own production footprint |
| required_metadata | Reference qualifiers, pseudonymous audit key, applicable standards, versioned issue and completion evidence, workload and stage scope, supplier and physical inventory boundaries |
| required_quality_disclosure | Relevant omissions, unsupported or unavailable measures, proportions and allocation driver limitations, report changes, timing, uncertainty and limits of comparison |
| update_trigger | Change to audit requirements, statement scope or engagement strategy, fieldwork and staffing model, digital system or supplier coverage, or attributed physical resource use |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-audit | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, p. 411, subclass 82210. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=411 | Classification, examination of accounting records and evidence for an opinion, and exclusions for accounting review and management audits. |
| fcc-statutory-audit-2025 | literature | FCC Environment Developments Limited, Annual report and financial statements for the year ended 31 December 2025, directors' responsibilities p. 6, independent auditor's report pp. 7–9 and notes 4–6 on p. 17, Companies House filing. https://find-and-update.company-information.service.gov.uk/company/10325758/filing-history/MzU0NTcwMzkzMWFkaXF6a2N4/document | Actual entity-level report, addressee, dated signatory attribution and reported procedures. The notes distinguish the separate company audit and indicate that a fellow group company met the fee. No environmental quantities or travel records. |
| uk-act-audit-report | standard | Companies Act 2006, s. 495. https://www.legislation.gov.uk/ukpga/2006/46/section/495 | Statutory report to company members and its underlying annual accounts. |
| uk-act-audit-signature | standard | Companies Act 2006, s. 503. https://www.legislation.gov.uk/ukpga/2006/46/section/503 | Name, signature and report date requirements. |
| uk-act-published-copy | standard | Companies Act 2006, s. 505. https://www.legislation.gov.uk/ukpga/2006/46/section/505 | Distinction between signatory attribution in published copies and the required signed report. |
| frc-isa300 | standard | FRC, ISA (UK) 300, Planning an Audit of Financial Statements, paras. 5–12. https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-300/ | Preliminary engagement activities, strategy, plan and documentation. |
| frc-isa530 | standard | FRC, ISA (UK) 530, Audit Sampling, paras. 6–15. https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-530/ | Workload and documentation when sampling is actually used. No universal sample size or evidence of statistical sampling in the FCC example. |
| frc-isa230 | standard | FRC, ISA (UK) 230, Audit Documentation, paras. 7–16 and related application material. https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-230/ | Reviewable workpapers, significant matters and final audit file assembly after the report date. |
| frc-isa700 | standard | FRC, ISA (UK) 700, Forming an Opinion and Reporting on Financial Statements. Apply the edition effective for the reporting period or document permissible early adoption. https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-700/ | Opinion formation, report contents, addressee and issue controls. |
| frc-isa705 | standard | FRC, ISA (UK) 705, Modifications to the Opinion in the Independent Auditor's Report. https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-705/ | Scope of qualified or adverse opinions and disclaimers as different report outcomes. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional unit, boundary, activity collection and allocation by subdivision and documented physical relationships. Greenhouse gas method with no audit-specific quantities. |
| itu-ict-lca-2024 | standard | ITU-T L.1410 (11/2024), clauses 7.2.3.5 and 7.3.3.9 and Annex E. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT device and service boundaries, shared infrastructure and supplier inventories. No audit-specific device, platform or workload factors. |
| ghgp-business-travel | method_factor | WRI/WBCSD, Technical Guidance for Calculating Scope 3 Emissions, Category 6, pp. 81–84. https://ghgprotocol.org/sites/default/files/2022-12/Chapter6.pdf | Trip distance, mode, vehicle type and vehicle- versus passenger-distance activity collection. No default travel or environmental factors are adopted here. |
