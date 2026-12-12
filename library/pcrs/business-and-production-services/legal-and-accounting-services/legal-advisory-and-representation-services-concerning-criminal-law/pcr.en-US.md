---
pcr_id: pcr.business-and-production-services.legal-and-accounting-services.legal-advisory-and-representation-services-concerning-criminal-law
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Trial-level criminal defense by external appointed counsel in a U.S. federal district court

## 1. Scope and Applicability

Apply this PCR to the service supplied by an external lawyer appointed under the U.S. Criminal Justice Act (CJA) to defend one person in one non-capital federal district court criminal proceeding. The same appointed provider remains responsible from the effective appointment through a completed trial and entry of the first judgment disposing of the charges against that defendant at trial level. The provider may use its own support staff. The defendant receives the representation. The court orders the appointment and the federal judiciary administers compensation. Apply the model to the provider's delivered work and attributable resources, including documented activity for which compensation was reduced or never claimed.

In Southern District of Florida case 1:17-cr-20582-JEM, the appointing magistrate's subsequent report records the withdrawal of the Federal Public Defender and the appointment of Ruben Garcia on September 6, 2017, citing docket entries 13, 14 and 18. It records trial sittings on November 6 and 7 and reports completion by sentencing. The signed district-court judgment, reproduced at Appendix 28 of the Supreme Court petition in docket 20-6486, names the same defense counsel, dates imposition of sentence January 9, 2018, and shows entry January 10, 2018. Use the entry date as the trial-level cutoff for this example. The separately docketed appeal and remand illustrate why this cutoff is a limit on the modeled service period even when the proceeding later continues. Sources `davis-voucher`, `davis-judgment` and `davis-appeal`.

The magistrate's report records claimed out-of-court work of 85.9 hours across interviews and conferences, records work, research and drafting, travel time, and investigative or other work. The voucher separately lists in-court fees, travel expenses and other expenses. It requests USD 13,679.42, and the report recommends USD 9,891.02 after proposing a reduction in the claimed out-of-court hours. These are voucher claims and a magistrate's recommendation. Use the original activity logs for case attribution and obtain a separate approval or disbursement record if modelling monetary status. The public record supplies neither travel mode and distance nor energy, material, waste or digital-service quantities. Sources `davis-voucher` and `cja-compensation`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.legal-and-accounting-services.legal-advisory-and-representation-services-concerning-criminal-law |
| classification_refs | CPC 3.0 82110, Legal advisory and representation services concerning criminal law (narrower scope) |
| covered_products | Completed post-appointment trial-level criminal defense of one defendant in one U.S. federal district court case by one external CJA-appointed lawyer and associated provider staff, through the first trial-level judgment |
| excluded_products | Salaried public defender or predecessor-counsel services, uncompleted appointments, plea-only and stand-alone advisory services, capital proceedings, appeals, collateral proceedings, remanded or repeat trials, civil advice and certification, separately contracted defense specialist deliverables, and court, prosecution, policing, probation and detention operations |
| representative_product | A completed external CJA trial defense through the entry of judgment |
| production_route | Appointment intake and case handover → case record review and conferences → preparation and court appearances → trial, post-trial work within scope and sentencing as applicable → entry of first trial-level judgment |
| market_state | Delivered representation of one defendant through verified judgment, with the provider's record closed for this modelling interval |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the appointed defense for one defendant from the external CJA appointment through a completed trial and entry of the first judgment disposing of the charges against that defendant at trial level |
| How much | One completed trial-level representation |
| How well | Match the effective appointment, trial-level service scope, performed work and court entry of the corresponding judgment to one defendant and one appointed provider. Reconcile in-scope work and exceptions at the cutoff using provider records. |
| How long or cycle | From effective appointment to entry of the first trial-level judgment after completed trial. Include actual attributable work and rework within the interval. |
| reference_flow_link | `completed_defense` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed external CJA trial-level criminal defense |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | U.S. federal district and trial route; pseudonymous defendant-case key; external CJA provider and staff roles; effective appointment and prior counsel cutoff; trial and judgment entry dates; provider reconciliation at cutoff; work sites and travel geography; party procuring each outside service; excluded stages and material inventory gaps |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_trial_defense | reference product | Number of items | Item(s) | Count each eligible defendant-case-appointment key once using cp_case. Express the provider's resource exchanges per reference flow. |
| convert_electricity | office_electricity | Energy | MJ | Retain meter kWh and supply site and interval. Convert the case-attributed electricity using 1 kWh = 3.6 MJ. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Effective external CJA appointment for trial-level representation of one defendant in a qualifying federal district court case |
| starting_condition_role | Existing case records and evidence are information received. Include the new provider's actual intake, retrieval, review and delivery work. |
| product_classification_scope | External criminal defense under the defined trial and appointment route, within the broader CPC 3.0 82110 subclass |
| recursive_input_rule | For in-scope support supplied to the appointed provider, reconcile service responsibility and measured coverage. Link the purchased support or its component exchanges once. Treat an outside representation mandate or independent specialist deliverable as a separate service. |
| upstream_dataset_requirement | Match the actual supplier process, geography, technology, reference basis, time and resource coverage. Identify material missing upstream coverage. |
| disclosure | Describe provider and recipient roles, time boundary, sites, resource layers, payment and procurement boundaries, and exclusion basis with privacy-preserving records. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_provider_work | Appointed provider and staff | Include actually performed intake and handover, client conferences and interviews, obtaining, reading and interpreting case records, research and drafting or rendering case documents, counsel's own witness contacts and other case work, appearances and trial, sentencing where applicable, within-window filing or transmission and attributable travel. Include rework once per activity and preserve actual activity where billing adjustments apply. | unsd-cpc3-criminal; davis-voucher; davis-judgment; cja-compensation |
| b_scope_cutoff | Appointment and judgment entry | Start at effective appointment and end at entry of the first judgment following a completed trial. A substitution-in is eligible when the new provider performs through the cutoff. Track pre-appointment work, post-entry filing and file retention, appeal, remand and related proceedings as separate scopes even when the same appointment or billing trail continues. | davis-voucher; davis-judgment; davis-appeal; cja-appointment |
| b_procurer | Other entities and purchased services | Exclude a predecessor or salaried public defender's service, court and clerk activity, court equipment and premises, prosecution, policing, detention and supervision. Distinguish counsel's attendance, travel, digital transmission and equipment from the receiving institution's operation. Record who ordered, authorized, delivered and paid for each external expert, investigator, interpreter or transcript. A distinct specialist deliverable remains separate; qualifying ancillary inputs purchased for and used by the appointed provider may enter only with actual measured scope and responsibility, linked once. | cja-statute; cja-appointment; cja-compensation; davis-voucher |
| b_physical_screen | Environmental exchanges | Screen actual office, remote-work and case-directed travel, printing, delivery, digital transfer and hosting, equipment use, cooling or heating, and material waste. Add separate atomic exchanges for applicable modes, fuels, refrigerants, purchased services, waste and emissions. Record the unmeasured supplier layer or physical quantity as a gap and distinguish documented absence. | davis-voucher; cja-compensation; ghg-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| trial_defense | Deliver appointed trial-level defense | required | Effective external appointment, completed trial, linked judgment entry and provider-side reconciliation for the cutoff | Integrated provider activities and completed defense output | per reference flow |

### Process: Deliver appointed trial-level defense (`trial_defense`)

Use one appointment key. Record work stage, actual site and case-attributable resource use for intake, review, preparation, proceedings and cutoff reconciliation. Activity time and voucher amounts document performed work and may support a physically justified allocation. The amount of each environmental exchange comes from its own record.

#### Inputs

##### Product flows

###### Workplace electricity (`office_electricity`)

Include attributable electricity at the provider's work sites and for in-scope remote work. Reconcile devices already covered by the meter.

- Selected flow: Low-voltage alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Use directly measured electricity or the justified share of a measured electricity pool. Convert kWh to MJ.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `ghg-product-standard`

###### Manufacture of laptop used for casework (`laptop`)

If used, account for attributable manufacture separately from operating electricity. Add individual exchanges for other materially used equipment.

- Selected flow: Laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Multiply measured configured laptop mass by attributable use divided by lifetime use under the same driver.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_device`
- Sources: `ghg-product-standard`

###### Purchased electronic case-file storage (`hosted_storage`)

Include the measured provider purchase if used. Identify backups covered by the supplier and add distinct material compute or data transfer only if outside that inventory.

- Selected flow: Hosted electronic record storage service
- Flow property / unit: Data storage over time / GB h
- Amount rule: Sum each case-attributed storage volume multiplied by its hours inside the service interval.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_storage`
- Sources: `ghg-product-standard`

###### Paper used by provider (`print_paper`)

Include case printing, drafts and reprints when paper is consumed. Screen printing consumables and purchased delivery separately.

- Selected flow: Uncoated office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Use measured attributable mass or multiply issued sheet count, sheet area and evidenced grammage and convert to kg.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper`
- Sources: `ghg-product-standard`

###### Purchased passenger-car travel (`hired_car_travel`)

Use this row only for purchased passenger-car legs evidenced as case-directed. Add distinct goods transport or passenger modes when used. Reconcile the carrier's operating emissions with its inventory coverage.

- Selected flow: Hired passenger-car transport service
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Sum actual attributable leg distances multiplied by the corresponding number of case passengers, applying an evidenced shared-trip split when needed.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hired_car`
- Sources: `davis-voucher`; `cja-compensation`; `ghg-product-standard`

###### Gasoline for a provider-operated car (`motor_gasoline`)

Include fuel only for a gasoline car operated by the provider for case work, including a staff-operated reimbursed trip if actual operation and fuel attribution are evidenced. Link upstream fuel supply separately from tailpipe emissions.

- Selected flow: Motor gasoline
- Flow property / unit: Volume / L
- Amount rule: Use measured case fuel or prorate actual vehicle fuel for a matched interval using evidenced operating conditions and trips. A reimbursement amount supplies no fuel volume.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gasoline`
- Sources: `cja-compensation`; `ghg-product-standard`

#### Outputs

##### Product flows

###### Completed trial-stage defense (`completed_defense`)

Record one supported service through entry of judgment. The count is independent of hearing count, sentence, case merits and outcome, working hours, voucher records and payment.

- Selected flow: Completed external CJA trial-level criminal defense
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_case`
- Sources: `davis-voucher`; `davis-judgment`; `cja-appointment`

##### Waste flows

###### Office paper waste (`waste_office_paper`)

Include waste generated by the provider during the service interval. Link documented treatment of that stream, including secure destruction when procured, and avoid duplicate handling or treatment coverage.

- Selected flow: Waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Use separately measured case waste or its justified share of the measured paper waste batch.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-standard`

##### Elementary flows

###### Provider-operated car exhaust (`fossil_co2_tailpipe`)

Model the direct fossil CO2 associated with case-attributed fuel combustion by the provider when evidenced. Keep any material methane and nitrous oxide emissions separate. Leave carrier exhaust inside the transport inventory when covered.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Use actual measurements or multiply case-attributed fuel consumption by an evidenced fossil CO2 factor for the fuel, geographic context and combustion source, with matched units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_combustion`
- Sources: `ghg-product-standard`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_case_split | Shared work and travel | Assign direct work and directly measured resources to the matched case. Split activities and route legs that serve multiple matters or a personal purpose using recorded task time or journey data with a causal link to the resource. Use recorded activity and travel even when a court applies a reimbursement limit or proration. | davis-voucher; cja-compensation; ghg-product-standard |
| a_pool | Shared resource pool | Apply a documented physical driver matched to the resource, site and period after subtracting direct assignments. Use metered load, workload-linked device hours, comparable occupied workstation hours, or measured storage volumes over time as applicable. Document all other pool users, reconcile residuals and test driver sensitivity for material shares. | ghg-product-standard |
| a_single_output | Service delivery and overlap | Count one service. Court submissions, attorney working time, voucher allowances, expense items and the judgment itself are evidence or financial events. Assign separately purchased work once to its documented procurer and do not attribute a court or client inventory to provider operations. Count activity for corrections and resubmissions within scope under the original case key. | cja-statute; cja-compensation; davis-judgment; ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | trial_defense | Completed defense | Appointment, performance and judgment trail | Pseudonymous defendant-case-appointment key, provider role, effective date, trial occurrence, judgment identifier and entry date, any split mandate or transfer, trial-window reconciliation | Match the appointment and defense activity to the entered trial judgment. Verify attorney and interval using controlled records. | Item(s) | Per appointment or case event | From appointment to judgment entry | Provider and court interface | per reference flow | Appointment record, provider completion reconciliation, entered judgment and event evidence |
| cp_work | trial_defense | Activity and purchasing attribution | Work log, scope and purchasing reconciliations | Case key, actor role, site, date, stage, activity category, actual time, billed or recommended time where available, own work or supplier, procurer and supplier scope | Match actual activity and distinct external service responsibilities by dated event. Record unbilled work, exclude other phases, and keep administrative payment status separate. | h | Per event | From appointment to judgment entry | All in-scope work sites | per reference flow | Permissioned redacted records, activity ledger and scope match |
| cp_power | trial_defense | Worksite electricity | Meter and occupancy or device logs | Site, voltage, geography, kWh, interval, equipment coverage, case and pool driver | Match directly measured power or interval-matched submeter and shared use records. | kWh | Per meter interval | From appointment to judgment entry | Provider and in-scope remote work sites | per reference flow | Meter reading or utility statement and driver reconciliation |
| cp_device | trial_defense | Laptop manufacture | Asset and use records | Configuration, device mass, case use, total useful lifetime use and life basis | Match the actual device to stock or manufacturer records and case use logs. | kg | Per device used | Case interval and evidenced device life | Actual device use sites | per reference flow | Asset and work log, manufacturer or measured configuration data and life uncertainty |
| cp_storage | trial_defense | Hosted case-file storage | Supplier usage and coverage | Service, region, case storage volume, interval hours, allocation, backup and network coverage | Match metered usage and actual supplier boundary. Use case-specific usage or reconcile the shared storage pool. | GB h | Each measured or billed interval | From appointment to judgment entry | Actual hosting region | per reference flow | Supplier usage and metadata on included layers |
| cp_paper | trial_defense | Printing paper | Supply and print records | Grade, issued sheets, sheet area, grammage, reprints, waste and weight | Weigh separately or reconcile actual sheets with stock and size or grammage evidence. | kg | Each run or material issue | From appointment to judgment entry | Printing locations | per reference flow | Print records and weight or stock specifications |
| cp_hired_car | trial_defense | Purchased passenger-car travel | Itinerary and carrier evidence | Case key and purpose code, mode, operator, leg kilometres, passengers, shared leg split | Match actual event legs to itinerary, carrier records or a verified distance source and distinguish other modes. | passenger-km | Each completed leg | From appointment to judgment entry | Actual routes and operators | per reference flow | Evidence of performed trip, leg distance and case attendance |
| cp_gasoline | trial_defense | Gasoline for provider-operated car | Vehicle, trip and fuel log | Vehicle class, fuel, fuel volume, work leg interval and route, operating conditions, attributable split | Match fuel records or attributable fuel readings to performed case legs. Reconcile shared trips to actual operating records. | L | Per leg or matched fuel period | From appointment to judgment entry | Provider-operated routes | per reference flow | Verified vehicle and fuel records, itinerary and shared-trip split |
| cp_waste | trial_defense | Office paper waste | Paper waste dispatch or batch record | Site, stream, mass, case share, timing, handling and receiving treatment | Weigh attributable paper waste or derive the case share of a weighed batch and verify its treatment. | kg | Per batch | Provider generation in the service interval | Provider site and receiving treatment | per reference flow | Weight evidence and stream-specific handling and treatment records |
| cp_combustion | trial_defense | Fossil carbon dioxide to air | Emissions measurements or factor and fuel record | Fuel litres, fossil combustion factor and units, territory, applicability, operating coverage and factor source | Use measured combustion emissions where available. Otherwise match the validated factor to actual in-boundary fuel, with consistent units. | kg | Per in-scope combustion record | From appointment to judgment entry | Provider-operated routes | per reference flow | Measured emissions or applicable documented factor and reconciled fuel record |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_unique_defense | completed_defense | Match and deduplicate the defendant, case and eligible external provider's appointment. Count one when completion criteria are verified. Resolve duplicate vouchers, amendments and dockets to the same modeled output. | cp_case, cp_work | completed reference output count | davis-voucher; davis-judgment; cja-appointment |
| allocate_measured_pool | office_electricity, laptop, hosted_storage, waste_office_paper | Remove directly assigned quantities and their corresponding driver contributions from the measured pool. Multiply the remaining quantity by the ratio of case driver to the remaining total for the same resource and interval. Reconcile direct and shared allocations, unallocated residual and the measured total. Convert attributed electricity in kWh to MJ using factor 3.6. | cp_power, cp_device, cp_storage, cp_waste, cp_work | attributable environmental exchange | ghg-product-standard |
| sum_one_service | all inventory rows | Sum each separately identified exchange attributable to the single eligible case service during its interval. Preserve each exchange's physical unit and one verified output as the denominator. Retain specific resource calculations and document unresolved coverage. | cp_case, cp_work, attributable exchanges | amount per reference flow | ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_completion | Appointment and trial closeout | Verify matching direction, role, time, trial and judgment record plus provider reconciliation of the service cutoff. Mark empty, substituted-out or ongoing representation ineligible. Public records may support historical operational evidence with incomplete provider inventory. | Appointment and docket, case-stage ledger and redacted provider records |
| dq_money | Work and voucher status | Distinguish performed activity, claimed, recommended, approved and disbursed amounts. Reconcile personnel, procurement responsibility and all known activity adjustments and avoid treating fee categories as physical resource data. | Time and expense records, any authentic reimbursement approval or payment evidence, trip and supplier records |
| dq_coverage | Physical exchanges | Identify the actual work site, transport operator and mode, utilities, equipment, digital providers, paper, delivery, waste and direct emissions. Separate documented zero, outside scope and unknown. For shared pools retain numerator, denominator, period, measured total and residual. | Time-matched meters and logs, supply and partner records, documented gaps |
| dq_privacy | Confidential case records | Keep privileged communications, case merits, tactical detail, identifying documents and precise sensitive locations out of exchange records and public datasets. Retain pseudonymous keys, broad event codes, quantities, allocation evidence and minimal verification metadata under applicable access controls. | Authorized access, controlled traceability and reviewed de-identified extracts |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_provider | Service applicability | Require one external CJA provider's effective appointment for one defendant in a non-capital U.S. federal district case, completion of the trial and matched judgment entry. Confirm provider and scope continuity from appointment to cutoff and disclose predecessor work, separate mandates and out-of-boundary stages. | unsd-cpc3-criminal; cja-appointment; davis-voucher; davis-judgment; davis-appeal |
| v_reference | Reference amount | Require the same pseudonymous key in the appointment, provider reconciliation and trial judgment evidence. Count one trial-level service for the key and keep each filing, appearance, resubmission and payment from generating an extra count. | davis-voucher; davis-judgment; cja-compensation |
| v_inventory | Environmental evidence | Require traceable physical or service activity data for each material applicable exchange and verify attribution, supply-chain overlap and units. Reject quantities inferred solely from work time, elapsed dates, fee schedules, reimbursements or monetary amounts. Report amount and identity gaps distinctly. | davis-voucher; cja-compensation; ghg-product-standard |
| v_confidentiality | Disclosure and source provenance | Verify that an authorized reviewer can validate the case match and physical amounts without publishing client information, nonpublic invoices or litigation material. Verify limitations, unresolved resource coverage and the approved disclosure basis. | cja-disclosure; ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional unit process for one eligible completed external CJA trial-level defense |
| downstream_use | Inventory for decision makers assessing the provision of trial-level criminal defense services by an external appointed provider |
| allowed_use | Model provider-side environmental exchanges for a route-matched service with evidenced completion and resource applicability |
| excluded_use | Comparison of case merits, attorney quality or court outcomes, legal advice, fee or staffing prediction, courthouse or criminal justice footprint, and application to different representation routes |
| required_metadata | Reference qualifiers, provider and recipient interfaces, site, time and supplier coverage, treatment of shared activity, verified completion and evidence provenance |
| required_quality_disclosure | Physical measurement basis and coverage, transport allocation and direct emissions, provider procurement boundary, cutoffs, evidence access and unresolved inputs or units |
| update_trigger | Change to appointment or completion scope, resource or supplier boundaries, methodology, or data coverage materially affecting the service inventory |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-criminal | official_guidance | [UNSD CPC 3.0 Explanatory Notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=410), PDF p. 410, subclass 82110 | Criminal representation, advice and related evidence and witness work in the broader subclass |
| cja-statute | standard | [18 U.S.C. § 3006A](https://uscode.house.gov/us/usc/119-118/t18/s3006A/), subsections (a)–(e) | Appointment model, private counsel participation, compensation and separately authorized services |
| cja-appointment | official_guidance | [U.S. Courts, Guide to Judiciary Policy, Vol. 7A, Ch. 2 § 220](https://www.uscourts.gov/administration-policies/judiciary-policies/guidelines-administering-cja-and-related-statutes-5), §§ 220.10, 220.15, 220.20, 220.25 and 220.30 | Status and documented appointment of counsel and continuing representation under current guidance |
| cja-compensation | official_guidance | [U.S. Courts, Guide to Judiciary Policy, Vol. 7A, Ch. 2 § 230](https://www.uscourts.gov/administration-policies/judiciary-policies/guidelines-administering-cja-and-related-statutes-6), §§ 230.30, 230.33, 230.50, 230.56, 230.60, 230.63, 230.66 and 230.76 | Current voucher handling, prorating, substitution, travel, overhead and contemporaneous records |
| cja-disclosure | official_guidance | [U.S. Courts, Guide to Judiciary Policy, Vol. 7A, Ch. 5 § 530](https://www.uscourts.gov/administration-policies/judiciary-policies/guidelines-administering-cja-and-related-statutes-15) | Controlled disclosure of CJA payment records |
| davis-voucher | dataset | [S.D. Fla. 1:17-cr-20582, D.E. 77](https://www.govinfo.gov/content/pkg/USCOURTS-flsd-1_17-cr-20582/pdf/USCOURTS-flsd-1_17-cr-20582-0.pdf), February 8, 2018, pp. 1–2 on appointment and disposition, pp. 2–4 on voucher | Actual external appointment, delivered trial work, claimed activity and expense categories, and magistrate recommendation |
| davis-judgment | dataset | [S.D. Fla. 1:17-cr-20582, D.E. 61, Judgment in a Criminal Case](https://www.supremecourt.gov/DocketPDF/20/20-6486/161270/20201119154104144_davis%20rakeem%20cert%20petition%20final%20to%20file.pdf#page=53), p. 1 of the signed judgment reproduced in Supreme Court docket 20-6486, Appendix 28 | Matching trial-level counsel and judgment, date sentence imposed and date judgment entered |
| davis-appeal | dataset | [Eleventh Circuit No. 18-10140, opinion on remand](https://media.ca11.uscourts.gov/opinions/unpub/files/201810140.rem.pdf), April 20, 2020, pp. 1–3 | Separate appellate case, origin in the district case, and later remand proceedings |
| ghg-product-standard | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf), chapters 7–9 | Activity boundary, upstream coverage, primary resource records and allocation |
