---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.financial-transactions-processing-and-clearinghouse-services-excluding-mobile-money-ope-698811ae
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Domestic batch clearing of customer credit transfers

## 1. Scope and Applicability

This PCR covers a domestic single-currency automated clearing house operator's scheduled batch processing of interbank customer credit-transfer instructions, from receipt at the operator's gateway to accepted handoff of the corresponding multilateral net positions to the settlement interface. It includes operator-side validation, distribution to receiving participants, reconciliation and the resources required to make these functions available. The same organisation may provide other services, so apply the boundary by function even when clearing and settlement use the same organisation or site. Apply the PCR only when records distinguish the operator's handoff from the ensuing funds settlement. This is one of several payment processing services in the UNSD subclass. `unsd-cpc3-2026`, `bis-retail-payments-2020`, `payuk-bacs-direct-credit-2020`, `boe-rtgs-retail-systems`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.financial-transactions-processing-and-clearinghouse-services-excluding-mobile-money-ope-698811ae |
| classification_refs | CPC 3.0 71593; narrower mapping |
| covered_products | Operator-side batch clearing for domestic interbank customer credit transfers in one currency, with scheduled net-position handoff |
| excluded_products | Direct debits, cheque clearing, merchant card acquiring and processing, instant payments, cross-border transfers, foreign exchange, securities clearance and settlement, mobile money operator and digital wallet services, retail banking, and final funds settlement |
| representative_product | One distinct forward customer credit-transfer instruction cleared in a scheduled batch with documented inclusion in an accepted net-position handoff |
| production_route | Operator receipt and validation → batch processing and participant distribution → multilateral netting, reconciliation and accepted handoff |
| market_state | Clearing delivered to the declared handoff boundary, with participant distribution evidenced for the completed instruction |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide scheduled batch clearing by the payment-clearing operator for one eligible domestic customer credit-transfer instruction |
| How much | One distinct forward instruction with receiving-participant distribution evidenced and included in an accepted net-position handoff |
| How well | Meet the declared scheme and cut-off rules with operator validation, batch reconciliation, participant distribution evidence and the settlement interface's recorded acceptance of the net-position handoff |
| How long or cycle | One declared clearing cycle from operator receipt to the qualifying handoff, including any preceding operator rework; annual or other representative periods may group completed cycles |
| reference_flow_link | `cleared_credit_output` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Domestic batch-cleared customer credit-transfer instruction |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Scheme and operator role; domestic jurisdiction and single settlement currency; eligible credit entry types; batch cycle and cut-offs; participant distribution and handoff acceptance criteria; observation period and time zone; retry, cancellation and return policy; equipment, provider and recovery-site coverage; shared-resource allocation and missing-data disclosure |

Report the qualifiers in dataset metadata. Scheme-specific timing and acceptance codes come from the studied service. One item is the clearing of an instruction. Files, messages, net settlement legs and the face value being transferred are distinct records.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `credit_instruction_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one distinct completed instruction through cp_handoff. Use stable instruction identity and linked batch, distribution and handoff records to deduplicate. Count qualifying instructions by accepted handoff timestamp in the declared time zone. |
| `electricity_unit` | electricity exchanges | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Retain metered kWh, meter boundary, location and voltage before converting by 3.6 MJ/kWh. Keep electricity quantity distinct from an emissions factor or a provider emissions estimate. |
| `hardware_mass` | server manufacture share | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use the net mass of the actual server configuration, its allocated capacity-time and an evidenced installed service life to attribute manufacture. The service denominator remains one completed instruction. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An eligible domestic single-currency credit transfer is submitted by a participant to the operator gateway within the observed clearing service; capture all in-scope attempts at receipt |
| starting_condition_role | Separates participant-side origination, account management and customer authentication from operator-side intake and validation |
| product_classification_scope | Scheduled batch clearing of domestic interbank customer credit transfers through a documented accepted net-position handoff |
| recursive_input_rule | Trace internal processing and outsourced tasks once across the declared operator boundary; link an actual upstream delivery if used, and reconcile overlapping utility and equipment coverage |
| upstream_dataset_requirement | Match each actual grid region and supply voltage, server configuration and lifetime model, supplier service unit and delivered scope, and waste-treatment route; disclose unresolved upstream gaps |
| disclosure | Declare the scheme, receipt and handoff criteria, time zone, included sites, coverage of failures, route boundaries, operator and provider resources, and unresolved exclusions |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_clearing` | eligible operator work | Include gateway receipt and validation, sorting and distribution, calculating and reconciling net positions, and acceptance of the final operative handoff. Include attributable retries, rejects, duplicates, pre-handoff cancellations, corrected batches and recovery work in resource quantities. Subsequent settlement account posting, beneficiary account crediting and handling post-handoff returns fall outside this service. This PCR's acceptance cutoff is an LCI convention established from the operator's records. | `payuk-bacs-direct-credit-2020`; `bis-retail-payments-2020`; `boe-rtgs-retail-systems` |
| `boundary_product` | function and classification | Apply to the payment order clearing function. Exclude securities processing, digital wallet and mobile money operator services, and the other payment products in Section 2. A bank customer's use of a mobile interface to originate an otherwise qualifying credit transfer leaves the operator's clearing function within scope. | `unsd-cpc3-2026`; `bis-retail-payments-2020` |
| `boundary_finance` | records and inventory | Use payment amount and net position only to verify the operational reconciliation where needed. Keep principals, balances, fees, collateral, liquidity, and offsetting debit and credit entries out of the physical LCI. Treat batch files, delivery messages and acceptance acknowledgements as operational evidence. Use measured resources and actual upstream products and services for exchanges. | `bis-retail-payments-2020`; `itu-l1410-2024` |
| `boundary_infrastructure` | operator and suppliers | Include attributable ICT compute, storage, network interfaces, logs, retention during the declared service, cooling, backup and reserve equipment and attributable maintenance. Include required testing, failover and standby capacity for this service. Attribute shared equipment manufacture and treatment through compatible upstream inventories. Reconcile facility meter overlap, supplier coverage, services and direct exchanges once. Where actual activity adds a physical input, waste or elementary flow, give each verified exchange its own row, amount, evidence and upstream process or compartment. | `itu-l1410-2024` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `intake` | Operator receipt and validity checks | required | Eligible service attempts reaching the gateway | clearing foreground | per reference flow |
| `batch` | Batch processing and participant distribution | required | Batch processing of eligible attempts | clearing foreground | per reference flow |
| `handoff` | Net positions, reconciliation and handoff | required | Netting and settlement-interface output for covered batches | clearing foreground | per reference flow |
| `infrastructure` | Shared infrastructure and external hosting | conditional | Separate attributable supporting resources or separately sourced hosting with a verified boundary | supporting clearing foreground | per reference flow |

### Process: Operator receipt and validity checks (`intake`)

Record every covered attempt reaching the operator gateway. Resolve duplicate and replacement links without adding extra reference output.

#### Inputs

##### Product flows

###### Gateway electricity (`intake_electricity`)

Electricity drawn by the operator's gateway to receive and validate covered submissions. Separate by actual supply and exclude shared infrastructure reported elsewhere.

- Selected flow: Alternating current
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Use the allocated gateway kWh through cp_energy. Attribute all in-scope receipt, security validation and duplicate-screening attempts to their measured workload.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`

##### Waste flows

Add an atomic exchange if primary evidence identifies a material physical flow here. Keep upstream emissions in the linked input inventories.

##### Elementary flows

Add an atomic exchange if primary evidence identifies a material physical flow here. Keep upstream emissions in the linked input inventories.

#### Outputs

##### Product flows

Add an atomic exchange if primary evidence identifies a material physical flow here. Keep upstream emissions in the linked input inventories.

##### Waste flows

Add an atomic exchange if primary evidence identifies a material physical flow here. Keep upstream emissions in the linked input inventories.

##### Elementary flows

Add an atomic exchange if primary evidence identifies a material physical flow here. Keep upstream emissions in the linked input inventories.

### Process: Batch processing and participant distribution (`batch`)

Keep actual batch composition and participant distribution records. Account for all attributable processing and delivery activity, including unsuccessful work.

#### Inputs

##### Product flows

###### Batch processing electricity (`batch_electricity`)

Electricity drawn by the batch-processing and participant-distribution systems at their actual supply sites.

- Selected flow: Alternating current
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Use the allocated batch kWh through cp_energy. Include routine calculation, participant distribution and in-scope retries and failed transmissions.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`

##### Waste flows

Add an atomic exchange if primary evidence identifies a material physical flow here. Keep upstream emissions in the linked input inventories.

##### Elementary flows

Add an atomic exchange if primary evidence identifies a material physical flow here. Keep upstream emissions in the linked input inventories.

#### Outputs

##### Product flows

Add an atomic exchange if primary evidence identifies a material physical flow here. Keep upstream emissions in the linked input inventories.

##### Waste flows

Add an atomic exchange if primary evidence identifies a material physical flow here. Keep upstream emissions in the linked input inventories.

##### Elementary flows

Add an atomic exchange if primary evidence identifies a material physical flow here. Keep upstream emissions in the linked input inventories.

### Process: Net positions, reconciliation and handoff (`handoff`)

Record the accepted operative version of the position handoff and its batch reconciliation. Keep these records aligned with participant distribution for the same instruction.

#### Inputs

##### Product flows

###### Netting and handoff electricity (`handoff_electricity`)

Electricity drawn by the clearing operator's netting and interface functions, excluding the settlement provider's execution of the funds transfer.

- Selected flow: Alternating current
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Use the allocated netting and handoff kWh through cp_energy. Include position calculation, reconciliation, corrected batches and delivery attempts up to the acceptance cutoff.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`

##### Waste flows

Add an atomic exchange if primary evidence identifies a material physical flow here. Keep upstream emissions in the linked input inventories.

##### Elementary flows

Add an atomic exchange if primary evidence identifies a material physical flow here. Keep upstream emissions in the linked input inventories.

#### Outputs

##### Product flows

###### Completed credit-transfer clearing (`cleared_credit_output`)

The completed clearing service documented for one eligible forward credit transfer at the accepted handoff boundary.

- Selected flow: Domestic batch-cleared customer credit-transfer instruction
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_handoff`
- Sources: `payuk-bacs-direct-credit-2020`; `boe-rtgs-retail-systems`

##### Waste flows

Add an atomic exchange if primary evidence identifies a material physical flow here. Keep upstream emissions in the linked input inventories.

##### Elementary flows

Add an atomic exchange if primary evidence identifies a material physical flow here. Keep upstream emissions in the linked input inventories.

### Process: Shared infrastructure and external hosting (`infrastructure`)

Use only distinct exchanges with an evidenced scope. Confirm supplier inventory coverage separately for electricity, assets, cooling water and treatment.

#### Inputs

##### Product flows

###### Residual electrical supply for shared facilities (`shared_facility_electricity`)

Allocated electricity from metered shared overhead that supports clearing at operational, storage and reserve locations.

- Selected flow: Alternating current
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Use only the attributable meter residual for shared cooling, storage, network and standby after excluding tracked stage loads and provider-included electricity. Apply cp_energy.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`

###### Reserved virtual compute hosting (`hosted_compute`)

A purchased hosting delivery for one declared virtual server and provider inventory boundary.

- Selected flow: Reserved virtual server hosting
- Flow property / unit: Time / h
- Amount rule: Use cp_hosting for confirmed allocated hours of one declared virtual server configuration. Use a separate row for each materially different delivered configuration. Retain this input only for supplier coverage evidenced by a compatible inventory. If supplier records permit decomposition, model those atomic quantities and remove the overlapping hosting input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hosting`
- Sources: `itu-l1410-2024`

###### Clearing server manufacture share (`server_manufacture`)

Allocated life-cycle manufacture of a complete configured server, linked to compatible upstream equipment inventory.

- Selected flow: Rack-mounted clearing server
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Model the allocated kg of a configured rack-mounted server through cp_asset. Include reserve servers where actually needed. Other equipment configurations or types require separate rows when in scope.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`
- Sources: `itu-l1410-2024`

###### Municipal make-up water for cooling (`cooling_tap_water`)

Purchased municipal tap water delivered for covered cooling and entering the operator's physical supply boundary.

- Selected flow: Tap water
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Apply only to actual purchased municipal tap water used for attributable facility cooling. Use cp_water to reconcile separately metered delivered mass and convert volume using evidenced density. Check supplier coverage before adding this input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water`
- Sources: `itu-l1410-2024`

##### Waste flows

Add an atomic exchange if primary evidence identifies a material physical flow here. Keep upstream emissions in the linked input inventories.

##### Elementary flows

Add an atomic exchange if primary evidence identifies a material physical flow here. Keep upstream emissions in the linked input inventories.

#### Outputs

##### Product flows

Add an atomic exchange if primary evidence identifies a material physical flow here. Keep upstream emissions in the linked input inventories.

##### Waste flows

###### Spent UPS lead-acid battery sent to treatment (`spent_ups_battery`)

Observed net mass of spent lead-acid batteries from covered standby power equipment delivered to the declared treatment route.

- Selected flow: Spent lead-acid battery
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: For documented removals from in-scope uninterruptible power supplies, use cp_battery for actual shipped net kg and the attributable UPS capacity share. Count this transfer once across the operator's asset and waste records or the provider inventory; link the actual external treatment route.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_battery`
- Sources: `itu-l1410-2024`

##### Elementary flows

Add an atomic exchange if primary evidence identifies a material physical flow here. Keep upstream emissions in the linked input inventories.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct` | attributable work | Use direct service and stage meters/job records before splitting shared pools. Assign attributable rejected, duplicate, corrected and retried work to the service use that caused it, including work on instructions with no accepted handoff. If attribution is only possible at service level, keep the unassigned share visible and do not move it across the service boundary arbitrarily. | `itu-l1410-2024`; `ghgp-product-2011` |
| `allocate_shared` | shared active and standby resources | Separate observed active load from common baseline, standby and reserved capacity. Use measured job resource-time with demonstrated energy relationship for active pools. Use installed reserved capacity-time or measured provisioned capacity-time for baseline and availability pools. Reconcile shares to the actual metered total. Count-based sharing requires measured equivalence of workload, including failed attempts and batch overhead. Currency, fees, revenue, and byte counts alone cannot establish electricity or asset share. | `itu-l1410-2024`; `ghgp-product-2011` |
| `allocate_joint_batch` | mixed rail, message or payment types | Partition other rails and direct debits from the clearing cohort. For mixed netting jobs include all active processing in the pool denominator before assigning the credit-transfer share; separate the share used by other services. Distribution records, position files and acknowledgement messages are elements of one clearing function without distinct co-product allocation. A jointly delivered service with inadequate allocation evidence remains incomplete. | `payuk-bacs-direct-credit-2020`; `ghgp-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_handoff` | intake; batch; handoff | cleared_credit_output | acceptance_record | scope and class; pseudonymous instruction identity; attempt and replacement ids; received timestamp; applicable cut-off; batch id and version; validation disposition; distribution evidence; net-position handoff version, acceptance status and timestamp; tie to open cohorts | Join the gateway and distribution ledgers and the accepted net-position handoff to the same instruction. Trace all retries and cancellations and confirm the operative batch version at cutoff. Reconcile carry-in and carry-out when the reporting period splits cycles. Retain aggregated audit counts without exporting customer account details. | item | each attempt and batch handoff | full reporting period and boundary-crossing cycles | operator and settlement-interface acceptance records | per reference flow | linked audit logs; timestamp coverage; duplicate and open-cycle reconciliation |
| `cp_energy` | intake; batch; handoff; infrastructure | intake_electricity; batch_electricity; handoff_electricity; shared_facility_electricity | meter_record | site; interval; meter; kWh; grid and voltage; meter hierarchy; stage and service; workload and capacity-time; idle and cooling inclusion; residual and unassigned loads | Read time-aligned calibrated meters or reconciled primary provider energy telemetry. Map each kWh to a disjoint direct or shared pool and assign supported shares to all services. Separate ICT submeters from facility totals and record outages, failovers and reserve loads. | kWh | per meter interval and service cycle | same reporting period with documented carry-over adjustment | each production, reserve and supplier site | per reference flow | meter calibration; job logs; total-meter reconciliation; site and supply labels |
| `cp_hosting` | infrastructure | hosted_compute | supplier_record | supplier and delivery id; configuration; region; allocated hours; covered capacity, power, cooling, assets, and network; excluded inventories | Reconcile provisioning and delivery records and confirm the provider inventory unit and physical boundary. Split mixed workloads by an evidenced driver. Where disaggregated data are used, reconcile each overlapping resource before adding an uncovered component. | h | per provisioned interval | same reporting period | actual provider region and service instance | per reference flow | contract; usage measure; inventory boundary and version |
| `cp_asset` | infrastructure | server_manufacture | device_record | asset id and configuration; net kg; installed date and lifetime evidence; total and assigned capacity-time; supporting upstream dataset | Weigh the identified device or obtain its configuration-specific supplier net mass. Use inventory records to document life and provisioned capacity. Account for reserve equipment and verify no overlap with provider inventories. | kg | per device or configuration change | reporting period and supported asset service life | included owned or separately decomposed assets | per reference flow | asset record; weighing or specification; life and capacity reconciliation |
| `cp_water` | infrastructure | cooling_tap_water | utility_record | site; interval; delivered volume or net mass; density and conditions for volume conversion; supply quality; coverage and shared cooling demand | Read water supply meters and supplier evidence. For volumetric records multiply by evidenced density in matching units before attribution. Reconcile supply, evaporation, discharge and stock changes where material and add each material discharge in its own row. | kg | each applicable meter interval | same reporting period | included cooling facilities | per reference flow | meters; density or supplier data; water balance and attribution evidence |
| `cp_battery` | infrastructure | spent_ups_battery | waste_transfer_record | device and battery id; chemistry; removal and collection date; shipped net kg; served loads; allocation share; treatment destination and provider coverage | Check battery type against asset records and waste handover against scale or consignee records. Attribute the observed waste using the UPS physical capacity shares for the serviced populations over the relevant battery use period. Record replacement timing and any lack of period representativeness. | kg | each removal and waste transfer | reporting period and battery use period for attribution | in-scope UPS equipment and actual consignee | per reference flow | asset record; net weighing; treatment manifest; capacity evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `eligible_count` | cleared_credit_output | N = count of distinct eligible forward instructions with evidenced receiving-participant distribution and inclusion in the operative net-position handoff accepted in the declared period. Superseded versions, failed attempts, duplicate submissions, control records, debit entries, instructions cancelled before the qualifying handoff, and standalone returns contribute no output. A later return does not create another completed forward instruction or retroactively alter the earlier handoff count. | cp_handoff | N (item) | `payuk-bacs-direct-credit-2020`; `boe-rtgs-retail-systems` |
| `pool_attribution` | electricity and shared utilities | Quantity attributable to the service = directly measured service quantity + sum of each disjoint shared pool quantity × the service's share of that pool. Each share is the service's measured driver quantity divided by the pool-wide driver quantity with the same configuration, site and interval. Use consistent driver units and nonzero pool denominators. Reconcile all service shares and explicitly disclose any residual. An unresolved material residual prevents a complete intensity claim. | cp_energy; cp_water | attributed period quantity | `itu-l1410-2024`; `ghgp-product-2011` |
| `electricity_conversion` | intake_electricity; batch_electricity; handoff_electricity; shared_facility_electricity | MJ = attributable kWh × 3.6. Convert electricity once, preserving distinct actual supply locations and voltages. | cp_energy | attributed period MJ | `itu-l1410-2024` |
| `server_share` | server_manufacture | Attributed manufacture kg = net device kg × included period time / evidenced service-life time × period capacity-time share. Compute each consistent device/site configuration separately. Capacity-time share is covered resource capacity-time divided by total provisioned resource capacity-time for the same device and interval. Sum eligible owned and decomposed supplier devices and avoid duplicate asset coverage. | cp_asset | attributed period kg | `itu-l1410-2024`; `gsf-sci-1-1` |
| `normalize_period` | all inventory rows | Divide each attributable period exchange total by N to express quantity per reference flow. Include all attributable in-scope workload and overhead for the same observed period, including attempts with no output. Reconcile work for cycles spanning the period using recorded carry-in and carry-out workload to align numerator and denominator. Disclose any material timing residual or use complete matched cycles. For zero accepted output, report the observed resource totals and the undefined intensity. | cp_handoff; cp_energy; cp_hosting; cp_asset; cp_water; cp_battery | exchange quantity per reference flow | `itu-l1410-2024`; `ghgp-product-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_records` | acceptance and throughput | Reconcile intake attempts and dispositions, delivery records, batch versions and accepted handoff, including missing or open-cycle records. Report completed count, rejected and retried workload, and the time-window adjustments. Reconcile non-sensitive audit totals with protected detailed source records. | cp_handoff and validity, distribution and settlement-interface logs |
| `quality_resource` | physical inventory | Record observed versus estimated coverage, meter boundaries, actual site grid, installed or modelled asset life, workload equivalence, idle and standby scope, missing supplier coverage and omitted material exchanges. Preserve uncertainty and test sensitivity to plausible alternative approved drivers and low versus high throughput intervals where allocation materially changes results. | site meters; provider records; matched allocations; measurement range and coverage |
| `quality_comparability` | study and downstream reuse | Compare only boundaries with comparable credit-entry populations, clearing cycles, declared distribution and handoff criteria, resource coverage, availability and reserve architecture, and treatment of exceptions. Report the actual geography, period, scheme and throughput profile. Industry timing examples are illustrative. | declared qualifiers, period ledger and infrastructure profile |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_reference` | reference output | Require exactly one reference item with the Section 3 qualifiers. Use an auditable distinct instruction count with distribution and final operative net-position handoff acceptance evidence. Reject a batch count, messages, financial value, settlement legs or a payment amount as the reference; reject period intensity when N is zero. | `payuk-bacs-direct-credit-2020`; `boe-rtgs-retail-systems` |
| `validate_workload` | inventory accounts | Reconcile resource totals and disjoint meter/provider boundaries. Verify retained attributable unsuccessful and duplicate workload, idle, disaster recovery and reserve resources. Review capacity-time and service-life support and reconcile cross-period records and electricity conversion. Identify any materially unassigned share as unresolved. | `itu-l1410-2024`; `ghgp-product-2011` |
| `validate_inventory` | scope and completeness | Reject currency balances, liquidity and monetary movements as physical exchanges. Check applicable site supplies and upstream datasets against actual location, voltage, device configuration and provider scope. A material missing identity, unresolved provider overlap, or missing resource observation prevents a complete LCI claim. Record the limitation and its effect in the dataset metadata. | `bis-retail-payments-2020`; `itu-l1410-2024` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Operator-side batch clearing foreground per completed credit-transfer instruction |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Use as one clearing input in a wider payment model with matching boundaries and explicit handoff; use for compatible route comparisons after checking qualifiers |
| excluded_use | Whole bank or payment operation, final settlement, monetary footprint per currency unit, other payment rails, regulatory approval or service-level guarantee |
| required_metadata | Reference qualifiers, same-period completed volume and measured scope, site and provider coverage, shared-resource keys, included overhead and state of upstream linkage |
| required_quality_disclosure | Meter calibration and representativeness, observed/estimated split, role of exceptions, carry-over adjustments, overlaps, unassigned resources and sensitivity |
| update_trigger | Material changes in rail, throughput mix, cutoffs, hosting architecture, power sourcing, reserve design, or supplier boundary and allocation evidence |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `unsd-cpc3-2026` | official_guidance | UN Statistics Division, Central Product Classification Version 3.0, October 2026 white cover, 71593 and 71594, PDF pp. 702–703. https://unsdsna.azure-api.net/files/pages/cpc/CPC3_Ver3_Draft_Publication_2026-10-23_for_Website.pdf#page=702 | Clearing payment orders, alternative products included in the wider subclass, and the separate securities processing, mobile money and digital wallet categories. |
| `bis-retail-payments-2020` | literature | Bank for International Settlements, Innovations in payments, BIS Quarterly Review, March 2020, section on retail payment systems. https://www.bis.org/publications/innovations-payments | Distinction between customer-facing channel, clearing and final settlement, and examples of batches and deferred net settlement. |
| `payuk-bacs-direct-credit-2020` | handbook | Pay.UK / Bacs, The Service User's Guide and Rules to the Bacs Direct Credit Scheme, December 2020, sections 3.2.1, 4 and 5.1–5.2. https://www.bacs.co.uk/media/0hjhjca2/sugr_bdc.pdf | Operating example for electronic batch processing, participant distribution, and distinct rejected, amended and returned items. No universal timetable or acceptance code is inferred. |
| `boe-rtgs-retail-systems` | official_guidance | Bank of England, Payment and settlement, Net settlement systems, Bacs. https://www.bankofengland.co.uk/payments/payment-settlement | Real separation between batch payment processing operated by Pay.UK and the Bank's final settlement of net obligations. The study operator must evidence its own handoff event. |
| `itu-l1410-2024` | standard | International Telecommunication Union, ITU-T Recommendation L.1410 (November 2024), §§ 7.2.3.5 and 7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT service inventory boundary and allocation principles. The service's resource pools, drivers and measurement data must be established from actual operations. |
| `ghgp-product-2011` | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapter 9. https://ghgprotocol.org/product-standard | Subdivision and physical allocation hierarchy, adapted here to clearing workloads with local evidence; no per-instruction intensity supplied. |
| `gsf-sci-1-1` | standard | Green Software Foundation, Software Carbon Intensity Specification 1.1.0, Embodied emissions. https://sci.greensoftware.foundation/ | Time and resource share of equipment availability, adapted here to apportion upstream device manufacture inventory. |
