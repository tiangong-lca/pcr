---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-electrical-household-appliances
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Workshop drain-pump replacement for household washing machines

## 1. Scope and Applicability

This method covers an independent workshop replacing a confirmed failed drain pump in a customer-owned household electric washing machine with no drying function. The customer retains ownership while the workshop has temporary custody. The service ends when the workshop documents successful drain, leak and applicable functional checks and hands the same serial-numbered machine back to the customer or the customer's authorized recipient.

The UN explanatory notes include maintenance and repair of household-type clothes washing machines in the electrical household appliance subclass. This service is a narrower route within that subclass, which also covers other maintenance, repair and appliance types. The EU ecodesign regulation distinguishes household washers from washer-dryers and identifies pumps and technical information for professional repair. The JRC repairability study identifies drain-pump failures in household washers. These sources establish the equipment and repair context. The workshop's own records establish the fault, parts, checks and quantities for each job. [Sources: `unsd-cpc3-87151`, `eu-washer-ecodesign-2019`, `jrc-washer-repairability-2019`]

Exclude standalone diagnosis, blockage clearing without pump replacement, repairs to other components, field service, work on commercial equipment or washer-dryers, separate delivery or installation at the customer's premises, and appliance manufacture, remanufacture or refurbishment for resale. Count no completed service for failed, declined, abandoned or unreleased jobs. Model subsequent household washing, future repair, appliance retirement and any prospective extension of useful life in a separately defined study if required.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-electrical-household-appliances |
| classification_refs | CPC 3.0 87151 (narrower) |
| covered_products | Completed workshop replacement of a failed drain pump in a customer-owned standalone household electric washing machine with no drying function |
| excluded_products | Standalone diagnosis, unsuccessful jobs, other component work, commercial washers, washer-dryers, field service, installation and appliances prepared as goods for resale |
| representative_product | One completed, accepted drain-pump replacement and same-machine return by the independent repair workshop |
| production_route | Workshop acceptance and fault confirmation → compatible replacement drain pump installed → recorded drain, leak and applicable functional checks → same-unit release, with traceable removed-part disposition |
| market_state | Accepted repair service for a customer-owned machine returned to customer custody |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Restore the drain function of one identified washing machine by replacing its failed drain pump at a workshop |
| How much | One completed and accepted repair order covering one washing machine |
| How well | The shop records a confirmed drain-pump failure, a compatible replacement, successful drain and leak checks, and the outcome of all other checks required for release under the site's applicable model-specific procedure. The same serial-numbered machine is released after the required checks pass. |
| How long or cycle | One repair cycle from workshop acceptance through documented final release, with workshop management of attributable residuals tracked through the first documented transfer |
| reference_flow_link | `completed_repair` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed household washing machine drain-pump replacement service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Workshop and observation period, repair-event identifier and protected serial linkage, manufacturer and model with household washer configuration and no drying function, customer ownership and handoff, confirmed drain-pump fault, pump identifier and condition, check record and applicable acceptance criteria, intake and release dates, allocation and test-media basis, removed-part disposition and wastewater destination |

Declare the qualifiers in the dataset or linked controlled records. Use a stable pseudonymous key in shared data and retain the serial crosswalk in authorized workshop records. The count represents the delivered service. The customer's appliance remains a custody item throughout.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_completed` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count each qualifying completed repair event once after acceptance and release of the same appliance. Reconcile duplicate tickets or attempted fixes to the event. Use the count only for the matched cohort of eligible repairs. |
| `electricity_basis` | workshop_electricity | Energy `93a60a56-a3c8-11da-a746-0800200c9a66` | kWh | Retain metered kWh and convert to MJ by multiplying by 3.6 only when required by the linked dataset. Reconcile test and overhead readings with their matching meter windows. |
| `water_basis` | test_tap_water, repair_wastewater | Volume `93a60a56-a3c8-22da-a746-0800200c9a66` | m3 | Convert measured litres to m3 by dividing by 1,000. Track supplied and discharged water separately. Reconcile intake residual liquid, retained liquid, collected spills and other documented water balance terms on the same basis. |
| `pump_disposition_basis` | replacement_pump, removed_pump_waste | Number of items for part reconciliation and mass for waste | Item(s), kg | Preserve actual pump issue, installation, return and removal counts. Use measured net pump waste mass for the waste exchange. Count and mass are separate observations unless a compatible measured unit mass supports conversion. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An identified customer-owned household electric washing machine with no drying function is accepted at the workshop gate with an unresolved drain fault. The workshop confirms a failed drain pump before assigning the covered route. Record arrival condition and any retained liquid. |
| starting_condition_role | foreground_start |
| product_classification_scope | One successful drain-pump replacement service plus same-machine release, within electrical household appliance repair |
| recursive_input_rule | Separate unrelated bundled tasks. If a constituent service is subcontracted, declare its actual gate and linked inventory once and disclose the transfer. A fully outsourced repair or a repair with an unverified site boundary falls outside this workshop dataset. |
| upstream_dataset_requirement | Link actual replacement part and relevant packaging supply, attributable inbound part logistics, electricity and water providers, and evidenced waste collection and treatment beyond the workshop handoff. Document an unresolved link as a coverage gap. |
| disclosure | State repair gate, fault confirmation, appliance custody, model-specific acceptance record, workshop location and reporting period, part source and condition, test conditions, utility allocation, residual routes and any separate capital treatment. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `intake_to_release` | `drain_pump_repair` | Include intake and fault confirmation for the accepted job, pump replacement, service-related trials and rework through final acceptance, cleanup and release of the same machine. Record the repair method identifier, service provider and outcomes as evidence. Qualified staff apply model-appropriate instructions and applicable requirements. This method specifies inventory and documentation. | unsd-cpc3-87151, eu-washer-ecodesign-2019, jrc-washer-repairability-2019 |
| `appliance_custody` | `drain_pump_repair` | Record the same in/out serial linkage and customer custody. Omit the pre-existing washer's manufacture, prior use and upstream burdens from transferred custody. Include actual replacement inputs regardless of whether the customer or workshop supplied them. Exclude the customer's delivery, pickup, installation and post-release use from the workshop service. | unsd-cpc3-87151 |
| `residual_destinations` | `removed_pump_waste`, `repair_wastewater`, `pump_carton_waste` | Include attributable on-site segregation, temporary storage and first transfer, even if the batch transfer follows appliance release. Record actual holder, route and destination. Link onward transport and treatment once when modelling the connected life cycle. A sewer discharge is a transfer to a receiving system. If the site discharges directly to the environment, account for the actual elementary releases separately with supporting evidence. | |
| `scope_of_overhead` | `drain_pump_repair` | Include attributable operating energy and materials. Disclose fixed workshop and test-equipment capital separately. Where the study includes capital, use a separate declared module. | ghg-product-inventory |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| drain_pump_repair | Workshop drain-pump repair, checks and same-machine release | required | Identified in-scope washer and same-unit custody, confirmed fault, replacement and documented successful checks and release | foreground_production | per reference flow |

### Process: Workshop drain-pump repair, checks and same-machine release (`drain_pump_repair`)

#### Inputs

##### Product flows

###### Replacement drain pump (`replacement_pump`)

Identify the actual compatible drain-pump assembly and record whether it is new or recovered. Treat materially different supply conditions separately.

- Selected flow: Household washing machine replacement drain pump
- Flow property / unit: Number of items / Item(s)
- Amount rule: Count net pumps consumed on matched repair events. Exclude unused returns to stock and retain replacements consumed in same-event rework.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-washer-ecodesign-2019`, `jrc-washer-repairability-2019`

###### Attributable workshop electricity (`workshop_electricity`)

Meter diagnosis and check runs, including repeated trials, as an identified subtotal. Keep the subtotal distinct from other direct and allocated workshop power within this single provider exchange.

- Selected flow: Low-voltage workshop grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum attributable test and non-test electricity and the supported share of the residual meter pool once.
- Value mode: Calculated from foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

###### Supplied tap water for workshop checks (`test_tap_water`)

Record municipal tap water supplied for diagnostic, drain and other functional checks when used. Record other actual water sources as separate exchanges.

- Selected flow: Municipal tap water
- Flow property / unit: Volume / m3
- Amount rule: Sum observed supplied water, including repeated tests, and convert from litres as needed.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

###### Corrugated replacement-pump carton (`pump_carton`)

Record this carton only when provided for the installed pump and not already included in the linked part supply burden. Account for any physical discard regardless of that upstream modelling choice.

- Selected flow: Corrugated fibreboard carton
- Flow property / unit: Mass / kg
- Amount rule: Use the actual net mass attributable to the cohort's pumps from weighing or verified supplier packaging records.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

#### Outputs

##### Product flows

###### Completed workshop service (`completed_repair`)

The delivered output is the completed repair. Use the acceptance record to count one service and record appliance handback in the custody ledger.

- Selected flow: Completed household washing machine drain-pump replacement service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-87151`, `eu-washer-ecodesign-2019`, `ghg-product-inventory`

##### Waste flows

###### Discarded drain pump (`removed_pump_waste`)

Track each removed pump's custody. Record this exchange for discarded pumps handed to a waste receiver. Record customer handback or supplier return as its actual custody route and model the verified downstream route, where known.

- Selected flow: Discarded household washing machine drain pump
- Flow property / unit: Mass / kg
- Amount rule: Use the net mass of attributable discarded pumps, excluding packaging and separately measured liquid. Include a pump removed in rework if discarded to the same stream.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

###### Workshop washer wastewater to sewer (`repair_wastewater`)

Include washer test wastewater and identified intake residual liquid if sent to the same sewer. Record each different receiving route as a distinct exchange where applicable.

- Selected flow: Household washing machine repair wastewater discharged to sewer
- Flow property / unit: Volume / m3
- Amount rule: Use measured discharge or a disclosed balance based on observed service water, intake liquid, retention, spills and other relevant terms. Count each discharge once.
- Value mode: Calculated from foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

###### Discarded corrugated carton (`pump_carton_waste`)

Include only discarded corrugated packaging attributable to pump replacement. Document a different physical material or receiving route separately.

- Selected flow: Discarded corrugated fibreboard carton
- Flow property / unit: Mass / kg
- Amount rule: Use the attributable net mass discarded, reconciled to observed carton disposal and any separately evidenced reuse or return.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

Record any other observed attributable exchange, such as a separately supplied gasket, as its own concrete flow. Record site evidence of absent, measured-zero and missing exchanges distinctly. This workshop profile has no default quantity range, discharge composition or test consumption factor.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_assignment` | `drain_pump_repair` | First subdivide bundled work and directly assign metered quantities, consumed parts, attributable waste and check runs to each event. Keep diagnosis-only, failed, open or unrelated jobs in separate records with their own loads. Include all linked trials and rework before final release in the accepted event. Disclose the observed outcome breakdown with the successful-service profile. | ghg-product-inventory, jrc-washer-repairability-2019 |
| `shared_workshop` | `workshop_electricity` | Deduct measured and separately attributable loads from the matched facility meter pool before distributing the remainder. Use a documented causal driver, such as occupied bay time for a supported bay load, across all users of that pool, including ineligible jobs and any separately evidenced idle or non-repair share. Disclose the evidence and unallocated remainder. | ghg-product-inventory |
| `no_coproduct_credit` | `completed_repair`, `removed_pump_waste` | Attribute repair resources to the service. Returned customer equipment and documented waste or returned parts are custody or residual transfers. Retain physical amounts and actual destinations. A separate recovery allocation or counterfactual scenario needs its own evidence and boundary. | ghg-product-inventory |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use the site record methods below to collect and audit quantities. The flow cards cite rules for choosing that evidence. Assign formal exchange-level collection links only after verifying the exact exchange identities.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | drain_pump_repair | Repair-event and custody ledger | work_order | Protected serial key, event and linked tickets, model and type, intake and ownership, fault finding, part confirmation, check criteria and results, status and release recipient/date | Reconcile intake, technician sign-off, complete check evidence and same-unit release record. Retain counts of outcomes and the release cohort. | Item(s) | Every event and status change | Declared release period with full event histories, including activity before the reporting window where applicable | Identified workshop | Count unique qualifying accepted releases in the declared cohort | Sample linked work orders, completed check records and handoff receipts |
| cp_parts | drain_pump_repair | Part and packaging ledger | material_record | Event key, part number and condition, units issued, fitted, rejected or returned, source, carton mass and included supplier burden | Match stock issue and return to technician and supplier records. Weigh packaging or use traceable supplier net weights. | Item(s), kg | Every part movement or metered batch | Actual activity for matched released events | Workshop stock and documented part suppliers | Sum matched net part use and separately reported packaging | Issue and return slips, final fitted part identifier, receipts and scale records |
| cp_utilities | drain_pump_repair | Utility and driver ledger | meter_record | Event and test run key, time, meter and interval, workshop loads and drivers, kWh, supplied water volume, supply source, discharge volume or balance terms | Record actual run measurements, match site meters and identify nonoverlapping pools, corroborate water volumes and discharge routes. Use calibrated metering or traceable volumetric records. | kWh, L or m3, driver units | Each run, plus every relevant facility metering interval | All use by matched events and the complete shared-meter windows that contain it | Named workshop and relevant providers | Sum direct use and supported residual shares for the same cohort | Meter checks, timestamp and unit reconciliation, allocation worksheet and provider records |
| cp_residuals | drain_pump_repair | Residual and custody ledger | transfer_record | Event or attributable batch, stream identity, condition, net mass or volume, storage stock, holder, receiver, destination and transfer date | Reconcile measured residuals to transfers and opening and closing storage. Link recipient and final treatment where evidenced. | kg, L or m3 | Each event or documented transfer batch | Actual event generation through first documented transfer or substantiated closing stock | Workshop, sewer operator and identified recipients | Summarize cohort generation by atomic stream and evidenced destination | Scale and volume records, stock ledger, return slips, transfer receipts and route evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `cohort_normalization` | all inventory rows | For each exchange divide the matched cohort total by its positive count N of accepted released repair events once. Assign full event history to the final release cohort and match partial meter or stock intervals by the underlying event or documented allocation. An open, declined or unsuccessful event has zero completed output and its separate loads stay outside the successful-service numerator. Preserve matched pre-release rework. | cp_order, cp_parts, cp_utilities, cp_residuals | Exchange quantity per reference flow | ghg-product-inventory |
| `electricity_reconciliation` | workshop_electricity | For each meter interval retain the directly attributed diagnosis and check kWh as a separate subtotal. Add the other directly attributed kWh and the matched residual kWh multiplied by the cohort's share of the causal driver. Deduct all separately counted kWh before apportioning the residual. Report the reconciled total once for this provider. | cp_order, cp_utilities | Attributable kWh before normalization | ghg-product-inventory |
| `liquid_reconciliation` | test_tap_water, repair_wastewater | Retain measured supplied and drained volumes when available. If discharge is calculated, reconcile supplied water plus intake liquid released with measured retention, losses or diverted collection in the same event. Document any unresolved difference and the receiving route. | cp_order, cp_utilities, cp_residuals | Distinct supplied and discharged volumes before normalization | |
| `part_and_waste_reconciliation` | replacement_pump, removed_pump_waste, pump_carton, pump_carton_waste | Reconcile pump issues to fitted units, pumps consumed in rework and unused returns. Reconcile each removed pump across discard, return or retained custody. For batched waste reconcile attributable generation with transfers plus closing stock minus opening stock, after removing documented external additions. Verify nonoverlapping weighings for pumps and carton. | cp_order, cp_parts, cp_residuals | Matched part counts and net waste mass before normalization | |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_release | completed_repair | Keep traceable fault confirmation, fitted part identity, successful drain, leak and other required check results, and same-machine release before counting an event. | cp_order, cp_parts |
| dq_utility_windows | workshop_electricity, test_tap_water, repair_wastewater | Document meter scope, timing, calibration and any supported allocation or balance. Identify an uncovered interval and distinguish an evidenced zero from missing data. Product-label consumption or ecodesign test values give no repair test quantity. | cp_utilities, cp_residuals |
| dq_custody | removed_pump_waste, repair_wastewater, pump_carton_waste | Record the custody and receiving route or an explicit destination gap. Keep wastewater sent to a receiver distinct from elementary discharge. | cp_residuals |
| dq_comparability | all inventory rows | Separate or justify pooling of materially different washer types, pump conditions, test procedures, sites and utility or treatment conditions. State sampling coverage and exclusions. | Event register, provider records and data quality assessment |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_completed_service` | `completed_repair` | Verify one counted service per unique eligible order, with the same customer-owned household washer at both gates, confirmed drain-pump failure, compatible replacement, passed drain and leak checks and all other required checks evidenced before final release. Exclude diagnosis-only, non-qualifying or unsuccessful jobs from the count. | unsd-cpc3-87151, eu-washer-ecodesign-2019, jrc-washer-repairability-2019 |
| `validate_cohort` | all inventory rows | Verify N is positive, exchange totals and N refer to the same qualifying releases, records span each full job, repeated work is not counted twice, and each shared driver covers the matching meter pool. Flag a missing denominator or unresolved residual allocation. | ghg-product-inventory |
| `validate_physical_balance` | replacement_pump, removed_pump_waste, test_tap_water, repair_wastewater, pump_carton_waste | Check recorded pump counts and net waste masses, liquid balance and transfers against the independent intake, issue, meter and waste records. Review the actual recipient and any unknown treatment. | |
| `validate_model_claims` | `drain_pump_repair` | Report checks completed, exclusions and unresolved identities, providers, applicable exchanges and destinations. Stop short of complete linked inventory if evidence is missing. The acceptance record supports the service gate. Product certification, useful-life, avoided manufacture, ongoing use and broad subclass claims require separate evidence and study boundaries. | unsd-cpc3-87151, eu-washer-ecodesign-2019, jrc-washer-repairability-2019 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | household_washing_machine_drain_pump_replacement_service |
| downstream_use | An identified repair-service input in an appliance use-phase or maintenance scenario |
| allowed_use | One compatible workshop replacement with matched equipment and pump condition, applicable acceptance, geography, utilities and residual routes |
| excluded_use | All household appliance repairs, standalone diagnostics, failed repairs, appliance or pump manufacturing, on-site installation, whole appliance life, product certification or lifetime extension claims |
| required_metadata | Required qualifiers, released cohort and status breakdown, collection and allocation basis, site/provider and recipient links, retained and unresolved scope and data-quality evidence |
| required_quality_disclosure | Site and period coverage, uncertainty and missing ranges, evidence status of exchange and provider identities, measured and calculated shares, any excluded resources and unknown treatment routes |
| update_trigger | Changed washer configuration, pump condition or supply, test and release criteria, workshop meter or allocation, water discharge or waste destination, or evidence that changes route coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87151 | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, printed p. 468, subclass 87151. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Household clothes washer repair context and scope of the parent subclass |
| eu-washer-ecodesign-2019 | official_guidance | Commission Regulation (EU) 2019/2023, Article 2 and Annex II point 8(1) and (3). https://eur-lex.europa.eu/eli/reg/2019/2023/oj/eng | Separate equipment definitions, pumps as spare parts and use of model-specific professional repair information. The EU rules provide technical context for this profile. |
| jrc-washer-repairability-2019 | literature | European Commission Joint Research Centre, Analysis and development of a scoring system for repair and upgrade of products, JRC114337, 2019, sections 3.4.2 and 3.4.3.3. https://publications.jrc.ec.europa.eu/repository/bitstream/JRC114337/jrc114337_report_repair_scoring_system_final_report_v3.2_pubsy_clean.pdf | Drain-pump failure and diagnostic evidence context for household washers. Adopt no repair frequency, test quantity or performance estimate from the study. |
| ghg-product-inventory | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, chapter 8, sections 8.2 and 8.3.1, and chapter 9, tables 9.1 and 9.2. https://ghgprotocol.org/product-standard | Site-specific activity records and data-quality documentation, subdivision, causal physical allocation and separate recovery modelling |
