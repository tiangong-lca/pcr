---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-consumer-electronics
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Workshop power supply module replacement for consumer LCD televisions

## 1. Scope and Applicability

This method covers a professional workshop replacing a confirmed faulty internal power supply module with a new, compatible module in one identified customer-owned, mains-operated consumer LCD television. The customer retains ownership. The reference service ends at the first documented handback of the same serial-numbered television following qualified sign-off against applicable functional and release safety criteria. A work order ties receipt, diagnosis, fitted part, acceptance and handback together.

The UN CPC 3.0 explanatory notes explicitly include consumer television repair in subclass 87155 and assign household electrical appliance repair to 87151. This route is a narrower subset of television repair within 87155. Sony documents the distinction between a no-power symptom and the need for repair, and uses a work order to track repair status. A power symptom alone does not qualify a job. The EU electronic display regulation identifies internal power supplies as spare parts for professional repairers and distinguishes power measurement conditions. Record actual workshop checks, test states and metered activity. The sources establish context for the route and documentation, while the workshop establishes eligibility and quantities. [Sources: `unsd-cpc3-87155`, `sony-tv-power`, `sony-repair-order`, `eu-display-ecodesign`]

Exclude whole-set exchanges, stock refurbishing for resale, external adapters, component-level board repair, panel or mainboard replacement, diagnostic-only work as a completed service, other display technologies, work on television transmitters (87153), household electrical appliances (87151), stand-alone installation and setup, software or firmware changes, customer data access and content changes, separate customer transport, and subsequent use and retirement of the television. This method specifies modelling and records. Qualified personnel follow the applicable release procedure for the actual television and site.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-consumer-electronics |
| classification_refs | CPC 3.0 87155 (narrower) |
| covered_products | Professional workshop replacement of a failed internal power supply module in an identified customer-owned, mains-operated consumer LCD television, through first accepted same-set handback |
| excluded_products | Whole-set exchange, resale refurbishment, different repair routes or display technologies, diagnosis only, installation, content or firmware work and television use |
| representative_product | One accepted workshop power supply module replacement and release of the same customer television |
| production_route | Workshop intake, qualified fault confirmation, new compatible module fitted, documented functional and applicable safety acceptance, same-set handback |
| market_state | Completed repair service supplied to the customer who owns the television |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Restore power and agreed television function through replacement of a confirmed faulty internal power supply module in one identified consumer LCD television |
| How much | One completed and accepted workshop repair event for one television |
| How well | Record the power fault confirmed for the module, correct fitted replacement, results for power-on and restored display function, and acceptable results for all other applicable model- and site-specific functional and release safety criteria. Verify the same protected serial identifier at intake and handback. |
| How long or cycle | One repair event from workshop intake through first documented handback after acceptance, with attributable residuals followed through the workshop's first documented disposition or evidenced closing storage |
| reference_flow_link | `completed_tv_repair` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed workshop LCD television power supply module replacement service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Site and reporting period, protected set and event identifiers, manufacturer and model, LCD and mains-powered configuration, customer ownership and same-set custody, confirmed module fault, compatible new module identifier and provenance, acceptance procedure and actual check conditions and results, release date and recipient class, utility allocation and removed-module disposition |

Maintain the original serial crosswalk in controlled workshop records and use a stable protected identifier in shared datasets. The reference count represents the delivered service. Track customer television intake and handback in the custody ledger.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_release` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one unique eligible event at first accepted same-set release. Merge linked tickets and repeat checks into the event and use the same release cohort for the inventory. |
| `electricity_basis` | workshop_electricity | Energy `93a60a56-a3c8-11da-a746-0800200c9a66` | kWh | Retain measured kWh by provider and metering window. Convert kWh to MJ by multiplying by 3.6 only where the linked unit requires it. |
| `module_and_residual_basis` | replacement_power_module, discarded_power_module, module_carton, discarded_module_carton | Number of items for modules in stock and custody records, mass for packaging and discarded materials | Item(s), kg | Reconcile issued, fitted, consumed, returned and removed modules as counts. Use actual measured net mass for waste and packaging. Convert counts to mass only with an evidenced matching net unit mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The workshop accepts an identified customer-owned mains-operated consumer LCD television for a reported power fault. Keep intake evidence and confirm the internal module fault before classifying the repair route. |
| starting_condition_role | foreground_start |
| product_classification_scope | Workshop replacement of one identified set's failed internal power supply module, with a new compatible module and same-set accepted handback |
| recursive_input_rule | Count continued work on the same event within the original boundary. Identify and link any actual subcontracted constituent task once. A fully outsourced repair, a previously delivered repair service and a customer television under temporary custody are separate events or records. |
| upstream_dataset_requirement | Link evidenced supply of the new module, separately modelled packaging, attributable parts logistics and electricity to the actual provider and geography. Link waste transport and treatment once to the actual first recipient and confirmed onward route in the connected model. Mark unknown links as gaps. |
| disclosure | Declare the workshop gate, service-event population, ownership, part condition and source, actual bench and test measurements, overhead drivers, excluded activities, and residual ownership and first destination. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `intake_to_handback` | `tv_power_repair` | Include intake, fault confirmation, replacement, repeated trials and rework before final acceptance, checks and release. Include directly attributable workshop operation and first handling of repair residuals. Keep qualified sign-off and the actual acceptance procedure, check outcomes and handback record. | unsd-cpc3-87155, sony-tv-power, sony-repair-order, eu-display-ecodesign |
| `customer_set` | `tv_power_repair` | Preserve same-set serial and ownership linkage from receipt to handback. Separate custody from exchanges. Exclude the television's manufacture, past or future use, and subsequent retirement. Include actual new module supply even when the customer supplied it. | unsd-cpc3-87155, ghg-product-standard |
| `metered_checks` | `workshop_electricity` | Record actual energized bench and test electricity with recorded modes, intervals, test equipment coverage and actual acceptance conditions. Use local qualified acceptance criteria for the work order. The display regulation's compliance conditions, on-mode limits, standby values and presumed lifetimes supply no repair inventory quantities or release criteria. | eu-display-ecodesign, ghg-product-standard |
| `residual_gate` | `tv_power_repair` | Trace removed modules and associated discarded materials through sorting and storage to the first documented handoff. Record actual return to owner, supplier return, verified material or core recovery, or waste transfer. Use custody records for customer handback and separate model links for independently evidenced non-waste recovery or each actual waste receiver. Preserve the uncertainty of unresolved final treatment. | ghg-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| tv_power_repair | Workshop LCD television power module replacement and same-set handback | required | Eligible customer set and confirmed power module fault, a compatible new module fitted, documented acceptance and first authorized handback | foreground_production | per reference flow |

### Process: Workshop LCD television power module replacement and same-set handback (`tv_power_repair`)

#### Inputs

##### Product flows

###### New compatible internal power supply module (`replacement_power_module`)

Record the model and revision of each new compatible module consumed for eligible events, including units consumed in linked pre-release rework. Track unused returns and stock movements.

- Selected flow: New internal power supply module for a consumer LCD television
- Flow property / unit: Number of items / Item(s)
- Amount rule: Use net consumed units supported by issue, fit, rejection and stock return records. Reconcile the final installed part even if supplied by the customer.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `eu-display-ecodesign`, `ghg-product-standard`

###### Workshop supply electricity (`workshop_electricity`)

Measure bench electricity and television check electricity, including repeated checks. Keep their subtotals independently visible when combined in a single exchange for one provider.

- Selected flow: Low-voltage workshop grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum directly assigned bench, check and other workshop electricity and the causal share of residual meter loads. Where another provider is present, provide a separately identified exchange.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `eu-display-ecodesign`, `ghg-product-standard`

###### Separate replacement-module carton input (`module_carton`)

Use this input for corrugated cartons associated with the new module where independently supplied or omitted from the verified part supply dataset. Reconcile physical receipt and disposition regardless of the provider model.

- Selected flow: Corrugated fibreboard carton
- Flow property / unit: Mass / kg
- Amount rule: Use actual net mass attributable to eligible events, based on weighing or matched supplier packaging records. Count the linked upstream supply once.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `ghg-product-standard`

#### Outputs

##### Product flows

###### Accepted workshop service (`completed_tv_repair`)

The delivered exchange is one completed, accepted repair service. Record the same-set handback as custody evidence.

- Selected flow: Completed workshop LCD television power supply module replacement service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Generic (`generic`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `unsd-cpc3-87155`, `sony-repair-order`

##### Waste flows

###### Discarded internal power module (`discarded_power_module`)

Use this exchange for a removed internal module classified and transferred or held for transfer as waste. If a replacement module is discarded during rework, include it in this exchange only where it enters the same physical waste stream and receiving route. Keep returns, separately verified non-waste core transfers and closing stock visible in the disposition ledger.

- Selected flow: Discarded internal power supply module from a consumer LCD television
- Flow property / unit: Mass / kg
- Amount rule: Record measured net mass without outer packaging and reconcile event or batch weights to waste transfer and stock records. Distinguish each actual waste receiving route.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `ghg-product-standard`

###### Discarded replacement-module carton (`discarded_module_carton`)

Record discarded corrugated replacement-module packaging sent to the actual receiver. Track carton reuse, return and observed waste as distinct physical dispositions.

- Selected flow: Discarded corrugated fibreboard carton
- Flow property / unit: Mass / kg
- Amount rule: Use net discarded mass from weighing and reconcile against observed outbound transfer and stock changes. Avoid the inclusion of other packing materials in the weight.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol:
- Sources: `ghg-product-standard`

Inventory any other actual attributable input, recovered product, discarded material or direct release as an individual exchange with evidence. Keep actual workshop-mediated logistics and downstream treatment distinct. Record measured zero, evidenced absence and missing coverage separately. Representative numerical ranges are unavailable for this route.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_assignment` | `tv_power_repair` | First separate bundled work and assign metered activities, parts and residuals to events. Include all linked attempts and rework through first accepted handback. Independently reconcile eligible unsuccessful attempts, declined and open jobs, and unrelated work with their actual loads and zero completed output. Disclose the status and load breakdown. For a broader scenario that uses this service dataset, account for any separately documented unsuccessful-attempt burden once using a declared attempt basis. | ghg-product-standard |
| `shared_load` | `workshop_electricity` | Deduct separately metered loads covered by each matched facility meter before distributing the residual. Use a documented causal driver for each remaining pool, such as occupied powered bench time for residual bench loads. Include every user of the pool, including unsuccessful and out-of-scope jobs, and identify idle and unrelated loads where measurable. Disclose driver evidence and unresolved remainder. | ghg-product-standard |
| `customer_custody_and_disposition` | `tv_power_repair` | Allocate repair resources to the service, with the returned set recorded as custody. Record removed-module ownership, quantity, transfer and use status. An evidenced non-waste core transferred for repair or reuse requires separately declared modelling and justified allocation. Waste transfer or supplier return alone provides no recovery credit. | ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use these standalone site ledgers to define and audit quantities. Formal exchange-level protocol links require verified exchange identities.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | tv_power_repair | Event, acceptance and custody ledger | work_order | Event key, linked tickets, protected serial key, ownership, model and set configuration, intake time, confirmed fault, fitted module reference, acceptance procedure and check results, status, acceptance and release dates and recipient class | Reconcile intake, qualified technician sign-off, linked attempts, actual checks and handback evidence. Retain each other case status and identify duplicate or reopened tickets. | Item(s) | Each event, attempt and status change | Declared release period with complete event histories, including operations before the window where applicable | Identified workshop and authorized recipient | Count unique accepted releases in the matched cohort and retain distinct outcome tallies | Signed fault and acceptance record and documented same-set custody trail |
| cp_parts | tv_power_repair | Stock, new modules and packaging ledger | material_record | Event and stock keys, module part and revision, compatibility confirmation, condition, provider, quantities issued, fitted, consumed or returned, packaging material, net mass and upstream coverage | Match supplier data and stock issue and return records to workshop observations. Weigh packaging or use applicable supplier net weights. | Item(s), kg | Each part movement or traceable package batch | Full matched events and linked stock and packaging batches | Workshop inventory and evidenced supplier or customer-supplied part | Aggregate net modules consumed, distinguish installed and rework units, sum independent packaging supplies | Supplier or customer part record, compatibility and fit evidence, issue and return slips, calibrated scale record, linked supply documentation |
| cp_energy | tv_power_repair | Bench, test and shared meter ledger | meter_record | Event and run keys, equipment or meter identifier, interval and timestamps, operating and test states, integrated kWh or start and end readings, covered loads, other direct loads, provider and causal driver observations | Log actual meter readings or integrated logged power for each bench and check interval, separate overlapping scopes and reconcile to facility records. Record other jobs in the same shared pool. | kWh, measured driver units | Each bench and test run and relevant facility interval | Full matched event history and all complete shared-meter windows contributing to the event | Actual workshop meters and provider-specific loads | Sum direct bench and test loads and other direct use, then allocate the residual once across matching users | Meter calibration and resolution, reading logs, interval and coverage map, utility statement and allocation worksheet |
| cp_residuals | tv_power_repair | Removed-module and packaging disposition ledger | transfer_record | Event or documented batch, identity, count, net mass and condition, owner, classification, storage, transfer date, recipient, actual route and signed receipt | Trace physical modules and material batches from generation to first documented handoff or closing stock. Match measurements to receiver records and distinguish unknown treatment. | Item(s), kg | Each removal, storage change and carrier or recipient handoff | Full matched event history through first transfer or evidenced closing stock | Workshop, customer, parts supplier and named receivers as applicable | Summarize each destination and material separately and reconcile to physical stock and transfers | Scale records, stock count, customer or supplier acknowledgements, transfer documents and recipient evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `cohort_normalization` | all inventory rows | Count N unique first accepted and handed-back eligible repair events in the release period. For each exchange divide the total attributable to those same complete events by positive N once. Retain direct loads from other outcomes separately and keep all linked attempts in the successful event's history. The count of service output in that numerator is N. | cp_order, cp_parts, cp_energy, cp_residuals | One accepted service output and exchange quantities per reference flow | ghg-product-standard, sony-repair-order |
| `electricity_reconciliation` | workshop_electricity | For each matching supply interval deduct all measured nonoverlapping loads already accounted for from the enclosing meter. Multiply any causally attributable remaining pool by the cohort's fraction of its total measured driver, then add that share to the cohort's direct bench, check and other direct kWh. Preserve the subtotals. Validate pool coverage and leave unmatched residuals explicit. | cp_order, cp_energy | Attributable provider kWh before normalization | ghg-product-standard |
| `module_reconciliation` | replacement_power_module, discarded_power_module | Reconcile each part issue to final fitting, measured consumption in rework, unused returns and recorded stock changes. Reconcile each removed module across customer return, supplier transfer, verified recovery, discard and retained stock. For mixed-event batches use measured event-specific net quantities or a documented physical basis within the same material and route. Reconcile waste generation to matched transfers plus closing stock minus opening stock, with evidenced external additions or withdrawals accounted for separately. | cp_order, cp_parts, cp_residuals | Matched consumed-unit count and separate net discard mass before normalization | ghg-product-standard, eu-display-ecodesign |
| `carton_reconciliation` | module_carton, discarded_module_carton | Verify physical carton input, any included upstream packaging burden, and measured outbound disposition. Reconcile waste generated as matched transfers plus closing stock minus opening stock, adjusted for documented unrelated additions or withdrawals. Track reusable or returned cartons in distinct stock or custody records. | cp_order, cp_parts, cp_residuals | Separate upstream-modelled carton input and net discarded carton mass before normalization | ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_acceptance | completed_tv_repair | Require same protected serial, confirmed module fault, verified compatible new module, passed functional and applicable safety checks and accepted release. Verify evidence of first handback. | cp_order, cp_parts |
| dq_electricity | workshop_electricity | Verify timestamps, meter accuracy and resolution, and coverage of both bench and television under test. Record relevant operating state and corroborate shared meter and driver totals. Identify missing intervals distinctly from observed zero or evidenced absence. | cp_energy and actual qualified check record |
| dq_disposition | replacement_power_module, discarded_power_module, module_carton, discarded_module_carton | Reconcile units and masses to independently traceable records. Record material, holder, condition, receiver, classification and downstream uncertainty. Verify packaging mass and upstream overlap. | cp_parts, cp_residuals |
| dq_comparability | all inventory rows | Segment results by materially different television configurations, workshop procedures, replacement supply, geography and waste routes, or justify pooling. Report outcome mix, sample coverage, uncertainty and gaps. | Matched ledgers, release and meter coverage reviews and provider records |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_release` | `completed_tv_repair` | Check each counted event identifies an eligible television, a confirmed internal module fault, a compatible new module, documented passed applicable checks and first accepted return of the same serial-numbered set. Verify that swapped sets, independently failed work and duplicate tickets contribute zero completed output. | unsd-cpc3-87155, sony-tv-power, sony-repair-order, eu-display-ecodesign |
| `validate_matching` | all inventory rows | Check positive cohort N, full matched event histories, documented disposition and synchronized metering and allocation membership. Check that separately attributed bench and television test energy appear exactly once and that failed or open cases remain visible. | ghg-product-standard |
| `validate_links` | `tv_power_repair` | Reconcile replacement-module units, discarded masses, carton quantities and destination evidence to the underlying ledgers. Check provider compatibility and independent packaging overlap. Missing exchange identities, provider or route evidence, and unresolved residuals are incomplete coverage. Retain checks run, evidence, gaps and explicit limits of interpretation. | ghg-product-standard |
| `validate_claims` | `tv_power_repair` | Assess the documented repair service gate only. Require independent study evidence for ongoing use, product compliance, life extension, avoided manufacture or substitution and any comparison spanning different gates or scopes. | unsd-cpc3-87155, eu-display-ecodesign, ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | lcd_television_power_module_replacement_service |
| downstream_use | One matched repair-service input in a declared television maintenance or life-cycle scenario |
| allowed_use | Accepted same-set workshop replacement with compatible television configuration and part condition, release basis, utility geography and waste routes |
| excluded_use | Diagnosis alone, all consumer electronics repairs, household appliance repair, whole-set replacement, refurbishment, product manufacture, use electricity, regulatory certification and avoided replacement claims |
| required_metadata | Required qualifiers, complete release and outcome accounting, observed check states, allocation drivers, linked module and utility providers, residual routes and audited scope |
| required_quality_disclosure | Site and date coverage, retained exclusions and failed-work outcomes, data gaps and uncertain routes, measured and allocated electricity shares, verified or pending exchange identities and absence of representative ranges |
| update_trigger | A material change in television configuration, fault or part condition, replacement supply, acceptance procedure, meter scope, allocation drivers or disposition routes |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87155 | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 468–469, subclasses 87151 and 87155. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=469 | Explicit consumer television repair coverage and separation from electrical household appliance repair |
| sony-tv-power | handbook | Sony Support, My TV doesn't turn on or have power. https://www.sony.com/electronics/support/televisions-projectors-lcd-tvs-android-/xbr-65x900e/articles/00023331 | Distinction between reported no-power symptom and the need for professional repair |
| sony-repair-order | handbook | Sony Support, Track your product repair. https://www.sony.com/electronics/support/articles/00028053 | Work-order tracking evidence for professional product repair |
| eu-display-ecodesign | official_guidance | Commission Regulation (EU) 2019/2021, consolidated text of 1 May 2021, Annex II D.5 and Annex III. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A02019R2021-20210501 | Professional availability of the internal power supply as a spare part and distinction between displayed power measurement conditions |
| ghg-product-standard | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 8–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Activity-data quality, subdivision, physically causal allocation and explicit handling of recycling boundaries |
