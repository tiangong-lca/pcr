---
pcr_id: pcr.business-and-production-services.support-services.long-term-staffing-payrolling-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Accepted reporting interval for long-term clerical staffing

## 1. Scope and Applicability

This PCR covers one elapsed and jointly reconciled reporting interval of a sustained clerical assignment made through an external staffing firm. The staffing firm employs and pays the assigned worker and is responsible for the staffing employer role specified for that assignment. The client supervises the operational work. The interval must belong to one authorised, actually sustained assignment for the same client and staffing firm. This is a narrower part of CPC 3.0 subclass 85123, which includes supplying personnel for extended assignments. [Sources `unsd-cpc3-long-term-staffing` `burrey-staffing-facts-1998` `atlantic-payrolling-2026q1`]

The Ninth Circuit opinion in Burrey, 159 F.3d 388, records actual clerical work for Pacific Gas and Electric Company that continued when external staffing firms took over employment and payroll roles. It identifies separate arrangements with Volt Energy Services, Inc. and Pacific Coast Clericals, the latter's renaming to Stafco Personnel Management, Inc., and a later contract transfer to Stafco, Inc. The client remained involved in daily supervision before a later contract gave primary daily authority to the external operator. The factual account records both client and provider supervisors. The appeal affirmed in part and reversed in part. Its factual background provides historical evidence of the work and payroll roles, with trial disputes reserved, and supplies no final determination of an exclusive legal employer. [Source `burrey-staffing-facts-1998`]

Atlantic International's March 2026 quarterly filing separately reports actual payrolling services performed and describes employment and employer obligations at the provider with operational supervision at the client. The provider aggregate supplies no particular clerical assignment or sustained term. A study must verify the actual employer, direct payroll role, client supervision, contract type, sustained mandate and completed interval on matched records. Assess each provider and period on its own evidence. [Sources `unsd-cpc3-long-term-staffing` `burrey-staffing-facts-1998` `atlantic-payrolling-2026q1`]

Exclude separately supplied payroll processing (82223), short-term staffing to cover transitory needs (85122), staffing of individual contractors (85121), temporary-to-permanent trials or placement (85124), contractual co-employment or professional employer organisation services (85125) and provider-managed function outsourcing. Include only attributable staffing arrangement, in-period support and reconciliation. Clinical or industrial staffing, execution of the client's work, personal employment records and employment or benefits advice are outside this methodology. [Sources `unsd-cpc3-long-term-staffing` `burrey-staffing-facts-1998` `atlantic-payrolling-2026q1` `ghgp-product-standard`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.long-term-staffing-payrolling-services |
| classification_refs | CPC 3.0 85123, narrower |
| covered_products | One actually delivered long-term clerical staffing interval under a sustained mandate with provider employment and payroll and client operational supervision |
| excluded_products | Payroll-only processing, transient cover, contract staffing of individuals, co-employment contracts, trial placement for permanent hiring, outsourced client operations and client work products |
| representative_product | One verified and accepted reporting interval of an actually sustained external clerical staffing assignment |
| production_route | Match one sustained staffing mandate and assignment → verify actual deployment and employer payroll responsibility → maintain staffing arrangements through the reporting interval → reconcile provider records and client acceptance |
| market_state | Elapsed, evidenced continuous assignment under one stable staffing relationship, with accepted and reconciled reporting boundaries |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide one reconciled reporting interval of sustained client-supervised clerical staffing through the external employer |
| How much | One accepted interval per unique assignment, provider, client and jointly recorded reporting period |
| How well | Match agreed long-term scope and observed continuity, provider employment and actual payroll, continuing client supervision and joint reporting acceptance under the same protected linkage |
| How long or cycle | Cover the observed service interval plus its attributable setup and reconciliation shares. Declare actual reporting duration, assignment scope and changes without extrapolating. Distinguish the full assignment span from the elapsed reporting interval. |
| reference_flow_link | `accepted_long_term_clerical_interval` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted long-term clerical staffing reporting interval |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | pseudonymous assignment and reporting linkage; authorised sustained assignment scope; staffing employer and client roles; reporting duration and continuity evidence; actual payroll and accepted service status; changes and reconciliation cutoff; actual operating regions and resource scope; shared resource and supplier boundaries |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_reconciled_staffing_interval` | accepted_long_term_clerical_interval | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use cp_interval to count one elapsed and reconciled nonoverlapping interval for a single, actually sustained assignment. A second reporting record, payroll run or correction creates no additional output. Split at an actual provider, mandate or supervision change before accepting any eligible segment. Verify extended scope and actual continuity together. An accumulation of separate short-term placements does not qualify. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A particular clerical assignment has been commissioned under a documented long-term staffing mandate with identified staffing employer and client |
| starting_condition_role | foreground_start |
| product_classification_scope | Setup, ongoing staffing availability and payroll administration for one sustained clerical assignment, through the selected programme period and its client acceptance |
| recursive_input_rule | Consolidate only attributable staffing work of the provider, its delegates and the client staffing liaison. Preserve distinct operating roles. Keep the client's own clerical outputs and their production outside. |
| upstream_dataset_requirement | Match resources and purchased staffing support to actual activity, numerator unit, facility scope, technology, geography and duration. Identify supplied equipment, electricity, hosting, paper and other material upstream coverage. |
| disclosure | Report assignment continuity and period scope, the provider and client roles and relevant changes, staffing resource scope, shared allocations, omissions and evidence limits. Publish only de-identified or aggregate information. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_accept_mandate` | provide_long_term_clerical_staffing | Include only directly attributable administrative work to confirm and maintain an authorised extended clerical assignment. Verify actual extended service and continuing staffing employer and client roles. Include a documented share of any common setup and avoid charging it in full to each period. Exclude recruiting campaigns, advertising and client's end-work instruction. | `unsd-cpc3-long-term-staffing` `burrey-staffing-facts-1998` `ghgp-product-standard` |
| `boundary_maintain_interval` | provide_long_term_clerical_staffing | Include continuing assignment administration, staffing-specific liaison and scheduling, employer payroll administration required for that assignment, and reconciliation with the client. Qualifying provider supervisory activity concerns staffing delivery. Exclude performing or managing the client's clerical work as an outsourced output, general workforce management, and PEO arrangements. Treat separate payroll-only processing as a different service. | `unsd-cpc3-long-term-staffing` `burrey-staffing-facts-1998` `atlantic-payrolling-2026q1` |
| `boundary_close_interval` | provide_long_term_clerical_staffing | Reconcile each observed duration, agreement, employer payroll occurrence and client acceptance together. Split changed providers or modes. Separately disclose unresolved, overlapping or unperformed time. Pauses and corrections require status evidence. Exclude future capacity and extrapolated renewals. | `unsd-cpc3-long-term-staffing` `burrey-staffing-facts-1998` `atlantic-payrolling-2026q1` `ghgp-product-standard` |
| `boundary_staffing_resources` | provide_long_term_clerical_staffing | Include attributable worksites and equipment used for staffing delivery, purchased system activity and office materials. Screen transport, communications, waste and direct releases. Keep labour and payroll records as role or workload evidence and compensation, employment charges and fees out of physical exchange quantities. | `ghgp-product-standard` `itu-ict-lca-2024` |

## 6. Process Inventory Structure

Separate attributable arrangement, in-period staffing administration and reconciliation. Attribute each performing office and supplier once. Screen material device operation, records handling, data transfer, other consumables, staffing-specific travel, waste and direct releases. Retain only aggregate amounts and protected record linkage. Keep client clerical work activity and products outside the inventory.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| provide_long_term_clerical_staffing | Provide and reconcile the long-term clerical staffing interval | required | One actual sustained assignment with provider employment and payroll, client operational supervision and jointly reconciled accepted reporting scope | foreground_production | per declared reference flow |

### Process: Provide and reconcile the long-term clerical staffing interval (`provide_long_term_clerical_staffing`)

#### Inputs

##### Product flows

###### Electricity for staffing administration (`staffing_office_electricity`)

Use measured electricity attributable to arranging, maintaining and reconciling staffing at the actual offices or self-operated systems. Exclude electricity for performing client clerical tasks and supply already represented upstream.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable electricity from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Sources: `ghgp-product-standard` `itu-ict-lca-2024`

###### Laptop manufacturing share (`staffing_laptop_manufacture`)

Use for actual device use in the included staffing work, when the device's manufacture is outside other supplier inventories. Separate operation from manufacture and model other material device types separately.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable laptop manufacturing share from cp_device.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_device`
- Sources: `ghgp-product-standard` `itu-ict-lca-2024`

###### Hosted staffing administration processing (`staffing_hosted_administration`)

Use external compute processing only for measured in-scope administration with matched provider inventory per instance-hour and compatible configuration. Verify electricity, hardware, storage and network boundaries before adding independently supplied resources.

- Selected flow: Hosted staffing administration compute service
- Flow property / unit: Configured computing instance time / instance-hour
- Amount rule: Attributable configured instance-hours from cp_hosting.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hosting`
- Sources: `ghgp-product-standard` `itu-ict-lca-2024`

###### Office paper for staffing documentation (`staffing_office_paper`)

Use actual stock only where separately purchased and consumed for staffing records. Verify paper specification and keep printing, mailing and waste separately where material and outside the supplied inventory.

- Selected flow: Uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable office paper mass from cp_paper.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper`
- Sources: `ghgp-product-standard`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted reporting interval delivered (`accepted_long_term_clerical_interval`)

Match evidenced sustained scope, actual service, payroll occurrence and accepted reporting dates to one provider assignment key. A payroll batch, shift or repeated statement never creates another reporting interval.

- Selected flow: Accepted long-term clerical staffing reporting interval
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_interval`
- Sources: `unsd-cpc3-long-term-staffing` `burrey-staffing-facts-1998` `atlantic-payrolling-2026q1`

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `separate_staffing_work` | provide_long_term_clerical_staffing | Subdivide work by performing party, stable assignment and period, distinguishing staffing setup, support and reconciliation from client operations. Attribute directly measured quantities first. Work covering more than one period must not be fully charged to each one. Retain unallocated shares and explain incomplete scope. | `burrey-staffing-facts-1998` `atlantic-payrolling-2026q1` `ghgp-product-standard` |
| `allocate_staffing_resources` | provide_long_term_clerical_staffing | Use a documented physical driver for the same pool and interval, such as staffing administration occupied time for office load or measured processing for shared ICT. Reconcile each positive total with all activity using that resource. Keep actual accepted elapsed duration or work logs as scope and measured activity evidence only. Never allocate from payroll, benefits, invoices or service fees. | `ghgp-product-standard` `itu-ict-lca-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_interval | provide_long_term_clerical_staffing | accepted_long_term_clerical_interval | Restricted matching assignment, payroll occurrence and acceptance attestations | pseudonymous assignment and interval linkage, stable client and staffing firm roles, approved sustained clerical scope, observed continuity and duration, payroll occurrence and reporting period, client oversight and acceptance, pause and role changes, cutoff | Match the mandate, observed assignment continuity, actual staffing employer and payroll status, and client acceptance to one nonoverlapping closed period. Record any material changes and confirm the supported mode for each segment. Publish only de-identified or aggregate evidence and retain restricted records with the custodians. | Item(s) | per actual reporting interval and material role or status change | authorised assignment work through the matched reconciliation cutoff | actual staffing employer, client and scoped support providers | per declared reference flow | matching effective mandate and continued assignment, employer payroll occurrence and client-supervised provision and acceptance |
| cp_electricity | provide_long_term_clerical_staffing | staffing_office_electricity | Meter and measured workload records | site and electricity supply, meter period and measured kWh or measured power and runtime, eligible staffing work and total covered activity, supplier overlap | Match energy and actual staffing work by premises or self-operated system and period. Reconcile nested meters and supplier operations and remove quantities for client work. | kWh | per site and meter interval | covered staffing work through reconciliation | staffing-related offices and self-operated systems | per declared reference flow | meter or measured power-time records and matched activity boundary |
| cp_device | provide_long_term_clerical_staffing | staffing_laptop_manufacture | Asset and operating use records and manufacturing inventory | actual device type and region, attributable staffing use, supported lifetime-use basis, manufacturing scope | Link measured or substantiated device use to included stages. Assign the matching manufacturing inventory by the documented share of lifetime use. Keep electricity and other equipment separate. | Item(s) | per actual device and reporting interval | covered activity through reconciliation | actual device use locations | per declared reference flow | documented asset, covered and lifetime activity, matching manufacture inventory |
| cp_hosting | provide_long_term_clerical_staffing | staffing_hosted_administration | Provider usage records and compatible processing inventory | actual configuration and region, used instance-hours, covered and total measured workload, time period, included computing hardware, energy, storage and transfer | Match observed staffing work to measured service use and to the provider's compatible inventory unit and component coverage. Account for separate material resources once. | instance-hour | each matched use period | in-scope staffing setup and administration to close | actual hosted service and region | per declared reference flow | measured service use, provider configuration and component scope |
| cp_paper | provide_long_term_clerical_staffing | staffing_office_paper | Site material use and stock records | actual stock type, used sheets or mass, stock mass per sheet if converted, location, scope, shared use and supplier coverage | Measure mass directly or convert actual consumed sheets using the type-specific measured or documented mass. Include separately supplied material used during the scoped activities and reconcile any supplied printing inventory. | kg | per stock and measured activity window | actual staffing documentation work through close | included offices and paper production dataset geography | per declared reference flow | matched use and type-specific conversion and inventory scope |

### Calculation Rules

| rule_id | applies_to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `reconcile_accepted_staffing_interval` | accepted_long_term_clerical_interval | Count one after actual long-term scope and continuity, employer payroll, client supervision and acceptance all match a unique and elapsed reporting interval. Partition actual changes and reject incomplete, forecast and duplicated periods. Separate unperformed or disputed work. | cp_interval | verified unique accepted interval count in Item(s) | `unsd-cpc3-long-term-staffing` `burrey-staffing-facts-1998` `atlantic-payrolling-2026q1` |
| `attribute_staffing_resources` | all input rows | For each exchange add measured direct amounts to nonoverlapping shared amounts. Multiply each measured shared pool quantity by the covered driver divided by the positive total driver for that same scope and period. Allocate manufacturing by the supported lifetime-use share. Resolve material shared scope gaps before declaring completeness. | cp_electricity, cp_device, cp_hosting, cp_paper and documented covered and total measures | attributable amount for each physical or purchased exchange | `ghgp-product-standard` `itu-ict-lca-2024` |
| `normalize_staffing_period` | all inventory rows | For one accepted interval use the attributable amounts for each exchange. For comparable distinct intervals, sum compatible attributed quantities and divide by the positive count of accepted intervals of equivalent duration and scope. Report material differences and do not extrapolate to a standard or assumed duration. | cp_interval and attributable quantities by recorded duration and activity scope | amount per declared reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_verified_roles` | accepted_long_term_clerical_interval | Require matching documentary roles, continued actual clerical assignment and reconciled accepted period. Verify staffing payroll occurred and client supervision continued without using personal records in the model. Disclose absent evidence and material changes. | cp_interval protected attestation and accepted reconciliation trace |
| `quality_measured_resources` | all inventory rows | Match actual place and coverage period, unit and included activity, method and upstream boundary. Distinguish demonstrated absence, justified exclusion and missing evidence. Resolve material quantities and supplier overlap before claiming completeness. | primary activity data, scope checks and matched upstream and allocation evidence |
| `quality_interval_comparability` | provide_long_term_clerical_staffing | Compare compatible durations, working arrangement, performing parties, administrative support and site or supplier roles. State observed changes, varying coverage and comparison limits. | study-period scope, aggregate work metadata and supplier boundaries |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_staffing_boundary` | provide_long_term_clerical_staffing | Require evidence of an independently supplied sustained clerical assignment with provider employment and payroll and client operational supervision. Reject temporary cover, individual contracting, temporary-to-permanent placement, contractual co-employment or PEO, standalone payroll processing, and provider-operated client functions in the output. | `unsd-cpc3-long-term-staffing` `burrey-staffing-facts-1998` `atlantic-payrolling-2026q1` |
| `validate_accepted_interval` | accepted_long_term_clerical_interval | Require exactly one Item(s) with a unique provider assignment and elapsed accepted reporting period supported by continued staffing and actual payroll records. Reject overlapping, pending, duplicated or hypothetical intervals and re-check scope following any role transfer. | `unsd-cpc3-long-term-staffing` `burrey-staffing-facts-1998` `atlantic-payrolling-2026q1` |
| `validate_attributable_exchange` | all inventory rows | Verify measured physical and purchased-service numerator units, a positive unique accepted interval denominator, and compatible time, geography and provider boundaries. Exclude the client's actual clerical production and avoid duplicate physical resources and monetary proxies. | `ghgp-product-standard` `itu-ict-lca-2024` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | One accepted reporting interval of provider-employed long-term clerical staffing |
| downstream_use | background_dataset |
| allowed_use | Environmental inventory of comparable sustained client-supervised clerical staffing with matched duration, acceptance and operating scope |
| excluded_use | Employment classification, pay or benefit advice, personal records, general payroll processing, outsourced customer operations or temporary and co-employment staffing |
| required_metadata | Reference qualifiers, observed duration and roles, contractual type, acceptance and coverage, geographic and supplier boundaries, allocation evidence |
| required_quality_disclosure | Material resource gaps, limits of period evidence and activity coverage, allocation and comparability limits |
| update_trigger | Change in assignment continuity, role allocation, duration or site and supporting resource boundary |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-long-term-staffing | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 446–447, subclass 85123 and adjacent subclasses. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=446 | Extended staffing, provider payroll and client supervision and adjacent service boundaries. |
| burrey-staffing-facts-1998 | literature | U.S. Court of Appeals for the Ninth Circuit, Burrey v. Pacific Gas and Electric Co., 159 F.3d 388 (1998), factual background pp. 390–391 and note 1, role analysis pp. 391–392. https://law.justia.com/cases/federal/appellate-courts/F3/159/388/616423/ | Actually continued clerical assignments, distinct external payroll and shared supervisory activity before the separate provider-operated arrangement. Factual background subject to trial disputes. It does not establish exclusive legal employer status or identify a matched reporting-period acceptance record. |
| atlantic-payrolling-2026q1 | literature | Atlantic International Corp., Form 10-Q for the quarter ended March 31, 2026, Note 3, Payrolling Revenue, and Note 4, Revenue Recognition and Accounts Receivable, printed pp. 20–21. https://www.sec.gov/Archives/edgar/data/1605888/000160588826000025/altn-20260331.htm | Actual reported payrolling service, provider employment and client supervision. No role or duration proof for a selected clerical assignment. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional unit, delineated activity boundary, measured activity, subdivision and physical allocation. No case-specific parameters. |
| itu-ict-lca-2024 | standard | ITU-T L.1410, November 2024, Part I, section 7 and Annex E. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Device, operational electricity and shared ICT boundaries. No measured amounts for this case. |
