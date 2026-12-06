---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-pump-compressor-tap-and-valve-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract first assembly of customer-owned electric process-water butterfly valves

## 1. Scope and Applicability

Use this PCR for the separately paid first workshop assembly of a standalone butterfly valve package for ordinary civil process-water service. The customer supplies a new bare butterfly base valve identifiable by serial or lot and retains legal title to the principal physical input, the work in progress and the finished package. The resulting new package incorporates a conventional non-networked electric actuator and is first accepted for return by the customer or a contract-authorized customer delegate on the strength of a documented factory functional inspection. The converter may procure the actuator or other separate inputs where the agreement identifies their title and transfer into the customer-owned assembly. Record the conversion fee as a distinct part of the job and retain the link to the invoice or equivalent fee and settlement record. Physical custody, the purchase price of the base valve and a carrier receipt cannot establish title, fee or acceptance.

Exclude modification, overhaul, repair or automation of previously used or already actuated valves, sales of converter-owned goods or loose accessories, component-only machining, inspection-only service, separately contracted design, programming and network integration, and field installation or commissioning. Hydraulic and pneumatic power transmission equipment, pumps, compressors, engine valves, and valves for hazardous or specialist safety applications are outside this route. Record actual factory activity and environmental flows retrospectively. The method supplies neither product operating parameters nor factory assembly or testing parameters.

Actuation Valve describes a commercial offering where customers send valves they already own, the provider quotes a fixed price and returns the documented, factory-tested assembly. Its butterfly-specific description confirms the new-valve option, electric variant and completed package. Confirm civil water duty, non-networked equipment, separate conversion fee, retained title and the first customer acceptance for every actual study job. The CBE+ completed case independently illustrates actual processing of free-issued valve components, with scope ending at a component.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-pump-compressor-tap-and-valve-manufacturing-services |
| classification_refs | CPC 3.0 subclass 88763, Other pump, compressor, tap and valve manufacturing services. Division 88 establishes the physical-input ownership, output ownership and fee conditions. ISIC Rev.4 class 2813 includes industrial taps and valves and excludes hydraulic transmission equipment. The stated assembly service is narrower than the subclass. |
| covered_products | Paid first factory assembly of one declared construction of new non-networked electric butterfly valve for ordinary civil process water, starting with a customer-owned new bare butterfly base valve and ending at first documented owner acceptance. |
| excluded_products | Converter-owned complete valve goods, loose actuator sales, other pumps and valves in the broader class, fluid-power equipment manufacturing services under subclass 88762, used-valve service, factory inspection sold alone and downstream installation. |
| representative_product | First accepted contract assembly service for one finished civil process-water electric butterfly valve package. |
| production_route | Issue an eligible base valve, issue separately tracked components, assemble in the converter workshop, record factory functional inspection, and release at first owner acceptance. |
| market_state | Newly finished standalone assembly accepted at the factory gate and released for owner collection or held under owner custody. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Contract first factory assembly of the customer's new bare butterfly base valve into a standalone non-networked electric package for civil process-water duty. |
| How much | 1 item of accepted assembly service, counted from one uniquely identified finished valve package. |
| How well | The declared finished construction matches the order and has the factory functional inspection and first owner acceptance linked to its finished identifier. |
| How long or cycle | One conversion cycle from documented issue through first owner acceptance. Include attributed pre-release rework and retesting. |
| reference_flow_link | `accepted_assembly_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fee-based first assembly service for an accepted customer-owned electric process-water butterfly valve |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Work order and distinct conversion fee record; owner of base valve and in-process and finished packages; converter site and cohort dates; new base-valve ID and lot and finished package ID; declared valve construction and ordinary civil process-water duty; actuator type and non-networked status; factory inspection evidence and unique first owner acceptance ID; custody release or hold; utility allocation and test-media fates; upstream physical transfer interfaces |

Declare the qualifiers in dataset metadata, linked order and acceptance evidence, or the reference exchange comment. The service is the declared reference object. Track the accepted package as the customer's physical return in its own exchange and ledger.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `meas_accept_count` | first accepted service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count the distinct finished package ID once at first owner acceptance within the cohort. Reconcile one base-valve ID to the package, all attempts and one acceptance ID. Exclude unaccepted tests, rejects, duplicate inspection or dispatch events, and inventory entries for unissued stock or work in progress from the accepted count. |
| `meas_electricity` | purchased assembly and inspection electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Preserve original meter units and record the conversion 1 kWh = 3.6 MJ. Disclose metered increments, interval and any allocation before normalization. |
| `meas_water` | actual factory test-water transfers and stock | Volume `93a60a56-a3c8-22da-a746-0800200c9a66` | m3 | Record opening and closing inventory, makeup and actual water leaving the boundary on the same volume basis. Convert measured L by dividing by 1000 L/m3. Internal circulation throughput is recorded separately. |
| `meas_residual_mass` | actual solids entering waste handling | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Record traceable tare and net weight on the actual waste stream, with site weighing evidence and attributable job scope. Keep count reconciliation separate from mass measurement. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer-owned new unactuated butterfly base valve issued to the factory job with its identity and title recorded and the required newly issued components tracked separately. |
| starting_condition_role | Starting physical input and related custody interface to conversion. Receipt and unissued owner stock remain outside production quantities. |
| product_classification_scope | First contract workshop assembly and documented functional inspection through first owner acceptance for one ordinary civil process-water construction with non-networked electric actuation. |
| recursive_input_rule | Stop at the as-issued bare base valve and separately acquired inputs. Keep all attributable pre-acceptance attempts and internal bench water circulation inside the converter boundary and preserve the parent IDs. |
| upstream_dataset_requirement | Connect actual provider inputs and utilities at their delivered state and actual waste handling once. In the complete valve product model, link upstream production of the as-issued base valve and other customer-issued parts once, including any consumed or lost shares. Record any excluded inbound or outbound logistics separately in the complete valve model. |
| disclosure | State the service and material interfaces, title and fee basis, matched cohort and acceptance gate, metering and allocation, outside-gate movements, water balance by destination, actual residual fates, coverage and unknowns. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `bound_order` | job eligibility | Join the signed order and attributable fee record to custody issue, work in progress and first owner acceptance for the same package. Confirm formal owner title to the base valve and package throughout the service. Hold the job outside the qualifying cohort if title, fee or gate evidence is unresolved. | `unsd-cpc3-division88-88763`, `actuation-valve-owner-service` |
| `bound_gate` | factory foreground | Include internal handling, assembly and associated inspection, pre-release rework and repeat inspection, and account for pre-gate site utilities, consumables and onsite residual handling to transfer. End at first owner acceptance and availability for return. Record external transport, packaging applied after the gate, site commissioning, use and end-of-life outside the service boundary. | `actuation-valve-owner-service`, `actuation-valve-butterfly` |
| `bound_owner_interface` | material linking | Show owner-issued and returned physical pieces gross, by status and title. In the service footprint expose customer-issued inputs as interfaces without upstream goods burdens. For a complete valve footprint replace those interfaces with the appropriate upstream inventories, including lost inputs, without duplicating the conversion or its provider-purchased inputs. | `unsd-cpc3-division88-88763`, `actuation-valve-owner-service`, `cbeplus-valve-component-custody` |
| `bound_actual_exchanges` | actual foreground releases and resources | Screen actual purchases, utilities, individual consumables and fates. Record separately each crossing of the site boundary, including additional specific fuels, gases, detergents, packing materials and emissions where evidenced. Record absence, positive evidence and unknown separately. Identify any direct releases by substance and receiving medium rather than deriving emissions from a waste shipment or recirculated water. | `actuation-valve-butterfly` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `first_butterfly_assembly` | First factory assembly and acceptance of an electric butterfly valve | required | Documented paid qualifying route at one converter site and configuration | Issued stock through first owner acceptance, including attributable rework and test resources | 1 item accepted assembly service |

### Process: First factory assembly and acceptance of an electric butterfly valve (`first_butterfly_assembly`)

Define the cohort by one site, one declared configuration and a fixed reporting window. Include jobs reaching first owner acceptance in that window and equivalent in-scope jobs finally rejected and closed in the same window. Bring earlier measured activity forward with the job that closes, keep still-open jobs and their activity in work in progress, and exclude earlier accepted units even if collected in the window. Match each numerator to this cohort and apply Section 8. Applicable zero flows require evidence of absence.

#### Inputs

##### Product flows


###### Customer-issued new bare butterfly valve (`issued_bare_butterfly_valve`)

Link each issue and its owner to the stock and job identifier. Track unused returns separately.

- Selected flow: Customer-issued new bare butterfly valve
- Flow property / unit: Number of items / item
- Amount rule: Attributable exchange total divided by N for the matched closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: actuation-valve-owner-service

###### New non-networked electric valve actuator (`issued_electric_actuator`)

Record each actuator identity and issuer, including replacements. Distinguish converter-purchased and owner-issued parts for upstream accounting.

- Selected flow: New non-networked electric valve actuator
- Flow property / unit: Number of items / item
- Amount rule: Attributable exchange total divided by N for the matched closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: actuation-valve-butterfly

###### Valve actuator mounting bracket (`issued_mounting_bracket`)

Record the separately issued bracket when the job uses one. Screen individually issued fasteners as distinct flows.

- Selected flow: Valve actuator mounting bracket
- Flow property / unit: Number of items / item
- Amount rule: Attributable exchange total divided by N for the matched closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: actuation-valve-butterfly

###### Valve actuator drive coupling (`issued_drive_coupling`)

Record a separately issued coupling by lot. Exclude a coupling already counted inside another issued assembly.

- Selected flow: Valve actuator drive coupling
- Flow property / unit: Number of items / item
- Amount rule: Attributable exchange total divided by N for the matched closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: actuation-valve-butterfly

###### Purchased grid electricity (`purchased_electricity`)

Attribute actual electricity for assembly and inspection including eligible repeat sessions. Retain grid region, meter source and interval.

- Selected flow: Purchased grid electricity
- Flow property / unit: Net calorific value / MJ
- Amount rule: Attributable exchange total divided by N for the matched closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: actuation-valve-butterfly

###### Utility-supplied freshwater for factory inspection (`fresh_test_water`)

When water is actually used, use the supply meter or corroborated tank log for external makeup only. Identify any additional water source separately.

- Selected flow: Utility-supplied freshwater for factory inspection
- Flow property / unit: Volume / m3
- Amount rule: Attributable exchange total divided by N for the matched closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: actuation-valve-butterfly

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Fee-based first assembly service for an accepted customer-owned electric process-water butterfly valve (`accepted_assembly_service`)

Count at first owner acceptance of one complete qualifying unit. Further inspections and custody movements create no additional count.

- Selected flow: Fee-based first assembly service for an accepted customer-owned electric process-water butterfly valve
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-division88-88763, actuation-valve-owner-service, actuation-valve-butterfly

###### Accepted electric process-water butterfly valve package (`accepted_valve_transfer`)

Count the accepted package released to the owner or held under recorded owner custody. Link to first acceptance and record the material transfer only once.

- Selected flow: Accepted electric process-water butterfly valve package
- Flow property / unit: Number of items / item
- Amount rule: Attributable exchange total divided by N for the matched closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: actuation-valve-owner-service, actuation-valve-butterfly

###### Returned unused new bare butterfly valve (`returned_unused_base_valve`)

Record issued stock returned unused. Report other unused components separately, and keep uninvolved stock outside the cohort.

- Selected flow: Returned unused new bare butterfly valve
- Flow property / unit: Number of items / item
- Amount rule: Attributable exchange total divided by N for the matched closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: actuation-valve-owner-service

###### Rejected electric butterfly valve package returned to owner (`returned_rejected_valve_package`)

Count rejected, identifiable packages returned to the owner. Quarantined units remain stock to disposition. A rejected return does not create a service count.

- Selected flow: Rejected electric butterfly valve package returned to owner
- Flow property / unit: Number of items / item
- Amount rule: Attributable exchange total divided by N for the matched closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: actuation-valve-owner-service

##### Waste flows

###### Discarded bare butterfly valve (`discarded_bare_butterfly_valve`)

Record net measured mass and actual treatment. Exclude held or returnable stock. Record each other discarded component and discarded complete packages separately.

- Selected flow: Discarded bare butterfly valve
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange total divided by N for the matched closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: actuation-valve-owner-service, cbeplus-valve-component-custody

###### Spent valve inspection water to sewer treatment (`inspection_wastewater_sewer`)

When the documented destination is sewer treatment, report the actual transferred volume. A treatment transfer is not a direct release.

- Selected flow: Spent valve inspection water to sewer treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable exchange total divided by N for the matched closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: actuation-valve-butterfly

###### Spent valve inspection water collected for offsite treatment (`inspection_wastewater_offsite`)

Use the manifested collected volume and retain actual destination evidence. Assign no part of that transfer to the sewer output.

- Selected flow: Spent valve inspection water collected for offsite treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable exchange total divided by N for the matched closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: actuation-valve-butterfly

##### Elementary flows

###### Test-water vapor emitted to air (`test_water_vapor_air`)

Record only evidenced air loss and retain the measurement or estimation method and uncertainty. Use documented source-water density to express it as liquid-equivalent volume for balance. A balance gap alone does not demonstrate evaporation.

- Selected flow: Test-water vapor emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange total divided by N for the matched closed cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: actuation-valve-butterfly

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `alloc_direct` | job-specific lots and utility readings | Subdivide by job and assign metered electricity, issued parts and identifiable test sessions and residuals directly. The conversion fee establishes service eligibility. It is not an allocation key for shared environmental quantities. | `unsd-cpc3-division88-88763`, `actuation-valve-owner-service` |
| `alloc_shared` | shared bench or workshop quantities | Use documented equipment active time weighted by metered or measured average demand for shared electricity, and metered withdrawal or a justified session-level measured water demand for shared fresh test water. The pool includes all consuming sessions in the same meter interval, including other work. Merely passing water repeatedly through a bench does not allocate intake water. Reconcile assigned quantities to actual pooled readings and disclose inability to isolate a material share. | `actuation-valve-butterfly` |
| `alloc_rework` | failed attempts, stock and returns | Include pre-acceptance failed attempts and replacement components attributable to opened jobs in the eligible closed cohort, including finally rejected jobs from that same route and reporting scope. Their jobs contribute no accepted item unless subsequently accepted, once. Hold open stock and its quantities in a separate ledger until closure. Keep unused returns, rejected returns and discarded residuals distinct. | `actuation-valve-owner-service`, `cbeplus-valve-component-custody` |
| `alloc_transfer` | owner package and waste | Treat owner material returns as custody transfers with no co-product share. Track discard and actual recovery or disposal separately. Disclose the study's approach to any evidenced exported recovery and avoid a default recycling credit. Account for treatment only once. | `unsd-cpc3-division88-88763`, `cbeplus-valve-component-custody` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_accept` | `first_butterfly_assembly` | count and qualification | Order with acceptance register | order and fee reference; title parties at issue and release; base ID; finished ID; test and attempt IDs; result; acceptance ID, time and signatory; release or hold state | Join signed order, invoice or fee record, receipt/issue, factory inspection and owner's or authorized delegate's acceptance. Verify new state and non-networked civil water duty from order and stock record. | item | Each job, test and release | Issue through closure for jobs in the declared first-acceptance cohort and closed rejects of that cohort | One conversion facility and declared configuration | One first eligible release per finished ID. Count only unique accepted packages in N. | Signed authorization, agreement and inspection report tied to the same serial or serial/lot chain |
| `cp_custody` | `first_butterfly_assembly` | physical items, stock and residuals | Issue, stock and transfer register | lot; component and owner; issued quantity; attempt ID; added or replaced item; acceptance or rejection; opening/closing work in progress; returned or discarded amount and recipient; tare and net kg when weighed | Join issue slips and discrete bill-of-material items to job ID. Record accepted, unopened/unused, held, rejected and discarded states separately. Tie transfers to receipts or treatment records. | item and kg in separate ledgers | Each movement and period close | Same closed cohort and separately reconciled open balances | Same workshop and physical transfer points | Reconcile by item and owner and allocate cohort totals over N. Retain original quantities and different units. | Component identifiers, calibrated scale evidence used for residual mass, matched custody receipts and destinations |
| `cp_electricity` | `first_butterfly_assembly` | assembly and inspection electricity | Meter log and equipment activity ledger | meter ID and interval; readings and units; equipment and job/session; active times; measured demand; all users in pool | Submeter when possible. Where shared, read actual site meter and equipment load and join to activity records. | kWh and MJ | Each job/session or shared meter interval | Intervals attributable to matched cohort, including repeated tests | Same facility and declared metered perimeter | Sum direct and allocated product-specific increments, convert to MJ and divide by N. | Calibration, meter boundary and total assigned share reconciliation |
| `cp_media` | `first_butterfly_assembly` | inspection freshwater, returns and losses | Test-media log and treatment record | medium; source; test/session; opening and closing inventory; makeup; recirculated volume; actual sewer and other transfer volumes; recorded evaporation or retention; recipient and date | Read meters or traceable vessel records for actual media. Measure or otherwise justify each fate and reconcile volume balance. Record no-water inspection separately and identify any additional medium as its own flow. | m3 | Per test session and tank/meter interval | Attributable test sessions and paired tank balances for the cohort | Actual bench tanks and onsite external transfer points | Aggregate distinct makeup and fate quantities over the same cohort and divide each by N. Keep internal recirculation separate. | Meter calibration or vessel log, water balance, transfer record and discharge or pickup evidence |
| `cp_fates` | `first_butterfly_assembly` | supplemental flows and residuals | Consumable, waste and release ledger | flow identity; lot or emission method; job or shared pool; quantity and unit; medium or treatment destination; ownership and evidence status | Reconcile actual supplies and facility records; quantify each applicable additional material, release or residual independently. | Native measured unit per flow | Each material issue or residual transfer; per reporting interval for direct releases | Same cohort, with time-matched shares for shared records | Workshop, onsite media routing and external treatment interface | Sum attributable quantity separately by flow and destination and divide by N. | Matched receipts or measurements, recipient, release medium and explicit missing evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_first_accept` | `accepted_assembly_service` | N = count of distinct finished IDs with first accepted release for the matched cohort. Assign 1 item per reference flow. Block normalization if N is zero. | order, issued base ID, finished ID, all attempt IDs, first acceptance register, cohort cut and closure | N and unique first acceptance trail | `unsd-cpc3-division88-88763`, `actuation-valve-owner-service`, `actuation-valve-butterfly` |
| `calc_normalize` | non-reference inventory exchanges | For each exchange, divide its attributable total for the matched closed jobs by N. Include actual failed attempts and closed rejects assigned to this cohort plus accepted jobs. No numerator may contain unrelated production or open-job stock carried forward. | Gross issue and physical transfer totals; utility shares; actual treatment and release quantities; N | Separate native-unit exchange quantities per 1 item reference flow | `actuation-valve-owner-service` |
| `calc_shared` | shared electricity or makeup water | Assigned quantity = recorded pool quantity multiplied by job activity weight divided by the sum of weights for all pool users in the matching interval. Use measured demand-weighted time for electricity and metered withdrawal or corroborated water demand per session for makeup water. Sum shares across intervals before dividing by N. | Meter readings; all job and non-cohort users, corresponding weights and recorded intervals; N | Attributed measured electricity or makeup water per 1 item | `actuation-valve-butterfly` |
| `calc_water_balance` | test-water reconciliation | Opening water inventory plus outside makeup equals closing water inventory plus sewer transfer, offsite treatment transfer, measured or estimated air loss, retained water on outgoing material and any other separately evidenced fate. Compare the signed residual with meter and estimation uncertainty. Recirculation stays internal. A material unexplained residual blocks a complete water inventory. | Matched tank readings; metered makeup; separately evidenced transfer and loss by destination; uncertainty | Net makeup, actual fate totals, unresolved balance and residual status | `actuation-valve-butterfly` |
| `calc_custody_balance` | component issues, accepted package and residuals | For each component and owner reconcile opening stock plus new receipts to components accounted for in accepted, returned, discarded or closing stock. Count issued replacements independently of replaced items, and record carried work in progress separately. | Owner and component IDs; stock/issue records; first acceptance and rejects; replacement and waste records | Component-specific reconciliation and linked output counts | `actuation-valve-owner-service`, `cbeplus-valve-component-custody` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_gate` | qualifying orders | Check the same identifiers from principal-input issue to first owner acceptance. Prove new state, stated civil process-water duty and standalone electric assembly, title and separate fee. | Signed order and fee line; receiving and issue records; factory inspection; owner's authorized acceptance record |
| `dq_cohort` | counted outputs and exchange numerators | Record dates, site, one declared construction, count, rework and rejects, actual carryover and matching utilities. Show original and reconciled readings plus measured, estimated, evidenced absent or unknown status. | Job register, device and source units, allocation ledger, and opening and closing stock |
| `dq_fates` | test media, discarded items and direct releases | Identify recipient and receiving medium for each applicable fate and reconcile water and custody. Distinguish externally sent waste treatment, direct elementary emission and net external water supply. | Meter and tank logs, waste transfer records, recorded or derived direct releases with uncertainty and corroborated destinations |
| `dq_ranges` | interpretation and representativeness | Publish the observed coverage and uncertainty if a study supplies those values. The route evidence is insufficient for numerical defaults or representative ranges for electricity, water, reject rates or other quantities; use site records and distinguish gaps from zeros. | Matched job-level measurements, sample dates and size, production scope and uncertainty assessment |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `val_scope` | service applicability | Reject a claimed qualifying service where ownership, separate fee, new state, finished product or first owner acceptance cannot be evidenced, or where the valve falls outside the stated civil water scope. | `unsd-cpc3-division88-88763`, `unsd-isic4-2813`, `actuation-valve-butterfly` |
| `val_reference` | service output | Check the linked service row is 1 item, with N positive and deduplicated by the first acceptance trail. Reject duplicates and keep the physical transfer separately linked. | `actuation-valve-owner-service`, `actuation-valve-butterfly` |
| `val_balances` | measured inventory | Compare electricity allocations to pooled meters, reconcile custody by owner and component, and reconcile test-water transfers and stock within declared uncertainty. Investigate unresolved material gaps and do not assert inventory completeness while they remain. | `actuation-valve-butterfly`, `cbeplus-valve-component-custody` |
| `val_downstream` | dataset re-use | Confirm receipt and output state, one-site coverage and compatibility of references and units. Verify each exchange identity and its property and unit before emitting a linked dataset. Check any complete valve model for duplicated provider inputs, treatment and owner-issued upstream production. | `unsd-cpc3-division88-88763`, `actuation-valve-owner-service` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Foreground service contribution for a complete eligible valve model, or secondary service inventory within disclosed site, configuration and time coverage. |
| allowed_use | Retrospective inventory for the matched newly assembled standalone non-networked electric civil process-water butterfly valve, linked to its material interfaces and first acceptance. |
| excluded_use | Complete valve supply by itself, compliance or safety certification, operational design, other valve types or duties, field use, and unverified native dataset linkage. |
| required_metadata | Site, period, cohort, order and fee reference, ownership chain, configuration and duty, issued and finished identities, first acceptance and accepted count, test-media fate and upstream/treatment boundaries. |
| required_quality_disclosure | Source units, meter and site coverage, direct and shared attribution, uncertainty, excluded shifts or activities, stock and rework, applicable and absent flows, unresolved identities and unsupported ranges. |
| update_trigger | Material change in base valve, actuation class, utility or test-media profile, disposal route, ownership or fee terms, acceptance gate or site. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-division88-88763 | official_guidance | [UNSD CPC Ver. 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), printed pp. 473 and 482 | Division 88 physical input and output ownership and service fee basis; subclass 88763 and distinction from 88762. |
| unsd-isic4-2813 | official_guidance | [UNSD ISIC Rev. 4 class 2813 explanatory note](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2813) | Industrial taps and valves, excluding hydraulic transmission equipment and engine inlet and exhaust valves. |
| actuation-valve-owner-service | extension_guidance | [Actuation Valve, Free Issue Valve Service](https://www.actuation.co.uk/send-us-your-valve-we-will-actuate-it-for-you/) | First-party commercial custody of the already-owned bare valve, quoted fixed price, workshop assembly and documented inspection, return of the completed unit. |
| actuation-valve-butterfly | extension_guidance | [Actuation Valve, Free Issue Butterfly Valves](https://www.actuation.co.uk/free-issue-butterfly-valves/) | First-party matching product route with new supply, electric actuation and completed package inspection; no site exchange quantities or water-test assumption. |
| cbeplus-valve-component-custody | extension_guidance | [CBE+, Manufacturing Shut-Off Components for the Valve Industry](https://cbeplus.com/projects/case-study-manufacturing-shut-off-components-for-the-valve-industry/) | Completed processing from buyer-issued casting, corroborating custody and component traceability; component scope only. |
