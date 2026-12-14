---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.network-management-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Network management services

## 1. Scope and Applicability

This PCR covers ongoing management and monitoring of communications networks and connected hardware across suppliers: diagnosing network problems; collecting capacity and usage statistics; administering and tuning traffic; and remote security-system management and security-related services. The functional strata are network observation/diagnosis, capacity/traffic operation, and security operation, individually or bundled under a declared contract. Neither a monitoring tool vendor nor the illustrative equipment below defines the category boundary. Distinguish one-time network/security design and implementation (CPC 83142), standalone IT advice/support (83131/83132), hosting/infrastructure provision (8315), whole computer-system daily operation (83162), and mere telecommunications transmission. Split bundled deliverables and shared resource pools rather than relabelling transmission volume as management. Classification supports scope only, never environmental intensity. [un-cpc-2025]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.network-management-services |
| classification_refs | CPC 3.0 83161; scope reference only |
| covered_products | Managed wired/wireless/WAN/LAN/virtual communications networks and connected hardware; diagnosis; capacity/usage analysis; traffic tuning; remote security operations |
| excluded_products | Standalone network design/implementation, mere transmission, unrelated client workloads and system-operation deliverables; separate these from a management bundle |
| representative_product | One completed defined network-management service interval with specified functions and service levels |
| production_route | Inventory and responsibility agreement → telemetry/diagnosis → traffic/security action and verification → interval reporting and finite follow-up |
| market_state | Delivered operational service; physical equipment ownership and management responsibility are separate |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Network management on an enumerated network topology and connected hardware, with declared functional strata |
| How much | One completed service interval on one declared network scope; original cohort Q counts equivalent completed intervals only |
| How well | Declare managed sites/devices/interfaces, monitored coverage and gaps, service availability window, response/restore targets, telemetry frequency, security actions, failover and reserved capacity; report achieved quality and deviations |
| How long or cycle | Declare exact start/end timestamps and time zone; interval duration is dataset-specific, never a universal month |
| reference_flow_link | network_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Defined network-management service interval |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | network topology and equipment register; functions; period and duration; actual quality; ownership/operational responsibility matrix; supplier boundaries; monitoring/security/incident/failover/reservation duties; original Q; exclusions; finite follow-up deadline; pending treatment |


The service flow UUID is unresolved. Count property support does not establish service identity. Fees, prevented attacks, throughput and business gains cannot replace the specified service. Heterogeneous networks or intervals require separate strata or an evidenced equivalence basis. [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items | Item(s) | Reference output is exactly 1 Item(s). Q must be finite positive; retain failed/idle resource responsibility outside the count. |
| energy_conversion | ops_electricity; facility_electricity; followup_electricity | Energy | MJ | Meter kWh × 3.6 = MJ. Power-time fallback is sum(W × h)/1000 kWh then ×3.6 MJ; record uncertainty and exclude overlap with measured meters. |
| supplier_basis | eligible upstream product/service inputs | Row-specific native property | Row-specific native unit | Compatible supplier reference S must be finite positive in the same physical/service basis; preserve native quantities before expansion. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Enumerated network and management environment, original asset/stock histories and agreed duties at interval start |
| starting_condition_role | Collection boundary; prior manufacture remains included as eligible remaining native quantity or carried vector |
| product_classification_scope | Network management; preserve functional strata and separate adjacent services |
| recursive_input_rule | For subcontracted same-category management, require an equivalent scoped service and compatible positive S; document completed work and upstream stages; no infinite recursive or name-only substitution |
| upstream_dataset_requirement | Identity and reference-unit-compatible supplier with included stages, evidence and overlap audit; disclose unresolved coverage |
| disclosure | Topology, responsibilities, quality, energy/cooling/hardware and software coverage, allocation, original histories, finite obligations, gaps and scenarios |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| scope_control | Require an equipment-to-duty matrix for client/operator/subcontractor: electricity, cooling, hardware manufacture, software, telemetry storage, network transmission, security, failover and incident work. Include attributable client-side resources actually used to provide management; distinguish the client network workload itself and justify any exclusion. A supplier claim must identify included stages and gaps. | un-cpc-2025; ghg-product-2011 |
| operational_scope | Include routine monitoring, diagnosis, usage/capacity statistics, traffic tuning, remote security management, alerts, incident investigation/remediation verification, standby and failover when within the stated service. Screening may add cards for actual equipment, substances, travel and treatment; the illustrative inventory is not permission to omit them. NIST supports a security collection–analysis–response–review sequence only, not universal service levels or resource factors. | un-cpc-2025; ghg-product-2011; nist-iscm-2011 |
| upstream_integrity | Identify supplier activity, reference S, geography/time, technology, life-cycle stages and overlap. Direct upstream products can be expanded once; a carried environmental vector is posted directly. Do not use generic cloud CPU-hours or transmission GB as a complete network-management supplier. | un-cpc-2025; ghg-product-2011 |
| finite_followup | A finite actual contractual incident-correction/report/support obligation remains attached to its original completed cohort Q and deadline in a nonexchange event register. Record internal performing electricity/equipment/network rows or actual purchased work separately. Forecast resources are scenario records; matched actuals replace them once or post a versioned delta, never both. New services have their own cohort. | un-cpc-2025; ghg-product-2011 |
| waste_responsibility | Separate waste generated, stored, dispatched, received and actually completed treatment by consignment and generating cohort. Receipt is not completion. Prior stored waste retains historical Q. Actual treatment replaces the matched scenario once; incomplete downstream routes remain explicit. There is no durable lifetime waste-obligation allocation exception. | un-cpc-2025; ghg-product-2011 |
| chemistry_extension | If directly responsible for cooling or backup combustion, add each actual water grade, refrigerant, fuel, waste and elementary species as distinct cards and obtain route evidence before claiming completeness. R134a is not a generic refrigerant; unknown fate is a gap, not air. Separate unused/circuit/recovered stocks and paired transfers; recovered charge receives no new manufacture. Non-CO2 emissions need species-specific measurement/model evidence. | un-cpc-2025; ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| management | Network monitoring, traffic and security operations | required | All declared functional strata | foreground production | per reference flow |
| facilities | Management facilities and attributable equipment | required | Screen owned/client/supplier responsibilities; apply actual rows only | foreground production | per reference flow |
| followup | Finite original-cohort follow-up | conditional | Actual finite contractual follow-up | foreground production | per reference flow |
| retirement | Equipment waste generation and treatment | conditional | Attributable equipment removed or historical waste treated | foreground production | per reference flow |

### Process: Network monitoring, traffic and security operations (`management`)

#### Inputs

##### Product flows

###### Operations electricity (`ops_electricity`)

Operations electricity is an atomic exchange owned by `management` and collected through `cp_ops_energy`; record only the actual attributable route described below. Verified identity support is Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`, Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`; native unit MJ.

Mandatory quantity derivation and state restrictions: Record metered management computing, consoles, network probes and security appliances; apply energy_conversion, pool_assignment and normalize_once.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Energy / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ops_energy`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ops_electricity)
  - Upper: max(H_ops_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for ops_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased rack-server computation (`rack_compute`)

Purchased rack-server computation is an atomic exchange owned by `management` and collected through `cp_compute`; record only the actual attributable route described below.

Mandatory quantity derivation and state restrictions: Actual configuration-specific compute hours for telemetry and analysis; identify included electricity/hardware/cooling and exclude duplicated rows; apply pool_assignment and normalize_once.

- Selected flow: Rack-server computation service
- Flow property / unit: Time / h
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_compute`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_rack_compute)
  - Upper: max(H_rack_compute)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for rack_compute
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased packet transmission (`transmission`)

Purchased packet transmission is an atomic exchange owned by `management` and collected through `cp_transmission`; record only the actual attributable route described below.

Mandatory quantity derivation and state restrictions: Actual management telemetry/control bytes at agreed end points; define decimal GB, route and included network equipment/energy; separate client payload; apply pool_assignment and normalize_once.

- Selected flow: IP packet transmission service
- Flow property / unit: Data volume / GB
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transmission`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_transmission)
  - Upper: max(H_transmission)
  - Unit: GB
  - Basis: Per reference flow, independently screened by qa_matched_records for transmission
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased monitoring entitlement (`monitoring_software`)

Purchased monitoring entitlement is an atomic exchange owned by `management` and collected through `cp_software`; record only the actual attributable route described below.

Mandatory quantity derivation and state restrictions: Actual configuration and license-month equivalence with calendar definition; supplier development/operation stages disclosed; internal software resources collected instead where no purchase; apply pool_assignment and normalize_once.

- Selected flow: Network monitoring software entitlement service
- Flow property / unit: Time / month
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_software`
- Sources: `ghg-product-2011`

###### Subcontracted remote security operation (`security_subcontract`)

Subcontracted remote security operation is an atomic exchange owned by `management` and collected through `cp_security`; record only the actual attributable route described below.

Mandatory quantity derivation and state restrictions: Actual completed operator hours on declared network/security scope; supplier hardware, energy, telemetry and standby coverage required; not a proxy for unmeasured internal work; apply pool_assignment and normalize_once.

- Selected flow: Remote network security operation service
- Flow property / unit: Time / h
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_security`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_security_subcontract)
  - Upper: max(H_security_subcontract)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for security_subcontract
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Completed management interval (`network_service`)

Completed management interval is an atomic exchange owned by `management` and collected through `cp_service`; record only the actual attributable route described below. Count support is Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`, Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`; native unit Item(s); it does not establish the flow UUID.

Reference-output qualifications: Exactly 1 Item(s) per reference flow; cp_service retains original completed cohort Q and quality.

- Selected flow: Defined network-management service interval
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_service`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

### Process: Management facilities and attributable equipment (`facilities`)

#### Inputs

##### Product flows

###### Attributable facility electricity (`facility_electricity`)

Attributable facility electricity is an atomic exchange owned by `facilities` and collected through `cp_facility`; record only the actual attributable route described below. Verified identity support is Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`, Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`; native unit MJ.

Mandatory quantity derivation and state restrictions: Collect cooling, UPS losses and lighting separately from IT meters; reconcile parent/submeters and supplier inclusions; apply energy_conversion, pool_assignment and normalize_once.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Energy / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_facility`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_facility_electricity)
  - Upper: max(H_facility_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for facility_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop manufacture portion (`desktop_manufacture`)

Desktop manufacture portion is an atomic exchange owned by `facilities` and collected through `cp_desktop`; record only the actual attributable route described below. Count support is Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`, Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`; native unit Item(s); it does not establish the flow UUID.

Mandatory quantity derivation and state restrictions: Eligible unexpanded original manufacture quantity only: apply asset_draw, pool_assignment and normalize_once. Already-expanded manufacture is a separate carried vector with no supplier call. Physical reuse transfer is not new manufacture.

- Selected flow: Desktop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_desktop`
- Sources: `ghg-product-2011`

###### Ethernet switch manufacture portion (`switch_manufacture`)

Ethernet switch manufacture portion is an atomic exchange owned by `facilities` and collected through `cp_switch`; record only the actual attributable route described below. Count support is Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`, Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`; native unit Item(s); it does not establish the flow UUID.

Mandatory quantity derivation and state restrictions: Only actual responsible network/management equipment manufacture not already included in another supplier; apply asset_draw, pool_assignment and normalize_once; device count does not substitute for measured model/BOM or compatible supplier.

- Selected flow: Rack-mounted Ethernet switch
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_switch`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Finite original-cohort follow-up (`followup`)

#### Inputs

##### Product flows

###### Internal follow-up electricity (`followup_electricity`)

Internal follow-up electricity is an atomic exchange owned by `followup` and collected through `cp_followup`; record only the actual attributable route described below. Verified identity support is Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`, Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`; native unit MJ.

Mandatory quantity derivation and state restrictions: Only actual internal event resources linked to original cohort; use energy_conversion, event_settlement, pool_assignment and normalize_once; associated asset/network work uses linked actual resource rows, not fictitious purchased sessions.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Energy / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_followup`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_followup_electricity)
  - Upper: max(H_followup_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for followup_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Equipment waste generation and treatment (`retirement`)

#### Inputs

##### Product flows

###### Completed mechanical board treatment (`pcb_treatment`)

Completed mechanical board treatment is an atomic exchange owned by `retirement` and collected through `cp_treatment`; record only the actual attributable route described below.

Mandatory quantity derivation and state restrictions: Conditional on actual operator evidence for this technology. Entry is weighed board waste; exit includes separated metal-rich fraction, polymer/glass-rich fraction, dust and residues recorded by operator, no assumed yields or credits. Include site energy and controls through physical separation only; subsequent refining/disposal unresolved unless separately evidenced. Use completed-input S, waste_ledger and normalize_once; custody receipt alone supplies no completed amount.

- Selected flow: Mechanical dismantling, shredding and physical separation of waste printed circuit board
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pcb_treatment)
  - Upper: max(H_pcb_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pcb_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Removed printed circuit board waste (`pcb_waste`)

Removed printed circuit board waste is an atomic exchange owned by `retirement` and collected through `cp_waste`; record only the actual attributable route described below.

Mandatory quantity derivation and state restrictions: Measure actual separated board waste and composition/hazard evidence; apply waste_ledger and normalize_once with generating cohort Q. Generation is not treatment and makes no supplier expansion call.

- Selected flow: Waste printed circuit board from Ethernet switch
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pcb_waste)
  - Upper: max(H_pcb_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pcb_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

No direct elementary-emission card is preselected: screen actual operation and supplier boundaries, add each evidenced species before use and disclose any missing route. No empirical intensity or life range is established for the example cards; foreground records are mandatory.

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| pool_assignment | Subdivide direct resources first. For each unavoidable common resource pool, use its evidenced causal driver independently: power-time/configuration for computing, reserved equipment-time for standby, management bytes for transmission, actual facility service for cooling and energy, and task records for software/security. The same fee or CPU driver cannot silently allocate all dimensions. Every driver is finite nonnegative; positive pools require a finite positive sum. Known zero pool bypasses division; unknown is never zero. Allocate failure, rework and idle resources to actual responsible completed cohorts through documented causal/reservation responsibility; a zero-output account is not a final sink. If no responsible cohort is known retain a blocking gap. | ghg-product-2011 |
| asset_draw | Separate immutable physical N0/configuration and original capacity from each typed manufacturing-stage ledger. Record original eligible native quantity N_initial, posted native history H_N and remaining unexpanded N in one compatible native unit: each is finite nonnegative, 0<=N<=N_initial and N_initial=H_N+N. Separately record original expanded vector V0, posted coordinate history H_V and remaining carried V: every component is finite and may be signed, with V0=H_V+V componentwise. A stage/portion is exclusively finalized, native-eligible or expanded-carried; physical transfers of finalized/carried assets are nonexpandable. Validate all original/history/remainder operands, finite C>=0 and finite 0<=u<=C before any zero shortcut; unknown, nonfinite or unreconciled history blocks. Only N=0 and every V component=0 permit a zero-burden bypass. Any remaining native or nonzero vector component requires C>0 before division. For an eligible phase f=u/C in [0,1], native_draw=N*f and vector_draw=V*f; subtract each draw in its own units and C_next=C-u. Only native_draw invokes one compatible supplier; vector_draw posts separately by coordinate/original Q and is never expanded again. Preserve each original=history+draw+remainder; no scalar ordering or physical nonnegative constraint is imposed on V. Allocate actual, reserved, failed and idle use across all responsible beneficiaries; no default lifetime, device mass or intensity. Prospective evidenced capacity revisions change only future remaining C and preserve all posted history and N/V; retirement settles each residual once to evidenced original responsible cohorts and their finite positive original Q. Unknown final responsibility remains a gap. Original native R corresponds to N, V_rem to V, and actual capacity use d to u; never reuse original N0 as current R. | ghg-product-2011 |
| asset_revision | An evidenced prospective capacity revision changes only future remaining capacity while preserving original N0, capacity versions and all posted history. First satisfy every typed native/vector finite-domain, history-conservation and capacity guard in asset_draw. Bypass division only when native R=0 AND all V_rem components are zero; unknown is never zero. R>0 OR any nonzero V_rem component with C=0 blocks use until evidenced capacity revision or retirement settlement. Attribute each retirement residual once to evidenced original responsible beneficiaries and their original finite positive Q, never drop/reset it or charge unrelated current cohorts. Finalized/carried physical transfers remain nonexpandable; no default lifetime, mass or intensity. | ghg-product-2011 |
| stock_history | For any actual spare/consumable stock added during screening, retain original input N0, prior posted portions, unexpanded remaining native amount and carried vector separately. Reconcile opening + new supply + transfers = used + returned + irreversible unused loss + closing by lot; reused/recovered transfers are paired, with no new manufacture. Allocate both used and irreversible unused-loss burdens to responsible outputs; prior posted manufacture cannot be re-expanded and carried burden is posted directly. Waste/air fates require evidence; unknown fate stays a gap. | ghg-product-2011 |
| expand_once | Only eligible upstream product/service INPUTS use (allocated native amount)/S times the compatible supplier environmental vector, with finite positive S distinct from a carried vector. Expand after allocation and sum with attributed direct elementary flows and carried vectors, then divide by original finite positive Q once. Direct elementary emissions, waste-generation outputs, service reference outputs and nonexchange event registers make zero supplier calls. Actual treatment is a separate route-specific product input. No automatic avoided-burden, attack-prevention or recycling credit. | ghg-product-2011 |

These equations, conservative registers and selected physical drivers are authored candidate operational rules; the GHG source supports functional units, boundary disclosure and allocation principles, not these category-specific numerical defaults. There are no numerical defaults.

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_ops_energy | management | ops_electricity | meter and equipment log | meter IDs; opening/closing kWh; W/h fallback; configuration; device/site/time; telemetry/security tasks; pool drivers; failure/idle cohort | Read calibrated management IT meters and link console/probe/security workload and time; reconcile external compute invoices Mandatory aggregation derivation: Convert then allocate each disjoint pool, retain raw total and divide original Q once | kWh; MJ; W; h | interval and task | whole management interval | operator/client management equipment | per reference flow | calibration; parent/submeter reconciliation; task/topology match |
| cp_compute | management | rack_compute | supplier activity | configuration; delivered h; period; supplier S; included energy/cooling/manufacture; workload; reservation; failures | Obtain supplier activity and stage coverage for specific rack configuration and telemetry workload Mandatory aggregation derivation: Separate completed/reserved workload pools and client business workload; allocate then normalize once | h | interval | whole management interval | actual compute supplier | per reference flow | supplier boundary statement and resource match |
| cp_transmission | management | transmission | endpoint byte counters | endpoints; direction; byte counter start/end; duplicates; decimal GB definition; route; supplier S; energy/equipment coverage | Read counters for management telemetry/control and invoice route; remove duplicated retransmission accounting only with defined counter scope Mandatory aggregation derivation: 1 GB=10^9 bytes; separate service/client payload; assign management route amount then divide Q once | GB | interval | whole management interval | actual route and network supplier | per reference flow | counter definition; routing; supplier included-stage audit |
| cp_software | management | monitoring_software | license and internal task register | license/configuration; calendar month definition; actual entitlement period; beneficiaries; development/operations coverage; internal task resources | Reconcile entitlement to actual network-management deployment; inspect included services and internal development resources Mandatory aggregation derivation: Allocate license pool using evidenced entitlement responsibility; collect internal resources instead of fictional purchases; normalize once | month | license interval | whole entitlement interval | actual monitoring deployment | per reference flow | license and stage evidence; beneficiary register |
| cp_security | management | security_subcontract | completed-work record | network scope; completed h; alert/action IDs; security/incident duty; quality; standby; supplier S and stages | Match completed subcontract work to network and incident records; verify supplier energy/equipment/telemetry coverage Mandatory aggregation derivation: Allocate actual work and reserved duty separately with causal drivers; normalize once | h | event and interval | whole management interval | actual security supplier | per reference flow | signed completion and stage coverage |
| cp_service | management | network_service | contract and delivery register | topology; hardware; functions; start/end/timezone; service levels; achieved quality; monitoring coverage; exceptions; Q; finite deadline | Match contract to telemetry, capacity/traffic reports, security action and acceptance evidence; retain failed/idle resources | Item(s) | each completed interval | declared service interval | declared network sites and devices | Count equivalent completed intervals as original Q; reference output is exactly 1 | contract; achieved-quality reports; original cohort register |
| cp_facility | facilities | facility_electricity | meter and responsibility ledger | parent/submeter kWh; cooling/UPS/lighting split; IT exclusion; equipment responsibility; supplier overlap; pool driver | Reconcile facility meter balance and actual service responsibility; no generic PUE default Mandatory aggregation derivation: Deduct only evidenced disjoint included meters; allocate cooling/UPS/lighting by separate causal drivers; normalize once | kWh; MJ | interval | whole facilities interval | management facilities only | per reference flow | meter closure; responsibility agreement; supplier boundary |
| cp_desktop | facilities | desktop_manufacture | original asset-stage register | asset/model/configuration; original N0; original supplier S and stage; prior posted history; R; C; d; beneficiary history; revised capacity; residual | Read original desktop purchase/manufacture and immutable use histories; measure actual equipment-time and native versus carried stage status Mandatory aggregation derivation: Apply asset_draw separately to eligible native stage; allocate all failed/idle/reserved use and retirement residual; divide original Q once | Item(s); device-h | each phase and event | original acquisition through retirement | attributable desktop computers | per reference flow | original inventory and supplier; phase conservation; no duplicated manufacture |
| cp_switch | facilities | switch_manufacture | original asset-stage register | switch serial/model; original N0; supplier S/stages; original native or expanded vector; historical postings; R or vector remaining; C; d; responsibilities; residual | Read original Ethernet-switch inventory and supplier stage history, reconcile client/operator responsibility and actual reserved/use time Mandatory aggregation derivation: Native stage draw or separate carried-vector draw exclusively; allocate actual beneficiaries; normalize once | Item(s); device-h; vector component units | each phase and event | original acquisition through retirement | attributable rack-mounted Ethernet switches | per reference flow | original asset inventory; coverage exclusions; component conservation |
| cp_followup | followup | followup_electricity | nonexchange event and resource records | event/cohort/Q; contractual duty/deadline; actual kWh; pending tasks; scenario version; performing asset/network row links; settlement key | Read actual correction/report work, internal meters/power-time, equipment and network resource links; match each actual to prior forecast Mandatory aggregation derivation: Apply event_settlement; actual resources normalize to original Q; event count itself is not an exchange | kWh; MJ; event | event/version | finite original-cohort duty period | actual internal performing location | per reference flow | contract; actual task and meter evidence; once-only version log |
| cp_waste | retirement | pcb_waste | waste generation/custody register | board identity/composition/hazard; mass; generating equipment/cohort/Q; generation/storage/dispatch/receipt/completion IDs and dates; stock balances | Weigh separated switch boards; reconcile custody without assuming completion or air fate Mandatory aggregation derivation: Opening+generated+received=closing+dispatched; pair transfers; apply generating Q; no supplier call for generation | kg | consignment and event | generation through final settlement | actual generating site and custody chain | per reference flow | scale; consignment; composition; open-route disclosure |
| cp_treatment | retirement | pcb_treatment | operator completion and scenario register | consignment; originating Q; mechanical technology; received and completed kg; included stages; supplier completed-input S; separated fractions/dust/residues; pending destination; scenario/actual version | Obtain dated actual completed-input certificate and process/output balance for dismantling/shredding/physical separation; do not infer completion from receipt Mandatory aggregation derivation: Match actual completed mass once to consignment; retain pending scenario separately; normalize to generating Q; unresolved downstream routes remain gaps | kg | completion/version | actual completion and pending period | actual treatment operator | per reference flow | completion certificate; single-technology boundary; output balance; replacement log |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_once | all inventory rows | For each original cohort, q_per_reference=q_assigned/Q, after all allocation and expansion as applicable; fixed reference product output is 1 Item(s), not Q. | q_assigned; Q | per-reference quantity | ghg-product-2011 |
| pool_assignment | all inventory rows | For positive pool X, a_j=d_j/sum(d), X_j=X×a_j; retain direct assignments plus failed/idle responsibility reassignment, sum(X_j)=X. Apply the section 7 domain guards to each dimension. | X; d_j; cohort responsibility | assigned native quantities and vectors | ghg-product-2011 |
| asset_draw | desktop_manufacture; switch_manufacture | Use the original-stage finite-domain draw and conservative remaining-capacity/vector equations in section 7; never reuse original N0 as current R or reset history on transfer. | N0; R; C; d; V_rem; history | native eligible portion or carried vector | ghg-product-2011 |
| supplier_expansion | eligible upstream product/service inputs | After pool allocation, environmental vector = allocated eligible native input / compatible positive S × supplier vector. Carried vectors/direct elementary flows/waste outputs are excluded from supplier expansion. | allocated input; S; supplier vector | expanded vector | ghg-product-2011 |
| event_settlement | followup_electricity | Key each finite duty to original cohort Q and matching resource/event/version. Retain actual completed resources and pending scenario distinctly; replace matching forecast once or post actual−forecast version delta once; no multiplication by generic support-event counts. | original Q; actual; forecast; version key | actual and pending scope separately | ghg-product-2011 |
| waste_ledger | pcb_waste; pcb_treatment | Generation and custody ledgers conserve physical quantities. Completed treatment t≤received available mass and is not inferred from dispatch/receipt. t/S_completed multiplies only a compatible treatment supplier; prior waste uses its original Q. Replace matching scenario once; do not allocate current treatment as an asset lifetime fraction. | generation; stock; custody; t; S_completed; original Q | actual treatment and pending route | ghg-product-2011 |
| energy_conversion | ops_electricity; facility_electricity; followup_electricity | kWh=Σ(W×h)/1000 only for evidenced fallback; MJ=3.6×kWh; no overlap with metered amounts. | kWh or W; h | MJ | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity | all inventory rows | Unresolved UUIDs and missing supplier stage coverage remain explicit; count/energy support is not identity proof for services or equipment. | direct object and compatible supplier |
| coverage | all inventory rows | Screen all responsibility dimensions, client versus operator hardware and operational power, cooling, software, telemetry, incident/failover/reserved work; each actual uncovered exchange requires its own atomic card and protocol. | responsibility matrix and stage audit |
| records | all collection protocols | Retain original timestamped raw records, calibration, configuration, unit conversions and version keys; reconcile original N0/history/R/capacity and physical waste stock. | original registers and balances |
| uncertainty | all inventory rows | No sector intensity, default life or empirical range is evidenced; record uncertainty, unresolved important-flow range evidence and scenario assumptions; unknown is not zero. | gap and sensitivity register |

### Synthetic non-unit example — arithmetic only

All numbers below are synthetic and establish no industry performance. Cohort A has original Q=2 identical completed intervals and B has Q=1. A shared 30 MJ management pool has direct drivers A=6, B=3, failed work=2 causally belonging to A, idle reserved work=1 belonging to B. Final drivers A=8, B=4, sum=12: A receives 20 MJ and B 10 MJ. With compatible supplier reference S=5 MJ, supplier multipliers before normalization are 4 and 2; per reference they are 2 and 2. Failure/idle has no residual sink. A 100 W device for 20 h would be 2 kWh=7.2 MJ, and is used only if absent from that 30 MJ meter total.

A desktop original native manufacture N0=1 Item(s), prior posted=0.4, opening R=0.6 and phase C=120 device-h uses d=30 (A=20, B=10 including responsible idle/failure). Native draw=0.15: A=0.10 and B=0.05; remaining R=0.45 and C=90. For a compatible manufacture supplier S=2 Item(s), multipliers are A=0.05 and B=0.025 before Q; per-reference A=0.025 and B=0.025. Original conservation: 0.4+0.10+0.05+0.45=1. A separate switch stage is already expanded: original V0=(100 kg CO2,2 g NOx), historical posted=(40,0.8), remaining=(60,1.2), C=120 and d=30. Its draw=(15,0.3), assigned A=(10,0.2), B=(5,0.1); per-reference both=(5,0.1); remaining=(45,0.9), C=90. Native switch manufacture supplier calls=0. These are two component accounting vectors, not direct on-site emissions. Each component closes original=history+A+B+remaining. If evidenced prospective capacity changes 90→180, the remaining desktop 0.45 and switch vector (45,0.9) are unchanged and old postings remain fixed. A future draw d=18 assigned entirely to B consumes 0.045 desktop and (4.5,0.09) switch, leaving 0.405 and (40.5,0.81), C=162. With B Q=1 and the same desktop S=2, its additional supplier multiplier is 0.0225 per reference and its additional carried vector is (4.5,0.09); both preserve revised opening=draw+remaining. If instead retired at the original remaining state, retained causal history must assign all 0.45 and (45,0.9) to responsible historical cohorts; without that history retirement settlement is unresolved, never silently zero.

A finite A correction event forecasts 6 MJ. Partial version records actual 2 MJ and separately pending scenario 4 MJ; actual supplier multiplier=2/5=0.4 before Q, 0.2 per A interval. Final actual total is 5 MJ and pending=0: replace the full matching forecast with 5, or revise the partial combined 6 by −1 once. Final supplier multiplier=1 before Q, 0.5 per A interval. The actual performing desktop draw of 0.02 Item(s), from a separate documented asset with original N0=1, prior posted=0.8 and phase R=0.2,C=20,d=2, leaves R=0.18,C=18 (0.8+0.02+0.18=1) and uses the compatible S=2 manufacture supplier once: 0.01 before Q,0.005 per interval. Actual management transmission 0.4 GB has compatible S=2 GB:0.2 before Q,0.1 per interval. Earlier operational pools exclude these late records. No purchased support session is invented; the event register makes no supplier call.

An A switch produces 2 kg board waste. Opening site stock=0, generated=2, dispatched=2, closing site stock=0; operator receipt=2, partial completion=1, operator pending=1. Compatible mechanical-treatment S=2 kg completed input yields actual multiplier 0.5 before original A Q=2, or 0.25 per interval; the pending 1 kg remains a separately labelled scenario (0.25 per interval), not actual completion. Final completion=2,pending=0 gives actual multiplier1 before Q,0.5 per interval, replacing the matched scenario once. The operator reports separated products/dust/residues; absent their masses or actual downstream destinations, output/fate and downstream treatment remain explicit gaps. No physical fate closure, air emission or recycling credit is inferred. If the consignment was historic, use its retained historic Q instead of A.

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| service_basis | Require fixed output 1 and finite positive original Q, equivalent topology/function/quality/duration and achieved-quality disclosure. | ghg-product-2011 |
| resource_closure | Require separate dimensional drivers, positive-pool guards and final responsibility for failed/idle/rework; reconcile all supplier boundaries and native versus carried stages. | ghg-product-2011 |
| asset_conservation | Block unknown/negative/nonfinite physical operands, overdraw, exhausted capacity with positive remaining burden and rewritten original manufacture history; signed vector components remain componentwise conserved. | ghg-product-2011 |
| event_version | Verify actual internal work/resource links, finite deadline, original cohort and matched once-only forecast settlement; pending is not complete. | ghg-product-2011 |
| waste_completion | Verify generation/custody/treatment balances, actual single-technology completed-input S and original Q; absent outputs/downstream fate stay gaps, never default air or credits. | ghg-product-2011 |
| unresolved_identity | Blank UUIDs, absent empirical ranges and uncovered cooling/combustion/other actual exchanges prevent a claim of complete validated production inventory; they cannot be auto-filled by this PCR. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributed network-management service dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Only compatible network/function/quality/duration and supplier-reference scopes; identify limitations |
| excluded_use | Universal telecom intensity, design-service proxy, avoided cyber-loss claim, methodology approval or full TIDAS validation |
| required_metadata | Topology/functions/quality/period; original Q and histories; responsibilities; supplier S/stages; dimensional drivers; finite event versions; treatment state |
| required_quality_disclosure | Identity gaps, native/carried status, uncovered stages, unresolved ranges, scenarios versus actual, unknown waste fates and sensitivity |
| update_trigger | Scope/quality/equipment/responsibility or supplier change; prospective capacity revision; actual follow-up or treatment replaces scenario |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp.416–419; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf ; retrieved 2026-12-04 | Full parent/leaf/neighbour category scope only; no intensities |
| ghg-product-2011 | standard | GHG Protocol, Product Life Cycle Accounting and Reporting Standard (2011), printed pp.28,31,36,42,62–63; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf ; retrieved 2026-12-04 | Service unit, boundary disclosure and allocation principles only; GHG scope is not a complete multi-impact methodology or category factor |
| nist-iscm-2011 | official_guidance | NIST SP 800-137 (September 2011), authority p.iii; process pp.16,30–31,33–34; https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-137.pdf ; retrieved 2026-12-04 | Security monitoring collection, analysis, response and review sequence only; historic US federal guidance voluntarily applicable elsewhere, no LCA intensity or universal legal/security requirement |
