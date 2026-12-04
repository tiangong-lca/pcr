---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.lifting-and-handling-equipment-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract workshop assembly of customer-owned stationary industrial belt conveyors

## 1. Scope and Applicability

Apply this PCR to separately paid workshop assembly of a new, predesigned, stationary, non-networked industrial belt conveyor for ordinary civilian material handling. The customer must already own the principal frame, drive subassembly and transport belt at intake, retain legal title to those inputs through processing, and own the completed conveyor throughout its manufacture and handback. Match those facts to one order, actual conversion charges and traceable physical parts. The gate is the first completed factory handback of the complete conveyor after signed acceptance and authorization. The order must establish that no further manufacture of the conveyor itself is required. Minor assembler-supplied materials may be included and recorded separately.

The CPC 3.0 subclass for lifting and handling equipment manufacturing services refers to Division 88, which covers outsourced manufacturing performed on another unit's physical inputs and valued by the service fee. UNSD ISIC Rev. 4 class 2816 includes the manufacture of conveyors. The CPC 3.0 goods entry for continuous-action conveyors supplies equipment context. The service covers one subset of lifting and handling equipment manufacturing and one paid ownership arrangement within that subset. [unsd-cpc3-2025; unsd-cpc3-structure; unsd-isic4-2816]

ACE describes contract assembly involving customer-supplied materials and, in its electromechanical offering, conveyor assemblies and pre-shipment factory acceptance. FabTek independently describes workshop conveyor assembly and acceptance of supplied components in its assembly business. Northern describes bill-of-material traceability for supplied components and workshop assembly. Elcom documents completed industrial belt conveyors accepted at its workshop in a supply project. Use these sources to establish the commercial route and the physical gate. Verify continuing title to the three principal parts and the complete conveyor, an independent service fee and the first accepted handback from the actual job records. [ace-contract-assembly; fabtek-mechanical-assembly; northern-mechanical-assembly; elcom-smooth-belt]

Exclude seller-owned equipment sales, bare frame manufacture, module-only delivery, independent kitting or inspection, and repair, overhaul or retrofit of existing conveyors. Exclude crane, elevator, mobile and other conveying architectures, integrated warehouse or material-handling systems, separately billed freight, field installation, commissioning, controls integration and post-gate operation. Use this method for retrospective environmental accounting of workshop activity. [unsd-cpc3-2025; unsd-isic4-2816]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.lifting-and-handling-equipment-manufacturing-services |
| classification_refs | CPC 3.0 Lifting and handling equipment manufacturing services, narrower. See the manifest and canonical mapping for the acceptance decision. |
| covered_products | Separately paid first workshop assembly and accepted factory handback of a complete new stationary industrial belt conveyor from its owner's principal frame, drive subassembly and transport belt. |
| excluded_products | Goods sales, part or kit delivery, independent inspection, existing-equipment work, integrated handling systems, independent freight, installation, commissioning and use. |
| representative_product | First accepted workshop assembly service for a complete stationary belt conveyor moving ordinary industrial goods or materials within a civilian plant. |
| production_route | Traceable custody intake, workshop assembly, attributable pre-release conformity checks and repeats, documented protection when included, and signed first factory handback. |
| market_state | Completed, separately paid workshop service for a new complete conveyor accepted and handed back to its owner or named agent at the factory. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete the contracted workshop assembly and first authorized accepted factory handback of one identifiable new stationary industrial belt conveyor. |
| How much | One service for one unique first-accepted complete conveyor. Count the conveyor once when its signed acceptance and completed authorized handback are both recorded. |
| How well | Retain the order reference for the complete configuration, owner-qualified release authority, signed factory acceptance record and handback acknowledgment by the owner or named agent. The gate record must establish complete function in the contracted state and resolve any conditions requiring additional workshop work. [ace-contract-assembly; fabtek-mechanical-assembly; elcom-smooth-belt] |
| How long or cycle | From first attributable custody intake through the qualifying factory gate, including recorded attempts and eligible repetition from earlier periods. |
| reference_flow_link | conveyor_assembly_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract workshop assembly service for a first-accepted customer-owned stationary industrial belt conveyor |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Contractor site and release period, order and separate actual service charge, documented customer title to the frame and drive and belt and completed equipment, new complete stationary non-networked equipment, declared family and revision, matched part lots and complete conveyor ID, first signed acceptance and authorized handback, rework and open-work treatment, site inventory boundaries and coverage |

The service reference measures one completed paid service event. Record the conveyor separately as a physical custody return. Keep its upstream principal-part burdens linked once in the combined owner and service model. A compatible native service product flow remains unresolved.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count qualifying complete conveyors by unique ID and first accepted authorized handback. Deduplicate revised acceptance forms, shipment documents and repeat checks. |
| cohort_basis | all inventory rows | Declared row property | Declared row unit per reference flow | Close the same site, configuration, workshop-route and release cohort before dividing attributable quantities once by the positive first-acceptance count Q. Keep physical mass and accounting units separate from service counts. |
| net_mass | solid and material exchanges | Mass | kg | Use traceable net masses at their actual boundary. Remove scale tare and exclude separately recorded packaging, test fixtures and temporary carriers. Record composition and net as-transferred mass at each waste handoff. |
| energy_basis | lv_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Preserve actual kWh and use 1 kWh = 3.6 MJ. Reconcile job intervals and meter overlap before conversion. Match the verified native flow to the actual site supply boundary. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Receipt of identifiable new principal frame, drive and belt in workshop custody under a separately paid assembly order with verified continuing customer title. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Stationary industrial belt conveyor contract assembly from the principal's own new parts through first complete accepted factory handback. |
| recursive_input_rule | Keep the original owner part IDs and their net transfers linked to the completed conveyor. Keep internal custody moves and failed attempts within the original job history. |
| upstream_dataset_requirement | Link the documented owner-part manufacture and separate freight in the combined owner model. Link actual service-side material, utility and waste treatment datasets once at the declared interfaces. |
| disclosure | State the job and title evidence, physical gate, workshop stages, period and cohort, utility boundary, release preparation, stock movements, residues and direct outlet coverage. |

| rule_id | Applies to | rule | source_ids |
| --- | --- | --- | --- |
| b_ownership | eligible order and handback | Join the actual service agreement, ownership and intake records, traceable finished conveyor, signed first eligible acceptance and handback, and separately priced invoice or equivalent recorded charge. Resolve material supplied under a sale, unidentified ownership and bundled charges before applying this method. | unsd-cpc3-2025; ace-contract-assembly; northern-mechanical-assembly |
| b_workshop | conveyor_assembly | Include receipt, attributable staging, assembly, integral verification and repeats, attributable shop support, and protection before authorized handback when the order includes it. Include only the measured activity of temporary test objects, fixtures and utilities as described in the inventory rules. Keep separate freight, installation, commissioning and use outside this foreground boundary. | ace-contract-assembly; fabtek-mechanical-assembly; elcom-smooth-belt |
| b_release_cohort | matched release cohort | Group the same site, comparable complete family and revision, workshop route and release window. Retrieve earlier-period activity for accepted units and directly associated terminal losses. Keep open, held and pending-return units and their attributable activity in reconciled stock until a qualifying release or final disposition. | northern-mechanical-assembly; ec-pef-2021 |
| b_destinations | physical outputs and releases | Follow each physical return and waste stream to the actual handoff. Keep internal reuse in the site ledger. Separate treatment transfers from direct releases, with individual substances and receiving compartments for defensibly quantified emissions. Describe an applicable unquantified release as a gap. | ec-pef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| conveyor_assembly | Customer-owned conveyor assembly and authorized factory handback | required | Eligible paid workshop conversion ending at first complete accepted handback with traceable material, assembly and factory-check activity. | foreground | conveyor_assembly_service |

### Process: Customer-owned conveyor assembly and authorized factory handback (`conveyor_assembly`)

#### Inputs

##### Product flows

###### Owner-issued new conveyor frame (`owner_frame`)

Trace the prepared frame net mass and its original lot or part mark to the order and conveyor ID.

- Selected flow: Owner-issued new conveyor frame
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: northern-mechanical-assembly

###### Owner-issued new conveyor drive subassembly (`owner_drive`)

Record the drive subassembly as received and link its mark and net mass to the eventual conveyor. Track its incorporated motor within the subassembly basis.

- Selected flow: Owner-issued new conveyor drive subassembly
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: fabtek-mechanical-assembly; northern-mechanical-assembly

###### Owner-issued new conveyor transport belt (`owner_belt`)

Record the actual belt material and net quantity received, including the attributable issued amount for any job-specific trim. Record used and unused quantities against the same lot.

- Selected flow: Owner-issued new conveyor transport belt
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ace-contract-assembly; fabtek-mechanical-assembly

###### Steel assembly bolt (`assembly_bolt`)

Include the actual quantity of this bolt when attributable to the job. Use logged net issue and returns by grade and finish. Model other fastener types individually when present.

- Selected flow: Steel assembly bolt
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: fabtek-mechanical-assembly; ec-pef-2021

###### Workshop assembly grease (`assembly_grease`)

Include the supplied formulation actually issued for the job after verified returns. Record each other supplied formulation as a distinct exchange when used.

- Selected flow: Workshop assembly grease
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-pef-2021

###### Polyethylene stretch film for factory handback (`stretch_film`)

Include only newly applied film where this identified material is part of the job before handback. Keep other release packaging distinct and track reusable items by actual cycles.

- Selected flow: Polyethylene stretch film for factory handback
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ace-contract-assembly; fabtek-mechanical-assembly

###### Electricity, alternating current (low voltage, <1 kV end-use supply) (`lv_electricity`)

Use this identity only for electricity matching the verified low-voltage end-use delivery boundary. Capture assembly, acceptance checks, retests and allocated support in distinct subledgers. Aggregate disjoint attributable consumption once at this supply interface.

- Selected flow: Electricity, alternating current (low voltage, <1 kV end-use supply) `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_energy`
- Sources: ace-contract-assembly; elcom-smooth-belt; ec-pef-2021

#### Outputs

##### Product flows

###### Contract workshop assembly service for a first-accepted customer-owned stationary industrial belt conveyor (`conveyor_assembly_service`)

Record one service for each unique complete conveyor that meets all job, ownership, fee, acceptance and handback conditions.

- Selected flow: Contract workshop assembly service for a first-accepted customer-owned stationary industrial belt conveyor
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; ace-contract-assembly; fabtek-mechanical-assembly

###### First-accepted complete stationary industrial belt conveyor returned to owner (`accepted_conveyor`)

Record net equipment mass and the signed owner's receipt by ID. Keep protective packaging, temporary carriers and test objects outside this net measurement.

- Selected flow: First-accepted complete stationary industrial belt conveyor returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-isic4-2816; elcom-smooth-belt

###### Unused conveyor frame returned to owner (`returned_frame`)

Record a condition-documented return against the original frame receipt and keep it in the physical custody ledger.

- Selected flow: Unused conveyor frame returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: northern-mechanical-assembly

###### Unused conveyor drive subassembly returned to owner (`returned_drive`)

Record an unused drive return and match its tag to the intake record. Use actual net mass on the same component basis.

- Selected flow: Unused conveyor drive subassembly returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: northern-mechanical-assembly

###### Unused conveyor transport belt returned to owner (`returned_belt`)

Record the unused intact belt returned as owner stock. Match the lot, material and net mass to its intake record.

- Selected flow: Unused conveyor transport belt returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: northern-mechanical-assembly

###### Complete nonconforming conveyor returned for owner disposition (`rejected_conveyor`)

Use for a nonconforming assembled conveyor returned as equipment for documented owner disposition. Record its net equipment mass and actual return. Record a discard through the actual waste destination with its own identity.

- Selected flow: Complete nonconforming conveyor returned for owner disposition
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: northern-mechanical-assembly; ec-pef-2021

##### Waste flows

###### Steel assembly fit-up offcuts transferred as waste (`steel_offcut`)

Include actual segregated steel cuttings when generated and handed off as waste. Retain net quantity, owner and receiver evidence. Keep any material retained internally for reuse in stock.

- Selected flow: Steel assembly fit-up offcuts transferred as waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-pef-2021

###### Conveyor belt offcuts transferred as waste (`belt_offcut`)

Include actual segregated belt trim sent as waste for the declared material and outlet. Use separate rows for distinct materials or treatment routes. Maintain the source lot link.

- Selected flow: Conveyor belt offcuts transferred as waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-pef-2021

Track reusable acceptance-test objects and fixtures by job, check session, issue and return, and reconcile actual losses. Ordinary custody movement and intact return are recorded in the supporting ledger. Add verified exchanges for makeup, wear or losses only where the study boundary and actual records establish consumption. Add individual rows for other evidenced site inputs, material or waste transfers and direct releases. Keep different supply or treatment boundaries, waste materials and receiving compartments distinct.

Public route and methods evidence supplies no applicable per-service ranges for materials, test energy, utility use, yield or waste. Record actual site observations, coverage and uncertainty. Use zero only for a demonstrated absence and keep missing applicable measurements visible. [ace-contract-assembly; fabtek-mechanical-assembly; elcom-smooth-belt; ec-pef-2021]

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct | dedicated and shared activities | Prefer job-specific measurement. Partition activity and meter intervals into disjoint pools. When sharing remains, use a measured physical driver linked to consumption, such as equipment-state time weighted by observed load, and include every beneficiary of that pool and interval. Record and reconcile exclusive, allocated and unassigned amounts. Treat a material unsupported remainder as a coverage gap. | ec-pef-2021 |
| a_attempts | attempts, rejected work and open stock | Assign pre-gate repeats to the relevant conveyor and count the first qualifying handback once. Include failed attempts and terminal rejects directly attributable to the same closed eligible cohort. Report failed-only jobs with no supported association and ineligible jobs separately. Carry unresolved work and its loads forward with its identifiers. | northern-mechanical-assembly; ec-pef-2021 |
| a_owner | accepted and other owner assets | Treat the service as the sole quantitative reference and keep owner asset transfers separate. Allocate no burden by the price of the asset or by the conversion fee. Keep each service-side supply and each upstream owner-part inventory linked once in any combined model. | unsd-cpc3-2025; ec-pef-2021 |
| a_residue | residuals and documented secondary outputs | Record actual ownership, destination and any receipts. A recycling-bound discard remains a measured waste transfer. A recovered output with a separately evidenced product function requires a justified multifunctionality treatment in the linked study. Keep substitution credits out of measured foreground exchanges and reconcile the owner and contractor treatment links. | ec-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | conveyor_assembly | Job eligibility and first accepted handback | Contract, fee and custody chain | Order and actual charge, customer title clauses, part lot or mark, new state, family and revision, equipment ID, authorization, signed acceptance, handback receipt, dates, failed and open statuses | Join the work order, title and custody evidence, actual billing entry, all check records and the signed owner receipt. Verify the same IDs, applicable release authority and no outstanding manufacture. | item | Each intake, check, disposition and handback | All histories contributing to the declared release window | Declared contracting workshop | Count unique qualifying first factory handbacks as Q | Authentic title and separate work-charge record, complete job traveler and authorized signed receipt |
| cp_parts | conveyor_assembly | Parts, finished equipment and other owner transfers | Custody ledger and scale records | Order and equipment ID, frame and drive and belt identities and their material, net receipt, tags, stock changes, net incorporated and handback masses, tare and weighing date, returns, nonconformance and recipient | Weigh or retrieve verified net weights, and match each principal part to the equipment ID and actual disposition. Reconcile unused returns, rejected returns, incorporated quantity and residues by material or attributable part lot. | kg | Each receipt, issue, weighing, return and disposition | Complete cohort history with opening and closing stock | Receiving, assembly and authorized physical handback at the declared workshop | Sum each attributable transfer by identity and divide by Q after stock reconciliation | Calibrated scale or verified lot-specific weight, tag links, signed custody trail and stated balance tolerance |
| cp_energy | conveyor_assembly | Assembly, factory acceptance and support electricity | Meter and job interval ledger | Meter IDs and parent relationships, boundary, time stamps, verified readings, exclusive and shared intervals, job ID, first or repeat session, measured driver, other beneficiaries, unassigned amounts | Separate assembly, factory check, repeat and shared support readings. Identify any test stand and unit supply overlap. Reconcile the mutually exclusive pools to the billed or separately measured interface and preserve the actual site supply tier. | kWh, converted to MJ | Each reading and job-linked interval | All cohort activity from intake to authorized handback, with open stocks tracked separately | Declared workshop, verification equipment and included support feeders | Per reference flow | Meter calibration or verification, coverage timestamps, signed test-session linkage and pool reconciliation |
| cp_consumables | conveyor_assembly | Assembly consumables and handback protection | Material issue, return and package ledger | Identity, grade or formulation, job, opening and closing stock, issue, return, preparation date, destination and documented reusable cycles | Record actual net issue for each identified material and net movements to the customer or a waste receiver. Reconcile shared stock with actual use records and link any reusable supply burdens by documented uses. | kg | Each issue, return, handback and reconciliation | Same cohort history and stock dates as owner-part reconciliation | Declared workshop stock and release area | Sum by material and destination separately and divide each quantity by Q | Stock transactions, visual or dispatch evidence and substantiated usage records |
| cp_test_objects | conveyor_assembly | Reusable objects and fixtures for workshop checks | Test-session issue and return ledger | Equipment ID, session ID, object identity and ownership, issue, return, measured consumption or loss, measured equipment use and actual destination | Verify quantities issued and returned with the same session record. Record actual consumption and losses if supported, and separate recurring fixture use from test utility meter readings. | kg for material loss and recorded units for use | Each actual check session | All eligible attempts and retests linked to the release cohort | Factory check area at the declared workshop | Normalize only attributable inventory quantities and retain all custody counts in evidence | Signed release or recheck, issue and return logs, measured loss or documented service life |
| cp_outlets | conveyor_assembly | Residual transfers and direct environmental outlets | Disposition record, receiver receipt and monitoring ledger | Material or substance, part or session ID, owner, date, net amount and unit, stock, receiver and treatment, or measured outlet and receiving compartment | Match each outward transfer or direct outlet to an actual destination and job interval. Distinguish internal reuse, customer return, offsite treatment and direct release. Use actual net weight and outlet-specific monitoring or supported balances. | kg for solids and declared unit per measured substance | Each transfer and monitored interval | Cohort history plus opening and closing residual stocks | Declared workshop storage, dispatch and applicable outlets | Sum each attributable exchange by actual identity and destination and divide by Q | Matched waste receipt and treatment, monitoring provenance and documented uncertainties or gaps |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_q | conveyor_assembly_service | Q is the positive count of distinct complete-equipment IDs with eligible first signed acceptance and authorized handback completed in the declared window. Count a reissued form, duplicate event or a retest zero additional times. Where Q is zero, retain actual job records without generating a per-service result. | cp_order; cp_parts | Q, first accepted handback count | unsd-cpc3-2025; elcom-smooth-belt |
| calc_pool | shared activity pools | After subtracting proven exclusive consumption from the pool, multiply the remaining attributable shared quantity by the target eligible driver's share across all actual beneficiaries of the same measured interval. Retain unassigned consumption separately and tie the sum of direct, allocated and unassigned quantities to the measured total. | cp_energy; cp_consumables | Disjoint attributable energy and material amounts, unassigned pool and uncertainty | ec-pef-2021 |
| calc_energy | lv_electricity | Sum attributable assembly, factory-check, repeat and support kWh across disjoint intervals. Multiply the sum by 3.6 to express MJ, then divide by Q. Maintain the separate stage totals and measured versus allocated portions in the supporting ledger. | cp_energy; calc_pool; calc_q | MJ per reference flow at the declared supply interface | ec-pef-2021 |
| calc_balance | equipment materials and relevant physical outlets | For each reconcilable material or lot, compare opening pending mass plus same-basis receipts and incorporated contractor material inputs with closing pending mass, accepted and other physical returns, and measured or evidenced losses at actual outlets. Track consumables and packaging separately when they are outside net equipment mass. Retain the mismatch and investigate beyond the declared measurement uncertainty. | cp_parts; cp_consumables; cp_test_objects; cp_outlets | Reconciled material and custody balances, with unresolved differences | northern-mechanical-assembly; ec-pef-2021 |
| calc_normalize | non-reference physical exchanges | Sum the reconciliation-supported amount of each distinct attributable exchange, in its declared row unit and within its actual boundary, then divide it once by Q. Use calc_energy for electricity so conversion and normalization occur once. | calc_q; calc_balance; cp_test_objects; cp_outlets | Actual row unit per reference flow | ec-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_title | order and release | Establish title through intake, processing and handback and prove the fee and complete accepted result for the same job. Resolve unresolved title, incomplete units and duplicate IDs before forming Q. | Signed terms, custody records, fee evidence, matched genealogy and authorized acceptance and receipt |
| dq_meter | check sessions and workshop energy | Verify supply tier, meter coverage and nested meters. Keep assembly, check, retest and support evidence distinct. Quantify any material unmeasured share explicitly or disclose a gap. | Feeder map, calibration or meter verification, disjoint interval accounting and activity evidence |
| dq_mass | materials, packaging and waste | Use compatible net bases, preserve uncertainty and confirm relevant destinations. Report incompatible balances, missing transfers and unknown residues explicitly. | Scale evidence, stock reconciliation, test-object returns and authenticated receiver records |
| dq_rep | cohort representativeness | Declare site, period, equipment configuration and spread of burdens, accepted counts, terminal losses, open work and metered versus estimated contributions. Use no public route example as a factor. | Source work orders, complete ledgers, actual sample coverage and uncertainty statement |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_gate | eligibility and reference | Require job-specific proof of previously customer-owned principal frame, drive and belt, continuous title, separately paid service, new complete equipment, valid first acceptance and signed handback. Reject known out-of-scope work. Mark the gate unresolved where necessary proof is missing. | unsd-cpc3-2025; ace-contract-assembly; elcom-smooth-belt |
| v_count | completion and denominator | Reconcile Q with unique equipment and first accepted handback keys, original time window and the same site's actual job histories. Reject duplicate output, unaccepted cases in Q, a zero normalization denominator and material expenditure from unmatched open or ineligible jobs. | northern-mechanical-assembly; ec-pef-2021 |
| v_energy | utilities and shared burdens | Check arithmetic and unit conversion, actual supply boundary, meter hierarchy, inclusion of integral acceptance and repeat consumption, full physical attribution denominators and treatment of any unassigned pool. Flag unsupported utility rates or material coverage gaps. | ec-pef-2021 |
| v_material | materials, test items and actual outlets | Check net item and transfer bases, owner upstream linkage, stock and residue reconciliation, treatment destination, direct receiving compartments and non-duplication of reuse or temporary fixtures. Mark incomplete evidence as a finding with check coverage. | northern-mechanical-assembly; ec-pef-2021 |
| v_limits | interpretation | Bind the result to the declared site, group and gate. Record checked and skipped evidence. Equipment engineering, operating settings, compliance, safety and use-phase performance are outside the evidence claims of this environmental service inventory. | ec-pef-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific gate-to-gate foreground service inventory with one accepted workshop service item as quantitative reference and a separately documented physical equipment return. |
| downstream_use | Link the actual service to the principal's equipment manufacturing model and to verified supply and treatment datasets at their recorded interfaces. |
| allowed_use | Retrospective environmental inventory for a declared comparable cohort of eligible complete stationary conveyor assembly jobs. |
| excluded_use | Finished equipment life-cycle footprint in isolation, universal per-conveyor factors, equipment engineering or operating advice, certification and performance assessment. |
| required_metadata | Contractor site and dates, customer ownership and order terms, actual separate fee, conveyor category and matched revision, first acceptance and handback keys, Q, stock changes, supply and fate boundaries. |
| required_quality_disclosure | Coverage, amounts measured directly or allocated, pool drivers and uncertainty, out-of-scope and open work, mass reconciliation, waste and direct outlet evidence, native identity gaps and applicable missing measurements. |
| update_trigger | A change in parts ownership, contract fee or gate, equipment type or configuration, site or assembly route, measurement boundary or actual residual destination that affects the inventory. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UN Statistics Division, CPC Ver. 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 483](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 ownership and fee criterion and the lifting-and-handling-equipment manufacturing subclass. |
| unsd-cpc3-structure | official_guidance | [UN Statistics Division, CPC Ver. 3.0 Structure, continuous-action conveyors for goods or materials](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Structure_30Jun2025.csv) | Physical equipment context and distinction from the commissioned service. |
| unsd-isic4-2816 | official_guidance | [UN Statistics Division, ISIC Rev. 4 class 2816](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2816) | Class that identifies conveyor manufacture among lifting and handling equipment activities. |
| ace-contract-assembly | literature | [ACE Metal Crafts, Contract Assembly, PDF p. 3](https://www.acemetal.com/_files/ugd/191ca0_feba89965ff7453981423480a4abd83e.pdf) | Direct commercial contract assembly route, customer-supplied material capability, conveyor assembly offering and factory acceptance. |
| fabtek-mechanical-assembly | literature | [FabTek Industries, Mechanical Assembly Services](https://fabtekindustries.com/mechanical-assembly) | Independent workshop conveyor assembly offer, fit and operation checks before packing and use of supplied components in assembly. |
| northern-mechanical-assembly | literature | [Northern Manufacturing, Mechanical Assembly Services](https://northernmfg.com/capabilities/mechanical-assembly-services/) | Independent commercial use of customer-supplied components with intake and manufacturing genealogy. |
| elcom-smooth-belt | literature | [Elcom, Smooth Belt Conveyor Case Study](https://www.elcom.fr/en/smooth-belt-conveyors/) | Completed industrial belt conveyor workshop assembly and acceptance in an equipment supply project, used to substantiate the physical gate. |
| ec-pef-2021 | method_factor | [European Commission Recommendation (EU) 2021/2279, Annex I, sections 4.4 to 4.6](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ%3AL%3A2021%3A471%3AFULL) | Foreground primary records, physical attribution and quality disclosure principles. |
