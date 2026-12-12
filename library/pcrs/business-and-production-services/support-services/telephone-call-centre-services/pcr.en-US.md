---
pcr_id: pcr.business-and-production-services.support-services.telephone-call-centre-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Contracted inbound telephone information service

## 1. Scope and Applicability

This method covers a contracted provider operating a live-agent inbound telephone line that answers non-emergency customer inquiries on a client's behalf. The work comprises intake, information lookup, giving an answer under the client's approved rules, and recording the outcome. Initial interactive voice response (IVR) or call routing may precede the agent. The provider's service obligation covers the handled inquiry.

The UN explanatory notes include providing information for clients in CPC 3.0 subclass 85921. This method covers only that informational route. Telephone order-taking, solicitation and telemarketing are also in 85921 and have distinct outputs. Passive telephone answering that only takes a message, and wake-up calls, belong to adjacent subclass 85929. Supplying agents for a client-operated service, supplying carrier transit or a hosted platform alone, automated self-service without a live agent, outbound campaigns, emergency triage or dispatch, and completing account transactions or downstream casework have other service functions. The underlying client product or public programme is outside the service boundary. Source `unsd-cpc3-85921`.

The RCN–Sitel agreement documents contracted live inbound operation, queue entry, abandoned calls, talk, hold and after-call work, and answering questions about service features. Its contract also contains transactions and technical support outside this PCR. The DWP award documents supplier-managed hybrid operation using the buyer's telephony platform. These illustrate contractual and operational configurations. Use the study's own information scope, opening hours, language coverage and agreed answer-quality and performance criteria. Sources `rcn-sitel-sow`, `dwp-c4007-award` and `copfs-enquiry-review`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.telephone-call-centre-services |
| classification_refs | CPC 3.0 85921, Telephone call centre services (narrower scope) |
| covered_products | Contracted live-agent inbound telephone answers to eligible non-emergency customer-information inquiries |
| excluded_products | Message-taking and wake-up calls, staffing, standalone carrier or platform supply, automated self-service, outbound campaigns, telephone orders and solicitation, emergency response, account transactions and downstream case resolution |
| representative_product | One eligible inbound telephone information inquiry answered by a live agent |
| production_route | Provider service ingress → routing and queue → live-agent inquiry identification and answer → documented qualifying disposition |
| market_state | Contracted customer-information service delivered to the caller and evidenced by the provider's qualifying disposition at closure |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver an authorized client-information answer by telephone to a customer who initiated the contact |
| How much | One distinct eligible inquiry answered and closed under the declared service profile |
| How well | A live provider agent gives the requested information using the approved information and handling rules, and the outcome is recorded as answered under the agreed disposition and quality procedure. Compare services with equivalent inquiry mix, language, accessibility, opening hours, answer quality and waiting/abandonment profile. |
| How long or cycle | From entry at the declared provider service ingress through live answer and after-call disposition. Join internal transfer legs and linked retries for the same inquiry. Declare the linkage and closure window and use the final qualifying disposition. |
| reference_flow_link | `answered_inquiry` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Eligible inbound telephone information inquiry answered by a live agent |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Client and provider responsibilities; eligible inquiry topics and mix; non-emergency customer group; voice channel and live-agent handling; language and accessibility; opening hours and time zone; agreed disposition, quality and performance criteria; ingress and end point; retention and linkage window; provider sites, home-working and host regions; equipment and telephony responsibility; reference-closure and resource observation period; excluded functions and unresolved layers |

`item` is a count of eligible accepted outcomes. Availability hours, seats, voice minutes, calls connected, and agent handle time characterize the service and its resource use. They cannot serve as the output count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items | item | Count one final qualifying disposition for each distinct inquiry in cp_inquiry. Apply the same per reference flow normalization to each inventory row. |
| voice_minutes | carrier_voice | Time | min | Match the network segment and carrier metering convention. Convert measured seconds to minutes by dividing by 60. Preserve separately the elapsed and billed minutes when interval rounding or concurrent legs changes the result. |
| electricity_unit | office_electricity; platform_electricity | Energy | kWh | Preserve the actual supply type, geography and meter boundary. If energy is recorded in MJ, divide by 3.6 to obtain kWh. Partition shared meter totals before normalization and keep the reconciliation. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An inbound telephone attempt enters the number, platform or queue entry point declared for the contracted information line, with the client information and handling rules available |
| starting_condition_role | Include routing, IVR and queue activity attributable to the line from that point, followed by agent handling and disposition. Reconcile separately provisioned upstream voice carriage with the ingress and transport boundary. |
| product_classification_scope | Contracted live inbound provision of customer information by telephone, within part of CPC 3.0 85921 |
| recursive_input_rule | For subcontracted live handling of the same inquiry, use either the attributable upstream handling service or its underlying inventory. Link its records to the original inquiry, close the outcome at the same declared gate and count it once. |
| upstream_dataset_requirement | Match the supplier, delivered service unit, actual network or host region, study period, technology and included life-cycle layers. Include attributable equipment manufacture, maintenance and retirement and network or hosting burdens; disclose unevidenced layers. |
| disclosure | Declare the ingress, eligible information scope and disposition rule, client/provider/supplier responsibilities, resource and time coverage, data and recording retention, allocated and unassigned burdens, and excluded stages |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_intake | inbound route | Include the line's provisioning, routing, IVR, queued and abandoned attempts, and required fallback and service readiness attributable to the line. Caller devices and general caller access beyond the contracted transport lie outside the provider gate. Purchased or client-provisioned carriage attributable to the service remains an upstream input. | rcn-sitel-sow; aws-connect-contact-records; itu-l1410-2024 |
| b_disposition | live handling and end point | Include live talk, hold, approved information lookup, internal transfers and wrap-up. If an internal transfer produces the qualifying answer, count one outcome against the original inquiry. External referral-only, message-only, misroute, disconnection, failed transfer, abandoned attempts and unresolved outcomes contribute no reference output. Keep their attributable operating burden. Downstream recipient work and the client's subsequent action are outside this method. | unsd-cpc3-85921; rcn-sitel-sow; aws-connect-contact-records; dva-transfer-protocol |
| b_support | equipment, facilities and suppliers | Include attributable on-site and remote agent equipment and electricity, facilities and required coverage, supervision, knowledge-base support, quality review, and the actual routing, case record, hosting, recording, retention, backup and network resources used. Include a client- or supplier-provided layer when it serves the contracted line. Document operating and embodied layers. Reconcile all overlaps, including energy and equipment embedded in purchased services. | dwp-c4007-award; rcn-sitel-sow; aws-connect-contact-records; itu-l1410-2024 |
| b_site_screen | material route additions | Screen each location for actual heating, backup fuel, cooling water, refrigerant leakage, replacement equipment and e-waste handling. Record each material attributable exchange separately with an identified flow and matched evidence. For a supported ICT or facility layer with missing inventory, disclose the omission and its effect on completeness. | itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| ingress | Receive and route inbound attempts | required | Capture attempts and route or terminal event from the declared ingress | Request, IVR, queue and abandonment records | per reference flow |
| handle | Handle the inquiry with live agents | required | Capture connected agent legs, hold, lookup, transfers and rework | Information delivery and associated agent activity | per reference flow |
| close | Record the final disposition | required | Only an eligible delivered answer qualifies as an output | Reference output and disposition audit | per reference flow |
| support | Provide operating capacity | required | Attribute actual voice, ICT, facility and other service resources | Inventory booked once to the relevant physical or purchased layer | per reference flow |

Ingress and handling records document the activity chain. Book the physical and purchased exchanges once in the support inventory, retaining the links to their operating intervals and service profile.

### Process: Receive and route inbound attempts (`ingress`)

Record provider ingress, IVR and queue path, abandonment, disconnect and whether a live agent was reached in `cp_inquiry`. Do not infer the disposition from an accepted network call.

### Process: Handle the inquiry with live agents (`handle`)

Record the reason for contact, the agent answer or referral outcome, connected talk, hold, internal and external transfer legs, and wrap time. Preserve failed work and join retry and transfer records when there is verified linkage.

### Process: Record the final disposition (`close`)

#### Outputs

##### Product flows

###### Eligible answered inbound telephone information inquiry (`answered_inquiry`)

An eligible inquiry reaches the reference gate when its authorized live answer is delivered and the final answer disposition meets the contracted quality procedure. A linked correction to the same inquiry does not create a second output. Count separate topics within one call only when each has its own verified eligible inquiry key and qualifying answer. Use verified case or outcome linkage for a retry, rather than a telephone number alone.

- Selected flow: Eligible inbound telephone information inquiry answered by a live agent
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_inquiry`
- Sources: `unsd-cpc3-85921`; `rcn-sitel-sow`; `copfs-enquiry-review`

### Process: Provide operating capacity (`support`)

#### Inputs

##### Product flows

###### Agent workplace grid electricity (`office_electricity`)

Apply to the metered grid electricity for provider-operated workplaces and the measured or documented attributable share of remote work. Include workstation operation and the service's share of office lighting, ventilation and standby. Keep district heat, fuel and other supplies as separate exchanges when applicable.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered grid electricity per reference flow. See cp_workplace.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_workplace`
- Sources: `dwp-c4007-award`; `itu-l1410-2024`

###### Operated telephony-platform site grid electricity (`platform_electricity`)

Apply to an operated platform site with grid electricity. Reconcile telephony and case-system load with measured facility overhead, including cooling and standby. Partition a meter shared with the workplace. Use the bought service coverage for overlapping supplier loads.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered platform electricity per reference flow. See cp_platform_site.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_platform_site`
- Sources: `itu-l1410-2024`

###### Purchased inbound telephone carriage (`carrier_voice`)

Apply to separately supplied voice carriage used by the service when a matched supplier inventory covers the actual carrier minute. Match number, segment, direction, duration convention and supplier technology. Separate other material network services and any non-overlapping transfer leg with its own exchange and supplier coverage.

- Selected flow: Inbound telephone call carriage service
- Flow property / unit: Time / min
- Amount rule: Attributable carrier minutes per reference flow. See cp_carrier.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_carrier`
- Sources: `rcn-sitel-sow`; `itu-l1410-2024`

###### Separately supplied hosted telephone routing (`hosted_routing`)

Apply when the hosted telephony routing capacity is supplied as a service and an evidenced capacity-hour matches the purchased service and its life-cycle dataset. For another delivered unit, use its separately verified flow, unit and inventory, or disaggregate the supplier burden. Separately supplied case-system hosting, recording storage and other material services need their own exchanges when outside the contracted routing coverage.

- Selected flow: Hosted telephone call routing service
- Flow property / unit: Time / h
- Amount rule: Attributable supplied routing capacity-hours per reference flow. See cp_hosted.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosted`
- Sources: `dwp-c4007-award`; `aws-connect-contact-records`; `itu-l1410-2024`

###### Agent laptop manufacture share (`laptop_share`)

Apply if a laptop serves the agent workload, including a client-supplied device. Use the actual configuration and documented use and life. Model other devices, such as an agent headset, desk telephone or switch, in separate equipment exchanges when material. Keep repair and end-of-life coverage visible and reconcile any layers already carried by the supplier dataset.

- Selected flow: Portable laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable manufactured laptop share per reference flow. See cp_assets.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct | dedicated and shared delivery | Assign dedicated resources and known work directly by meter, supplier statement, asset or event. Preserve idle readiness, failed work, retries and other line-specific support inside the service numerator. A staffed seat, handled leg or unresolved inquiry is an operating record and confers no co-product credit. | rcn-sitel-sow; itu-l1410-2024 |
| a_shared | shared premises, operations and platform | Subdivide unlike channels and contracts. Attribute variable agent-dependent resources by evidenced active handling and wrap time, and reserved capacity and standby by capacity made available to the service, such as scheduled staffed seat-hours. Use suitable measured drivers for facility, network and hosting loads, such as occupied area-time, served voice minutes or metered tenant workload. State which layers and activity the drivers represent, reconcile all shares to the measured or supplied total and test sensitivity for consequential proxies. | rcn-sitel-sow; dwp-c4007-award; itu-l1410-2024 |
| a_assets | shared equipment and capital | Use the observed or documented total service life and the fraction of resource use attributable to the service during the observation period to assign the equipment life-cycle burden. Deduplicate asset IDs and covered supplier layers. Disclose allocation uncertainty from device lifetime and missing utilization data. | itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_inquiry | close | answered_inquiry | Telephony events and disposition or case records | Pseudonymous inquiry key; contact ID and last update; linked transfer legs and retries; timestamps and channel; line and eligibility; agent-connection flag; talk, hold and wrap time; disposition and closure; QA status; referral or failure reason | Join telephony records to the controlled outcome register. Deduplicate each contact record/version and join the verified legs and retries belonging to the same subject. Reconcile attempt and terminal states and sample the qualifying outcome, linkage and answer quality. | item | Each attempted contact and status update | Declared continuous operating window with lookback and final disposition cutoff | All queues and agent sites serving the line | per reference flow | Versioned extracts, codebook, count reconciliation and QA audit of join and disposition |
| cp_workplace | support | office_electricity | Meter and facilities records | Interval; meter identity; supply geography and equipment coverage; office and remote meter or power-time data; room or seat schedules; shared driver totals | Read meter or billed energy and reconcile measured equipment use to the premises boundary. Document evidence and uncertainty for estimated off-site shares. | kWh | Meter or billing interval | Resource observation period matched to outcome period | Provider sites and attributable remote work | per reference flow | Meter or billing record, unit and site register, attribution and reconciliation |
| cp_platform_site | support | platform_electricity | Operator or client site meter and workload records | Meter coverage; grid location; interval; routing and case-system workload; cooling and standby coverage; service shares | Align platform and facility meters to the same interval and separate their coverage. Attribute service workload and provisioned standby with documented drivers. | kWh | Meter or billing interval | Same resource observation period | Operated platform sites serving the line | per reference flow | Meter boundary, platform activity records and non-overlapping allocation |
| cp_carrier | support | carrier_voice | Carrier billing and call-detail records | Carrier and number; network segment and technology; direction; included legs; start and end; charge interval; duration units; supplier inventory boundary | Match operator records to service use including in-scope attempted and transferred legs where billed or measured. Preserve billing rounding and reconcile the volume to the selected carrier dataset. | min | Each carrier billing or reporting interval | Same resource observation period | Contracted carrier ingress and attributable transport | per reference flow | Supplier scope, charge record, leg reconciliation and matching unit |
| cp_hosted | support | hosted_routing | Supplier service and capacity records | Tenant and region; service and billing unit; actual provisioned capacity; observation hours; workload and sharing; embedded electricity, network and equipment | Match actual supplier units and life-cycle coverage; allocate dedicated/used capacity and evidenced share of reserved service. Reconcile explicit extra layers. | h | Each supplier interval | Same resource observation period | Client- or provider-provisioned host sites or region | per reference flow | Supplier boundary statement, quantity records, derivation and overlap reconciliation |
| cp_assets | support | laptop_share | Asset and usage register | Asset ID and configuration; site; service entry/exit; lifetime evidence; dedicated or shared usage; supplier coverage | Link each device to observed service use and use the documented lifetime and attributable share for the measurement period. | item | On deployment, change or retirement and interval reconciliation | Same resource observation period with lifetime linked | All on-site or remote workplaces in boundary | per reference flow | Asset list, device duty and life evidence, returned/retired inventory and coverage statement |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_eligible | answered_inquiry | D is the number of distinct eligible inquiry keys with a final qualifying live answer closed in the declared period. Apply the same documented lookback and cutoff to joins and reopened outcomes. If the accepted count is zero or the linkage is unreliable, withhold a per-inquiry result pending reconciliation. | cp_inquiry | D | unsd-cpc3-85921; rcn-sitel-sow; aws-connect-contact-records; copfs-enquiry-review |
| normalize_exchange | office_electricity; platform_electricity; carrier_voice; hosted_routing; laptop_share | For each attributable input exchange, divide its total attributable resource quantity in the observation period by D. Include resources for failed and unresolved work in those totals. Use matching representative resource and output windows. Report opening and closing carryover and quantify sensitivity when boundary carryover is material. | cp_inquiry; cp_workplace; cp_platform_site; cp_carrier; cp_hosted; cp_assets | exchange amount per reference flow | rcn-sitel-sow; itu-l1410-2024 |
| assign_laptop_share | laptop_share | For each evidenced laptop, divide the time in service during the period by its documented service life in the same time unit and multiply by the service's attributable share of device use. Sum across devices before normalizing. | cp_assets | attributable manufactured laptop items | itu-l1410-2024 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_outcome | denominator | Validate final dispositions against the client rules and sample QA. Reconcile original inbound attempts by declared reason and terminal status, including open/unmatched cases. Keep repeat-contact and transfer linkage coverage and distinguish verified repeats from unknown relations. | Approved disposition mapping, pseudonymous joins, call and case summary reconciliation, and documented QA evidence |
| dq_quality_profile | comparability | Report inquiry mix, answering and abandonment measurement bases, coverage hours, answer quality and internal transfer and external referral profiles. Use the actual agreed service specification and measured performance. Assess material differences before comparisons. | Service specification, matched queue and outcome metrics, and QA summary |
| dq_resources | numerator | Trace each material resource layer to period, geography, owner, measured activity, unit, allocation and upstream dataset coverage. Report overlap, allocation residuals, missing values and uncertainty. | Meter and asset records, supplier evidence, allocation reconciliation and gap assessment |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_eligible | reference output | Require an inbound origin on the declared customer information line, a confirmed live answer of an eligible inquiry, and a qualifying final disposition. A dial, routing event, agent connection or transfer-only disposition without a qualifying answer cannot pass. | unsd-cpc3-85921; rcn-sitel-sow; aws-connect-contact-records; copfs-enquiry-review |
| v_unique | output count | Reconcile the denominator with the inquiry register. Repeated contact events, in-scope transfers and corrections to the same inquiry must never increase D. Missing or unreliable linkage requires review. | aws-connect-contact-records; copfs-enquiry-review |
| v_coverage | inventory completeness | Reconcile the observation window, failed attempt and standby coverage, shared facilities, supplier coverage and client-provided assets. Flag an omitted or double-counted material layer, an unmatched upstream unit or an unsupported assumption that a missing value is zero. | rcn-sitel-sow; dwp-c4007-award; itu-l1410-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Service production inventory for a provider and a declared inbound informational line/profile |
| downstream_use | Model procured live-agent inbound telephone information support |
| allowed_use | Study configurations with matching eligibility, operating responsibility, quality and inquiry mix |
| excluded_use | Carrier traffic, seats or staffed time, IVR-only output, message-only answering, emergency calls, account completion or wider omnichannel contact bundles |
| required_metadata | Reference qualifiers, ingress and disposition rule, ownership and supplier boundary, observation and closure windows, line and site scope, measurement and allocation methods |
| required_quality_disclosure | Unique accepted output count and closure coverage, terminal outcomes and retries, linkage QA, queue and quality performance, failed work retained, data gaps and material allocation sensitivity |
| update_trigger | Change in service scope, quality gate, platform or geography, provisioned capacity, linkage rules, or a material shift in technology or inquiry mix |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85921 | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 458, subclasses 85921 and 85929. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf (retrieved 2026-12-02) | Information for clients and the neighboring answering-services boundary |
| rcn-sitel-sow | standard | RCN Telecom Services / Sitel Operating Corporation Master Service Agreement, 27 September 2007, SEC Exhibit 10.1, statement of work definitions, service scope and KPIs, and Customer Care role. https://www.sec.gov/Archives/edgar/data/1041858/000136231007002799/c71464exv10w1.htm (retrieved 2026-12-02) | Contracted inbound provider service, information activity, queue and failed calls, hold and wrap time, quality metrics |
| dwp-c4007-award | official_guidance | UK Department for Work and Pensions, Phase 2 Contact Centre Services, award notice 019483-2026 for C4007, sections II and V. https://www.find-tender.service.gov.uk/Notice/019483-2026/PDF (retrieved 2026-12-02) | Outsourced telephone delivery configuration, client telephony and supplier-managed office and home working |
| aws-connect-contact-records | handbook | Amazon Web Services, Data model for Connect Customer contact records, sections Important things to know, ContactTraceRecord and How to identify abandoned contacts. https://docs.aws.amazon.com/connect/latest/adminguide/ctr-data-model.html (retrieved 2026-12-02) | Technical example of deduplicated records, agent/queue events, transfer lineage, abandonment and recording metadata |
| copfs-enquiry-review | official_guidance | HM Inspectorate of Prosecution in Scotland, Thematic Report on COPFS Enquiry Point, chapter 11, paragraphs 165–168. https://www.prosecutioninspectorate.scot/publications/thematic-report-on-copfs-enquiry-point/chapter-11-customer-satisfaction/ (retrieved 2026-12-02) | Appropriate quality and performance dimensions for a live enquiry service |
| dva-transfer-protocol | official_guidance | Australian Department of Veterans' Affairs, OA No. 012 Telephone Protocol, attachment 3 Transferring Calls, sections 3.1–3.2. https://clik.dva.gov.au/book/export/html/27806 (retrieved 2026-12-02) | Operational example distinguishing attempted handoff, receipt by another agent and downstream handling |
| itu-l1410-2024 | standard | ITU-T Recommendation L.1410 (11/2024), Methodology for environmental life cycle assessments of information and communication technology goods, networks and services, Part I, clauses 7.2 and 7.3 and Annexes A, B and K. https://www.itu.int/rec/T-REC-L.1410-202411-I/en (retrieved 2026-12-02) | ICT life-cycle boundary, upstream equipment and resource data, and allocation |
