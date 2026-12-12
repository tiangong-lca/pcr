---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.international-trade-financing-activities
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Bank confirmation of documentary credits for cross-border goods trade

## 1. Scope and Applicability

Use this method for one confirming bank's effective addition of its own documentary-credit undertaking in favour of the exporter-beneficiary for an identified cross-border goods transaction. The undertaking is contingent on a complying presentation. CPC 3.0 subclass 71153 covers financial services supporting the international receipt and shipping of goods. This PCR covers the narrower, separately attributable confirmation service linked to trade in goods. Subclass 71151 also lists provision of letters of credit under business loan services. Establish the cross-border goods link and verify the confirmer's own undertaking before using this PCR. Treat issuance and mere advice as separate activities. [Sources: `unsd-cpc3-trade-financing-2025`, `icc-documentary-confirmation-2025`]

IFC's 16 February 2006 announcement records a concluded programme transaction supporting American Express Bank's confirmation of a letter of credit issued by Dhaka Bank for cotton imports into Bangladesh. American Express Bank was the confirming bank. Dhaka Bank was the issuing bank. IFC supplied a separate guarantee supporting the confirmation. The confirmation serves the beneficiary under the credit. The announcement identifies the goods and importing country and leaves the beneficiary's identity, the terms and effective dates, presentation, settlement, actual shipment completion, close-out, and physical resource use unreported. The ICC briefing explains the separate confirming undertaking under UCP 600 as a contemporary example. Use the actual instrument and case records to verify the applicable rules and events for a study. The briefing provides no evidence that UCP 600 governed the 2006 transaction. [Sources: `ifc-bangladesh-cotton-2006`, `icc-documentary-confirmation-2025`]

In a separate documented transaction route, the Singapore High Court recorded Korea Exchange Bank as issuer and Standard Chartered Bank as confirmer of two documentary credits for purchases of gas oil from Japan for shipment to South Korea. The seller was the named beneficiary. The judgment reports the actual additions of confirmation, subsequent presentations and negotiation, and the confirming bank's re-presentation of documents after the issuing bank's notice of refusal. Each credit and effective confirmation is a separate potential case, with any re-presentation remaining attributable to its original credit. The judgment provides no physical inventory quantities. [Source: `sghc-korea-exchange-2005`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.international-trade-financing-activities |
| classification_refs | CPC 3.0 71153, narrower bank confirmation of an identified cross-border goods documentary credit |
| covered_products | One evidenced, effective undertaking added by a confirming bank in favour of the exporter-beneficiary under an issued documentary credit linked to cross-border goods |
| excluded_products | Standalone issuance or advice, independent guarantees, trade credit or cargo insurance, letters of credit without an evidenced international goods link, general lending, receivables factoring, investment advice, cargo production, carriage, and stand-alone document custody |
| representative_product | Confirmation by American Express Bank of a Dhaka Bank-issued documentary credit for cotton imports into Bangladesh, supported by a separate IFC guarantee |
| production_route | Receive issued credit and confirmation request or authorization → review terms and approve → add and communicate the bank undertaking → maintain and close the confirmed case and attribute applicable follow-up |
| market_state | Effective, communicated confirmation evidenced by the confirming bank's delivery record for a specific credit |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Add and communicate the confirming bank's undertaking to honour or negotiate a complying presentation for the exporter-beneficiary under one documentary credit for an identified cross-border goods transaction |
| How much | One effective and communicated confirmation for one original documentary credit by one confirming bank |
| How well | Verify the issuer's request or authorization, the confirmer's effective undertaking and beneficiary communication, agreed confirmed scope, presentation conditions, and traceability to the cross-border goods transaction |
| How long or cycle | Count the service at effective and evidenced communication of the undertaking. Include attributable assessment leading to that event and actual in-force servicing, related follow-up and records disposition to documented closure or a disclosed study cutoff. Record the dates and identify unfinished material work. |
| reference_flow_link | `effective_confirmation` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Effective bank confirmation of a cross-border goods documentary credit |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | pseudonymous original credit key; pseudonymous confirming bank key; pseudonymous issuer key; pseudonymous beneficiary key; goods category and origin/destination or equivalent cross-border evidence; dated issued credit and issuer authorization; bank approval and effective confirmation delivery evidence; applicable documentary rules; confirmed scope; expiry and presentation conditions; amendments and actual closure or cutoff state; contributing sites and delivery route |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `one_confirmation` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Verify the original credit, confirming bank and beneficiary linkage using `cp_confirmation`. Record one delivery when the bank's own effective undertaking has been communicated. Count duplicate notices, retries, and amendments of the same undertaking under the original case. Leave quotes, requests and pending approvals out of the count. |
| `comparable_cases` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Pool only verifiably comparable cases with matching service role, duration, servicing and closure coverage, delivery route, and attributable providers. Retain the count and distribution of material workload differences before considering any comparison. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The confirming bank receives an issued documentary credit for an identified cross-border goods transaction and a documented request or authorization from the issuer to add confirmation. |
| starting_condition_role | Use the issued credit and authorization to establish eligibility and the start of the confirming bank's attributable activity. |
| product_classification_scope | Bank confirmation of a documentary credit linked to cross-border trade in goods, a narrower part of CPC 3.0 subclass 71153. |
| recursive_input_rule | Treat the issuer's credit, cross-border transaction evidence, and any separate risk guarantee as scoping evidence. Link a purchased operating service once at its actual supplier gate, using its verified inventory or a model of its evidenced constituent exchanges. Exclude a second confirming bank's obligation from this route. |
| upstream_dataset_requirement | Match each material input to its observed resource, provider, site, period and coverage, including attributable electricity, IT assets and hosting, office and document operations, any supplier transport and end-of-life treatment. |
| disclosure | Document bank role, receipt and effective communication dates, actual obligation and events through closure or cutoff, physical resources and supplier gates, exclusions and material gaps. Publish pseudonymous linkage and scope metadata. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `scope_trade_confirmation` | credited goods linkage and service roles | Establish by record that the confirming bank adds its own effective undertaking for a specific documentary credit linked to cross-border receipt or shipping of goods. Start at receipt for assessment and include work to approve, record and communicate the confirmation. Exclude acting solely as issuer or adviser, general business credit, factoring and unrelated finance. Exclude the issuing bank's service, guarantee or insurance supplied separately, cargo production, carriage and separate custody. | `unsd-cpc3-trade-financing-2025`, `ifc-bangladesh-cotton-2006`, `icc-documentary-confirmation-2025` |
| `scope_close` | in-force work and close-out | Include actual confirming-bank work on amendments, presentation, discrepancies, honour or negotiation administration, or cancellation when linked to the original confirmation. Reconcile expiry, cancellation, or discharge and resolve any outstanding duties from the bank's records. Include attributable closure and material records retention and disposition. A case evidenced as unused at expiry can qualify. Carry an explicit incomplete scope for unobserved material follow-up. The confirmation count alone cannot establish payment, use, expiry or closure. | `icc-documentary-confirmation-2025`, `ghg-product-standard-2011`, `sghc-korea-exchange-2005` |
| `scope_resources` | service inputs, outputs and supplier coverage | Account for physical service-delivery resources and releases. Screen bank sites, actual workstations and shared premises, messaging, hosted and internal computing, printing and records, attributable document delivery, waste treatment and any direct releases. Include material asset manufacture and end-of-life shares. Reconcile provider and own-operation boundaries before linking upstream processes. Keep face amounts, fees, guarantees, settlements and exposure values out of inventory and physical attribution. | `ghg-product-standard-2011`, `ifc-bangladesh-cotton-2006` |

## 6. Process Inventory Structure

Use cards where the exchange occurs. Screen every service phase with `cp_additional`. Record each additional material exchange under its actual direction and type with its own identity, unit, quantity evidence and delivery or release boundary. Record evidence for nonoccurrence, and treat missing evidence for material exchanges as a gap.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `add_confirmation` | Confirming bank assessment and delivery | required | The confirming bank reviews an issued credit for identified cross-border goods, adds its definite undertaking, and communicates it to the beneficiary | foreground delivery | per reference flow |
| `service_close` | Confirmation servicing and closure | required | Track effective status and document closure or cutoff for the same undertaking. Include presentation, amendment, expiry or other tasks only where the records show that they occurred. | foreground support | per reference flow |

### Process: Confirming bank assessment and delivery (`add_confirmation`)

#### Inputs

##### Product flows

###### Office electricity for assessment and confirmation delivery (`confirmation_power`)

Account for electricity used for the confirming bank's actual assessment, record creation and communication. Distinguish contributing office loads from hosted infrastructure already covered by a supplier inventory.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Measured or causally attributed electricity per reference flow from `cp_power`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_power`
- Sources: `ghg-product-standard-2011`

#### Outputs

##### Product flows

###### Effective confirmation delivered to the beneficiary (`effective_confirmation`)

Substantiate delivery with same-case records linking the credit to the goods transaction, issuer authorization, and the bank’s effective confirmation and communication. Count the scoped undertaking once.

- Selected flow: Effective bank confirmation of a cross-border goods documentary credit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_confirmation`
- Sources: `ifc-bangladesh-cotton-2006`, `icc-documentary-confirmation-2025`

### Process: Confirmation servicing and closure (`service_close`)

#### Inputs

##### Product flows

###### Office electricity for servicing and closure (`service_power`)

Account for measured electricity attributable to the confirming bank's actual in-force, follow-up or closure work. Retain task and site links and partition shared office readings once across all contributing tasks.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Measured or causally attributed electricity per reference flow from `cp_power`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_power`
- Sources: `ghg-product-standard-2011`

###### Uncoated copy paper for servicing records (`service_paper`)

Include uncoated office copy paper only where the bank actually consumes it for this activity. Use the actual conversion for the specified stock when weighing records are unavailable.

- Selected flow: Uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Record measured or verified stock-use mass per reference flow using `cp_paper`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paper`
- Sources: `ghg-product-standard-2011`

#### Outputs

##### Waste flows

###### Discarded uncoated copy paper (`paper_discard`)

Include observed uncoated office copy paper transferred for waste treatment after attributable servicing or records retention. Identify the actual receiving process. Reconcile paper retained in files and distinguish waste from other sources or other paper products.

- Selected flow: Waste uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Record measured attributable discard mass per reference flow and treatment evidence using `cp_paper`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paper`
- Sources: `ghg-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_shared` | bank and provider resources | Subdivide by actual provider, site, task and time, and assign measured case resources directly. For a remaining shared homogeneous pool use a measured driver linked to physical resource demand, such as workstation runtime for comparable electrical loads. Use a resource-specific driver where workloads differ. Include the full served population in the pool denominator and reconcile the pool, assigned shares and residuals. Report a missing material share if no defensible basis exists. | `ghg-product-standard-2011` |
| `allocate_original_case` | amendments, presentation and service combinations | Attribute documented applicable follow-up to the originating effective confirmation, including actual discrepancy and expiry work. Reconcile duplicated notices and work tickets under the original case. Partition services performed on the same trade using independently evidenced task and supplier boundaries. A shipment, a fee, a face amount, a payment, a guarantee percentage or an existing relationship with the beneficiary does not establish the confirmer's resource share. | `icc-documentary-confirmation-2025`, `ifc-bangladesh-cotton-2006`, `ghg-product-standard-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_confirmation` | add_confirmation | effective_confirmation | confirmation_event_record | pseudonymous original credit, issuer, confirming bank and beneficiary keys; goods and cross-border linkage; receipt, request or authorization, approval, effective and communication timestamps; applicable rules and confirmed scope and expiry | Reconcile the issued credit and cross-border transaction record with the issuer's request or authorization, the bank's effective notice and authenticated dispatch or equivalent delivery trace. Verify the content records a live confirmation and identify the recipient under the credit. | Item(s) | each original confirmation and its record changes | from receipt of issued credit to effective communication | confirming bank and its actual communication route | per reference flow | redacted instrument and same-case notice with verifiable status, timestamp and delivery record |
| `cp_case_close` | service_close | case follow-up and closure | service_case_record | original confirmation key; amendment scope and status; presentation or discrepancy; applicable honour or negotiation administration; expiry, discharge or cancellation; servicing tasks, timestamps and sites; records fate and cutoff | Reconcile status and tasks against the original credit. Use bank status and relevant communications or authenticated case registers to confirm any performed work, expiry unused or other closure. Record unavailable earlier or late activity and outstanding duties. | native task units and dated status records | per event and servicing interval | effective communication through closure or study cutoff, including material records treatment | confirming bank and covered contractors | deduplicate event records and associate work with the original undertaking | status records and matched fulfilment, expiry or discharge and follow-up evidence |
| `cp_power` | add_confirmation | confirmation_power and service_power | electricity_record | bank site, meter or monitored device, period, kWh, linked phase and task, complete shared-pool driver where used | Use direct readings or meter and attributable activity records. Reconcile both phases within matched periods and avoid overlap with supplier-inclusive electricity. | kWh | each relevant meter period or measured operating interval | linked assessment, delivery and subsequent actual work through cutoff | evidenced confirming-bank facilities | per reference flow | meter or utility records, activity logs and pool reconciliation |
| `cp_paper` | service_close | service_paper and paper_discard | paper_use_and_waste_record | paper specification, stock and use, mass or sheet counts and observed supplier sheet mass, discard mass and route, period and receiver | Verify measured or documented use and discard separately. Where needed, multiply actual sheet count by mass per sheet for the same stock. Reconcile retention and visibly link the actual discard to waste hand-off records. | kg | each consumption period and waste transfer | actual use to observed disposition or cutoff | actual servicing and records location | per reference flow | stock or weighing records, matching paper specification, waste receipt and retained stock |
| `cp_additional` | service_close | additional atomic exchanges across both phases | operational_and_supplier_record | phase and task, observed site or supplier, activity period, exchange identity, native quantity and unit, provider boundary, physical driver and total, treatment or receiving compartment | Screen both phases. Use metering, asset and usage records, supplier scope and delivery evidence, actual carrier logs, waste receipts or direct release evidence. Record each additional material exchange separately and verify provider inclusions. | native exchange unit | each relevant measurement period or attributed event | assessment through actual closure, disposition or cutoff | each material bank or commissioned supplier site | per reference flow | original measurements and occupancy or use records, supplier coverage, and reconciled omissions |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `assign_shared_quantity` | material shared resources | Multiply the measured pool quantity by the case's measured driver activity divided by the measured driver activity of the full pool. Require a positive total and reconcile assigned quantities plus documented residuals against the pool. Apply within a homogeneous site, provider and period after direct assignment. | measured pool total, case driver and full-pool driver, cp_power, cp_additional | attributable exchange quantities in native units | `ghg-product-standard-2011` |
| `normalize_confirmation` | all inventory rows | Sum attributable quantities of each exchange for the eligible case. Divide by its verified count of one. For a verified comparable cohort, use the positive number of distinct eligible cases after reconciliation across phases and suppliers. An empty or unverified case count produces no normalized result. | cp_confirmation, cp_case_close, cp_power, cp_paper, cp_additional | each exchange per reference flow | `ghg-product-standard-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_documented_delivery` | effective_confirmation | Verify a genuine effective bank undertaking and communication to the beneficiary, the separate issuer and any guarantor, and actual goods-trade linkage. Use a pseudonymous case join and minimum non-identifying evidence or independent attestation where access is restricted. | cp_confirmation, redacted records and authorized evidenceholder attestation |
| `quality_closure` | service_close | Verify which downstream confirmation tasks actually took place, tie them to the original case, and disclose the date and coverage of closure or cutoff. Mark unobserved material work as incomplete. | cp_case_close, matched task history and documented status |
| `quality_physical_coverage` | material exchanges | Check amount, time, scope, native exchange identity, unit, uncertainty and relevancy to the bank task. Screen material resources and verified nonoccurrence across both phases. When confidential evidence is needed, record a privacy-preserving verification reference and availability limitation. No public reference quantity range for the physical resources follows from the cited case. | cp_power, cp_paper, cp_additional, supplier inventory coverage, resource reconciliation |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_effective_confirmation` | effective_confirmation | Verify eligible traded goods, issuer authorization and the confirmer's effective delivery in the same case. Require the reference row and one count per original undertaking. Reject using notices alone where the bank merely advised the credit, and any assumed output from an application, approval, or separately provided guarantee. | `unsd-cpc3-trade-financing-2025`, `ifc-bangladesh-cotton-2006`, `icc-documentary-confirmation-2025`, `sghc-korea-exchange-2005` |
| `validate_close_and_privacy` | linked follow-up and disclosure | Reconcile any presentation, amendment or other subsequent event to the original undertaking using scoped evidence. Distinguish verified nonoccurrence from missing data; report coverage to cutoff and material outstanding work. Use pseudonymous join keys and omit private trade, counterparty, client and financing terms from published inventory. | `icc-documentary-confirmation-2025`, `ghg-product-standard-2011` |
| `validate_no_overlap` | physical inventory and upstream links | Verify physical amount, native unit, source and period, and the attributable supplier gate. Reconcile shares and avoid repeat attribution, currency-based physical quantities and overlap with issuance, guarantee, payment services, insurance, custody or the traded goods supply chain. Mark materially incomplete results and restrict reuse to demonstrated comparable service boundaries. | `ifc-bangladesh-cotton-2006`, `ghg-product-standard-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground inventory for one effective bank confirmation of an identified cross-border goods documentary credit |
| downstream_use | `secondary_dataset` or `background_dataset` for the operational activity of a matching purchased confirmation with a verified provider and boundary |
| allowed_use | Use for operational inventory when scope, obligation, route, locations, servicing and closure coverage are comparable and overlapping provider activities are reconciled. |
| excluded_use | Goods manufacture or shipment inventory, portfolio or financed emissions, credit-risk and payment estimates, and advice on lending, investment, guarantees, insurance or documentary-credit terms |
| required_metadata | Reference qualifiers, anonymized delivery evidence, event duration, operational sites and route, supplier scope, and closure or observation status |
| required_quality_disclosure | Unresolved flow identity, missing or uncertain extent of material operations, evidence and chosen allocation, provider boundaries, legitimate omissions, cutoff and incomplete records |
| update_trigger | Material change in confirming role, eligibility, delivery or servicing route, attributable sites or suppliers, physical data quality, or outstanding-work coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-trade-financing-2025` | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=383), PDF p. 383, subclasses 71151 and 71153 | Specific financial support for the cross-border movement of goods and nearby business credit coverage. The bank confirmation route is a subset. |
| `ifc-bangladesh-cotton-2006` | dataset | [IFC announces first Bangladesh Global Trade Finance deal, 16 February 2006, World Bank report 213560](https://documents1.worldbank.org/curated/en/099717508102620732/pdf/IDU-bc69ef44-4f43-403c-bcb0-9bc87a6a6660.pdf#page=1), PDF p. 1, opening paragraph through the bank quotations | Concluded programme transaction for American Express Bank's confirmation of a credit issued by Dhaka Bank for a Bangladesh cotton import with separate IFC guarantee. The case provides the service-role and goods link. Its published record does not establish beneficiary identity, applicable credit rules, specific event dates, use, payment, shipment completion, closure or resource amounts. |
| `icc-documentary-confirmation-2025` | official_guidance | [ICC Banking Commission Technical Advisory Briefing No. 13, 18 August 2025](https://library.iccwbo.org/content/tfb/BRIEFINGS/20250818_TABriefing_No_13_Confirmation.pdf#page=2), PDF pp. 2–4, Introduction, Binding, Discrepant documents and Reinstatement/Applicability | Contemporary explanation of the UCP 600 confirming bank's separate undertaking on a complying presentation, communication, amendments, discrepancies and cessation. Establish applicable rules and credit-specific terms using study records. |
| `sghc-korea-exchange-2005` | dataset | [Korea Exchange Bank v Standard Chartered Bank](https://www.elitigation.sg/gd/gd/2005_SGHC_220/pdf#page=1), [2005] SGHC 220, ¶¶ 2–9, PDF pp. 1–4 | Separate court record of goods shipment scope, issuer, seller-beneficiary, actual additions of confirmation and successive document handling on the same credits. Neither environmental resource quantities nor the confirmation notice timestamps are reported in these paragraphs. |
| `ghg-product-standard-2011` | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf#page=36), Chapters 7–9, in particular §7.2, service delivery in §7.3.1 and §9.2 | General attributable-process boundaries, service life cycle, primary data, direct subdivision and physical allocation principles. Case-specific attribution and quantities require separate evidence. |
