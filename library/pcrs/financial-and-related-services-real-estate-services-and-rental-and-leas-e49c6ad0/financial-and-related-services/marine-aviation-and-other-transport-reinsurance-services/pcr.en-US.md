---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.marine-aviation-and-other-transport-reinsurance-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Direct quota-share reinsurance of general aviation operating liability

## 1. Scope and Applicability

Use this method for a documented reporting interval of in-force quota-share coverage supplied by an assuming reinsurer to the original cedant for commercial general aviation operating liability, such as a flight-instruction business. The original insurer first underwrites the underlying policy. A separate reinsurer accepts the contractual proportional share of the eligible aviation operating liability. Identify it through the actual insured operation, original line, treaty schedule and reconciled cession records, even when the original policy is titled commercial general liability. A mixed treaty qualifies only if records separate the covered aviation operating-liability portion and its delivery. CPC 3.0 subclass 71432 includes reinsurance of marine, aviation and other transport policies. This method covers its narrower first-assumption segment for documented general aviation operating liability. Exclude freight or cargo policy reinsurance (71433), general liability outside the aviation line (71435), hull or aircraft property cover, standalone agricultural aviation and airport premises risk, other transport lines, noncommercial aircraft, excess-of-loss and facultative placements, direct insurance services, stand-alone claims processing and onward retrocession. Source `unsd-cpc3-aviation-reinsurance-2025`.

The Fifth Circuit's 28 June 2007 opinion in No. 05-11118 records an actual treaty between Ranger Insurance Company, the original policy issuer and cedant, and Employers Reinsurance Corporation, the assuming party. The treaty dated 1 October 1994 included general aviation, agricultural aviation and airport liability. The court describes a commercial general liability policy for a flight-instruction business within Ranger's managed aviation business. It records that Employers Reinsurance funded a settlement against Ranger under Article 13 for an extra-contractual obligation arising from handling that original claim. This verifies delivery under the aviation treaty and one actual funding event. The separately contracted claims facility processed the original policy claim. The funding event establishes neither the ordinary claim-sharing rate nor the corresponding physical resources. The unpublished opinion is nonprecedential except in the limited circumstances stated on page 1. Use the record as historical delivery evidence. Study applicability depends on contemporary foreground proof of the in-force line, parties, scope, reporting dates and cedant acceptance. The public record supplies no complete treaty schedules, accepted statement for an isolated interval, or physical quantities. Source `ca5-aviation-quota-share-2007`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.marine-aviation-and-other-transport-reinsurance-services |
| classification_refs | CPC 3.0 71432, narrower association |
| covered_products | Proportional first assumption of one separately documented commercial general aviation operating-liability portfolio and its attributable treaty administration |
| excluded_products | Freight or cargo, non-aviation general liability, hull, standalone agricultural aviation or airport premises liability, other transport, noncommercial aircraft, excess-of-loss, facultative placements, direct insurance, independent claims processing and retrocession |
| representative_product | One accepted reporting interval of in-force liability quota-share coverage for a qualifying commercial general aviation portfolio |
| production_route | Accept and reconcile the aviation cessions, maintain active assumed coverage, administer attributable reinsurance-level claim work where performed and close the interval with the cedant |
| market_state | In-force coverage and completed reporting reconciliation for the declared interval |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply the agreed gross proportional coverage for the eligible aviation operating-liability portfolio to the original cedant and complete the interval reconciliation |
| How much | One accepted treaty-defined reporting interval for one assuming reinsurer, one original cedant, one effective treaty and one identifiable aviation operating-liability portfolio |
| How well | Verify actual in-force risk, reconcile the treaty line and gross assumed share against the same cession records, and retain evidence of the cedant's acceptance of the scoped interval reconciliation |
| How long or cycle | Declare the reporting start and end dates, coverage dates and observation cutoff, including work identifiable to that interval's completion |
| reference_flow_link | `aviation_treaty_interval` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted aviation operating-liability quota-share treaty interval |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | original cedant and assuming reinsurer legal entities and delegated roles, treaty identifier and version or endorsement, commercial aviation operating-liability line and matched portfolio key, coverage trigger and eligible risks, jurisdiction, actual gross quota and in-force dates, reporting start and end and observation cutoff, scoped reconciliation version and documented cedant acceptance, status and treatment of material reinsurance claim work |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one qualifying reconciled and accepted treaty interval in the native Item(s) count basis at factor 1. Corrections, policies and claims add no reference units. Do not assume a standard interval duration or normalize one interval to another using dates alone. |
| `electricity_energy` | office_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Preserve the metered delivery-point scope and original kWh. Convert attributable kWh to MJ at 3.6 MJ/kWh. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Effective quota-share treaty with distinct legal parties and actual cessions for a separately documented commercial general aviation operating-liability portfolio |
| starting_condition_role | Establish treaty attachment, eligible aviation line and opening coverage for the reporting interval |
| product_classification_scope | Gross direct assumption and administration of the qualifying aviation operating-liability quota share for one accepted interval |
| recursive_input_rule | Use direct policy and prior period records to establish cessions and opening state. Exclude the prior coverage output, the underlying direct policy delivery and any outward retrocession inventory as recursive inputs. |
| upstream_dataset_requirement | Trace actual utility supply, equipment use, materials, waste treatment, any work travel and attributable purchased services. Match site, dates, units and technology and count upstream activity once. |
| disclosure | Record the parties, portfolio and share, treaty and interval dates, acceptance, cutoff, claim treatment, resource scope and unresolved material gaps. |

### Inclusion and Exclusion Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_coverage` | treaty assumption and reporting | Include material work attributable to checking in-scope attachments and changes, carrying the gross accepted share, administering the portfolio and preparing the accepted interval reconciliation. Include pre-interval or post-close tasks only to the documented extent uniquely attributable to this delivery. Reconcile shares of work spanning more than one interval. Exclude retrocession and separate change-of-control, brokerage or treaty-placement services. | `unsd-cpc3-aviation-reinsurance-2025`, `ca5-aviation-quota-share-2007`, `ghg-protocol-product-2011` |
| `boundary_claim_work` | realized treaty-level claims activity | Record the assuming party's or its delegated provider's actual review, reconciliation or settlement administration for the scoped line when evidenced. Use the approved work scope, unique activity key and cutoff to assign resources once. Report later or runoff-only activity separately when it belongs outside this delivery. A no-claim interval can still qualify with evidence of active coverage, accepted reconciliation and an explained claim activity status. | `ca5-aviation-quota-share-2007`, `ghg-protocol-product-2011` |
| `boundary_role` | original policy, managing entity, and suppliers | Exclude direct insurance underwriting, insured-facing claims processing and insured flight operations, aircraft manufacture, fuel, repair and damage. Where one team serves both direct and treaty roles, include only the evidenced work attributable to delivery of the treaty service. | `unsd-cpc3-aviation-reinsurance-2025`, `ca5-aviation-quota-share-2007`, `ghg-protocol-product-2011` |
| `boundary_financial` | financial and coverage records | Use cession share, premiums, commission, reserves, recoveries and settlements to trace contractual scope and events. Exclude these monetary transfers, the value of subject risk and insured or avoided losses from physical flows. | `ca5-aviation-quota-share-2007`, `ghg-protocol-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| assume | Verify and maintain the assumed aviation portfolio | required | The eligible aviation line and actual cessions can be matched to the effective treaty and interval | Verify attachment, gross share and in-force changes | per declared reference flow |
| review_claims | Administer realized treaty claim work | conditional | Evidence establishes attributable treaty-level work on a scoped claim within the assigned work boundary | Record applicable review, loss reconciliation or settlement administration separately from financial transfers and direct claims | per declared reference flow |
| reconcile | Reconcile the reporting interval with the cedant | required | Scoped reporting records match actual coverage, observed activity and documented cedant acceptance | Reconcile the interval, hand off the statement and resolve corrections without duplicating the output | per declared reference flow |

### Process: Verify and maintain the assumed aviation portfolio (`assume`)

#### Inputs

##### Product flows

###### Delivered office electricity (`office_electricity`)

For each delivery point, reconcile power attributable to the in-scope tasks across the three stages. Document included on-site computing and exclude overlapping energy for a purchased service represented elsewhere.

- Selected flow: Grid electricity delivered to the office
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Convert attributable metered kWh to MJ.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity`
- Sources: `ghg-protocol-product-2011`

### Process: Administer realized treaty claim work (`review_claims`)

Use the case and task evidence in `cp_claim_work` to distinguish actual activity and its delivery responsibility. Identify material external expert work, computing, travel and related resources in `cp_other_exchanges`. Use the matched supplier inventory or the measured atomic exchanges for each attributable delivery. An event that evidences payment alone supplies no physical amount.

### Process: Reconcile the reporting interval with the cedant (`reconcile`)

#### Inputs

##### Product flows

###### Office copy paper (`office_paper`)

Include measured paper consumption for scoped work when evidenced. Retain actual grade and consumption records.

- Selected flow: Office copy paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Actual attributable mass of office copy paper used.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper`
- Sources: `ghg-protocol-product-2011`

#### Outputs

##### Product flows

###### Accepted treaty coverage interval (`aviation_treaty_interval`)

Evidence the assumed share in force and the original cedant's acceptance of the corresponding reconciliation for the same portfolio and dates.

- Selected flow: Accepted aviation operating-liability quota-share treaty interval
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_interval_close`
- Sources: `unsd-cpc3-aviation-reinsurance-2025`, `ca5-aviation-quota-share-2007`

##### Waste flows

###### Waste office paper (`waste_office_paper`)

Record actual waste paper attributable to scoped work at the point of transfer to the documented waste route. Track paper retained for reuse separately.

- Selected flow: Waste office paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable measured mass of waste office paper transferred to the documented route.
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
| `allocate_resource` | common premises, computing and supplier resources | Assign direct measurements first and then subdivide activities wherever practical. For remaining shared resources, use a justified physical or causal activity driver for the same resource and period, such as verified zone occupancy hours for office power or measured compute use for a shared workload. Reconcile the total and included parts and disclose sensitivity to material driver choice. The ceded quota, premium and settlement value are contract measures and must never be used as physical shares. | `ghg-protocol-product-2011` |
| `allocate_once` | stages, partners and purchased services | Track each activity by scope, owner and period. Deduplicate across direct and treaty work, supplier and own inventory, and earlier or later treaty intervals. Use the evidenced supplier inventory or its covered resource exchanges once. The acknowledged report and any claim processing in this delivery complete the same coverage output and do not create additional co-products. | `ca5-aviation-quota-share-2007`, `ghg-protocol-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_cession` | assume | scope and in-force evidence | treaty_and_cession_record | coded parties and roles, treaty edition, portfolio and aviation operating-liability line, risk jurisdiction, coverage trigger, dates, gross quota, in-force and changed scope, cession schedule or bordereau key | Match the executed treaty and endorsements to in-force cedant and reinsurer cession records. Isolate commercial general aviation operating liability from any mixed treaty. | recorded coverage measures for reconciliation | each interval and attributable portfolio change | declared reporting interval and applicable coverage dates | cedant and reinsurer records | per declared reference flow | executed terms, matched aviation cession register and scope reconciliation |
| `cp_electricity` | assume | office_electricity | meter_and_task_record | meter or invoice key, site, geography, voltage, kWh, supply interval, dedicated use, driver records, overlapping supplier coverage | Match utility data to scoped task evidence. Subdivide by site and interval, attribute shared use using a defensible driver and reconcile included and excluded use. | kWh recorded, MJ reported | each distinct metering period | attributable work through the stated cutoff | actual office delivery sites | per declared reference flow | meter or bill and reconciled activity records |
| `cp_claim_work` | review_claims | activity and resource reconciliation | coded_reinsurance_case_and_task_record | nonpersonal case key, linked cession, dates, service owner, work role, actual actions, open or closed status, resource link and observed event type | Cross-reference a real case or evidenced absence during the interval to treaty records. Separate work actually done, underlying direct claims and any financial transfers. Match resource records through task keys and record late or runoff-only work separately. | recorded task or case measure for reconciliation | per realized activity or documented no-activity review | attributable work up to cutoff and documented later treatment | reinsurer and proven delegated delivery locations | per declared reference flow | verified role, date and claim activity or no-activity reconciliation |
| `cp_interval_close` | reconcile | aviation_treaty_interval | accepted_reconciliation_record | reporting dates, cutoff, accepted statement identifier and edition, aviation portfolio key, coverage dates, gross share, in-force and change reconciliation, cedant sign-off | Match cedant acknowledgement or equivalent acceptance evidence to the same treaty edition, reporting dates, aviation portfolio and actual in-force records. Match claim activity status and group corrections with the same reference. | Item(s) | once per distinct accepted interval | reporting start through attributable handoff and declared cutoff | assuming and original cedant records | per declared reference flow | matched coverage and accepted reconciliation |
| `cp_paper` | reconcile | office_paper | materials_consumption_record | paper type, consumed count or measured mass, conversion evidence, site, delivery interval, task scope | Reconcile actual consumption to weight records or documented grade and unit mass and exclude unused carryover. | kg | each attributable usage period | attributable work through cutoff | actual office records | per declared reference flow | measured or calculable paper mass and use evidence |
| `cp_paper_waste` | reconcile | waste_office_paper | waste_weight_and_destination_record | site, interval, stream, measured mass, attributable share, destination and treatment | Verify the mass and actual treatment path for attributable waste and distinguish offsite waste from reuse. | kg | each attributable collection interval | waste from scoped tasks | actual collection and treatment sites | per declared reference flow | waste mass and handover or treatment evidence |
| `cp_other_exchanges` | assume | other material atomic exchanges across scoped tasks | supplier_and_physical_activity_record | process, task and scope, site and dates, supplier, resource or exchange identity, measured quantity, native unit, driver and overlap | Screen all stages for material purchased hosting or expert work, equipment supply and retirement attributable to use, heat, cooling water, refrigerant loss, task travel and other waste or materials. Record each incurred material exchange separately. Reconcile the purchased service inventory to actual workload and delivery and distinguish supported absence from unavailable evidence. | actual native exchange unit | each documented delivery or measurement | attributable work through cutoff | actual service and supplier locations | per declared reference flow | source records, native identity evidence and drivers with documented overlap and gaps |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `sum_electricity` | office_electricity | Add nonoverlapping measured kWh attributable to the interval across delivery points, then multiply by 3.6 MJ/kWh. For a shared meter justify the in-scope driver share and reconcile it to the matching total. | `cp_electricity`, covered interval and accountable sites | Attributable MJ per declared reference flow | `ghg-protocol-product-2011` |
| `count_accepted_interval` | aviation_treaty_interval | Assign 1 item once for matching in-force coverage and accepted interval records. Retain the signed gross quota as a qualifier. Claims, monetary amounts, reports and policy counts give no extra units. | `cp_cession`, `cp_interval_close`, `cp_claim_work` when applicable | 1 accepted treaty interval | `unsd-cpc3-aviation-reinsurance-2025`, `ca5-aviation-quota-share-2007` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_scope` | actual coverage and acceptance | Verify the eligible aviation liability line, legal roles, active risk, gross share, dates and same-scope acceptance. Preserve matched endorsements and changes. | Signed terms, cession records and accepted reconciliation |
| `quality_activity` | task and claim work | Preserve distinct direct and assumed work roles, documented claim status, exclusions and cutoff. Use coded records and aggregated totals. | Traceable task records, scoped loss reconciliation and acceptance evidence |
| `quality_amounts` | material quantities and service overlap | Preserve physical units, actual supply sites, driver and supplier coverage. Record the unresolved amount, range or native identity when unverified, and distinguish a gap from verified absence. | Site and supplier records, matching native flow scope and documented gaps |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | reference applicability | Reject a complete foreground model without actual in-force cessions and a matched, accepted interval for one covered commercial general aviation operating-liability scope. Exclude cargo, other liability lines, direct insurance and retrocession. Require separable scope where the treaty contains multiple lines. | `unsd-cpc3-aviation-reinsurance-2025`, `ca5-aviation-quota-share-2007` |
| `validate_claims` | realized claim work and timing | Check treaty role, actual task evidence and cutoff before assigning resources. Verify eligible intervals with no claims through active coverage and accepted reconciliation. Do not infer claim administration quantities, ordinary payment terms or a standard clause from the historical funding event. | `ca5-aviation-quota-share-2007`, `ghg-protocol-product-2011` |
| `validate_physical` | quantities and allocation | Reject finance-derived amounts, duplicate supplier resources and unmatched periods or locations. Leave completeness unresolved for unsupported material quantities, ranges or native exchange identities. Retain the source and reason for actual absence or exclusion. | `ghg-protocol-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional foreground inventory of one accepted general aviation operating-liability quota-share delivery interval |
| downstream_use | Model the resources of the assuming reinsurer and attributable suppliers within the declared service boundary |
| allowed_use | Compare the inventories of service deliveries with aligned portfolio scale, risk scope, quota, interval, reporting and physical inventory boundaries |
| excluded_use | Aircraft lifecycle assessment, financial or avoided emissions, insurance policy interpretation or a rating or legal opinion |
| required_metadata | Legal parties and roles, treaty and endorsements, eligible aviation operating-liability portfolio, gross quota, dates, accepted statement, cutoff, service sites and supply boundaries |
| required_quality_disclosure | Physical coverage, claims work status, data quality, exclusions, allocation drivers, supplier overlap and unresolved identities and quantities |
| update_trigger | Change in treaty line or parties, coverage scope, reporting or claim role, delivery site, supplier boundary or material allocation basis |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-aviation-reinsurance-2025 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, PDF pp. 387–388, group 714 and subclasses 71432, 71433 and 71435](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=388) | Establishes class boundaries for assuming aviation-policy risk and the neighboring freight and general liability lines. |
| ca5-aviation-quota-share-2007 | literature | [US Court of Appeals for the Fifth Circuit, No. 05-11118, filed 28 June 2007, pp. 1–3 and footnote 3](https://www.ca5.uscourts.gov/opinions/unpub/05/05-11118.0.wpd.pdf#page=2) | Identifies Ranger, Employers Reinsurance and the 1 October 1994 treaty, the underlying commercial aviation business, distinct direct claims roles and Article 13 funding. Page 1 states the limited precedential status. The record supplies no complete schedules, accepted study interval or resource inventory. |
| ghg-protocol-product-2011 | standard | [WRI and WBCSD Product Life Cycle Accounting and Reporting Standard, 2011, chapters 6–10](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Supports service scope, attributable process boundaries, data quality, allocation and uncertainty disclosure. |
