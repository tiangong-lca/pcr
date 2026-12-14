---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.sale-of-internet-advertising-space-except-on-commission
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Direct sale of Internet advertising space

## 1. Scope and Applicability

This PCR covers direct sale of Internet advertising space across publishers, platforms, inventory owners and suppliers, except commission-based buying/selling. Ownership or contractual control of the offered space, actual delivery or reserved capacity, acceptance and service quality must be demonstrated. The category is not a single advertising network, price model, website, creative format or device. UN CPC defines category identity only (`un-cpc-2025`). Functional stratification and the conservation rules below are authored candidate methodology, informed by the general service-reference principles of `ghg-product-2011` and the ICT resource/boundary principles of `itu-l1410-2024`; those sources establish no advertising-specific factor, technical recipe, lifetime or default intensity.

Stratify fixed/reserved placements and dynamically allocated/programmatic placements; text, image/display, native, audio, video and interactive formats; website, application, search, social/feed and connected-device Internet contexts; duration/capacity, geography, device, creative payload and serving path; served/accepted, invalid, failed and make-good delivery; and the declared quality/measurement method. These are functional/technical distinctions, not new canonical PCR identities. An impression, request, bid, auction fee, click or monetary invoice alone does not prove an equivalent unit. A capacity reservation can be the actual service only when control, availability, period and quality of that reservation are the specified accepted function; it must not be mixed with a delivered-exposure unit.

Commission transactions belong to CPC 83620; direct print space to 83631; TV/radio time to 83632; offline electronic space, billboards, product placement and naming rights to 83639. Full-service advertising, creative production, market research, original datasets/software and whole publications/programmes are separate products. Include only evidenced attributable shares or compatible purchased inputs where needed to deliver the Internet space; neither the whole publisher business nor the advertised product is automatically recreated. Advertiser sales, persuasion, avoided print or avoided travel are not credits. A comparison/intervention claim requires a separately justified counterfactual study.

The electrical rack-server example is an inventory route, not the category limit. Actual liquid cooling, each supplied water grade, refrigerant species, backup fuel, battery chemistry, transport, device type, creative production and downstream waste route require their own atomic cards, performing-process protocols and qualified evidence where present. Unrepresented routes are explicit gaps; absence of a card is not a cut-off or zero.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.sale-of-internet-advertising-space-except-on-commission |
| classification_refs | CPC 3.0 83633 |
| covered_products | Direct sale of Internet advertising space, with documented control, function and accepted delivery/capacity |
| excluded_products | Commission-based media trade; print space; TV/radio time; offline advertising space/time and naming rights; separately supplied campaign/creative/data/software originals |
| representative_product | One accepted Internet advertising-space delivery unit with the contract-defined format, capacity/exposure, context, period and quality |
| production_route | Offer and control verification; reservation/ad selection; serving and network transport; client rendering/measurement; acceptance and finite contractual correction; attributed ICT manufacture and end of life |
| market_state | Directly supplied usable Internet advertising space; reserved-capacity and exposure-delivery strata disclosed separately |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide directly controlled Internet advertising space satisfying the declared function and quality |
| How much | One accepted qualified advertising-space delivery unit; original cohort has finite positive Q equivalent units |
| How well | Contract-defined format and payload, location/context, control, delivery or reserved-capacity criterion, validity, acceptance and measurement method; no universal viewability threshold |
| How long or cycle | Exact contracted delivery/availability period and separately dated finite correction/reporting deadlines |
| reference_flow_link | `space_output` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Qualified direct Internet advertising-space delivery unit |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | direct-sale control evidence; original cohort ID and Q; format and creative payload; Internet context and placement; geography and device; delivered-exposure or reserved-capacity function; quantity conversion and equivalence; acceptance and validity criteria; delivery period and finite duty deadlines; serving/network/measurement ownership; failed/invalid/idle responsibility; upstream inclusions and exclusions |

All required qualifiers must appear in dataset metadata, notes or equivalent fields. Count support identifies the property/unit only, not the unverified service product. Different functional strata require separate compatible units unless equivalence is evidenced. Never normalize by billable counts while ignoring unbilled accepted service or failure resources.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `service_basis` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Output is fixed 1 per reference flow. Collect cohort Q in cp_space, require finite Q>0 and equivalent accepted units; normalize cohort inventory once by original Q. |
| `electric_conversion` | electricity rows | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | E_kWh=sum(P_W*dt_h)/1000 or calibrated meter difference; E_MJ=3.6*E_kWh. Power is not energy; never add metered totals and their component integrations. |
| `native_units` | inputs and waste | Row-specific property | Row-specific unit | Keep configured-server Item(s), service h, network GB and gross waste kg distinct; 1 GB=10^9 bytes. A whole-server waste mass requires same-serial measured gross mass, not a component factor or assumed machine weight. |

Electricity support unit group is Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`, reference MJ; the verified group has kWh conversion 3.6. This identity does not establish provider, region, voltage, supply losses or emission factors.

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Contract and space-control evidence with original cohort ID and Q; opening hardware/stock/custody balances and immutable prior posting links |
| starting_condition_role | Recorded starting condition for attributable service delivery; opening stocks do not become newly manufactured or newly generated waste |
| product_classification_scope | Full direct Internet advertising space category, not a specific supplier or pricing model |
| recursive_input_rule | Purchased same-category space is a distinct controlled compatible input with its provider boundary; stop recursion at a qualified supplier reference and deduplicate intermediaries, never erase attribution by naming a platform |
| upstream_dataset_requirement | Actual technology/configuration, region, period, unit/property, finite positive supplier reference S and explicit manufacture/operation/network/cooling/treatment inclusions |
| disclosure | Actual/modelled/pending scope; exclusions and material gaps; original histories and Q; physical native inputs versus carried environmental vectors; all supplier overlap and responsibility decisions |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_control` | sale and delivery | Verify legal/contractual control and operational delivery responsibility; identify publisher, exchange, ad server, CDN, network, verification and client-device boundaries. Direct sale is the output, while separately purchased ad-tech functions are inputs only when attributable. | `un-cpc-2025`, `ghg-product-2011`, `itu-l1410-2024` |
| `boundary_resources` | ICT and supporting resources | Trace actual offer/selection, creative transfer, cache/storage, serving, packet transport, client rendering, measurement, retries and finite duties. Include attributed manufacture, software development, operation, support and actual end-of-life; disclose infrastructure, office and travel scope. Supplier-inclusive energy/cooling/hardware/network must not be added again. | `itu-l1410-2024`, `ghg-product-2011` |
| `boundary_failure` | failed, invalid and idle activity | Collect valid/invalid requests, failed loads, retries, reserved idle capacity and shared base load. Assign resources to causally responsible actual output cohorts or evidenced service beneficiaries, including make-good work; a zero-output failure account is not a terminal sink. Unknown responsibility leaves an unresolved total. | `itu-l1410-2024`, `ghg-product-2011` |
| `boundary_specific` | conditional technologies | Atomic rows below apply only to their actual configurations. Add source-backed specific water grade, chemical, fuel, emission species, hardware, transport and waste-route rows when present; no generic energy/waste bundle or hidden omission. Direct elementary outputs and waste generation call no supplier; actual completed treatment is a separate input. | `itu-l1410-2024` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `sale` | Control, contract and acceptance | required | Every direct sale | Output owner and sales resources | Accepted cohort Q |
| `delivery` | Serving, transport and verification | required | Actual self-operated or purchased chain | Allocate attributable ICT resources without overlap | Original cohort Q |
| `assets` | Hardware manufacture, stock and retirement | conditional | Attributable hardware stages not already included upstream | Native manufacture or carried vector and physical custody | Original beneficiary cohorts and Q |
| `closeout` | Finite internal correction and actual waste settlement | conditional | Actual contractual duty or waste stream | Event-specific resources and original generating responsibility | Original cohort ID and Q |
### Process: Control, contract and acceptance (`sale`)

#### Inputs

##### Product flows

###### Sales electricity (`sales_electricity`)

Measured attributable contract/control/acceptance electricity; excludes delivery and correction meters.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6*E_sales/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sales_power`
- Sources: `ghg-product-2011`, `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sales_electricity)
  - Upper: max(H_sales_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for sales_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


#### Outputs

##### Product flows

###### Accepted direct space delivery (`space_output`)

Unverified service UUID; contract-defined equivalent accepted units, never raw requests alone.

- Selected flow: Qualified direct Internet advertising-space delivery unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_space`
- Sources: `ghg-product-2011`, `itu-l1410-2024`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


### Process: Serving, transport and verification (`delivery`)

#### Inputs

##### Product flows

###### Owned serving electricity (`serving_electricity`)

Actual attributable ad selection, caching, serving and measurement load including assigned failures/idle and measured overhead. Exclude supplier-inclusive cloud and network energy.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6*E_serving_alloc/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_serving_power`
- Sources: `ghg-product-2011`, `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_serving_electricity)
  - Upper: max(H_serving_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for serving_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Attributable client rendering electricity (`client_electricity`)

Include the measured/modelled allocated client slice of actual delivery, with device/time/context evidence; never the whole unrelated browsing session. Unknown client coverage is a gap.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6*E_client_alloc/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_client_power`
- Sources: `ghg-product-2011`, `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_client_electricity)
  - Upper: max(H_client_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for client_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Configured virtual-server hosting (`cloud_hosting`)

Only actual compatible configured hosting: vCPU, RAM, storage, region, period and reservation/utilization recorded; separate any inclusive hardware, cooling and network.

- Selected flow: Configured virtual-server hosting hour
- Flow property / unit: Time / h
- Amount rule: h_host_alloc/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosting`
- Sources: `ghg-product-2011`, `itu-l1410-2024`


###### Internet packet transport (`packet_transfer`)

Actual relevant path and decimal byte volume, including causally assigned retry/invalid traffic; supplier S must match network segments and inclusive base load.

- Selected flow: Internet packet data transport
- Flow property / unit: Data volume / GB
- Amount rule: GB_alloc/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_network`
- Sources: `ghg-product-2011`, `itu-l1410-2024`


###### Purchased delivery verification (`verification`)

Only purchased accepted reports of the specified sampling/validity scope. Own measurement work belongs to serving resources, not a fictitious purchased session.

- Selected flow: Internet advertising delivery verification report
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: n_reports_alloc/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_verification`
- Sources: `ghg-product-2011`, `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_verification)
  - Upper: max(H_verification)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for verification
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


### Process: Hardware manufacture, stock and retirement (`assets`)

#### Inputs

##### Product flows

###### Rack-server manufacture (`rack_server`)

Match actual CPU, RAM, storage, chassis, boards and power supplies. Only eligible unexpanded native manufacture draw/stock portions call the compatible manufacturer once. Already-finalized or carried physical movements call none.

- Selected flow: Complete configured rack-mount server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: q_server_native_alloc/Q; carried V posted separately
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_server`
- Sources: `ghg-product-2011`, `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_rack_server)
  - Upper: max(H_rack_server)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for rack_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Client desktop manufacture (`client_desktop`)

Actual complete configured all-in-one desktop computer used for the declared client-rendering slice. Keep its serial/model, CPU, RAM, storage and integrated display configuration. Eligible unexpanded native stages call only a matching supplier; carried V and historically posted physical movements make zero new manufacture calls. Other actual device types require distinct atomic cards.

- Selected flow: Complete configured all-in-one desktop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: q_desktop_native_alloc/Q; carried V posted separately
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_desktop`
- Sources: `ghg-product-2011`, `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Discarded rack server (`rack_waste`)

Newly waste-designated whole servers only; measure gross mass of the same serial/configuration. Opening waste, returns and storage are not new generation. No supplier expansion of this output.

- Selected flow: Discarded complete configured rack-mount server
- Flow property / unit: Gross mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: m_new_waste_alloc/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_rack_waste`
- Sources: `ghg-product-2011`, `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_rack_waste)
  - Upper: max(H_rack_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for rack_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


### Process: Finite internal correction and waste settlement (`closeout`)

#### Inputs

##### Product flows

###### Finite internal correction electricity (`correction_electricity`)

Actual internal make-good serving, investigation and correction reporting electricity, distinguished by meter/task interval from ordinary serving and sales; event register is nonexchange.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6*E_event_actual/Q_original
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_correction_power`
- Sources: `ghg-product-2011`, `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_correction_electricity)
  - Upper: max(H_correction_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for correction_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Completed rack-server dismantling (`rack_disassembly`)

Conditional on actual operator evidence: receipt-to-dismantling/sorting of whole discarded servers into PCBA, cable and chassis fractions; includes this operator energy and residues only as declared by supplier S. Collection/transport, subsequent metallurgical recycling and residue disposal excluded unless separately evidenced. No assumed yield or recycling credit. This candidate route is not prescribed for all ICT waste.

- Selected flow: Manual dismantling and component sorting of discarded rack servers
- Flow property / unit: Completed input mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: m_completed_original_cohort/Q_original
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_dismantling`
- Sources: `ghg-product-2011`, `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_rack_disassembly)
  - Upper: max(H_rack_disassembly)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for rack_disassembly
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


## 7. Allocation and Co-product Handling

General allocation hierarchy comes from `ghg-product-2011` and `itu-l1410-2024`. The exact ledgers and branch guards below are authored candidate policy; neither source supplies their numerical parameters. All physical operands are finite and nonnegative; environmental vectors may have finite signed components.

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_pools` | shared operation | Subdivide meters/tasks first. For an unavoidable positive pool T, require finite drivers w_i>=0 and finite sum(w)>0; q_i=T*w_i/sum(w), sum(q_i)=T. A known-zero pool bypasses division; unknown is not zero. Establish causal roles for CPU-time, reserved-capacity-time, data volume, active-client time and load-independent base load. Requests/impressions or spend are not automatic resource drivers; justify alternatives and sensitivity. Final responsibility includes valid output, invalid/failed work, retries and idle beneficiaries; redistribute intermediate failure pools to actual responsible cohorts with original Q. | `ghg-product-2011`, `itu-l1410-2024` |
| `allocate_once` | expansion and normalization | Allocate cohort-native quantities before expansion. Only eligible unexpanded upstream product/service INPUTS may use q_native/S times the supplier environmental vector U_S; S must be finite positive and match property/unit/configuration/inclusions. Carried vectors V post directly once and never use S. Direct elementary emissions and waste-generation outputs have zero supplier calls; actual treatment is a separate specific compatible service input. Add native-expanded, direct and carried cohort vectors and attributable prior postings, then divide original finite Q>0 once. Reference output stays 1. | `ghg-product-2011`, `itu-l1410-2024` |
| `asset_history` | original manufacture stage | For each serial/model and original stage record original physical N0, mutually exclusive finalized/native/carried portions, beneficiary cohort ID and original Q, and unique prior posting links with known quantity/vector basis. 0<=R<=N0; original stages and histories reconcile. A native account retains unexpanded R; a carried account retains finite signed V and no eligible native R for its already-expanded stage. Physical movements after posting/carriage are nonexpandable. Preserve actual prior burdens belonging to the reporting cohort; zero new calls do not erase them. Unknown history prevents a cumulative total. | `ghg-product-2011`, `itu-l1410-2024` |
| `asset_draw` | phase use and retirement | Before EVERY branch validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C, reconciled histories and finite signed V. Valid d=0 preserves R,V,C and history without division even when C=0 and burden remains. Positive d requires C>0. Native branch D=R*d/C,R_next=R-D; carried branch D_V=V*d/C,V_next=V-D_V, never both for one stage. Both set C_next=C-d. Known-zero burden/vector bypasses division after validation but positive use still consumes capacity. A prospective evidenced capacity revision changes only C, preserving N0, finalized history, R and every V component. Positive draw at C=0 requires such revision or retirement settlement. Allocate retirement residual to evidenced original responsible cohorts, including idle/failed capacity; do not impose generic lifetime waste shares. | `ghg-product-2011`, `itu-l1410-2024` |
| `stock_loss` | stocked whole servers | Physical closing=opening+actual receipts-useful commissioning/transfer-process spoilage-irreversible unused loss plus separately measured signed transfers; a commissioning movement is the base issue and must not also enter signed transfers. Attribute each portion by serial and original manufacture history. Useful commissioning/transfer makes zero new manufacture calls: move its original stage and serial with assigned N0/R or carried V into one linked reusable account, debit the stock leaf by exactly the child credit, and keep parent consolidation nonexpandable so no R or V is copied. Only subsequent guarded asset_draw quantities, or separately evidenced irreversible/full-burden responsibility settlement, become eligible manufacture quantities; commissioning alone does not. Native irreversible spoilage AND unused loss are separately eligible once under evidenced responsibility; previously posted/carrying portions do not call a new manufacturer. Preserve the residual in each exclusive stock/asset account and all prior histories. Loss fate is not automatically air or waste: measure actual fate; newly discarded gross mass is separate from product count. Payment status has no effect on posted manufacture. | `ghg-product-2011`, `itu-l1410-2024` |
| `event_obligation` | finite internal duty | Register each actual finite correction/reporting duty as a nonexchange event owned by closeout, original cohort ID and Q, deadline, performing resource rows/protocols and unique once-only settlement key. Internal work uses actual electricity/hosting/network/hardware rows; it is not purchased support. Match actual increments to forecast segments; replace only corresponding remaining forecasts or post one explicit versioned delta. Disclose pending scope until final closure; never allocate this duty by generic asset lifetime. | `ghg-product-2011`, `itu-l1410-2024` |
| `waste_custody` | actual rack waste | By original generating cohort ID AND Q: onsite closing=opening+new generation-forward dispatch+A_on; transit closing=opening+forward dispatch-forward receipt+A_tr; operator pending closing=opening+forward receipt-actual completion+A_op. A are measured signed adjustments for returns/transfers/losses with source, destination, direction, time, paired parent/segment IDs and exclusive base-versus-adjustment classification. Internal source debits and destination credits cancel at each transfer; verify nonnegative intermediate compartments. Opening waste/return/transfer creates no new generation or manufacture. External loss boundaries and unknown fates remain explicit. Receipt is not completion. | `itu-l1410-2024`, `ghg-product-2011` |
| `waste_settlement` | treatment responsibility | Attribute actual completed-input treatment to original generating cohort ID and Q, including historical stored waste where evidenced. Do not assign current operational waste treatment generic durable-lifetime shares. Preserve completed actuals; replace matching remaining scenario segments once. Never redispatch already-received operator stock at final completion. Manual dismantling is conditional actual technology, not a mandated destination; retain downstream fraction/residue route gaps and no default yields or credits. | `itu-l1410-2024`, `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Raw collection records retain unnormalized totals for each original cohort. The aggregation-rule column declares the final reporting basis; mandatory aggregation calculations in collection methods and all quantity, allocation, stock, asset and event rules still apply. First assign cohort-native quantities, expand only eligible supplier inputs, add direct and carried vectors, and normalize by that original cohort's finite positive Q once. Per-reference displays report this same normalization; never divide by Q again or treat a collected cohort total as a per-reference quantity.

Every row is owned by its performing process. Supplier records must identify both S AND its inclusions. Original cohort ID AND Q are simultaneous requirements. Nonexchange registers below do not become inventory flows.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_space` | `sale` | `space_output` | Contract and acceptance | original cohort ID; Q; control rights; direct-sale party; format; payload bytes; site/app/context; geography/device; reservation or delivery function; duration/capacity; equivalent accepted units; accepted/invalid/failed events; quality/measurement specification; delivery period; finite deadlines | Join controlled inventory contracts to independently retained delivery/reservation and acceptance records; reconcile measurement discrepancy and exclusions, without treating raw billable counts as function | Item(s) | Per contract and acceptance | Complete original delivery period and duties | Actual controlled Internet placements | Equivalent accepted units form Q>0; output fixed 1 after normalization | Contract, signed acceptance, control chain and validity audit |
| `cp_sales_power` | `sale` | `sales_electricity` | Meter/task allocation | meter ID; start/end kWh; calibration; P_W and dt_h if integrated; task intervals; cohort ID and Q; control/acceptance staff use; shared pool and beneficiaries; supplier S and inclusions | Calibrated electricity submeter, or documented device power-time integration with uncertainty; remove delivery/correction overlap Mandatory aggregation calculation: E_sales allocated by evidenced task share, then 3.6*E_sales/Q | kWh; MJ | Each interval | Full sales/control/acceptance period | Actual office/devices | per declared reference flow | Meter calibration and task ledger |
| `cp_serving_power` | `delivery` | `serving_electricity` | Meter and scheduler | meter boundary; start/end kWh; CPU/RAM/storage configuration; reserved capacity and active time; serving/cache/measurement intervals; valid/invalid/failed/retry load; idle/base load; driver w_i and all beneficiaries; original cohort ID and Q; cloud/network energy inclusions; S and inclusions | Use calibrated rack/site meters, separate load-dependent and base-load intervals and actual overhead; scheduler traces link failed and idle activity to responsible final cohorts; do not add a generic PUE over inclusive meters Mandatory aggregation calculation: Sum nonoverlapping measured pools, allocate with finite drivers; 3.6*E_serving_alloc/Q | kWh; MJ | Each measured interval | Full delivery period including failures and idle reservation | Actual owned servers and cooling/power boundary | per declared reference flow | Meter-to-rack reconciliation, scheduler and causal responsibility records |
| `cp_client_power` | `delivery` | `client_electricity` | Device measurement/model | device serial/model and configuration; calibrated power trace or validated model; active rendering time; payload; foreground/background distinction; sample weighting and uncertainty; retries; original cohort ID and Q; shared use denominator; S and inclusions | Measure actual delivery rendering energy or use a validated representative device/time model; identify sample coverage, network exclusions and attributable base-load method Mandatory aggregation calculation: Aggregate attributable client shares once; missing device classes remain a gap; 3.6*E_client_alloc/Q | kWh; MJ | Each delivery sample and model revision | Contract period and representative client conditions | Actual represented client devices | per declared reference flow | Device test evidence, model validation and coverage report |
| `cp_hosting` | `delivery` | `cloud_hosting` | Provider resource record | provider/region; configuration vCPU/RAM/storage; allocated h; provisioned/used/idle intervals; failed tasks; cohort ID and Q; reservation share; supplier S in h; hardware/cooling/network/software inclusion flags | Reconcile actual configured hosting/reserved resource logs to supplier boundary; unused reserved resources retain evidenced responsibility Mandatory aggregation calculation: Allocate compatible hosting hours before q_native/S; avoid any included serving/hardware/network duplication | h | Each provisioned interval | Full reservation and delivery period | Actual provider region and configuration | per declared reference flow | Provider activity record and qualified supplier reference |
| `cp_network` | `delivery` | `packet_transfer` | Path and byte record | actual network segments; decimal bytes sent/received and retransmitted; cache boundary; client/edge/core attribution; load-dependent/base-load drivers; cohort ID and Q; supplier S in GB; energy/hardware inclusions | Link packet counters or calibrated path model to the actual delivery and retry/invalid traffic; reconcile segment overlap; use 10^9 bytes/GB, not a universal energy-per-byte factor Mandatory aggregation calculation: Allocate traffic plus evidenced shared base responsibility; q_GB/S once; incompatible access or segment boundaries remain gaps | GB | Each path/interval | Full delivery including retries | Declared Internet access/transport segments | per declared reference flow | Counter validation, path coverage and supplier boundary |
| `cp_verification` | `delivery` | `verification` | Purchased report acceptance | supplier; report ID; sample/validity method; accepted report count; coverage period; cohort ID and Q; shared report beneficiaries; supplier S in Item(s) and inclusions | Read report acceptance and actual sample specification; exclude internal measurement already metered in delivery Mandatory aggregation calculation: Allocate accepted compatible reports before expansion once | Item(s) | Each accepted report | Original delivery and verification period | Actual verifier | per declared reference flow | Accepted report and compatible supplier record |
| `cp_server` | `assets` | `rack_server` | Serial manufacture and stock ledger | serial and model; CPU; RAM; storage; chassis; boards; power supplies; original stage ID; N0; native R or carried V; finalized quantity/vector; beneficiary cohort ID and Q; prior posting key; phase C and d with unit; original/remaining capacity evidence; opening/receipts/useful commissioning transfer/spoilage/unused loss/closing by serial; directed transfers; each fate; supplier S in Item(s) and inclusions; same-serial gross discard mass linkage; original parent stage and serial with exclusive stock-to-asset child account; transferred N0/R or V and paired source debit/child credit; ordinary/event guarded draw segment IDs and nonoverlapping intervals | Inspect actual asset configuration and manufacturer inventory; reconcile all original stage histories and physical stock separately; transfer original stock-stage provenance once to the unique child account without copying R/V, retaining the parent as nonexpandable consolidation; meter ordinary/event scheduler capacity draws by segment and document prospective revisions; measure whole discarded same-serial mass on calibrated scale or link cp_rack_waste Mandatory aggregation calculation: Commissioning is a zero-call balance transfer; eligible guarded asset draws plus evidenced native irreversible spoilage/loss settle once; retain historical postings and remaining exclusive stock/asset burden and capacity | Item(s); h for phase capacity; kg at linked discard | Each receipt, use, phase revision and discard | Original manufacture through actual retirement | Owned rack servers only where upstream not inclusive | per declared reference flow | Manufacturer reference, serial register, prior posting hashes and calibrated discard records |
| `cp_desktop` | `assets` | `client_desktop` | Device stage ledger | serial and model; CPU; RAM; storage; integrated display; original stage N0; finalized beneficiary ID and Q; prior posting key and vector; native R or carried V; capacity C and draw d in h; shared client-active use; supplier S and inclusions; original/remaining service estimate | Match actual all-in-one configuration and client usage study; reconcile original history and stage exclusivity; apply capacity revision only prospectively Mandatory aggregation calculation: Allocate guarded native draw or carried vector draw, never both; include prior reporting-cohort postings once | Item(s); h for phase capacity; finite signed vector components | Each study interval and revision | Device original stage through assigned use | Actual represented client devices | per declared reference flow | Device/usage evidence, original history and supplier boundary |
| `cp_rack_waste` | `assets` | `rack_waste` | Gross mass and custody | same serial and model as cp_server; calibrated gross discard kg; new waste-designation date; original cohort ID and Q; waste segment ID; onsite/transit/operator opening; forward dispatch/receipt/completion; signed returns/transfers/losses; source/destination/direction/time; paired parent/segment IDs; base or adjustment flag; known fate or uncertainty | Weigh actual newly discarded whole server and preserve gross composition; reconcile each dated compartment using separate forward and paired adjustment entries; opening stocks are never generated again Mandatory aggregation calculation: New gross generation/Q as output; custody movements make zero manufacture/generation/treatment calls | kg | Every designation and movement | Original generation through latest custody status | Actual storage, transport and receiving operator | per declared reference flow | Calibrated scale, serial discard linkage, paired custody records and nonnegative intermediate balances |
| `cp_correction_power` | `closeout` | `correction_electricity` | Performing resource record | event ID; original cohort ID and Q; performing task/process; correction serving/investigation/reporting intervals; meter start/end kWh or P_W and dt_h; allocated shares; hosting/network/hardware crosslinks with original stage/account and actual resource-segment interval; resource state as absent, already included, finalized/zero remaining, native/carried or unknown; supplier S and inclusions; actual increment ID; matched forecast segment; settlement key | Meter or integrate actual internal correction resources with task ownership; exclude ordinary delivery and sales electricity intervals; distinguish absent exchanges from present hardware use and from manufacture already posted or carried; link each actual hosting/network/hardware segment to its unique existing resource-row posting, recording any unrepresented resource as a gap Mandatory aggregation calculation: 3.6*E_event_actual/Q_original; preserve prior increments; replace only matched remaining forecasts | kWh; MJ | Each actual increment | Actual finite duty period through deadline/closure | Actual performing infrastructure | per declared reference flow | Resource measurements, task evidence, version/settlement audit |
| `cp_event` | `closeout` | Nonexchange finite-duty register | Event register, not purchased service | event ID; original cohort ID and Q; contract clause; actual responsible party; deadline; performing process; cp_correction_power and other actual resource row/protocol links; performing hardware original stage and parent/child account with history and C/d; hosting/network actual segment IDs and nonoverlapping interval inclusions; resource state as absent, included, finalized/zero remaining, native/carried or unknown; versions; completion scope; pending scope; actual increments; matched forecast segment IDs; unique settlement key; closure evidence | Read finite contract obligation and actual performing-task evidence; retain actual and remaining forecast versions separately; verify each event-resource segment is posted once with actual use distinguished from new purchase; retain prior cohort postings and guarded hardware draws, and disclose unknown resource coverage | Event register only; resources retain native units | At obligation, each increment and final closure | Contract-defined finite follow-up, never generic lifetime | Actual performing closeout process | Nonexchange register; actual increments replace corresponding forecast segments once; no generic count or life fraction | Contract, dated work log, resource crosslinks and closure signature |
| `cp_dismantling` | `closeout` | `rack_disassembly` | Completed-input operator record | original generating cohort ID and Q; same waste segment/serial; technology; whole-input gross kg; onsite/transit/operator openings and forward/adjustment links; received kg; completed kg by date; pending kg; PCBA/cable/chassis/residue outputs; actual downstream route/gaps; supplier S in completed-input kg and inclusions; actual/forecast segment and settlement key | Read actual operator completion and component-sorting records for conditional manual dismantling; reconcile all custody compartments and output mass/unknown fate; receipt alone is insufficient Mandatory aggregation calculation: Expand completed-input quantity with compatible S once under original cohort Q; preserve prior actuals and replace matched remaining scenario only | kg completed input | Each receipt, actual completion and revision | Original generation, including stored historical waste, through completion | Actual qualified dismantling operator | per declared reference flow | Completion certificate, weighbridge/scale, technology, fraction records, downstream scope and unique settlement links |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_energy` | electricity rows | Integrate E_kWh=sum(P_W*dt_h)/1000 or use meter difference; allocate mutually exclusive pools; E_MJ=3.6*E_kWh | power P_W; interval dt_h; calibrated meter difference; allocation shares | Allocated MJ per original cohort before one Q division | `itu-l1410-2024` |
| `calc_pool` | shared resource pools | For T>0 use q_i=T*w_i/sum(w); validate finite w_i>=0,sum(w)>0; known T=0 bypass; causal final beneficiaries include failed/idle obligations | resource pool T; finite causal drivers w_i; all final beneficiary cohort IDs and Q | Conserved allocated native quantities | `ghg-product-2011`, `itu-l1410-2024` |
| `calc_asset` | hardware stage | Validate N0,R,C,d and signed V before branch; d=0 unchanged; positive d requires C>0. Native D=R*d/C or carried D_V=V*d/C; remaining R-D or V-D_V and C-d. Valid zero burden consumes capacity without dividing. Revision changes C only; retirement settles residual to evidenced responsibility | original N0 and stage history; native R or carried V; phase capacity C; actual draw d; original beneficiary IDs and Q | Guarded cohort native draw or signed carried vector and conserved residual | `itu-l1410-2024`, `ghg-product-2011` |
| `calc_stock` | whole-server stock | closing=opening+receipts-useful_commissioning_transfer-spoilage-unused_loss+signed_transfer on one count basis. Commissioning transfers original parent-stage and serial-linked N0/R or V to one exclusive reusable child with an equal stock debit, no manufacture call and no copied balance; parent totals are nonexpandable consolidation. Eligible manufacture is subsequent guarded child asset_draw plus separately evidenced native irreversible spoilage/unused_loss responsibility, or an explicit evidenced full-burden settlement. Preserve stock/asset residuals and finalized/carried history; mass waste measured separately | opening stock by serial/stage; actual receipts; useful commissioning transfer with exclusive parent/child N0/R/C/d; process spoilage; irreversible unused loss; signed transfers; prior postings; original cohort IDs and Q | Conserved physical stock and exclusive linked asset residuals, eligible guarded native input, historical/carrying contribution and measured new waste | `itu-l1410-2024`, `ghg-product-2011` |
| `calc_custody` | rack waste | onsite O+G-D+A_on; transit T+D-H+A_tr; operator P+H-K+A_op; each dated balance>=0. Internal adjustment source debit/destination credit cancel. Actual K is completed-input service, not receipt H | original generating cohort ID and Q; onsite opening O; transit opening T; operator opening P; new G; forward dispatch D; forward receipt H; actual completion K; measured signed A with paired direction/time IDs | Separate onsite, transit and operator pending balances plus actual completed-input amount | `itu-l1410-2024` |
| `calc_event` | finite internal duty | Sum unique actual resource increments; remaining forecast=old remaining forecast minus matched replaced segments, not prior actuals. At closure pending=0 and all actual performing resources attributed to original cohort; no purchased-service proxy | original event ID and Q; deadline and performing resource records; unique actual increment; matched remaining forecast segment; settlement key | Actual and separately pending cohort resource vector | `ghg-product-2011`, `itu-l1410-2024` |
| `calc_total` | final dataset | B_cohort=B_prior+sum(q_native/S*U_S)+V_carried+direct; B_reference=B_cohort/Q_original. Only eligible upstream inputs call supplier S, once. Waste generation and elementary outputs call none. Finite signed vectors are not physical counts | original Q>0 and cohort ID; compatible native inputs and S; supplier vectors U_S; prior posting links; carried V; direct outputs | Per one reference-flow inventory plus separately disclosed pending/scenario scope | `ghg-product-2011`, `itu-l1410-2024` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_function` | service | Show control, delivered/reserved function, quantity equivalence, period and acceptance/quality; separate unknown/invalid events and strata; fees or request counts alone fail | Contract, acceptance and delivery audit |
| `quality_resources` | all rows | Retain actual configuration, time, site, technology, property AND unit, supplier S AND inclusions; nonoverlapping measurement, failure/idle causal responsibility and uncertainty | Resource logs, meter/model validation and supplier boundary |
| `quality_history` | hardware and stock | Preserve original stage, N0, native/carried/finalized exclusivity, beneficiary ID AND Q, posting key, physical and vector reconciliation; payment does not erase history | Serial-stage register and historical posting chain |
| `quality_custody` | waste and duty | Validate separate nonnegative compartments, paired adjustments, actual completion, pending scope, original generating ID AND Q, versions and once-only keys | Completion, custody and duty evidence; unknown fates explicit |
| `quality_limits` | dataset | No universal factors/lifetimes, hidden cut-offs, invented UUIDs, unmeasured chemical fates or unsupported comparative benefit; show unresolved inventory/downstream scope | Source roles, coverage and uncertainty register |

### Synthetic non-unit worked example — not empirical data

All identities, quantities and prior postings in this paragraph are expressly synthetic. Cohort A has original ID SYN-A and Q=4 equivalent accepted Internet-space units; cohort B is SYN-B with Q=2. XU and YU are declared abstract signed environmental-vector component units, not kg emissions, CO2 equivalents or elementary flows. Supplier references are non-unit: electricity S=10 MJ with U_S=(5 XU,0 YU); configured rack-server manufacture S=2 Item(s) with U_S=(12 XU,0 YU); network S=8 GB with U_S=(4 XU,0 YU); hosting S=4 h with U_S=(8 XU,0 YU); verification S=5 reports with U_S=(5 XU,0 YU); completed dismantling S=20 kg with U_S=(10 XU,0 YU). References are compatible synthetic boundaries, not real factors.

A serving pool is 50 kWh. Valid-work drivers A=3,B=2 plus failed/idle driver 5 initially form intermediate accounts 15,10,25 kWh. Actual causal evidence assigns the 25 to A=15,B=10, so final A=30,B=20, conserving 50. The zero-output intermediate is emptied, not retained as a final sink. Add A sales 4 kWh and client 2 kWh: base A=36 kWh=129.6 MJ, electricity vector 64.8 XU. A separately buys final actual totals of 12 GB, 2 h configured hosting and 2 accepted verification reports with vectors 6,4,2 XU. The network and hosting totals include the event segments specified below, not additional quantities to post again. These suppliers exclude the directly metered serving/client/correction electricity and each other's functions; their own infrastructure is included only within their compatible synthetic supplier boundaries.

Whole-server physical stock: opening=2 already-finalized servers, actual new receipts=4 native servers, useful commissioning/transfer=3 (2 finalized opening plus 1 native new), spoilage=1 native, irreversible unused loss=1 native, warehouse closing=1 native; 2+4-3-1-1=1. Commissioning alone makes zero manufacture calls. The two opening servers retain their synthetic original two-server stage, SYN-A/Q=4 prior posting SYN-A-M0 of 10 XU, with known historical basis independent of today's supplier. Their unique transferred standby accounts each have N0=1,R=0,C=0,d=0 in this period; validate this no-draw branch and retain the prior 10 XU once, with no copied burden or new manufacture.

The four new servers have original parent stage SYN-STK-STAGE4, N0_parent=4,R_parent_initial=4 and unique serials SYN-STK-N1 through N4. N2 spoilage and N3 irreversible unused loss are each evidenced synthetic full native responsibility settlements of 1, expanding separately to 6 XU each; parent finalized quantity is then2 and remaining native quantity2. Transfer N1 from the warehouse leaf to unique reusable child SYN-ASSET-N1 with assigned N0_child=1,R_child=1; debit exactly1 from warehouse R and credit exactly1 to the child, without posting manufacture. N4 remains the sole warehouse leaf R=1. Parent remaining2=warehouse1+child1 is nonexpandable consolidation, never a second supplier-call account. Original parent-stage and serial lineage and prior histories are preserved; the local child limit N0_child=1 is the transferred portion, not a new manufacture stage.

All following capacities and uses are expressly synthetic scenario quantities, not empirical lifespan defaults. SYN-ASSET-N1 starts C=20 h. Ordinary delivery draw d=4 h gives D=1*4/20=0.2 server, R=0.8,C=16. The later finite event's ACT1 and ACT2 draw0.25 h and0.75 h respectively from this same child: D_ACT1=0.8*0.25/16=0.0125, leaving R=0.7875,C=15.75; D_ACT2=0.7875*0.75/15.75=0.0375, leaving R=0.75,C=15. Guard each phase using asset_draw and the unchanged original lineage. Child total draw=0.25 server=1.5 XU (ordinary1.2,event0.3), not a whole-server manufacture call at commissioning. The leaf settlements aggregate to new-parent finalized quantity=2+0.25=2.25 and already-posted13.5 XU; parent consolidation makes zero additional supplier calls; final native residual=warehouse1+child0.75=1.75, and 2.25+1.75=4. Spoilage and unused loss are both newly waste-designated and same-serial weighed12 kg each, thus new gross waste=24 kg unchanged; useful commissioning counts do not set waste mass. No air fate is inferred. The separate rack asset and client stage below are not sources of this child's R or capacity.

A separate original rack-server asset stage has N0=1, finalized 0.4 assigned to SYN-B/Q=2 with unique prior posting SYN-B-R0 (2.4 XU on its known historical basis), native R=0.6, phase C=30 h,d_A=6 h. Draw D=0.12 server expands 0.12/2*12=0.72 XU; R_next=0.48,C_next=24. A separate client desktop stage was fully expanded originally to (12 XU,-3 YU); prior finalized (4 XU,-1 YU) belongs to SYN-B/Q=2 under SYN-B-D0, leaving V=(8 XU,-2 YU), no eligible native R, C=40 h,d_A=10 h. Carried draw=(2 XU,-0.5 YU), remaining V=(6 XU,-1.5 YU),C=30 h; zero new supplier calls. Neither B prior posting belongs to A. All original histories remain intact.

Alternative future branches, excluded from the final A total below: revise the rack remaining capacity from 24 to 48 h with evidenced prospective change, preserving N0=1, finalized history and R=0.48. A later d=12 h draws 0.12, leaving R=0.36,C=36. Alternatively immediate retirement of the unrevised R=0.48 assigns 0.24 each to actual responsible A and B, 1.44 XU each with the same compatible supplier, and closes R=0,C=0; that branch cannot then reuse the asset. Valid d=0 at C=0,R=0.48 preserves all histories and burden without division; unknown/negative/nonfinite state fails before this branch. Known-zero R=0,C=10,d=2 uses capacity to C=8 with zero manufacture and no division.

Finite internal event SYN-A-E1, deadline at its contract closure, uses cp_event and cp_correction_power. Forecast v1 has three explicit remaining segments: 2 kWh, 3 kWh, 3 kWh. Partial actual increment ACT1=2 kWh replaces only the first segment, leaving 6 kWh forecast, not a second actual. A later reassessment v2 replaces the remaining two segments by a single 3 kWh forecast with preserved version links. Final incremental ACT2=4 kWh replaces that remaining 3 kWh forecast; actual total=2+4=6 kWh and pending=0. Never retain ACT1 and add a cumulative actual 6. All are actual internal correction-serving/investigation/reporting resource intervals outside the base meters; compatible electricity expansion yields final added 21.6 MJ and 10.8 XU. Partial actual electricity is 3.6 XU with v2 remaining electricity5.4 XU explicitly scenario-only. The event is not electrical-only and no-new-purchase is not a hardware absence claim. Its owned performing hardware is the same SYN-ASSET-N1 original parent/child stage above, linked through cp_event, cp_correction_power and cp_server to rack_server. Nonoverlapping ordinary4 h, ACT1 0.25 h and ACT2 0.75 h phase records produce the guarded native event draw0.05 server=0.3 XU already included in the13.5 XU parent manufacture amount; post it once, not as an additional hardware total. The original already-finalized standby accounts and SYN-A-M0 history are retained but have d=0 for these event tasks; the separate rack/client draws below are not reassigned to this event.

Actual event network segments NET-E1=0.5 GB and NET-E2=1.5 GB are inside the existing12 GB packet_transfer/cp_network total, whose ordinary non-event segments total10 GB. Actual event hosting segments HOST-E1=0.125 h and HOST-E2=0.375 h are inside the existing2 h cloud_hosting/cp_hosting total, whose ordinary segments total1.5 h. Their ACT1/ACT2 interval IDs are linked in cp_event and match disjoint measured resource records; event shares expand to1 XU network and1 XU hosting within, not in addition to, the existing6 and4 XU totals. Those compatible synthetic suppliers already include their own hardware/operation boundary and exclude the directly metered owned correction electricity. No separate purchased support session occurs: that exchange is actually absent, while owned hardware and these hosted/network resources are present and accounted. The electrical forecast v2 is a forecast of electricity only; before final actual settlement, any unquantified remaining non-electric event-resource scope stays an explicit pending gap, not zero. Final synthetic resource records specify these task relationships and introduce no other event device or resource; an actual unrepresented device/resource would remain a disclosed gap, never be inferred absent from lack of purchase.

Waste original ID SYN-A and Q=4 has historical onsite opening 6 kg under segment W0 (one older whole server measured at 6 kg, original stage N0=1, fully finalized manufacture belongs to SYN-A/Q=4 under unique known prior posting SYN-A-W0M of 3 XU; no eligible native manufacture and zero new calls) plus new 24 kg W1, with no other opening compartments. First forward dispatch20,receipt18,actual completion12 kg gives onsite10,transit2,operator6. Isolated paired return R1 of 2 kg operator-to-onsite: departure adjustment A_op=-2,A_tr=+2 gives (onsite10,transit4,operator4); arrival A_tr=-2,A_on=+2 gives (12,2,4). It is not new generation, forward dispatch/receipt or treatment. Final forward dispatch of the onsite12 and receipt of transit14 gives (0,0,18); complete that 18, including the operator's already-received4 without redispatch, gives all0. Total completion=30 kg, treatment vector15 XU under original SYN-A/Q=4. At first completion actual=12 kg and remaining scenario18 kg are separate; at final completion the incremental18 replaces the matching remaining scenario once. The dismantling outputs are known only as combined recovered component/residue mass30 kg in this synthetic custody challenge; exact component splits and downstream recycling/disposal remain gaps, so no closed downstream lifecycle or credit is claimed.

Final cumulative A vector for the explicitly represented routes is: electricity (36+6)*3.6/10*5=75.6 XU; new stock-stage manufacture13.5 (irreversible spoilage/loss12 plus linked child ordinary/event draws1.5); attributable prior stock posting10 plus W0 historical manufacture3; rack asset draw0.72; carried client draw2 XU,-0.5 YU; network6; hosting4; verification2; completed dismantling15. Sum=(131.82 XU,-0.5 YU), divided once by Q=4 gives (32.955 XU,-0.125 YU) per reference flow. This preserves all 13 XU already posted for A (stock10 plus W0 manufacture3); incremental newly represented contribution is (118.82 XU,-0.5 YU), not A's cumulative total. Downstream fraction routes remain unavailable; the displayed represented-route sum is not a complete scientific environmental result.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_function` | reference | Require every qualifier, finite Q>0, fixed output1, equivalent units and accepted function/period/quality; resolve control and noncommission status | `un-cpc-2025`, `ghg-product-2011` |
| `validate_inventory` | rows and suppliers | Each actual exchange is atomic with actual property AND unit, process-owned protocol, source-role limits and compatible S AND inclusions. Reject overlaps, missing routes, invented factors and species fates; leave UUIDs blank until full identity object verified | `itu-l1410-2024`, `ghg-product-2011` |
| `validate_ledgers` | allocation, stock and assets | Reconcile all pools, final failed/idle responsibility, original beneficiary IDs/Q/posting keys, native/carried exclusivity, finite guarded capacity draws, stock use/spoil/loss and prospective revisions; never delete historical burdens | `itu-l1410-2024`, `ghg-product-2011` |
| `validate_settlement` | duties and waste | Check original generating ID AND Q, actual resource rows, nonexchange event ownership, dates, separate custody compartments with paired directed adjustments, completed-input basis, remaining scenario replacement and once-only settlement; unresolved final fate/pending scope prevents completeness | `itu-l1410-2024`, `ghg-product-2011` |
| `validate_reporting` | final inventory | Expand eligible upstream inputs once, post carried/direct/prior vectors once and divide original Q once. Report actual versus pending scope and excluded alternatives, uncertainty, source roles and gaps; arithmetic closure is not scientific approval | `ghg-product-2011`, `itu-l1410-2024` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset when qualified for the disclosed function |
| downstream_use | Compatible qualified Internet-space purchase/service model with pinned scope and original cohort evidence |
| allowed_use | Attributed environmental inventory for the declared direct delivery/reservation stratum, period, quality and technology |
| excluded_use | Universal per-impression factor; advertiser-sales or avoided-impact claims; methodology approval from arithmetic checks; treating gaps as zero |
| required_metadata | Control/contract evidence, all qualifiers, original cohort ID and Q, actual functional denominator, provider boundaries, configuration, sources, protocol IDs and posting versions |
| required_quality_disclosure | UUID gaps, measured/modelled coverage, uncertainty, failed/idle responsibility, historical manufacture, asset/custody balances, actual versus pending duties/treatment, downstream gaps |
| update_trigger | Function/quality/control or delivery technology change; supplier boundary change; measured resource revision; prospective capacity revision; actual duty/treatment settlement; new verified identity evidence |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `un-cpc-2025` | official_guidance | UNSD, CPC Version3.0 Explanatory Notes, 30June2025, PDF pp.413,429–431; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf ; retrieved 2026-12-07 | Identity/parent and neighboring exclusions only; no LCA method, factor or technological recipe |
| `ghg-product-2011` | standard | GHG Protocol, Product Life Cycle Accounting and Reporting Standard, 2011, PDF pp.29–31,33,38,44,63–65; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf ; retrieved 2026-12-07 | General GHG service functional reference, transparent attributable boundary and allocation hierarchy; not all-impact compliance, advertising-specific policy or numerical defaults; detailed conservation/event ledgers are authored candidate extensions |
| `itu-l1410-2024` | standard | ITU-T L.1410, Methodology for environmental life cycle assessments of ICT goods, networks and services, 11/2024, clauses7.2.2.4,7.2.3.3–5,7.3.1.4,7.3.2–3, PDF pp.35,40–46,54–56,58–59; https://www.itu.int/rec/dologin_pub.asp?id=T-REC-L.1410-202411-I%21%21PDF-E&lang=e&type=items ; retrieved 2026-12-07 | ICT hardware/software/support/network/service boundary, actual/modelled use, resource-dependent allocation and case-specific end-of-life; no mandatory ad unit, generic factor, fixed lifespan, hardware recipe, dismantling yield or universal byte driver |
