---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-services-auxiliary-to-insurance-and-pensions
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Issuance of an accepted annual pension benefit statement

## 1. Scope and Applicability

This PCR covers the commissioned administrative service that checks, produces and issues one standard annual pension benefit statement to an eligible existing member of a defined benefit scheme, with the client fund's acceptance for the applicable period. Distinguish the fund and administering authority, commissioned delivery organisation, actual performing and supporting providers, and covered member role by the actual mandate and release evidence. CPC 3.0 subclass 71690 includes pension fund administration. This PCR covers the narrower annual statement issuance service. [Sources `unsd-cpc3-pension-admin` `hf-statement-issuance-2025` `hf-admin-contract-chain-2025` `havering-statement-2025`]

The Hammersmith & Fulham Pension Fund's September 2025 administration update records actual annual benefit statements issued by its operating administrator LPPA and identifies exceptions at reporting. The same update identifies Hammersmith & Fulham Council as administering authority, its contract with Lancashire County Council and Lancashire's subcontract with Local Pensions Partnership Limited. The fund's separate 2024/25 annual report documents the monitored administrative arrangement for that reporting period. Havering's December 2025 board record separately confirms actual LPPA issuance to active and deferred members and distinguishes statement work from fund valuation and tax-related pension saving statements. LPFA's 2019/20 reporting records another actual contracted administration programme and describes electronic and postal channels. Keep the funds, periods and evidence separate. [Sources `hf-statement-issuance-2025` `hf-admin-contract-chain-2025` `hf-pension-annual-2025` `havering-statement-2025` `lpfa-annual-2020`]

Public aggregates establish actual service delivery at fund level. For a selected statement, obtain de-identified linkage to the eligible member and reporting period, client acceptance and a confirmed issuance event through the applicable channel. Confirm member receipt separately where it is documented or required by the agreed scope. Public aggregates supply neither individual receipt nor physical activity quantities. [Sources `hf-statement-issuance-2025` `havering-statement-2025` `lpfa-annual-2020`]

Exclude independent actuarial work (71630), investment or asset management (71640), group pension underwriting (71313), entitlement payments or contribution handling, tax reports, individual advice, and independent software, printing or postal services sold as the final output. Include linked outsourced activities only as inputs to issuance when attributable and free from overlap. [Sources `unsd-cpc3-pension-admin` `havering-statement-2025` `lpfa-annual-2020` `ghgp-product-standard`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-services-auxiliary-to-insurance-and-pensions |
| classification_refs | CPC 3.0 71690, narrower |
| covered_products | One eligible existing member's standard defined benefit annual statement administratively verified, issued and accepted by the commissioning fund |
| excluded_products | New enrollment, pension calculation advice, actuarial valuations, fund investments, underwriting, benefit or contribution payments, tax reporting, standalone print or software and future or failed issues |
| representative_product | One annual statement issued for an accepted member-period under a commissioned administration mandate and supported by channel and reconciliation records |
| production_route | Receive authorised annual statement work → check applicable input and version → produce and issue through the agreed channel → reconcile status and qualifying exceptions |
| market_state | Actual release to the eligible recipient through a confirmed channel, matched to fund acceptance and period and reconciled at the observation cutoff |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Issue one accepted standard annual defined benefit statement for an eligible existing member |
| How much | One administrative output for the same scheme, member and reporting period |
| How well | Match scope acceptance to the applied member status, correct period, accepted statement version, eligible electronic publication or postal dispatch and reconciled status |
| How long or cycle | From receipt of the commissioned statement work for the observed reporting period to confirmed issuance and status reconciliation at the declared cutoff. Record issue and observed exception dates. |
| reference_flow_link | `accepted_issued_annual_statement` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted issued annual pension benefit statement service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | pseudonymous scheme and member-period linkage; confirmed eligibility and observed status; contracted service and performing roles; accepted version and correct period; actual release channel and issue evidence; reconciliation cutoff and exception status; geographic and supplier boundaries; scope of member receipt evidence |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_issued_statement` | accepted_issued_annual_statement | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one unique accepted issued statement for the eligible scheme, member and reporting period using cp_issue. Link corrections, resends, multiple channels and changes of recorded member status to that same unit. Hold pending, misdirected, rejected and unresolved returned cases outside the completed count. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The independently commissioned administrator has accepted authorised work for the existing scheme's annual statement cycle |
| starting_condition_role | foreground_start |
| product_classification_scope | Accepted annual statement verification, release and reconciliation for an actual eligible existing defined benefit scheme member |
| recursive_input_rule | Account once for the attributable administrative and delegated activities that support the same issue. Identify the client, contracting parties, operators and suppliers before attributing activity. Keep external activities as inputs where material and avoid double counting. |
| upstream_dataset_requirement | Match electricity, devices, ICT service, printing, paper, packaging and postal inventories to the actual channel, technology, units, intervals and operating geography. Verify component and supplier boundaries. |
| disclosure | State eligible group and reporting period, the acceptance criterion, actual channel, issue and exception status, receipt evidence, resource and supplier scope and material gaps. Protect all underlying member records. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_verify_statement` | issue_annual_pension_statement | Include attributable review of approved inputs, use of accepted statement version, production runs, issue-specific checks and commissioning-client acceptance. Retain only aggregate activity and protected de-identified record linkage. Keep routine general data maintenance, new enrollment, standalone actuarial work and advice outside. | `hf-statement-issuance-2025` `hf-admin-contract-chain-2025` `havering-statement-2025` `ghgp-product-standard` |
| `boundary_actual_channel` | issue_annual_pension_statement | Include actual qualifying portal release or postal handoff and linked issue work. Electronic issue requires evidenced availability to the intended eligible recipient and any notification required by the study's mandate. Postal issue requires evidenced carrier dispatch through the agreed route and no unresolved failed or returned status at cutoff. Verify actual recipient receipt separately where required. Treat copy, correction and resend events as work for the same statement. | `hf-statement-issuance-2025` `havering-statement-2025` `lpfa-annual-2020` |
| `boundary_exceptions` | issue_annual_pension_statement | Include attributable correction and exception work needed for the accepted version through the declared cutoff. Keep unresolved or unsuccessful work distinct, disclose its treatment and allocate shared resources over the full applicable pool. Exclude post-release member use or unrelated later administration. | `hf-statement-issuance-2025` `havering-statement-2025` `ghgp-product-standard` |
| `boundary_material_resources` | issue_annual_pension_statement | Include attributable worksites, equipment, hosting and actual channel resources. Screen internal and external paper, printing supplies, packaging, data transmission, transport, waste and direct releases. Retain genuinely material missing quantities as gaps. Pension balances, contributions, benefits and fees are documentary context only. | `itu-ict-lca-2024` `ghgp-product-standard` |

## 6. Process Inventory Structure

Account separately for evidence review, batch generation, channel release and exception work. Assign attributable resources by actual actor and stage. Record electronic and paper paths separately or disclose actual mix and shared scope. Use aggregate or de-identified activity logs only. Screen all material inputs, waste and releases and connect compatible provider inventories without double counting.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| issue_annual_pension_statement | Validate and issue an accepted annual pension benefit statement | required | Actual commissioned annual issue with eligible member and period, client acceptance and a verified release event | foreground_production | per declared reference flow |

### Process: Validate and issue an accepted annual pension benefit statement (`issue_annual_pension_statement`)

#### Inputs

##### Product flows

###### Grid electricity for statement work (`statement_office_electricity`)

Match worksite and own-operated equipment electricity to actual statement work and verified supply. Reconcile nested meters and purchased ICT coverage.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured electricity from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Laptop manufacturing share (`statement_laptop_manufacture`)

Include a share of manufacture for the actual device used where supplier inventories do not already cover it. Separate device operation and other material device types.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable laptop manufacturing share from cp_device.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_device`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Hosted computing for statement production or release (`statement_hosted_processing`)

Use where an external computing service has a matched inventory per instance-hour for its actual configuration. Verify hardware, processing electricity, storage and networking coverage. Screen separately supplied material infrastructure in compatible units.

- Selected flow: Hosted statement processing service
- Flow property / unit: Configured computing instance time / instance-hour
- Amount rule: Attributable configured instance-hours from cp_host.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_host`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Purchased paper statement printing (`statement_printed_impression`)

Use where actual external print production has a matching inventory per printed side on the actual stock and configuration. Determine whether paper, marking supplies and finishing are included. Add independently supplied materials only where material and outside that scope.

- Selected flow: Externally printed statement impression service
- Flow property / unit: Count of printed sides / impression
- Amount rule: Direct impressions and attributed shared impressions from cp_print.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_print`
- Sources: `lpfa-annual-2020` `ghgp-product-standard`

###### Purchased postal dispatch for a paper statement (`statement_postal_dispatch`)

Use where actual carrier dispatch has a compatible inventory per consignment for the service, geography and mass class. Verify packaging and carrier coverage. Keep correspondence unrelated to the accepted annual statement and duplicate transport legs outside.

- Selected flow: Postal delivery service for one statement consignment
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual attributable consignment quantity from cp_post.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_post`
- Sources: `lpfa-annual-2020` `ghgp-product-standard`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted annual pension statement issued (`accepted_issued_annual_statement`)

Count one accepted issue supported by de-identified eligibility, period, acceptance and actual qualifying channel evidence. Record copies and successful replacement versions under the same unique scheme member and period key.

- Selected flow: Accepted issued annual pension benefit statement service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_issue`
- Sources: `unsd-cpc3-pension-admin` `hf-statement-issuance-2025` `hf-admin-contract-chain-2025` `havering-statement-2025`

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `subdivide_statement_work` | issue_annual_pension_statement | Separate work by fund, eligible period, actual issue route, actor and stage. Assign directly attributable validation, generation, dispatch and corrections before allocating shared loads. Include each subcontracted activity once and retain actual work on unsuccessful issues separately. | `hf-statement-issuance-2025` `hf-admin-contract-chain-2025` `ghgp-product-standard` |
| `allocate_statement_resources` | issue_annual_pension_statement | Use a documented physical driver for the same resource and period, such as occupied work time for associated premises, measured compute workload for hosting or compatible printed-side and postal load measures. Use complete positive measured pools and verify each covered quantity is within its total. Member populations and benefit or account values are not resource measures. Eligible accepted count is the output denominator only. | `itu-ict-lca-2024` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_issue | issue_annual_pension_statement | accepted_issued_annual_statement | Restricted mandate, validation and issue-status attestations | pseudonymous scheme and member-period linkage, observed eligibility and role, accepted version and client scope, reported channel, actual release status and date, required notices or dispatch proof, correction and return status, receipt evidence and cutoff | Match accepted scope, version, eligibility and reporting period to the actual electronic release or carrier handoff. Verify issue exceptions and deduplicate all related versions and channels in the custodians' authoritative records. Capture only de-identified status. | Item(s) | each issue or status change | commissioned statement work through reconciled cutoff | commissioning authority and actual performing parties | per declared reference flow | protected linkage to client acceptance, source validation notes and actual channel release or handoff |
| cp_electricity | issue_annual_pension_statement | statement_office_electricity | Meter and workload logs | metered kWh or measured power and elapsed use, meter scope and period, supply location, task stage and covered and total workload, provider coverage | Match metered amounts or documented power-time quantities to commissioned work at each site. Reconcile meter overlap and purchased supply before attributing shared energy. | kWh | each site and meter interval | scoped validation, production and release work through cutoff | actual office and self-operated ICT | per declared reference flow | matched meter or power and time records with supplier boundaries |
| cp_device | issue_annual_pension_statement | statement_laptop_manufacture | Asset use and matched equipment inventory | device type, actual location, scoped use and supported lifetime use, manufacturing boundary | Link work to the actual device. Apply the share of measured or documented lifetime use for the matched manufacturing dataset. Model operation separately. | Item(s) | each relevant device and interval | device use for covered stages | observed device use sites | per declared reference flow | matched asset, use and lifetime evidence and manufacturing scope |
| cp_host | issue_annual_pension_statement | statement_hosted_processing | Provider usage logs and compatible resource inventory | actual configuration, region, operating period, used instance-hours, covered and total workload if shared, hardware energy storage and transmission scope | Match actual provider activity and configuration to the exact unit and coverage of the compatible service inventory. Allocate measured shared use and remove overlaps with separately provided resources. | instance-hour | each covered batch or provider interval | actual processing for in-scope validation, generation or release | known provider region and infrastructure | per declared reference flow | configuration and measured usage match, coverage and geographic evidence |
| cp_print | issue_annual_pension_statement | statement_printed_impression | Print production records and supplier inventory | actual printed-side counts, stock and print configuration, failed output and reprint scope, reported site and included materials, covered and total batch use | Match stage and attributable impressions to actual job and provider unit. Distinguish documented attributable reprints and waste. Record materials and finishing supplied under the same inventory and any additional nonoverlapping inputs. | impression | each print job or compatible run | actual production for covered postal route | actual print supplier and site | per declared reference flow | verified compatible impression measurements, media class and scope |
| cp_post | issue_annual_pension_statement | statement_postal_dispatch | De-identified dispatch and carrier burden records | actual count or measured part of a consignment, route and mass class, mode and status, supplier location and included transport and packaging, shared-load evidence | Match accepted statement handoff to actual purchased transport and compatible carrier inventory. Identify return and resend quantities attributable to the same accepted result, and resolve packaging and shared legs using recorded scope. Keep recipient addresses in source systems. | Item(s) | each carrier handoff and reporting interval | actual in-scope dispatch and linked handling through cutoff | actual carrier service and route class | per declared reference flow | dispatch or carrier records and matched service, route and package scope |

### Calculation Rules

| rule_id | applies_to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `confirm_unique_statement` | accepted_issued_annual_statement | Count one when eligible member, correct reporting period and accepted version align with confirmed actual issuance and reconciled status at cutoff. Count a qualifying replacement once under that same key. Exclude unissued, proposed or unresolved cases. | cp_issue | number of unique accepted issued statements in Item(s) | `hf-statement-issuance-2025` `hf-admin-contract-chain-2025` `havering-statement-2025` |
| `attribute_statement_resources` | all input rows | Add compatible observed direct quantities and nonoverlapping shared shares by stage and channel. Each shared share equals the measured pool quantity times its covered driver divided by the positive driver total of that same pool and period. For equipment manufacture use the evidenced share of lifetime use. | cp_electricity, cp_device, cp_host, cp_print, cp_post and measured driver records | attributable amount per compatible exchange and channel | `itu-ict-lca-2024` `ghgp-product-standard` |
| `normalize_statement_inventory` | all inventory rows | For one statement report each physical or purchased quantity per confirmed issue. For a comparable observed group, divide each sum of like nonoverlapping quantities by the positive number of unique accepted issued statements. Disclose actual channel mix and omit no material shared body of work without explanation. Separate unissued or unresolved status. | cp_issue and attributable quantities by channel and scope | quantity per declared reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_confirm_issued` | accepted_issued_annual_statement | Retain de-identified evidence of commissioning, eligibility, correct period, accepted version, actual qualifying channel and resolved status. Distinguish evidenced member receipt, absence of available receipt evidence and member receipt contract requirements. | cp_issue matched release or handoff evidence and client attestation |
| `quality_physical_inventory` | all inventory rows | Verify actual physical activity, numerator units, geography, observation window, provider coverage and no overlap. Distinguish documented absence, justified exclusion and unresolved measurements. Retain material quantity gaps explicitly. | matched activity logs, supplier inventories and allocation scope |
| `quality_compare_channels` | issue_annual_pension_statement | Compare equivalent mandate, administrative role, member-period scope, issue channel and acceptance and exception conditions. Report actual observed digital or postal mix, infrastructure variation and geographic differences where they influence physical models. | channel and period metadata, case status aggregates and operating records |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_delegated_statement` | issue_annual_pension_statement | Verify the delegated provider, fund client and relevant supporting-party roles against the mandate and actual administrative production. Exclude actuarial or investment work, benefit payouts, underwriting and separate print, software or delivery services as final output. | `unsd-cpc3-pension-admin` `hf-admin-contract-chain-2025` `havering-statement-2025` |
| `validate_release_count` | accepted_issued_annual_statement | Require one eligible and accepted issue in Item(s) with the right period, actual qualifying electronic or postal release and reconciled exceptions. Reject generated-only, pending, misdirected or unresolved returns and multiple records of the same accepted statement. Obtain member receipt evidence where the mandate requires it. | `hf-statement-issuance-2025` `havering-statement-2025` `lpfa-annual-2020` |
| `validate_statement_footprint` | all inventory rows | Verify physical and purchased-service units, positive unique output denominator, supplier and stage overlap and declared channel scope. Reject population counts as physical resource quantities and account balances, contributions and payments as exchanges or allocation drivers. | `itu-ict-lca-2024` `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Service inventory for one accepted annual pension statement issuance |
| downstream_use | background_dataset |
| allowed_use | Model observed, comparable defined benefit annual statement administration with evidenced mandate, issue route and acceptance |
| excluded_use | Benefit advice or payment, individual pension data use, actuarial or asset decisions, insurance underwriting or separate procurement services |
| required_metadata | Reference qualifiers, accepted issue and member-period scope, actual channels and parties, resource and time coverage, exception and allocation evidence |
| required_quality_disclosure | Missing measured quantities, unconfirmed status or receipt, channel and geography scope, supplier overlap and data gaps |
| update_trigger | Change in delegated scope, eligibility definition, statement or delivery route, acceptance status, supplier scope or material resource coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-pension-admin | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, subclass 71690, p. 393. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=393 | Administration of pension funds, with adjacent actuarial and fund management services on the same page. |
| hf-statement-issuance-2025 | literature | Hammersmith & Fulham Pension Fund Committee, Pension Administration Update, 9 September 2025, separate item PDF p. 3 paragraph 8, full pack p. 61. https://democracy.lbhf.gov.uk/documents/s132322/Administration%20Update%20090925%20FINAL.pdf#page=3 | LPPA's actual annual benefit statement issue to part of the fund member cohort and exceptions at the reporting cutoff. |
| hf-admin-contract-chain-2025 | literature | Same committee report, separate item PDF p. 2, Legal Implications. https://democracy.lbhf.gov.uk/documents/s132322/Administration%20Update%20090925%20FINAL.pdf#page=2 | Exact administering authority, principal contract and subcontract roles reported by the recipient fund. The operations report names LPPA separately. |
| hf-pension-annual-2025 | literature | Hammersmith & Fulham Pension Fund, Annual Report 2024/25, separate appendix PDF p. 40, Scheme Administration, full pack p. 109. https://democracy.lbhf.gov.uk/documents/s132802/Appendix%206%20Pension%20Fund%20Annual%20Report%202024-25.pdf#page=40 | Monitored commissioned delivery and annual statement reporting in a separate earlier reporting period. |
| havering-statement-2025 | literature | Havering Local Pension Board, 16 December 2025, public reports pack PDF p. 73, Pension Administration Strategy task 1.4.4. https://democracy.havering.gov.uk/documents/g8129/Public%20reports%20pack%2016th-Dec-2025%2016.00%20Local%20Pension%20Board.pdf?T=10#page=73 | Different commissioned fund and actual LPPA issue to active and deferred members. Adjacent tasks distinguish actuarial data and tax-related statements. |
| lpfa-annual-2020 | literature | London Pensions Fund Authority, Pension Fund Annual Report 2019/20, PDF pp. 10 and 114, fund administration and communications. https://www.lpfa.org.uk/download/LPFA%20Annual%20Report%202019-2020.pdf#page=10 and https://www.lpfa.org.uk/download/LPFA%20Annual%20Report%202019-2020.pdf#page=114 | Separate outsourced delivery actually issued annual statements. Documents distinct postal and electronic options as scope examples only. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Declared functional unit, activity boundary, direct subdivision and physically based allocation. No case-specific quantities. |
| itu-ict-lca-2024 | standard | ITU-T L.1410, November 2024, Part I, section 7 and Annex E. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT equipment and shared service boundary and electricity and infrastructure evidence. No case-specific quantities. |
