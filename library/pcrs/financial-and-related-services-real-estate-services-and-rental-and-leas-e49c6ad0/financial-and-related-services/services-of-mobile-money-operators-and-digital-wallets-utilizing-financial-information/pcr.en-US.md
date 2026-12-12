---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.services-of-mobile-money-operators-and-digital-wallets-utilizing-financial-information
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# UK domestic personal transfers between funded e-money wallets

## 1. Scope and Applicability

This PCR covers the service a single authorised e-money operator supplies to two existing UK personal wallet holders when it completes a peer-to-peer GBP transfer funded entirely by the sender's available GBP e-money balance at instruction. The operator uses wallet and financial information to verify the instruction and update its own ledger. Delivery requires a matched effective debit and credit with evidence that the recipient can use the credited balance.

PayPal UK Ltd is a real example. Its UK account terms distinguish e-money from bank accounts. Its service description explicitly provides for moving e-money from the sender's account to the recipient's account and separately describes manual and automatic funding from external sources. Its UK app instructions describe personal sending. Its consumer fee schedule distinguishes domestic Friends and Family payments from purchases and donations. Its status documentation defines the successful receipt outcome, and its agreement distinguishes available from restricted funds. These sources document the offered service route and delivery condition. Apply the method to a particular operator, channel and period using actual protected route, posting and resource records. The public sources supply neither an individual transfer record nor its infrastructure quantities. `paypal-uk-terms`, `paypal-uk-service`, `paypal-uk-app`, `paypal-uk-fees`, `paypal-uk-status`, `fca-paypal-uk`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.services-of-mobile-money-operators-and-digital-wallets-utilizing-financial-information |
| classification_refs | CPC 3.0 71594, narrower mapping |
| covered_products | UK domestic GBP personal transfers using existing balances and existing wallets on the same regulated e-money operator's ledger |
| excluded_products | Bank deposits and account-to-account bank transfers, wallet loading and external funding at instruction, cash-in and cash-out, wallet account opening, merchant acquiring, donations and payments for goods or services, standalone payment processing or clearing, inter-operator transfers, cross-border or currency-converted payments, and wallet functions that do not use financial information |
| representative_product | One completed debit-to-credit transfer between existing UK personal wallets with a usable recipient GBP balance |
| production_route | Operator receives personal wallet instruction → validates available GBP balance and transaction eligibility → posts and reconciles linked debit and credit → makes credit usable and records completion |
| market_state | Transfer delivered to the recipient wallet and evidenced by the operator's reconciled completion records |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver one personal GBP transfer from an available e-money balance to another existing personal wallet of the same UK operator |
| How much | One distinct completed transfer evidenced by both ledger sides |
| How well | Match the effective GBP principal debit and credit to the same instruction, verify existing UK personal wallets and internal GBP balance funding, and confirm the credited balance is usable and completion is evidenced |
| How long or cycle | From operator receipt of the instruction through the first evidenced usable credit with matching effective debit and completion, with associated operating effort collected over one disclosed representative period |
| reference_flow_link | `wallet_transfer_output` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed UK domestic GBP personal e-money wallet transfer |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Operator and channel; UK personal wallet status of both parties; GBP on both sides; full prior balance funding and same-operator route; matched postings and usable credit criteria; reporting time zone and period; duplicate and pending handling with reversals and carry-over; hosting and site scope; resource allocation and access boundary and material exclusions |

Include the qualifiers in dataset metadata or equivalent foreground documentation. The funded starting state can result from an earlier load or receipt, which is outside this transfer service.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_transfer_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count each qualifying original instruction once when effective debit, usable credit and completion are all evidenced. Use cp_transfer and the completion timestamp in the declared time zone. Debit and credit postings do not count as separate services. |
| `energy_unit` | electricity amounts | Net calorific value | MJ | Preserve underlying kWh, site and supply context. Multiply allocated kWh by 3.6 MJ/kWh when expressing electricity exchange in MJ. Preserve the supply datasets' actual geography and voltage. |
| `hosted_unit` | reserved virtual CPU hosting | Time | h | Count recorded provisioned hours for each declared vCPU configuration. Preserve the provider's configuration and covered lifecycle processes when linking to an hour-based inventory. An hour is not interchangeable across unlike configurations. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Operator receives a personal payment instruction involving two existing UK wallets and an available GBP balance sufficient to fund the entire principal with no contemporaneous external draw |
| starting_condition_role | Defines the already-funded state and separates the wallet transfer from earlier funding, customer onboarding and subsequent disposition of the balance |
| product_classification_scope | An internal personal e-money transfer supplied by the wallet operator using financial information, ending with matched effective postings and a usable credit |
| recursive_input_rule | Treat pre-existing balance and posting records as evidence. Trace actual purchased supporting services and operator operation once, and do not recurse into wallet payments or funds that established the opening balance. |
| upstream_dataset_requirement | Match actual hosting configurations and regions, metered electricity supply and voltage, attributable equipment and life, and actual water, waste or emission identities and boundaries |
| disclosure | Declare completion and cutoff rules, channel and operator boundaries, observed sites and providers, access exclusions, resource coverage, allocation drivers and unresolved material gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_wallet_service` | transaction function | Include intake, the operator's actual authentication, balance, eligibility and transaction-risk checks, queue handling, ledger posting, reconciliation, and status or notification work needed for delivered usable credit. Include attributable exception work, operational support, audit retention, backups, failover and reserve in the operating period. A prior account-opening check or ordinary account servicing is outside this route. Attribute a shared ongoing control only to the extent it supports the included service. | `paypal-uk-service`; `paypal-uk-terms`; `paypal-uk-status`; `itu-l1410-2024` |
| `boundary_rails` | applicability and exclusions | Exclude a transfer involving external funding, payment rails for this instruction, cash agents, inter-operator settlement, FX, donations, merchant checkout or acquiring. Use the actual funding and settlement route even when an operator offers multiple routes from the same app. Standalone clearing and wallets without financial information are distinct from the covered service. Disclose customer devices and public access networks as outside the operator gate. A wider study may link their actual activity separately and remove overlap with provider-owned network coverage. | `unsd-cpc3-pinned`; `paypal-uk-service`; `paypal-uk-app`; `paypal-uk-fees`; `itu-l1410-2024` |
| `boundary_money` | operational records and inventory | Use GBP amounts, balances, fees and posting events to classify and reconcile the service. The completed transfer is the service output. Principal, fees, safeguarded funds and accounting entries do not enter the LCI as physical exchanges. Retain only the aggregate or pseudonymous records needed for inventory verification. | `paypal-uk-service`; `paypal-uk-terms`; `itu-l1410-2024` |
| `boundary_resources` | equipment and providers | Cover the operation and attributable life-cycle requirements of operator-controlled and procured compute, storage, network and support equipment. Include material software development and maintenance attributable to providing this route when evidenced. Include material cooling, standby, backup generation, maintenance and actual retirement or waste burdens, whether delivered by the operator or supplier. Partition direct electricity, hosted services and embodied inventories by region, layer and coverage so each resource enters once. | `paypal-2025-10k`; `itu-l1410-2024` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `wallet_intake` | Instruction intake and transaction controls | required | Covered wallet instruction attempts and associated control work | service foreground | per reference flow |
| `wallet_ledger` | Posting, reconciliation and completion | required | In-scope queue and ledger activity, status delivery and exception work | service foreground and reference output | per reference flow |
| `wallet_infrastructure` | Infrastructure and operational support | required | Attributable operator and third-party supporting resources, disaggregated when evidenced | supporting foreground | per reference flow |

### Process: Instruction intake and transaction controls (`wallet_intake`)

Record all attributable intake and controls through route disposition. Use the shared pool once if stage meters are unavailable.

#### Inputs

##### Product flows

###### Electricity for transaction controls (`intake_electricity`)

Use separately observed operator intake and transaction control electricity.

- Selected flow: Alternating current
- Flow property / unit: Net calorific value / MJ
- Amount rule: Allocate recorded intake electricity using cp_power.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `itu-l1410-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Posting, reconciliation and completion (`wallet_ledger`)

Retain queue, effective two-sided posting, reconciliation, availability and completion evidence. Classify exceptions and keep their resource requirements.

#### Inputs

##### Product flows

###### Electricity for ledger processing (`ledger_electricity`)

Use separately observed queue, ledger, reconciliation and status electricity, including attributable retries and exceptions.

- Selected flow: Alternating current
- Flow property / unit: Net calorific value / MJ
- Amount rule: Allocate recorded ledger electricity using cp_power and exclude power already covered by the provider service.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `itu-l1410-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Completed internal wallet transfer (`wallet_transfer_output`)

The delivered forward service with verified matched postings and usable recipient credit.

- Selected flow: Completed UK domestic GBP personal e-money wallet transfer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_transfer`
- Sources: `paypal-uk-service`; `paypal-uk-status`

##### Waste flows

##### Elementary flows

### Process: Infrastructure and operational support (`wallet_infrastructure`)

Cover supporting capacity, standby, retention, continuity and attributable operational support, including material workplaces. Apply the conditional cards to observed resources and complete any other material exchanges under Section 8.

#### Inputs

##### Product flows

###### Facility and shared support electricity (`support_electricity`)

Use attributable facility and shared load after stage meters and purchased service coverage are removed. Include unsplit stage loads only where this boundary meters them.

- Selected flow: Alternating current
- Flow property / unit: Net calorific value / MJ
- Amount rule: Allocate reconciled remaining electricity using cp_power and match actual supply region and voltage.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `itu-l1410-2024`

###### Purchased reserved vCPU hosting (`hosted_vcpu`)

Use only for actual reserved vCPU delivery with a configuration-specific, regional upstream inventory per provisioned hour.

- Selected flow: Reserved virtual CPU hosting service
- Flow property / unit: Time / h
- Amount rule: Allocate hosted hours using cp_hosting and verify provider coverage before adding other exchanges.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosting`
- Sources: `paypal-2025-10k`; `itu-l1410-2024`

###### Attributable server manufacture (`server_manufacture`)

Use a matching configuration with a mass-based manufacturing inventory outside purchased service coverage. Document distinct per-device inventory units using the asset records where applicable.

- Selected flow: Rack-mounted server
- Flow property / unit: Mass / kg
- Amount rule: Attribute net server mass by period share of useful life and evidenced share of installed capacity using cp_assets.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Delivered mains water for cooling (`cooling_mains_water`)

Use where municipal water crosses the boundary for cooling and is outside the hosting inventory.

- Selected flow: Tap water
- Flow property / unit: Mass / kg
- Amount rule: Allocate measured water using cp_cooling_water and convert metered volume using evidenced density where necessary.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling_water`
- Sources: `itu-l1410-2024`

###### Diesel for attributable backup generation (`backup_diesel`)

Use for observed operating and test runs of actual diesel generators outside hosting coverage. Their output is internally produced electricity.

- Selected flow: Diesel fuel
- Flow property / unit: Net calorific value / MJ
- Amount rule: Allocate reconciled fuel using cp_backup_fuel and convert with its evidenced net calorific value.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_backup_fuel`
- Sources: `itu-l1410-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Spent lead-acid UPS battery (`spent_ups_battery`)

Use only where this chemistry and actual waste transfer are verified and outside another included inventory.

- Selected flow: Spent lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Attribute the measured waste sent to the verified treatment route using cp_ups_waste.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ups_waste`
- Sources: `itu-l1410-2024`

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_attempts` | service effort | Assign measured effort to its service and stage. Include rejected, pending, cancelled, duplicate, retried and reversed work attributable to the scoped wallet service even when an attempt produces zero reference items. Include identifiable in-scope work with no successful transfer link in the service pool. Where orphan workload cannot be classified, preserve it as a residual and assess sensitivity before claiming completeness. Keep unrelated service activity in the applicable shared-pool denominator but outside the numerator for this route. | `paypal-uk-status`; `itu-l1410-2024` |
| `allocate_active` | shared active queue, compute, storage and network pools | Use direct measurement or subdivision first. Allocate remaining active workload pools using the measured physical driver appropriate to that pool. Verify the energy relationship of resource-time or traffic under the observed workload and include mixed-service and unsuccessful jobs in the pool-wide denominator. Require observed resource equivalence before using event counts. The amount transferred and revenue do not represent workload. | `itu-l1410-2024` |
| `allocate_capacity` | baseline, reserve and equipment | Use evidenced provisioned or reserved capacity-time and actual asset use/life for fixed load and embodied inventory. Cover redundant sites, backups and changes in capacity. Support cooling shares with attributable ICT demand or metered facility loads. Preserve residual and unused capacity and justify who bears it. Exclude any burden already covered by a purchased hosting inventory. | `paypal-2025-10k`; `itu-l1410-2024` |
| `allocate_outputs` | service and by-products | Treat the debit, credit, audit record and status message as parts of one transfer. Identify any separately supplied function before allocating its joint resources. Observed waste is assigned to its actual handling route. Credit no hypothetical avoided bank activity. | `paypal-uk-service`; `itu-l1410-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_transfer` | wallet_ledger | wallet_transfer_output | acceptance_record | protected instruction and attempt keys; wallet jurisdiction, operator and personal status; channel; prior available GBP funding flag; external route flags; posting ids and status; equality of GBP principal postings; credit availability and completion timestamps; linked compensations and duplicate groups | Join operator-side routing, ledger and completion records under access control. Verify both postings and credit availability against the effective event history. Carry forward only non-sensitive evidence. Reconcile opening and closing open attempts and late corrections. | Item(s) | each attempted instruction and status change | representative operating period plus traceable boundary events | operator transaction and control scope | per reference flow | matched ledger audit, route eligibility, outcome counts and deduplication reconciliation |
| `cp_power` | wallet_intake; wallet_ledger; wallet_infrastructure | intake_electricity; ledger_electricity; support_electricity | meter_record | region and voltage; meter hierarchy; interval kWh; submeter and facility coverage; stage and service driver values; idle, backup and cooling coverage | Reconcile main and submeter totals with time-aligned telemetry and disjoint service pools. Reconcile on-site generation against facility meters so generator output does not enter the purchased electricity input. Confirm supplier inclusions. Resolve power from actual records, not by multiplying nominal equipment power by transfer count. | kWh | each meter interval | operating period with disclosed outages and failover | operator sites and separately metered suppliers | per reference flow | meter QA, stage attribution, pool reconciliation and supply matching |
| `cp_hosting` | wallet_infrastructure | hosted_vcpu | supplier_record | delivery configuration, region and provisioned hours per vCPU; measured driver shares; delivered lifecycle and boundary; uptime and redundancy; uncovered storage, routing and support | Reconcile supplier's delivery and use records with the included service. Confirm inventory coverage and use a compatible upstream unit. Support alternate provider configurations and omitted material components with distinct actual flow rows. | h | each applicable provisioned interval | operating period | actual supplier region and service | per reference flow | service agreement, usage/availability record and provider inventory boundary |
| `cp_assets` | wallet_infrastructure | server_manufacture | device_record | equipment configuration and net mass; commissioned and retired dates; useful life basis; total and service capacity-time; upstream inventory coverage | Read configuration-specific records and supplier specifications, including reserve assets. Attribute manufacturing and supported end-of-life burdens by elapsed share of evidenced useful life and supported share of capacity. Reconcile any direct waste with the linked lifecycle boundary. | kg | each configuration change and reporting period | operating period and evidenced asset life | operator sites or disaggregated supplier coverage | per reference flow | asset register, life and configuration evidence, compatible upstream model |
| `cp_cooling_water` | wallet_infrastructure | cooling_mains_water | utility_record | actual water supply and amount; density if converting volume; supplying site and cooling load; evaporation, discharge and stock change when material | Reconcile water meters and invoices against actual cooling coverage and allocated operating load. Identify any material discharge, withdrawal or evaporation separately with actual treatments and compartments. | kg | applicable meter intervals | operating period | included cooled facilities | per reference flow | utility records, water balance and treatment evidence |
| `cp_backup_fuel` | wallet_infrastructure | backup_diesel | fuel_record | generator and fuel specification; opening and closing stock; deliveries and draw; operating/test logs; net calorific value evidence | Reconcile measured fuel or stock balance, separate facility and delivered-power coverage, and add individual material direct emissions using applicable measured or verified factors. | MJ | each run and reporting period | operating period including reserve tests and failover | actual generator and linked site | per reference flow | fuel reconciliation, calorific value and emissions evidence |
| `cp_ups_waste` | wallet_infrastructure | spent_ups_battery | waste_transfer_record | battery chemistry; net waste mass; handover dates and destination; served capacity histories; upstream overlap | Verify the installed battery and actual waste transfer. Attribute observed waste using service-capacity records over its use and record any period distortions from infrequent replacement. | kg | each applicable removal and transfer | operating period and supported asset use history | included UPS site and actual waste route | per reference flow | asset records, weighing, treatment manifest and capacity evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `wallet_count` | wallet_transfer_output | N is the count of distinct eligible original instructions whose first evidenced completion occurred in the operating period. Use the latest of effective debit, availability of matched credit and completion evidence as the qualifying event time. Exclude test traffic, rejects, duplicates, pending or unclaimed attempts, incomplete postings and voids superseded before delivery. A later linked recovery or reversal of a delivered transfer adds no forward output and does not remove the original delivery. Correct the count if evidence shows the original delivery never occurred. | cp_transfer | N in Item(s) | `paypal-uk-service`; `paypal-uk-status` |
| `wallet_pool_share` | shared resources | Add the directly attributed amount to the sum of each disjoint shared pool multiplied by service driver quantity divided by total pool driver quantity. Use the same driver, site and interval for numerator and denominator, require positive totals, and reconcile the sum across services plus residual to the measured pool. | cp_power; cp_hosting; cp_assets; cp_cooling_water; cp_backup_fuel; cp_ups_waste | attributable amount by exchange, region and resource layer | `itu-l1410-2024` |
| `wallet_period_intensity` | physical and supporting exchanges | For each exchange divide its attributable amount in the observed period by N from that same period. Include attributable non-completion work and reconcile open cohorts across both edges. Where changes in queues, reversals, outages or replacement cycles distort pairing, extend the period and demonstrate representative throughput and resource coverage before using the intensity. Zero completions or unresolved material mismatches leave the intensity unavailable. | cp_transfer; wallet_count; wallet_pool_share | amount per reference flow | `itu-l1410-2024` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_route` | service qualifying evidence | Reconcile attempt, route and outcome counts with operator totals, protecting customer, balance and transaction details. Confirm existing personal wallets, currency, actual funding, matched postings, usability and cutoff. Report unresolved orphans, opening/closing work, and correction and reversal treatment without client identifiers. | Protected cp_transfer records and auditable aggregate counts |
| `dq_coverage` | lifecycle inventory | Verify each included site, supply, hosting and asset boundary. Identify separately any actual material underrepresented compute, storage, network, equipment, direct fuel or water, each refrigerant loss or combustion emission, sewage, discarded equipment or other waste. Add one atomic exchange per actual material identity, with a linked protocol, matched supply or receiving compartment, measurement, allocation and denominator. Identify material applicable resources without evidence as unresolved. Assign zero only for documented absence. | Meter hierarchy, supplier inventory coverage, configuration records, maintenance logs, emissions records and disposal manifests |
| `dq_amounts` | resource amounts and comparability | Require site-period actual amounts and uncertainty or independently supported envelopes where appropriate. Report metered fraction, non-completion share, residuals, allocation sensitivity, distinct supply geography, endpoint coverage, and treatment of gaps. Compare only matched service, route and observation boundaries. Platform-wide payment or energy totals cannot supply this route's quantity. | Period-level observations, evidenced ranges or uncertainty, and sensitivity results |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_wallet_output` | reference and denominator | Verify one Item(s) of the covered delivered transfer using the two linked effective postings, GBP prior balance, recipient credit availability and completion evidence. Reject externally funded or settled transfers, other currencies, unsupported recipient status, debit-only evidence, duplicate attempts and counts of money or messages. Verify N is positive and relates to the same declared period as the resource accounting. | `paypal-uk-terms`; `paypal-uk-service`; `paypal-uk-status` |
| `validate_wallet_work` | attribution | Confirm measured direct and shared resources reconcile, attributable failed and reversed work remains, residuals are disclosed, and meter and provider boundaries do not overlap. Review active and standby allocations, reserve assets and cross-period distortion. | `paypal-2025-10k`; `itu-l1410-2024` |
| `validate_wallet_inventory` | material completeness | Check upstream matches at actual supplier-region, configuration and unit, plus physical or service inventory unit and evidence. Mark a case incomplete for any material unverified route fact, identity, activity quantity, unattributed share, or provider overlap. No financial value enters the physical inventory. | `paypal-uk-service`; `itu-l1410-2024` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Background component for another study needing the same operator-gate transfer service |
| allowed_use | A UK domestic personal wallet-balance transfer in GBP that matches the adopted technology, availability, resource coverage and time scope |
| excluded_use | Monetary-value scaling, classification-wide averages, external rails or currency conversion, merchant payments, or extrapolation to full payment journeys without separate endpoint and network inputs |
| required_metadata | Operator market and channel, timing and completion evidence, eligibility and funding criteria, hosting region and topology coverage, and Section 3 qualifiers |
| required_quality_disclosure | Coverage of resources and unsuccessful work, actual and modelled quantities, material gaps and exclusions, allocation and cutoff, representativeness and uncertainty |
| update_trigger | Change in wallet route or control/availability semantics, hosting or electricity supply, material resource allocation or throughput, or access boundary |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-pinned` | official_guidance | UN Statistics Division, CPC Version 3.0 explanatory notes dated 30 June 2025, PDF p. 392, subclasses 71593 and 71594. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=392 | Classification distinction and the broader subclass including mobile money and financial-information wallets. |
| `paypal-uk-terms` | handbook | PayPal UK user agreement, updated 12 October 2026, Holding and using a PayPal balance (PayPal balance and Reserve account), Making A Payment, and Funding Your Payment. https://www.paypal.com/uk/legalhub/paypal/useragreement-full | UK e-money account and sending service, payment instruction, refusals and funding routes. |
| `paypal-uk-service` | handbook | PayPal UK Key Payment and Service Information, Funding an account, Sending payments, Receiving payments, Currencies and How do we know it’s you? https://www.paypal.com/uk/legalhub/paypal/servicedescription-full | Operator, account holders and e-money route. Distinguishes sending from external funding and indicates recipient delivery and transaction controls. |
| `paypal-uk-app` | handbook | PayPal UK Send and Receive Money, FAQ on sending and receiving money. https://www.paypal.com/uk/digital-wallet/send-receive-money | UK retail app, payment type and method selection, and destination wallet use. |
| `paypal-uk-fees` | handbook | PayPal UK Consumer Fees, Sending and receiving money, including Sending domestic personal transactions. https://www.paypal.com/uk/digital-wallet/paypal-consumer-fees | Distinguishes the marketed UK personal transaction route from commercial payments and donations. |
| `paypal-uk-status` | handbook | PayPal UK Help Centre, payment and money request statuses, help668. https://www.paypal.com/uk/cshelp/article/what-does-the-status-of-my-payment-or-money-request-mean-on-my-paypal-account-help668 | Customer-facing descriptions of successful, pending, denied, returned and unclaimed payments. Operator ledger and usable credit evidence are still required. |
| `fca-paypal-uk` | official_guidance | UK Financial Conduct Authority Financial Services Register, PayPal UK Ltd, FRN 994790, payment services/electronic money status. https://register.fca.org.uk/s/firm?id=0014G000039G482QAC | Identifies the regulated e-money operator. |
| `paypal-2025-10k` | literature | PayPal Holdings 2025 Form 10-K, Item 1 Business, Technology, and Item 7, Key Metrics. https://www.sec.gov/Archives/edgar/data/1633917/000163391726000024/pypl-20251231.htm | Platform-level evidence for databases, own and third-party hosting, and resilience. Company-wide metrics cover mixed services and provide no route quantity or infrastructure configuration. |
| `itu-l1410-2024` | standard | ITU-T L.1410 (11/2024), §§ 7.2.3.5 and 7.3.3.9 and § 10.4. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT service life-cycle boundaries, inventory, sharing and reporting, applied with operator foreground data. |
