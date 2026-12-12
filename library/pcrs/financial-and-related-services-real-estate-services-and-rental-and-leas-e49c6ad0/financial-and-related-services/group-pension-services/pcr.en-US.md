---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.group-pension-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Group defined benefit pension buy-in coverage

## 1. Scope and Applicability

Apply this PCR to the ongoing operational delivery of a UK occupational defined benefit pension buy-in. A direct insurer provides a bulk annuity to the scheme trustees under a policy held as a scheme asset. The policy matches specified benefit obligations, including pensions already in payment and deferred pensions at placement. The insurer provides coverage and makes payments to the scheme under the contract. The trustees remain responsible for paying members. The reference covers one full, reconciled operating month of one separately identifiable policy tranche. Exclude personal pensions and individual annuities, buy-out that substitutes direct obligations to members, longevity-only swaps, reinsurance, brokerage and advice alone, standalone scheme administration, asset management and investment or financed impacts [unsd-cpc3-2025, tpr-db-options-2025].

Legal & General Assurance Society Limited announced on 27 May 2020 that it had completed a buy-in with the Trustees of the 3i Group Pension Plan covering a group of pensioners and a group of deferred members. Chair of Trustees Carol Woodley confirmed the transaction in the same announcement. This tranche followed separate pensioner buy-ins in 2017 and 2019. The 2020 tranche and its predecessors together insured the Plan's benefits, and the policies remained Plan assets. The 2021 audited accounts describe the May 2020 policy with cash flows matching the covered benefits' value and timing and report continuing defined benefit obligations and benefit payments. They identify conversion to individual annuities as a possible later buy-out. These records establish delivered group coverage and the parties' roles. The full-month cut-off and reconciliation requirements below are PCR modelling choices. Actual effective boundaries, benefit schedules, closure records and operational resource quantities must come from the study's own evidence [lg-3i-buy-in-2020, three-i-annual-2021].

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.group-pension-services |
| classification_refs | Narrower than CPC 3.0 71313 Group pension services, which covers underwriting of plans providing regular income to group members. This method covers the operational phase of trustee-held UK group defined benefit buy-ins placed for pensioner and deferred obligations. The classification excludes standalone portfolio management 71530, trust services 71541, pension fund management 71640 and pension fund administration 71690 [unsd-cpc3-2025]. |
| covered_products | Continued direct insurer coverage of a separately evidenced mixed-at-placement buy-in tranche and reconciliation of contractual payments and benefit obligations with scheme trustees. |
| excluded_products | Initial negotiation, pricing and origination, separate pensioner-only placements, personal pensions and direct individual annuities, buy-out, longevity-only swaps, reinsurance, brokerage alone, standalone trusteeship and member administration, investment management and financed impacts. |
| representative_product | One reconciled full calendar month for one trustee-held group buy-in tranche. |
| production_route | Maintain contract coverage and dated obligation states, process insurer-to-scheme amounts due and reconcile coverage, exception disposition and payment status. |
| market_state | Effective trustee-held buy-in in force throughout a closed and reconciled service month. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Operational coverage and contractual payment service by the direct insurer to scheme trustees for one UK group defined benefit buy-in tranche. |
| How much | One reconciled full calendar month of one separately identifiable trustee-held tranche. Count the insurer, scheme, tranche and service-month combination once across benefit states, corrections, benefit components and payment batches. |
| How well | Evidence an effective insurer-to-trustees policy and continuous coverage of the defined tranche. Reconcile opening and closing covered obligations by benefit state and insurer payments due against recorded settlement status, including a verified zero-due case when applicable. Count an item only after applicable due records and discrepancies are reconciled and both sides' evidence supports the closure. |
| How long or cycle | Full calendar month in the contract reporting time zone. Include identifiable late reconciliation or correction through the declared data cut-off for the original service month. Keep the contractual effective date, operating month, settlement, reconciliation and data cut-off dates distinct. |
| reference_flow_link | `reconciled_buy_in_month` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Reconciled group defined benefit pension buy-in tranche-month |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Insurer and scheme jurisdiction, trustee-held policy and pseudonymous tranche key, separately identified predecessor or overlapping tranches, effective and end or conversion boundaries, reporting month and time zone, due schedule and reconciliation evidence, opening and closing in-payment and deferred obligation counts, applicable dependant or survivor terms, permitted status changes and date evidence, covered cohort size and mix, work sites, technology and supplier coverage, data cut-off and late-work convention. |

One item is one reconciled tranche-month. The count property has the native reference unit Item(s). A covered person, obligation, benefit component, payment or monetary amount is a descriptor or control input for this service and is never another output item.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_closed_month | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one item per unique qualifying insurer, scheme, tranche and month key in cp_tranche_ledger. Keep partial coverage separate without converting it to a fraction of an item. |
| reconcile_states | coverage qualifiers | Obligation count by benefit state | count | Use the contract's stable covered obligation key. At each specified date record one state per obligation, distinguish deferred and in-payment, and reconcile dated additions, cessations, transitions and corrections. Where a person has multiple distinct covered obligations, explain the contract basis and prevent duplicates for any one obligation. A due-payment event and a state transition are independent records and neither adds an item. |
| preserve_resource_units | direct energy, compute and storage | Metered energy or workload activity | kWh, vCPU-hour or GiB-hour by exchange | Retain supplier definitions, period and measurement boundary. Multiply kWh by 3.6 only for conversion to MJ. Calculate binary capacity-time from occupied or reserved GiB and matched hours using the supplier's actual billing or metering basis, and document any decimal-to-binary conversion. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An executed and effective direct buy-in and verified opening schedule of insured obligations for one identifiable trustee-held tranche, at the start of a full operating calendar month. |
| starting_condition_role | The policy, opening schedule and predecessor-tranche reconciliation establish existing coverage and the period boundary. Origination and asset transfer belong to the preceding phase. |
| product_classification_scope | Insurer delivery of continuous UK group defined benefit buy-in coverage and related insurer-to-trustee payment and reconciliation for the defined tranche. |
| recursive_input_rule | Include a purchase only to the extent its measured or transparently attributed operation supports the insurer's coverage, payment controls or required records. Link a compatible supplier inventory for that component and exclude separately identifiable fund management, standalone trustee administration and reinsurance contracts. |
| upstream_dataset_requirement | Match each material electricity, hardware, hosting, storage, network, consumable, transport or treatment exchange to its measured technology, region, time and scope where it occurs. Review omitted exchanges and overlaps against supplier boundaries. |
| disclosure | State the phase, insured groups and role split, contract and reporting cut-offs, which obligations and processes are represented, closure and late correction treatment, and the attribution and evidence basis for data quality and any missing inventory. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| phase_cutoff | operating service | Start at the first included full month after coverage takes effect, including the effective month only if coverage is continuous for that entire month. End before a lapse, termination or conversion to direct member coverage interrupts full-month applicability. Maintain separate phase records for placement, partial months, transfer to buy-out and any post-termination run-off work. Attribute corrections for already counted coverage to the original month once. | lg-3i-buy-in-2020, three-i-annual-2021, tpr-db-options-2025 |
| insurer_delivery | insurer and trustees | Include insurer activities required to maintain covered obligations, apply dated in-scope changes, make contracted payments to the scheme and reconcile scope and settlement against trustee evidence. A deferred obligation can remain covered with no payment due. Use trustee evidence for the interface and exclude trustee member payroll and other independently supplied scheme operations. | lg-3i-buy-in-2020, three-i-annual-2021, tpr-db-options-2025 |
| financial_boundary | assets, risk and payments | Keep benefit schedules, cash settlements and timing, sponsor or trustee contributions, asset transfers, premiums, reserves and funding information as financial or control metadata. Exclude the underlying investment portfolio, ownership-related impacts, financed emissions, and separately provided asset management. Insurance cover cannot create a physical exchange, credit or allocation weight from monetary amounts. | three-i-annual-2021, tpr-db-options-2025, ec-pef-2021 |
| physical_support | insurer and supplier operations | Include attributable site energy, production and use of ICT, hosting, storage, communications, backup, security, required record retention and equipment retirement. Check site-specific cooling, fuel, heat, refrigerants, paper, transport and waste where actually present and material, with one row per observed exchange. Record owner, scope and time coverage of each source and prevent duplication of provider-included facility energy, equipment, standby or waste treatment. | itu-l1410-2024, ec-pef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| maintain_coverage | Maintain insured tranche coverage | required | Effective group buy-in in the declared phase | Reconcile covered obligations and states, trace effective changes and maintain evidence | Same scheme, tranche and operating month |
| reconcile_delivery | Reconcile insurer-to-scheme delivery | required | In-force month, including a verified zero-due interval | Check contracted amounts due and insurer-to-scheme status, close the evidence trail and count the eligible item | One reconciled tranche-month |
| operate_support | Operate and attribute physical support | required | Include observed direct and attributable shared insurer operations and covered purchases | Supply measured or evidenced numerator quantities and reconcile coverage across processes | per reference flow |

### Process: Maintain insured tranche coverage (`maintain_coverage`)

Match the contractual opening obligation schedule to the prior closing position. Record effective changes and check that covered obligations are distinct from separate policies. Verify the move from deferred to in-payment at its effective date, retaining the same obligation key across both states.

### Process: Reconcile insurer-to-scheme delivery (`reconcile_delivery`)

Match the insurer's due and settled records to the contract and the trustees' receipt or reconciliation evidence. Follow timing differences and retrospective adjustments to their origin month. Document a zero-due interval from contract and system records if payment did not fall due.

#### Outputs

##### Product flows

###### Reconciled buy-in tranche-month (`reconciled_buy_in_month`)

Count one full and continuously covered tranche-month after coverage and due or zero-due evidence are reconciled in cp_tranche_ledger.

- Selected flow: Reconciled group defined benefit pension buy-in tranche-month
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `lg-3i-buy-in-2020`, `three-i-annual-2021`, `tpr-db-options-2025`

### Process: Operate and attribute physical support (`operate_support`)

Check these potential exchanges against operational records. Include applicable exchanges once and identify materially missing records. The historical transaction does not supply activity or quantity values.

#### Inputs

##### Product flows

###### Office electricity (`office_electricity`)

Include metered workplace electricity attributable to covered office activity.

- Selected flow: Office electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed office electricity divided by the qualifying tranche-month count, if used.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ec-pef-2021`, `itu-l1410-2024`

###### Operated data centre electricity (`data_centre_electricity`)

Include attributable metered facility electricity for operated ICT where separate from workplace electricity and purchased hosting.

- Selected flow: Data centre electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed facility electricity divided by the qualifying tranche-month count, if used.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ec-pef-2021`, `itu-l1410-2024`

###### Rented virtual compute (`rented_compute`)

Use provider activity for an attributable virtual machine configuration where this is the separately linkable purchased service.

- Selected flow: Rented virtual compute service
- Flow property / unit: Compute capacity-time / vCPU-hour
- Amount rule: Verified attributable compute capacity-time divided by the qualifying tranche-month count, if used.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ec-pef-2021`, `itu-l1410-2024`

###### Rented block storage (`rented_storage`)

Use attributable purchased block storage for in-scope computing or retention where evidenced separately from bundled compute.

- Selected flow: Rented block storage service
- Flow property / unit: Storage capacity-time / GiB-hour
- Amount rule: Verified attributable block storage capacity-time divided by the qualifying tranche-month count, if used.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ec-pef-2021`, `itu-l1410-2024`

###### Operated server hardware (`server_hardware`)

Include the share of operated server manufacture attributable to the service when the share is distinct from supplier inventory.

- Selected flow: Server hardware
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributed manufacture share based on device service hours divided by the qualifying tranche-month count, if applicable.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ec-pef-2021`, `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Discarded operated server (`discarded_server`)

Apply the corresponding hardware share to verified waste mass when the treatment route is documented and separately linked.

- Selected flow: Discarded server
- Flow property / unit: Mass / kg
- Amount rule: Attributed discarded server mass based on device service hours divided by the qualifying tranche-month count, if applicable.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ec-pef-2021`, `itu-l1410-2024`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| split_direct_work | insurer activities and purchases | Subdivide traced work by operating month, tranche, coverage task and owner before allocating. Separately identify costs and resources of initial origination, own investment operations, reinsurance, direct annuities and unrelated pension administration. Record any indistinguishable material resources as an incomplete boundary. | ec-pef-2021, tpr-db-options-2025 |
| causal_resources | shared resources | Use a driver verified for the specific resource and interval. For example, use work or occupied area-time for appropriate shared office loads, matched hardware workload or power-weighted run time for compute, and reserved or occupied capacity-time for storage, backup and standby according to the relevant load. Include all service lines drawing on the pool in the driver total. Test a justified physical proxy when a direct driver is unavailable. Never apportion by premium, policy value, assets, benefits paid or participant headcount without measured causal workload evidence. | ec-pef-2021, itu-l1410-2024 |
| stratify_cohorts | operating service denominator | Group comparable tranche-months by phase, coverage arrangements, obligation mix and scale, control and payment cadence, operational locations and technology. Disclose differences that materially change resource intensity. Keep attributable work for closed unsuccessful full candidate months in the matched operating cohort with zero output. Keep open months and work attached to their original months and account separately for partial and out-of-scope months. Suspend per-item results when the qualifying output count is zero or material unresolved evidence prevents cohort reconciliation. | ec-pef-2021, tpr-db-options-2025 |
| avoid_duplicate_output | benefit state, reports and late work | Deferred and in-payment states and recorded pension events describe the same coverage output. Count no additional output for separate payment postings, reports, reissued documents or trustee-side administration. Trace late corrections and required retention to the origin or to defined shared pools. Disclose and reconcile measured, projected and revised retention to avoid overlapping quantities. | three-i-annual-2021, ec-pef-2021, itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_tranche_ledger | reconcile_delivery | Coverage and output control | Executed contract, insurer obligation ledger, trustee confirmation and due and settlement controls | Pseudonymous insurer, scheme, tranche, obligation and event keys; affiliation to tranche; effective and cessation dates; month and time zone; state at opening and closing; dated transitions, additions and cessations; payment due dates and status; evidence references; exception and closure status; record and revision dates | Reconcile opening and closing insured obligations by state and date. Match contractually due insurer-to-scheme batches to insurer and trustee evidence. Identify exclusions, earlier tranches, coverage gaps and corrections, and deduplicate output keys. | item for output, counts of obligations and dates for evidence | Each full service month and linked change or closure | Full month and attributable follow-up through the declared data cut-off | Insurer coverage and payment systems and trustee reconciliation interface | per reference flow | Effective policy evidence, state and tranche roll-forward, reconciled due or zero-due status, evidence of trustee receipt or equivalent reconciliation and closed month register |
| cp_resource_pools | operate_support | Direct and shared operational activity | Meter and usage records, equipment and supplier logs, tagged workload, occupancy and resource pool records | Owner, site, region, carrier, voltage, period, technology, meter, tagged workload, physical amounts and units, covered services, all-users driver quantities, dedicated activity, residuals and existing supplier coverage | Match each site, supplier and interval to its drivers and separately measured use. Reconcile attributable, excluded and residual quantities. Identify dedicated and shared records, late work, overhead, backup and required retention. Identify any provider inventory coverage before linking an additional upstream source. | Resource-specific metered units and verified driver units | Each measurement, usage or supplier reporting interval | Operating intervals, attributable late work and evidence-defined retention | Actual operated and supplier workplaces, hosting and recovery regions | per reference flow | Meter or primary supplier evidence, driver and denominator assessment, reconciliation totals and coverage checks |
| cp_equipment_register | operate_support | Equipment activity and end-of-life evidence | Asset, use, maintenance and retirement registers | Model, device inventory identifier, service lifetime hours, attributable device hours, mass record, treatment route, site, provider coverage and retirement status | Reconcile owned or operated equipment use, documented lifetime hours, representative mass and treatment destination. Retain equipment class and avoid overlap with supplied inventories. | Device-hour and kg as applicable | Each usage interval, inventory review or retirement event | Actual relevant use plus evidenced lifetime and tracked retirement | Identified operating sites and treatment facilities | per reference flow | Model-linked asset and treatment records, equipment share reconciliation and lifetime sensitivity basis |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| reconcile_states_by_date | tranche ledger | For each benefit state and tranche, add dated entries and transfers in to opening obligations, then subtract dated exits and transfers out. Reconcile to closing balances and represent corrections as separately evidenced changes. Each transfer out of deferred has a matched transfer into in-payment when it is one continuing insured obligation. Account for applicable cessations and newly covered survivor obligations under the actual contract. Reconcile amount due and settlement timing separately. | cp_tranche_ledger, executed contract and dated control records | Reconciled coverage and month closure status | lg-3i-buy-in-2020, three-i-annual-2021, tpr-db-options-2025 |
| attribute_resources | operational activity | Subtract dedicated uses included in each matched source pool before allocating the remainder. Multiply that remainder by the tranche's verified driver quantity divided by the same driver for all beneficiaries. Add the separately measured dedicated quantity once. Resolve missing or non-positive driver totals unless evidence establishes no use. | cp_resource_pools, matched resource totals and causal drivers | Attributed numerator quantities for each exchange by origin month | ec-pef-2021, itu-l1410-2024 |
| hardware_share | server_hardware, discarded_server | Divide attributable service hours by the evidenced lifetime service hours for each device. Sum shares only for compatible manufacturing profiles. For separately linked treatment, multiply the same device share by its verified mass and use the documented route once. | cp_equipment_register, attributed hours, hardware identity, lifetime and retirement evidence | Server manufacture share and linked waste mass before normalization | itu-l1410-2024, ec-pef-2021 |
| normalize_month | all inventory rows | For each non-reference exchange, sum attributable amounts for comparable eligible full candidate months, including closed unsuccessful months in the same stratum. Divide by the strictly positive count of distinct reconciled qualifying tranche-months from that stratum. Report one reference item. Separate work for open, partial and out-of-scope months and reconcile later changes to the origin period. | cp_tranche_ledger, cp_resource_pools, cp_equipment_register and attributed quantities by cohort and period | Exchange-specific amount per reference flow | ec-pef-2021, lg-3i-buy-in-2020, tpr-db-options-2025 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| verified_scope | contract and month | Demonstrate the trustee-held group buy-in, the in-payment and deferred obligations at placement, the effective interval, responsibility split, and separate prior or adjacent tranches. Historical announcement or annual statements alone do not establish full-month eligibility or control evidence for a foreground result. | Contract extract or verified contract reference, authorized opening and closing controls, and dates |
| balanced_coverage | changes, settlement and closure | Verify the full month, obligation-state roll-forward, covered and excluded obligations, due or zero-due status and corroborating trustee evidence. Identify late and open discrepancies. Store de-identified keys or aggregate fields and authorized references in shareable evidence. | Traceable reconciliation and completeness record with uncertainty and redaction |
| physical_completeness | inventory and attribution | Prefer dated primary activity data, check owner, site, period and technology, and show how all measured pools balance across beneficiaries and residuals. Explain material cut-offs, covered supplier components, matched proxy rationale and sensitivity, and data gaps. An unknown material quantity is distinct from verified absence. | Meter, usage or supplier records and coverage ledger, decision evidence and sensitivity analysis |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_service_scope | reference and phase | Verify direct insurer-to-trustees coverage with an effective policy, the qualifying mixed placement and continuous coverage for the calendar month. Reject pooled undifferentiated predecessor tranches, individual annuities, buy-out months and isolated investment, intermediary, reinsurance or member administration activity as reference output. | unsd-cpc3-2025, lg-3i-buy-in-2020, three-i-annual-2021, tpr-db-options-2025 |
| validate_month_close | coverage evidence and denominator | Reconcile state balances and dated changes, prevent duplicate obligation coverage across tranches for the same insured benefit, and check due and settlement or zero-due evidence and closure dates. A deferred-to-in-payment move counts as one continuing obligation. Count each qualifying tranche-month once, verify numerator and denominator stem from the same stratum, and keep partial, unresolved and out-of-scope months distinct. | three-i-annual-2021, tpr-db-options-2025, ec-pef-2021 |
| validate_activity_links | supply chain and allocation | Verify physical numerator records, resources by site and coverage interval, causal all-user driver totals and coherent shared and dedicated assignments. Check for duplicated hosted facility, hardware, backup or treatment. Retain unverified native exchange identity, missing physical activity and material supplier gaps as unresolved evidence. Ensure financial transfers, investment exposures and participant counts do not appear as environmental exchanges. | ec-pef-2021, itu-l1410-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Operational UK group defined benefit buy-in coverage per reconciled trustee-held tranche-month. |
| allowed_use | Match jurisdiction, phase, insurer-to-trustee responsibility split, coverage and cohort mix and scale, control and payment frequency, operating technology, sites and supplier coverage. Reuse only with matching reference and reported data gaps. |
| excluded_use | Whole-policy life cycle, group pension services market average, individual pension or annuity, buy-out, fund or person administration service, financing or portfolio footprint, or benchmark of premium, benefits, investment return or risk adequacy. |
| required_metadata | Reference unit, effective and reported dates and reporting time zone, tranche and comparability strata, de-identified obligation-state and closure evidence, sites and provider configurations, and boundaries for origination, retention and late work. |
| required_quality_disclosure | Qualifying and other month statuses, direct and shared inventories, operational cut-offs, proxy sensitivity, allocation and provider coverage, treatment of unresolved identities and amounts, and remaining material omissions. |
| update_trigger | Changed policy or phase, obligation mix and scale, payment frequency or control process, operating sites or ICT and provider configurations, or new reconciliation, retirement or retention evidence. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=385), subclass 71313 | Defines group pension underwriting and classification exclusions. The trustee-held mixed tranche and operating month are this PCR's narrower selection. |
| lg-3i-buy-in-2020 | literature | [Legal & General, 3i Group Pension Plan buy-in announcement, 27 May 2020](https://group.legalandgeneral.com/asset/49368d/globalassets/group/newsroom/press-releases/pdfs/2020/05/3i-lg-press-release-27-may-2020.pdf/#page=1), p. 1, opening paragraphs and Chair of Trustees statement | Names the direct insurer and trustees and records completed cover for pensioner and deferred obligations, earlier pensioner-only buy-ins and policy ownership by the scheme. |
| three-i-annual-2021 | literature | [3i Group plc, Annual report and accounts 2021](https://www.3i.com/media/cqxaja5v/3i_group_ar2021.pdf#page=159), audited note 26(ii), printed pp. 157–158, PDF pp. 159–160 | Confirms independent trustees, the May 2020 policy, matching of covered benefits' cash flows, separately identified earlier buy-ins, ongoing benefit obligations and payments, and the distinction from possible future buy-out. |
| tpr-db-options-2025 | official_guidance | [The Pensions Regulator, New models and options in defined benefit pensions schemes, 3 June 2025](https://www.thepensionsregulator.gov.uk/en/document-library/scheme-management-detailed-guidance/funding-and-investment-detailed-guidance/new-models-and-options-in-defined-benefit-pensions-schemes), Longevity insurance, Buy-ins and Buy-outs | Explains the insurer-to-scheme payment and continued trustee responsibility under a buy-in and separates buy-out and longevity-only cover. It is general guidance issued after the case. |
| ec-pef-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng), §§3.2 and 4.2–4.6 | Supports a defined service reference, system boundary, data quality, subdivision and physical allocation. The insurer month and cohort rules are this PCR's application. |
| itu-l1410-2024 | standard | [Recommendation ITU-T L.1410, November 2024](https://www.itu.int/rec/T-REC-L.1410-202411-I/en), §§7.1, 7.2.3, 7.3.3 and Annex K | Supports ICT boundary, equipment, networks, use and treatment coverage. Actual workloads and resource values require foreground records. |
