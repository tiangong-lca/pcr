---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.on-line-gambling-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Online operator registration and confirmation of a single lottery draw entry

## 1. Scope and Applicability

A lottery operator provides a direct digital entry channel for individually evidenced non-recurring plays in a scheduled draw. This method covers the work to receive and assess a request, register one valid electronic play for a specified draw in the authoritative lottery record, and first make its matching confirmation available to the authorized account. The service includes the actual operating infrastructure and providers attributable to these tasks. The method can cover a multi-play order only when each qualifying single play and its draw have a verifiable one-to-one link to the authoritative committed record and first available confirmation. A bundle without that link is outside the measured scope.

The UN notes place online gambling in 96921 and list lottery organization and selling under the neighboring other gambling subclass. This narrower route covers direct online entry and confirmation. New Hampshire Lottery's official material identifies an actual online draw purchasing channel and a player-facing success acknowledgement. Its terms distinguish the authoritative system evidence of a ticket purchase from convenience transaction histories and other displays. Its fiscal 2025 report separately describes draw-based products and e-Instant games within iLottery. Neither the public purchase illustration nor the reported revenue establishes a count of official valid entries or equipment/utility quantities. [unsd-cpc-online-lottery, nh-online-draw-channel, nh-ilottery-terms, nh-fy25-operations]

This scope excludes retail terminal and paper ticket sales, third-party courier fulfillment, administering or conducting the draw, e-Instant outcomes, sports betting, subscription renewals, stand-alone account funding or withdrawals, prize redemption and separately scoped long-term archival operations. The buyer's personal travel/device use, generalized advertising and customer account activity not serving this route remain outside the operator-side inventory. Where third-party services are used to accomplish registration and first confirmation, include actual contracted operation or measured disjoint resources. A public technology document is not evidence of the equipment or allocation deployed at this operator. [itu-ict-service-model, pef-physical-allocation]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.on-line-gambling-services |
| classification_refs | CPC 3.0 96921 On-line gambling services, narrower candidate scope |
| covered_products | Operator's direct account-bound online registration and first confirmation of one specified lottery play for a single scheduled draw |
| excluded_products | Stand-alone deposits or withdrawals, retail and courier sales, lottery draw operation and prize disbursement, e-Instant or betting, subscriptions and marketing |
| representative_product | One valid electronic play for one specified draw committed by the authoritative lottery operator and first verifiably available to the authorized account |
| production_route | Receive and assess eligible request, handle actual account or payment work, authoritatively register, make confirmation available, reconcile disposition and physical resources |
| market_state | Active accepted authoritative single-play/draw record with previously available matched confirmation for the authorized account |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Register one specific eligible electronic lottery play for one scheduled draw and provide its matching first confirmation to the authorized account |
| How much | One valid delivered and accepted play/draw entry |
| How well | Require a unique authorized single-play/draw record with accepted authoritative status at operational reconciliation and verifiable first availability of the matching confirmation. A payment, displayed order number or player activity history alone does not qualify. |
| How long or cycle | Begin with attributable online readiness. Close when authoritative registration, verified first confirmation availability and their initial operational reconciliation are complete for the eligible cohort. Include corrective work required to establish the final valid disposition. Independently scheduled draw, claims and post-closure archival stay separate. |
| reference_flow_link | confirmed_single_draw_entry |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Authoritatively registered and confirmed online lottery play for one scheduled draw |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Responsible operator and channel, game and scheduled draw, indivisible entry and bundle mapping, authoritative acceptable disposition, authorized account first availability evidence, retry/reissue and void treatment, settlement and eligibility/control scope, hosting region and electricity boundary, period and resource driver coverage, record and identity limitations |

Count once by a pseudonymous unique key linking operator, game, draw and one authoritative accepted play. Prove first usable confirmation with trusted operator or delegated delivery evidence tied to that play and the authorized account. It can be made available without requiring a customer to open the receipt. A submission, deposited funds, wallet debit, processor authorization, customer screenshot, visible transaction history or combined order count cannot independently establish this gate. Duplicate or repeated notifications attach to the same entry. A canceled, failed, unresolved or void play whose validated final disposition at reconciliation is ineligible adds no output. Treat a monetary refund and a legal/operational void as separate facts. If a valid record is genuinely replaced by another, reconcile the effective disposition and linkage once. Distinguish later, independently serviced changes to an already delivered valid entry from correction of underlying delivery evidence.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_active_confirmations | confirmed_single_draw_entry | Number of items | item | Count authorized single-play/draw records with authoritative acceptance and matching available confirmation once each in the reconciled cohort. |
| measure_distinct_compute | channel_host_compute, commit_host_compute | Virtual compute time | vCPU h | Confirm the hosted provider's measured processor allocation and comparable duty period for the route. Keep idle and allocated headroom supported by the documented responsibility and meters. Do not use CPU-hours as a fixed energy conversion. |
| measure_gross_electricity | channel_operator_grid, commit_local_grid, local_cooling_grid | Energy | kWh | Meter or derive scope-justified actual grid electricity for nonoverlapping duties. Electricity for cooling or power conversion is separately measured only if outside the total or matched upstream inventory. |
| measure_storage_and_traffic | account_authority_storage, audit_replica_storage, confirmation_network_data | Capacity-time or transferred data as listed | GB h or GB as listed | Sum actual stored occupancy for the delimited intervals and network bytes once at each included link boundary without overlapping package coverage. Distinguish logical, physical and provisioned storage and verification of actual replicas. |
| measure_provider_and_asset_count | eligibility_check_service, external_payment_service, confirm_provider_message, channel_workstation_asset, commit_server_asset | Number of items | item | Count actual provided provider duties or identified items on the listed physical definition. Keep verification, payment, message delivery and authorized records distinct. Allocate equipment according to measured supported life. |
| track_retired_equipment | retired_server_waste, retired_workstation_waste | Mass | kg | Verify actual retired mass and recipient for unbundled lifecycle treatment, separate reuse and verify lifecycle fraction or treatment scope. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Operating lottery with an accountable online operator, documented authorized customer channel and authoritative record custody, responsible settlement and confirmation roles |
| starting_condition_role | Existing account and technical infrastructure enable delivery. Only measured service-specific duties and its physically attributable portion enter the service. |
| product_classification_scope | Direct online recording and first account availability of an authoritative single entry for one scheduled lottery draw |
| recursive_input_rule | Link actual hosted or local compute, storage, networking, payment and account/eligibility duties, support electricity, assets and actual treatment once through documented responsibility. |
| upstream_dataset_requirement | Actual workloads, deployment region, contracted supply interface, electricity boundary, storage/traffic coverage, equipment configuration and supported life, retirement routes. |
| disclosure | Declare authoritative role and custody without account secrets or personal details, first availability and effective void/appeal handling, cohort information, included hosted facilities, upstream coverage and unresolved activity. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_ingress | prepare_channel, record_entry | Capture attributed channel readiness, verification and review work through the actual operator gate, including denied requests or operational retries serving the measured route. Separate prospective own-account registration work, e-Instant offers, accounts or other gaming operations on observed provider/meter scope. | nh-online-draw-channel, nh-ilottery-terms, nh-fy25-operations, itu-ict-service-model |
| boundary_payment_and_record | record_entry, external_payment_service | Distinguish debit of existing account balance, authorizing funds, a separate external provider transaction actually undertaken, and authoritative valid play registration. A payment or its reversal cannot determine authoritative play status. Include an external payment component only for documented actual covered responsibility. | nh-ilottery-terms, pef-physical-allocation |
| boundary_confirmation | provide_confirmation, confirmed_single_draw_entry | Identify exactly one authoritative entry/draw and verified first usable confirmation for the authorized account. Accumulate resource effort of committed but unavailable and failed/duplicate confirmations without claiming multiple delivered entries. Include operational reconciliation and do not use user screenshots or a mixed account history as authoritative evidence. | nh-ilottery-terms, nh-online-draw-channel |
| boundary_hosting_and_closure | reconcile_support, commit_host_compute, account_authority_storage, audit_replica_storage | Split shared online channels, data-centre utility and hardware from distinct research, retail, later drawing, payout or post-closure archival. The same hosting, network/storage, facility energy and equipment duty can be charged only once on a documented provider boundary. Record actual pre-close regulatory or audit record duty where relevant without assuming a retention time. | itu-ict-service-model, nh-ilottery-terms, pef-physical-allocation |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `prepare_channel` | Operate the online channel and assess requests | required | Track support and readiness and actual requesting and verification work for the defined draw channel. Exclude unrelated site and account use. | channel and eligibility operation | per reference flow |
| `record_entry` | Register eligible entries in the authoritative record | required | Verify effective entry key, custody and connection to supported actual payment responsibility. Reconcile retries or voided entries without equating payment with registration. | authoritative record and account operations | per reference flow |
| `provide_confirmation` | Make a matched confirmation available | required | Verify first successful availability for the authorized account by entry key and retain failed and repeated delivery separately. | reference service and linked confirmation | per reference flow |
| `reconcile_support` | Reconcile technical scope, resources and retirement | required | Close the operational cohort against actual disposition and standby, storage, allocated asset and recipient responsibilities. | reconciliation and infrastructure accounting | per reference flow |

The cards specify representative exchanges. Include each exchange when its stated conditions occur. Verify its actual supplier or recipient.

### Process: Operate the online channel and assess requests (`prepare_channel`)

#### Inputs

##### Product flows

###### Hosted virtual compute for lottery entry channel requests (`channel_host_compute`)

Use attributed provider-supplied metered or documented allocated processor-hours, including actually served route readiness. Remove independent game traffic and do not repeat linked power or infrastructure. State compute boundary and processor performance class.

- Selected flow: Hosted virtual compute for lottery entry channel requests
- Flow property / unit: Virtual compute time / vCPU h
- Amount rule: Attributable quantity per reference flow from cp_channel_compute.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_channel_compute`
- Sources: `itu-ict-service-model`

###### Contracted electronic eligibility verification for draw entry requests (`eligibility_check_service`)

Use one item as one actually performed covered verification under the actual supplier's defined unit. Confirm responsibility and scope through abstract non-identifying activity. Failed checks can consume actual supplier activity. Do not disclose verification implementation or assume an external provider.

- Selected flow: Contracted electronic eligibility verification for draw entry requests
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_eligibility.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_eligibility`
- Sources: `nh-ilottery-terms`; `itu-ict-service-model`

###### Delivered grid electricity for operator draw-channel support devices (`channel_operator_grid`)

Meter actual operator work at dedicated or shared support devices and room circuits on disjoint boundaries. Only include duties specific to this route, such as necessary record/confirmation review. Separate supplier support, site utilities and general account activity.

- Selected flow: Delivered grid electricity for operator draw-channel support devices
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_operator_grid.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operator_grid`
- Sources: `itu-ict-service-model`

###### Operator workstation serving lottery entry support (`channel_workstation_asset`)

Apply to confirmed individually modeled equipment on actual supported lifecycle and shared duties. Distinguish one workstation from separately provided displays, peripherals and hosted devices. Check treatment coverage and genuine replacement.

- Selected flow: Operator workstation serving lottery entry support
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_workstation.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_workstation`
- Sources: `itu-ict-service-model`; `pef-physical-allocation`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Register eligible entries in the authoritative record (`record_entry`)

#### Inputs

##### Product flows

###### Hosted virtual compute for authoritative draw-entry registration (`commit_host_compute`)

Use measured provider register processing, reconciliation and relevant uptime on the real hosting boundary. Avoid repetition with channel host compute or separately modelled on-site equipment. No hardware configuration or location follows from the operator case.

- Selected flow: Hosted virtual compute for authoritative draw-entry registration
- Flow property / unit: Virtual compute time / vCPU h
- Amount rule: Attributable quantity per reference flow from cp_record_compute.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_record_compute`
- Sources: `nh-ilottery-terms`; `itu-ict-service-model`

###### Delivered grid electricity for operator-owned entry recording servers (`commit_local_grid`)

Use for actual directly modelled own-site recording electricity or verified shared allocation. Subdivide unserved loads, separate direct IT and distinct cooling. Do not add if an included supplier process already accounts for the same load.

- Selected flow: Delivered grid electricity for operator-owned entry recording servers
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_record_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_record_power`
- Sources: `itu-ict-service-model`; `pef-physical-allocation`

###### Operator-owned rack server serving the authoritative entry record (`commit_server_asset`)

Identify actual owned device on the declared bill and attribute verified life duty. Exclude equivalent components or hosting hardware already present in a linked supplier process. Existing equipment age or cost is not actual life use.

- Selected flow: Operator-owned rack server serving the authoritative entry record
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_server.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_server`
- Sources: `itu-ict-service-model`; `pef-physical-allocation`

###### External payment processing attributable to a lottery entry (`external_payment_service`)

Apply only when a separately evidenced provider actually performed a compatible external payment operation tied to the measured entries. A pre-funded internal debit alone is not that service. If an actual shared funding event is included, split its physical service using evidenced covered activity and exclude unrelated transfers.

- Selected flow: External payment processing attributable to a lottery entry
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_external_payment.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_external_payment`
- Sources: `nh-ilottery-terms`; `pef-physical-allocation`

###### Hosted primary authoritative entry record storage (`account_authority_storage`)

Use occupied capacity over evidenced retention required through operational reconciliation. Verify measured physical or logical basis and supplier coverage. Subdivide record category, duplicated versions and unrelated commitments. Do not apply a generic retention term.

- Selected flow: Hosted primary authoritative entry record storage
- Flow property / unit: Data storage capacity-time / GB h
- Amount rule: Attributable quantity per reference flow from cp_primary_store.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_primary_store`
- Sources: `nh-ilottery-terms`; `itu-ict-service-model`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Make a matched confirmation available (`provide_confirmation`)

#### Inputs

##### Product flows

###### Network data transport for online lottery confirmation availability (`confirmation_network_data`)

Use actual data volume across the disjoint included network path. Include compatible delivery retries within the defined cohort. Subdivide traffic/physical gateway where known, and remove amounts already in hosting or contracted message service.

- Selected flow: Network data transport for online lottery confirmation availability
- Flow property / unit: Transferred data volume / GB
- Amount rule: Attributable quantity per reference flow from cp_network.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_network`
- Sources: `itu-ict-service-model`

###### Contracted electronic delivery of a lottery entry confirmation (`confirm_provider_message`)

Model one event per actual documented covered supplier delivery operation when contracted. Count performed retries in input activity. Do not infer email, text or app provider, or assume this item supplies the authoritative register or creates another output. Remove overlaps with included data, compute and message charges.

- Selected flow: Contracted electronic delivery of a lottery entry confirmation
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_notification.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_notification`
- Sources: `nh-online-draw-channel`; `itu-ict-service-model`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

###### Authoritatively registered and confirmed online lottery play for one scheduled draw (`confirmed_single_draw_entry`)

One single play for a specified draw with authoritative accepted status and matched first confirmation available to the authorized account. Deduplicate repeated notices and reject failed or void versions by actual reconciliation. Do not represent spend or odds as output.

- Selected flow: Authoritatively registered and confirmed online lottery play for one scheduled draw
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_entry`
- Sources: `unsd-cpc-online-lottery`; `nh-online-draw-channel`; `nh-ilottery-terms`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Reconcile technical scope, resources and retirement (`reconcile_support`)

#### Inputs

##### Product flows

###### Hosted audit replica storage attributable to valid entry confirmation (`audit_replica_storage`)

Where a distinct supplier activity exists, include actual accountable replicas or audit verification storage through the stated operational closure. Exclude copies already included in primary supplier service and future separate retention systems. Measure deployment basis before allocating.

- Selected flow: Hosted audit replica storage attributable to valid entry confirmation
- Flow property / unit: Data storage capacity-time / GB h
- Amount rule: Attributable quantity per reference flow from cp_replica.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_replica`
- Sources: `nh-ilottery-terms`; `itu-ict-service-model`

###### Delivered grid electricity for separated local recording equipment cooling (`local_cooling_grid`)

Measure or physically approximate only if verified disjoint cooling not included in recording electric meter or in supplier inventory. Include all served equipment zones and state common-load attribution even when demand differs.

- Selected flow: Delivered grid electricity for separated local recording equipment cooling
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_cooling.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cooling`
- Sources: `itu-ict-service-model`; `pef-physical-allocation`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

###### Retired rack server equipment transferred to e-waste treatment (`retired_server_waste`)

Use actual identified equipment and net mass sent to verified treatment if separate from an asset's lifecycle dataset. Retain verified refurbishing or reassignment separately. Do not place all retirement impacts in the last transaction window.

- Selected flow: Retired rack server equipment transferred to e-waste treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_server_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_server_waste`
- Sources: `itu-ict-service-model`; `pef-physical-allocation`

###### Retired operator workstation transferred to e-waste treatment (`retired_workstation_waste`)

Account only for the actual cut under the disaggregated treatment boundary. Keep mass and component pickup, resale and waste documented and include the applicable share for the covered operator duty. No assumed recovery credit.

- Selected flow: Retired operator workstation transferred to e-waste treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_workstation_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_workstation_waste`
- Sources: `itu-ict-service-model`; `pef-physical-allocation`

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

## 7. Allocation and Multifunctionality

| rule_id | Applies to | Rule | Evidence | source_ids |
| --- | --- | --- | --- | --- |
| separate_functions | prepare_channel, record_entry, provide_confirmation, reconcile_support | Split functions by actual operator, provider, task, technology, device, physical location and measurement windows before allocating any common remainder. Separate online draw route from e-Instant, retail, public advertising, ordinary wallet funding, draw conduct, payout and later archive. Assign bundled supplier processes or distinct component activities once. | Provider scope/physical usage statements, disjoint measures, condition classes and reconciliation | nh-fy25-operations, nh-ilottery-terms, itu-ict-service-model, pef-physical-allocation |
| allocate_shared_resources | channel_host_compute, commit_host_compute, channel_operator_grid, commit_local_grid, local_cooling_grid | Attribute dedicated measured loads first. Use relevant processed duty or measured compute segments for a genuinely common processor pool only under comparable performance and timing. Use actual electrical branch or served thermal duty for cooling, and compatible device time for common desk or readiness activity. Require an evidenced physical relationship and a positive full-user denominator. General transaction count is a fallback driver only after a documented comparable duty test. | Compatible load profiles and full metered interval, tested work ratios, shared occupants and exclusions, aggregate provider evidence | itu-ict-service-model, pef-physical-allocation |
| allocate_external_transactions | eligibility_check_service, external_payment_service, confirm_provider_message, confirmation_network_data | Include physically provided operations connected to the declared route and cohort, including observable failed work. Count distinct provider events once, confirm actual supplier unit equivalence, and split a common service by evidenced activity only. The amount debited or refunded is not a physical allocation driver. Use actual external provider operations and identified shared funding support, removing transport and hosting overlaps. | Supplier boundary, scoped activity status records and compatible route-specific workload | nh-ilottery-terms, itu-ict-service-model, pef-physical-allocation |
| account_for_retries_and_failures | prepare_channel, record_entry, provide_confirmation, confirmed_single_draw_entry | Include actual attempts, rechecks, cancellations, attributable ordinary standby and repeat delivery that support or arise within the closed operating cohort under the same resource basis. Keep ongoing or temporarily unresolved entries and unrelated system tasks separate. Reissued confirmation of the same entry adds no output, and genuine verified replacement is linked once to the final valid response. | Disposition reconciliation, non-identifying reference linkage, issue/void records and matched resource coverage | nh-ilottery-terms, nh-online-draw-channel, pef-physical-allocation |
| allocate_hosted_storage_and_assets | account_authority_storage, audit_replica_storage, channel_workstation_asset, commit_server_asset, retired_server_waste, retired_workstation_waste | Use separately attributable occupied storage and time and physically assigned actual supplier infrastructure or item life duty on comparable units. For owned items match eligible duty and a positive all-use lifetime denominator. Verify placement of manufacturing, service, reconfiguration and end-of-life responsibility before separating them. | Actual asset/register lifecycle, operator and supplier storage coverage, technical life evidence and residual destinations | itu-ict-service-model, pef-physical-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Match all material data on declared period, route, provider roles and cohort. Retain aggregate counts and verified pseudonymous state/disposition evidence rather than exposing account credentials, payment details, player identities or private infrastructure data. If canonical work and confirmation are delivered by different entities, verify correspondence on both through authorized evidence. Record actual documented zero and unresolved activity separately.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_channel_compute` | `prepare_channel` | Hosted virtual compute for lottery entry channel requests | Hosted channel activity statement | Provider period, claimed function, measured vCPU h, active and shared standby duty, overlaps | Reconcile observed application resource totals and eligible traffic by region and scope. Tag other business or shared load, weigh verified physical duty and reserve coverage only if provided. | vCPU h | Per provider metering period | Readiness and activity through operational reconciliation | Declared hosted resources and included supplier components | per reference flow | Contract coverage, processor duty comparability and meter reconciliation |
| `cp_eligibility` | `prepare_channel` | Contracted electronic eligibility verification for draw entry requests | Aggregated verification service record | Non-identifying event key, charge unit, actual operation/duty, outcome class and linked supplier scope | Count actual independently supplied activity for covered requests, including failed checks only where resources were used. Deduplicate reporting retries and exclude other applicants. | item | By verifiable duty event or provider batch | In-scope request checks and retries | Documented supplier responsibility and aggregate statement | per reference flow | Actual completed duty, destination and absence of duplicate operation |
| `cp_operator_grid` | `prepare_channel` | Delivered grid electricity for operator draw-channel support devices | Operator meter and activity diary | Meter/circuit, device, interval kWh, placement, direct/shared roles and supported operating/standby scope | Measure actual attributable operator support and facility portion once. Cross-check whether external support or broader office energy is separately included. | kWh | Each justified period or device shift | From channel readiness through actual covered support | Disjoint operator workstation and attached measured circuits | per reference flow | Calibrated readings and compatible time/duty segregation |
| `cp_workstation` | `prepare_channel` | Operator workstation serving lottery entry support | Device inventory and usage record | Asset reference, supplier bundle, supported operating life, total/eligible use and reuse or treatment | Observe actual work process, assign compatible eligible use over all-use life and verify equipment scope. Link retirement separately only if not already included. | item | Per relevant duty and recheck at replacement | Covered workload plus evidenced operational life | Actual dedicated/shareable workstation | per reference flow | Asset evidence and positive comparable life driver across all activities |
| `cp_record_compute` | `record_entry` | Hosted virtual compute for authoritative draw-entry registration | Authoritative-service aggregate usage records | Supplier meter, allocated vCPU h, service class/operation period, all related output functions and shared idle duty | Measure recording and reconciliation attributable inside the host ownership boundary. Distinguish host supply and direct IT power, never allocate the same measured processor duty twice. | vCPU h | Per provider interval and closed cohort | Authoritative entry processing and matched reconciliation | Declared hosted record process and region | per reference flow | Source and disjoint workload separation supported by aggregate records |
| `cp_record_power` | `record_entry` | Delivered grid electricity for operator-owned entry recording servers | Local server meter and job scope | Meter ID, kWh, actual coverage, time overlap roles, power conversion and cooling tags | Account actual local load at distinct measured branch or justified process allocation. Exclude hosting-covered or already metered electricity, and determine the cooling boundary. | kWh | Each measured interval | Covered recording, availability and closing operation | Operator-owned installation boundary | per reference flow | Direct period proof, meter calibration and supplier reconciliation |
| `cp_server` | `record_entry` | Operator-owned rack server serving the authoritative entry record | Server asset and life log | Identified device/supplier, measured installation and uptime, actual used duty and life/retirement | Use actual item and compatible full-lifetime unit across all supported server duties, including joint readiness. Check embedded provision and end-of-life once. | item | Deployment and per attributable use interval | All-use life and actual declared cohort support | Owned rack-unit operator boundary | per reference flow | Supported life and component/maintenance versus full unit overlap |
| `cp_external_payment` | `record_entry` | External payment processing attributable to a lottery entry | Payment-provider aggregate record | Actual settled provider service, distinct equivalent operation unit, specific scope, linked request class and overlaps | Reconcile actual externally handled operations distinct from internal funds application and multiple notices. Record attributable shared funding qualified duty evidence if link exists. | item | Per attributed batch or documented operation | Actual payment provider activity through reconciliation | Contracted external payment support boundary | per reference flow | Verified actual provider, unit and no duplication with wallet support |
| `cp_primary_store` | `record_entry` | Hosted primary authoritative entry record storage | Hosted primary record storage usage | Actual volume interval, logical or physical basis, storage unit, copies included and covered retention responsibility | Measure time-integrated actual primary occupancy and use same reported GB basis across cohorts. Check included copies and separate unrelated or future archival use. | GB h | Per storage metering interval | Unique records through matched operational closure | Actual primary service storage provider and scoped environment | per reference flow | Interval/role and physical versus logical coverage, duplicate procedures checked |
| `cp_network` | `provide_confirmation` | Network data transport for online lottery confirmation availability | Network provider transfer activity | Measured delivered and repeated volume, actual link boundary and geography, traffic classes and included services | Aggregate observed traffic movements by nonoverlapping network links and compatible units. Verify parallel recordings, bundled service and noneligible network use. | GB | Each measured delivery and reconciliation period | Inside matched receipt delivery and actual support | Declared provider network segment up to authorized availability | per reference flow | Measured bytes and identified responsibility, traffic counted once at each included interface |
| `cp_notification` | `provide_confirmation` | Contracted electronic delivery of a lottery entry confirmation | External response delivery ledger | Supplier's actual output/duty, accepted or retried operation count and included digital/network services | Collect actually supplied operations only if separated. Reconcile the output's eligibility from the separate operator evidence. Do not add an extra output count from messages. | item | Per supplier reconciliation period | From response generation through included reconciliation | Confirmed independent delivery service | per reference flow | Actual scoped supplier data and matching delivered-availability evidence |
| `cp_entry` | `provide_confirmation` | Authoritatively registered and confirmed online lottery play for one scheduled draw | Authoritative acceptance and first availability aggregate | Pseudonymous operator/game/draw/single-entry key, effective status, first availability signal/timestamp, replacement links and reconciled disposition class | Reconcile valid register and availability using authorized non-identifying records and closed status. Resolve retries, unauthorized/void and trailing uncertain conditions on recorded dispositions. | item | Per closed record cohort | Request and subsequent operator reconciliation | Trusted record responsibility and authorized account-bound evidence | per reference flow | No private log required by PCR, documented one-to-one linkage, actually completed hold scope |
| `cp_replica` | `reconcile_support` | Hosted audit replica storage attributable to valid entry confirmation | Audit/copy storage usage statement | Replica or verification storage identifiers abstracted, recorded occupancy intervals, replication basis and parent coverage | Account separately metered occupancy where actual authorized copies serve this phase. Exclude unrelated copies and retained archival after closed assignment unless separately declared study scope. | GB h | Per attributor or meter interval | Actual defined operational verification period | Verified separately linked provider portion | per reference flow | Logical/physical evidence and provider no-overlap |
| `cp_cooling` | `reconcile_support` | Delivered grid electricity for separated local recording equipment cooling | Local facility cooling branch record | kWh, clock time, cooling and co-served loads, unit readings and overlap | Subdivide measured disjoint cooling support first then assign measured or tested physical use across all equipment/service spaces. No universal overhead factor. | kWh | Each modeled thermal/duty period | Actual current plant operation aligned to server load | Disjoint cooling system/access boundary | per reference flow | Electrically disjoint metered power and all beneficiaries |
| `cp_server_waste` | `reconcile_support` | Retired rack server equipment transferred to e-waste treatment | Server retirement handoff record | Retired item identity, measured net mass, reuse path, treatment unit and measured scope | Confirm actual waste treatment instead of transfer for reuse. Use applicable life-based share and check provider package physical coverage. | kg | Per equipment retirement transfer | Through verified receipt as lifecycle evidence | Server assets and verified handler | per reference flow | Confirmed receiving method, current device and life share match |
| `cp_workstation_waste` | `reconcile_support` | Retired operator workstation transferred to e-waste treatment | Workstation retirement material record | Measured outflow mass, separate items removed, downstream treatment or reuse and quantities | Track actual recipient of retired workstation stock and check upstream inventory boundaries. Allocate verified terminal burden by same comparable life duty. | kg | Per e-waste handoff or stock transfer | Cohort-linked life activity and actual terminal disposition | Operator's actual workstation management and waste facility | per reference flow | No duplicate purchase/treatment and confirmed route |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| compute_closed_entry_count | confirmed_single_draw_entry | Let N be the integer count of distinct qualifying single-play/draw entries at closed operational reconciliation. Include only authoritative accepted final status and matched, verified first availability of confirmation. With genuine replacement reconcile superseded and surviving keys so the same fulfilled entry is reported once. Require N greater than zero. | Authorized aggregate uniqueness and matched availability ledger, status/void and replacement evidence | N delivered accepted entries or no normalized result | nh-ilottery-terms, nh-online-draw-channel |
| normalize_closed_operations | all inventory rows | Divide quantities for each verified distinct exchange over the closed matched cohort by N. Include dedicated or documented shared readiness and relevant failed or repeated work. Keep final reconciliation, proved ineffective attempts and outstanding unresolved activity distinct. For closed periods without accepted outputs, report actual activity without a per-entry result. Hold a cohort estimate if material unresolved status prevents a defensible denominator unless its activities can be separated. | All in-scope exchange amounts by disjoint boundary, inclusive and excluded activities, N | Physical amount for each exchange per delivered entry | pef-physical-allocation |
| reconcile_scope_and_duty | channel_host_compute, commit_host_compute, channel_operator_grid, commit_local_grid, local_cooling_grid, eligibility_check_service, external_payment_service, confirm_provider_message | Subtract directly assigned and independently excluded amounts from each relevant measured pool. Multiply common remainder by eligible physical duty divided by actual total duty for all users on a matched basis and positive denominator. Reconcile direct, assigned, excluded and unknown claims. Check actual provider coverage per component. An external payment, validation or message event must be a separate evidenced service, with materially dissimilar operations split or their shares tested. | Actual meter totals and disjoint workload, covered modes and provider records, all-user driver set | Attributed actual compute, energy and service amounts without overlapping scope | nh-ilottery-terms, itu-ict-service-model, pef-physical-allocation |
| reconcile_data_and_retention | account_authority_storage, audit_replica_storage, confirmation_network_data | Sum the occupied GB for each disjoint storage interval times actual hours measured, with consistent decimal storage unit definition. Sum transferred bytes once per distinct included network link and convert once to the reported data unit on the provider's basis. Use actual role and transfer/retention scope. Do not infer electricity from transfer or storage alone or count intentionally redundant service logs as proof of additional entry output. | Stored interval/replica occupancy and documented basis, provider traffic and physical measurement boundaries | Attributable storage GB h and transferable data GB | itu-ict-service-model |
| compute_asset_and_waste_share | channel_workstation_asset, commit_server_asset, retired_server_waste, retired_workstation_waste | For a separately modelled asset use eligible documented duty divided by supported positive total life duty over all uses on the same basis. Multiply asset inventory and any known separate applicable retirement activity by this share, then normalize by N. Verify actual end route and supplier coverage before assigning unbundled waste. Model actual other distinct electricity, water use, backup energy or treatment when supported and material. | Actual asset bill, service logs, supported life and life responsibility, net retirement mass and verified treatment | Equipment-use share and distinct actual waste routing per entry | itu-ict-service-model, pef-physical-allocation |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| authority_and_delivery | service scope and verified entry | Record responsible operator and authorized delivery roles, evidence of final status and first availability, and exact unit allocation when a purchase contains more than one play or date. Review uncertainty and reversal cohorts. | Authorized aggregate matching of pseudonymous entry and first-availability, status and scope signatures |
| closure_and_accumulation | attempts and requests | Preserve milestone times, successful handoff, retry/duplicate matching, list of cancelled, void, corrected and pending statuses and non-overlapping observation windows. Under duplicate or conflicting history do not infer accepted status without authoritative evidence. | Closed cohort disposition and exception log, event-time matching and reconciliation |
| energy_data_and_scope | operator and provider/site resources | Document virtual and physical hardware duty, metered power, equipment life/reference basis, common user driver, provider region, disjoint copy/transport scope and uncertainty. Describe separately sourced environmental effects only where evidenced. | Meter and provider statements, asset custody, time alignment and physical reconciliation |
| unresolved_records | limitations and confidentiality | Keep missing data, evidence-supported zero and out-of-scope activity distinct. Share necessary non-identifying evidence for validation. Do not substitute public financial totals, commercial illustrations or general IT ratios for measured service data. | Verified aggregate quantities, gap list, intake control and evaluation evidence |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_channel_scope | prepare_channel, record_entry, confirmed_single_draw_entry | Verify accountable operator role, actual direct online single-play/draw identification, published applicability and exact matching criteria. Reject e-Instant, retail/courier entries, independent wallet service, conducting the drawing or prize outcomes for this reference. | unsd-cpc-online-lottery, nh-online-draw-channel, nh-ilottery-terms, nh-fy25-operations |
| verify_closed_count | provide_confirmation, reconcile_support, confirmed_single_draw_entry | Confirm independently authoritative acceptance and matched authorized first confirmation availability. Check last applicable reconciliation for confirmed void or replacement, and deduplicate repeated notifications. Evidence of purchase money, an order number, convenience account history or screenshots alone is insufficient. If later evidence corrects status within the modeled cohort, reopen or disclose the result revision. | nh-ilottery-terms, nh-online-draw-channel |
| verify_host_and_payment_splits | commit_host_compute, commit_local_grid, external_payment_service, account_authority_storage, audit_replica_storage, confirmation_network_data | Require documented operator/provider overlap mapping, disjoint data/cooling/storage and charge coverage. Prove actual external payment or verification duty before adding such an item. Keep actual refund/action processing distinct from payments and delivered entries. | nh-ilottery-terms, itu-ict-service-model, pef-physical-allocation |
| verify_allocations_and_retirement | channel_workstation_asset, commit_server_asset, local_cooling_grid, retired_server_waste, retired_workstation_waste | Verify representative energy scope, positive whole-life or all-user denominators and actual responsibilities for supplier activity and retirement recipient. Distinguish verified reuse from waste. Do not infer power from equipment maximum rating or assume generic recovery. | itu-ict-service-model, pef-physical-allocation |
| verify_comparable_result | results | Compare only compatible single-play/draw accounting, authoritative first-availability crossover, cohort closure, digital operating and settlement routes, verification and hosted/owned network/asset boundaries. Disclose differences in retries, measurement periods and work for entries that were not delivered. | nh-ilottery-terms, nh-fy25-operations, itu-ict-service-model, pef-physical-allocation |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground direct online lottery entry operation from covered request through authoritative record and first confirmation availability |
| downstream_use | Model an identifiable entry-channel contribution in a digital service study or compare compatible authority and delivery routes |
| allowed_use | Authorized and auditable equivalent single-play/draw entry and delivery status, linked actual environmental activities and reconciled resource boundaries |
| excluded_use | Retail sale, probability or value assessment, financial transaction-only inventory, actual draw and prize operation, generalized Internet usage |
| required_metadata | Accountable authority and recipient eligibility, cohort status and closure, retry/void assumptions, actual sites/provider and event/resource keys, allocation/life boundaries |
| required_quality_disclosure | Confidential source coverage, unresolved product or exchange identity, observation periods, operation assumptions and physical-basis uncertainty |
| update_trigger | Changed reference unit, effective entry and confirmation rules, hosting/activity or payment responsibility, actual measurements or equipment/storage basis |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-online-lottery | official_guidance | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, PDF p. 529 (96921 and 96929). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classifies online gambling and distinguishes other gambling. The entry channel scope and exclusion of drawing are narrow method choices. |
| nh-online-draw-channel | literature | New Hampshire Lottery, draw-games online purchase support, channel introduction and successful purchase indication. https://faq.nhlottery.com/support/solutions/articles/156000372557-how-do-i-purchase-draw-games-online- | Actual online draw entry availability and customer-facing acknowledgement. Illustration provides neither independent authoritative acceptance nor measured numbers. |
| nh-ilottery-terms | official_guidance | New Hampshire Lottery, iLottery Terms & Conditions, VI Online Purchases (Transaction History), VII Purchasing Tickets (Purchases and Game Disputes). https://www.nhlottery.com/terms-and-conditions/ilottery | Authoritative validated ledger versus user-facing account history, optional request authorization or external payment distinction and disputed status. No technical or universal regulatory assumptions. |
| nh-fy25-operations | literature | New Hampshire Lottery Commission, Annual Comprehensive Financial Report FY2025, physical PDF p. 40 (printed p. 38), management discussion on iLottery. https://gc.nh.gov/lba/AuditReports/FinancialReports/pdf/Lottery%20Annual%20Comprehensive%20Financial%20Report%202025.pdf | Actual listed online draw products separate from e-Instant product activities. No data-centre layout, accepted-entry quantities or operating rates taken from the financial reporting. |
| itu-ict-service-model | standard | ITU-T L.1410 (11/2024), §§7.1.5, 7.2.3.5.1 and 7.3.3.9, PDF pp. 31, 45 and 59. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Actual operating life, ICT service systems and applicable physical allocations for data centres and network services. No per-transaction energy factor. |
| pef-physical-allocation | method_factor | European Commission Recommendation (EU) 2021/2279 corrected consolidated text, Annex I §4.5, PDF pp. 87–88. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Subdivision first and documented underlying physical relationships for remaining joint activities. |
