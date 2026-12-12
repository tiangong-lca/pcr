---
pcr_id: pcr.business-and-production-services.support-services.credit-reporting-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Point-in-time credit reports on domestic incorporated businesses

## 1. Scope and Applicability

This PCR covers one point-in-time company credit report independently supplied by a reporting provider to an authorized procurement recipient. The report concerns one incorporated business in the recipient's domestic market. The provider supplies an identifiable version under a paid report order or a compensated subscription that covers this report. The recipient's receipt record and the provider's issuance record together establish delivery. Record only the attributable environmental resources and the minimum non-identifying metadata required for this accounting.

In FOI 26-02 the Dorset and Wiltshire Fire and Rescue Service reported actual use of Creditsafe Business Solutions Limited's Premier V4 UK company reporting and the separate Bespoke Monitoring function. The response records zero use of the separate KYC Protect identity-verification product. Its August 2024, 2025 and 2026 public expenditure records show subscription entries for the same supplier. The records corroborate a paid commercial relationship. They leave the allocation of fees across functions, exact report count and individual accepted versions unresolved. In a separate procurement, Wokingham Borough Council recorded its review of a Creditsafe company credit check in 2024. Its record establishes use and provides no report copy or terms for that case. Creditsafe's supplier statement distinguishes time-of-view reports, saved versions and usage records from separate subscription features. The Southern Universities Procurement Consortium describes actual prior-use-based charging and distinguishes report downloads and repeated access from monitoring.

CPC 3.0 subclass 85911 covers credit reporting, including business credit reporting. This narrower PCR is limited to one delivered snapshot on a domestic incorporated business. Continuous monitoring, background alerts, identity verification or know-your-customer products, raw data sales, generic software access, financial advice, lending, and collection agency services under 85912 are separate outputs. The recipient's downstream work and outcomes lie outside the report supplier's inventory.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.credit-reporting-services |
| classification_refs | CPC 3.0 85911 Credit reporting services, narrower scope |
| covered_products | One independently supplied point-in-time credit report on a domestic incorporated business received by an authorized procurement customer |
| excluded_products | Individual credit reports, monitoring, identity verification, raw data products, software access alone, debt collection, lending and financial advice |
| representative_product | One distinct company report snapshot issued by a reporting provider, received under an evidenced paid report order or covered subscription |
| production_route | Confirm eligible report order and covered scope, prepare and issue the report version, supply it and reconcile actual receipt |
| market_state | Issued and received report with traceable version, charge basis and administrative acceptance |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply one identifiable point-in-time credit report on one domestic incorporated business to one authorized procurement recipient |
| How much | One distinct received report snapshot under a paid report order or an evidenced covered compensated subscription |
| How well | Match the eligible corporate scope, report date and version, administrative approval for issue, paid route and actual receipt to the same service record |
| How long or cycle | From the first attributable work for the authorized report through receipt and reconciliation at a declared record cut-off. Declare the report's as-of time separately. |
| reference_flow_link | `received_company_report` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Received point-in-time domestic company credit report service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | De-identified case key and domestic jurisdiction; incorporated-business scope and authorized procurement recipient role; independent reporting provider role; paid report order or evidenced subscription coverage; as-of time and unique report version; administrative approval and receipt evidence; correction and duplicate status at a declared cut-off; provider and purchased resource scope and material gaps |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_report` | received_company_report | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one report for the authorized case and accepted snapshot. Repeated access, copies, format changes, redispatch, corrigenda and administrative dates do not add units. |
| `measure_energy` | preparation_electricity, delivery_electricity | Energy | kWh | Match measured electricity or measured load multiplied by matching operating hours to the actual report work, supplier coverage and resource window. |
| `measure_compute` | hosted_compute | Service time | h | Record actual purchased instance hours in the matching service and capacity class. Use a compatible upstream inventory on the same basis and keep compute hours separate from output report count. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorized request for a point-in-time report on a domestic incorporated business, with an accountable reporting provider, procurement recipient and applicable paid coverage |
| starting_condition_role | foreground_start |
| product_classification_scope | Attributable report preparation and release, supply, receipt reconciliation and corrections within the declared scope |
| recursive_input_rule | Link distinct purchased components once at evidenced boundaries. A background feature or purchased input has its own scope and cannot be represented by a complete delivered company report. |
| upstream_dataset_requirement | Match actual reporting workloads and their supply period, region, physical unit and resource boundary. Identify electricity, equipment and data work already carried in purchased inputs. |
| disclosure | Disclose de-identified receipt and count basis, supply boundaries, reporting period and cut-off, attributable resource coverage, allocation and material gaps. Restrict the published inventory to environmental evidence and aggregate metadata. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_report` | prepare_report | Include report-specific preparation and administrative release work for the declared corporate snapshot. Separate recurring monitoring, identity products and data or software sold as a separate output. Include attributable input data handling only where actual work is linked to report supply. | `unsd-cpc3-85911` `dwfrs-foi-26-02` `creditsafe-gcloud-reporting` |
| `boundary_paid_scope` | prepare_report and supply_report | Verify the report service in the applicable paid order or compensated subscription. Account for the actual report-specific share of a bundle and keep unrelated features separate even when the invoice is bundled. | `dwfrs-foi-26-02` `dwfrs-subscription-ledgers` `supc-usage-2025` |
| `boundary_delivery` | supply_report | Include supplier-side issue, delivery and receipt reconciliation and in-scope corrections. Report receipt and version approval as administrative evidence. Separate later recipient use and independently supplied work. | `wokingham-foi-20510` `creditsafe-gcloud-reporting` `ghgp-product-standard` |
| `boundary_information` | all stages | Use de-identified case and version references. A published inventory includes coverage and environmental totals and omits report contents and decision data. | `ghgp-product-standard` |

## 6. Process Inventory Structure

For a material exchange outside the cards below, document each actual supplier service, attributable data delivery, hosting or storage component, data transfer, capital asset, workspace utility or waste treatment separately. Use a compatible physical basis and reconcile any upstream supplier data that already carry these loads. Subscription amounts and usage-based prices can corroborate the paid route and cannot establish physical exchanges or standalone report quantities.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare_report | Prepare an eligible company report | required | For an authorized compensated report and its attributable workload and supplier inputs | Prepare the eligible dated report artifact and confirm its release scope | Per received_company_report |
| supply_report | Supply and reconcile receipt | required | From issue approval through documented supply, receipt and any eligible corrections | Verify and count the distinct authorized report snapshot | received_company_report |

### Process: Prepare an eligible company report (`prepare_report`)

#### Inputs

##### Product flows

###### Report preparation electricity (`preparation_electricity`)

Record the attributable share of electricity for report preparation on provider-operated equipment or premises. Reconcile it against separately sourced hosting and delivery.

- Selected flow: Grid electricity delivered to the report preparation site
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable metered electricity or measured operating load and matching logged hours from cp_prepare_power.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_prepare_power`
- Sources: `ghgp-product-standard`

###### Purchased report computing (`hosted_compute`)

Include material purchased virtual computing with a service inventory for the actually supplied capacity class. Check whether the linked inventory includes electricity, equipment and other supplier resources.

- Selected flow: Purchased virtual computing service for report preparation
- Flow property / unit: Service time / h
- Amount rule: Use the actual attributable compute-instance hours under the matched supplier class and service scope according to cp_compute.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_compute`
- Sources: `ghgp-product-standard`

### Process: Supply and reconcile receipt (`supply_report`)

#### Inputs

##### Product flows

###### Issuance and delivery electricity (`delivery_electricity`)

Include separately attributable provider electricity for issuance, fulfillment records and receipt reconciliation. Reconcile shared devices and meters before counting this exchange separately from preparation.

- Selected flow: Grid electricity delivered to the report fulfillment site
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable metered electricity or measured load multiplied by matching logged hours from cp_supply_power.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supply_power`
- Sources: `ghgp-product-standard`

#### Outputs

##### Product flows

###### Received company credit report snapshot (`received_company_report`)

Record only one authorized report snapshot actually received under the documented paid route. Preserve the accepted version and a de-identified reference to the matched receipt record.

- Selected flow: Received point-in-time domestic company credit report service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_receipt`
- Sources: `unsd-cpc3-85911` `wokingham-foi-20510` `creditsafe-gcloud-reporting`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_subdivide` | report and bundle | Assign exclusive work first. Subdivide report preparation and delivery from monitoring, software and other outputs, then reconcile linked supplier inventories. Apply physical attribution even when several features use one contract. | `dwfrs-foi-26-02` `creditsafe-gcloud-reporting` `ghgp-product-standard` |
| `allocate_common` | shared data and computing resources | Allocate an indivisible measured resource using a documented causal share over all its compatible actual uses, such as matched workload time for comparable service instances. Verify the positive denominator, reconcile attributed and residual use, and disclose material uncertainty. Fees and billed search counts do not measure resource use. | `supc-usage-2025` `ghgp-product-standard` |
| `allocate_versions` | corrections and reuse | Assign actual attributable correction or repeat delivery work to the original scope. Where the same prepared snapshot serves distinct authorized recipient orders, allocate the common preparation once across evidenced uses and assign dedicated issuance work separately. An unchanged snapshot viewed again by the same recipient adds no report. | `creditsafe-gcloud-reporting` `supc-usage-2025` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Match the authorized recipient, company, report scope, as-of time and report version using de-identified references. Reconcile correction chains to the one accepted version by the declared cut-off. A new as-of report counts separately only for documented new authorized supply with actual receipt. A subscription renewal, reporting period rollover or format change alone adds no report. Repeated views of the same version by one recipient do not add outputs across reporting periods. For a representative cohort, start with a defined set of eligible requests and reconcile all cases through the cut-off. Retain attributable activities for confirmed undelivered requests, count them as zero and disclose them. Treat unverified receipt as unresolved and withhold representative normalization for an open or unresolved cohort.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_prepare_power | prepare_report | preparation_electricity | Provider meter and workload records | Resource reference, meter electricity or measured load and matching hours, attributable preparation scope, shared and purchased coverage | Match provider electricity to the attributable workload and reconcile common and upstream load coverage | kWh | Each resource reporting period | Actual preparation resource window | Provider electricity supply region | per reference flow | Meter or measured load records, matched workload and documented physical allocation |
| cp_compute | prepare_report | hosted_compute | Purchased workload and supplier boundary records | Supplier scope, compatible capacity class, attributable runtime, period, embedded resource coverage | Reconcile supplier records to the declared workload and link only inventories using the same service unit and capacity basis | h | Each applicable supplier period | Actual purchased computation window | Supplier region and resource boundary | per reference flow | Supplier activity evidence and compatible supply inventory |
| cp_supply_power | supply_report | delivery_electricity | Meter and fulfillment work records | Attributable issuance and receipt work, resource period, metered electricity or measured load and matched time, overlaps | Attribute actual electricity and reconcile meters and supplier coverage against preparation | kWh | Each applicable measurement period | Actual issuance, delivery and closeout work | Provider electricity supply region | per reference flow | Meter or measured load and distinct scope evidence |
| cp_receipt | supply_report | received_company_report | Authorization, contract, issue and receipt register | De-identified case and report keys, company scope and market, provider and recipient roles, as-of time and version, paid coverage reference, issue approval, delivery and receipt status, correction links | Match the applicable paid coverage with actual issue and receipt of the report version. Reconcile replacements, repeats and non-deliveries before counting. | Item(s) | Each report closure or evidenced correction | Authorized request through record cut-off | Eligible domestic market and provider boundary | per reference flow | Matched order or covered subscription and attributable issue and receipt evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_received_reports` | received_company_report | Count 1 Item(s) once per distinct accepted report scope and snapshot under the evidenced paid route. Count each correction chain once and exclude duplicate views and confirmed undelivered reports. | cp_receipt and matched scope, approved version and actual receipt | Eligible count of distinct received reports | `creditsafe-gcloud-reporting` `supc-usage-2025` |
| `calculate_power` | preparation_electricity, delivery_electricity | Sum separately attributable metered kWh or multiply measured kW by corresponding logged hours. Apply the evidenced causal shares to non-overlapping common electricity. | cp_prepare_power, cp_supply_power and physical allocation evidence | Attributable kWh by exchange and supply | `ghgp-product-standard` |
| `normalize_inventory` | all inventory rows | Divide each verified physical exchange and supply total once by the positive distinct received report count for the same case or closed cohort. Keep separate supply scopes and incompatible service units separate. | Reconciled physical quantities and eligible count from cp_receipt | Attributable quantity per declared reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_eligibility` | received_company_report | Verify incorporated-business and domestic scope, independently supplied reporting, applicable compensation and traceable receipt. A paid subscription or an aggregate usage total is insufficient to establish a specific report delivery. | Matched authorization, fee or covered entitlement record and cp_receipt |
| `quality_version` | received_company_report | Record the accepted snapshot's as-of time and version, then reconcile any correction chain and duplicate use across periods. Keep report contents outside the inventory. | Administrative issue and receipt records linked to the accepted version |
| `quality_resources` | all inventory rows | Check physical scope, actual supplier boundary, geography and period, quantity and any common-use denominator. Distinguish evidenced absence from unresolved resources. | Meter, provider workload and supplier activity evidence and allocation reconciliation |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | prepare_report | Confirm one accountable reporting provider, an eligible domestic incorporated business, authorized procurement recipient and covered report supply. Separate continuous monitoring, identity services, data or software supply and debt collection. | `unsd-cpc3-85911` `dwfrs-foi-26-02` `creditsafe-gcloud-reporting` |
| `validate_output` | received_company_report | Require the declared 1 Item(s), administrative issue evidence and proven receipt under paid coverage. Reconcile duplicates, corrections and confirmed undelivered requests. The accepted count must match the inventory resource scope. | `wokingham-foi-20510` `dwfrs-subscription-ledgers` `supc-usage-2025` |
| `validate_inventory` | all inventory rows | Verify compatible units, resource records and supplier and allocation coverage. Disclose unresolved material quantities and flow identities and withhold any claim of completeness while those gaps remain. | `ghgp-product-standard` |
| `validate_disclosure` | published inventory | Verify that the published data consist of aggregate environmental measures, de-identified receipt and count metadata and documented methodological limits. | `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Environmental inventory for one received point-in-time domestic company credit report |
| downstream_use | background_dataset |
| allowed_use | Environmental accounting of a comparable report service with matched company scope, receipt definition, fee coverage and resource boundaries |
| excluded_use | Individual credit reports, credit evaluation and decision support, monitoring or identity services, raw data supply, software access and debt collection |
| required_metadata | De-identified reference qualifiers, report receipt and version treatment, applicable paid scope, aggregate inventory, provider boundaries and allocation evidence |
| required_quality_disclosure | Case or closed cohort basis, material flow or quantity gaps, allocation, supplier overlap and representativeness |
| update_trigger | Change in eligibility, report or version definition, paid coverage, provider boundary or attributable resource basis |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85911 | `official_guidance` | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 457–458, subclasses 85911 and 85912. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=457 | Business credit reporting scope and separate debt collection |
| dwfrs-foi-26-02 | `literature` | Dorset and Wiltshire Fire and Rescue Service, FOI 26-02, 28 January 2026, pp. 1–2, questions 1 and 2. https://www.dwfire.org.uk/wp-content/uploads/2026/02/FOI-26-02-Use-of-Business-Intelligence-Credit-Reference-and-Company-Data-Products.pdf | Actual supplier, company-report use and distinct services in one buyer account |
| dwfrs-subscription-ledgers | `dataset` | Dorset and Wiltshire Fire and Rescue Service, August 2024, 2025 and 2026 expenditure workbooks, Payments over £500 (Gross) worksheet row 108 (1 August 2024), row 96 (7 August 2025) and row 134 (6 August 2026). https://www.dwfire.org.uk/wp-content/uploads/2024/10/Invoices_over_500_August_2024.xlsx https://www.dwfire.org.uk/wp-content/uploads/2026/07/Invoices_over_500_August_2025.xlsx https://www.dwfire.org.uk/wp-content/uploads/2026/10/Invoices_over_500_August_2026.xlsx | Recurring subscription payments for the named supplier, without report-level quantities or fees |
| wokingham-foi-20510 | `literature` | Wokingham Borough Council, FOI 20510, resolved 17 October 2025, answer 3. https://www.wokingham.gov.uk/council-and-meetings/information-and-data-protection/council-and-meetings/information-and-data-protection/see-answers-previous-information-requests?id=10813&keywords=&month=0000-09-01&year=2025 | Separate buyer's actual procurement use of a company credit check in 2024 |
| creditsafe-gcloud-reporting | `literature` | Creditsafe Business Solutions Limited, UK Digital Marketplace service 547521322603115, End-of-contract data extraction and End-of-contract process. https://www.applytosupply.digitalmarketplace.service.gov.uk/g-cloud/services/547521322603115 | Point-in-time reports, saved versions, usage records and separate bundled functions |
| supc-usage-2025 | `literature` | Southern Universities Procurement Consortium, 7 February 2025 member update, Available Reports & Allocation and Downloads vs Clicks. https://www.supc.ac.uk/introducing-quarterly-creditsafe-reports-for-supc-members/ | Actual prior-usage-based subscription arrangement and distinct reports, repeat access and monitoring |
| ghgp-product-standard | `standard` | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Physical attribution, supplier boundaries, collection and quality disclosure |
