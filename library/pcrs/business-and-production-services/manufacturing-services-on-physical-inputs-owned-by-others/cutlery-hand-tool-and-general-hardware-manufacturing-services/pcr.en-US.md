---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.cutlery-hand-tool-and-general-hardware-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Fee-based final assembly of new furniture and cabinet hinges from customer-owned parts

## 1. Scope and Applicability

This PCR covers separately charged factory final assembly of new, ordinary non-locking metal cup hinges for furniture or cabinets. The customer supplies the preformed principal members and the separate joining parts and retains title to them and the completed hinge. The provider holds the material in custody, completes the functional hinge to the agreed bill of materials and specification, and returns it for the customer's or authorized recipient's first documented physical acceptance. The output is the assembly service measured by one accepted hinge. [unsd-cpc3-2025, unsd-isic4-2593, xinghui-prospectus-2015]

The CPC subclass points to the Division 88 ownership and fee rule. ISIC Rev. 4 class 2593 includes hinges and furniture hardware. Xinghui's prospectus describes actual orders for outsourced hinge assembly, dispatch of materials prepared by the issuer's warehouse, and assembly fees settled primarily using warehouse receipt counts confirmed by both parties. It describes outsourced surface treatment separately. Its product descriptions identify cabinet hinges, alongside hinge types for other markets, and its manufacturing diagram distinguishes assembly from upstream steps. The disclosed aggregate quantities do not identify the exact ordinary hinge models, title clauses, or acceptance tests for individual orders. Blum's cabinet hinge documentation independently distinguishes the finished hinge, mount and installation at a cabinet. Use the modeled order to establish the actual title terms, eligible hinge design, part specification, accepted quantity and separate fee. [unsd-cpc3-2025, unsd-isic4-2593, xinghui-prospectus-2015, blum-clip-top]

Exclude part manufacture and preparatory stamping, heat treatment, plating, other finishing or machining; separate those activities from assembly even when a single supplier performs them. Exclude component-only or incomplete subassembly, repacking of complete hinges, provider-owned hardware sales, use of replacement hinges or repair, cabinet or furniture production and shop or field fitting to furniture. Exclude door, access-control and lock hardware, other hinge applications, and separately contracted logistics. Trace bundled contracts to a separately evidenced eligible fee and activity record before including any service. [unsd-cpc3-2025, unsd-cpc3-hardware-goods, unsd-isic4-2593, xinghui-prospectus-2015, blum-clip-top]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.cutlery-hand-tool-and-general-hardware-manufacturing-services |
| classification_refs | CPC 3.0 Cutlery, hand tool and general hardware manufacturing services, narrower scope. See the manifest classification reference. |
| covered_products | Separately charged final assembly of a new ordinary non-locking metal cup hinge for furniture or cabinets, from customer-owned preformed principal members and separately supplied joining parts, with continuous customer title. |
| excluded_products | Separately ordered part manufacture, stamping, machining, plating, heat treatment and finishing; partial hinge subassembly; own-account hinge manufacture or sale; furniture production, installation, repair and separately contracted transport; door, access-control and lock hardware. |
| representative_product | A completed ordinary non-locking metal cup hinge for a cabinet, assembled under a distinct fee and physically handed back against the customer's accepted quantity. |
| production_route | Documented custody intake of separate preformed parts, complete hinge assembly, inspection and attributable pre-acceptance correction, then first accepted physical return. |
| market_state | Customer property at first documented accepted physical handback with a separately identifiable assembly fee, before fitting to furniture. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Fee-based complete final assembly of a new ordinary non-locking metal cup hinge for furniture or cabinets from customer-owned preformed parts. |
| How much | One delivered service for one complete hinge first physically returned and accepted. |
| How well | Record agreed model and bill of materials revision, component completeness, conformity against the customer's dimensional, movement and visual acceptance criteria, closure of exceptions, and first acceptance of the returned physical item or count-controlled lot. |
| How long or cycle | From documented receipt into provider custody to the first physical return accepted by the customer or authorized recipient. Include attributable correction before first acceptance. Use the eventual settlement record as eligibility evidence against the original gate event. |
| reference_flow_link | hinge_assembly_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Final assembly service for an accepted new furniture hinge |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Job and lot IDs and unit identity or nonoverlapping positions in a count-controlled lot; site and reporting period; intended furniture application, material and finish, hinge model and configuration, bill of materials revision and preformed intake state; continuous title, separately settled assembly fee, actual first physical return and customer acceptance; rework and rejects, material balance and residual fates, resource attribution and evidence coverage |

The custody transfer of the finished hinge has a separate net mass ledger. The production of the customer-owned parts stays in the linked physical hinge model.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_item | hinge_assembly_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each hinge once by order and unit ID or reconciled nonoverlapping lot position, at first accepted physical handback against a separate assembly fee. Rework, inspection attempts, invoicing, boxes and sets do not create additional service counts. Where the order uses packs or sets, reconcile to actual hinges using the order-specific contents and accepted unit tally. |
| physical_mass | Physical parts, retained material, returns and waste | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use traceable calibrated-scale net weights, state, count and tare for each physical material account. Weigh homogeneous lots directly or substantiate any lot mass from measured, representative samples by model, material, finish and bill of materials revision, with uncertainty. Separate transport packing and any detachable plate or accessory shipped loose from the completed hinge net mass. |
| electricity_units | grid_electricity_in | Energy `f6811440-ee37-11de-8a39-0800200c9a66` | kWh, MJ | Record metered electrical energy by interval and retain the site supply identity and original readings. Where the dataset requires MJ, convert once at 1 kWh = 3.6 MJ. Before binding a native exchange, verify that the selected flow’s declared property, supported unit and amount basis can represent the metered quantity. Preserve the verified native property identity in the exchange. |
| exchange_basis | All inventory rows | Declared row property | Row unit | Use one matched service cohort. Normalize each attributable non-reference exchange in its own numerator unit using the accepted service count. Fee, working time, kilograms of hinge and shipment count do not substitute for the denominator. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Order-matched separate new, preformed hinge cups and arms, with other customer-owned joining parts received at the assembly site in their specified material and surface state. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Narrower fee-based manufacturing service for new non-locking furniture and cabinet hinges with customer-owned inputs and finished physical output. |
| recursive_input_rule | Keep issue, bench transfers, internal rework, cross-period WIP and reissues in the job custody ledger. Trace any transfer to a recipient job with its associated burden once. Finished hinge return is a custody movement distinct from the service output. |
| upstream_dataset_requirement | Keep customer-owned hinge part production, including stamping and surface treatment, upstream in the linked physical hinge model. Include the operator's actual consumed supplies, utility supply and assigned treatment once in the service model. Link the service and customer component burdens to the physical hinge model with the same custody quantities, including losses allocated to that model, and exclude duplicate material production or treatment links. |
| disclosure | Disclose the start condition, order and title evidence, workshop, configuration and surface state, acceptance period, pre-acceptance rework, shared utility attribution, packing, stock and WIP balances, custody and waste destinations, uncovered measurements and uncertainty. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_title_intake | hinge_assembly | Match an assembly-only fee line and evidence of continuous customer title to warehouse issue, provider receipt and return, using the agreed bill of materials, input state and part lots. If title transfers or eligible work and fee cannot be isolated, the order is outside this method. Include attributable receiving, sorting and staging at provider intake. | unsd-cpc3-2025, xinghui-prospectus-2015 |
| b_assembly_return | hinge_assembly_service | Include on-site joining, inspection, packing for return and corrective work up to accepted physical handback at the contract-defined gate. For a gate at the customer's receiving dock, require signed actual custody and acceptance records and keep any separately contracted transport outside the service inventory. Include attributable assembly-site handling. If transport to the return gate is bundled, separate its activity and burdens in a linked logistics process and verify the distinct assembly fee. Keep dispatch, held and conditionally received quantities open until accepted. | xinghui-prospectus-2015, blum-clip-top |
| b_residuals | hinge_assembly | Track accepted hinges, unused parts, rejected assemblies, segregated customer-owned scrap, operator waste and packaging separately. Retain provenance to a documented return, storage balance or assigned treatment route. Record any discharge as its actual flow and receiving compartment using site evidence. | unsd-cpc3-2025, ghg-protocol-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| hinge_assembly | Final assembly and first accepted handback | required | One declared assembly site and matched contract, input custody, completed hinge, return, acceptance and disposition records. | foreground | hinge_assembly_service |

### Process: Final assembly and first accepted handback (`hinge_assembly`)

The cards describe individual exchanges for the representative route. Match component flows to distinct part codes and material and finish states, and add each other actual part, supply, packing component, purchased utility, waste or direct release separately. A purchased compressed-air supply requires its own exchange, while on-site compression belongs in metered site utility use. For material direct releases, process wastewater, or lubricants, retain the actual substance, formulation or waste identity and measurement or fate evidence. Record evidenced absence separately from unmeasured applicability. The public evidence provides neither site-matched exchange measurements nor transferable numerical ranges or factors for this service.

#### Inputs

##### Product flows

###### Preformed steel hinge cup (`hinge_cup_in`)

Match the separately issued cup code and finish to the approved specification and record the customer's net intake mass.

- Selected flow: Preformed steel hinge cup
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange total A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: xinghui-prospectus-2015, blum-clip-top

###### Preformed steel hinge arm (`hinge_arm_in`)

Record the separately issued arm by code and net mass in its received finish. Identify any subassembly incorporated at intake and exclude its constituents from separately counted mass.

- Selected flow: Preformed steel hinge arm
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange total A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: xinghui-prospectus-2015, blum-clip-top

###### Preformed steel articulation link (`hinge_link_in`)

Where an articulation link is issued physically separate from the arm, weigh it by actual part code. Distinguish different link designs with different exchanges.

- Selected flow: Preformed steel articulation link
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange total A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: xinghui-prospectus-2015

###### Steel hinge pivot pin (`hinge_pivot_pin_in`)

Record the issued pivot pin only where its part code and mass are separate. A pin already included in a measured subassembly stays within that subassembly.

- Selected flow: Steel hinge pivot pin
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange total A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: xinghui-prospectus-2015

###### Steel hinge assembly rivet (`hinge_rivet_in`)

Record only a distinct steel joining rivet issued for the work order. If the bill of materials uses one part as both pivot and fastener, record the physical part once under its verified identity.

- Selected flow: Steel hinge assembly rivet
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange total A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: xinghui-prospectus-2015

###### Steel hinge closing spring (`hinge_spring_in`)

Include the specified ordinary closing spring when received separately. Record actual net mass and avoid overlaps with any supplied arm subassembly.

- Selected flow: Steel hinge closing spring
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange total A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: xinghui-prospectus-2015

###### Grid electricity (`grid_electricity_in`)

Join actual grid-supply intervals to line, inspection, support and rework loads. On-site compression is electrical demand from the appropriate branch when used.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable exchange total A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

###### Provider-supplied corrugated fibreboard box (`corrugated_box_in`)

Include documented new corrugated boxes consumed in packing for return. Record their mass separately from the hinge, as well as any use of customer-owned reusable packing in the custody ledger.

- Selected flow: Provider-supplied corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange total A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

#### Outputs

##### Product flows

###### Final assembly service for an accepted new furniture hinge (`hinge_assembly_service`)

Count the first accepted physical return of one completed hinge under a qualified, separately settled assembly order.

- Selected flow: Final assembly service for an accepted new furniture hinge
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025, xinghui-prospectus-2015

###### Accepted metal cup hinge for furniture (`accepted_hinge_return`)

Record the accepted owner's hinge as a physical custody output. Measure unpacked net mass by accepted unit or homogeneous accepted lot. Segregate any plate supplied loose.

- Selected flow: Accepted metal cup hinge for furniture
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange total A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-hardware-goods, xinghui-prospectus-2015, blum-clip-top

###### Unused preformed steel hinge cup returned to owner (`unused_hinge_cup_return`)

Identify unused cups by original part code and state and record their measured return to the owner. Record each other usable part returned under its own physical identity.

- Selected flow: Unused preformed steel hinge cup returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange total A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: xinghui-prospectus-2015, ghg-protocol-product-2011

###### Nonconforming metal cup hinge returned to owner (`rejected_hinge_return`)

Record an owner's nonconforming hinge still returned as hardware under instructions for disposition. Track rework holds in WIP and move confirmed scrap to the relevant waste account.

- Selected flow: Nonconforming metal cup hinge returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange total A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: xinghui-prospectus-2015, ghg-protocol-product-2011
###### Corrugated fibreboard box transferred with the shipment (`corrugated_box_transfer_out`)

Record provider-supplied corrugated boxes leaving with the owner’s accepted shipment by verified net box mass, distinct from hinge mass and any boxes discarded or retained on-site.

- Selected flow: Corrugated fibreboard box transferred with the shipment
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange total A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

##### Waste flows

###### Segregated steel hinge assembly scrap (`ferrous_assembly_scrap_out`)

Use when a documented steel fraction actually leaves for an authorized scrap route. Record who owns it, net weight and the actual receiver or gate, and separate held stock and mixed-material rejects.

- Selected flow: Segregated steel hinge assembly scrap
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange total A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

###### Discarded corrugated fibreboard box (`corrugated_box_waste_out`)

Record used corrugated boxes that become site waste. Distinguish boxes sent with the customer shipment, retained for reuse and routed to treatment.

- Selected flow: Discarded corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange total A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_shared_utility | Site resources | Use job-specific readings first. Subdivide common meters where feasible, then attribute only the remainder using measured causal demand by equipment state and matching job intervals, including attributable setup, inspection, waiting and rework. Reconcile direct, shared, unrelated and unresolved amounts to the same measured supply. For a material unresolved share, retain it separately and disclose supported sensitivity cases. | ghg-protocol-product-2011 |
| a_custody | Service, owner returns and waste | Assign conversion burdens to the service. Keep the completed hinge and usable returns as custody transfers with no additional co-product allocation, and record actual responsibility for treatment once. Record scrap as discarded or recovered according to evidenced fate. Apply no default credit for recycled or returned material. If an independently saleable co-output is documented, test subdivision first and justify any allocation separately. | unsd-cpc3-2025, ghg-protocol-product-2011 |
| a_rework | Losses and acceptance cohort | Link all corrections, repeat inspections and consumed resources to their causal originating order or trace them with the material to a recipient order once. Keep unaccepted open items and their attributable burdens with WIP. Assign irrecoverable failures to directly identified jobs or a declared homogeneous service loss pool with supported causal attribution and report any unreconciled amounts. Exclude unrelated jobs from the cohort and record their shares. | ghg-protocol-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | hinge_assembly | Contract, title, input condition and component custody | Signed terms, warehouse dispatch, intake and stock ledger | Order, fee line and settlement reference, parties and continuous title, specification and BOM revisions, supplier and lot, part code, preformed state and finish, count, gross, tare and net weights, opening and closing WIP, reissues and destination | Link order and title terms to the physical warehouse issue and provider receipt. Verify actual state against the bill of materials and weigh each homogeneous lot on a verified scale; retain any sampling and tare records. | item, kg | Each order, lot and stock movement and reporting close | Matched receipts, carry-ins, assembly period and closure | Customer dispatch record and declared provider intake, assembly and stock points | Reconcile by job, part, lot, material state and movement. Offset internal issues and reissues once. | Signed order, issue and receipt records, part identifiers, scale verification, inventory continuity and stock reconciliation |
| cp_acceptance | hinge_assembly | Completed hinge handback and accepted service unit | Inspection, return, recipient receipt and fee records | Order and lot or unit identifiers, model revision, inspected quantity, failures, release date, first physical receipt, acceptance date and authorized receiver, actual accepted quantity and condition, rejected or held positions, fee settlement, unpacked net mass | Link each first qualified physical return to recipient acceptance, complete specification checks and the actual fee settlement. Match partial acceptance to unit IDs or discrete nonoverlapping lot positions and verify measured accepted net mass. | item, kg | Each inspection, reinspection, release, receipt, acceptance and fee settlement | All attempted and accepted units and related period-crossing activity | Declared assembly site and contract-defined physical return and acceptance gate | Deduplicate first qualified hinge acceptance by order and unit or count-controlled lot positions, and sum net transfer mass separately. | Signed acceptance and physical receipt, QC exceptions and closure, fee evidence, matched part and finished-lot records, scale and tare verification |
| cp_electricity | hinge_assembly | Direct and shared purchased electricity | Supply, meter, equipment state and job log | Meter and site ID, source and voltage, start and end readings and timestamps, job and lot, machine state, runtime, load, common fixtures and support equipment | Use job or branch metering at synchronized intervals. For a retained shared remainder, measure tagged loads and associate state-specific power and time with actual orders. Account for electrical compression when applicable. | kWh, h | Each applicable meter and activity interval including setup and rework | Matched job activity and relevant preceding intervals for carry-ins | Assembly, inspection, packing and attributed support branches | Sum direct use and match causal remainder shares to the same supply interval. Preserve unrelated and unresolved electricity separately. | Validated meter and clock, job logs, load observations and reconciliation with site totals |
| cp_supplies | hinge_assembly | Provider consumables and packing | Supplier specification, issue and inventory record | Material identity, order and stock lot, stock opening and closing, issues and usable returns, mass, tare, plant location, work or packing event and outgoing packaging allocation | Check actual supply identities against procurement and weigh or reconcile traceable amounts. Record consumed, transferred, reusable and discarded fractions separately. | kg | Each issue, return or movement and stock close | Assembly and return preparation tied to the accepted cohort | Provider stores, line, inspection and packing area | Sum actual net consumption by material and job. Reconcile packaging in a separate account. | Supplier specification, matched issue and return, verified weights and stock closure |
| cp_residual | hinge_assembly | Owner returns, rejects, scrap, waste and releases | Exception, return, waste and disposition register | Work order and part or hinge IDs, owner and responsibility, disposition and date, status and material, net mass and tare, opening and closing storage, receiver and proof of treatment, measured release species and compartment if applicable | Weigh or use verified measurement records for each actual stream, join to receiver, return or treatment documents, and track unresolved outlets and remaining storage separately. | item, kg | Each exception, movement and cohort close, and when applicable each evidenced emission sampling event | Generation, storage and first verified disposition for matched jobs | Assembly site, holding and storage locations, verified receivers or receiving compartments | Totals by individual material, title and disposition and the measured fate of each documented stream. | Matched return or waste receipt, receiver record, verified scale and tare, release method or treatment evidence and reconciled stocks |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_accepted | hinge_assembly_service | Q is the sum of distinct complete hinges physically handed back and first accepted under qualifying orders with continuous title and a separately settled fee. Match fees settled after release to the original acceptance date and retain outstanding ones in the exceptions account. Match partial lots and exclude previous acceptances, replacements after release and open holds. For Q = 0 report absolute tracked quantities only. | cp_custody, cp_acceptance | Q in item and matched gate cohort | unsd-cpc3-2025, xinghui-prospectus-2015 |
| close_mass | Physical custody and supply inventory | For each accounted material stream on one measured net basis, compute difference D as opening material and WIP stock plus external receipts less accepted transfers, usable and rejected returns, waste exits, evidenced direct releases and closing stock and WIP. Include incorporated provider supplies on both sides of the physical component account, and track packaging and non-incorporated consumables in separate balances. Net internal issues and rework moves to zero across the gate. Report signed D, measurement coverage and uncertainty and investigate unexplained differences. | cp_custody, cp_acceptance, cp_supplies, cp_residual | Net mass balance in kg by material account, non-duplicated custody transfers and unresolved differences | xinghui-prospectus-2015, ghg-protocol-product-2011 |
| attribute_power | grid_electricity_in | Add metered job use and each shared remainder multiplied by supported demand fractions within that meter interval. Derive fractions from observed causal demand and coincident activity, after subtracting separately metered use. Reconcile all assigned, unrelated and unresolved shares to total supply. | cp_electricity, cp_custody | Attributable electricity in kWh and reconciled remainder | ghg-protocol-product-2011 |
| normalize_exchange | All non-reference inventory rows | Sum attributable amount A_i for each atomic exchange for the declared site, matched configuration and acceptance cohort. Include traced earlier work, corrections and supported failures once. Report A_i / Q in the actual numerator unit per reference flow only for a positive matched Q. | count_accepted, close_mass, attribute_power, cp_supplies, cp_residual | Atomic quantities per accepted service item and coverage of the matched cohort | unsd-cpc3-2025, ghg-protocol-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_title_gate | hinge_assembly_service | Demonstrate a qualifying ordinary hinge and bill of materials, continuous customer title, separate paid work and first accepted physical return. Use traceable counts, including split lots and rework closure. | Matched contract, warehouse, fee, inspection, acceptance and physical custody records |
| dq_homogeneity | Reference basis and stock accounts | Stratify changes in finish, material, bill of materials, configuration, site and resource profile. For samples, document coverage by material and configuration, selection method and propagated weighing uncertainty. | Cohort definition, model and stock traceability, verified scales, tare logs, sample records and uncertainty |
| dq_metering | Energy and supplies | Capture representative primary measurements and reconcile direct and shared attribution by period. Explain missing or estimated intervals, affected coverage and the impact of supported alternatives. | Meter verification, site reconciliation, supply records, demand observations and sensitivity analysis |
| dq_disposition | Returns, stored items, rejected work and waste | Demonstrate mutually exclusive status and fate for each movement and treatment responsibility. Keep open disposition, net-balance discrepancy and unknown native identity as explicit gaps. | Matched event and receiver documents, reconciled physical inventory, actual waste treatment documentation and unknown-flow register |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope_gate | hinge_assembly_service | Require a documented agreed eligible hinge configuration, separate charge and fee evidence, new preformed customer-owned inputs and continuous title to the completed hinge, and a signed first accepted physical return. Hold units with unresolved evidence out of Q and distinguish them from failed units. | unsd-cpc3-2025, unsd-isic4-2593, xinghui-prospectus-2015 |
| v_reference_basis | Inventory and reference amount | Require 1 item at the service reference row and consistent matched Q across non-reference exchanges. Check positive Q for a normalized result and reconcile accepted counts against first receipts, package conversions, repeats, holds and fee records. Demand separate physical mass and exact native flow compatibility before interoperable delivery. | xinghui-prospectus-2015, ghg-protocol-product-2011 |
| v_mass_rework | Custody, yields and residuals | Check that net mass, tare, material state, WIP periods and matched stock and output schedules reconcile. Examine discrepancies against documented weighing uncertainty and investigate unexplained differences. Trace pre-acceptance corrections and failed, returned and scrapped units to a mutually exclusive status and verify assigned treatment. | xinghui-prospectus-2015, ghg-protocol-product-2011 |
| v_resource_boundary | Site assignment | Check source-specific input and meter coverage and reconcile utility attribution to measured totals. Require concrete and evidenced supply and residual identities and reject double counting with upstream stamping, plating, parts and downstream fitting. Disclose gaps and withhold comparability claims for materially incomplete data. | unsd-cpc3-2025, xinghui-prospectus-2015, blum-clip-top, ghg-protocol-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific conversion service inventory per first accepted eligible furniture hinge, with a separate physical custody schedule. |
| downstream_use | Link the measured service once to the matched customer-owned hinge inventory with declared component, loss and waste responsibilities. |
| allowed_use | Foreground modelling of a qualifying fee-based ordinary furniture or cabinet hinge assembly route supported by traceable site records. |
| excluded_use | Generic hardware product footprint, stamping or plating, locks, furniture manufacture, fitting, repair, product conformity certification, supplier-independent numerical defaults and comparisons without equivalent scope and coverage. |
| required_metadata | Order and BOM revision, preformed state, site and period, title and fee evidence, acceptance and gate records, hinge count and net mass bases, partially held lots, utility attribution and actual residual destinations. |
| required_quality_disclosure | Coverage by inventory row and residual route, material balance and uncertainty, shared utilities and unsupported portions, provenance of scale and sampling records, unresolved native identities and exclusions. |
| update_trigger | Change in ownership or contract, part state, material or configuration, assembly or gate, supply and attribution, or handling and destination of residuals. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 481](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 fee and ownership boundary, general hardware manufacturing service and neighboring stand-alone metal-treatment and machining services. |
| unsd-isic4-2593 | official_guidance | [UN Statistics Division, ISIC Rev. 4 class 2593](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/27/2593) | Activity scope includes manufacture of hinges and furniture hardware. |
| unsd-cpc3-hardware-goods | official_guidance | [UN Statistics Division, CPC Version 3.0 subclass 42992](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/42992) | Distinct goods classification for base-metal furniture fittings including hinges. |
| xinghui-prospectus-2015 | literature | [Guangdong Xinghui Precision Manufacturing Co., Ltd., IPO prospectus of intent, 25 May 2015, printed pp. 67–71, 76–77, 102 and 104–106](https://static.cninfo.com.cn/finalpage/2015-05-25/1201052096.PDF) | Cabinet hinge families and manufacturing stages, actual outsourced assembly work orders and warehouse material dispatch, processing fees based primarily on mutually confirmed intake quantities and separately reported electroplating. The disclosure does not resolve order-specific title, eligible models or site inventory measurements. |
| blum-clip-top | handbook | [Blum, CLIP top hinge system, assembly and installation](https://www.blum.com/us/en/products/hingesystems/clip-top/assembly/) | Independent furniture hinge product evidence for hinge cup, mounting plate and the separate installation of hinge hardware at the cabinet; no evidence of Xinghui order terms or contract resource use. |
| ghg-protocol-product-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 7–10](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | General boundary, subdivision, representative primary data, allocation and uncertainty principles adapted to this service. |
