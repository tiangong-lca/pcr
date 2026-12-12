---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-financial-services-except-insurance-services-and-pension-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Completed viatical settlement service for one existing life insurance policy

## 1. Scope and Applicability

This PCR covers the administrative closing service for one actual viatical settlement of an existing life insurance policy. The original holder, acquired-policy owner or nominee, settlement provider, issuing insurer and any closing custodian must be distinguished by their actual records. The covered service completes and reconciles the transfer acknowledged by the insurer, actual payment to and receipt by the original holder, and delivery of the closing record. CPC 3.0 subclass 71190 expressly includes viatical settlement services. This PCR covers only the completed single-policy service described here. [Sources `unsd-cpc3-viatical`, `life-partners-annual-2003`, `dminn-viatical-case-2008`]

Life Partners Holdings, Inc.'s February 2003 annual report records actual closed viatical settlements furnished by Life Partners, Inc. It describes the separately acting closing custodian Sterling Trust Co., insurer acknowledgment of ownership transfer, payment of the original policyholder and delivery of closing confirmation. The August 2004 quarterly filing corroborates actual facilitation activity. Its combined viatical and life settlement figures and accounting recognition do not establish paid closure for an individual service. In a separate actual case involving Life Partners and Sterling Trust, the U.S. District Court for the District of Minnesota records the viatical agreement, funded escrow, effective change of ownership and receipt by the prior holder. The court evidence establishes occurrence only. The study still needs matched closing-delivery, transfer and receipt records and measured resources for the selected case. [Sources `life-partners-annual-2003`, `life-partners-quarter-2004`, `dminn-viatical-case-2008`]

Include only the provider and delegated parties' attributable administrative acceptance, document handling, record reconciliation and closing delivery. Exclude prospecting, valuation, medical or personal assessment, advice, new insurance underwriting, separately traded policy or investment interests, loans, later policy servicing, and death-benefit claims. Treat the transferred policy and settlement funds as evidence of the administrative service only. The inventory requires aggregate or de-identified activity and status records. [Sources `unsd-cpc3-viatical`, `life-partners-annual-2003`, `dminn-viatical-case-2008`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-financial-services-except-insurance-services-and-pension-services |
| classification_refs | CPC 3.0 71190, narrower |
| covered_products | One delivered and reconciled existing-policy viatical settlement closing service with effective ownership transfer and actual original-holder receipt |
| excluded_products | New insurance, other life settlements, related policy investment, advances or loans, unrelated financial services, later insurance administration and death-benefit claims |
| representative_product | One accepted viatical settlement completion for a distinct existing policy, documented by issuer-effective ownership change, actual original-holder receipt and delivered closing record |
| production_route | Accepted administrative case → attributable records work → verification of effective transfer and actual received payment → reconciled closing delivery |
| market_state | Actual completed and delivered single-policy service with reconciled status and an observation cutoff |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver one completed and reconciled viatical settlement closing service for an existing life insurance policy |
| How much | One service per unique qualifying original policy and accepted closing |
| How well | Match the accepted administrative case, issuer-effective transfer, actual original-holder receipt and delivered closing record within one protected case and policy linkage |
| How long or cycle | From first recorded work on the accepted administrative case through confirmed closing delivery and reconciliation at a declared cutoff. Record actual milestone dates and any unresolved cancellation or reversal. |
| reference_flow_link | `completed_viatical_settlement` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed and reconciled viatical settlement closing service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | pseudonymous case and policy linkage; confirmed service subtype and already issued policy; roles of the provider and all other transacting or administering parties; evidenced effective transfer and receipt; closing delivery and reconciled status; activity dates and observation cutoff; actor and supplier scope; allocation and material data gaps |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_viatical_closing` | completed_viatical_settlement | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use cp_closing to count one service only when all closure conditions match one policy and original transfer. Multiple files, actors, payment records, revisions or copied confirmations add no units. Exclude failed, pending, cancelled or reversed closures at cutoff. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An existing policy identified in an accepted viatical administrative case, with the service and supporting process roles recorded |
| starting_condition_role | foreground_start |
| product_classification_scope | Attributable administrative work on one actually completed and delivered original-holder to new-owner viatical settlement closing |
| recursive_input_rule | Account for the provider, issuer and custodian work once where each supports this closing. Separately supplied work enters only to the extent linked to this case. Keep underlying insurance, ownership interests, financing and later policy work outside. |
| upstream_dataset_requirement | Match compatible physical electricity, equipment, external archives, mail and other suppliers to observed use, technology, reporting period and geography. Reconcile scopes before adding independent exchanges. |
| disclosure | Retain protected linkage across role, activity, effective date, receipt and close. Publish only de-identified or aggregate evidence, reporting scope, time, location, exclusions and data quality. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_accepted_file` | viatical_settlement_closing | Include administrative work on the accepted settlement closing record, its existing-policy documentation and attributable reconciliation correspondence. Exclude sourcing or client acquisition, health assessment, valuation and advice, including shared work streams performing those activities. Do not collect personal, medical, balance or price data. | `life-partners-annual-2003` `dminn-viatical-case-2008` `ghgp-product-standard` |
| `boundary_effective_close` | viatical_settlement_closing | Include the provider, issuer and any closing custodian's evidence matching, confirmation and attributable closing archival work. Require actual effective transfer and original-holder receipt, delivered closing evidence and reconciled status. A funded holding account, signature, recognition event or provisional transfer alone cannot qualify. Close-related rework for the same service counts once. | `life-partners-annual-2003` `life-partners-quarter-2004` `dminn-viatical-case-2008` |
| `boundary_later_and_failed` | viatical_settlement_closing | Close the service boundary at reconciled closing delivery. Separate later policy monitoring, premium administration, secondary disposition and death benefits. Keep failed or unclosed case workload distinct from the accepted service and from its output count. Account for all use of a shared component in its allocation denominator. | `life-partners-annual-2003` `life-partners-quarter-2004` `ghgp-product-standard` |
| `boundary_resources` | viatical_settlement_closing | Include measured or documented attributable office, device, digital archive and physical document delivery activities. Screen paper, packaging, data transfer, travel, other storage, waste and direct releases. Keep funds, fees, asset rights and financial quantities in separate status evidence only. | `ghgp-product-standard` `itu-ict-lca-2024` |

## 6. Process Inventory Structure

Record work separately for administrative acceptance, document handling and reconciled closing. Attribute the resources of each performing party once. Screen all material equipment, consumables, ICT, transport, waste and direct releases and add separate exchanges as warranted. Use only pseudonymous status linkage and aggregate physical activities in the study extracts. Custodians retain the underlying private records.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| viatical_settlement_closing | Reconcile and deliver one completed viatical settlement closing | required | Actual accepted closing for one existing policy with effective transfer, receipt and reconciled closing delivery | foreground_production | per declared reference flow |

### Process: Reconcile and deliver one completed viatical settlement closing (`viatical_settlement_closing`)

#### Inputs

##### Product flows

###### Grid electricity for closing work (`settlement_office_electricity`)

Match measured premises and self-operated equipment electricity to included closing work. Remove supply already represented in another inventory.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable electricity calculated from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Laptop manufacturing share (`settlement_laptop_manufacture`)

Use for a matched device used in closing work when its manufacture is outside another included supplier inventory. Keep operating energy and other device types separate.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable laptop manufacturing share calculated from cp_device.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_device`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Hosted closing-record storage service (`settlement_hosted_archive`)

Use only for measured external storage attributable to case work through closing and covered by an inventory per GB-hour. Keep later retention outside. Verify relevant storage hardware, electricity, transfer and redundancy scope before adding other ICT exchanges.

- Selected flow: Hosted settlement closing-record storage service
- Flow property / unit: Stored data volume multiplied by time / GB-hour
- Amount rule: Attributable storage data-time from cp_archive.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_archive`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Purchased delivery of closing documents (`settlement_document_post`)

Use only for actual physical consignments attributable to closing and a compatible carrier inventory for one consignment by route, service and shipment class. Verify packaging and carrier inclusion. Cover additional material legs separately only when absent from the matched provider inventory.

- Selected flow: Postal delivery service for one closing document consignment
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Direct consignment count or attributable share of a shared consignment from cp_post.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_post`
- Sources: `life-partners-annual-2003` `ghgp-product-standard`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Reconciled viatical settlement closing delivered (`completed_viatical_settlement`)

Count one accepted service with de-identified compatible effective transfer, actual paid receipt and closing delivery records. Multiple parties and multiple receipt or closing documents belong to the same delivered service.

- Selected flow: Completed and reconciled viatical settlement closing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_closing`
- Sources: `unsd-cpc3-viatical` `life-partners-annual-2003` `dminn-viatical-case-2008`

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| separate_settlement_work | viatical_settlement_closing | Subdivide observed activities by performing party, stage and compatible period. Attribute the incremental closing work of each provider or delegate once. Separately identify unrelated cases, prospecting, valuation, investment distribution and post-closing work. | `life-partners-annual-2003` `life-partners-quarter-2004` `ghgp-product-standard` |
| allocate_settlement_resources | viatical_settlement_closing | For a measured shared resource, choose a supported physical driver for the same pool and period. Examples include measured workload or metered time for ICT, documented occupied time for office energy and consignment mass for a shared postal service where applicable. Require a positive total and verify the attributed driver is within it. Use the complete pool, including out-of-scope workload. Financial amounts and policy values are documentary context only. | `ghgp-product-standard` `itu-ict-lca-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_closing | viatical_settlement_closing | completed_viatical_settlement | Protected administrative status extracts | pseudonymous case and original policy linkage, source category, actor roles, administrative acceptance and status dates, effective issuer transfer evidence, received-payment confirmation, closing delivery channel and authorized recipient role, reconciled status, reversals and cutoff | Match dates and de-identified attestations held by provider, issuing insurer and where applicable closing custodian to the same case. Verify original-holder receipt and confirmed closing delivery to an authorized recipient. Resolve exceptions before counting. Keep documents with their custodians. | Item(s) | each case and material status update | accepted administrative work through reconciled delivery and declared cutoff | performing actors and matched status custodians | per declared reference flow | matching effective transfer, received-payment and delivery evidence and de-identified audit linkage |
| cp_electricity | viatical_settlement_closing | settlement_office_electricity | Energy and workload records | measured supply, meter period, kWh or measured state power and runtime, activity scope and covered and total driver, overlap | Match energy and included work to the same supply and period. Match logged use to measured power where needed and reconcile upstream or nested meters. | kWh | per site and metered interval | included administrative work during the study boundary | worksites and self-operated equipment | per declared reference flow | meter or measured-power logs and driver and scope record |
| cp_device | viatical_settlement_closing | settlement_laptop_manufacture | Asset and use record and upstream inventory | actual device type, site, covered and total use, evidenced lifetime use, manufacturing scope | Match documented closing activity to the actual device and allocate manufacture using a compatible lifetime-use basis. Inventory operating electricity separately. | Item(s) | per device and activity interval | actual covered device activity | work sites using matched equipment | per declared reference flow | matched asset, use and lifetime records, and manufacturing dataset |
| cp_archive | viatical_settlement_closing | settlement_hosted_archive | Aggregate storage activity and supplier inventory | storage account scope, region, measured stored GB and hours, supplied unit, included hardware, energy, redundancy and transport data scope | Integrate eligible stored data volume over actual time through closing. Match supplier scope and separate any material components the supplier inventory excludes from those it already models. | GB-hour | each matched supplier interval | observed closing-related storage through service end | matched hosting service and region | per declared reference flow | supplier service-unit and coverage statement, and aggregate usage log |
| cp_post | viatical_settlement_closing | settlement_document_post | De-identified dispatch summaries and supplier inventory | recorded outbound consignment count, delivery status, carrier service, region or route class, actual mass band, covered and total shared load, provider inclusion | Match actual physical delivery to a carrier inventory per compatible consignment. Derive any shared fraction from measured compatible service data. Distinguish paper and packaging already included from separately supplied material. Keep individual addresses in the source system. | Item(s) | each identifiable delivery or carrier reporting interval | document delivery attributable to accepted closing | carrier and actual matched delivery route class | per declared reference flow | delivery evidence, compatible unit, matched service scope and documented shared fraction |

### Calculation Rules

| rule_id | applies_to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `reconcile_accepted_closing` | completed_viatical_settlement | Count one unique service after accepted scope, issuer-effective change, cleared and received original-holder payment, delivered closing record and reconciled status match. Count no additional units for revisions, recipients or delegated activities. | cp_closing | accepted closing count in Item(s) | `life-partners-annual-2003` `dminn-viatical-case-2008` |
| `attribute_physical_resources` | settlement_office_electricity, settlement_laptop_manufacture, settlement_hosted_archive, settlement_document_post | Add observed direct quantities and nonoverlapping shared shares. Each shared share equals the documented pool quantity times the physical driver for covered work divided by the positive total driver for that pool and period. Use documented lifetime shares for manufacture and integrate measured data volume over in-scope storage time. | cp_electricity, cp_device, cp_archive, cp_post and matched direct and shared measures | attributable physical or purchased service quantity per exchange | `ghgp-product-standard` `itu-ict-lca-2024` |
| `normalize_settlement` | all inventory rows | For one accepted closing, report the attributable quantity per exchange. For a comparable cohort, sum like, nonoverlapping quantities and divide by the positive count of unique qualifying closings. Report failed, cancelled, reversed or pending cases separately. Do not extrapolate their number or activity into completed outputs. | cp_closing and attributed quantities in compatible units | quantity per declared reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_verified_closing` | completed_viatical_settlement | Require matching occurrence, effective transfer, actual receipt, closing delivery and reconciled status. Maintain authenticated but de-identified, access-controlled linkage. Keep personal, health and transaction value information outside the inventory. | cp_closing matched status attestations and audit trail |
| `quality_activity_match` | all inventory rows | Reconcile geography, time, role, physical unit, collection trace and supplier scope. Distinguish evidenced absence, justified exclusions and unavailable quantities. Document unresolved material inputs and avoid estimating from financial data. | primary activity logs, matched upstream scope and physical allocation evidence |
| `quality_cohort_scope` | viatical_settlement_closing | Compare only consistent service boundaries with compatible party roles, process periods, administration channels and scope of supplied work and documentation. Report material differences and ascertain coverage for decentralized or outsourced work. | service and cohort scope, supplier statements and activity record |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_settlement_scope | viatical_settlement_closing | Verify actual administrative closing for an existing insurance policy under the named viatical service subtype. Exclude new issuance or underwriting, advice, loan or asset purchase as inventory exchange, investment distribution, later administration or claims. | `unsd-cpc3-viatical` `life-partners-annual-2003` `dminn-viatical-case-2008` |
| validate_paid_closing | completed_viatical_settlement | Confirm exactly 1 Item(s) for each eligible accepted closing with matched issuer-effective change, actual original-holder receipt and closing delivery evidence. Reject proposed, reversed, pending or merely funded escrows, inconsistent record links and duplicate service outputs. | `life-partners-annual-2003` `life-partners-quarter-2004` `dminn-viatical-case-2008` |
| validate_physical_model | all inventory rows | Verify measured numerator units, positive unique closing denominator, physical drivers, supplier unit and coverage, and protected evidence. Reject duplicate components and use of fees, policy values, premiums or settlement amounts as physical exchanges or allocation drivers. | `ghgp-product-standard` `itu-ict-lca-2024` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Service inventory for one completed and reconciled administrative viatical closing |
| downstream_use | background_dataset |
| allowed_use | Environmental measurement for an evidenced single-policy closing or a matched comparable cohort |
| excluded_use | Financial, medical, insurance or legal advice, valuation, asset acquisition or marketing, premium servicing, claims or personal data processing |
| required_metadata | Reference qualifiers, role and service scope, pseudonymous matched effective dates, status and close, geographic and temporal activity scope, upstream data and allocation boundaries |
| required_quality_disclosure | Unknown physical quantities and ranges, omitted material activity, supplier and allocation limits, separate non-completed status, and comparability limits |
| update_trigger | Change in service scope, actor or supplier role, documentation channel, reconciliation criteria or physical resource coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-viatical | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, subclass 71190, p. 384. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=384 | Viatical settlement services within other financial services. |
| life-partners-annual-2003 | literature | Life Partners Holdings, Inc., February 2003 Annual Report, Item 1, PDF pp. 4–6, particularly p. 5. https://www.sec.gov/Archives/edgar/vprr/0302/03026490.pdf#page=5 | Actual closed viatical cohort and general description of the operating provider, custodian, acknowledged transfer, original-holder payment and purchaser confirmation. No transaction-level supporting physical amounts. |
| life-partners-quarter-2004 | literature | Life Partners Holdings, Inc., Form 10-QSB for August 31, 2004, Item 2, Critical Accounting Policies and The Viatical and Life Settlement Business, printed pp. 13–14. https://www.sec.gov/Archives/edgar/data/49534/000106083004000341/mainbody.htm | Actual historical facilitation service and distinction between combined reporting, accounting stage and subsequent monitoring. No separate row for confirmed payment receipt by selected prior holder. |
| dminn-viatical-case-2008 | literature | U.S. District Court, D. Minn., Civil No. 07-3507 (DWF/SRN), Doc. 51, May 8, 2008, PDF pp. 6–8 and 13. https://www.govinfo.gov/content/pkg/USCOURTS-mnd-0_07-cv-03507/pdf/USCOURTS-mnd-0_07-cv-03507-0.pdf#page=8 and https://www.govinfo.gov/content/pkg/USCOURTS-mnd-0_07-cv-03507/pdf/USCOURTS-mnd-0_07-cv-03507-0.pdf#page=13 | Case-specific executed viatical agreement, funded escrow and effective ownership change (pp. 6–8), then court acknowledgment of actual original-holder receipt (p. 13). Closing-delivery receipt and measured activities still need separate foreground evidence. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Physical activity data, declared unit, boundary, subdivision and compatible allocation. No numeric foreground values for this service. |
| itu-ict-lca-2024 | standard | ITU-T L.1410, November 2024, Part I, section 7 and Annex E. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT equipment, energy, supplier scope and activity data. No numeric foreground values for this service. |
