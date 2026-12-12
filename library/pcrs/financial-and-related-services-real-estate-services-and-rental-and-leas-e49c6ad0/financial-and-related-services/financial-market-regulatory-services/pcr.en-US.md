---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.financial-market-regulatory-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Delegated routine examination of a securities exchange member

## 1. Scope and Applicability

This PCR covers one routine member regulatory examination performed by a separate regulatory service provider on behalf of an authorized U.S. securities exchange. The exchange delegates a specified remit, retains accountability, and receives and accepts the completed result under that agreement. The service includes the provider's attributable work and the exchange's integral handover and acceptance work. Substantive work after acceptance belongs to its own documented scope. [Sources: `unsd-cpc3-market-regulation` `finra-routine-exam-sd2440` `nyse-regulatory-responsibility-2026`]

The scope is narrower than CPC 3.0 subclass 71552, which covers regulation and monitoring of financial markets and their participants. Exclude exchange operations (71551), trading, clearing, settlement, standalone data services, audits of the regulator, separately mandated investigations, sanctions and other enforcement or remediation, and legal, financial or investment advice. Separate bundled scopes, even when the same institutions or resources are involved. The examined member's trading and ordinary compliance activities remain outside the examination service. [Sources: `unsd-cpc3-market-regulation` `nyse-regulatory-responsibility-2026` `nyse-euronext-fy2010`]

FINRA's SD-2440 records completion of a routine examination on behalf of NYSE and a documented result. The notice describes a separate examination that supplies no additional output for the documented NYSE remit. NYSE's filing published by the SEC confirms the regulatory services agreement and retained exchange responsibility. NYSE Euronext's FY2010 filing separately documents outsourced performance and fees in a wider historical regulatory portfolio. These records support the service relationship and an actual completed examination. Use matched provider and exchange records for result transfer and acceptance, and obtain actual resource measurements for the examination being modeled. [Sources: `finra-routine-exam-sd2440` `nyse-regulatory-responsibility-2026` `nyse-euronext-fy2010`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.financial-market-regulatory-services |
| classification_refs | CPC 3.0 71552, narrower |
| covered_products | One routine member examination delegated by an authorized U.S. securities exchange to a separate provider and completed with exchange acceptance of the result |
| excluded_products | Market operations, trade execution, clearing, settlement, standalone data supply, regulator audit, discrete investigations, enforcement, sanctions, remediation and legal or financial advice |
| representative_product | One completed delegated routine member examination with its accepted result for the same examination, delegation and exchange |
| production_route | Confirm delegated remit → perform the examination → prepare and transfer the completed result → reconcile exchange acceptance |
| market_state | Outsourced routine examination delivered and accepted under a specific delegation with exchange accountability retained |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply a completed routine regulatory examination result to the delegating securities exchange |
| How much | One completed examination for a distinct delegated remit and one accepted final result version |
| How well | Match the authorization, separate provider and exchange, eligible work, result and evidence of exchange receipt and acceptance. Acceptance is the exchange's recognition of service completion for the documented remit. |
| How long or cycle | From the provider's authorized start through documented transfer and acceptance, including in-scope corrections and administrative closeout needed for acceptance |
| reference_flow_link | `accepted_examination` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed delegated routine exchange member examination with an accepted result |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | coded exchange and provider references, authority and delegated remit, coded examination identity, study interval and coarse work mode, documented result version and lineage, receipt and acceptance evidence, attributable participant and supplier coverage, separately scoped follow-through |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_exam_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count 1 Item(s) per distinct routine examination whose completed result the commissioning exchange accepted under the documented delegation, using cp_completion. Account for amendments or copies within the same examination. |
| `measure_passenger_distance` | passenger_car, passenger_rail | Passenger distance | pkm | Sum the documented completed mode-specific distance for each included traveler. Use verified occupancy when a vehicle-distance exchange needs conversion. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Verified regulatory services delegation and the authorized remit of a specific routine member examination |
| starting_condition_role | foreground_start |
| product_classification_scope | Outsourced routine examination of a securities exchange member under an authorized U.S. exchange's stated delegation |
| recursive_input_rule | Existing market and member records are starting information. Include only current attributable provider, exchange and required support work. Account for actual subcontracted resources with a matched supplier inventory or its covered components once. |
| upstream_dataset_requirement | Match energy, hardware, hosted services, purchased support, supplies, transport and treatment to evidenced resource units, coverage, period, geography and technology. |
| disclosure | Declare mandate and accepted result trace, roles, work mode, aggregate activity and resource coverage, omitted flows, allocations, bundled components and separately scoped follow-through. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `bound_delegated_work` | Include assignment administration, the provider's completed work, preparation and delivery of the result, and the exchange's directly attributable acceptance work. Include measured supplier or member support only when required for the same remit and separable from ordinary operations. Exclude ordinary market or member activity and unrelated oversight. | `unsd-cpc3-market-regulation` `finra-routine-exam-sd2440` `nyse-regulatory-responsibility-2026` `ghgp-product-standard` |
| `bound_result_and_followthrough` | Verify result handover and acceptance against the same exam and delegation. Include necessary corrections and delivery closeout, and link derivative versions to the same output. Track further activity after acceptance separately. Exclude subsequent investigations, substantive remediation, disciplinary action and separate oversight from this completed examination. | `finra-routine-exam-sd2440` `nyse-regulatory-responsibility-2026` |
| `retain_unaccepted_work` | Keep unaccepted, incomplete and withdrawn examinations separately identifiable with zero accepted outputs. For a representative cohort, include comparable closed unsuccessful work in the matching pool once. Keep unrelated assignments outside the cohort, with their share of shared resources reconciled. | `ghgp-product-standard` |

## 6. Process Inventory Structure

Track service administration, completed work, result delivery and acceptance by role using coded references and aggregated resource records. Provide one atomic row for each material physical or service exchange. Add separate rows for actual office utilities, devices, hosted or purchased support, supplies, any additional material travel, and applicable end-of-life treatment. Record physical releases only when evidenced and identify the receiving compartment. Store fees, fines, trading amounts and reimbursements as commercial or contextual data. Exclude these financial amounts from physical inventory and allocation drivers. Report coarse geography and aggregate workload without examination contents, methods, identifying participant details or operational schedules.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| delegated_member_exam | Perform and deliver the delegated member examination | required | Routine eligible scope with distinct provider and accepted exchange result | foreground_production | per reference flow |

### Process: Perform and deliver the delegated member examination (`delegated_member_exam`)

#### Inputs

##### Product flows

###### Purchased office electricity (`office_electricity`)

Reconcile dedicated meter readings, relevant office or remote work, and any shared meter or supplier coverage before allocating attributable use.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured electricity per reference flow from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Source ids: `ghgp-product-standard`

###### Laptop production share (`laptop_production`)

If material, attribute production of the verified device over evidenced use and keep operating power with the matching electricity or supplier boundary.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed device production fraction per reference flow from cp_devices.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_devices`
- Source ids: `ghgp-product-standard`

###### Hosted computing service (`hosted_computing`)

Include the actual hosted computing service when material and a verified supplier inventory defines a matching computing service-hour. Document included infrastructure and power and separately record any other purchased support in its corresponding unit.

- Selected flow: Hosted computing service
- Flow property / unit: Time / h
- Amount rule: Attributed verified computing service-hours per reference flow from cp_suppliers.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_suppliers`
- Source ids: `ghgp-product-standard`

###### Office paper used (`office_paper`)

Include actual office paper consumed for the in-scope examination where measured.

- Selected flow: Office printer paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed consumed paper per reference flow from cp_materials.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Source ids: `ghgp-product-standard`

###### Passenger travel by car (`passenger_car`)

Include only material completed journeys attributable to the verified remit, with appropriate vehicle and occupancy evidence.

- Selected flow: Passenger car transport service
- Flow property / unit: Passenger distance / pkm
- Amount rule: Attributed car passenger-kilometres per reference flow from cp_travel.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_travel`
- Source ids: `ghgp-product-standard`

###### Passenger travel by rail (`passenger_rail`)

Include only material completed journeys attributable to the verified remit, with appropriate rail service and traction evidence.

- Selected flow: Passenger rail transport service
- Flow property / unit: Passenger distance / pkm
- Amount rule: Attributed rail passenger-kilometres per reference flow from cp_travel.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_travel`
- Source ids: `ghgp-product-standard`

#### Outputs

##### Product flows

###### Accepted delegated examination (`accepted_examination`)

Reconcile the completed scope and result version to its examination and commissioning exchange. Count the accepted result once.

- Selected flow: Completed delegated routine exchange member examination with an accepted result
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_completion`
- Source ids: `unsd-cpc3-market-regulation` `finra-routine-exam-sd2440` `nyse-regulatory-responsibility-2026`

##### Waste flows

###### Separately collected waste office paper (`office_paper_waste`)

Record when the office paper is attributable to the remit and is separately transferred to documented treatment. Account separately for other actual waste streams.

- Selected flow: Separately collected waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed waste office paper per reference flow from cp_materials.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Source ids: `ghgp-product-standard`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `allocate_shared_work` | Attribute direct purchases and measured work first. Subdivide examination, market operations and separate regulatory assignments. Allocate residual pools by measured device use, occupied office hours or workload matched to the resource. Maintain same-period complete pool totals and test material allocation choices. | `nyse-euronext-fy2010` `ghgp-product-standard` |
| `reconcile_supplier_boundaries` | Trace exchange, provider and supplier coverage to the same examination and activity. Count matched physical flows once across supplier service inventories, internal measurement, invoices and reimbursements. Record monetary flows separately. | `nyse-regulatory-responsibility-2026` `ghgp-product-standard` |
| `deduplicate_examination_outputs` | Link drafts, revised or derivative result versions, repeat delivery and receipt to the same exam and remit. Those records add no co-products. A separately commissioned and accepted eligible examination needs separate mandate and resource evidence. | `finra-routine-exam-sd2440` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_completion | delegated_member_exam | accepted_examination | Delegation, delivery and acceptance records | coded party and exam identifiers, authorization and remit reference, completion status, result version and lineage, transfer and exchange acceptance evidence, coarse study interval | Reconcile the provider's completed result with the exchange's remit and acceptance of that same version. Keep different remits and unaccepted work separately traceable. | Item(s) | per examination and version update | authorized service through accepted closeout | delegating exchange and provider interfaces | per reference flow | authority record, provider completion, transferred version and exchange confirmation |
| cp_electricity | delegated_member_exam | office_electricity | Meter and usage logs | supply region, voltage, kWh, hierarchy, metered period, covered work use, matching pool and driver | Attribute dedicated loads, remove nested and vendor overlap, allocate remaining measured electricity by the matched resource driver. | kWh | each covered meter period | included office or remote work intervals | covered provider and exchange work regions | per reference flow | dated readings, driver and supplier evidence, reconciled energy totals |
| cp_devices | delegated_member_exam | laptop_production | Device and use register | device type, matched production boundary, case usage and lifetime or interval total, life basis, vendor coverage | Match device production to actual equipment. Allocate the device over supported use and reconcile previous and supplier shares. | Item(s) | per device and documented interval | included use and supported lifecycle basis | attributable work regions and device supply | per reference flow | asset record, usage, lifetime or interval basis and component coverage |
| cp_suppliers | delegated_member_exam | hosted_computing | Purchased support and usage records | service type, unit and scope, verified attributable and total hours, infrastructure, power, network and geographic coverage | Verify supplier service-hour definition and measured use for hosted computing. Record other applicable support in its own unit. Reconcile covered resources against onsite and other supplier inventories. | h | each supplier period | performance of included supplier service | relevant supplier operating regions | per reference flow | supplier unit and system boundary, documented resource use and overlap check |
| cp_materials | delegated_member_exam | office_paper, office_paper_waste | Consumable and waste transfer records | paper grade and mass, issue quantity, attributable share, separately collected paper and receiving route | Match use and issue to the remit. Use measured mass or verified mass per purchased unit and match waste to treatment. | kg | each issue or waste transfer | actual use and attributed treatment | attributable work and treatment regions | per reference flow | paper records, weight evidence, transfer and treatment records |
| cp_travel | delegated_member_exam | passenger_car, passenger_rail | Travel and reimbursement records | coded trip key, activity tag, completion, mode, distance, occupancy and coarse region as applicable | Match completed trips to the examination and remove duplicates in provider, exchange and billing records. Exclude routine commuting and unrelated trips. | pkm | each completed eligible journey | included work travel periods | travel regions and matched modal inventory | per reference flow | measured or referenced distance, mode, completion and occupancy where needed |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_matched_examinations` | accepted_examination | Count unique eligible completed examinations for which the exchange accepted the same delivered result under the documented delegation. Reconcile versions and remove overlaps by coded exchange, remit and exam. | cp_completion | accepted examinations in Item(s) | `finra-routine-exam-sd2440` `nyse-regulatory-responsibility-2026` |
| `attribute_physical_inputs` | office_electricity, laptop_production, hosted_computing, office_paper, office_paper_waste | Add directly measured exchanges and each residual resource pool multiplied by the attributable driver share. Match allocation scope, numerator units and service intervals. Attribute equipment production over documented total usage and match waste to the actual stream and route. | cp_electricity, cp_devices, cp_suppliers, cp_materials | attributed resources and waste in their own units | `ghgp-product-standard` |
| `attribute_travel` | passenger_car, passenger_rail | Sum completed leg distances for the in-scope travelers of each verified mode. Reconcile shared journeys and any matched occupancy conversion. | cp_travel | attributed passenger-kilometres by mode | `ghgp-product-standard` |
| `normalize_resources` | all inventory rows | Divide attributed quantities by the positive accepted examination count for the same remit or documented cohort of comparable scopes and closure states. For a cohort count attributable failed or unaccepted closed work in the numerator once, alongside accepted work. | cp_completion, attributed exchange quantities | quantity per reference flow in the exchange's own unit | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_delegation_and_acceptance` | accepted_examination | Verify the retained exchange role, eligible remit, provider performance, matched result and acceptance. Case completion summaries, shared agreements and payment alone provide insufficient evidence of the accepted result. | cp_completion and traceable exchange acceptance |
| `quality_inventory` | all inventory rows | Require measured or justified allocated physical quantities and supplier scope. Track availability, representative scale and work mode, residual and excluded amounts, material gaps and allocation sensitivities. | cp_electricity, cp_devices, cp_suppliers, cp_materials, cp_travel, pool reconciliations |
| `quality_aggregation` | all inventory rows | Preserve coded evidence references and aggregated non-identifying inventory. Record historic documents as service-boundary evidence. Use matched study records for activity amounts and quantities. | Pseudonymous ledger and documented relationship between each measured resource and scope |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_delegated_scope` | Verify authorized exchange, documented delegation scope and separate provider. Separate the eligible routine examination from operation, trading, audit, standalone data, investigations, sanctions, advice and subsequent external outcomes. | `unsd-cpc3-market-regulation` `nyse-regulatory-responsibility-2026` `nyse-euronext-fy2010` |
| `validate_reference` | Verify exactly 1 Item(s) for each qualifying examination whose remit, completion, received result version and exchange acceptance reconcile. Exclude duplicate versions and examinations under other or unresolved remits. Keep subsequent activity separately traceable. | `finra-routine-exam-sd2440` `nyse-regulatory-responsibility-2026` |
| `validate_resource_balance` | Check material inputs, wastes and services for evidence and matching units. Verify positive denominators, complete allocation pools and coverage without overlap. Report material missing data and prevent a completeness claim when gaps remain. | `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Purchased delegated routine regulatory examination supplied to an authorized U.S. securities exchange |
| downstream_use | Service input for a comparable remit, work mode, resource boundary, geography and exchange–provider relationship |
| allowed_use | One evidenced completed and accepted routine delegated member examination or a comparable closed cohort |
| excluded_use | Market operation, trade activity, regulator audit, separate enforcement and follow-through, general regulatory sector averages and price-derived data |
| required_metadata | Coded parties and examination, delegation, scope, result lineage and acceptance, aggregated study period and coarse geography, work mode, covered resources and suppliers |
| required_quality_disclosure | Scope and acceptance evidence, market service exclusions, omitted and outstanding measurement, shared pools, allocated support and sensitivity to driver choices |
| update_trigger | Changes in delegated remit, acceptance, work mode, supplier, geography, resource technology or treatment scope |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-market-regulation | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, printed p. 391, subclasses 71551 and 71552. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=391 | Regulation and monitoring of financial markets and participants, distinct from financial market operations. |
| finra-routine-exam-sd2440 | literature | FINRA, notice SD-2440 of March 24, 2025, pp. 3–4, Recent Examinations and A. FINRA Routine Examinations. https://www.finra.org/sites/default/files/2025-04/SD-2440-Intesa-03-24-2025.pdf#page=3 | Actual completed routine examination on behalf of NYSE and a documented result, with another examination separately described. The public notice supplies no exact exchange acceptance, delivery date or physical quantities. |
| nyse-regulatory-responsibility-2026 | official_guidance | SEC Release No. 34-104887, File No. SR-NYSE-2026-11, February 25, 2026, p. 5 n. 8, NYSE statement. https://www.sec.gov/files/rules/sro/nyse/2026/34-104887.pdf#page=5 | Member examinations under a regulatory services agreement and the exchange's retained responsibility. No specific study remit, exact handover or physical quantities. |
| nyse-euronext-fy2010 | literature | NYSE Euronext, annual Form 10-K for fiscal year ended December 31, 2010, Part I, Item 1, NYSE Regulation, and Part II, Item 7, Professional Services, p. 55. https://www.sec.gov/Archives/edgar/data/1368007/000095012311019827/y86275e10vk.htm | Historical outsourced regulatory performance and wider paid service context, separate from the documented 2024 examination. No attributable fee or resource data for that examination. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional unit, boundary, physical evidence, data quality and allocation. No examination-specific amounts. |
