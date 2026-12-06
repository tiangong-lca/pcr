---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.motorcycle-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# First assembly of new wire-spoked motorcycle wheels from customer-owned parts

## 1. Scope and Applicability

Apply this method to separately charged first workshop assembly and first accepted handback of a complete new wire-spoked road wheel for an identified ordinary civilian motorcycle. The wheel is a separately identifiable article at handback, with its dedicated hub, rim, spokes and spoke nipples and any other parts required in the accepted tireless configuration. No tire or vehicle is fitted. The customer already owns those new principal components at receipt and owns the work in progress and completed wheel throughout. The assembler may supply incidental consumables separately from the principal components.

UNSD Division 88 distinguishes the transformation of another party's physical inputs from a product sale. ISIC Rev.4 class 3091 covers manufacture of dedicated motorcycle parts and CPC 3.0 goods subclass 49941 provides the related physical classification and 49942 identifies parts of bicycles and other non-motorized cycles. UK trade statistics list motorcycle road wheels and their parts in commodity 87141030 and new motorcycle pneumatic tires in 401140. The order identifies the complete dedicated wheel rather than a loose part in the same goods heading. The declared output here is an assembly service.

Arrow Wheels describes a new customer-parts build and return route and separately quotes motorcycle wheel assembly labour. GOODS describes separately charged assembly for customer-supplied motorcycle parts and a named motorcycle example for which the customer sends the hub, rim and spokes. Cognito Moto describes a separate assembly charge and documents a customer-reported completed wheel job. The public sources substantiate commercial practice and physical scope. To apply the method, obtain the modeled order's own continuing title, first new assembly, separate fee, acceptance and handback, and site records. The public records do not determine quantities or prove the complete evidence chain for any modeled order.

Exclude bicycle, e-bike classified as a bicycle, moped, sidecar, automotive and racing-only wheels, hub motors, provider-owned component supply as a finished-wheel sale, assembly from used or previously assembled principal parts, rim changes, spare spokes alone, stand-alone finishing, existing-wheel restoration, truing or repair, tire supply or fitting, and mounting a wheel on a vehicle. Retain records that identify the article and its contractual first acceptance. This method governs environmental inventory and makes no engineering, installation, operating, performance, safety or certification determination.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.motorcycle-manufacturing-services |
| classification_refs | See the manifest for the service classification and the Data Sources for the activity and physical-article references. |
| covered_products | First paid workshop assembly of a new complete wire-spoked road wheel from separate new customer-owned motorcycle hub, rim, spokes and nipples, accepted without a tire. |
| excluded_products | Tire, rim, hub or spoke manufacture alone, bicycle wheels, complete vehicles, repair, rebuild, stand-alone finishing and supply under assembler ownership. |
| representative_product | First assembly service for one identified tireless motorcycle road wheel. |
| production_route | Receipt of separately identified owner parts through first workshop assembly and accepted handback, including attributable aborts, internal corrections and residual disposition. |
| market_state | Paid service delivered at the identified workshop gate with the separately recorded customer-owned physical wheel. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed first assembly service for one new complete wheel of the declared motorcycle configuration. |
| How much | 1 item of first accepted assembly service. |
| How well | Contractually accepted, identified and complete in the declared tireless configuration, with documented physical handback. |
| How long or cycle | One workshop cycle from documented custody receipt through first accepted workshop-gate handback within the closed order cohort. |
| reference_flow_link | `wheel_assembly_service_out` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First assembly service for a new wire-spoked motorcycle wheel |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Workshop and observation dates; civilian motorcycle family and front or rear position; completed tireless wheel configuration and component revisions; prior owner stock and continuing title; separately settled service fee; first acceptance and custody handback; order cohort and attributable rework; measured and shared site burden boundaries. |

The service output and the actual wheel handback have different roles. Count the wheel handback and link it to the same job in the custody ledger. Keep net wheel mass as a physical check and a separately disclosed qualifier.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_first_handover` | Service reference and completed wheel transfers | Number of items | item | Count one accepted service for each uniquely identified new wheel first accepted and physically handed back. Resolve lot records to signed non-overlapping wheel counts. Leave out reinspection events, billed failures and post-acceptance replacements. |
| `reconcile_components` | Parts issued, installed, returned, retained or discarded | Number of items or mass | item, kg | Keep count by part specification and material lot. Use net measured mass for fates and physical closure, with calibrated weighing, tare and the matching cohort. Fees, component counts and kg do not convert to service items. |
| `measure_workshop_power` | Attributable workshop electricity | Energy | kWh, MJ | Record metered energy in kWh per reference flow. Use 3.6 MJ for the same 1 kWh when reporting in MJ and retain one physical energy exchange. |

## 5. System Boundary

The foreground is one identified provider workshop and the order cohort matched to both inventory and handback. Require identifiable owner-held parts before the first assembly and actual accepted handback of the completed wheel.

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified new motorcycle rim, hub, spokes and nipples are received in separate physical custody under an order for initial assembly. The customer already holds title. |
| starting_condition_role | Customer-owned component transfers and lot traceability define the incoming gate. |
| product_classification_scope | Dedicated tireless wire-spoked road wheel for a documented ordinary civilian motorcycle. |
| recursive_input_rule | Keep component intake as separately identified physical transfers. A spare part or a previously assembled wheel does not link recursively to the service output. |
| upstream_dataset_requirement | In a linked customer product system, account for production and inbound transport of the owner parts and material losses once, separately from the paid assembly service. Link applicable upstream supply for workshop-owned consumed materials, power and packaging to this service. |
| disclosure | Report cohort period, workshop and gate, component state, accepted wheel definition, external title duration, separate fee evidence, corrections and internal handling, actual fates and unmeasured exchanges. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_order` | Applicability and incoming gate | Join the order, owner inventory issues and receiving records. Require new separate principal parts, continuing customer title through completion, and a fee for first assembly distinct from their value. Missing or conflicting title or service evidence leaves applicability inconclusive. | `unsd-cpc3-motorcycle-services`; `arrow-new-wheel-service`; `goods-owner-wheel-service` |
| `boundary_workshop` | Foreground production | Include attributable receipt, staging, initial assembly, inspection, pre-release corrections and repeat checks, in-gate handling, packing, power, spent materials and waste management caused by the closed cohort. Include only documented exchanges. Separate unrelated work, building expansion and off-site delivery from the workshop service. | `arrow-new-wheel-service`; `cognito-wheel-lacing`; `eu-pef-method` |
| `boundary_release` | Accepted service and custody output | End with first documented acceptance and physical workshop-gate handback of the complete tireless wheel to its owner or authorized recipient. Match acceptance and transfer to one wheel or non-overlapping lot and exclude work awaiting release. Link evidenced downstream treatment of workshop-generated waste as appropriate to the study. | `unsd-cpc3-motorcycle-services`; `arrow-new-wheel-service`; `eu-pef-method` |
| `boundary_exclusions` | Physical and service alternatives | Keep used or previously assembled articles, rebuilds, separately supplied components, mounting, standalone finishing and tire-related work outside. Exclude upstream owner-part production and external freight from the workshop foreground while retaining their physical and temporal interface to linked product modelling. | `unsd-isic4-motorcycle`; `unsd-cpc3-motorcycle-parts`; `uk-motorcycle-road-wheel`; `arrow-new-wheel-service`; `unsd-cpc3-bicycle-parts`; `uk-motorcycle-tire` |

## 6. Process Inventory Structure

All rows represent one exchange per accepted service. With the exception of the defined service and its matching physical handback, collect actual site quantities and divide by the same closed-cohort service count. Optional rows require a demonstrated event or verified absence. The public examples provide no transferable range. Add separate evidenced native rows for any other material exchanges actually in scope.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `receipt` | Receipt and custody | required | New unassembled customer parts admitted under the qualifying order | Physical intake and return ledger | `wheel_assembly_service_out` |
| `assembly` | First workshop assembly | required | Work within the qualifying cohort | Attributable workshop conversion and correction burdens | `wheel_assembly_service_out` |
| `handback` | Acceptance and handback | required | Same orders closed to accepted release and dispositions | First release, physical handoff and residual routing | `wheel_assembly_service_out` |

### Process: Receipt and custody (`receipt`)

#### Inputs

##### Product flows

###### New motorcycle wheel rim (`owner_rim_in`)

Record one type of separately identified new rim as received. Tie part number and condition to the owner's issue record.

- Selected flow: New motorcycle wheel rim
- Flow property / unit: Number of items / item
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `arrow-new-wheel-service`

###### New motorcycle wheel hub (`owner_hub_in`)

Count new hubs by specification and owner lot. The hub must belong to the declared non-powered motorcycle wheel configuration.

- Selected flow: New motorcycle wheel hub
- Flow property / unit: Number of items / item
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `goods-owner-wheel-service`

###### New motorcycle wheel spoke (`owner_spoke_in`)

Record the count of individual new spokes and reconcile each actual specification and source lot separately.

- Selected flow: New motorcycle wheel spoke
- Flow property / unit: Number of items / item
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `goods-owner-wheel-service`

###### New motorcycle wheel spoke nipple (`owner_nipple_in`)

Count new nipples separately even when purchased together with spokes. Reconcile only the quantity physically received.

- Selected flow: New motorcycle wheel spoke nipple
- Flow property / unit: Number of items / item
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `goods-owner-wheel-service`

#### Outputs

##### Product flows

###### Unused motorcycle wheel rim (`unused_rim_return`)

Record only identifiable unused rims actually returned to the owner.

- Selected flow: Unused motorcycle wheel rim
- Flow property / unit: Number of items / item
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-motorcycle-services`

###### Unused motorcycle wheel hub (`unused_hub_return`)

Record actual unused hub returns and reference the receiving record for the original lot.

- Selected flow: Unused motorcycle wheel hub
- Flow property / unit: Number of items / item
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-motorcycle-services`

###### Unused motorcycle wheel spoke (`unused_spoke_return`)

Record returned individual unused spokes by lot. Exclude spokes still held by the workshop.

- Selected flow: Unused motorcycle wheel spoke
- Flow property / unit: Number of items / item
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-motorcycle-services`

###### Unused motorcycle wheel spoke nipple (`unused_nipple_return`)

Record returned unused nipples separately from spokes and from waste transfers.

- Selected flow: Unused motorcycle wheel spoke nipple
- Flow property / unit: Number of items / item
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-motorcycle-services`

### Process: First workshop assembly (`assembly`)

#### Inputs

##### Product flows

###### Grid electricity (`grid_electricity_in`)

Include documented attributable purchased electricity for intake, assembly, correction, checks, packing and shop support, using one meter boundary for each load.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method`

### Process: Acceptance and handback (`handback`)

#### Inputs

##### Product flows

###### Corrugated fibreboard shipping box (`new_box_in`)

Include a new box only when issued for the order within the workshop gate. Track customer and reused packaging separately when observed.

- Selected flow: Corrugated fibreboard shipping box
- Flow property / unit: Number of items / item
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method`

#### Outputs

##### Product flows

###### First assembly service for a new wire-spoked motorcycle wheel (`wheel_assembly_service_out`)

This is the reference output for the linked first accepted handback. Match the individual wheel and assembly invoice to the original order.

- Selected flow: First assembly service for a new wire-spoked motorcycle wheel
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-motorcycle-services`

###### Accepted tireless wire-spoked motorcycle wheel (`accepted_wheel_transfer`)

Record the completed customer-owned wheel as a physical custody transfer associated one to one with the service. Maintain its measured net mass separately.

- Selected flow: Accepted tireless wire-spoked motorcycle wheel
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `arrow-new-wheel-service`

###### Rejected tireless wire-spoked motorcycle wheel (`rejected_wheel_return`)

Use only when a distinct assembled but rejected wheel is actually handed back as customer property. Keep the reason, condition, component attribution and proof of receipt.

- Selected flow: Rejected tireless wire-spoked motorcycle wheel
- Flow property / unit: Number of items / item
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method`

##### Waste flows

###### Discarded intact tireless wire-spoked motorcycle wheel (`discarded_intact_wheel`)

Measure net mass only if the rejected assembly is transferred intact for documented treatment. Separate removed components and do not also count constituents of the discarded assembly as individual waste.

- Selected flow: Discarded intact tireless wire-spoked motorcycle wheel
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method`

###### Discarded steel motorcycle wheel spoke (`discarded_steel_spoke`)

Use only for separately collected steel spokes actually discarded, with material identification and actual receiving route.

- Selected flow: Discarded steel motorcycle wheel spoke
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method`

###### Discarded corrugated fibreboard box (`discarded_corrugated_box`)

Count only corrugated boxes actually discarded at the workshop with a recorded fate. Keep customer returns and reusable boxes outside this waste row.

- Selected flow: Discarded corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method`

## 7. Allocation and Co-product Handling

Allocate only documented conversion burdens from the defined workshop gate. Use the same closed order cohort for volume, material fates and workshop resource use.

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_workshop_load` | Dedicated and shared workshop burdens | Subdivide by matched order or meter before allocating. Attribute shared measured load by a documented physical driver, such as coincident active use with supported load evidence. Reconcile all users, standby and unassigned loads to the parent meter and disclose the unassigned fraction. A service-fee or component-price share is insufficient. | `eu-pef-method` |
| `allocate_corrections` | Failed attempts, corrections and repeats | Keep all attributable pre-acceptance attempts, inspection, material use and residuals in the cohort numerator. Count the corrected accepted wheel once. Count zero service items for jobs failing acceptance while retaining their attributable burdens. A wholly failed cohort cannot be normalized by itself. | `arrow-new-wheel-service`; `goods-owner-wheel-service`; `eu-pef-method` |
| `keep_custody_separate` | Owner-held wheel and materials | Keep one service output and its linked physical handback with unchanged title. Trace owner-supplied material and separately managed residuals through the custody account. Use the physical handback once in the customer product model without allocating extra service burden solely because the physical transfer is recorded. | `unsd-cpc3-motorcycle-services`; `eu-pef-method` |
| `document_actual_fates` | Reuse, return and waste | Separate unused property returned to the owner, rejected assemblies returned as property, retained stock and documented disposal or recycling. Book each actual transfer once under its actual material, controller and destination. Require evidence of treatment before claiming a recovery outcome and prevent duplicate credits between the service and customer product systems. | `eu-pef-method` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Use one order identifier throughout contracts, material issues, workshop records, first acceptance and custody transfer. Group by one site and a comparable wheel configuration and gate. Use dated stock cutoffs and keep unresolved inventory and work outside the released count.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_title_and_fee` | `receipt` | Scope, customer title and assembly fee | Order, ownership and settlement record | order, customer and assembler, owner at issue and during processing, output title, vehicle family, intended position, configuration and revisions, component purchase and issue records, service fee line and settlement | Review contractual records and matching issue and invoice links for the same job. Verify who owns the physical inputs, work in progress and finished wheel. | record | Each order and title event | Before receipt through handback and settlement confirmation | Identified provider and customer | Group only individually eligible orders | Signed terms or equivalent controlled records, verified ownership dates and fee line |
| `cp_physical_custody` | `receipt` | Component counts and net material | Custody and weight ledger | part and lot, model and revision, opening stock, receipt, internal issue, installed, recovered for reuse, returned, discarded and closing quantities, net weight, tare and scale | Count by actual part and batch. Weigh net materials using calibrated equipment and match the installed and outgoing articles, rejects and closing state. | item, kg | Each movement and each stock cutoff | Matched closed cohort from opening through closure | Receipt and assembly at the identified workshop | Balance by part, cohort and evidenced material. Retain net weights separately from counts. | Lot tags, transaction records, scale calibration, tare and reconciliation |
| `cp_site_resources` | `assembly` | Workshop power and consumed material | Meter, activity and material issue record | timestamps, meter and branch, order, active and idle intervals, attributable shares, carrier or material identity, quantity, unit, consumed stock and packaging | Capture direct increments and actual consumption. Assign shared amounts by a documented physical relationship and verify against meter or stock totals. | kWh, MJ, item, kg | Attributable meter intervals and each material issue | Same cohort dates and support periods | Workshop, relevant equipment and shared utility branches | Add direct and valid allocated totals for each discrete exchange | Supplier and meter records, calibrated readings, activity records, issue and packaging records, unassigned share |
| `cp_actual_fates` | `handback` | Rework and physical fates | Event, stock and destination record | order and wheel ID, correction, applied resources, status, residual material, net mass, controller, destination, return or waste receipt | Join successive events to unique work, preserve actual lots and verify mutually exclusive final fates. | record, item, kg | Each attempt and each external handoff | Same cohort through custody and documented downstream fate | Named workshop plus recorded recipient | Add attributable numerator events once by material and fate, with unresolved destination identified | Work and correction logs, calibrated weights, signed returns and treatment records |
| `cp_first_accepted` | `handback` | Accepted service and physical transfer | Release and handback register | order and wheel ID or signed lot and count, exact tireless configuration, acceptance decision and time, release, recipient, custody transfer and fee references, measured net wheel mass | Cross-check first acceptance and actual physical handoff with the ownership and fee evidence. Count deduplicated records and measure matched net mass separately. | item, kg | Each unique wheel or signed non-overlapping lot | Closed period with both acceptance and physical handback verified | Identified workshop gate | Count once per accepted wheel and retain measured net mass as separate evidence | Controlled release, owner or authorized recipient custody receipt, calibrated scale and order crosswalk |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_count` | `wheel_assembly_service_out` | N is the number of deduplicated wheels with complete new configurations, first acceptance and actual handback in eligible orders. Require N > 0. A wheel corrected and first accepted before release contributes one item. | `cp_title_and_fee`, `cp_first_accepted`, `cp_actual_fates` | Accepted service count N | `unsd-cpc3-motorcycle-services`; `arrow-new-wheel-service` |
| `calc_component_closure` | Owner physical material | For each component type and lot, opening custody plus external receipts equals components in accepted transfers plus components in rejected wheel returns, loose property returns, documented discarded material and closing custody. Classify any other substantiated transfers separately and explain differences. Cancel internal moves and count components in an outgoing assembly once in the component ledger. Reconcile measured net mass by identified material with tare and documented uncertainty. | `cp_physical_custody`, `cp_first_accepted`, `cp_actual_fates` | Closed or explained component and net mass accounts | `goods-owner-wheel-service`; `eu-pef-method` |
| `calc_exchange_per_service` | Observed workshop exchanges | For each atomic exchange divide its attributable cohort total by the same positive N. Combine direct and evidenced allocated quantities once. Keep attributable pre-acceptance failures and rework in the cohort. Expose material unmeasured activity as an inventory gap. | `cp_site_resources`, `cp_physical_custody`, `cp_actual_fates`, `cp_first_accepted` | Recorded amount for each exchange per reference flow | `eu-pef-method` |
| `calc_energy_units` | `grid_electricity_in` | Report attributed kWh divided by the same N. If expressed in MJ, multiply the kWh result by 3.6 and retain the original reading and conversion. | `cp_site_resources`, `cp_first_accepted` | kWh per reference flow or equivalent MJ per reference flow | `eu-pef-method` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_same_order` | Applicability and first completion | Demonstrate new principal components, same-order continued customer title of inputs and output, separate paid fee and first accepted complete handback. Do not promote a public illustration to evidence of a modeled order. | Signed or controlled order terms, owner stock issues, first acceptance and handback, linked settled invoice |
| `dq_matched_numerator` | Count, site resources and stock | Match study site, cohort dates, wheel configuration, stock cutoff and burden intervals. Disclose instrument uncertainty and reconcile material discrepancies and allocation gaps with a documented tolerance. | Release crosswalk, physical counts and net weights, calibration, time and meter records |
| `dq_observed_fates` | Returns, consumables, waste and emissions | Keep actual destination and treatment separate from verified non-occurrence and unmeasured or unknown flow. Verify independent flow identities before claiming native exchange linkage. Preserve source quality and uncertainties for any background data. | Return and treatment evidence, observed exchange ledger, absence or gap evidence, flow verification and background documentation |

## 9. Validation Rules

Apply these checks to the evidence for the modeled cohort. Record checks performed, missing or conflicting evidence and the resulting completeness of the environmental inventory.

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | Contract and complete article | Verify motorcycle-specific tireless wheel identity, new unassembled customer-held principal parts, continuing title through accepted handback and separate paid assembly fee on the same order. Treat absent proof as inconclusive and reject an established repair, prior assembly or goods sale. | `unsd-cpc3-motorcycle-services`; `unsd-isic4-motorcycle`; `unsd-cpc3-motorcycle-parts`; `uk-motorcycle-road-wheel`; `arrow-new-wheel-service`; `unsd-cpc3-bicycle-parts`; `uk-motorcycle-tire` |
| `validate_denominator` | Reference item and cohort | Confirm the 1 item reference resolves to the unique service output, distinct from the physical transfer. Reproduce the positive first accepted count from distinct releases with handback. Reconcile the period and configuration of every measured numerator and check that partial, failed or post-release work adds no accepted count. | `unsd-cpc3-motorcycle-services`; `arrow-new-wheel-service`; `goods-owner-wheel-service` |
| `validate_reconciliation` | Material, energy and fate | Reproduce custody reconciliations by component lot with separate net mass. Check that attributed electricity and shared fractions sum to metered totals within stated tolerances. Reconcile returns, rejected assemblies, discarded streams and closing stock with no duplicate credit or exchange. Require supporting evidence for zero and disclose unknown destinations or materially unresolved balances. | `goods-owner-wheel-service`; `eu-pef-method` |
| `validate_linkage` | Completeness and dataset use | Record unresolved native identities and document compatible verified linkage before native use. Keep omitted or unmeasured material exchanges visible and assess their materiality. Prevent interpretation as a complete wheel or motorcycle footprint, compliance result, or performance claim. | `unsd-cpc3-motorcycle-services`; `eu-pef-method` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific retrospective gate-to-gate assembly service inventory per first accepted tireless motorcycle wheel. |
| downstream_use | Join the delivered service to the matching customer-owned wheel product system once. Maintain separate upstream component manufacture, external logistics, vehicle installation, use and end-of-life stages as applicable. |
| allowed_use | Environmental inventory for qualified orders and comparisons limited to equivalent wheel configuration, site boundary, accepted state and evidence quality. |
| excluded_use | Sold article or full motorcycle footprint, wheel rebuilding, installation or repair, generic product or site proxy, technical guidance, performance, safety, compliance or certification claims. |
| required_metadata | Owner and conversion fee evidence, component and finished wheel state, fitted vehicle family and position, configuration and component revisions, site and dates, first release and physical custody record, numerator and denominator reconciliation. |
| required_quality_disclosure | Source limitations, completeness, measured energy, shared load drivers and unassigned share, corrections and actual fates, inventory and native identity gaps, background proxy choice and uncertainty. |
| update_trigger | Changed order title, fee model, component state, wheel configuration, acceptance gate, workshop, inventory magnitude, allocation driver or fate route. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-motorcycle-services` | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 484](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=484) | External ownership and service-fee basis of the manufacturing service. |
| `unsd-isic4-motorcycle` | official_guidance | [UNSD ISIC Rev.4 class 3091](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/3091) | Manufacture of dedicated motorcycle parts and activity distinction from bicycles. |
| `unsd-cpc3-motorcycle-parts` | official_guidance | [UNSD CPC 3.0 subclass 49941](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/49941) | Physical motorcycle-parts class distinct from the service. |
| `uk-motorcycle-road-wheel` | official_guidance | [HM Revenue & Customs road-wheel commodity description, 87141030](https://www.uktradeinfo.com/commodities/87141030) | Independent goods distinction for motorcycle road wheels and their parts. |
| `unsd-cpc3-bicycle-parts` | official_guidance | [UNSD CPC 3.0 subclass 49942](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/49942) | Separate physical goods subclass for bicycle and other non-motorized cycle parts. |
| `uk-motorcycle-tire` | official_guidance | [HM Revenue & Customs pneumatic motorcycle tire commodity description, 401140](https://www.uktradeinfo.com/commodities/401140) | Separate goods description for motorcycle tires. |
| `arrow-new-wheel-service` | extension_guidance | [Arrow Wheels, new customer parts and motorcycle wheel building](https://www.arrow-wheels.com/) | Express new-build, customer component supply, return and separate motorcycle wheel labour offering, distinct from repair. |
| `goods-owner-wheel-service` | extension_guidance | [GOODS wheel service Q&A](https://www.goods-co.net/en/pages/faq) | Customer-supplied motorcycle hub, rim and spokes, separate charge and owner-stock service case. |
| `cognito-wheel-lacing` | extension_guidance | [Cognito Moto wheel service and customer completion account](https://cognitomoto.com/collections/all/products/wheel-lacing) | Separate commercial assembly offer, customer parts and reported completed service. The report does not verify all parts as new or continuity of title. |
| `eu-pef-method` | method_factor | [Commission Recommendation (EU) 2021/2279, Annex I](https://eur-lex.europa.eu/eli/reco/2021/2279/oj/eng) | Subdivision, physical relationships for allocation, evidence quality and waste accounting. |
