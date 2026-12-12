---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.health-insurance-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Initial coverage interval for fully insured employer group dental insurance

## 1. Scope and Applicability

This PCR covers one completed and reconciled initial coverage interval under an issued standalone employer group dental-expense policy. One direct insurer assumes the covered risk for an actually enrolled group of employees and eligible enrolled dependants. Identify the employer as policyholder, distinguish authorised administering parties and verify the carrier's own risk acceptance and the group's active coverage. This is a narrower part of CPC 3.0 subclass 71322, which expressly includes underwriting protection for dental expenses. [Sources `unsd-cpc3-dental-insurance`, `dunn-dental-adoption-2022`, `delta-wi-statutory-2023`]

Dunn County's November 15, 2022 proceedings record the adoption of Resolution 58 on its 2023 dental benefit arrangements. The related October staff report recommends Delta Dental's fully insured options. The 2022 proceedings PDF is marked draft on the cover, and the January 18, 2023 proceedings record approval of the November minutes. The October 16, 2024 and October 15, 2025 official proceedings each confirm actual fully insured dental coverage through Delta Dental of Wisconsin starting January 1, 2023, and the county's past contributions toward elected plans. Their prospective renewal material is separate from evidence of initial cover. Delta Dental of Wisconsin, Inc.'s 2023 statutory financial statements distinguish its own dental underwriting from administration-only business in which the group retains claims risk. [Sources `dunn-dental-adoption-2022`, `dunn-dental-staff-2022`, `dunn-minutes-approval-2023`, `dunn-dental-performance-2024`, `dunn-dental-performance-2025`, `delta-wi-statutory-2023`]

Public records establish the actual risk-bearing route and inception. They do not supply a matched executed agreement, exact observed first-term boundary, plan-specific group counts, or final closure for a studied cohort. Establish each from the actual policy, restricted aggregate enrollment, risk-in-force and close records. Distinguish separate policies and groups by their actual signed and administered scope. [Sources `dunn-dental-adoption-2022`, `dunn-dental-performance-2024`, `dunn-dental-performance-2025`]

Exclude direct dental care, medical and vision plans, accident-only coverage, self-insured or administration-only benefits, separately sold group distribution or brokerage and reinsurance. Include eligible enrollment processing, risk administration and any separately documented claim handling for this insured interval. The inventory has no treatment procedures, benefit design, individual clinical details or premiums as physical quantities. [Sources `unsd-cpc3-dental-insurance`, `dunn-dental-performance-2024`, `delta-wi-statutory-2023`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.health-insurance-services |
| classification_refs | CPC 3.0 71322, narrower |
| covered_products | Actual accepted and reconciled initial period of fully insured standalone dental-expense cover for one enrolled employer group |
| excluded_products | Dental treatment, medical or vision cover, accident-only cover, self-funded administration, standalone distribution and reinsurance, and unobserved future or renewal periods |
| representative_product | A completed initial interval for a carrier-risk group dental policy with documented enrolled coverage and employer and issuer reconciliation |
| production_route | Confirm separate dental policy and risk acceptance → enrol and activate the covered group → maintain coverage and process relevant records → reconcile initial interval and claim status at cutoff |
| market_state | Actual elapsed coverage for an enrolled group with a documented initial period close and transparent claim observation status |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver a reconciled initial coverage interval of fully insured employer group dental-expense protection |
| How much | One initial interval per unique policy, employer, insurer and enrolled group key |
| How well | Match issued policy, carrier risk acceptance, actual group activation and active eligibility during the observed interval to employer and insurer close records under the same key |
| How long or cycle | Include attributable setup and enrollment, actual initial coverage and the related period close. Declare effective dates, the completed observation interval and the time zone and cutoffs for insurance activity and claim work. Record later qualifying claim work separately against the same interval. |
| reference_flow_link | `reconciled_initial_dental_interval` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Reconciled initial coverage interval of fully insured employer group dental insurance |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | pseudonymous policy and covered group key; role of insurer and employer; standalone dental scope and assumption of risk; aggregate enrolled coverage and changes; effective dates and time zone; observed initial interval and reconciliation; claim observation cutoff and known status; role and operating regions of included participants; allocation and supplier coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_initial_dental_interval` | reconciled_initial_dental_interval | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use cp_dental_cover to count one elapsed and reconciled initial interval for the accepted policy and group. An evidenced shorter initial reporting interval can qualify if the parties' records define, match and close its actual boundary. Do not annualise or count its unobserved remainder. Enrollment changes, people, claims, billing entries, renewed contracts and overlapping periods do not add units to the initial interval. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified employer group with a standalone dental-expense policy route and known insurer responsible for the risk |
| starting_condition_role | foreground_start |
| product_classification_scope | Initial risk acceptance, activation and actual group dental protection through the first observed, reconciled coverage interval |
| recursive_input_rule | Keep the insurer, employer and supporting suppliers' shares of the same delivery under one output. Exclude distinct group distribution, primary treatment, other benefits and onward reinsurance. Include incremental employer and supplier work only once. |
| upstream_dataset_requirement | Match actual supply, equipment manufacture, hosted systems, externally supplied claim document review and other material resources to unit, location, time and upstream scope. Confirm and reconcile supplier boundaries. |
| disclosure | State policy and group key, actual enrollment scope and changes, role of risk bearer, interval, close, claim status and observation cutoff, provider workload, supplier boundaries, omissions and uncertainty. Preserve individual and commercial confidentiality. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_activate_group` | insured_dental_interval | Include attributable policy setup and underwriting, verification of accepted employer coverage, activation and scoped enrollment processing for the policy and actual group. Include only the employer's incremental work to confirm enrollment and initial cover. Exclude broad employee onboarding, unrelated offers and benefit distribution, and employer self-funding. | `dunn-dental-adoption-2022` `dunn-dental-performance-2024` `delta-wi-statutory-2023` `ghgp-product-standard` |
| `boundary_active_cover` | insured_dental_interval | Include actual administration of active cover, evidenced enrollment and policy changes, interval reconciliation and accepted close. Isolate any later renewal and overlapping coverage under their respective records. Record breaks and changes without assigning work or coverage to periods that have yet to occur. | `dunn-dental-performance-2024` `dunn-dental-performance-2025` `ghgp-product-standard` |
| `boundary_claim_activity` | insured_dental_interval | Include only recorded administrative work on claims matched to this policy, enrolled group and covered interval. State the observation cutoff and any verified file status. A zero-claim interval can qualify when the records corroborate no matched claims observed at cutoff. Report open and unresolved cases separately and do not infer their absence or final closure from an absence of payments. Record any later qualifying work once against the same coverage key with separate actual observation dates. Exclude clinical care and separately supplied administration-only services. | `delta-wi-statutory-2023` `dunn-dental-performance-2025` `ghgp-product-standard` |
| `boundary_resources` | insured_dental_interval | Include attributable offices, equipment, purchased infrastructure and other physical activities of the parties providing the covered service. Screen data storage and communication, consumables, travel, waste and direct releases and add material exchanges separately. Premiums, contributions, reserves and claim transfers are documentary evidence with no physical exchange quantities. | `itu-ict-lca-2024` `ghgp-product-standard` `delta-wi-statutory-2023` |

## 6. Process Inventory Structure

Record risk setup and enrollment, in-force administration and close, and qualifying claim workload as different stages of one coverage service. Attribute measured resources by actor and stage. Screen hosted and in-house resources, additional equipment, network traffic, clerical materials, travel, waste and direct releases as appropriate, and reconcile supplier scope. A verified absence of claims leaves the risk protection, group enrollment and interval administration in scope. Use aggregate work records and retain sensitive enrollment and claim records with their responsible custodian.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| insured_dental_interval | Provide and reconcile the initial insured group dental interval | required | Issued independent carrier-risk policy, actual enrolled coverage over an observed initial interval and matching close with claim status | foreground_production | per declared reference flow |

### Process: Provide and reconcile the initial insured group dental interval (`insured_dental_interval`)

#### Inputs

##### Product flows

###### Electricity used for insurance service work (`dental_office_electricity`)

Use for attributable worksite and self-operated system grid electricity. Match actual supply and meter scope. Exclude electricity already covered by a linked provider inventory.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable electricity from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Laptop manufacture share (`dental_laptop_manufacture`)

Use when the covered work uses a laptop and its manufacture is outside a supplied inventory. Match the actual device and keep operating electricity in its own supply exchange. Model other device types separately when material.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable laptop manufacturing share from cp_laptop.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_laptop`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Hosted enrollment and coverage workspace (`dental_hosted_workspace`)

Use when a supplied workspace for covered work has a matched supplier inventory per workspace-month. Verify hardware, electricity, storage and networking coverage. Account for separately provided material components using their actual compatible reference units.

- Selected flow: Hosted group dental insurance administration workspace service
- Flow property / unit: Workspace service time / workspace-month
- Amount rule: Attributable hosted service time from cp_hosting.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hosting`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Outsourced insurance claim-document review (`dental_document_review`)

Use only where the insurance supplier separately sources documentary review for matched insured claims and the supplier inventory uses a reviewer-hour scope. Confirm actual work and coverage. Exclude dental treatment, unrelated cases and standalone administration for other risk arrangements.

- Selected flow: Dental insurance claim document review service
- Flow property / unit: Reviewer service time / reviewer-hour
- Amount rule: Attributable documented review time from cp_review.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_review`
- Sources: `delta-wi-statutory-2023` `ghgp-product-standard`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Reconciled initial insured group dental interval (`reconciled_initial_dental_interval`)

Require policy issuance and attachment, actual covered enrollment and matching closed observation records for the initial interval. Claim occurrence or payment is unnecessary where the covered interval and claim observation status are verified.

- Selected flow: Reconciled initial coverage interval of fully insured employer group dental insurance
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_dental_cover`
- Sources: `dunn-dental-adoption-2022` `dunn-dental-performance-2024` `dunn-dental-performance-2025` `delta-wi-statutory-2023`

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `separate_work_by_policy` | insured_dental_interval | Subdivide documented work by policy, elapsed calendar window, covered group, actor and stage. Attribute only the covered incremental share of procurement setup and enrollment. Distinguish claims work, support for other products, unrelated staff benefits and renewal work. Count one accepted service across all parties. | `ghgp-product-standard` `dunn-dental-performance-2024` `delta-wi-statutory-2023` |
| `allocate_shared_resources` | insured_dental_interval | Use a documented driver for the same shared resource and period, for example occupied work time for associated office loads or matched compute workload for shared hosting. Include each shared component only once and require reconciled positive totals for allocation. Enrollment quantities and closed claims describe workload scope. Verify a physical relationship before using activity counts as drivers. Do not allocate from premiums, transfers or covered expenditure. | `ghgp-product-standard` `itu-ict-lca-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_dental_cover | insured_dental_interval | reconciled_initial_dental_interval | Restricted issued contract, aggregate eligibility and coverage data, and paired closure evidence | pseudonymous group and policy key, insurer and employer roles, dental-only scope, policy and actual attachment dates, initial observed interval, aggregate effective enrollments and changes, reconciled plan and period statements, receipt and close date, claim status and cutoff | Match employer and carrier records for one issued risk-bearing group policy. Reconcile active enrolled coverage and any timing differences against the contractual and actual observed interval and matched close. Verify reported claim status without exporting individual records. | Item(s) | each initial interval and coverage or documented status change | attributable setup to interval close and separate claim cutoff | carrier, employer group and documented supporting providers | per declared reference flow | restricted evidence of issued risk assumption and effective roster and billing/status reconciliation |
| cp_electricity | insured_dental_interval | dental_office_electricity | Meter data, activity and supplier boundary records | site, supply, metering interval, measured kWh or operating-state power and time, stage, site or system driver and positive total, provider overlap | Match energy and work stage by site. Use compatible measured power and logged times when needed. Reconcile premises and endpoint meters and already supplied electricity before allocation. | kWh | per site or metered activity interval | covered work through disclosed cutoffs | work sites and self-operated systems of included actors | per declared reference flow | meter or measured-state record and matched site and workload coverage |
| cp_laptop | insured_dental_interval | dental_laptop_manufacture | Equipment and usage register and manufacturing inventory | model, site, covered and total use, substantiated lifetime-use basis and upstream manufacturing coverage | Link task usage to the actual device and assign the documented share of manufacture using equipment lifetime use. Keep operating electricity and separate equipment types distinct. | Item(s) | per asset and work interval | covered use through relevant close or claim cutoff | sites where covered devices are used | per declared reference flow | traceable asset, use and lifetime quantities with matched manufacture coverage |
| cp_hosting | insured_dental_interval | dental_hosted_workspace | Provider inventory and service workload records | actual workspace, provider geography, interval and service unit, covered and total component load, hardware, operational energy and network coverage | Match covered use to the supplier's declared workspace boundary and reporting interval. Reconcile overlap with equipment, other ICT services and internal operations. | workspace-month | each supplier interval | actual covered service use through applicable cutoffs | hosting region and covered workspace | per declared reference flow | unit match, component coverage and measured workload allocation |
| cp_review | insured_dental_interval | dental_document_review | Delegated review work order, aggregate completed activity and supplier inventory | pseudonymous matched work locator, task scope, stage and dates, observed time, provided site or region, supplier unit and coverage, overlap | Match review time to recorded work for the selected interval and actual service scope. Verify aggregate time and confirm that billed or bundled infrastructure is not duplicated. Do not collect treatment or individual details for this inventory. | reviewer-hour | each attributed task or provider reporting interval | actual qualifying work through claim cutoff | actual external review service geography | per declared reference flow | reconciled task and time evidence and matched supplier coverage |

### Calculation Rules

| rule_id | applies_to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- |
| `reconcile_covered_interval` | reconciled_initial_dental_interval | Count one unique initial interval when policy and risk acceptance, actual eligible enrolled coverage, elapsed dates and documented close match. Keep claim status and activity observation separate. Treat future, renewed or overlapping portions outside the accepted initial interval as distinct records and do not use them as initial output. | cp_dental_cover | accepted group dental coverage interval count in Item(s) | `dunn-dental-adoption-2022` `dunn-dental-performance-2024` `dunn-dental-performance-2025` `delta-wi-statutory-2023` |
| `attribute_stage_resources` | dental_office_electricity, dental_laptop_manufacture, dental_hosted_workspace, dental_document_review | Add direct quantities to the nonoverlapping shared amounts multiplied by the matched covered driver divided by its positive reconciled total for the same scope and interval. Use documented equipment lifetime shares. Keep actual enrollment, risk administration and matched claims activity distinct. | cp_electricity, cp_laptop, cp_hosting, cp_review, covered and total activity | attributable quantity by exchange and stage | `itu-ict-lca-2024` `ghgp-product-standard` |
| `normalize_coverage` | all inventory rows | For one initial interval use each attributed quantity. If reporting a comparable cohort, sum each like exchange and divide by its positive count of unique accepted initial intervals. Report comparable elapsed periods and claim observation windows or show the matched claims workload separately against the same output denominator. | cp_dental_cover, attributable quantities and declared comparison scope | amount per declared reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_effective_cover` | reconciled_initial_dental_interval | Verify independent carrier risk, aggregate covered enrollment, contract and interval close from matched records. Report observed, incomplete and verified absent claims statuses distinctly. Keep participant and third-party health information in protected source systems. | cp_dental_cover and restricted policy, issuer status and employer reconciliation evidence |
| `quality_resource_coverage` | all inventory rows | Match material activities, place, time, numerator unit and supplier boundaries. Distinguish evidenced absence, justified exclusion and unavailable evidence. Material data gaps or duplicate supplier coverage prevent a complete inventory claim. | primary activity records, upstream inventories and coverage and allocation evidence |
| `quality_comparability` | insured_dental_interval | Compare like in-force periods, enrolled group scope, enrollment and administration workload, claim observation cutoff, operating methods and provider coverage. Preserve partial-period and unresolved observations explicitly. | scope and dates, aggregate activity metadata and supplier documentation |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_insurance_scope` | insured_dental_interval | Require a standalone employer dental-expense policy with direct carrier risk and a genuinely enrolled group. Reject medical, vision and accident-only cover, direct care, reinsurance and self-funded employer administration or distribution as output. | `unsd-cpc3-dental-insurance` `dunn-dental-performance-2024` `delta-wi-statutory-2023` |
| `validate_initial_interval` | reconciled_initial_dental_interval | Require exactly 1 Item(s), supported elapsed initial coverage, matching enrollment and period close, and documented cutoff and claim status. Reject proposals, unsigned or inactive policies, empty enrollment, overlapping periods, pending interval reconciliation and unsupported assertions of zero claims. Do not require a claim payment to establish coverage. | `dunn-dental-adoption-2022` `dunn-dental-performance-2024` `dunn-dental-performance-2025` |
| `validate_physical_inventory` | all inventory rows | Verify documented physical numerator units, positive accepted interval denominator, and consistent actor, stage, period and supplier boundaries. Reject duplicate resources, monetary proxies and clinical treatment inputs. Report unresolved material amounts and exclusions. | `itu-ict-lca-2024` `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Initial coverage interval service inventory for fully insured employer group dental-expense coverage |
| downstream_use | background_dataset |
| allowed_use | Model a comparable issued dental insurance service with separately evidenced initial coverage and aligned group, period, workload and supplier scope |
| excluded_use | Clinical care or outcome, benefit or premium interpretation, insurer selection, self-funded administration, other risk classes, reinsurance or individual health information |
| required_metadata | Reference qualifiers, role and product scope, observed enrollment and coverage, attachment and close, claim cutoff, workload and upstream coverage, allocation evidence |
| required_quality_disclosure | Unverified physical quantities, differences in scope and observation windows, incomplete claim stages, supplier or allocation limits and any material exclusions |
| update_trigger | Change in risk bearer, insured group or policy scope, enrollment or administration process, claim cutoff or material resource and supplier coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-dental-insurance | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, subclass 71322 p. 385. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=385 | Dental expense protection as underwriting services under health insurance. |
| dunn-dental-staff-2022 | literature | Dunn County Administration, 2023 Dental Insurance staff report, 19 October 2022, packet PDF pp. 43–45, particularly the recommendation. https://dunncountywi.gov/vertical/sites/%7B97C2FC1A-69D7-4F5C-BA23-79B5C833BED5%7D/uploads/Binder1%285%29.pdf#page=45 | Contemporaneous proposal to use Delta Dental as fully insured carrier. Does not establish issued terms, enrollment or activity. |
| dunn-dental-adoption-2022 | literature | Dunn County Board of Supervisors, November 15, 2022 proceedings, Resolution 58, PDF pp. 12–13. https://dunncountywi.gov/vertical/sites/%7B97C2FC1A-69D7-4F5C-BA23-79B5C833BED5%7D/uploads/2._OFFICIAL_PROCEEDINGS-_November_15_2022.pdf#page=12 | Recorded adoption of 2023 dental arrangements and authority to implement. Cover marked draft, with subsequent minutes approval recorded. |
| dunn-minutes-approval-2023 | literature | Dunn County Board of Supervisors, January 18, 2023 proceedings in February 15 packet, PDF p. 3, Approval of the Minutes. https://dunncountywi.gov/vertical/sites/%7B97C2FC1A-69D7-4F5C-BA23-79B5C833BED5%7D/uploads/County_Board_Packet_2.15.23.pdf#page=3 | Corroborates the vote approving the November 15, 2022 minutes. |
| dunn-dental-performance-2024 | literature | Dunn County Board of Supervisors, October 16, 2024 official proceedings, PDF p. 14, dental insurance background. https://dunncountywi.gov/vertical/sites/%7B97C2FC1A-69D7-4F5C-BA23-79B5C833BED5%7D/uploads/02._OFFICIAL_PROCEEDINGS-_Oct_16_2024.pdf#page=14 | Actual fully insured dental coverage through Delta Dental of Wisconsin from January 1, 2023 and prior employer premium contributions. The 2025 renewal is separately described. |
| dunn-dental-performance-2025 | literature | Dunn County Board of Supervisors, October 15, 2025 official proceedings, PDF p. 15, dental insurance background. https://dunncountywi.gov/vertical/sites/%7B97C2FC1A-69D7-4F5C-BA23-79B5C833BED5%7D/uploads/04._OFFICIAL_PROCEEDINGS-October_15_2025.pdf#page=15 | Again confirms the actual coverage, issuer and previously elected-plan contribution, distinct from prospective 2026 renewal arrangements. |
| delta-wi-statutory-2023 | literature | Delta Dental of Wisconsin, Inc., statutory financial statements for December 31, 2023 and 2022, Note 1, PDF p. 10, filed with Wisconsin OCI. https://oci.wi.gov/Documents/Companies/AcqDDWIFinSttmntsDDWI2023.pdf#page=10 | Insurer's legal identity and distinction between dental risk it writes and administration-only plans whose groups retain risk. No Dunn roster or interval close. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional unit, boundary, primary resource data and allocation by subdivision and physical relationships. No case-specific quantities or factors. |
| itu-ict-lca-2024 | standard | ITU-T L.1410 (11/2024), Part I, section 7 and Annex E. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Operational electricity and ICT equipment, shared services and supplier coverage. No case-specific quantities or factors. |
