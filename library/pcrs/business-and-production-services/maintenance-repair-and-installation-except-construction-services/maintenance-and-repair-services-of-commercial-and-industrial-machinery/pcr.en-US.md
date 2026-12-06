---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-commercial-and-industrial-machinery
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Workshop mechanical-seal repair of customer-owned industrial centrifugal clean-water pumps

## 1. Scope and Applicability

Apply this PCR to a commercially charged workshop repair of an existing, identifiable, customer-owned ordinary industrial centrifugal pump for clean-water duty with a confirmed mechanical-seal failure. The repair order covers restoration within the seal-related scope, including actual seal or seal-kit replacement where fitted, recorded workshop hydraulic-performance and seal-leakage acceptance, and authorized handback of the same pump at the repair plant gate. The customer retains ownership. Use the purchase order, contract or equivalent charge record to establish the commercial service, and the workshop job and handoff records to establish delivery.

CPC 3.0 subclass 87156 expressly includes pump repair. The fee, pump technology and duty, specific fault, workshop route, and same-asset acceptance delimit a narrower subset. Sulzer's separate offerings for workshop work, site work, replacement and installation support the scope distinctions. The Magalies Water quotation request demonstrates a purchaser-defined seal replacement and documented leak and operational checks, without establishing that the order was completed or that those checks occurred on a workshop bench. AGI separately documents shop and field mechanical-seal work with recorded verification. The published MKE and Sulzer cases support the separation of workshop tasks, transport and wider packages. Their electrical work, full overhauls and any site works are outside this PCR (`unsd-cpc3-pump-repair-2025`, `sulzer-workshop-pump-repair`, `sulzer-water-pump-service`, `sulzer-storm-pump-overhaul-case`, `agi-shop-seal-service`, `magalies-sondela-seal-rfq-2026`, `mke-ksb-pump-repair-2023`).

Exclude separately supplied motors, electrical work including motor repair and rewinding, a full rotating-assembly overhaul beyond the ordered seal-related scope, efficiency upgrades, swap units, new pump manufacture or supply, and inventory refurbishment for resale. Also exclude parts retail, diagnosis-only or remote work, site removal, on-site repair, installation and commissioning, and pre-intake or subsequent pumping. Separate hazardous, slurry, wastewater, or other non-clean-water duty pumps and other pump technologies. A compatible bench driver is test equipment. Its actual test electricity is attributable to testing the pump, while its sale, repair or rewind is outside the service. A bench pass does not establish site performance, service life or avoided manufacture.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-commercial-and-industrial-machinery |
| classification_refs | CPC 3.0 `87156`, narrower workshop pump repair subset (`unsd-cpc3-pump-repair-2025`) |
| covered_products | Fee-based workshop restoration of an identifiable customer-owned industrial centrifugal clean-water pump with a confirmed mechanical-seal failure |
| excluded_products | Standalone motor work, new and exchange pumps, wider overhaul, remote and site work, pump installation and commissioning, and ongoing pumping |
| representative_product | Completed workshop mechanical-seal repair service for one pump that passed the recorded test and was returned as the same asset |
| production_route | Custody intake and confirmation of failure, bounded workshop repair, recorded hydraulic and seal-leakage review, first valid acceptance, and authorized same-pump handback |
| market_state | Accepted repair service delivered at the repair plant gate through authorized pickup or carrier handover |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed workshop mechanical-seal repair for one identifiable customer-owned centrifugal clean-water pump |
| How much | 1 accepted repair service item with the same pump returned at the workshop gate |
| How well | Recorded hydraulic performance at the applicable ordered duty and documented seal-leakage result meet the identified job criteria on the same pump. The final decision is authorized and traceable to a calibrated test record. |
| How long or cycle | One repair episode from workshop intake to first valid bench acceptance followed by authorized same-pump handback, including all attributable pre-handoff rework and retests |
| reference_flow_link | `completed_seal_repair_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed workshop mechanical-seal repair service for a customer-owned industrial centrifugal clean-water pump |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | commercial repair order and retained customer title; pump serial or verified permanent asset ID and linked repair episode; make and model and clean-water duty and driver boundary; confirmed mechanical-seal fault; ordered and actual repair with seal-kit specification and provenance when used; repair workshop and cohort dates; approving party and applicability of agreed test criteria; test ID and date with calibration trace and observed duty and seal-leakage results and decision; first valid acceptance linked to authorized same-pump gate handoff; declared transport and residual responsibilities |

Count one delivered service for the unique pump and repair episode after matching first valid acceptance to authorized handback. The physical pump, installed seal, test report, attempts and gate transfer are recorded separately. A dedicated count-compatible native service product flow still requires verification.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_accepted_repairs` | Accepted same-pump service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one valid accepted release per asset and repair episode with a matched authorized gate handback. Include a retest or a correction before handback in that episode. A superseded or withdrawn pass, an open job, a failed episode, or another pump contributes zero accepted items. |
| `retain_actual_bench_energy` | Repair, testing and attributable shop electricity | Energy | kWh | Keep observed electricity by meter boundary and interval, including actual power drawn by any workshop or hired test skid serving the job. If the linked dataset uses MJ, apply 1 kWh = 3.6 MJ. Reconcile subprocess and parent meters before adding their quantities. Pump nameplate power, shaft power and hydraulic power are not readings of purchased electricity. |
| `reconcile_external_test_water` | Bench water intake and disposition | Volume | m3 | Track external fills and makeup, internal stock, and each outgoing or loss pathway on the same volume basis. Convert recorded litres to m3 by dividing by 1,000. Do not use circulating volume or the product of bench flow and runtime as external water use. |
| `document_part_basis` | Seal assembly and residues | Number of items and mass | item, kg | Count fitted assemblies and preserve each issued kit's actual contents. Convert count to mass only with a matched specification and measured or traceable unit mass. Use tare-corrected net mass for solid residues. Preserve count and mass as different properties. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Existing customer-owned pump for clean-water duty entering repair-plant custody under a paid or payable order. Record the incoming condition and confirm the mechanical-seal fault before treating an episode as this route. |
| starting_condition_role | Customer asset in temporary custody. Existing manufacture and prior use remain outside the repair service inventory. |
| product_classification_scope | Fee-based, same-pump industrial centrifugal clean-water pump workshop service from intake through valid hydraulic and leakage acceptance and authorized handoff at the workshop gate |
| recursive_input_rule | Identify the incoming pump and same returned pump through linked custody records. Carry no inherited pump production or prior repair burden into the service via this transfer, and do not link the asset to another repair service based solely on its physical identity. |
| upstream_dataset_requirement | Link representative upstream datasets for attributable, consumed parts, water, energy, and other supplies and for assigned logistics and treatment. Link actual customer-furnished materials once and state who supplies and accounts for them. Disclose site, technology, provenance, process-boundary assumptions, and unavailable compatible datasets. |
| disclosure | State workshop and cohort dates, ownership, fee and repair boundary, incoming fault, bench and gate criteria, approved release and asset match, direct and allocated inputs, transport legs and parties, residual destinations, and evidence gaps. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `bound_workshop_job` | Foreground episode | Include gate receipt, fault confirmation, as-performed seal-related work, wash or handling support actually used, bench acceptance, and preparation and authorized handback at the workshop gate. Include relevant failed work and retests. Segregate any separately ordered electrical work, wider overhaul, installation, and operating-stage activity using the job scopes and measured attribution. | `unsd-cpc3-pump-repair-2025`, `sulzer-workshop-pump-repair`, `sulzer-water-pump-service` |
| `bound_bench_acceptance` | Bench release | Preserve the applicable written job criteria or approved OEM/customer basis and the linked measured hydraulic duty and recorded seal-leakage result. Preserve instrument identification, calibration validity, setup identity, date and approver. Use the existing test record to assess eligibility. The PCR sets no operating conditions, leakage limits or acceptance grades. Cite a standard or grade for a job only if its contract and records substantiate it. | `iso-9906-2012`, `magalies-sondela-seal-rfq-2026`, `mke-ksb-pump-repair-2023` |
| `bound_test_loop` | Water and electricity at the bench | Treat captured water recirculating within the workshop boundary as an internal transfer. Record actual external inputs, opening and closing stock, measured releases to sewer or collection, and supported losses or other transfer destinations separately. Attribute power for any bench or hired skid to the served jobs with observed loads and the measured supply boundary. | `iso-9906-2012`, `ghgp-product-standard-2011` |
| `bound_logistics_and_fates` | Transport and affected materials | Foreground ends at the workshop gate. Account once as supporting exchanges for inbound, outbound and waste transport arranged under the repairer's order where actually incurred and assigned to the service. Disclose customer-arranged legs and account for duplication with supplied datasets. Track unused kit returns, removed seals, separate residues and failed pumps to confirmed destinations. Use an owner-authorized or otherwise documented disposition for unrepaired pump disposal. | `sulzer-storm-pump-overhaul-case`, `mke-ksb-pump-repair-2023`, `ghgp-product-standard-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `custody_intake` | Receipt and fault confirmation | required | Every qualifying episode | Establish charge, asset identity, custody, original duty and confirmed fault | 1 item reference flow |
| `workshop_restoration` | Seal-related workshop restoration | required | Include attributable attempts and corrections for the cohort | Capture actual restoration work, consumed parts, support, rework and materials removed | 1 item reference flow |
| `bench_acceptance` | Recorded hydraulic and seal-leakage acceptance | required | Every actual test attempt; release requires valid acceptance | Track instrument evidence, draw of power, water inputs, water stock and outlet fates | 1 item reference flow |
| `gate_release` | Gate handback and material disposition | required | Match custody for successful and unsuccessful closures | Count accepted service, record physical asset return and confirm ancillary logistics and disposition | 1 item reference flow |

Each inventory card identifies one exchange. Additional actually observed material burdens need their own atomic exchanges, such as a separate supply of cleaning water, one identified cleaning chemical, or one observed packaging material. Model workshop-supplied versus customer-furnished materials, internal transfers, and emissions according to the actual boundary. A documented absence may be recorded as zero. A missing quantity or unresolved destination is a data gap. The cited operation and classification sources supply no representative per-repair electricity, water, parts, freight, rejection or waste range.

### Process: Receipt and fault confirmation (`custody_intake`)

#### Inputs

##### Product flows

###### Received customer-owned centrifugal clean-water pump (`received_customer_pump`)

Count the existing pump on logged workshop receipt. Check its serial or permanent asset marker, configuration and initial condition against the work order. Track any subsequent custody transfer to the same asset.

- Selected flow: Received customer-owned centrifugal clean-water pump
- Flow property / unit: Number of items / item
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-pump-repair-2025`, `sulzer-storm-pump-overhaul-case`

### Process: Seal-related workshop restoration (`workshop_restoration`)

#### Inputs

##### Product flows

###### Grid electricity for workshop repair (`workshop_grid_electricity`)

Record attributable grid electricity for diagnosis, handling and actual restoration, including failed repairs. Allocate only the relevant share of genuinely shared draw and reconcile its boundary with the test-stage meter data.

- Selected flow: Grid electricity for workshop repair
- Flow property / unit: Energy / kWh
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `sulzer-workshop-pump-repair`, `ghgp-product-standard-2011`

###### Provider-purchased mechanical shaft-seal assembly (`purchased_mechanical_seal`)

Count actual assemblies consumed by this cohort, including those used in failed repairs. Record specification, supplier, issue, actual fit or consumption, and unused stock returns. Record the actual contents of a seal kit and split separately identified material exchanges. Avoid duplicating a complete assembly and its already embodied components.

- Selected flow: Provider-purchased mechanical shaft-seal assembly
- Flow property / unit: Number of items / item
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `magalies-sondela-seal-rfq-2026`, `mke-ksb-pump-repair-2023`

###### Customer-furnished mechanical shaft-seal assembly (`customer_furnished_mechanical_seal`)

Record any consumed customer-furnished assembly separately. Preserve part specification and issue/fate, identify the supply and modelling party, and reconcile upstream coverage with that party.

- Selected flow: Customer-furnished mechanical shaft-seal assembly
- Flow property / unit: Number of items / item
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `magalies-sondela-seal-rfq-2026`, `ghgp-product-standard-2011`

### Process: Recorded hydraulic and seal-leakage acceptance (`bench_acceptance`)

#### Inputs

##### Product flows

###### Grid electricity for hydraulic bench testing (`bench_grid_electricity`)

Retain the measured draw of the actual test installation, including pumps, bench driver and controls when attributable, and failed attempts and retests. Reconcile loads of rented equipment and the shop supply so the same draw appears once.

- Selected flow: Grid electricity for hydraulic bench testing
- Flow property / unit: Energy / kWh
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `iso-9906-2012`, `ghgp-product-standard-2011`

###### Water supplied by public network for bench testing (`supplied_bench_water`)

Measure actual public-supply water crossing the workshop boundary for fills or makeup, including attributable water used in failed runs. If there is another source, distinguish its actual external input. Any reuse within the workshop is a transfer from internal stock.

- Selected flow: Water supplied by public network for bench testing
- Flow property / unit: Volume / m3
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `iso-9906-2012`, `ghgp-product-standard-2011`

#### Outputs

##### Waste flows

###### Spent bench-test water sent to sewer (`bench_water_to_sewer`)

Record only actual wastewater transferred to the sewer, by measured outlet volume or a documented balance supported by routing evidence. Preserve quality and receiving system evidence, and link the applicable treatment once.

- Selected flow: Spent bench-test water sent to sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

###### Spent bench-test water collected for off-site treatment (`bench_water_to_offsite_treatment`)

Enter volume only for water actually withdrawn from the bench system, separately collected, and handed to a treatment contractor. Retained, recirculating or transferred reusable water stays in the stock or transfer ledger until its actual destination is known.

- Selected flow: Spent bench-test water collected for off-site treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

##### Elementary flows

###### Water vapour released from the test loop to air (`bench_evaporated_water`)

Report an elementary exchange only for a separately measured or defensibly estimated evaporative loss supported by site evidence. Convert volume using measured or justified density if needed. The unexplained water balance remainder must stay a discrepancy.

- Selected flow: Water vapour released from the test loop to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

### Process: Gate handback and material disposition (`gate_release`)

#### Inputs

##### Product flows

###### Purchased road freight for the customer pump (`contracted_pump_road_freight`)

Count covered purchased haulage of the pump when contracted by and assigned to the repair service. Track each loaded leg separately by actual payload and distance. Handle dedicated and empty vehicle travel using a documented vehicle-activity basis where necessary and disclose which legs the selected datasets already include.

- Selected flow: Purchased road freight for the customer pump
- Flow property / unit: Transport work / t·km
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `sulzer-storm-pump-overhaul-case`, `mke-ksb-pump-repair-2023`, `ghgp-product-standard-2011`

###### Purchased road freight for repair residues (`contracted_residual_road_freight`)

Track separately contracted waste freight only for actual loads attributable to this cohort and not included by the relevant treatment boundary. Keep recipient, measured transported load and distance, and substitute a recorded vehicle-activity basis where it represents the movement.

- Selected flow: Purchased road freight for repair residues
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

###### Completed workshop mechanical-seal repair service for a customer-owned industrial centrifugal clean-water pump (`completed_seal_repair_service`)

Count 1 item per reference flow, once for the same pump and episode after verified bench acceptance and authorized gate handback.

- Selected flow: Completed workshop mechanical-seal repair service for a customer-owned industrial centrifugal clean-water pump
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-pump-repair-2025`, `iso-9906-2012`, `magalies-sondela-seal-rfq-2026`

###### Accepted customer-owned centrifugal clean-water pump returned in custody (`accepted_pump_custody_out`)

Count the same accepted physical pump once on lawful gate handback to its owner or authorized carrier. Identify it by the matching asset and custody records.

- Selected flow: Accepted customer-owned centrifugal clean-water pump returned in custody
- Flow property / unit: Number of items / item
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-pump-repair-2025`, `sulzer-storm-pump-overhaul-case`

###### Unrepaired customer-owned centrifugal clean-water pump returned in custody (`failed_pump_custody_out`)

Record actual handback of an unrepaired customer pump as a custody return, without counting an accepted repair item. A pump still awaiting disposition remains in the custody ledger.

- Selected flow: Unrepaired customer-owned centrifugal clean-water pump returned in custody
- Flow property / unit: Number of items / item
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `sulzer-storm-pump-overhaul-case`, `ghgp-product-standard-2011`

###### Removed mechanical shaft-seal assembly returned as an article (`removed_seal_custody_out`)

Record a removed assembly transferred back to the customer, or sent to a supplier as an identified returnable part, only with documented recipient and purpose. Internal reuse or stock stays in the ledger until actual boundary crossing. Record disposal separately.

- Selected flow: Removed mechanical shaft-seal assembly returned as an article
- Flow property / unit: Number of items / item
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `magalies-sondela-seal-rfq-2026`, `ghgp-product-standard-2011`

##### Waste flows

###### Discarded mechanical shaft-seal assembly (`discarded_mechanical_seal`)

Record net mass, actual composition or contamination status, waste recipient and disposition for assemblies actually discarded. Preserve the link to the work order and distinguish separately routed components and other affected residues as separate exchanges.

- Selected flow: Discarded mechanical shaft-seal assembly
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `magalies-sondela-seal-rfq-2026`, `mke-ksb-pump-repair-2023`, `ghgp-product-standard-2011`

###### Discarded unrepaired centrifugal clean-water pump (`discarded_pump_with_authority`)

Record only on a documented legal disposition and confirmed waste handover. Weigh or use traceable net mass for the actual configuration and track which party takes responsibility. No accepted service item or disposal tonnage is inferred from an open or returned repair job.

- Selected flow: Discarded unrepaired centrifugal clean-water pump
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_measured_shared_load` | Shared workshop and test infrastructure | Attribute direct measurements and separate work orders first. Allocate only the residual measured load over the matched observation interval using a causal physical driver, such as measured state-specific electrical draw weighted by occupied time or an observed water-meter share. Include attributable setup, standby and failures, and reconcile assigned, unrelated and unexplained shares to the total. Disclose any unresolved shared loads and do not divide shared energy or water equally across dissimilar jobs without physical support. | `ghgp-product-standard-2011` |
| `allocate_same_service_once` | Accepted service, pre-release rework and custody | Place in-scope failed attempts, resolved rework, and closed failed episodes on the matching service cohort. Match the customer asset transfers by identity without assigning a separate product burden or credit. Link the delivered service once in downstream modelling and avoid duplicating part, logistics or treatment datasets already carried by it. | `unsd-cpc3-pump-repair-2025`, `ghgp-product-standard-2011` |
| `allocate_documented_residual_fates` | Repair by-products and waste | Return of an owner's removed part and authorized waste transfer each retain their actual identity and purpose. Keep internal reuse as a stock movement. Only a separately demonstrated marketed recovery output requires application and disclosure of the study's multifunctionality method. Use the actual treatment route and report no automatic virgin pump, seal or recycling credit. | `ghgp-product-standard-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Retain original units and raw evidence, with stable pseudonyms for sensitive customer and asset identifiers in public extracts. These protocols stand independently of flow UUIDs. Formally link an exchange to a collection protocol only when its compatible native exchange identity is verified.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_and_custody` | `custody_intake` | Charged job, fault scope and asset custody ledger | Order, fee and receiving/custody records | Workshop, customer title and fee basis, job ID, serial or permanent asset tag, model, clean-water duty, driver boundary, fault confirmed, received condition and date, custody entry and final fate | Match the signed order to receipt, confirm fault against the diagnostic record, and trace the same permanent asset identifier to every change of custody | item, date | Each intake, diagnostic decision, custody change and closure | Declared intake cohort and traced carryover through closure cutoff | Repair workshop receiving point, stores and gate transfer area | Deduplicate the asset-episode pairing and reconcile custody for each status | Traceable work order and commercial evidence, intake receipt, diagnostic finding and custody record |
| `cp_repair_and_parts` | `workshop_restoration` | Attributable repair attempts, part consumption and removals | Job traveler, part specification, purchase, stock and disposition ledger | Asset/job and attempt IDs, act and time, seal assembly SKU and kit contents, supplier or owner, item count and any traceable net mass, issuing, fit, failed installation, reuse, withdrawal, unused returns and removed parts | Match order, as-performed traveler and stock journal. Retain failed attempts and follow each issued or removed item to fit, reuse, stock, transfer or documented disposal. Reconcile physical stock with records. | item, kg, h | Each issue, fit, removal, attempt and transfer, and at cohort closure | All activities matched to the cohort, including pre-release rework and any recorded carryover | Repair benches and related issue and return stores | Sum each actually consumed item once by specification and provenance and normalize with the same accepted service denominator | Traceable part identity, job traveler, stock and measured mass records, dispositions |
| `cp_bench_and_handoff` | `bench_acceptance` | Hydraulic and seal-leakage outcomes and valid release | Bench sheet, calibration, sign-off, and handoff record | Asset/job/test IDs and configuration, date, applicable criteria and source, measured flow and head or differential pressure for the agreed duty, seal leakage observation or measurement and unit, instrument IDs and calibration dates, outcome, approval, supersessions and authorized gate handoff | Read the actual recorded performance and seal-leakage results and compare with the declared job criteria. Check calibration validity for the measurement, resolve holds or withdrawn approvals, and match the valid release to the handoff evidence. | item, date, reported hydraulic and leakage units | Each test and retest, decision and gate handback | All matched tests and dispositions through the closure cutoff | Covered workshop test facility and workshop gate | Count at most one first valid approved release with authorized handback for each eligible asset and episode; preserve failures outside the accepted count | Dated job criteria and test record, valid calibration documentation, authenticated sign-off and same-asset gate receipt |
| `cp_energy_intervals` | `bench_acceptance` | Repair and bench electricity and sharing evidence | Submeter or verified power logger, supply and activity records | Supply type, parent and submeter IDs, reading endpoints and interval, observed kWh or measured input kW by state and duration, rented skid loads, jobs and shared time, standby, retests, overlap and unexplained residual | Use contemporaneous metered kWh or integrate observed electrical input over the matched intervals. Attribute the direct share first, apply recorded physical drivers to any measured shared residual and reconcile to the supply boundary. | kWh, kW, h | Each matched meter interval or work event | Matched cohort activities through closure, with parent intervals and unrelated loads retained | Repair bays, workshop bench and applicable hired skid/supply | Aggregate attributable electrical energy once by stage and supply and normalize by the same accepted count | Meter coverage and calibration, supply invoices, bench and job logs and attribution worksheet |
| `cp_water_balance` | `bench_acceptance` | External water, internal recirculation, and actual outlet fates | Water meter, bench tank stock, sewer or collection transfer records | Meter IDs and times, supply source, metered fills and makeup, loop opening and closing volumes, internal reuse transfers, captured test leakage, actual sewer and external collection volumes, authorized reuse transfers, evidenced loss, and destination | Reconcile the supplying meter, bench volume and receiving records. Count captured leakage returned to the loop as internal. Retain pass and fail intervals, external outlet evidence and an unexplained remainder separately. | m3, L, kg for separately supported evaporated water | Each fill or makeup, observed drain or transfer, and matched start/end stock reading | Same cohort test periods with matched water-stock reconciliation | Supply meter, bench system, return loop, sewer or actual receiving provider | Retain external inputs and fates by supply and recipient separately per reference service. Do not sum internal circulation as a second input. | Meter and tank verification, outlet volume evidence, route acceptance or treatment records, water balance |
| `cp_dispatch_and_residuals` | `gate_release` | Gate transfers, dispatch materials, haulage and waste fate | Transfer receipt, weighing sheet, carrier and waste records | Asset/job or removed part ID, stream and condition, owner approval if applicable, net/tare weight, receiver and treatment, packing materials, leg origin/destination, distance, vehicle, load, control, and overlapping dataset coverage | Link gate transfers to asset records; verify closure of residual ledger against actual receiver or internal stock. Separate responsibility by leg, matching measured load and route with carrier evidence and comparing covered dataset stages. | item, kg, km, t·km or evidenced vehicle-km | Each pack issue, gate transfer, waste movement and transport leg | Same intake cohort, matched closure and actual associated transfers | Workshop gate and attributable support logistics and receiving routes | Sum only matched assigned movements and treatment by stream or leg, then normalize to the same accepted count | Gate signature, recipient receipt, authorization, verified weighing, carrier manifest and treatment boundary |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_matched_repairs` | Service and every attributable exchange | Set N to the number of distinct eligible asset and episode pairs whose first valid approved test is matched to authorized same-pump handback in the closed intake cohort. Divide the attributable total for each exchange for that cohort by N. Include eligible closed failures and all their attributable work and pre-handoff rework in the numerator. Retain pending jobs and burdens in the carryover ledger until closure, and withhold normalized values if N is zero or material carryover is unresolved. | `cp_order_and_custody`, `cp_bench_and_handoff`, dated closure and carryover ledger, each attributable quantity | Inventory quantities per 1 item of accepted repair service | `unsd-cpc3-pump-repair-2025`, `iso-9906-2012`, `ghgp-product-standard-2011` |
| `reconcile_measured_energy` | Repair and bench electricity | Sum billable supply electricity measured directly for covered work and its verified share of remaining metered shared draw. If the meter provides observed input power, integrate kW over recorded hours for matched states. Avoid summing parent and child meter readings for the same load. Report unexplained balance separately and convert to MJ only when needed by the linked dataset. | `cp_energy_intervals`, direct measurements, shared meter residual and physical drivers | Attributable kWh and reconciliation by stage for normalization | `ghgp-product-standard-2011` |
| `close_bench_water_balance` | Bench system and external water exchanges | On a common m3 basis, compare opening stock plus all actual external supply and separately evidenced transfers into this bench subsystem with closing stock plus measured sewer discharge, separately collected water, verified transfers out, and supported losses. Cancel internal circulation and match transfers to avoid duplication at the workshop boundary. Convert separately evidenced loss to kg only with documented density when the relevant flow is mass based. Carry the difference as unresolved and report measured external supply and confirmed fates independently. | `cp_water_balance`, supplier readings, opening/closing stock and confirmed outlet or loss evidence | Supply, net stock change, actual outlets and any separately supported loss or unresolved imbalance | `ghgp-product-standard-2011` |
| `trace_parts_and_moves` | As-performed seal work, residual handling and transport | Reconcile part issues to fitted and consumed parts, returns, withdrawals, transfers, and stock change by lot or component. Subtract tare from weighed residues. For a compatible loaded-leg freight basis, multiply measured tonnes by actual kilometres on each included leg. Use separate documented vehicle activity where transport includes an attributable empty leg or tonne-kilometres do not represent the movement. Link treatment and haulage once. | `cp_repair_and_parts`, `cp_dispatch_and_residuals`, stock and carrier records, treatment scope | Net quantities by exchange and attributable transport activity for the matched cohort | `mke-ksb-pump-repair-2023`, `sulzer-storm-pump-overhaul-case`, `ghgp-product-standard-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_same_pump_release` | Scope and outcomes | Require documented commercial repair, retained title, seal fault, actual bounded work, valid measured hydraulic duty and recorded leakage outcome against identified job criteria, approved release and authorized same-asset handoff. A photo, invoice or unsourced pass mark alone is insufficient. | Purchase order, as-performed job traveler, calibrated bench record, authorization and custody match |
| `quality_closed_cohort` | Numerator and denominator | Declare intake dates, site, scope and closure cutoff. Trace jobs crossing the window back to the same episode and classify accepted, failed closed and open outcomes explicitly. Exclude unrelated work by evidenced separation. Report the cohort counts, carryover, included activity and any material gaps to avoid a success-only sample or mixing calendar totals with a different service population. | Dated intake list, job histories, withdrawal and retest records, measured activity allocation, closing custody reconciliation |
| `quality_measurement_and_balance` | Equipment records and water, electricity and materials | Retain instrument/calibration scope, actual measurement windows and units, conversion and uncertainty evidence, and reconcile affected stocks and meters. Where limits are missing, stock changes or measured totals cannot be reconciled, or missing/estimated values are material, disclose the limitation and withhold a complete result. | Calibration validity and settings as recorded in job evidence, source readings, water and material balances, uncertainty and attribution record |
| `quality_destinations_and_links` | Logistics, parts custody and residues | Keep actual destinations and responsibilities traceable for each outcome. Record recipient, classification, mass or volume and how the linked datasets cover the transport and treatment legs. Distinguish documented absence from unobserved or unverified exchanges. | Supplier and carrier records, customer custody receipt, waste acceptance, compatible dataset scope and gap register |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_route_and_reference` | Service count and gate | Require 1 item as the declared service basis. Verify a unique in-scope asset and episode, valid calibrated performance and leakage evidence against the applicable ordered criteria, sign-off and authorized same-pump gate handback for each counted service. Reject installation, separately supplied motors, remote work, broader overhaul and substitute pumps from this profile. | `unsd-cpc3-pump-repair-2025`, `iso-9906-2012`, `sulzer-water-pump-service` |
| `validate_coverage_and_units` | Cohort and measurement result | Verify that all numerator quantities match the cohort and contain the attributable failed work and retests. Verify that N is positive for normalized reporting, units and conversions are declared, and purchased energy is observed and assigned once. Compare recorded stock change, external water and documented external fates. Escalate material unexplained differences and report incomplete coverage. | `iso-9906-2012`, `ghgp-product-standard-2011` |
| `validate_ownership_and_fate` | Flows, parts and responsibility | Verify that the reference is the delivered service and that original and returned customer assets are traceable separately. Reconcile fitted and removed seals and actual waste fate, verify every native flow link and declare unresolved ones. Confirm transport and treatment coverage once without hypothetical avoided production credits. | `unsd-cpc3-pump-repair-2025`, `magalies-sondela-seal-rfq-2026`, `ghgp-product-standard-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Workshop-gate repair service input for the same confirmed fault in a customer pump maintenance or life-cycle model after suitable study and methodology review |
| allowed_use | Matched ordinary industrial centrifugal clean-water duty, ordered seal-repair boundary and evidence of representative workshop and gate acceptance. Apply the result per accepted item and model excluded life-cycle stages separately. |
| excluded_use | Pump or motor manufacture, retail spare parts, exchange and wider refurbishment routes, installation or remote repair, wastewater or hazardous duty, pumping energy after release, pump lifetime or avoided new pump claims, and test certification |
| required_metadata | Stable PCR and source version context, service order, retained ownership, asset and repair scope, workshop and dates, cohort and counts, qualifying bench and release criteria, evidence of performance and handoff, metering, shared load and logistics responsibilities, and actual residual pathways |
| required_quality_disclosure | Calibration and uncertainty, time and site representativeness, coverage of water and electricity, cohort carryover and denominator, rework, dataset links, attribution, omitted exchanges and unresolved IDs, and any material missing measurements |
| update_trigger | Change in workshop or meter boundary, pump or duty scope, seal kit or its provenance, acceptance evidence, material carrying or treatment routes, or responsibility for substantial inputs |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-pump-repair-2025 | official_guidance | [United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 468–469](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=469) | Authoritative pump-repair inclusion within the class and separation from electrical motor repair and rewinding. |
| sulzer-workshop-pump-repair | extension_guidance | [Sulzer, Pump repair and overhaul services](https://www.sulzer.com/en/shared/services/repair-and-overhaul-services) | Commercial workshop repair, diagnosis and performance testing as distinct scopes from field repair and commissioning. |
| sulzer-water-pump-service | extension_guidance | [Sulzer, Service for water and wastewater pumps](https://www.sulzer.com/en/shared/services/service-for-water-and-wastewater-pumps) | Shows standalone options for replacement equipment, optimization, and electrical or mechanical installation and commissioning. |
| sulzer-storm-pump-overhaul-case | extension_guidance | [Sulzer, Quick response maintenance service beats OEM support](https://www.sulzer.com/en/shared/case-studies/quick-response-maintenance-service-beats-oem-support) | Actual project shows pump and motor as separately handled assets in an overall package, with service-center movement and later site reinstallation. Its broader stormwater overhaul is excluded here. |
| agi-shop-seal-service | extension_guidance | [AGI Industries, Service and Repair, Shop Service by Pump Type and Mechanical Seal Service](https://agiindustries.com/services/) | Separate provider corroborates shop seal-failure diagnosis, replacement and documented hydro-testing. The product scope and test values must come from the job records. |
| magalies-sondela-seal-rfq-2026 | official_guidance | [Magalies Water, RFQ 10026243 for Sondela pump mechanical seal replacement, 9 June 2026, p. 1](https://magalieswater.co.za/wp-content/uploads/2026/06/SONDELA-MECHANICAL-SEALL.pdf#page=1) | Purchaser's paid-scope specification for mechanical-seal replacement on an identified water pump and documented leak and operation checks. It provides no completed workshop test or quantity data. |
| mke-ksb-pump-repair-2023 | extension_guidance | [MKE Engineering Group, KSB Pump Repairs, 8 November 2023](https://www.mke.co.uk/case-studies/pump-repair) | Actual workshop case records condition, seal kit, separate electrical and other work, test bay, and readiness for return. Use the distinctions without taking its broader repair route or settings. |
| iso-9906-2012 | standard | [ISO 9906:2012, Rotodynamic pumps — Hydraulic performance acceptance tests](https://www.iso.org/standard/41202.html) | Public abstract supports recorded hydraulic acceptance at a test facility for rotodynamic pumps on clean-water-like liquids. It does not set a mandatory grade or seal-leakage threshold for this PCR. |
| ghgp-product-standard-2011 | standard | [GHG Protocol, Product Life Cycle Accounting and Reporting Standard, chapters 7–9](https://ghgprotocol.org/product-standard) | Inventory boundary, activity evidence, subdivision, physical attribution and transparent recovery treatment. |
