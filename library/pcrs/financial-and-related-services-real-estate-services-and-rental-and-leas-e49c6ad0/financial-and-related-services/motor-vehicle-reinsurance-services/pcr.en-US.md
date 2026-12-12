---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.motor-vehicle-reinsurance-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Direct quota-share reinsurance of private collector motor vehicles

## 1. Scope and Applicability

Use this method for one closed calendar month of direct proportional reinsurance of an identifiable portfolio of private collector motor vehicle policies. An original motor insurer cedes a specified quota share of its gross liability, and a legally separate reinsurer assumes that share from the cedant for qualifying new or renewed policy terms attached from inception under the effective treaty. The cedant receives coverage and reports for the scoped book. This method covers auto liability and physical damage when evidenced as motor policy coverages. CPC 3.0 subclass 71431 covers reinsurance for motor vehicle policies. This is its narrower first-assumption service for a documented, motor-only portion of a quota-share treaty. Exclude nonmotor cover, other transport, excess-of-loss reinsurance, facultative placements, retrocession, runoff-only or retrospective transfer business, and direct policy or stand-alone brokerage and claims-adjusting services. Source `unsd-cpc3-motor-reinsurance-2025`.

The case is the direct Essentia Insurance Company cession to Hagerty Reinsurance Limited under signed Exhibit 10.4, effective 1 January 2026. Hagerty Insurance Agency, LLC is the general agent. The treaty's Section 2.01(b) covers business issued under the treaty during its term at a 100% contractual share. Use only its US private collector motor risks. Do not assume every policy in Section B is in scope. Section 2.01(a) covers the unexpired portion of qualifying earlier policies. It and the separate transfer of older loss liabilities are outside this method. Hagerty's FY2025 filing describes the legacy Essentia-issued book reinsured through Evanston Insurance Company and reports differing shares by risk cohort. That evidence establishes the predecessor and the date split. The September 2026 Form 10-Q identifies Essentia as the dedicated US specialty collector vehicle carrier, records actual assumed US premiums and auto losses, and reports that the parties had moved to monthly settlement. The geography table and group-level financial results corroborate that the treaty was operating. They do not disclose a matching cedant acceptance and a Section B motor-only close for a particular month. Sources `sec-hagerty-2025-10k`, `sec-essentia-quota-share-2026` and `sec-hagerty-2026-q3-10q`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.motor-vehicle-reinsurance-services |
| classification_refs | CPC 3.0 71431, narrower association |
| covered_products | Direct proportional assumption of covered private collector motor risks for an original insurer, with a completed calendar-month close |
| excluded_products | Direct insurance, stand-alone claims or brokerage services, nonmotor cover, other transport, excess-of-loss or facultative placements, retrocession, legacy transition and runoff |
| representative_product | One reconciled month of actual covered exposure in a motor-only cohort of new or renewed policy terms under one direct quota-share treaty |
| production_route | Identify the newly attached policy cohorts, assume and administer the ceded share, and reconcile and deliver the scoped month-end report |
| market_state | Ongoing risk coverage evidenced for one completed reporting month |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Carry the treaty's gross ceded share of qualifying private collector motor risk and deliver the corresponding verified monthly close to the original insurer |
| How much | One completed calendar month for one reinsurer, one original cedant, one effective treaty and one defined motor portfolio |
| How well | Verify actual exposure during the month and reconcile the same treaty, cohort, in-force period, gross assumed share, scope changes and month-end report accepted by the cedant |
| How long or cycle | From month opening through calendar close, including documented post-close work needed to complete the same month's handoff, with the observation cutoff stated |
| reference_flow_link | `motor_quota_month` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed direct quota-share collector motor reinsurance month |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | cedant and reinsurer legal entities and agent role, signed treaty and effective edition, named motor cohort and covered perils, inception and rollover treatment, agreed gross quota and actual in-force scope, risk jurisdiction, month and dating convention, cedant acknowledgement and reconciliation, delivery sites and suppliers, observation cutoff and gaps |

The alias item corresponds to native Item(s). Treat the month as one service unit even where no claim event is recorded. Multiple report copies, corrections, policies, vehicles or claims do not add units. Record the actual coverage scope for comparison, keeping risk jurisdiction separate from locations that deliver the reinsurance service.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one treaty and defined portfolio for one calendar month only after qualifying exposure, reconciliation and accepted report delivery are evidenced. |
| `electricity_energy` | office_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Keep original meter readings and delivery-point scope. Convert attributable kWh to MJ at 3.6 MJ/kWh. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One effective treaty with separate cedant and reinsurer and a qualifying motor-only cohort first assumed from inception of each new or renewed policy term |
| starting_condition_role | Use treaty eligibility and opening in-force scope to distinguish ongoing covered exposure from new attachments, cancellations and earlier transition business |
| product_classification_scope | Gross direct quota-share assumption of private collector motor risks and reporting for one calendar month |
| recursive_input_rule | Use the original insurance policy register and prior close as context for identifying exposure. Carry forward coverage records and balances. Do not import the direct insurance service, previous month or onward reinsurance as an input. |
| upstream_dataset_requirement | Trace actual locations and utilities, attributable equipment and supplier work, transport, materials and waste treatment. Link one inventory to a matched delivery or account for its underlying exchanges once. |
| disclosure | Document cedant and assuming party, actual cohort and term, service locations, close and cutoffs, scope overlaps, exclusions and unresolved material data. |

### Inclusion and Exclusion Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_assumption` | assuming reinsurer and delivering parties | Include only actual work to identify or reconcile eligible attachments, maintain the assumed portfolio, process reinsurance-level loss records and produce the cedant's monthly close. Include attributable post-close work for the same output through accepted handoff. Outstanding losses at cutoff can remain open. Assign later development to its actual service month without counting the original close twice. | `sec-essentia-quota-share-2026`, `sec-hagerty-2026-q3-10q` |
| `boundary_roles` | delegated work and original insurer | Separate direct policy sales, underwriting for the original insurer, holder-facing claims and repair or emergency services from treaty-side coverage, loss reconciliation and reporting. Include only the attributable reinsurance task if the same person or system serves both functions. Exclude insured vehicle production, use, damage and repair. | `unsd-cpc3-motor-reinsurance-2025`, `sec-essentia-quota-share-2026`, `sec-hagerty-2026-q3-10q` |
| `boundary_risk_period` | treaty and portfolio | Separate the covered cohort from pre-existing transition liabilities, other treaties, unsegregated nonmotor business and onward retrocession. Use gross assumed exposure to specify the service, without netting coverage or its physical work by the share later ceded. | `sec-hagerty-2025-10k`, `sec-essentia-quota-share-2026`, `sec-hagerty-2026-q3-10q` |
| `boundary_financial_records` | risk and financial evidence | Use premiums, losses, reserves, fees, and exposures as reconciliation or scope data. Exclude their monetary amounts, financial assets and expected or avoided losses from physical inventory. Record the actual resources used for attributable work separately. | `sec-essentia-quota-share-2026`, `sec-hagerty-2026-q3-10q`, `ghg-protocol-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| attach | Accept and maintain the qualifying ceded cohort | required | In-scope policies and actual exposure established for the selected month | Match the effective treaty and new or renewed motor portfolio, including evidenced amendments and cancellations | per declared reference flow |
| administer | Administer the assumed portfolio and reconcile treaty loss records | required | Actual coverage in the scoped month, with loss work only where evidenced | Maintain risk records and account for attributable reinsurance operations, with shared electricity recorded once under attachment | per declared reference flow |
| close | Reconcile and deliver the monthly close | required | Month-end records reconcile to the same motor cohort and cedant's documented receipt and acceptance | Compile and hand off the monthly report and resolve its corrections | per declared reference flow |

### Process: Accept and maintain the qualifying ceded cohort (`attach`)

#### Inputs

##### Product flows

###### Delivered office electricity (`office_electricity`)

Record electricity serving all three included tasks at the actual supply point once. Exclude electricity already represented in a supplier inventory.

- Selected flow: Grid electricity delivered to the office
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable metered electricity converted from kWh to MJ.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office_electricity`
- Sources: `ghg-protocol-product-2011`

### Process: Administer the assumed portfolio and reconcile treaty loss records (`administer`)

#### Inputs

##### Product flows

###### Purchased data hosting (`treaty_hosting`)

When the study uses separately purchased hosting to run or retain treaty workloads, identify one actual supplier delivery and its unit and boundary. Count evidenced scoped deliveries only when the unit matches the supplier inventory. Otherwise reconcile attributable supplier resource exchanges and flag the unresolved hosting quantity.

- Selected flow: Managed data hosting service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Verified number of matched hosting deliveries in the common item unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hosting`
- Sources: `ghg-protocol-product-2011`

### Process: Reconcile and deliver the monthly close (`close`)

#### Inputs

##### Product flows

###### Paper used for the monthly close (`office_paper`)

Include actual office paper consumed for the close when paper is used. Retain grade and weight evidence.

- Selected flow: Office copy paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Actual attributable paper mass used.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper`
- Sources: `ghg-protocol-product-2011`

#### Outputs

##### Product flows

###### Reconciled monthly reinsurance service (`motor_quota_month`)

Count the actual assumed risk service after verifying coverage and the same cedant's acceptance of the monthly report.

- Selected flow: Completed direct quota-share collector motor reinsurance month
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_motor_close`
- Sources: `sec-essentia-quota-share-2026`, `sec-hagerty-2026-q3-10q`

##### Waste flows

###### Discarded office paper from the monthly close (`waste_office_paper`)

Record paper discarded from in-scope tasks only when it enters a documented waste route. Retain a treatment record and distinguish transfers for continued use.

- Selected flow: Waste office paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Actual attributable mass sent to the documented waste route.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper_waste`
- Sources: `ghg-protocol-product-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_by_work` | shared premises, computing and services | Assign dedicated records first, then subdivide shared functions. For remaining shared resources, use a causal driver for the same resource and interval, such as occupied desk hours for shared office power or metered compute workload for shared processing. Reconcile total and scoped activity and disclose material sensitivity. Policy counts, quota percentages and financial values do not provide resource shares. | `ghg-protocol-product-2011` |
| `allocate_one_delivery` | reinsurer, cedant, agent and suppliers | Document a single owner for each included task and resource. Use a matching supplier inventory or its underlying attributable exchanges, once. Keep nonoverlapping periods, stages and meters separate. | `sec-essentia-quota-share-2026`, `ghg-protocol-product-2011` |
| `allocate_single_reference` | treaty-side records and reports | Reconciliation, amendments and reporting complete the single coverage service. Counts of reports, policies or claims and financial amounts provide neither physical co-products nor additional reference units. | `sec-essentia-quota-share-2026`, `ghg-protocol-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_motor_cohort` | attach | treaty scope and exposure evidence | treaty_and_aggregate_exposure_record | legal parties, treaty edition, nonpersonal cohort key, included motor perils, geography, coverage dates, effective quota, aggregate opening and closing exposure, attachments and cancellations, transition exclusions | Match the signed terms and aggregate cedant and reinsurer coverage records. Verify each cohort was first assumed on inception of the relevant policy term and carried real exposure in the study month. | Native exposure measure for reconciliation | each month and attributable corrections | month opening, new and renewed terms in effect, and close | cedant and reinsurer records, split by jurisdiction when needed | per declared reference flow | executed treaty, matched cohort register and reconciliation |
| `cp_office_electricity` | attach | office_electricity | meter_and_activity_record | site, delivery point, geography, voltage, interval, metered kWh, dedicated amounts, driver numerator and denominator, supplier coverage | Match readings and task records for the same scope. Assign dedicated use first and reconcile shared use. Include sites serving all three in-scope tasks when attributable. | kWh recorded, MJ reported | each nonoverlapping metering interval | monthly work and attributable close work | actual carrier, agent, reinsurer and provider locations where relevant to treaty tasks | per declared reference flow | meter data and reconciled work driver |
| `cp_hosting` | administer | treaty_hosting | provider_delivery_and_usage_record | supplier, site, delivery unit, actual workload, interval, resource boundary, causal share and overlapping energy or equipment | Check provider service description and confirmed delivery, match scoped workload and inventory. Use disjoint service or detailed resource records. | item for matched delivery | each evidenced service interval | month and attributable close work | actual hosting locations | per declared reference flow | delivery records and matched supplier coverage |
| `cp_paper` | close | office_paper | materials_consumption_record | paper grade, site, interval, use, measured mass and work scope | Match consumption or print records with actual paper mass. Document scientific or commercial data if a unit conversion is required. | kg | each evidenced use period | attributable work through close | actual close sites | per declared reference flow | paper grade and measurement or verified conversion |
| `cp_paper_waste` | close | waste_office_paper | waste_weight_and_destination_record | site, stream, measured mass, collection period, destination and treatment | Match discarded quantities to weighing and destination records. Separate reuse and shared streams by causal evidence. | kg | each attributable waste interval | attributable discarded paper from the same close | actual close and waste service sites | per declared reference flow | mass evidence, collection and treatment records |
| `cp_motor_close` | close | motor_quota_month | matched_month_close_record | cohort key, reporting dates, in-force scope, agreed share, change reconciliation, report edition, cedant acknowledgement and cutoff | Match the accepted month-end report to the signed treaty, cohort register and evidence of actual in-force coverage. Assign corrections to the same service and retain separately scoped later work. | item | once per distinct treaty and portfolio month | calendar month through accepted handoff | supplier and original cedant records | per declared reference flow | accepted close and matching treaty and portfolio proof |
| `cp_other_resources` | administer | additional material atomic exchanges | direct_or_supplier_resource_record | actual site, provider, task, process, interval, exchange identity, amount, unit and coverage | Check material equipment manufacture and retirement apportioned to use, purchased heat, cooling water, refrigerant loss, travel, paper at other stages and waste treatment when attributable. Capture each actual exchange separately and reconcile provider coverage. | native exchange unit | each measurement or delivery interval | attributable scoped work through accepted close | all involved delivery and upstream locations | per declared reference flow | measurements, supplier records, shared drivers and documented exclusions |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_qualified_month` | motor_quota_month | Count one service item after matching one verified treaty, cedant, reinsurer, motor cohort, actual exposure and accepted calendar-month close. Corrections stay with the same unit. | `cp_motor_cohort`, `cp_motor_close` | one item per declared reference flow | `sec-essentia-quota-share-2026`, `sec-hagerty-2026-q3-10q` |
| `calc_shared_resource` | shared physical resource | Assign dedicated resources directly. Allocate the residual measured resource Q as Q × W_scope / W_total for a justified resource-specific activity measure W. Require W_total > 0 and 0 ≤ W_scope ≤ W_total. Reconcile the shares to the measured residual. | measured physical amount, matched task records, applicable collection protocol | attributable physical quantity per declared reference flow | `ghg-protocol-product-2011` |
| `calc_power` | office_electricity | Sum nonoverlapping attributable kWh by supply point and multiply by 3.6 MJ/kWh. Retain supplier scope and original readings. | `cp_office_electricity`, attributable kWh | MJ per declared reference flow | `ghg-protocol-product-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_matched_coverage` | eligibility and handoff | Match effective treaty, motor-only cohort, active risk interval, signed share and acceptance. Separate transition, retrocession and direct-insurance roles. | executed treaty, aggregate scope records, accepted report |
| `quality_attribution` | physical and supplier evidence | Preserve actual sites, interval, technology, native units and causal allocation drivers. Record primary, supplier and estimated coverage separately. Avoid duplication with bundled inventories. | meter and activity records, supplier records, overlap and allocation reconciliation |
| `quality_unresolved` | omissions and evidence limits | Treat unknown material amounts, scope and native flow IDs as unresolved. Record evidence of absence separately. Group financial disclosures cannot establish material quantities, default ranges or a particular accepted motor-only report. | gap register, verified scope, quantity and delivery evidence |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_output` | reference and applicability | Reject completeness without matching treaty, distinct legal parties, actual covered motor cohort and accepted monthly close. Reject denominators based on premium, vehicle counts, claims or assumed risk value. | `unsd-cpc3-motor-reinsurance-2025`, `sec-essentia-quota-share-2026` |
| `validate_scope` | boundary and evidence | Reject pooling with transition liabilities, standalone direct insurance, unrelated services, other coverages or retrocession. Reject using group figures as treaty-level material or closure evidence. | `sec-hagerty-2025-10k`, `sec-essentia-quota-share-2026`, `sec-hagerty-2026-q3-10q` |
| `validate_inventory` | quantities and allocation | Reject duplicate resource records, inconsistent time and supply boundaries, unjustified allocation ratios and finance-derived physical amounts. Mark completeness unresolved when a material exchange, native identity or coverage remains unverified. | `ghg-protocol-product-2011` |
| `validate_privacy` | retained data | Use aggregate records and nonpersonal case references. Exclude personal identifiers and claims details from the dataset. | `sec-essentia-quota-share-2026` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional foreground inventory for one verified month of direct quota-share collector motor coverage and reporting |
| downstream_use | Model comparable reinsurance delivery operations for the declared month, risk cohort, authority and suppliers |
| allowed_use | Compare the operational inventories of services with aligned coverage definitions, scale, cadence and physical inventory boundaries |
| excluded_use | Direct insurance and claims footprints, vehicle life cycles, financed or avoided emissions and decisions about insurance pricing, coverage or purchasing |
| required_metadata | Treaty parties and effective edition, motor cohort and assumed share, exposure and month conventions, reconciliation and acceptance, service sites and supplier roles |
| required_quality_disclosure | Acceptance evidence, physical coverage and allocation, gaps, cutoffs, unresolved flows and quantity ranges |
| update_trigger | Change of treaty branch, cedant or assuming party, portfolio coverage, close period, service location, delivery responsibilities or material allocation basis |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-motor-reinsurance-2025 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, PDF p. 388, subclass 71431](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=388) | Establishes motor policy reinsurance as class scope. |
| sec-hagerty-2025-10k | dataset | [Hagerty FY2025 Form 10-K, accession 0001840776-26-000013](https://www.sec.gov/Archives/edgar/data/1840776/000184077626000013/hgty-20251231.htm), Item 1 Markel Alliance, Note 16 Reinsurance and Note 24 Reinsurance Agreement | Names the original insurer and legacy Evanston counterparty. Documents the 2025 shares and the 2026 contractual change, with assumption and cession accounted for separately. Historical scope evidence only. |
| sec-essentia-quota-share-2026 | literature | [Executed Essentia–Hagerty Re Quota Share Agreement, SEC Exhibit 10.4, accession 0001840776-26-000003](https://www.sec.gov/Archives/edgar/data/1840776/000184077626000003/a104markel-hagertyxessenti.htm), preamble, sections 2.01, 3.03 and 7.01(a), signature page | Establishes the separate roles, effective date, attachment, Section A and B distinction and monthly reporting by major line. The signed terms establish obligations and do not supply an accepted month-level report. |
| sec-hagerty-2026-q3-10q | dataset | [Hagerty Form 10-Q, September 2026, accession 0001840776-26-000045](https://www.sec.gov/Archives/edgar/data/1840776/000184077626000045/hgty-20260930.htm), Note 3, Item 2 Earned Premium and Losses, and Cash Flows p. 77 | Verifies actual treaty operation, US assumed premiums, auto loss experience and monthly settlement. The filing does not isolate Section B and motor-only monthly acceptance and supplies no physical quantities. |
| ghg-protocol-product-2011 | standard | [WRI and WBCSD Product Life Cycle Accounting and Reporting Standard, 2011](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf), chapters 7–9 | Supports the service inventory boundary, resource data requirements and causal allocation. |
