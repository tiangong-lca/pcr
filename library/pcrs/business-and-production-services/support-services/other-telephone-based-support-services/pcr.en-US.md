---
pcr_id: pcr.business-and-production-services.support-services.other-telephone-based-support-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# After-hours live business call answering with message delivery

## 1. Scope and Applicability

This PCR covers an independent provider's live answering of one connected, non-urgent incoming business call outside the subscribed business client's normal hours, followed by verified electronic delivery of its message to the client's designated receiving function. The subscribing business receives the service. A caller may be an existing or prospective customer of that business. The recipient's later contact with the caller is outside this reference flow. CPC 3.0 subclass 85929 includes telephone answering and other support such as wake-up services. This PCR covers only the live answer-and-message route. Answering substantive inquiries, processing orders or appointments, soliciting contributions, telemarketing and other call centre work under 85921 are outside the scope. [Source: `unsd-cpc-live-answering-2025`]

AnswerConnect's historical Two Men and a Truck franchise case describes replacing a standalone voicemail route with an external live answering team. The recipient's firsthand account confirms getting messages electronically after the provider handled incoming calls. The franchise retained its own response function. In Ruby's separate Broker Network case, the client describes Ruby's actual live overflow support and its forwarding of messages to the appropriate recipient function, with their own staff handling later callbacks. That case supports distinguishing answering and message handling from direct transfer and follow-up. Its public account does not establish the channel or a matched after-hours call. The two cases supply evidence of performed services and role boundaries. They provide no exact per-call link, timing, service term, fee, acceptance record or physical resource values suitable for an inventory. [Sources: `answerconnect-twomovers-case`, `ruby-broker-network-case`]

Exclude wake-up calls, automated or standalone voicemail, transfer-only calls, dedicated telecommunications service as an output, outbound calls, directory assistance, sales and advisory tasks, booking, emergency, safeguarding and clinical work. Preserve only minimum linkage and status records and aggregate resource data. The study records do not retain message contents, call audio, phone numbers, personal or exact site addresses, routing or access details, or security or emergency information.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.other-telephone-based-support-services |
| classification_refs | CPC 3.0 85929, narrower than the full subclass |
| covered_products | Live outsourced non-urgent after-hours business answering with an independently verified electronic message delivered for the same connected call |
| excluded_products | Unanswered or abandoned calls, transfers alone, software-only voicemail, telecommunications output, outbound work, wake-up service, sales, inquiries, orders and appointments, emergencies and clinical service |
| representative_product | One connected call answered by a person and matched to one verified message receipt by the subscribed client's designated function |
| production_route | Staff the contracted answering period → record an eligible connected live call → verify electronic message delivery and any correction → reconcile one successful handoff |
| market_state | Delivered and reconciled answer-and-message service, with recipient-side confirmation |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Answer one qualifying inbound after-hours business call by a live operator and electronically deliver the message to the subscribed client's designated receiving function |
| How much | One connected call with a completed live answer and one verified handoff |
| How well | The same opaque call key links the eligible live answer within the agreed after-hours window to recipient-side receipt by the declared cutoff. Any material delivery discrepancy is corrected or ruled out by reconciliation. |
| How long or cycle | The active service starts at the verified live answer and ends with confirmed receipt and resolution of linked handoff discrepancies at the declared observation cutoff. Include attributable staffed capacity from the matched period. |
| reference_flow_link | `delivered_answer` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Verified live telephone answer with delivered electronic business message |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | External provider and existing business service eligibility; agreed after-hours window and ordinary non-urgent call class; opaque call key and verified human answer; recipient-role and electronic receipt status; duplicate and correction status and observation cutoff; staffed cohort and covered activity period; resource geography at an appropriate aggregation; infrastructure and supplier coverage and allocation |

Count one only after the same eligible call and valid electronic handoff reconcile. A registered send without recipient-side delivery evidence, a connection without a live answer, a duplicate or an unrelated answering event cannot establish a completed output. Multiple attempts or corrective messages within a successful handoff add no reference units. The client's callback and response timing are independent of the completion decision.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_answer_delivery` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use cp_handoff to verify one qualifying connected human answer and one successful electronic message delivered to the matching recipient function. |
| `resource_energy` | ready_electricity, answering_electricity, handoff_electricity | Energy | kWh | Use actual site and period electricity. Convert documented recorded energy units where necessary. Separate measured exchange amounts from the accepted delivery denominator. |
| `communications_time` | inbound_voice, message_workspace | Time | min or h | Match delivered connected minutes and measured workspace resource hours to their respective provider inventories. Round or convert only with a documented basis. Neither service unit defines the reference count. |
| `device_lifetime_share` | headset_manufacture, workstation_manufacture | Number of items | Item(s) | Allocate manufacture using attributable use and justified total lifetime use for the actual device. Record operating power within its actual facility or service boundary. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual after-hours staffed capacity is available for the subscribed business, and an eligible reportable call enters the stated service window |
| starting_condition_role | foreground_start |
| product_classification_scope | Independent live answering and verified electronic message delivery for one non-urgent inbound business call |
| recursive_input_rule | Include attributable staffed workplace, device, connection and message workspace resources once. Link measured access and provider coverage without retaining access technology or routing information. Avoid counting bundled resource loads again. |
| upstream_dataset_requirement | Verify resource geography, date, actual energy supply and equipment coverage, and scope and units of purchased connection and message workspace services. Identify missing upstream data. |
| disclosure | Agreed coverage and matched cohort, accepted call and handoff counts, verification cutoff, digital correction scope, device, utility and supplier coverage, allocations and missing evidence |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_staffed_readiness` | Keep the provider's actual contracted after-hours staffed readiness and attributable waiting capacity in the foreground. Meter or allocate observable resource use in the same staffing period. Do not infer hours, staffing or call duration from case publicity. | answerconnect-twomovers-case, ghg-product-standard-2011 |
| `boundary_live_message` | Include actual human answering, attributable message preparation, verified electronic handoff and work on linked correction or delivery retries. Require the same eligible call and valid recipient-side confirmation. Treat unsuccessful attempts and duplicate messages as assessment records and account for their actual resource use without treating them as delivered outputs. | unsd-cpc-live-answering-2025, answerconnect-twomovers-case, ruby-broker-network-case |
| `boundary_other_services` | Keep the client business's response or next-day callback, call transfer alone, independent carrier activity outside purchased service scope, and further customer resolution outside this foreground. Separately assess ordered sales, advice, appointments, emergency and clinical work and standalone voicemail. | unsd-cpc-live-answering-2025, answerconnect-twomovers-case, ruby-broker-network-case |
| `boundary_minimized_evidence` | Use provider and recipient scope attestations and non-identifying event status. Use opaque linkage keys independent of caller number, identity and message. Keep actual device and upstream resource evidence at the level needed for the inventory. Exclude call content, audio, telephone numbers, caller and recipient personal identities, precise addresses and access or emergency information. |  |

## 6. Process Inventory Structure

Screen actual facility energy, separately metered heating or cooling, manufacture and use of operating devices, purchased inbound connection and workspace, network and storage, consumed material, waste and site releases. Add a separate atomic exchange for any actually material unscreened use, with a compatible measurement and inventory. Document evidenced absence, independently operated excluded activity and unresolved quantities separately. Reconcile overlapping shared power and supplier coverage before adding quantities. Callers' personal equipment and recipient-side follow-up belong to separate activities.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| ready | Maintain verified staffed after-hours capacity | required | The eligible service's actual staffed readiness period and common resource loads are recorded | foreground_production | per reference flow |
| answer | Answer a connected non-urgent business call | required | Provider records confirm live answering within the agreed service scope | foreground_production | per reference flow |
| deliver | Deliver the electronic message and reconcile receipt | required | Actual receipt and any corrections match the same qualifying answered call | foreground_production | per reference flow |

### Process: Maintain verified staffed after-hours capacity (`ready`)

#### Inputs

##### Product flows

###### Staffed readiness alternating-current electricity (`ready_electricity`)

Record actual provider workspace electricity attributable to staffed readiness, including verified waiting loads. Exclude already assigned active power from this shared load. Allocate shared readiness with an evidenced staffed workplace resource driver and an observed period.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured staffed readiness electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ready_power`

### Process: Answer a connected non-urgent business call (`answer`)

#### Inputs

##### Product flows

###### Active answering alternating-current electricity (`answering_electricity`)

Record provider electricity for actual active answering work. Use measured site or device records with allocation for shared loads. Reconcile overlapping workplace, readiness and purchased service amounts.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured active answering electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_answer_power`

###### Purchased inbound telephone connection (`inbound_voice`)

When purchased separately for this work, use actual measured connected voice minutes and the corresponding service inventory. Account for already covered power and infrastructure once. Record quantity and scope without dialled numbers, external addresses or access details.

- Selected flow: Inbound telephone voice connection service
- Flow property / unit: Time / min
- Amount rule: Attributable delivered connection minutes per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_voice`

###### Operator headset manufacture share (`headset_manufacture`)

If used, assign the attributable manufacture share for the actual operator headset across its supported lifetime use. Document coverage independently of a supplier bundle. Operational loads are within the relevant electricity or purchased service boundary.

- Selected flow: Operator telephone headset
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable headset manufacture share per reference flow.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_headset`

###### Operator workstation manufacture share (`workstation_manufacture`)

When a workstation is actually used, allocate its verified manufacturing inventory once across all attributable stages and supported lifetime use. Reconcile standby or support uses in the same device total.

- Selected flow: Desktop operator workstation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable workstation manufacture share per reference flow.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_workstation`

### Process: Deliver the electronic message and reconcile receipt (`deliver`)

#### Inputs

##### Product flows

###### Message handoff alternating-current electricity (`handoff_electricity`)

Measure or allocate actual provider power for message preparation, handoff confirmation and related corrections. Reconcile shared meters and purchased platform scope before including additional quantities.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured handoff electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_handoff_power`

###### Purchased message delivery workspace hosting (`message_workspace`)

If separately purchased and actually used, account for attributable hosted workspace resource hours through handoff, including the observed relevant verification and correction loads. Match capacity and compatible provider inventory. Keep only resource and coverage records.

- Selected flow: Electronic message workspace hosting service
- Flow property / unit: Time / h
- Amount rule: Attributable measured delivery workspace resource hours per reference flow.
- Value mode: `foreground_record`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_workspace`

#### Outputs

##### Product flows

###### Verified live telephone answer with delivered electronic business message (`delivered_answer`)

Recognize one when the actual connected call received a human answer within the scoped service and evidence shows that its valid message reached the client's designated receiving function. Resolve linked duplicates and material handoff mismatches within the observed cutoff. A later callback is independent.

- Selected flow: Verified live telephone answer with delivered electronic business message
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_handoff`
- Sources: `answerconnect-twomovers-case`, `ruby-broker-network-case`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `allocation_period` | Separate directly measured active answering, handoff and staffed-ready loads where feasible. For the remaining shared resource, allocate to the actual contracted cohorts using demonstrated usage drivers, such as supported reserved operator-seat minutes for shared standby or occupied equipment use for shared active load. Use totals for the same metered service period. | ghg-product-standard-2011 |
| `allocation_unsuccessful` | Reconcile disconnected, abandoned, wrong-scope, duplicate and undelivered events and any rework separately. Include actual in-scope unsuccessful work in the contracted period resource inventory where causally attributable. Eligible successfully delivered calls alone form the accepted output denominator. Keep zero-success periods in resource reporting with no normalized output for that period. | ghg-product-standard-2011 |
| `allocation_deduplicate` | Count each meter, device share or supplier coverage once. Subdivide bundle coverage before estimating any residual workload. Use measured resource drivers and documented reservations. Fees and advertised staffing or call volumes do not measure usage. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_ready_power` | ready | ready_electricity | Meter and aggregate staffing records | Site class, energy, period, actual staffed ready time and shared use driver, active loads separated | Reconcile observed readiness and staffed capacity with measured site resource use | kWh | Each measured staffing period | Actual declared coverage and readiness | Provider workspace aggregate geography | per reference flow | Meter or bill, non-identifying staffing and allocation record |
| `cp_answer_power` | answer | answering_electricity | Meter or bill and aggregate answering work log | Site class, kWh, period, actual activity and total driver, shared meter scope | Reconcile actual active work with metered resources and deduct overlapping readiness | kWh | Each measured interval | Live answering period tied to the cohort | Actual provider operation geography | per reference flow | Meter evidence and role and workload record |
| `cp_voice` | answer | inbound_voice | Supplier duration and boundary record | Service period, measured connected minutes, attributable use, included resource boundary | Match actual delivered duration to supplier unit and approved scope using aggregate records | min | Each measured or billed period | Qualifying period and connected activity | Verified service region at aggregate level | per reference flow | Supplier scope, metered duration and allocation evidence |
| `cp_headset` | answer | headset_manufacture | Equipment register and use record | Headset asset profile, attributable device use, lifetime use and covered work | Reconcile same-device attributable and total lifetime use and match manufacture inventory | Item(s) | Each device in the period | Work window across attributable stages | Covered operating device scope | per reference flow | Equipment record and supported manufacture and lifetime-use evidence |
| `cp_workstation` | answer | workstation_manufacture | Equipment register and use record | Workstation scope, actual use and supported lifetime-use basis, supplier overlap | Allocate actual attributable use using verified lifetime use for each asset once | Item(s) | Each device in the period | Attributable work across all covered stages | Actual provider workstation scope | per reference flow | Asset and use record and compatible manufacturing inventory |
| `cp_handoff_power` | deliver | handoff_electricity | Power and delivery workload record | Site class, interval, kWh, attributable handoff, correction and shared use totals | Match delivery and correction work to energy evidence and remove prior accounted shares | kWh | Each measured interval | Preparation of message through handoff observation cutoff | Covered provider operations geography | per reference flow | Meter or bill, matching activity and resource coverage ledger |
| `cp_workspace` | deliver | message_workspace | Supplier workload and service record | Provider region and capacity, measured resource hours, scope and included resources | Reconcile actual hosting activity with compatible allocated supplier inventory and other included resources | h | Each applicable measured period | Handoff and correction through observation cutoff | Verified supplier region | per reference flow | Redacted resource record and documented provider boundary |
| `cp_handoff` | deliver | delivered_answer | Paired non-identifying activity and delivery status records | Opaque call key, subscribed service eligibility, live answer flag, recipient role and verified delivered status, duplication and correction outcome, cutoff status | Match the same eligible call to verified recipient-side receipt after resolving duplicate or identified delivery errors. Use agreed cutoff. | Item(s) | Once per eligible closed handoff | Covered answer and electronic delivery interval | Provider and designated receiving function records | per reference flow | Paired status and receipt evidence, scope confirmation and cutoff reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- |
| `count_delivered_answer` | delivered_answer | Count one after cp_handoff confirms eligible live answer and verified electronic receipt. Group duplicates and corrections under the same opaque call key. | cp_handoff | Accepted answer count in Item(s) |  |
| `allocate_work_period` | ready_electricity, answering_electricity, inbound_voice, headset_manufacture, workstation_manufacture, handoff_electricity, message_workspace | Sum measured directly assigned loads and nonoverlapping shared portions. Multiply remaining measured common use by attributable driver divided by the corresponding total driver. Use documented lifetime use for manufacture. Divide the eligible cohort amounts by its verified delivered answer count when positive. Preserve the exchange numerator unit. | cp_ready_power, cp_answer_power, cp_voice, cp_headset, cp_workstation, cp_handoff_power, cp_workspace, cp_handoff | Recorded physical or service exchange amount per reference flow | ghg-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_eligible_delivered` | delivered_answer | Verify external service and after-hours eligibility, connected human answer and one matched recipient-side electronic message receipt. Document corrections and observation completeness. | Approved scope and paired non-identifying event and receipt evidence |
| `quality_cohort_reconciliation` | all inventory rows | Reconcile agreed period and actual staffing, connected and unserved activity, upstream overlap and measured unit. Keep failed case and missing-resource status distinct. | Measured resource and staffing records, cohort counts, allocation and supplier coverage evidence |
| `quality_privacy` | all inventory rows | Store only limited opaque keys, permitted scope or status and resource records. Exclude caller and recipient contact details, content or audio, precise addresses or access methods, security and urgent or clinical information. | Minimized data fields and non-identifying proof of receipt and scope |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_live_and_received` | Confirm one actual live answered inbound ordinary call in scope and one reconciled electronic message received by the designated client function. Online claims, queued delivery, missed calls and transfer-only events do not count. A client callback has no eligibility role. | unsd-cpc-live-answering-2025, answerconnect-twomovers-case, ruby-broker-network-case |
| `validate_scope` | Verify subscribed external service, actual after-hours coverage, ordinary business and message-only scope. Exclude transaction handling, advice, urgent or clinical work, and standalone communications services. | unsd-cpc-live-answering-2025 |
| `validate_resource_match` | Verify an accepted one-item denominator and matched measured numerator units. Reconcile idle staffing, active work, failed or corrective activities and supplier scopes before reporting the footprint. | ghg-product-standard-2011 |
| `validate_safe_reporting` | Verify privacy-minimized evidence and check that coverage gaps, unavailable amounts and measured absence are separately recorded. The footprint remains incomplete if a material resource or receipt proof lacks support. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Unit process or linked foreground inventory for one verified after-hours live answering and electronic message delivery service |
| downstream_use | Environmental modelling of comparable outsourced answering and message handoff |
| allowed_use | Equivalent subscribed client role, non-urgent answer and receipt scope, staffed coverage and resource allocation |
| excluded_use | Caller or recipient follow-up, telecom infrastructure alone, voicemail software alone, substantive customer service, urgent or clinical work, or communications or security design |
| required_metadata | Reference qualifier set, scope and opaque status linkage, receipt cutoff, aggregate resource geography, workload and supplier boundary and allocation |
| required_quality_disclosure | Actual staffed and shared coverage, unserved and corrected events, resource estimates, unsupported scope and traceable uncertainty |
| update_trigger | Changes in service hours, client and provider roles, delivery acceptance, supplier boundaries, device or energy use and measured activity coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-live-answering-2025 | official_guidance | [UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=458), p. 458, subclasses 85921 and 85929 | Telephone answering and distinctions from order taking, providing information and telemarketing |
| answerconnect-twomovers-case | literature | [AnswerConnect, Movers Opt for Live Answering After Hours](https://www.answerconnect.com/blog/client-stories/moving-company-opts-for-live-answering-after-hours/), opening franchise account and after-hours live answering section | Historical independent provider and subscribed recipient, live answering and actual electronic message receipt, with prior voicemail and later response treated separately |
| ruby-broker-network-case | literature | [Ruby, The Broker Network case study](https://assets.ruby.com/hubfs/Downloadable%20Assets/Case%20Studies/Case_Study_Broker_Network.pdf#page=2), p. 2, client statements on live overflow answering and message forwarding | Corroborates live answering, message handoff to a recipient function and separate client follow-up, without proving channel or matched after-hours call |
| ghg-product-standard-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf#page=65), Ch. 9, tables 9.1–9.2 | Resource subdivision and causal attribution of shared loads |
