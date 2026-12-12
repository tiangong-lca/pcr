---
pcr_id: pcr.business-and-production-services.legal-and-accounting-services.insolvency-and-receivership-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Administration of an insolvent company's creditors' voluntary winding up

## 1. Scope and Applicability

Apply this PCR to the post-appointment work of a licensed insolvency practitioner and the practitioner's practice in completing a creditors' voluntary liquidation (CVL) of one insolvent private limited company in England or Wales. The company has ceased trading. This route covers a case with no physical estate asset handling by the practice and no creditor distribution. It includes reviewing any recorded property and financial receipts, establishing the outcome for creditors, and preparing, delivering and filing the final account. The appointment supplies the mandate. The service is rendered for the company in liquidation, with reporting to its members and creditors and filing with Companies House. The provider and recipients have different roles, and the existence of the service is evidenced by performance under the appointment.

Badesha Construction Ltd (11653461, case 1) documents the practitioner administration. Virgil H. Levy of LA Business Recovery Limited was appointed on 29 July 2024. The company's directors' statement dated 16 July 2024 lists tools at nil estimated realisation. The practitioner recorded their abandonment on appointment, reviewed the books and bank statements, sought and obtained explanations from the directors, and recorded creditor outcomes. The final account dated 4 February 2025 reports no realisations, no secondary preferential or unsecured claims received and no creditor distribution. Section 5.1 states that the practitioner did not seek to fix remuneration and the appointed work would go unpaid. Section 6 contains expense and professional-fee narrative, while Appendix 1 shows zero booked receipts and payments and Appendix 2 lists the firm's general fee and expense policy. These entries establish neither a separately paid adviser for this case nor physical resource quantities, staff hours, travel, or the physical fate of the abandoned tools. The signed LIQ14 was filed on 12 April 2025. The GAZ2 on 12 July 2025 records later dissolution. Sources `badesha-register`, `badesha-statement` and `badesha-final-account`.

The Crown Jules Media Ltd final account records post-appointment work by Andrew Dix and actual office-holder fees paid to ADBR, separately from statement-of-affairs preparation costs. Its time analysis distinguishes administration and planning, creditor work, investigation and asset realisation, and its expense appendix records paid statutory advertising and postage. Guest IT Ltd separately records that the director paid for help preparing the statement of affairs and convening the creditors' decision procedure before the appointment. These records support the activity and service boundaries. Use actual case records for environmental quantities and the delivered output. Sources `crown-jules-final-account` and `guest-it-final-account`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.legal-and-accounting-services.insolvency-and-receivership-services |
| classification_refs | CPC 3.0 82400, Insolvency and receivership services (narrower scope) |
| covered_products | Administration following appointment as liquidator for one ceased-trading insolvent private limited company in England or Wales under CVL, with no physical estate asset handling by the practice and no creditor distribution |
| excluded_products | Standalone advice and pre-appointment assistance, solvent liquidation and strike-off, compulsory winding up, receivership, bankruptcy trusteeship, restructuring and rescue administration, separately procured legal or accounting work, estate trading and operating activity, physical asset recovery, valuation, sale, transport and treatment, and cases with creditor distributions |
| representative_product | Completed administration of a creditor-facing voluntary winding-up case |
| production_route | Assumption of appointment → review records and investigate as required → manage creditor communications and claim status → deliver final account and release notice as applicable → resolve pre-filing issues and verify registrar filing |
| market_state | Completed practitioner service with a delivered final account and evidenced filing of that account and the release statement |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Administer one qualifying CVL under one continuous appointment mandate, provide the final account to the required company members and creditors, and file the final account and release statement with the registrar |
| How much | One completed company-case administration |
| How well | Match the effective appointment, recipient delivery evidence, final account and confirmed filing to the same company and proceeding. Record the status of objections and any corrections or resubmissions. |
| How long or cycle | From effective appointment to verified filing. Include actual case activity during the release-notice interval and any pre-filing rework. |
| reference_flow_link | `completed_cvl` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed administration of a creditor-facing voluntary winding-up case |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | jurisdiction and CVL route; pseudonymous company and proceeding key; ceased trading and estate work scope; effective appointment and practitioner role; member and creditor reporting scope; claim status and property outcome and distribution status; final account version and delivery and registered filing evidence; release objection and rework status; service dates; practice and supplier locations; excluded work and unresolved data |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_closed_case | reference product | Number of items | Item(s) | Count the matched company and proceeding key once at verified completion using cp_case. Use per reference flow for inventory amounts. |
| electricity_unit | office_electricity | Energy | MJ | Retain meter kWh and the supply location and period. Convert attributable electricity using 1 kWh = 3.6 MJ. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Effective appointment of the practitioner for one qualifying company and CVL |
| starting_condition_role | Appointment, existing estate records and the statement of affairs are information inputs. Include the practitioner's post-appointment intake and reconciliation. |
| product_classification_scope | Creditor-facing operation of the defined CVL service within CPC 3.0 subclass 82400 |
| recursive_input_rule | For a delegated part of the same case, link the provider's measured purchased service or inventory its attributable component resources. Reconcile scope and activity identifiers with the practice's records and count shared resources once. |
| upstream_dataset_requirement | Match each purchased input to the actual supplier process, geography, time, technology, measurement basis and responsibility. Disclose missing quantities, uncertain scope and omitted material layers. |
| disclosure | Identify the appointment and closure evidence, included office-holder tasks and resource layers, client-ordered work, estate activities, filing and notice responsibilities, and any exclusions with their evidence. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_mandate | Intake, investigation and creditor work | Include appointment intake, case setup, review of accounts and property status, case-specific inquiries, periodic checks, creditor contact and status tracking, claims screening and status reconciliation when claims arrive, and the recorded no-distribution outcome. Distinguish estimated liabilities, received proofs and dispositions in the evidence. Include review and correspondence needed to establish a nil outcome. | unsd-cpc3-insolvency; uk-cvl-workflow; badesha-final-account; crown-jules-final-account |
| b_completion | Delivery and filing | Include reports and notices, the final-account review and delivery to eligible recipients, handling requests or objections within the service interval, and filed-version verification. Track rejected filings, resubmissions, superseded drafts and duplicate notices under the same case. Include the practitioner's own notice preparation and any procured publication identifiable to that work. The registrar's receiving, keeping and publishing the register, Gazette publication of the later dissolution, creditor responses on the creditor side and later case work are outside the practitioner service. | uk-final-account-act; uk-final-account-rules; badesha-register; badesha-final-account |
| b_separate_work | Pre-appointment, estate and other services | Exclude separately ordered preparation of the statement of affairs and pre-appointment advice or convening work, any independently purchased legal or accounting deliverable, the insolvent company's operating activity, banking and financing of the company, and physical valuation, recovery, sale, transport or disposal of its property. Include the practitioner's administrative review of the estate and coordination within the selected route. Screen for actual physical handling. If the practice handles physical estate assets or administers a distribution, use a different case scope. | unsd-cpc3-insolvency; badesha-statement; badesha-final-account; crown-jules-final-account; guest-it-final-account |
| b_resource_screen | Attributable resources | Collect office and remote work energy, equipment use, supplier IT, records storage and transfer, printing, posting, in-scope notice publication, actual case travel and waste where used. Add separate atomic exchanges for material applicable supplies, modes, fuels, waste routes and direct emissions. Include required pre-filing preservation of records. Disclose post-filing storage and any other work cut off at filing. | badesha-final-account; crown-jules-final-account; ghg-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| cvl_admin | Administer and close the CVL case | required | One qualifying appointment, completed eligible member and creditor reporting, and matched final-account filing | Integrated practitioner activity and service output | per reference flow |

### Process: Administer and close the CVL case (`cvl_admin`)

Record intake and records review, investigation, creditor handling, reporting, preservation and filing as activities under one case key. Retain dates and resource attribution for each stage, including on-site or remote work and documented case travel. Financial ledgers and submitted reports evidence the activity and outcome. Quantify environmental exchanges from their own records.

#### Inputs

##### Product flows

###### Premises electricity (`office_electricity`)

Use separately matched supply rows for electricity at the practice and any remote work site used. Define whether the metered total already covers workstations, printers or on-site computing.

- Selected flow: Low-voltage alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Attribute metered electricity to the case and convert to MJ.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `ghg-product-standard`

###### Manufacture of laptop used for casework (`laptop`)

When used, record the attributable manufactured laptop share separately from operating electricity. Add separate equipment rows for materially different devices and disclosed infrastructure layers.

- Selected flow: Laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Multiply actual configured device mass by the ratio of case use to total lifetime use measured with the same activity driver.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_device`
- Sources: `ghg-product-standard`

###### Purchased electronic case-file storage (`hosted_storage`)

If purchased, match the supplier's delivered storage unit, location and inventory. Quantify separate compute and network layers when material and outside the storage dataset. The case duration alone supplies no storage quantity.

- Selected flow: Hosted electronic record storage service
- Flow property / unit: Data storage over time / GB h
- Amount rule: Sum measured case storage volume by interval and multiply each volume by its elapsed hours within the case boundary.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_storage`
- Sources: `ghg-product-standard`

###### Paper consumed in printing (`print_paper`)

Use when office printing consumes paper for the case. Include prototypes, misprints and repeat mailings. Use sheets drawn from stock or record printed sheets with a waste reconciliation. Screen separately for envelopes and other print consumables used.

- Selected flow: Uncoated office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Measure paper mass or multiply the number of sheets drawn by sheet area and evidenced grammage, with conversion to kg.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper`
- Sources: `ghg-product-standard`

###### Postal carriage of case letters (`letter_post`)

If letters were posted, match each dispatch to its actual carrier, service class, mass band and destination region. Include actual related redispatches and distinguish postal carriage from the practice's own print material.

- Selected flow: Domestic letter postal delivery service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Count evidenced dispatched letters by the matching actual delivery service, including redispatches.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_post`
- Sources: `crown-jules-final-account`; `ghg-product-standard`

###### Purchased publication of a statutory notice (`notice_publication`)

When the practitioner purchases publication for an in-boundary appointment or case notice, match the instruction to the notice as published. Later dissolution announcements are registry status evidence.

- Selected flow: Publication service for a statutory insolvency notice
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Count the purchased placements evidenced by the publication record, including corrections published as distinct placements.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_notice`
- Sources: `crown-jules-final-account`; `ghg-product-standard`

###### Case-related passenger rail travel (`rail_travel`)

Include attributable rail trips where evidenced. Use a separate matching row for each other actual mode and separate fuel and direct emissions when the practice operates a vehicle itself. A registration address or travel charge alone establishes neither a journey nor its mode.

- Selected flow: Passenger rail transport service
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Multiply actual leg distance by the number of case travellers and apportion any multi-purpose journey by an evidenced activity split.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `ghg-product-standard`

#### Outputs

##### Product flows

###### Completed administration of a creditor-facing voluntary winding-up case (`completed_cvl`)

Count the matched delivery and filing for one company and proceeding. Letters, notices, claims, reports and registry events carry no additional service count.

- Selected flow: Completed administration of a creditor-facing voluntary winding-up case
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_case`
- Sources: `uk-final-account-act`; `uk-final-account-rules`; `badesha-final-account`

##### Waste flows

###### Paper waste from the practice (`office_paper_waste`)

Record office-generated paper sent for treatment inside the service boundary. Link the evidenced handling and treatment route, including secure destruction where used. Estate property and paper delivered to recipients lie outside this waste row.

- Selected flow: Waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Use measured attributable paper waste or a documented share of a measured paper-only waste batch.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-standard`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct | Case and provider layers | Assign direct meters, activity and suppliers to the case first. For a shared measured pool, match site and time and use a resource-linked driver such as measured device hours under comparable load, occupied workstation time for a supported premises pool, or measured storage over time. Include all users of the pool, reconcile allocated shares and residuals to the measured total and test plausible alternative drivers for material shared layers. | ghg-product-standard; crown-jules-final-account |
| a_scope_overlap | Shared staff and purchased services | Split hours and resources by the contracted tasks actually performed and the responsible provider. Keep pre-appointment assistance, distinct estate work and independently bought services separate even when paid from the same estate account. When an in-boundary supplier's inventory already covers postage, electricity, storage or other components, record the overlap once. | ghg-product-standard; crown-jules-final-account; guest-it-final-account |
| a_single_output | Completed case | Document counts, creditor claims, dividends, fee approvals, collections, asset values, asset abandonment and avoided loss provide no additional product or environmental credit. Treat money as financial metadata. Retain resources for research with a nil outcome, rejected submissions and unbilled work within the eligible service. | badesha-final-account; crown-jules-final-account; ghg-product-standard |
| a_incomplete_cases | Failed, transferred and unfinished work | Assign traceable rework to its own case. Preserve work on incomplete or transferred cases with zero eligible output until reconciled. For a representative provider average use a declared matched cohort, reconcile carry-in and carry-out and include attributable failed-case or overhead work of that cohort. Disclose excluded or unassigned residuals. | ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | cvl_admin | Completed case | Appointment and closure trail | Pseudonymous company-case key, route and mandate, timeline, statement-of-affairs version, claimant status, delivery or attempt log, notice and release status, signed final version, filed version and receipt | Match controlled records to the appointment, dispatch or portal delivery trail and registered filing | Item(s) | Per event | Effective appointment through verified filing | Practice and recipient interfaces | per reference flow | Appointment, final case ledger, recipient evidence and authoritative registry acknowledgement |
| cp_activity | cvl_admin | Attribution support | Work and exception log | Activity code, case key, actor role, supplier, date, elapsed work time, task stage, outcome, revision and responsibility | Join time or work records and distinct ordered work to the case. Record real time for rework, including unbilled work. | h | Per event | Appointment through filing | All recorded work sites | per reference flow | Case task ledger, staff records and supplier scope |
| cp_power | cvl_admin | Premises electricity | Meter and usage logs | Supply site, voltage and geography, interval kWh, case and total activity driver, devices covered | Reconcile meter and interval-matched usage records, using submetering where available | kWh | Each meter interval | Appointment through filing | In-scope work sites | per reference flow | Meter read or utility statement, attribution logs and residual reconciliation |
| cp_device | cvl_admin | Laptop manufacture | Asset and use records | Device configuration, net mass, case use, total lifetime use, replacement and life evidence | Reconcile matched stock or manufacturer data and device duty logs. Document assumed useful life and uncertainty. | kg | Each used asset | Case window and device service life | Device use sites | per reference flow | Asset register, matched device data and use records |
| cp_storage | cvl_admin | Hosted record storage | Supplier usage and scope | Region, storage volumes, interval hours, case share, backups, transfer and compute inclusions | Reconcile case volume and intervals with vendor metering and declared supplier coverage | GB h | Each billed or measured interval | Appointment through filing | Hosting region and service boundary | per reference flow | Vendor usage export, scope and upstream inventory |
| cp_paper | cvl_admin | Office printing paper | Supply and print records | Grade, sheet count, size, grammage, issue or weight record, printed and rejected sheets | Reconcile job and stock issue logs or weigh case supplies | kg | Per issue or print run | Appointment through filing | Printing sites | per reference flow | Print log, stock record and paper specification |
| cp_post | cvl_admin | Postal carriage | Dispatch and carrier records | Case key, dispatch and repetition id, destination region, service class, weight band, delivered quantity evidence | Match dispatch batches to actual carrier manifest and retain the records for redispatched items | Item(s) | Per dispatch | Appointment through filing | Dispatch site and delivery region | per reference flow | Manifest or verified mailroom record |
| cp_notice | cvl_admin | Statutory notice publication | Publisher records | Case key, instruction, notice type, publication reference, channel, supplier and correction linkage | Match separately purchased placements to published notices and verify supplier scope | Item(s) | Per published placement | Appointment through filing | Publisher and applicable distribution region | per reference flow | Order and published record with dated identifier |
| cp_travel | cvl_admin | Passenger rail travel | Itinerary and work log | Case activity, actual mode, distance per leg, travellers, shared-purpose split | Match attributable completed journeys to tickets or logs and verifiable route distance | passenger-km | Per completed leg | Appointment through filing | Actual routes | per reference flow | Itinerary, carrier or work travel records |
| cp_waste | cvl_admin | Waste office paper | Waste dispatch or batch record | Site, stream, batch mass, case share, handling and treatment destination | Weigh separately or reconcile batch allocation to physical material use and treatment records | kg | Each dispatch or weighed batch | Appointment through filing | Work site and receiving treatment facility | per reference flow | Weight, stream-specific transfer evidence and treatment identification |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_unique | completed_cvl | Count distinct matched case keys with both final-account delivery and verified filing. For a single eligible case, the count is one. | cp_case | eligible completed case count | uk-final-account-act; uk-final-account-rules |
| allocate_pool | office_electricity, laptop, hosted_storage, office_paper_waste | Deduct direct assignments from the overlapping measured pool and remove their drivers before allocating the remainder. Multiply the remaining measured quantity by the case driver divided by the total remaining driver for the same resource and interval. Reconcile direct and allocated shares and residuals to the measured total. Convert allocated kWh to MJ with factor 3.6. | cp_power, cp_device, cp_storage, cp_waste, cp_activity | attributable environmental exchange | ghg-product-standard |
| per_completed_case | all inventory rows | For a single case sum actual attributable exchanges. For a defined completed-case average select a route-matched cohort by appointment window. Follow each case to completion or evidenced non-completion, reconcile transfers and unresolved carry-over, and divide the in-scope cohort totals by its unique eligible completed case count. Disclose the cohort and unmatched resources. A zero denominator yields no product average. | cp_case, cp_activity, attributable environmental exchanges | amount per reference flow | ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_case | Completion trail | Require the matched appointment, final account and dispatch evidence for required recipients, the release-objection record and verified filing. Public historical files prove the reported scope and recorded registry events with limited delivery and workload detail. | Controlled company-case records, source versions and receipt |
| dq_activity | Activity and allocation | Reconcile staff and provider scopes, sites, time and outcome. Distinguish zero by evidence, inapplicable by scope, and unknown. For shared data document driver, numerator, denominator, period, residual and uncertainty. | Working papers, time logs, meters and supplier scope |
| dq_gaps | Physical inventory | Verify actual travel, print, mail, purchased notice publication, IT hosting, backup, digital transfer, storage, equipment, office heat and waste coverage. Document exclusion basis and quantify each material applicable exchange with matching evidence, or flag the inventory gap. | Process and supply screening with records or justified gaps |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_route | Case eligibility | Require documented insolvency, the practice's office-holder role, ceased trading, the declared England or Wales CVL proceeding, no physical estate asset handling by the practice, and no creditor distribution. Disclose adjacent commissioned work and estate activity. | unsd-cpc3-insolvency; uk-cvl-workflow; badesha-final-account |
| v_count | Reference output | Require the same company-case key, effective appointment, matching final account and required recipient delivery trail and verified registrar filing. Retain unresolved objections, failed notices and resubmissions as case evidence. Exclude unfinished cases from the count, link duplicate registry records to the same output, and treat GAZ2 as later status evidence. | uk-final-account-act; uk-final-account-rules; badesha-register |
| v_finance | Amounts and evidence | Reject an exchange quantity or allocation derived solely from fees, claim face value, expenses, dividends, estate receipts or case duration. Verify documented activity and preserve separate financial fields for estimated, charged, reimbursed and paid amounts when needed. | badesha-final-account; crown-jules-final-account; ghg-product-standard |
| v_coverage | Inventory | Require matching units, time and location, actual vendor coverage and overlap reconciliation. Report unevidenced material quantities as gaps. Review route and supplier comparability before aggregation. | ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional unit process for one qualifying completed CVL case or a documented route-matched average |
| downstream_use | Inventory of practitioner administration purchased or supplied within an identified company or service value chain |
| allowed_use | Compare route-consistent administration records when completion evidence, scope and resource coverage align |
| excluded_use | Legal advice or compliance determination, estate footprint, fees or dividend forecasting, recovery or carbon credits, extrapolation to other jurisdictions or insolvency procedures |
| required_metadata | Reference qualifiers, role and activity scope, site and period coverage, reconciliation of case records and totals, technology and supplier boundaries, source provenance and overlaps |
| required_quality_disclosure | Actual or modelled resource basis, data gaps and cut-offs, shared-resource drivers and residuals, rework, privacy-preserving evidence and any selected cohort design |
| update_trigger | Change in service route, mandatory closure records, resource model, supplier coverage or material representativeness |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-insolvency | official_guidance | [UNSD CPC 3.0 Explanatory Notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=413), PDF p. 413, subclass 82400 | Operational assistance to insolvent businesses and creditors within the broader subclass |
| uk-cvl-workflow | official_guidance | [GOV.UK, Arrange liquidation with your creditors](https://www.gov.uk/liquidate-your-company/creditors-voluntary-liquidation), arrangement and appointment | Insolvent-company CVL route and appointment |
| uk-final-account-act | standard | [Insolvency Act 1986, section 106](https://www.legislation.gov.uk/ukpga/1986/45/section/106), subsections (1)–(4) | Delivery to members and non-opted-out creditors, notice and filing |
| uk-final-account-rules | standard | [Insolvency (England and Wales) Rules 2016](https://www.legislation.gov.uk/uksi/2016/1024/contents), rules 6.28 and 18.14 | Required final-account scope, creditor notices, objection period and release |
| badesha-register | dataset | [Companies House, Badesha 11653461 insolvency case 1](https://find-and-update.company-information.service.gov.uk/company/11653461/insolvency) and [filing history](https://find-and-update.company-information.service.gov.uk/company/11653461/filing-history), 600 and LIQ02 on 7 August 2024, LIQ14 on 12 April 2025, GAZ2 on 12 July 2025 | Appointment, qualifying proceeding, matching filings and later dissolution |
| badesha-statement | dataset | [Badesha LIQ02 statement of affairs](https://find-and-update.company-information.service.gov.uk/company/11653461/filing-history/MzQzMTAyNzE0M2FkaXF6a2N4/document?download=0&format=pdf#page=5), PDF pp. 5–8 | Directors' opening evidence, nil estimated value of tools and estimate of liabilities |
| badesha-final-account | dataset | [Badesha LIQ14 and final account](https://find-and-update.company-information.service.gov.uk/company/11653461/filing-history/MzQ2MTQ1MDM3NmFkaXF6a2N4/document?download=0&format=pdf), PDF pp. 1–3, 6–8 and 9–10 | Named provider, investigation, creditor status, unpaid appointment, receipts and payments, filing and generic expense policy |
| crown-jules-final-account | dataset | [Companies House, Crown Jules Media 09258906 LIQ14 and final account](https://find-and-update.company-information.service.gov.uk/company/09258906/filing-history/MzM2NzU4MzcyNGFkaXF6a2N4/document?download=0&format=pdf), sections 3–5 and Appendices A–C | Distinct practitioner work, actual office-holder payment, statement-of-affairs payment lines, time categories and paid statutory advertising and postage |
| guest-it-final-account | dataset | [Companies House, Guest IT 07379800 LIQ14 and final account](https://find-and-update.company-information.service.gov.uk/company/07379800/filing-history/MzQ0NzExNDA2MmFkaXF6a2N4/document?download=0&format=pdf#page=14), PDF p. 14, section 5 | Direct evidence of separately paid pre-appointment assistance |
| ghg-product-standard | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf), chapters 7–9 | Activity boundary, data quality and subdivision or physical allocation of shared measured resources |
