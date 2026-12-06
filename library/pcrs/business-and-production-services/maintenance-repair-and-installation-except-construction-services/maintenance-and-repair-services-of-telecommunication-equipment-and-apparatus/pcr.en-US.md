---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-telecommunication-equipment-and-apparatus
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Bench repair of customer-owned corded analog desk telephones

## 1. Scope and Applicability

Use this PCR for paid local bench repair of a customer-owned conventional corded analog desk telephone placed in the repairer's custody with a failed physical handset or handset-to-base cord. It covers diagnosis of that fault, actual restoration with or without a compatible replacement handset or cord, an isolated bench check of basic voice transmission and reception, and return of the same identifiable telephone base with its working handset and cord. The fee may be paid under a documented service agreement. The customer keeps title to the telephone. Use the repairer's own job, asset and test records to demonstrate physical repair and same-base handoff. UNSD includes wired telephone maintenance and repair under its telecommunication-equipment repair subclass. This workmanship, fault and acceptance boundary covers a narrower subset (`unsd-cpc3-telecom-repair-2025`, `oldphoneworks-paid-repair`, `retrotel-desk-phone-repair`, `cortelco-analog-desk-and-support`).

Exclude retail sales or exchange units, remanufacture for stock or resale, cleaning or preventive inspection alone, separate wall-to-set line cord failure, fixed cabling or line faults, installation, cordless and mobile devices, digital or IP telephones, and switchboard, network, software and other separate services. Exclude customer use and servicing before intake and after handoff. The voice check is a repair release check for this fault and scope. It establishes no certification, feature coverage, service-life estimate, or avoided manufacture.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-telecommunication-equipment-and-apparatus |
| classification_refs | CPC 3.0 `87153`, narrower wired telephone repair subset (`unsd-cpc3-telecom-repair-2025`) |
| covered_products | Fee-based same-asset analog desk telephone bench repair for a confirmed physical handset or handset-to-base cord fault |
| excluded_products | Swap or resale, manufacturing or remanufacturing, cleaning alone, installation, line-side repair, other telephone technologies and broader telecommunications work |
| representative_product | Completed repair service for one qualifying customer's corded analog desk telephone with the same base returned and both voice directions verified |
| production_route | Fee and custody intake, fault classification, bench repair, voice acceptance and release, and authorized handoff of the same asset |
| market_state | Accepted local bench repair service delivered at authorized pickup or dispatch handoff |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed local bench repair of the failed physical handset or handset-to-base cord of one customer-owned corded analog desk telephone |
| How much | 1 accepted bench repair service item with the same telephone base handed back |
| How well | Both transmitted and received speech are actually checked on an isolated bench and accepted against the recorded work-order criterion for basic two-way voice. Record separate results for both directions, equipment and criterion, tester and decision. |
| How long or cycle | One service cycle from signed custody intake to the first valid accepted local bench release followed by authorized handoff. Include attributable diagnosis, any failed checks and rework before that release. |
| reference_flow_link | `completed_analog_bench_repair` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed corded analog desk telephone bench repair service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | paid agreement and retained customer title; unique physical base asset ID and linked job ID; make and model and conventional corded analog configuration; received fault and confirmed handset or handset-to-base cord fault; actual action and installed parts by type and provenance; bench site and cohort dates; isolated test setup ID and criteria; observed transmit and receive results with decision and date; first valid accepted release ID; matched authorized same-asset handoff place and date; removed part and reject dispositions; declared responsibility for logistics and treatment |

An item is one successful repair outcome for the matched job and physical base. Count a resolved pre-handoff retry once. Use intake and handoff records to show that the customer property is the same set even if the handset or cord changed. The number of calls, bench attempts, parts and physical transfers is tracked separately. A compatible service product flow identity is required for a native link.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_valid_releases` | Accepted service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count a documented first valid accepted release once per repair episode and base ID after matching the authorized same-asset handoff. Withdraw a release invalidated before handoff. Merge pre-handoff returns to the bench into the original episode. Exclude open jobs, failed jobs and swapped units from the accepted count. |
| `measure_attributable_electricity` | Bench, voice test equipment and attributable shop loads | Energy | kWh | Retain measured kWh for synchronized intervals and their meter boundary. Convert to MJ only when required by the chosen dataset using 1 kWh = 3.6 MJ. Reconcile any direct, idle or allocated share with the parent reading. |
| `reconcile_part_counts_and_mass` | Installed parts, removed parts and residuals | Number of items and mass | item, kg | Count the handset assembly and the handset-to-base cord independently. Count a bundled spare only by the identified contents actually issued, fitted or returned. Weigh residuals by stream using measured tare and net mass. Convert part counts to mass only with a measured matching specification and condition and documented sampling uncertainty. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A used customer-owned conventional corded analog desk telephone with a recorded handset or handset-to-base cord symptom enters accepted repair custody at the local site. Subsequent diagnosis confirms that the fault fits this route. |
| starting_condition_role | Customer asset in temporary custody with retained customer title. The incoming set is tracked as a physical transfer. |
| product_classification_scope | Paid device repair for the identified fault through the same asset's accepted bench release and authorized handoff. |
| recursive_input_rule | Record the received used asset and its return as custody. Do not model another instance of this service or a new handset assembly simply because the owner supplied a complete used telephone. |
| upstream_dataset_requirement | Link verified purchased supply and actual treatment or haulage attributable to the service with compatible identities and properties, where the responsibility boundary includes them. The owner separately accounts for existing telephone history and out-of-gate use or travel. |
| disclosure | Disclose ownership, site custody dates and gate, repair and voice check criteria, related rejected jobs and pre-handoff rework, actual utility and material coverage, and selected treatment and transport responsibility. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `bound_paid_same_asset_cycle` | Intake, repair and handoff | Begin when the repairer accepts custody under a paid repair agreement. Include job-related diagnosis, bench work, test, setup, staging, rework and attributable provider packing through local transfer to the customer or an authorized recipient or carrier. Document the local release and the actual transfer separately. Customer travel, carriage before intake and onward carriage after the local handoff are outside this bench-service reference. Record actual known transport legs and responsibility separately so wider studies can add applicable carriage once. | `cortelco-analog-desk-and-support`; `oldphoneworks-paid-repair`; `ghgp-product-standard-2011` |
| `retain_same_route_attempts` | Cohort and failed jobs | Fix site, route and observation cuts before aggregating. Include all attributable work of same-route accepted and unsuccessful jobs that entered custody, including retests and failed attempts. Separate out-of-scope faults and routes using measured job attribution. Resolve carryover against job history and stock reconciliation before treating a cohort as closed. | `retrotel-desk-phone-repair`; `ghgp-product-standard-2011` |
| `bound_residual_responsibility` | Removed parts and rejected assets | Track each removal to internal reuse, customer return, shipment to a supplier or actual waste destination. A failed whole telephone may only go to waste on documented owner authorization or equivalent documented authority. Attribute provider-responsible handling and link actual residual haulage and treatment once as supporting exchanges. Disclose which later transport and treatment the owner or another party models. | `cortelco-analog-desk-and-support`; `ghgp-product-standard-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `intake_custody` | Receiving and custody intake | required | Each repair episode included in the cohort | Verify fee, ownership, asset and initial fault; reconcile custody intake | 1 item reference flow |
| `bench_repair` | Bench diagnosis, repair and voice test | required | Each qualifying intake, including attributable failed attempts | Log actual work, fitted parts, measured bench loads, failed checks and retests | 1 item reference flow |
| `release_and_fates` | Acceptance, return and residual disposition | required | Each closed custody and part-disposition record | Verify release and authorized handoff; track successful and failed asset transfers and separate part and waste streams | 1 item reference flow |

These cards describe route-specific exchanges for a closed cohort. Represent every additional material observed product, waste or elementary exchange separately and document its unit, evidence and suitability. Include separately measured attributable non-electric utilities, service packaging and other material support where present. If an attributable supply is a shop-generated intermediate, reconcile its parent inputs before considering separate exchanges. Use documented absence for a zero and keep missing amounts as gaps. The cited commercial and technical sources establish operations and equipment distinctions. Use the actual site records in section 8 for quantities because those sources supply no transferable bench-energy, installed-parts, rejection, freight or waste ranges for this specific route.

### Process: Receiving and custody intake (`intake_custody`)

#### Inputs

##### Product flows

###### Received customer-owned corded analog desk telephone (`received_analog_telephone`)

Count each qualifying physical base entering custody by its unique identifier, with handset and cord condition recorded. This is the movement of an existing customer asset.

- Selected flow: Received customer-owned corded analog desk telephone
- Flow property / unit: Number of items / item
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `cortelco-analog-desk-and-support`; `unsd-cpc3-telecom-repair-2025`

### Process: Bench diagnosis, repair and voice test (`bench_repair`)

#### Inputs

##### Product flows

###### Grid electricity (`grid_electricity_in`)

When observed, reconcile bench, isolated voice test and attributable shop loads to the site supply. Include documented failed attempt and rework consumption.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

###### Purchased analog telephone handset assembly (`purchased_handset`)

Count actual provider-supplied handset assemblies consumed by the covered cohort, with specifications and provenance. Include assemblies consumed by failed attempts. Reconcile unused returns to inventory before normalization.

- Selected flow: Purchased analog telephone handset assembly
- Flow property / unit: Number of items / item
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `retrotel-desk-phone-repair`; `cortelco-analog-desk-and-support`

###### Purchased analog telephone handset-to-base cord (`purchased_handset_cord`)

Count only actual provider-supplied handset-to-base cords consumed. Record compatible specification and provenance. Do not book the wall-to-set line cord under this row.

- Selected flow: Purchased analog telephone handset-to-base cord
- Flow property / unit: Number of items / item
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `oldphoneworks-paid-repair`; `cortelco-analog-desk-and-support`

###### Customer-supplied analog telephone handset assembly (`owner_supplied_handset`)

Track an actual customer-supplied spare handset separately by its specification and fate. Disclose the party responsible for upstream supply and keep it out of the provider-purchased total.

- Selected flow: Customer-supplied analog telephone handset assembly
- Flow property / unit: Number of items / item
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `cortelco-analog-desk-and-support`; `ghgp-product-standard-2011`

###### Customer-supplied analog telephone handset-to-base cord (`owner_supplied_handset_cord`)

Track an actual customer-supplied spare handset cord separately by its specification and fate. Record its ownership and keep it out of the provider-purchased total.

- Selected flow: Customer-supplied analog telephone handset-to-base cord
- Flow property / unit: Number of items / item
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `cortelco-analog-desk-and-support`; `ghgp-product-standard-2011`

### Process: Acceptance, return and residual disposition (`release_and_fates`)

#### Inputs

##### Product flows

###### New corrugated board dispatch carton (`new_dispatch_carton`)

If the repairer consumes a new corrugated carton before the local handoff, account for its actual net material quantity and retain dispatch evidence. Disclose reuse of incoming packaging separately.

- Selected flow: New corrugated board dispatch carton
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

###### Purchased road freight for separately billed repair residual haulage (`responsible_residual_road_haul`)

If this service purchases a separately modeled road freight leg for its residuals, retain actual mode, load share and route. If already included in the treatment dataset, do not add a duplicate freight link.

- Selected flow: Purchased road freight for separately billed repair residual haulage
- Flow property / unit: Transport work / t·km
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

#### Outputs

##### Product flows

###### Completed corded analog desk telephone bench repair service (`completed_analog_bench_repair`)

Count one completed paid repair for the first valid accepted local bench release with observed passes in both voice directions and the matched authorized same-base handoff.

- Selected flow: Completed corded analog desk telephone bench repair service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-telecom-repair-2025`; `retrotel-desk-phone-repair`

###### Repaired customer-owned corded analog desk telephone (`accepted_telephone_custody_out`)

Record the physical handoff of the same repaired base with working handset and cord. Use this row for custody, with the repair accounted for through the service reference.

- Selected flow: Repaired customer-owned corded analog desk telephone
- Flow property / unit: Number of items / item
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `oldphoneworks-paid-repair`; `cortelco-analog-desk-and-support`

###### Unrepaired customer-owned corded analog desk telephone (`unresolved_telephone_custody_out`)

If returned unrepaired, record this separate custody outcome by base ID and authorized recipient, with no accepted service unit for that asset. Keep its attributable in-scope diagnosis and attempts in the cohort.

- Selected flow: Unrepaired customer-owned corded analog desk telephone
- Flow property / unit: Number of items / item
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `cortelco-analog-desk-and-support`; `ghgp-product-standard-2011`

###### Removed analog telephone handset assembly returned as an article (`removed_handset_return`)

Track an actual return to the customer or a supplier, with the recipient, condition, purpose and transfer documented. A collection or take-back for waste treatment is reported as waste instead.

- Selected flow: Removed analog telephone handset assembly returned as an article
- Flow property / unit: Number of items / item
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

###### Removed analog telephone handset-to-base cord returned as an article (`removed_handset_cord_return`)

Track a removed cord actually returned as property, with its condition and purpose. Keep internal reuse and waste receipts distinct.

- Selected flow: Removed analog telephone handset-to-base cord returned as an article
- Flow property / unit: Number of items / item
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

##### Waste flows

###### Discarded analog telephone handset assembly (`discarded_handset`)

Weigh the handset assemblies actually sent to waste management as a separate stream and record the receiving facility and route. Include failed replacement parts if discarded; exclude parts enclosed in a discarded whole phone.

- Selected flow: Discarded analog telephone handset assembly
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

###### Discarded analog telephone handset-to-base cord (`discarded_handset_cord`)

Weigh separately discarded handset cords and document the actual destination. Keep intact cords still in customer custody or on an intact discarded telephone out of this waste quantity.

- Selected flow: Discarded analog telephone handset-to-base cord
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

###### Discarded intact corded analog desk telephone (`discarded_intact_telephone`)

If an unrepaired unit is authorized for disposal as a whole asset, weigh the physical unit as actually transferred and document the recipient. Only separately removed parts independently transferred as waste use the separate part rows.

- Selected flow: Discarded intact corded analog desk telephone
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `cortelco-analog-desk-and-support`; `ghgp-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_measured_shared_load` | Workstation, shared test equipment and attributable shop utilities | Separate loads using direct submetering or matched direct job records first. Allocate the remaining measured load over the same observation interval using a defensible physical driver, such as measured equipment power by state times recorded job-associated duration. Include attributable setup and standby, separate unrelated loads, and reconcile direct and allocated shares to the parent reading with uncertainty disclosed. | `ghgp-product-standard-2011` |
| `carry_service_burdens_once` | Service, same asset and provider-installed parts | Carry bench work and attributable rejects, rework and provider-responsible treatment on the service. Keep the physical incoming and outgoing asset in custody records. Link the service once in the customer model. If replacement parts are already included in the service, retain their physical details without a second supply link in that model. | `unsd-cpc3-telecom-repair-2025`; `ghgp-product-standard-2011` |
| `assign_actual_part_fate` | Removed items, failed parts and scrap | Keep returns and internal reuse on separate disposition records. Track any recovered part put back into stock as an internal movement until an external transfer actually occurs. Treat waste according to actual custody and destination. Apply and disclose the wider study's applicable recovery or multifunctionality method when a recovered material is genuinely marketed. Grant no automatic avoided-new-phone, avoided-part or recycling credit. | `ghgp-product-standard-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

The following standalone protocols preserve site evidence. A formal exchange-level protocol link requires a verified compatible exchange identity. Retain original job-level values alongside the per-reference results and protect customer identifiers in public reporting with stable pseudonyms.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_custody_jobs` | `intake_custody` | Scope and custody ledger | Order, fee agreement, intake and stock records | Site and job ID, asset serial or affixed unique tag, make and model, analog and corded condition, initial fault, owner and authority, intake and transfer dates, opening and closing custody | Verify agreement and record the same durable base identifier at receipt and handoff. Reconcile each custody episode and preserve cross-period work records. | item, date | Each intake, status change and handoff | Fixed cohort and any matched carryover | Receiving and dispatch points | Match jobs and physical assets; report observations per reference flow | Traceable fee and title evidence, intake ticket and signed custody records |
| `cp_actions_and_acceptance` | `bench_repair` | Diagnosis, failed checks, rework and outcome | Technician traveler and inspection record | Job and base ID, confirmed physical fault, repair actions, attempt timestamps, parts issued and withdrawn, isolated bench equipment ID, stated criterion, transmit and receive results, tester, release, later hold or reopening, dispatch receipt | Record each attempt and separate observed voice results. Bind only the first valid accepted release and authorized same-asset handoff to one completed repair. | item, attempt, min | Each attempt, check, release and handoff | All closed same-route jobs and matched pre-release attempts | Covered diagnostic and repair benches and local handoff | Track accepted unique release count and report attributable attempt and time totals per reference flow | Signed check and release, result history, disposition and matched handoff |
| `cp_power_and_utilities` | `bench_repair` | Measured bench and ancillary utilities | Meter, interval and job-time records | Meter and device IDs, parent and submeter intervals, source and supply type, kWh, equipment state and power, run and standby time, job shares, other actual utility readings and units | Log synchronized readings and direct job activity. Use measured state-based drivers for residual shared load and identify setup, standby, failed tests and rework. Reconcile loads to the supplying interval. | kWh, kW, h; actual other meter units | Each interval and attributable work event | All included cohort activity, with explicit overlap reconciliation | Bench, test stations and attributable shared facility loads | Divide reconciled utility totals by the accepted count for the same cohort | Meter calibration or verification, wiring and meter coverage, bills and attribution worksheet |
| `cp_part_movements` | `bench_repair` | Part issue, fit, removal and return | Parts issue, repair traveler, stock and fate records | Job ID, handset or cord specification and provenance, event ID, opening and closing stock and WIP, issues, attempts, fitted and removed pieces, intact and damaged condition, returns and reuse | Reconcile actual operator and owner issues by part and event. Follow a failed replacement that is removed during rework to its own disposition. Separate unopened returns, occupied WIP and loose parts. | item, kg when weighed | Each stock cut, issue, fit, removal or transfer | Same closed jobs including rework and matched stores | Bench, stock and authorized custody transfers | Sum attributable purchased inputs and distinguish customer property and internal movements before dividing by the reference count | Parts invoices and specs, issue/return records, stock audit and inspection traveler |
| `cp_residual_and_transport` | `release_and_fates` | Residual, packing and transport evidence | Dispatch ticket, weights and provider receipt | Job and asset or part IDs, waste stream, tare and net mass, owner approval for disposal, internal reuse or recipient, actual packaging materials and quantity, carrier leg, mode, origin and destination, distance, transported mass, transport and treatment responsibility | Segregate and weigh actual streams using verified scales. Match provider receipts or documented internal fate. Retain actual provider transport activity and separate customer or post-handoff legs. | item, kg, km, t·km | Each packaging issue, waste transfer and transport leg | Same cohort and matched subsequent residual receipts | Site handoff and responsible downstream residual providers | Reconcile parts and whole units without overlap; normalize responsible exchanges per reference flow and disclose separately scoped legs | Authorization, scale checks, transfer and treatment records, shipment manifest and distance evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_completed_repairs` | Service and attributable exchange totals | Define N as the number of unique job and base pairs with a valid two-direction voice acceptance and a matched authorized same-asset handoff in the closed cohort. For each attributable exchange, divide the matched cohort total by N. Include same-route unsuccessful jobs and all pre-handoff rework in the numerator. For N = 0, retain activity totals and withhold the normalized result. | Closed job ledger; valid acceptance and handoff pairs; attributable exchange totals | Amount of each exchange per 1 item of accepted service | `retrotel-desk-phone-repair`; `ghgp-product-standard-2011` |
| `reconcile_custody_and_parts` | Asset custody and part inventory | Match each intake plus opening custody to one final handoff, authorized disposition or closing custody. For each part type and ownership, reconcile opening stock and WIP plus receipts to closing stock and WIP, part contents in returned or disposed sets, unused returns and other documented outputs. Record removal and reissue as internal movements. Prevent counting embedded pieces as separately discarded parts. Explain any differences. | Asset and part counts; job events; custody and ownership records; treatment or return receipts | Asset and part count reconciliation with specific external quantities and signed differences | `oldphoneworks-paid-repair`; `ghgp-product-standard-2011` |
| `reconcile_metered_activity` | Utility activity and parent intervals | Sum direct measured activity and evidenced residual shares by interval after eliminating overlap. Attribute only the documented cohort share. Compare categorized shares including unrelated and unassigned loads to the parent reading. Report any unexplained residual. Convert only on a compatible measured basis. | Parent readings; non-overlapping direct readings; timing and physical attribution evidence | Cohort electricity and other utility totals, meter reconciliation and allocation coverage | `ghgp-product-standard-2011` |
| `quantify_residual_transport` | Provider-responsible residual haulage | For each applicable evidenced road freight leg, multiply attributable tonnes carried by recorded kilometres if that basis fits the provider dataset. Retain actual dispatch or carrier activity instead when its documented dataset uses a different basis. Disclose shared loads, allocation driver and treatment links. | Weight and tare; leg and responsibility records; mode and provider basis | Attributable residual haulage and destination-specific treatment amounts per reference flow | `ghgp-product-standard-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_scope_and_release` | Applicability and release | Require the retained ownership agreement, qualifying fault and work, unique traceable base identity, both voice results and actual authorized handoff. Treat a missing result, warranty replacement or a broken identity chain as insufficient for acceptance. | Job traveler, criteria and test record, acceptance evidence and custody record |
| `quality_matching_and_coverage` | Same-cohort numerator and denominator | Match jobs and operating intervals to the declared site, route and cohort. Reconcile opening and closing stock and custody. Quantify observation coverage, failed jobs, partial records, documented absences and unresolved activity. Use tolerances justified by measured uncertainty instead of a default band. | Cohort and stock reconciliation, meter checks, part receipts and residual tickets |
| `quality_provider_compatibility` | Dataset links and actual fates | Verify product or waste identity, amount property, native units, geography, period, technology and documented receiving provider before linking. Keep gaps for unverified identities, quantities and destinations explicit and withhold claims of complete coverage. | Native flow and provider evidence, carrier and treatment receipts, quantity uncertainty record |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_same_asset_and_voice` | Service reference and authorized return | Require a paid desk-phone repair, a confirmed handset or handset-to-base cord fault, genuine restoration, matching base ID and a valid release with both observed voice results and an authorized handoff. Require one positive item reference and reconcile duplicate, withdrawn and failed releases. Exclude substitute sets. | `unsd-cpc3-telecom-repair-2025`; `retrotel-desk-phone-repair`; `cortelco-analog-desk-and-support` |
| `validate_attribution_and_no_duplicate_links` | Cohort, measured loads and downstream links | Check that accepted outcomes and the activity totals use the same cohort, including unsuccessful same-route work and all attributable pre-handoff rework. Check electricity interval, overlap and unit conversion. Check that the service, embedded part supply, responsible transport and treatment are counted once across the study. Report material unmeasured or unreconciled amounts as incomplete. | `ghgp-product-standard-2011` |
| `validate_fates_and_identities` | Customer returns, discarded assets, parts and treatment | Reconcile fate by actual ownership, part or asset tag and recipient. Verify disposal authorization for whole assets. Check that component outputs do not duplicate contents of a whole-unit disposal. Confirm each linked provider, flow and unit basis before use and preserve unknown amounts or destinations as gaps. | `ghgp-product-standard-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site- and cohort-specific gate-to-gate unit process for paid same-asset analog desk telephone bench repair |
| downstream_use | Secondary dataset for matching repair events in a customer asset model, linked once per matching accepted service item. Add out-of-boundary stages as separately evidenced. |
| allowed_use | Same qualifying physical fault, conventional corded analog configuration and comparable bench route, acceptance criteria and service boundary |
| excluded_use | Newly manufactured or remanufactured telephone, exchange program, feature or service-life certification, avoided purchase, fixed line repair, network service or full device life cycle |
| required_metadata | Reference qualifiers, ownership and chain of custody, release definition, cohort dates and acceptance outcomes, observed repair actions, purchased inputs, utilities and provider responsibility |
| required_quality_disclosure | Measurement completeness and uncertainty, rework and unsuccessful work coverage, unresolved flow identity and quantity gaps, case mix, allocation, residual destinations and model linkage |
| update_trigger | Changed device or qualifying fault, repair or acceptance route, custody or handoff, utility supply, parts or residual disposition, allocation driver or included transport responsibility |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-telecom-repair-2025 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, p. 468](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=468) | Wired telephone repair within the broader telecommunications-equipment repair subclass |
| oldphoneworks-paid-repair | handbook | [Oldphoneworks, Repair + Upgrade Services, More Details](https://oldphoneworks.com/pages/repair-and-upgrade-services) | The repairer describes advance quotes for parts and labour, symptom reporting, return authorization, holding and returning customer equipment, and a limited warranty on replacement parts and labour. Its service list includes cord replacement. Verify asset identity, work performed, exact parts and acceptance results from the subject site records. |
| retrotel-desk-phone-repair | handbook | [Retrotel, Repair and Services, Desk Phones](https://retrotel.com/repair/) | Independent service provider corroborates diagnosis, correction and test of desk-phone cord and handset-related symptoms. The provider also offers equipment replacement, which requires a different scope. |
| cortelco-analog-desk-and-support | handbook | [Cortelco, 2500/2554 Brochure, desk model 2500](https://www.cortelco.com/pdf/2500_2554_brochure.pdf) and [Cortelco Support, repair returns and analog compatibility](https://www.cortelco.com/support.php) | Manufacturer evidence distinguishes corded desk product architecture, paid repair intake and possible exchange alternatives. Same-asset custody and release are verified at the subject site. |
| ghgp-product-standard-2011 | standard | [WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 7–9](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Attributable process boundaries, primary activity records, data quality, physical subdivision and allocation principles. Supplies no telephone-repair amounts or site-specific factors. |
