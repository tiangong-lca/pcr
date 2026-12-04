---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-computers-and-peripheral-equipment
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Workshop power-supply replacement for OptiPlex Tower 7020 desktops

## 1. Scope and Applicability

This method covers workshop replacement of a confirmed failed internal power-supply unit (PSU) in a customer-owned Dell OptiPlex Tower 7020 business desktop. An authorized workshop replaces the complete manufacturer-designated field-replaceable module with a new module verified for the installed configuration. The same asset passes the documented hardware acceptance checks and is handed back to the customer or the customer's authorized recipient. The customer retains title during the workshop's temporary custody.

UNSD explicitly includes desktop computer maintenance and repair in CPC 3.0 subclass 87130. This route represents a narrower part of that subclass. The Dell owner's manual identifies the replaceable module and supports recording PSU and model-specific system hardware checks. The workshop's records establish each fault, parts used, energy consumed and acceptance. [Sources: `unsd-cpc3-87130`, `dell-7020-owner-manual`, `dell-7020-hardware-diagnostics`, `dell-psu-bist`]

Keep standalone diagnostics, other parts and models (including the Tower Plus and small-form-factor variants), server, laptop and peripheral repair, module or board component overhaul, on-site work, and refurbishment or resale of whole desktops outside this route. New PC and peripheral installation is separately classified under CPC 87332. Standalone electrical apparatus repair, such as motor and transformer repair, is separately described by CPC 87152. Software, firmware and security work and access to customer data are outside the service. [Source: `unsd-cpc3-87130`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-computers-and-peripheral-equipment |
| classification_refs | CPC 3.0 87130 (narrower) |
| covered_products | Completed workshop replacement of the failed internal PSU of a customer-owned Dell OptiPlex Tower 7020 with a new configuration-compatible complete module |
| excluded_products | Standalone diagnosis, other models or parts, component overhaul, peripheral work, new computer installation, software or security work, and refurbishment or resale |
| representative_product | One accepted workshop PSU replacement with same-desktop handback |
| production_route | Authorized workshop intake and fault confirmation → complete module exchange → PSU and system hardware checks → accepted same-unit handback and documented old-module disposition |
| market_state | Accepted repair service on a customer-owned business desktop returned to customer custody |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Restore the power-supply function of one eligible desktop through a workshop module exchange |
| How much | One accepted and released repair event for one identified desktop |
| How well | A recorded finding verifies the internal PSU failure. The fitted new module is compatible with the recorded configuration. The desktop passes the applicable PSU check, reaches the documented pre-boot hardware endpoint, and passes the model-specific checks required by the workshop before same-unit handback. |
| How long or cycle | One repair cycle from workshop intake through documented handback, including linked work before release and attributable on-site residual handling through first transfer |
| reference_flow_link | `completed_psu_repair` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed OptiPlex Tower 7020 workshop PSU replacement service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Workshop and release period, repair event and protected asset key, exact model and configuration, customer ownership and custody, confirmed failed PSU, replacement part identifier and new condition, acceptance criteria and results, intake and handback dates, electricity measurement and allocation basis, old-module holder and disposition |

Declare these qualifiers in the data package or linked evidence. Use a protected asset key for continuity and maintain the serial crosswalk in authorized shop records. The delivered service is the counted reference product. Record the desktop itself in the custody ledger, with no purchase or sale of the asset by the workshop.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_event_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count once per qualifying event on one asset after passed checks and documented same-unit handback. Join tickets and repeat attempts for the same unresolved fault to the event. Use that release cohort throughout. |
| `electricity_basis` | workshop_electricity | Energy `93a60a56-a3c8-11da-a746-0800200c9a66` | kWh | Retain meter kWh and multiply by 3.6 only when the linked inventory requires MJ. Declare the meter boundary, including the desktop and applicable bench and test instruments, before matching facility measurements. The PSU nameplate rating does not measure energy drawn. |
| `part_and_waste_basis` | replacement_psu, discarded_psu, replacement_carton, discarded_carton | Number of items for modules and mass for observed packaging and waste | Item(s), kg | Reconcile modules as counts. Use separately observed net mass for cartons and waste. Use a traceable compatible unit mass for any count-to-mass conversion and distinguish part and packaging mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The workshop accepts an identified customer-owned OptiPlex Tower 7020 with a reported power fault. The covered route requires a verified failed internal PSU and customer authorization. |
| starting_condition_role | foreground_start |
| product_classification_scope | Accepted workshop exchange of a factory-replaceable failed PSU in the specified desktop family with same-unit handback |
| recursive_input_rule | Keep work on the same fault within the original repair event. Do not use this service as its own upstream input. Separate unrelated bundled services and keep fully outsourced repair outside this workshop profile. |
| upstream_dataset_requirement | Link actual compatible new PSU supply, attributable supply transport, workshop electricity, separately modelled packaging where applicable, and documented onward waste transport and treatment when extending the system beyond the foreground gates. Disclose any unverified links. |
| disclosure | State the asset and part configuration, release gate, included meter pools, use of shared equipment or capital, exclusions, and residual ownership, storage and actual destinations. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `intake_to_handback` | workshop_psu_repair | Include intake, attributable fault confirmation, complete module exchange, all associated tests and repeat work through successful acceptance and same-unit handback, and attributable workshop residual handling. Record the service procedure identifier and hardware check results without collecting customer files or credentials. | unsd-cpc3-87130, dell-7020-owner-manual, dell-7020-hardware-diagnostics, dell-psu-bist |
| `desktop_custody` | workshop_psu_repair | Match the desktop and owner at intake and release through the custody record. Leave the pre-existing desktop's manufacture, prior use, customer delivery or pickup and subsequent use outside the service. Include the actual replacement module regardless of which party purchases it, and retain evidence of supplier and attributable supply logistics. | unsd-cpc3-87130, ghg-product-inventory |
| `removed_part_route` | discarded_psu, discarded_carton | Record attributable segregation, storage and first transfer even if transfer occurs after the desktop is released. Distinguish disposal from return of property to a customer or supplier. A documented return does not establish recycling. Retain the holder, receiver, date, mass and intended route, and link evidenced downstream collection and treatment once. Keep unknown destinations and stock awaiting transfer visible. | ghg-product-inventory |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| workshop_psu_repair | Workshop PSU exchange, checks and same-desktop handback | required | Customer-owned in-scope desktop, verified failed PSU, authorized compatible exchange, recorded successful checks and same-unit handback | foreground_production | per reference flow |

### Process: Workshop PSU exchange, checks and same-desktop handback (`workshop_psu_repair`)

#### Inputs

##### Product flows

###### Compatible new power-supply module (`replacement_psu`)

Include the actual complete module used for the covered service, regardless of who procures it.

- Selected flow: New internal power-supply module for OptiPlex Tower 7020
- Flow property / unit: Number of items / Item(s)
- Amount rule: Record actual compatible new modules fitted or irreversibly consumed during the eligible event, including attributable rework. Remove unused returns to stock from net issues and reconcile the final fitted part.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `dell-7020-owner-manual`

###### Workshop electricity (`workshop_electricity`)

Record electricity drawn at the workshop for the desktop under test, active bench instruments and the attributable share of shared loads.

- Selected flow: Low-voltage grid electricity at the workshop
- Flow property / unit: Energy / kWh
- Amount rule: Use event-metered electrical energy for diagnosis, replacement and checks including repeat runs, and add the attributable share of the documented facility pool after removing loads already counted. Use a separate exchange for each other observed supply.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

###### Separately modelled module carton (`replacement_carton`)

Use this input for actual corrugated cartons whose production burden is absent from the part dataset.

- Selected flow: Corrugated fibreboard carton for an internal PSU module
- Flow property / unit: Mass / kg
- Amount rule: Record the net mass of covered cartons as a separate input only if the linked part inventory excludes their supply. Reconcile tare and supplier scope before recording this input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

#### Outputs

##### Product flows

###### Completed service (`completed_psu_repair`)

Count the delivered repair after hardware acceptance and same-unit handback.

- Selected flow: Completed OptiPlex Tower 7020 workshop PSU replacement service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `dell-7020-owner-manual`, `dell-7020-hardware-diagnostics`

##### Waste flows

###### Discarded internal PSU module (`discarded_psu`)

Use this output for a complete removed module confirmed to be waste under the evidenced disposition.

- Selected flow: Waste internal power-supply module from an OptiPlex Tower 7020
- Flow property / unit: Mass / kg
- Amount rule: Record the net mass of complete failed or trial modules documented as discarded by the workshop. Track each removed module through discard, returned custody or open disposition. Record only documented discard in this waste exchange.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

###### Discarded module carton (`discarded_carton`)

Use this output for actual discard of corrugated cartons from covered events.

- Selected flow: Waste corrugated fibreboard carton
- Flow property / unit: Mass / kg
- Amount rule: Record the measured attributable net mass of discarded cartons, including cartons whose production is already bundled with the part supply. Apply the actual receiving route to waste and keep returned packaging in the custody record.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

Record other observed attributable exchanges as individual concrete flows. Distinguish evidenced non-applicability, measured zero and missing evidence. Establish electricity, rework and waste quantities with site records. Generic repair energy, part mass, waste treatment and failure-rate ranges are unavailable for this route.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_event_assignment` | workshop_psu_repair | Subdivide work by event and assign parts, directly metered electricity and residuals to the event that used or produced them. Include all attributable trials and repeat work linked to a qualifying release. Keep unrelated, standalone-diagnosis, declined, open and unsuccessful events in separate records and disclose their activity and counts without adding them to the successful-service numerator or denominator. | ghg-product-inventory |
| `shared_electricity` | workshop_electricity | After reconciling direct readings with the facility window, remove all directly assigned loads from each corresponding pool. Allocate an attributable shared remainder with a supported causal driver such as occupied bench time for bench-related load. Use all relevant users, including nonqualifying jobs, in the matching pool and reconcile non-repair and idle loads. Disclose the evidence and any unmatched remainder. | ghg-product-inventory |
| `custody_and_residuals` | completed_psu_repair, discarded_psu, discarded_carton | Attribute the covered operation to its delivered service. Record the returned desktop and any returned failed PSU as custody transfers. For discard carry actual waste mass to the documented route. Claim no co-product, virgin-material substitution or avoided desktop manufacture from handback or routine waste transfer. | ghg-product-inventory |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use the ledgers below for site collection. Formal exchange-level collection links require verified flow identities.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_repair | workshop_psu_repair | Eligibility, results and handback | work_order | Event and linked tickets, protected asset key, model and configuration, authorization and customer title, intake and fault evidence, applicable check criteria and results, status, handback date and recipient | Join intake, service report, check runs and recipient acknowledgement on the same event and asset. Keep rejected, open and diagnosis-only records with their own status. | Item(s) | Every event and status change | Declared release window and full histories for its events, including prior activity for later release | Declared workshop | Count unique qualifying accepted handbacks in the cohort | Linked intake, diagnostic summary, technician record and handback receipt |
| cp_parts | workshop_psu_repair | Module and carton ledger | material_record | Event key, old and new part identifiers, compatibility evidence, module condition and supplier, logistics, issue, fitting, failed trials and unused returns, carton tare and supplier scope | Match issue and return slips to service and supplier records. Weigh relevant cartons separately or use traceable matching supplier net mass. | Item(s), kg | Each change in stock or custody | Full activity for matched released events | Workshop and actual suppliers | Sum consumed modules and separately modelled carton mass by cohort | Parts invoice, model and configuration match, stock records and calibrated scale evidence |
| cp_energy | workshop_psu_repair | Meter windows and drivers | meter_record | Event or run key, timestamp, meter and boundary, kWh, grid provider, shared-pool interval, direct loads and causal driver totals for all users | Read metered event or equipment kWh and reconcile against the facility pool. Record the test protocol, repeats, meter checks and allocation for nonoverlapping windows. | kWh and stated driver unit | Each run or documented sampled run and each relevant shared meter interval | Full event history and complete containing facility windows | Declared workshop and grid provider | Sum direct event loads and supported residual shares for the matched cohort | Meter readings and calibration, sample coverage, time records and allocation reconciliation |
| cp_disposition | workshop_psu_repair | Removed parts and carton disposition | transfer_record | Event or traced batch, part key, stream, net mass, responsible holder, return or waste status, opening and closing inventory, date, receiver and destination evidence | Match removals and packaging records to separate weighings, stock, receipts and documented downstream paths. Retain an explicit unresolved status when evidence ends at storage or first receiver. | Item(s), kg | Each removal, stock movement or transfer batch | Event generation through first documented transfer or reconciled closing stock | Workshop and documented receivers | Sum attributable discard and reconcile all removed units and residual stocks by stream and cohort | Net scale records, stock ledger, supplier return or customer receipt, waste transfer and treatment documentation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_release_cohort` | all inventory rows | For each exchange, divide the matched eligible event total by the positive number N of accepted and handed-back events once. Include each event's entire history even if intake or work preceded the release window. Track attempts linked to the same fault under the same event. Report outcomes of other jobs separately. | cp_repair, cp_parts, cp_energy, cp_disposition | Exchange quantity per reference flow | ghg-product-inventory |
| `reconcile_energy` | workshop_electricity | For each nonoverlapping meter window, add direct kWh for matched events to the residual pool kWh times the matched cohort's causal driver share of all relevant users. Subtract separately measured loads from the containing pool only once and report separately nonoverlapping diagnosis, repeat and acceptance-check electricity subtotals used for reconciliation. | cp_repair, cp_energy | Attributable electricity before normalization | ghg-product-inventory |
| `reconcile_parts_and_discard` | replacement_psu, discarded_psu, replacement_carton, discarded_carton | Reconcile module issues with fitted modules, irreversibly consumed trials, unused returns and open stock. Reconcile removed modules by documented waste, returned custody or unresolved disposition. Reconcile waste generated to outbound mass plus closing stock minus opening stock after subtracting unrelated arrivals. Quantify supply packaging and waste on their own bases. | cp_repair, cp_parts, cp_disposition | Attributable net part count and stream masses before normalization | ghg-product-inventory |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_accepted_gate | completed_psu_repair | Retain the verified fault, compatible new part, acceptance criteria and successful hardware outcomes along with exact same-unit handback. Match asset keys without exposing customer content. | cp_repair, cp_parts |
| dq_cohort_coverage | all inventory rows | State period, full-event tracing, outcome coverage and whether meter runs were fully measured or sampled. Disclose gaps, sampling uncertainty and any pooling across configurations, test methods or utility and waste providers. | cp_repair, cp_energy, cp_disposition |
| dq_custody_routes | discarded_psu, discarded_carton | Distinguish documented discard, returns and unknown destinations. Record route, site, holder and any treatment linkage once, and flag unverified closure. | cp_disposition |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_service_gate` | completed_psu_repair | Require a unique eligible event with verified customer-owned in-scope desktop identity, confirmed PSU fault, a compatible new complete module, successful hardware check records and same-asset release. A test result alone does not prove handback. | unsd-cpc3-87130, dell-7020-owner-manual, dell-7020-hardware-diagnostics, dell-psu-bist |
| `validate_joint_cohort` | all inventory rows | Check positive N, coherence of released-event and inventory histories, deduplication of repeat trials, and the separation of independent failed or diagnosis-only jobs. Verify each meter pool against its drivers, measured loads and remainders. Flag unknown energy data rather than inferring kWh from a nameplate. | ghg-product-inventory |
| `validate_physical_disposition` | replacement_psu, discarded_psu, replacement_carton, discarded_carton | Reconcile actual part counts, net masses, unrelated transfers and opening or closing stock against the issue and disposal ledgers. Reject credit claims or a treatment assignment without evidence. Verify separate modelling of carton supply against the part supplier boundary and carton disposal against transfer records. | ghg-product-inventory |
| `validate_application_limits` | workshop_psu_repair | Report checks performed, skipped claims and unresolved exchanges, providers and treatment links. Keep linked-inventory completeness indeterminate while those gaps remain. The observed acceptance gate supports delivery of the service; useful-life, avoided manufacture and full subclass claims require other evidence and boundaries. | unsd-cpc3-87130, ghg-product-inventory |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | optiplex_tower_7020_workshop_psu_replacement_service |
| downstream_use | A repair-service input in a separately scoped business desktop maintenance scenario |
| allowed_use | In-scope hardware configuration, new compatible module supply, workshop gate, measured electricity and verified disposition |
| excluded_use | Generic computer or peripheral maintenance, diagnosis-only and unsuccessful jobs, module manufacture or component overhaul, full desktop life cycle, security services or product lifetime claims |
| required_metadata | Reference qualifiers, declared site and matched release cohort, outcome breakdown, evidence logs, allocation drivers, part/provider links and residual route status |
| required_quality_disclosure | Known omissions, measurement and sampling coverage, unknown flows and destinations, unresolved provider links, and excluded use and capital burdens |
| update_trigger | Material change in model or part condition, site and cohorts, hardware acceptance criteria, supply, allocation or residual routes |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87130 | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 466–467 (87130), 468 (87152) and 472 (87332). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Desktop repair scope and distinction from electrical apparatus repair and new personal computer installation |
| dell-7020-owner-manual | handbook | Dell, OptiPlex Tower 7020 Owner's Manual, Field Replaceable Units and Power ratings. https://www.dell.com/support/product-details/en-us/product/optiplex-7020t-desktop/resources/manuals | Complete replaceable internal module and configuration scope. Rated power supplies no event electricity quantity. |
| dell-7020-hardware-diagnostics | handbook | Dell, OptiPlex Tower 7020 Owner's Manual, SupportAssist Pre-boot System Performance Check diagnostics. https://www.dell.com/support/manuals/en-us/optiplex-7020t-desktop/optiplex-tower-7020-owners-manual/dell-supportassist-pre-boot-system-performance-check-diagnostics?guid=guid-ee9a5d95-88be-4ee7-983e-d97c680bdecd&lang=en-us | Model-specific hardware check and result records. The workshop supplies acceptance criteria and evidence. |
| dell-psu-bist | handbook | Dell Knowledge Base, article 000125179, Power Supply Unit Built-in Self-Test. https://www.dell.com/support/kbdoc/en-us/000125179/how-to-run-a-power-supply-unit-self-test-on-a-dell-desktop-or-all-in-one-computer | PSU-level diagnostic evidence and the distinction between a PSU indicator and overall evidence of repair |
| ghg-product-inventory | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 7–9. https://ghgprotocol.org/product-standard | Boundary and site records, subdivision and causal allocation, separate waste treatment evidence |
