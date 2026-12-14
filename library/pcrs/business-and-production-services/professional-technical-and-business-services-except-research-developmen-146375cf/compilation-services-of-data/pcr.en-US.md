---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.compilation-services-of-data
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Compilation services of data

## 1. Scope and Applicability

This PCR covers data compilation, data processing and processing of client-entrusted data, across all brands and suppliers. Its reference is the actual accepted transformation commission, not data owned and produced for sale by the provider. Distinguish compilation/format conversion, cleaning/deduplication, aggregation, statistical processing, and other client-specified processing by documented functional strata. Manual and automated routes, batch and bounded streaming commissions, local or remote execution, and subcontracting remain in scope when input data rights and actual output acceptance are demonstrated. Independent storage/ongoing data management (83159), own-account data products (83710), custom software development, software originals, publication/content production and physical media as products are separate boundaries. This does not authorize creation of those excluded records.

The chosen one-commission reference and conserved-ledger implementation are authored candidate policies requiring study-specific evidence and scientific review. UN classification supports identity only. ITU-T L.1410 supports bounded ICT LCA/function/allocation principles; it does not prescribe this ledger, specific shredding technology, default equipment lives or universal service intensity. The inventory starter has no empirical default factors and no claim to complete every route.

Client-entrusted data means data received for this documented processing commission. Record whether the client owns the input or holds other documented rights permitting the commissioned processing, and verify the actual authorization and applicable restrictions. Mere custody does not prove rights. This does not classify provider-created own-account data originals for sale as commissioned processing.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.compilation-services-of-data |
| classification_refs | CPC 3.0 83720 |
| covered_products | Accepted compilation and processing of client-entrusted data with explicit transformations and quality |
| excluded_products | Own data originals 83710; separate storage/data management 83159; independent software/media/publication originals |
| representative_product | A client-entrusted tabular dataset transformed and validated to an agreed schema; exemplar only |
| production_route | Specification; authorized receipt; actual processing; validation; acceptance/delivery; finite closure duties |
| market_state | Provider-independent accepted processing service, not ownership transfer of a newly created original |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Compile or process the declared client-entrusted input into the agreed accepted output |
| How much | One accepted commission; cohort accepted quantity Q counts only functionally equivalent commissions |
| How well | Declared input coverage, output schema, transformation rules, measured accuracy/completeness and exception handling meet contractual thresholds |
| How long or cycle | Specified receipt-to-acceptance interval and finite correction/retention/deletion deadline |
| reference_flow_link | accepted_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Client-entrusted data compilation and processing service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | documented client ownership or other processing rights AND authorization for this commission; input snapshot and schema; processing transformation and version; accepted output and coverage; measured quality and exceptions; execution region and route; service period and finite duties; original cohort ID and Q |

The service flow UUID is unresolved; count property/unit support proves no service identity. All qualifiers are mandatory dataset metadata. Original cohort ID AND Q are both required; scope or price is never a substitute for either.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 1 Item(s) accepted service; original Q finite positive. A raw record, byte, CPU-hour or invoice is not this count. |
| electricity_conversion | all electricity inputs | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Use recorded kWh*3.6=MJ. Power-time W*h/1000 produces kWh, then multiply by 3.6. The energy unit group is `93a60a57-a3c8-11da-a746-0800200c9a66`; no provider factor is implied. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorized client-entrusted input snapshot, agreed transformation and actual initial custody |
| starting_condition_role | Entrusted informational input; original creation is not automatically recreated |
| product_classification_scope | CPC 3.0 83720 |
| recursive_input_rule | Record an accepted subcontract compilation segment once using supplier S, input data rights and matching output/quality; do not recursively rebuild the same segment |
| upstream_dataset_requirement | Compatible supplier property and unit, reference S, geographical/temporal/technology scope and included stages; retain upstream source and uncertainty |
| disclosure | Original Q, data rights, functional strata, native/carried histories, supplier inclusions, pending duties and explicit gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_owner | all relevant processes | Require documented client rights and processing authorization for the received data and an accepted transformation output. Distinguish tabular compilation, cleaning/deduplication, aggregation, statistical processing and other actual processing by their schemas, transformations and quality; manual entry, scanning, local, cloud and subcontract routes remain eligible across brands and suppliers. These strata are examples, not category limits. Source un-cpc3-2025 establishes category identity only. | `un-cpc3-2025` |
| service_boundary | all relevant processes | Include attributable specification, receipt, transformation, testing, failed attempts, rework, actual delivery, security isolation, temporary processing storage, reserved/idle resources, provider support and finite contractual correction or deletion. Separately contracted storage or ongoing data management is 83159, not a 83720 output. A purchased infrastructure input can be needed for processing without relabelling it as this service. | `un-cpc3-2025` `itu-l1410-2024` |
| originals_no_recreation | all relevant processes | Client data are entrusted informational objects, not newly manufactured data originals. Do not recreate the whole dataset, software, publication, programme or media original because it is read or transformed. Record actual new adaptations and licensed/support resources only with their own evidenced boundary and history; uncertainty remains explicit. Exclude own-account data products 83710, software originals and independently sold media/content. | `un-cpc3-2025` |
| route_completeness | all relevant processes | The cards are a concrete ICT route starter, not evidence that all sites use it. Add separate actual atomic cards and owned protocols before claiming complete coverage for paper entry/scanning, printing, consumables, cooling water of actual grade, each actual refrigerant and species-specific fate, fuels, backup power, travel, buildings, network/storage equipment and other material routes. No generic utility bundle, assumed chemistry, default PUE, lifetime, device mass, yield, treatment technology or avoided-impact credit. Gaps must name missing rows and prevent a complete-result claim. Supplier-inclusive and local inventories are mutually exclusive for the same stage and interval. | `itu-l1410-2024` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| intake | Client data receipt and specification | required | All commissions | service production | per reference flow |
| transform | Compilation and transformation | required | All commissions; actual local or purchased compute routes | service production | per reference flow |
| quality | Verification and acceptance | required | All commissions, including failed attempts and rework | service production | per reference flow |
| delivery | Result delivery | required | Actual delivery and agreed data return or deletion | service production | per reference flow |
| support | Provider support and finite follow-up | required | Attributable preparation, administration and contractual correction | service production | per reference flow |
| end_of_life | Equipment retirement and treatment | conditional | Actual waste designation or completed treatment attributable to original cohorts | service production | per reference flow |

### Process: Client data receipt and specification (`intake`)

#### Inputs

##### Product flows

###### Alternating current (`intake_electricity`)

Mandatory quantity determination: Collected receipt, format inspection and specification electricity attributed to original cohort, converted to MJ, divided by original Q once; apply energy_and_pool. Exclude supplier-inclusive electricity for the same component and interval.

This atomic exchange belongs to this process and is collected with cp_intake_power; its actual applicability and supplier boundary must be evidenced.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_intake_power`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_intake_electricity)
  - Upper: max(H_intake_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for intake_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

### Process: Compilation and transformation (`transform`)

#### Inputs

##### Product flows

###### Alternating current (`transform_electricity`)

Mandatory quantity determination: Collected actual transformation, retries, security isolation and allocated idle capacity electricity attributed to original cohort, converted to MJ, divided by original Q once; apply energy_and_pool. Exclude supplier-inclusive electricity for the same component and interval.

This atomic exchange belongs to this process and is collected with cp_transform_power; its actual applicability and supplier boundary must be evidenced.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_transform_power`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_transform_electricity)
  - Upper: max(H_transform_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for transform_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Rack-mounted server computer (`server_manufacture`)

Mandatory quantity determination: Eligible unexpanded server manufacture draw plus actual unused irreversible stock loss, per original Q; apply asset_and_stock. Already expanded carried manufacture is posted directly as its vector, never through another supplier call.

This atomic exchange belongs to this process and is collected with cp_server; its actual applicability and supplier boundary must be evidenced.

- Selected flow: Rack-mounted server computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_server`
- Sources: `itu-l1410-2024`

###### Reserved virtual-machine compute service (`cloud_compute`)

This atomic exchange belongs to this process and is collected with cp_cloud; its actual applicability and supplier boundary must be evidenced.

- Selected flow: Reserved virtual-machine compute service
- Flow property / unit: Time / h
- Amount rule: Actual evidenced reserved VM hours at declared CPU, memory, storage, region and interval; compatible supplier reference S and included stages mandatory; allocate to cohort then divide by Q once. Do not add covered local server or electricity quantities.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_cloud`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cloud_compute)
  - Upper: max(H_cloud_compute)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud_compute
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Accepted client-entrusted data compilation service (`subcontract_processing`)

This atomic exchange belongs to this process and is collected with cp_subcontract; its actual applicability and supplier boundary must be evidenced.

- Selected flow: Accepted client-entrusted data compilation service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual accepted subcontract units with a documented compatible input/output scope and supplier S; raw input records are not accepted processing units. Allocate to original cohort and divide by Q once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_subcontract`
- Sources: `un-cpc3-2025` `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_subcontract_processing)
  - Upper: max(H_subcontract_processing)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for subcontract_processing
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

### Process: Verification and acceptance (`quality`)

#### Inputs

##### Product flows

###### Alternating current (`quality_electricity`)

Mandatory quantity determination: Collected verification, reconciliation and acceptance testing electricity attributed to original cohort, converted to MJ, divided by original Q once; apply energy_and_pool. Exclude supplier-inclusive electricity for the same component and interval.

This atomic exchange belongs to this process and is collected with cp_quality_power; its actual applicability and supplier boundary must be evidenced.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_quality_power`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_quality_electricity)
  - Upper: max(H_quality_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for quality_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop computer (`desktop_manufacture`)

Mandatory quantity determination: Eligible unexpanded desktop manufacture draw plus unused irreversible stock loss per original Q; apply asset_and_stock. Physical movements of previously posted or carried manufacture make zero new calls.

This atomic exchange belongs to this process and is collected with cp_desktop; its actual applicability and supplier boundary must be evidenced.

- Selected flow: Desktop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_desktop`
- Sources: `itu-l1410-2024`

#### Outputs

### Process: Result delivery (`delivery`)

#### Inputs

##### Product flows

###### Packet-switched data transmission service (`data_transmission`)

This atomic exchange belongs to this process and is collected with cp_network; its actual applicability and supplier boundary must be evidenced.

- Selected flow: Packet-switched data transmission service
- Flow property / unit: Information volume / GB
- Amount rule: Actual protocol-defined transferred bytes with endpoint, direction, network segment and provider boundary; declared decimal GB conversion and compatible supplier S; allocate to cohort and divide by Q once. No universal energy per GB.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_network`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_data_transmission)
  - Upper: max(H_data_transmission)
  - Unit: GB
  - Basis: Per reference flow, independently screened by qa_matched_records for data_transmission
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Client-entrusted data compilation and processing service (`accepted_service`)

This atomic exchange belongs to this process and is collected with cp_service; its actual applicability and supplier boundary must be evidenced.

- Selected flow: Client-entrusted data compilation and processing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_service`
- Sources: `un-cpc3-2025`

### Process: Provider support and finite follow-up (`support`)

#### Inputs

##### Product flows

###### Alternating current (`support_electricity`)

Mandatory quantity determination: Collected administration and separately tagged finite internal follow-up electricity attributed to original cohort, converted to MJ, divided by original Q once; apply energy_and_pool. Exclude supplier-inclusive electricity for the same component and interval.

This atomic exchange belongs to this process and is collected with cp_support_power; its actual applicability and supplier boundary must be evidenced.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_support_power`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_support_electricity)
  - Upper: max(H_support_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for support_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

### Process: Equipment retirement and treatment (`end_of_life`)

#### Inputs

##### Product flows

###### Dry mechanical shredding service for de-energized desktop computer waste (`desktop_shredding`)

This atomic exchange belongs to this process and is collected with cp_treatment; its actual applicability and supplier boundary must be evidenced.

- Selected flow: Dry mechanical shredding service for de-energized desktop computer waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional route only for operator-qualified battery-free, refrigerant-free, nonhazardous accepted feed: completed weighed input to sorting and dry mechanical shredding, with separated fractions exiting this stage; exclude collection/transport unless supplier includes them. Completed-input S mandatory, not receipt basis. Downstream metal/plastic treatment and any removed hazardous components require distinct actual cards or explicit unresolved gaps; no assumed yield or credit. Allocate to original generating cohort and Q.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_treatment`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_desktop_shredding)
  - Upper: max(H_desktop_shredding)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for desktop_shredding
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### De-energized desktop computer waste (`desktop_waste`)

Mandatory quantity determination: Newly waste-designated gross measured mass attributable to original generating cohort and Q, separately from opening waste; apply custody. Reusable returned computers are not waste.

This atomic exchange belongs to this process and is collected with cp_waste; its actual applicability and supplier boundary must be evidenced.

- Selected flow: De-energized desktop computer waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_desktop_waste)
  - Upper: max(H_desktop_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for desktop_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_order | all relevant processes | First subdivide and meter. For remaining positive shared pools use evidenced physical causation before a justified other relationship and sensitivity test; all drivers must be finite nonnegative and their denominator finite positive. Known-zero pool bypasses division; unknown pool or denominator is not zero. Allocate all failed, rework, standby and idle resources through actual responsible accepted-output cohorts. A zero-output holding account is not a final sink; missing final responsibility blocks completeness. Candidate implementation of ITU principles, not an empirical universal driver. | `itu-l1410-2024` |
| expansion | all relevant processes | Keep native inventory quantities, supplier reference S and already expanded environmental vectors distinct. Allocate cohort-native amounts first. Only eligible unexpanded upstream product/service INPUTS call a compatible supplier once as q_native/S, with finite positive S, matched property and unit and explicit inclusions. Add direct elementary and carried cohort vectors directly, then divide by original finite positive accepted Q once. Waste generation outputs and reference output make zero supplier calls; treatment is a separate actual route input. A displayed per-reference calculation is equivalent reporting, not a second normalization. | `itu-l1410-2024` |
| asset_and_stock | all relevant processes | For every original manufacture stage preserve original N0, finalized quantities with actual beneficiary cohort ID and Q, unique prior posting link and known quantity/vector basis, remaining unexpanded native R OR already expanded signed vector V. These portions are mutually exclusive; physical movement is nonexpandable after manufacture is posted/carried. Validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C, reconciled original histories and finite signed V before EVERY branch. Valid d=0 draws nothing and preserves all state even C=0 with residual burden. Positive d requires C>0. Native draw D=R*d/C, R_next=R-D; carried draw D_V=V*d/C, V_next=V-D_V; both C_next=C-d. Known-zero burden bypasses division after validation and still reduces capacity for positive use. Prospective evidenced revisions change only remaining C and preserve N0, finalized history, R and V; retirement assigns residual R or V to evidenced final beneficiaries, never erases it. Do not settle a retirement branch and then reuse its asset. Physical stock opening+receipts+inbound returns=useful commissioning+process spoilage+irreversible unused loss+outbound returns+closing, on one compatible count or mass basis; include unused loss manufacture with its own eligible native or carried status, not use only. Prior manufacture posted to the reporting cohort remains in its cumulative total once, with zero new call; unknown historic beneficiary/vector makes the full total unavailable. Candidate conserved-ledger policy; no default lifetime. | `itu-l1410-2024` |
| custody | all relevant processes | Keep waste designation/generation, storage, dispatch, receipt and completed treatment separate, preserving original generating cohort ID and original Q for old waste. For each interval onsite_close=onsite_open+new_generation-dispatch+A_site; transit_close=transit_open+dispatch-receipt+A_transit; operator_close=operator_open+receipt-completion+A_operator. Each signed adjustment is an actual measured return/transfer/loss with source/destination/direction/time and paired parent/segment IDs, exclusively base or adjustment; internal debits/credits cancel. Verify intermediate nonnegative compartments, external boundaries and explicit unknown fates, not total closure alone. Opening, returns and transfers create no new generation or manufacture. Supplier S must match actual completed input; receipt alone cannot call completed treatment. Never redispatch already received waste at final completion. Actual replaces matched forecast or posts a versioned delta once to historical Q. No lifetime waste-obligation shares; this is actual operational treatment with original responsibility. | `itu-l1410-2024` |
| finite_event | all relevant processes | A finite contractual correction, verification, data return or deletion duty is an event register cp_followup tied to original cohort ID and Q, actual performing-process resource protocols, deadline and unique versioned settlement key. It is not a purchased support exchange or a durable lifetime share. Include actual internal work, preserve pending/scenario scope and replace only the matched unperformed remainder with incremental actuals once. | `itu-l1410-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Raw collection records retain unnormalized totals for each original cohort. The aggregation-rule column declares the final reporting basis; mandatory aggregation calculations in collection methods and all quantity, allocation, stock, asset and event rules still apply. First assign cohort-native quantities, expand only eligible supplier inputs, add direct and carried vectors, and normalize by that original cohort's finite positive Q once. Per-reference displays report this same normalization; never divide by Q again or treat a collected cohort total as a per-reference quantity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | delivery | Accepted output and client data custody | acceptance_record | commission ID; original cohort ID and Q; documented client ownership or other processing rights AND authorization for this commission; input snapshot hash; record schema and count; transformation specification and version; output hash and schema; quality thresholds and results; rejected records and reason; acceptance date; correction deadline; return/deletion evidence | Match signed scope to input data rights; reconcile each accepted result against deterministic validation tests, exceptions and authorized client acceptance. Retain privacy-preserving hashes rather than confidential data. | Item(s) | Each commission | Receipt through finite correction, return and deletion duties | Actual provider, site and responsible subcontract segment | Count only equivalent accepted commissions, original finite Q>0; per reference flow | Client authorization, versioned acceptance and exception register |
| cp_intake_power | intake | Owned electricity | meter_or_model_record | original cohort ID and Q; component ID; meter ID and calibration; start/end readings in kWh; W and hours for model; nonoverlapping interval; receipt job; format inspection run; pool E; all beneficiary drivers; supplier inclusions; actual/scenario version | Use calibrated electricity submeter differences, or validated power-time telemetry W*h/1000 with model uncertainty. Assign reserved, failed, idle and overhead resources without overlapping purchased service coverage. Mandatory aggregation calculation: energy_and_pool; assigned cohort electricity converted once; per reference flow | kWh; MJ | Each run and reserved interval | Actual process intervals and finite follow-up | Actual provider, site and responsible subcontract segment | per declared reference flow | Meter reconciliation, run log, model validation and inclusion matrix |
| cp_transform_power | transform | Owned electricity | meter_or_model_record | original cohort ID and Q; component ID; meter ID and calibration; start/end readings in kWh; W and hours for model; nonoverlapping interval; transformation run; retry and failed run; reserved idle share; CPU and memory reservation; data-centre overhead inclusions; pool E; all beneficiary drivers; supplier inclusions; actual/scenario version | Use calibrated electricity submeter differences, or validated power-time telemetry W*h/1000 with model uncertainty. Assign reserved, failed, idle and overhead resources without overlapping purchased service coverage. Mandatory aggregation calculation: energy_and_pool; assigned cohort electricity converted once; per reference flow | kWh; MJ | Each run and reserved interval | Actual process intervals and finite follow-up | Actual provider, site and responsible subcontract segment | per declared reference flow | Meter reconciliation, run log, model validation and inclusion matrix |
| cp_quality_power | quality | Owned electricity | meter_or_model_record | original cohort ID and Q; component ID; meter ID and calibration; start/end readings in kWh; W and hours for model; nonoverlapping interval; validation run; manual verification workstation interval; rejected-result rework; pool E; all beneficiary drivers; supplier inclusions; actual/scenario version | Use calibrated electricity submeter differences, or validated power-time telemetry W*h/1000 with model uncertainty. Assign reserved, failed, idle and overhead resources without overlapping purchased service coverage. Mandatory aggregation calculation: energy_and_pool; assigned cohort electricity converted once; per reference flow | kWh; MJ | Each run and reserved interval | Actual process intervals and finite follow-up | Actual provider, site and responsible subcontract segment | per declared reference flow | Meter reconciliation, run log, model validation and inclusion matrix |
| cp_support_power | support | Owned electricity | meter_or_model_record | original cohort ID and Q; component ID; meter ID and calibration; start/end readings in kWh; W and hours for model; nonoverlapping interval; administration interval; internal follow-up event key; own correction and reporting intervals kept distinct; pool E; all beneficiary drivers; supplier inclusions; actual/scenario version | Use calibrated electricity submeter differences, or validated power-time telemetry W*h/1000 with model uncertainty. Assign reserved, failed, idle and overhead resources without overlapping purchased service coverage. Mandatory aggregation calculation: energy_and_pool; assigned cohort electricity converted once; per reference flow | kWh; MJ | Each run and reserved interval | Actual process intervals and finite follow-up | Actual provider, site and responsible subcontract segment | per declared reference flow | Meter reconciliation, run log, model validation and inclusion matrix |
| cp_server | transform | rack-mounted server manufacture and physical stock | asset_stock_ledger | serial number and model; CPU; memory; capacity; included components; original stage ID; original N0; finalized quantity and beneficiary cohort ID and Q; unique prior posting link and vector basis; remaining native R or carried vector V; capacity unit and remaining C; actual draw d; failed/idle beneficiaries; prospective capacity revision evidence; opening physical stock; receipts; useful commissioning; process spoilage; irreversible unused loss; returns and closing stock; retirement residual | Reconcile same-serial procurement, commissioning, capacity reservations and original posting history. Collect supplier product S and inclusions for eligible native portions; finite signed carried vectors with their original units remain separate. Count stock losses and trace responsibility to final output cohorts. No assumed device weight or default life. Mandatory aggregation calculation: asset_and_stock; distinguish physical count and manufacture share; per reference flow | Item(s); declared capacity unit; carried vector units | Each stage, draw, stock movement and retirement | Original manufacture history through final settlement | Actual provider, site and responsible subcontract segment | per declared reference flow | Serial ledger, complete posting chain, reservation record and supplier scope |
| cp_desktop | quality | desktop manufacture and physical stock | asset_stock_ledger | serial number and model; CPU; memory; capacity; included components; original stage ID; original N0; finalized quantity and beneficiary cohort ID and Q; unique prior posting link and vector basis; remaining native R or carried vector V; capacity unit and remaining C; actual draw d; failed/idle beneficiaries; prospective capacity revision evidence; opening physical stock; receipts; useful commissioning; process spoilage; irreversible unused loss; returns and closing stock; retirement residual | Reconcile same-serial procurement, commissioning, capacity reservations and original posting history. Collect supplier product S and inclusions for eligible native portions; finite signed carried vectors with their original units remain separate. Count stock losses and trace responsibility to final output cohorts. No assumed device weight or default life. Mandatory aggregation calculation: asset_and_stock; distinguish physical count and manufacture share; per reference flow | Item(s); declared capacity unit; carried vector units | Each stage, draw, stock movement and retirement | Original manufacture history through final settlement | Actual provider, site and responsible subcontract segment | per declared reference flow | Serial ledger, complete posting chain, reservation record and supplier scope |
| cp_cloud | transform | Purchased reserved compute | supplier_activity | provider and region; reserved VM configuration CPU and memory; storage included; reserved hours; actual dates; original cohort ID and Q; failed and idle reservations; supplier S and inclusions; cooling, network and manufacture coverage; scenario version | Reconcile reservation telemetry with supplier primary boundary; billing alone is insufficient. Do not use a heterogeneous VM-hour without configuration qualification. Mandatory aggregation calculation: Allocate compatible hours and expand once; per reference flow | h | Each reservation | Actual booked interval including responsible idle resources | Actual provider, site and responsible subcontract segment | per declared reference flow | Provider primary activity and inclusion statement |
| cp_subcontract | transform | Accepted subcontract transformation | supplier_acceptance | subcontract ID; input data rights; input/output hashes; transformation and quality; accepted compatible units; failures and rework; original cohort ID and Q; supplier S and included stages; parent segment link | Read actual supplier output and acceptance; ensure no recursive duplication of the same transformation segment. Mandatory aggregation calculation: One accepted compatible service unit basis; per reference flow | Item(s) | Each subcontract | Actual subcontract and correction window | Actual provider, site and responsible subcontract segment | per declared reference flow | Primary acceptance, supplier boundary and segment provenance |
| cp_network | delivery | Packet data transport | network_activity | endpoint IDs; transfer direction; segment and interval; bytes sent/received; retransmissions; reserved capacity; idle pool; actual path; supplier S and inclusions; original cohort ID and Q | Reconcile endpoint and provider counters; separate transport from temporary processing storage and standalone storage. 1 GB=1000000000 bytes; do not count the same segment at both endpoints as two supplies. Mandatory aggregation calculation: Allocate actual compatible segment service; per reference flow | bytes; GB | Each segment and interval | Receipt, processing transfer and accepted delivery | Actual provider, site and responsible subcontract segment | per declared reference flow | Endpoint reconciliation and provider route/boundary |
| cp_followup | support | Finite internal event register, nonexchange | nonexchange_event | event ID; original cohort ID and Q; contractual deadline; performing process support; correction work scope; actual resource protocol cp_support_power; distinct correction/report intervals; versions; matching forecast key; pending scope; actual completion; unique once-only settlement key | Register finite actual duties and measure internal electricity through cp_support_power. Purchased support sessions cannot replace internal resources. Incremental completions replace only matched forecast remainder; retain prior actuals. | event register; linked native resource units | At obligation, revision and completion | Original contract through deadline and settlement | Actual provider, site and responsible subcontract segment | Nonexchange; settle actual resources to original Q once; per reference flow | Contract, actual work log, resource link and version chain |
| cp_waste | end_of_life | New waste and directed custody | weighed_custody_completion | same-serial waste ID; original generating cohort ID and Q; gross kg; waste designation time; battery/refrigerant/hazard screening; onsite/transit/operator opening; new generation; dispatch; receipt; completed input; signed return/transfer/loss adjustments with source destination direction time and paired parent/segment IDs; exclusive base or adjustment class; intermediate closing compartments; operator technology and entry/exit scope; supplier completed-input S and inclusions; outputs and unresolved downstream fates; forecast version and settlement key | Weigh actual gross equipment with calibrated scales and signed manifests; read operator completion certificates, not receipts alone. Isolate paired returns and verify both ends and each nonnegative compartment. Unknown fate stays a gap; no inferred air release. Mandatory aggregation calculation: custody; keep historical original Q; treatment only actual completed input; per reference flow | kg | Each generation, movement and completion | Original waste through final actual completion | Actual provider, site and responsible subcontract segment | per declared reference flow | Weighing, paired custody and operator completed-input certificate |
| cp_treatment | end_of_life | Actual completed dry shredding input | weighed_custody_completion | same-serial waste ID; original generating cohort ID and Q; gross kg; waste designation time; battery/refrigerant/hazard screening; onsite/transit/operator opening; new generation; dispatch; receipt; completed input; signed return/transfer/loss adjustments with source destination direction time and paired parent/segment IDs; exclusive base or adjustment class; intermediate closing compartments; operator technology and entry/exit scope; supplier completed-input S and inclusions; outputs and unresolved downstream fates; forecast version and settlement key | Weigh actual gross equipment with calibrated scales and signed manifests; read operator completion certificates, not receipts alone. Isolate paired returns and verify both ends and each nonnegative compartment. Unknown fate stays a gap; no inferred air release. Mandatory aggregation calculation: custody; keep historical original Q; treatment only actual completed input; per reference flow | kg | Each generation, movement and completion | Original waste through final actual completion | Actual provider, site and responsible subcontract segment | per declared reference flow | Weighing, paired custody and operator completed-input certificate |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| energy_and_pool | intake_electricity; transform_electricity; quality_electricity; support_electricity | E_kWh=meter_end-meter_start, or sum(W*h)/1000 from validated telemetry. Allocate physical pool E using finite nonnegative a_i/sum(a) when E>0 and sum(a)>0; known E=0 bypasses division. E_MJ=3.6*allocated_E_kWh; per-reference amount=E_MJ/Q once. Keep each process interval distinct. | meter readings or validated W and h; all pool drivers a; original cohort ID and Q; supplier coverage | Attributed native MJ per reference flow | `itu-l1410-2024` |
| asset_and_stock | server_manufacture; desktop_manufacture | For every original manufacture stage preserve original N0, finalized quantities with actual beneficiary cohort ID and Q, unique prior posting link and known quantity/vector basis, remaining unexpanded native R OR already expanded signed vector V. These portions are mutually exclusive; physical movement is nonexpandable after manufacture is posted/carried. Validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C, reconciled original histories and finite signed V before EVERY branch. Valid d=0 draws nothing and preserves all state even C=0 with residual burden. Positive d requires C>0. Native draw D=R*d/C, R_next=R-D; carried draw D_V=V*d/C, V_next=V-D_V; both C_next=C-d. Known-zero burden bypasses division after validation and still reduces capacity for positive use. Prospective evidenced revisions change only remaining C and preserve N0, finalized history, R and V; retirement assigns residual R or V to evidenced final beneficiaries, never erases it. Do not settle a retirement branch and then reuse its asset. Physical stock opening+receipts+inbound returns=useful commissioning+process spoilage+irreversible unused loss+outbound returns+closing, on one compatible count or mass basis; include unused loss manufacture with its own eligible native or carried status, not use only. Prior manufacture posted to the reporting cohort remains in its cumulative total once, with zero new call; unknown historic beneficiary/vector makes the full total unavailable. Candidate conserved-ledger policy; no default lifetime. | N0 and original stages; finalized beneficiary ID and Q and posting link; R or V; C and d; original Q; physical stock movements; supplier S and inclusions | Eligible native share or separately posted carried vector, with conserved history | `itu-l1410-2024` |
| supplier_expansion | cloud_compute; subcontract_processing; data_transmission; desktop_shredding | Keep native inventory quantities, supplier reference S and already expanded environmental vectors distinct. Allocate cohort-native amounts first. Only eligible unexpanded upstream product/service INPUTS call a compatible supplier once as q_native/S, with finite positive S, matched property and unit and explicit inclusions. Add direct elementary and carried cohort vectors directly, then divide by original finite positive accepted Q once. Waste generation outputs and reference output make zero supplier calls; treatment is a separate actual route input. A displayed per-reference calculation is equivalent reporting, not a second normalization. | eligible cohort native q_native; compatible positive supplier S and inclusions; direct or carried vectors; original cohort ID and Q | Once-expanded and once-normalized cohort result | `itu-l1410-2024` |
| custody | desktop_waste; desktop_shredding | Keep waste designation/generation, storage, dispatch, receipt and completed treatment separate, preserving original generating cohort ID and original Q for old waste. For each interval onsite_close=onsite_open+new_generation-dispatch+A_site; transit_close=transit_open+dispatch-receipt+A_transit; operator_close=operator_open+receipt-completion+A_operator. Each signed adjustment is an actual measured return/transfer/loss with source/destination/direction/time and paired parent/segment IDs, exclusively base or adjustment; internal debits/credits cancel. Verify intermediate nonnegative compartments, external boundaries and explicit unknown fates, not total closure alone. Opening, returns and transfers create no new generation or manufacture. Supplier S must match actual completed input; receipt alone cannot call completed treatment. Never redispatch already received waste at final completion. Actual replaces matched forecast or posts a versioned delta once to historical Q. No lifetime waste-obligation shares; this is actual operational treatment with original responsibility. | all three openings; new generation; dispatch and receipt; actual completion; directed signed adjustments and paired IDs; original generating cohort ID and Q | Separate custody balances and actual completed-input treatment | `itu-l1410-2024` |
| finite_event | support_electricity | A finite contractual correction, verification, data return or deletion duty is an event register cp_followup tied to original cohort ID and Q, actual performing-process resource protocols, deadline and unique versioned settlement key. It is not a purchased support exchange or a durable lifetime share. Include actual internal work, preserve pending/scenario scope and replace only the matched unperformed remainder with incremental actuals once. | event ID and deadline; original cohort ID and Q; actual cp_support_power resources; forecast match and version; pending scope; once-only settlement key | Actual plus explicit pending finite-event result | `itu-l1410-2024` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_function | accepted_service | Maintain input data rights, reproducible transformations, coverage, error thresholds, rejection reasons and signed acceptance; protect confidential contents with verifiable hashes | Contract and input/output validation evidence |
| quality_history | all inventory rows | Preserve original stage IDs, original cohort ID and Q, posting links, native versus carried status, complete stock/capacity/custody histories, supplier S and inclusions simultaneously | Reconciled ledgers and source-bound supplier records |
| quality_coverage | all processes | Declare spatial/time/technology representativeness, calibration, uncertainty, actual/scenario versions, failed and idle resources, pending duties and all missing route/identity fields; no default completion | Coverage and gap register with sensitivity analysis |

### Synthetic reconciliation examples, not empirical defaults

All quantities, beneficiary links and factors below are expressly synthetic. Component X is one abstract environmental inventory component in declared unit ux (not a measured emission, mass or impact score); finite signed components are allowed. Cohort A has original Q=4 equivalent accepted commissions, original data snapshots and authorized acceptance. All failures and idle work in this example belong to A; there is no zero-output final sink.

E1: Actual intake 3 kWh, transformation 9 kWh (successful 6, failed/rework 2, reserved idle 1), quality 2 kWh and provider support 2 kWh are distinct intervals. Total 16 kWh=57.6 MJ. A later finite internal correction event F1, original A/Q=4, adds actual 1 kWh and pending forecast 2 kWh, with a contractual deadline, cp_followup and cp_support_power. At partial state: actual electricity 17 kWh=61.2 MJ; pending 2 kWh=7.2 MJ is separately labelled. At final state a new incremental 2 kWh replaces that matched 2 kWh remainder once, retaining prior 1 kWh actual: total actual 19 kWh=68.4 MJ, pending zero. A supplier reference S=18 MJ with synthetic X=5 ux per S yields 68.4/18=3.8 calls and 19 ux, or 4.75 ux/commission after one Q division. The 16 kWh pool is not silently replaced by the follow-up amount. There is no cloud or subcontract supply in this branch; no coverage overlap. A separate optional VM example is 6 actual reserved h with compatible S=2 h/configuration, hence 3 supplier calls, never 6 calls to a 2 h supplier; it is excluded from the base totals.

E2: Native server manufacture stage SN has N0=2 Item(s), finalized 0.5 Item(s) posted historically to A/Q=4 by unique synthetic posting SN-P0 (supplier S=2 Item(s), X=20 ux/S, so historical X=5 ux), remaining eligible native R=1.5, remaining capacity C=60 reserved capacity-hours. A uses d=12, so D=0.3 Item(s), R_next=1.2, C_next=48; new supplier calls=0.3/2=0.15, new X=3 ux. Finalized 0.5+draw 0.3+remaining 1.2=2. Previously posted 5 ux stays in cumulative A once without a new call. Distinct carried desktop stage DC has N0=1 Item(s), all manufacture previously expanded, no eligible native R; finalized 4 ux historically posted to A/Q=4 under DC-P0 and remaining signed vector V=12 ux, C=40 h. A draws d=10: D_V=3 ux, V_next=9 ux, C_next=30 h, zero new manufacture calls. Carry 4 ux historical plus new 3 ux; do not delete the historic 4. A separate, expressly synthetic spare desktop stock ST has opening 3 Item(s), receipts 1, useful commissioning 2, process spoilage 0, irreversible unused loss 1 and closing 1. All 4 native manufacture portions are unexpanded at opening/receipt, supplier S=2 Item(s), X=8 ux/S; commissioned 2 transfer into a separate reusable account ST-U with original N0=R=2 and evidenced remaining aggregate capacity C=20 h, actual A draw d=20 h, so D=2 and C_next=R_next=0. Commissioning alone causes no manufacture draw. The lost 1 is separately and irreversibly settled to A. Thus actual capacity draw 2 plus lost 1 represent eligible 3 Item(s), 1.5 calls, X=12 ux. Closing 1 retains manufacture responsibility X-equivalent 4 ux, unexpanded; it is not assigned to A now. ST is separate from SN/DC. ST loss is not inferred as air; actual physical fate remains unknown and disclosed, so complete physical-fate coverage is unavailable. ST-U actual final capacity exhaustion and loss responsibility are expressly synthetic evidence; no default lifetime factor is invented.

E3: Alternative continuation branch after E2: a justified prospective revision changes SN C=48 to 96 only, preserving original N0=2, finalized history and native R=1.2. A later responsible cohort B with original Q=2 draws d=24: D=0.3, R_next=0.9, C_next=72. B gets 3 ux at the same S=2 Item(s), not A. For DC a separate revision C=30 to 60 preserves V=9 ux and no eligible native R; B draws 15, gets 2.25 ux, V_next=6.75, C_next=45. These hypothetical later draws are excluded from base A totals. Alternative immediate retirement instead settles SN remaining 1.2 Item(s) and DC 9 ux to evidenced final beneficiaries; it cannot be combined with the continuation branch. Valid N0=2,R=1.2,C=0,d=0 preserves R and history with no division; positive d with C=0 is invalid until an evidenced prospective revision or retirement. Validate negative/nonfinite state before zero-burden bypass; valid R=0,C=5,d=2 draws zero manufacture, C_next=3.

E4: Historical waste W0 is synthetic, original generating cohort H/Q=5, distinct from A. Its supplied feed is expressly synthetic operator-qualified de-energized desktop waste without batteries, refrigerant or hazardous constituents; no removed components are included in this feed. This does not establish that arbitrary electronics have that condition. Period opens onsite=3 kg, transit=1 kg, operator=2 kg; new designation=2 kg, dispatch=4 kg, receipt=3 kg, actual completed shredding=2 kg. With zero adjustments, closings are onsite=1, transit=2, operator=3 kg. Total 6 kg pending plus 2 completed equals opening 6 plus generation 2. Completed-input supplier S=4 kg gives 0.5 calls, X=6 ux/S, hence actual H X=3 ux, 0.6 ux/reference. Remaining 6 kg scenario is separately 9 ux, not actual. An isolated paired return R1 then departs operator to transit: adjustments operator -1/transit +1, intermediate compartments 1/3/2 kg; arrival transit to site: transit -1/site +1, final 2/2/2 kg. New generation and completed treatment remain unchanged, paired IDs prevent double counting. Next interval has no new generation: first receive the existing transit 2 kg without redispatching it, operator becomes 4; then dispatch the actual onsite 2 kg, receive 2 kg, operator becomes 6; finally complete 6 kg, all compartments zero. Only 6/4=1.5 incremental calls replace the matching 6 kg forecast. Retain prior actual 2 kg: cumulative completed 8 kg, 2 total calls, 12 ux, or 2.4 ux/H-reference. Never count the initial 8 kg as a new final increment or redispatch the already received 4 kg. Dry shredding output fractions and downstream metal/plastic fates remain unquantified gaps, with no default recovery credit.

E5: Base A cumulative final X includes actual final electricity 19, SN historic 5 plus new 3, DC historic 4 plus new 3, and ST new 12: total 46 ux/4=11.5 ux/reference. Incremental newly represented X is 19+3+3+12=37 ux/4=9.25; historic 9 ux/4=2.25 remains once. No E3 branch, optional VM or H treatment is included. Unknown historical posting basis would make the full total unavailable, not justify retaining this numeric sum. This X arithmetic is closed for the expressly declared component and inputs; unknown stock fate, shredding outputs and unrepresented material routes prevent a complete LCA claim.

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| functional_validity | all relevant processes | Reject missing documented data rights and processing authorization, output acceptance, quality evidence, original cohort ID or original finite positive Q. Byte volume, row count, invoices or model predictions alone do not establish accepted function. Compare only equivalent transformations, coverage, quality, timing and duties. | `un-cpc3-2025` |
| inventory_validity | all relevant processes | Verify one atomic exchange per card, UUID identity from direct official response and property/unit support separately, owned protocols and sources, supplier inclusions, nonoverlapping allocations, finite domains and single normalization. Unresolved UUIDs remain blank; count support cannot verify service identity. | `itu-l1410-2024` |
| history_validity | all relevant processes | Audit original stage and prior posting chains, stock loss, all beneficiaries, capacity zero/draw zero branches, residual retirement responsibility, directional custody and incremental actual/forecast replacements. A conserved numerical subtotal cannot repair an unknown historical beneficiary or fate. Report actual incremental and cumulative cohort totals separately. | `itu-l1410-2024` |
| coverage_validity | all relevant processes | Report checks performed, skipped, errors, uncertainty and completeness separately. No claim of full study qualification, scientific approval, current legal compliance, complete TIDAS validation or complete LCA from this starter alone. Material unmeasured routes, unknown original postings, pending obligations and downstream waste fates remain named gaps. Any avoided impact requires its own justified comparative study. | `itu-l1410-2024` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground accepted client-data processing service dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Equivalent accepted processing commission with matching data rights, function, quality, period, region and finite duties |
| excluded_use | Original data/software/media manufacturing substitute; independent storage/data management; financial transactions as physical exchanges; unsupported avoided-impact claims |
| required_metadata | Original cohort ID and Q; all eight reference qualifiers; route and provider scope; supplier S and inclusions; histories and source provenance |
| required_quality_disclosure | Measured/modelled split, all unresolved flow/support identities, missing material routes, historical postings, pending duties, downstream fates, actual and scenario status, uncertainty and incomplete coverage |
| update_trigger | Ownership, input/output schema, transformation, quality, supplier boundary, technology, resources, capacity history or finite-duty version changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Ver. 3.0 Explanatory Notes, 30 June 2025, pp. 413, 417-419, 430-432. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Category identity, client-data processing relationships and boundaries of 83720/83710/83159 only; no LCA factors or allocation policy |
| itu-l1410-2024 | standard | ITU-T L.1410 (11/2024), clauses 7.2.2.4, 7.2.3.5, 7.3.2, 7.3.3, PDF pp. 35, 45-47, 55-59. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT functional scenario, infrastructure/support lifecycle and allocation principles; candidate ledger/event/route requirements are author implementation requiring primary evidence. Selected clauses only, no whole-standard compliance claimed. No default factors, life or treatment recipe adopted |
