---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.processing-and-clearing-services-of-securities-transactions
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Central clearing of U.S. cash equities through NSCC CNS

## 1. Scope and Applicability

This PCR covers a daily central-counterparty clearing service supplied by the National Securities Clearing Corporation (NSCC) to its eligible clearing members for ordinary U.S. cash-equity trades within its Continuous Net Settlement (CNS) system. Apply it to a complete, reconciled NSCC business day for the covered route or to a declared, reproducible set of complete security-level netting groups for one business day. A group contains all participating members and all eligible obligations netted for that security. Use only standard cash trades in ordinary U.S.-listed common shares that are matched and agreed before submission by the exchange or other authorized submitter (locked-in). An issue with inseparable out-of-scope obligations cannot serve as an isolated tranche. First reconstruct the full netting perimeter when isolating a tranche and attribute shared services on that perimeter before extracting the in-scope inventory. A broker-only record or an arbitrary sample of tickets is insufficient.

On 23 April 2025 DTCC reported that NSCC processed 545 million transactions on 7 April and reached USD 5.55 trillion in processed value on 9 April. These are NSCC-wide figures for two different dates. The SEC's first-half April fails archive independently records outstanding CNS fails for Apple Inc. common stock (CUSIP 037833100) on settlement dates 7 April (2,652 shares) and 9 April (74,853 shares). This confirms recorded CNS positions in a common-share issue on those dates. The SEC quantities are aggregate outstanding balances across members, including surviving earlier fails. Public evidence does not establish the age or disposition of these fails, member coverage, an accepted complete tranche, corresponding trade dates, a reconciled day or resource quantities. Use protected, traceable operator and member or handoff-system records for an actual study. `nscc-apr-2025`, `sec-cns-fails`, `dtcc-2025-audit`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.processing-and-clearing-services-of-securities-transactions |
| classification_refs | CPC 3.0 71523, narrower within computer-based securities clearing and settlement |
| covered_products | One reconciled business-day service of NSCC CNS central clearing for locked-in standard cash trades in ordinary U.S.-listed common shares, across all member positions in the declared security perimeter |
| excluded_products | Separately supplied broker or venue execution, price formation and order routing, actual depository and bank movements and custody, portfolio management, non-CNS routes, bonds, exchange-traded funds, depositary receipts, unit investment trusts, derivatives, securities lending and other nonstandard routes |
| representative_product | A reconciled daily CNS netting and clearing service for a complete ordinary-common-share perimeter with member reports, delivered instructions, and linked dispositions for residual fails |
| production_route | Authorized intake of a previously matched trade → NSCC validation → CNS eligibility and guarantee/novation → netting including prior open obligations and relevant adjustments → participant position reports and required settlement instructions → reconciliation of closing positions and carry-forward |
| market_state | Member reports and required instructions are handed off and the stated day's report, instruction status and closing positions reconcile with auditable evidence |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver one daily NSCC CNS clearing service for the declared standard cash-equity perimeter through evidenced reporting, settlement-instruction handoff and position reconciliation |
| How much | One reconciled clearing business day for the declared security perimeter, counted once |
| How well | Reconcile validated and eligible transactions and applicable guarantee evidence, opening and closing positions, all relevant member-by-security net obligations and required instructions. Confirm member report delivery and instruction handoff, or documented rule-based disposition where no instruction is due. Link aged and newly carried fails without declaring the underlying securities delivered. |
| How long or cycle | One NSCC settlement business day, including all in-scope runs and their actual cutoff and time zone, linked earlier capture or guarantee work attributable to that day, and the closing position reconciliation. Distinguish trade date, scheduled settlement date and actual event and handoff times. |
| reference_flow_link | `cns_clearing_day_output` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Reconciled NSCC CNS cash-equity clearing business day for a declared security perimeter |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | NSCC infrastructure and applicable rule edition; CNS route and eligible common-share population; reproducible security perimeter and all associated members or reconciliation coverage; NSCC business date and time zone with run boundaries and cutoffs; approved source and locked-in match with NSCC validation and guarantee event; opening and closing positions with fail aging and adjustment dispositions; report delivery and instruction handoff; observed workload and resource regions with sharing and exclusions |

A later fail resolution is a subsequent clearing event. A documented open position may remain at the close of a reconciled day. Evidence of position closure for all shares is unnecessary for this reference, while an unexplained balance, missing disposition or unverified handoff prevents the count. Use the same perimeter definition when averaging comparable days.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_day_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one delivered and reconciled day per date and declared full perimeter using cp_cycle and cp_positions. Do not count runs, messages, individual trades, clearing members, shares, rejects, replays or open fails as service outputs. Never add an overlapping tranche to the full day or treat distinct tranches as interchangeable units. |
| `electricity_conversion` | purchased electricity | Net calorific value | MJ | Preserve readings in kWh and metering, supplier, geography and voltage evidence. Multiply reconciled attributable kWh by 3.6 MJ/kWh if the linked exchange is in MJ. Separate generator output from purchased electricity. |
| `host_units` | purchased virtual CPU hosting | Time | h | Preserve actual provisioned time for each supported virtual CPU configuration and region when using an upstream inventory for provisioned hours. Keep provisioned and active hours distinct. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | NSCC receives an authorized post-trade submission already matched by an approved source for eligible clearing members, with opening CNS positions and linked fails brought forward as records |
| starting_condition_role | Defines the provider gate at entrance to NSCC processing and the prior position state entering the dated clearing cycle |
| product_classification_scope | The NSCC CNS daily central clearing and instruction preparation portion of CPC 3.0 71523 for ordinary eligible U.S. cash equities |
| recursive_input_rule | Use trade, contractual, position and outside settlement-status records as reconciliation evidence. Include actual purchased support and their upstream physical inventories once. Do not recurse into preceding trade execution, investment holdings or previous-cycle clearing inventories. |
| upstream_dataset_requirement | Match actual electricity supply, site and voltage, purchased computing configuration and region, the covered asset lifetime and stages, and actual emission and waste identities or receiving routes |
| disclosure | Declare observed protocol and provider coverage, included cycle and perimeter, report and instruction evidence, treatment of prior positions, material gaps, allocation, and infrastructure and service exclusions |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_trade_gate` | intake and clearing guarantee | Include NSCC acceptance and validation of locked-in submissions from an approved exchange or authorized broker-dealer, and checks of route, member and instrument eligibility. Verify that the trade was matched before submission and that NSCC validated the trade. Trace the applicable guarantee and novation under the dated rules for that route. Exclude bilateral comparison services, separately supplied order routing, matching of orders to execute trades, broker execution and price formation (including CPC 71521, where applicable). | `unsd-cpc3-pinned`; `dtcc-utc`; `dtcc-cns`; `dtcc-2025-audit` |
| `boundary_positions` | CNS netting and handoff | Include novation, netting, mark-to-market and other positions adjustments when applicable, member reporting, required settlement-instruction handoff, and the records needed to reconcile dispositions and carry-forward. Include only NSCC-side work to reconcile downstream statuses. Exclude DTC's depository book-entry security movements, actual settlement-bank or payment-system funds movements, safekeeping and custody. Exclude separate portfolio management, non-CNS clearing, and uncovered securities and trade types. | `unsd-cpc3-pinned`; `dtcc-cns`; `sec-cns-operation`; `dtcc-2025-audit` |
| `boundary_resources` | attributable infrastructure and service support | Include direct and shared production services, attributable duplicate processing, checks, retries, exceptional processing, replicated storage, backup and recovery, reserved failover equipment and facility overhead. Include material network, asset manufacture and end of life, cooling, operator support and attributable software operation or maintenance, whether operator- or provider-supplied. Include only service-attributable communications; a wider study can add member-side operations without overlap. | `itu-l1410-2024`; `dtcc-cns` |
| `boundary_financial` | financial records | Retain holdings, notionals, fees, collateral, guarantee exposure, margin and accounting entries only as financial context and reconciliation evidence. Include actual resource use of the associated in-scope operational controls. Netting's reduction in the number of downstream deliveries does not by itself establish electricity savings or a credit. | `dtcc-2025-audit`; `sec-cns-operation`; `itu-l1410-2024` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `cns_intake` | Authorized locked-in trade intake and validation | required | In-scope post-trade intake, validation, rejects and upstream capture work attributable to the selected cohort | service foreground | per reference flow |
| `cns_netting` | Guarantee, position netting and exception handling | required | In-scope guarantee and novation controls, netting, marking and fail processing | service foreground | per reference flow |
| `cns_close` | Position reporting, instruction handoff and cycle reconciliation | required | All in-scope reports and instructions including corrections, permitted no-instruction outcomes and closing position evidence | service foreground and reference output | per reference flow |
| `cns_infrastructure` | Infrastructure and operational support | required | Material operator and purchased support with actual logical, physical and supplier coverage | supporting foreground | per reference flow |

### Process: Authorized locked-in trade intake and validation (`cns_intake`)

Use immutable intake and correction logs to trace valid incoming records, duplicate submissions and rejects. Verify the locked-in match, approved source and member authorization. Shared metering is handled under infrastructure if separate readings are unavailable.

#### Inputs

##### Product flows

###### Purchased electricity for intake processing (`intake_electricity`)

Use dedicated purchased electricity only when the intake load is separately measured.

- Selected flow: Purchased grid electricity
- Flow property / unit: Net calorific value / MJ
- Amount rule: Allocate intake electricity from cp_power using the site and supply boundary.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `itu-l1410-2024`

### Process: Guarantee, position netting and exception handling (`cns_netting`)

Link validated records to the applicable CNS guarantee acceptance and all participant netting positions. Retain the dated adjustments and fail activity in the workload.

#### Inputs

##### Product flows

###### Purchased electricity for guarantee and netting processing (`netting_electricity`)

Use dedicated purchased electricity where these loads are separately measured.

- Selected flow: Purchased grid electricity
- Flow property / unit: Net calorific value / MJ
- Amount rule: Allocate guarantee, netting and exception processing electricity from cp_power.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `itu-l1410-2024`

### Process: Position reporting, instruction handoff and cycle reconciliation (`cns_close`)

Keep accepted report and instruction states, pending delivery statuses and linked dispositions, and verify each closing position against the full member-by-security reconciliation.

#### Inputs

##### Product flows

###### Purchased electricity for reporting and reconciliation (`close_electricity`)

Use dedicated purchased electricity where these loads are separately measured.

- Selected flow: Purchased grid electricity
- Flow property / unit: Net calorific value / MJ
- Amount rule: Allocate reporting, handoff and reconciliation electricity from cp_power.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `itu-l1410-2024`

#### Outputs

##### Product flows

###### Reconciled cash-equity clearing business day (`cns_clearing_day_output`)

Use one delivered daily clearing service for the full declared perimeter. It ends with recorded reporting and instruction handoff and reconciled balances, including tracked open fails.

- Selected flow: Reconciled NSCC CNS cash-equity clearing business day for a declared security perimeter
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_cycle`
- Sources: `dtcc-utc`; `dtcc-cns`; `sec-cns-operation`; `dtcc-2025-audit`

### Process: Infrastructure and operational support (`cns_infrastructure`)

Use actual metering and provider boundaries. Conditional cards apply only when their stated exchange occurs and is outside other upstream coverage. Add separate material exchanges under Section 8 based on site-specific records.

#### Inputs

##### Product flows

###### Purchased electricity for shared infrastructure (`shared_electricity`)

Use purchased electricity for shared active and standby infrastructure. Include unsplit stage loads here only once and distinguish site cooling and network electricity already included in a provider inventory.

- Selected flow: Purchased grid electricity
- Flow property / unit: Net calorific value / MJ
- Amount rule: Allocate the reconciled shared purchased electricity from cp_power.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `itu-l1410-2024`

###### Purchased reserved virtual CPU hosting (`cns_hosting`)

Use only for an evidenced procurement and an upstream inventory consistent with the configuration and provisioned-hour basis. Independently add only material layers excluded from that inventory.

- Selected flow: Reserved virtual CPU hosting service
- Flow property / unit: Time / h
- Amount rule: Allocate provisioned capacity hours from cp_hosting and reconcile supplier coverage.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosting`
- Sources: `itu-l1410-2024`

###### Allocated server manufacture (`cns_server`)

Use for matching rack-mounted server manufacturing inventories expressed per unit of mass and outside purchased-service coverage. Verify asset-specific conversions if a compatible supplier inventory instead uses a documented device quantity.

- Selected flow: Rack-mounted server
- Flow property / unit: Mass / kg
- Amount rule: Attribute server manufacture using the equipment mass, period share of useful life and supported service capacity fraction from cp_assets.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Purchased mains water for cooling (`cns_water`)

Include municipal supply when it crosses the facility boundary for cooling and is outside provider coverage.

- Selected flow: Tap water
- Flow property / unit: Mass / kg
- Amount rule: Allocate cp_water readings. Where collected by volume, convert to mass using a documented density.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water`
- Sources: `itu-l1410-2024`

###### Diesel for on-site backup generation (`cns_diesel`)

Use actual fuel draw for included backup generation and tests, outside purchased-service coverage. Backup electricity produced inside the boundary is internal.

- Selected flow: Diesel fuel
- Flow property / unit: Net calorific value / MJ
- Amount rule: Convert allocated fuel consumption from cp_fuel using an evidenced net calorific value.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Retired server sent to treatment (`cns_server_waste`)

Use actual retired server bodies when their downstream treatment is not covered by another inventory. Handle separately removed components as distinct flows where material.

- Selected flow: Waste rack-mounted server
- Flow property / unit: Mass / kg
- Amount rule: Allocate recorded net waste mass from cp_waste using asset-history attribution and check treatment boundaries.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `itu-l1410-2024`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_first` | shared and dedicated resources | Subdivide or meter direct service loads first. For nonoverlapping shared pools, attribute active compute by measured energy or calibrated utilization by hardware class, storage by evidenced capacity-time and attributable reads/writes where material, and network by matched traffic volume or access use. Use compatible facility measurements for cooling and overhead. Assign standby and redundant capacity with its evidenced time and reserved service share. Include attributed attempts and retries in driver measurements. | `itu-l1410-2024` |
| `allocate_workload_verify` | remaining shared resource pools | Use homogeneous weighted job or transaction counts only when tested against measured resource use for the facility, interval and workload, including unusual processing such as fails and replays. Reconcile normalized shares against the whole measured pool and retain unresolved residuals and sensitivity. Never use trade value, margin, shares, claimed cost savings or market share as an inventory driver. | `itu-l1410-2024`; `dtcc-2025-audit` |
| `allocate_single_service` | clearing output and overlaps | Participant reports, instructions, adjustments and balance messages are functions of the clearing output, with no separate credited co-product. Reconcile shared compute, positions and risk controls across routes and prevent overlapping day and tranche counts. Separate provider layers and nested meters to avoid duplication of electricity, cooling, assets and end-of-life treatment. | `dtcc-cns`; `sec-cns-operation`; `itu-l1410-2024` |

## 8. Foreground Data Collection, Calculation and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_intake` | cns_intake | authorized cohort | operator_event_record | protected transaction and version keys; approved source and authorized member; instrument class and eligibility; trade date and scheduled settlement date; route; locked-in match evidence, validation, guarantee and corrections; business date and timestamps | Join dated NSCC intake/eligibility logs to prior matched-trade evidence, NSCC validation and the applicable guarantee rule. Retain event order and route assignments for linked transactions and exception work. Preserve valid or superseded versions without double counting. | source-native event units | each event and correction | applicable cohort history and declared processing window | relevant NSCC intake and control services | per reference flow | approved submitter and member scope, exact rule edition, join reconciliation and reason-coded discrepancies |
| `cp_positions` | cns_netting; cns_close | complete member-by-security position bridge | operator_position_record | security and pseudonymous member keys; signed opening positions; new due transactions, adjustments and marks; prior-fail origin and aging; downstream disposition confirmations; linked correction, carry-forward and instruction keys; signed close; run time and cutoffs | Join the actual CNS position and correction records across runs and day edges. Reconcile by member and security on the full participating netting perimeter. Verify that excluded activities do not enter an isolated position group. Use accepted outside-system status records solely as disposition evidence. | shares for position quantities; native currency for accounting comparisons | each applicable run, disposition and daily close | opening through signed close and earlier linked position lineage | all member positions and relevant NSCC services for each selected security | per reference flow | balanced position bridge, matching exception codes, linked prior fails and aged-fail reconciliation |
| `cp_cycle` | cns_close | cns_clearing_day_output | acceptance_record | agreed perimeter identifier, member coverage, business date, time zone and run cutoffs; linked intake and position checks; delivered report IDs; accepted instruction or documented no-instruction disposition; closing reconciliation sign-off or auditable equivalent | Match protected NSCC reports and instruction dispatch records to member delivery evidence and acknowledged interface handoff, or traceable system receipt. Where the rules produce no instruction, verify that disposition from the position records. Require consistent close evidence and reconcile corrected reports to the final delivered version. | Item(s) | each observed business day | reconciled close with linked prior capture and later evidence received before study cutoff | declared complete CNS clearing scope and member or interface endpoints as evidence only | per reference flow | one countable day with covered membership, delivered reports and traceable dispositions, verified handoff and final reconciled close |
| `cp_power` | cns_intake; cns_netting; cns_close; cns_infrastructure | intake_electricity; netting_electricity; close_electricity; shared_electricity | meter_record | dated meter readings; meter hierarchy and supply geography, supplier and voltage; dedicated and shared loads; workload and facility usage; network and redundancy loads; upstream overlap | Reconcile grid readings to bills, submeter boundaries and operating logs. Include measured standby and actual reruns. For shared layers collect total and service driver by matching site, hardware class and interval. Verify backup-generated electricity separately. | kWh | actual meter intervals and end-of-window check | qualifying date and attributed earlier operations or matched representative period | operator-controlled meters and verified supplier supply intervals | per reference flow | meter records, coverage and driver reconciliation, same-period trace and duplicate coverage checks |
| `cp_hosting` | cns_infrastructure | cns_hosting | supplier_usage_record | region, configuration and reserved hours; provisioned versus active time; provider resource boundaries; replication and exclusions | Use reconciled supplier usage and configuration-specific inventory. Identify whether electricity, cooling, networking, manufacture and end of life are covered and add verified missing material layers separately. | h | each billed interval and configuration change | matching observation period | actual hosting region and service boundary | per reference flow | service telemetry, supplier inventory and nonoverlapping boundary evidence |
| `cp_assets` | cns_infrastructure | cns_server | asset_record | type and measured or documented net equipment mass; installed active and reserve capacity; commissioning and retirement; useful life; distinct life-cycle layers | Match actual installed configuration, reconcile capacity and service share, and allocate manufacture using elapsed operating-period share of evidenced useful life. Trace other material equipment classes and their lifecycle boundaries. | kg | each inventory and material hardware change | observation period and supported useful life | operator sites and separately evidenced assets outside supplier coverage | per reference flow | asset records, verified lifetime and supported region and manufacturing model |
| `cp_water` | cns_infrastructure | cns_water | utility_record | water source, meter readings, supply region, water balance, evidence for density where necessary | Reconcile actual cooling mains supplies to facility operation and allocated cooling load. Track separate material withdrawal, evaporation and discharge quantities and routes. | kg | each applicable meter interval | observation period | included sites with observed mains-cooled operation | per reference flow | reconciled utility records and water balance |
| `cp_fuel` | cns_infrastructure | cns_diesel | fuel_record | fuel specification and net calorific value; generator run and test logs; measured draw or stock balance | Verify actual diesel usage for included backup duty, reconcile stock change and generator energy, and use applicable measured or verified factors for each material direct emission. | MJ | each applicable run and reporting period | observation period including recorded backup operations or tests | included facilities and their actual generators | per reference flow | fuel, generator and combustion evidence |
| `cp_waste` | cns_infrastructure | cns_server_waste | waste_transfer_record | retired asset configuration; net waste mass; transfer date; treatment route; service-use history | Match retirement records with waste transfers and treatment destination. Verify the attribution period and treatment overlap. Document replacement-event effects on representativeness. | kg | each relevant retirement and transfer | observation period and evidenced prior asset use | included facilities and actual treatment routes | per reference flow | asset register, weighing, recipient records and downstream inventory boundary |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `bridge_net_positions` | each member and security | Using the system's signed position convention, bridge opening carry-forward plus newly due eligible positions plus signed corrections and adjustments minus positions evidenced as discharged to the recorded closing position. Reconcile every intervening instruction or no-instruction disposition and the linked aged and newly open fails. Preserve the applicable separation of share-position and cash-accounting bridges. Record any unexplained residual as incomplete. | cp_intake; cp_positions; cp_cycle | reconciled signed position and disposition by member and security | `sec-cns-operation`; `dtcc-cns`; `dtcc-2025-audit` |
| `count_complete_days` | cns_clearing_day_output | Count each unique dated eligible perimeter once after report delivery, handoff or authorized no-instruction disposition, and full reconciliation. Open fails carry forward with supported ancestry and do not create a second output. Later corrected records update the original daily evidence. | cp_cycle; cp_positions; bridge_net_positions | completed day count in Item(s) | `dtcc-cns`; `sec-cns-operation` |
| `attribute_resources` | dedicated and shared exchanges | Sum directly metered amounts and the service share of each disjoint shared pool. Multiply each pool quantity by the matching service driver fraction of the positive total for that pool. Reconcile assigned amounts plus residual to the pool total. Allocate equivalent capacity-time per site and interval for reserve, rather than applying active workload as its default basis. | cp_power; cp_hosting; cp_assets; cp_water; cp_fuel; cp_waste | attributable amount by exchange and infrastructure layer | `itu-l1410-2024` |
| `normalize_completed_day` | physical and support exchanges | Divide each attributable exchange quantity for the matched observation period by its positive count of reconciled days for the same perimeter. Attribute linked work outside clock-day boundaries once. Include related failure and retry effort, reconcile work-in-progress on both period edges, and verify coverage when matching actual service and resources across multiple days. Report an incomplete intensity if attribution, overlap or material evidence remains unresolved. | cp_cycle; count_complete_days; attribute_resources | attributable amount per reference flow | `itu-l1410-2024`; `sec-cns-operation` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_cycle` | real service and reconciliation | Require dated operator evidence available to controlled review, with protected member and security keys, approved submitter, route-specific validation and guarantee, complete member-by-security positions, carried-fail lineage, and delivery and handoff evidence. Preserve auditable subtotal and protected record locators without exposing account or trade records. Public aggregate trade volumes and SEC fail balances are contextual and cannot replace these records. | cp_intake, cp_positions, cp_cycle and protected matching receipts |
| `dq_layers` | resource coverage | Reconcile dedicated, shared and hosted coverage for active, exceptional and idle capacity. Quantify material omitted layers with atomic rows where applicable, including each supported storage or network asset, network service, refrigerant loss to the correct compartment, elementary emission from fuel, wastewater and identifiable discarded equipment. Verify materiality and use zero only for documented absence. Record site, period, unit, exchange identity, source, collection and attribution for each row. | meter hierarchy, utilization and reserve logs, supply and asset coverage, utility and service statements, refrigerant/combustion records and waste documentation |
| `dq_period` | comparability and uncertainty | Disclose actual workloads by route, resource geography, measured fraction, coverage of abnormal work and operating periods, unmatched amounts and allocation uncertainty. Assess period representativeness for peak and regular days, reserve tests, pooled calendar intervals and replacements. A published aggregate transaction record or a dated share balance provides no amount or range for the physical inventory. | same-scope period records and supported uncertainty or allocation sensitivity |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_route` | applicability | Check authorized submissions, eligible members and ordinary cash-equity instrument positions, dated CNS acceptance and guarantee or novation evidence, and the documented prior match and NSCC validation. Reject a tranche without complete member and issue netting coverage, uncovered routes, and an attempt to treat the actual depository delivery as an NSCC clearing output. | `unsd-cpc3-pinned`; `dtcc-utc`; `dtcc-cns`; `dtcc-2025-audit` |
| `validate_day` | reference output | Require one unique qualifying business day per declared perimeter, complete signed positions with closing reconciliation, linkage and dated disposition for all carried and new fails, delivered reports, and actual handoff or authorized no-instruction evidence. Reject irreconcilable positions and incomplete status evidence. Exclude retries and overlapping tranche and whole-perimeter days from additional counts. | `sec-cns-operation`; `dtcc-cns`; `sec-cns-fails` |
| `validate_resources` | physical inventory and normalization | Verify positive count and matching resource scope, direct versus shared and stacked supplier boundaries, actual activity amounts and supported conversion. Require evidence for any material physical or procured service identity and amount. Flag unresolved material data as incomplete. Keep all currency and share-accounting quantities outside physical inventory. | `itu-l1410-2024`; `dtcc-2025-audit` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Operator-gate secondary inventory for a study requiring a comparable NSCC CNS daily central clearing service within a declared ordinary cash-equity perimeter |
| allowed_use | Like-for-like daily coverage and workload with matching central-counterparty route, instrument type, geography, handoff gate, observation period and supporting infrastructure |
| excluded_use | Per-trade or monetary scaling without a new validated workload study, a complete securities transaction journey, custody or actual depository settlement movement, other clearing houses, debt or derivatives, or the whole CPC subclass |
| required_metadata | NSCC and applicable rule edition, perimeter and member coverage, report and handoff acceptance, business dates and time zone, fail and correction dispositions, resource sites and supplier coverage, and Section 3 qualifiers |
| required_quality_disclosure | Reconciliation support and evidence limits, workload and resource observation periods, meter and workload coverage, uncommon events, exclusions, overlap controls and allocation sensitivity |
| update_trigger | Change in CNS eligibility, guarantee or settlement schedule, material netting process or custody interface, workload or resilience arrangements, electricity or hosting geography, or allocation evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-pinned` | official_guidance | UN Statistics Division, CPC Version 3.0 explanatory notes dated 30 June 2025, PDF pp. 389–390, subclasses 71521 and 71523. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=390 | Official classification and narrower computer-based CNS clearing boundary within securities clearing and settlement. |
| `dtcc-cns` | handbook | DTCC CNS service, The Engine Behind U.S. Securities Settlement, Key Features & Benefits, and Using This Service. https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-clearing/cns | Supplier, eligible members, CNS daily netting and fail handling, NSCC instructions and distinct DTC transfer function. |
| `dtcc-utc` | handbook | DTCC Universal Trade Capture, service description and eligibility. https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-clearing/universal-trade-capture | Applicable equity trade capture, approved submitters, prior matching and validation before CNS routing. |
| `dtcc-2025-audit` | literature | DTCC 2025 audited Consolidated Financial Statements, note 20 Guarantees, PDF p. 51 (printed p. 49). https://files.dtcc.com/download/assets/DTCC-Annual-Financial-Statement-2025.pdf/c077a934957a11f19784c258faf12821#page=51 | NSCC central counterparty role, guarantee timing for the covered locked-in route and other submissions at the enterprise level, margin, open positions and daily marking. No case-level resource quantities. |
| `sec-cns-operation` | official_guidance | SEC Release 34-103390 (SR-NSCC-2025-010), part II.A, PDF pp. 2–4, change notice describing CNS operation and citing NSCC Rule 11 and Procedure VII. https://www.sec.gov/files/rules/sro/nscc/2025/34-103390.pdf#page=3 | Continuous netting by member and issue, prior open positions and DTC accounting boundary. Verify the NSCC rule edition applicable to the studied date. |
| `nscc-apr-2025` | literature | DTCC 23 April 2025 release, NSCC section, 7 and 9 April operating figures. https://www.dtcc.com/press-releases/2025/dtcc-processes-record-volumes-across-services-amid-market-volatility | Actual reported NSCC volume and value on two different operating dates. Aggregate operational evidence only. |
| `sec-cns-fails` | official_guidance | SEC Fails-to-Deliver Data description and April 2025 first-half archive, file cnsfails202504a, rows dated 20250407 and 20250409 for CUSIP 037833100. https://www.sec.gov/data-research/sec-markets-data/fails-deliver-data and https://www.sec.gov/files/data/fails-deliver-data/cnsfails202504a.zip | Observed CNS outstanding common-share fail balances on the specified settlement dates. Archive SHA-256 cb0542b252fe59187c7d51443d71114416eec48acd89151c69e049025b029958. Member identities, age, current-day origin, clearing closure and resource quantities cannot be determined from these figures. |
| `itu-l1410-2024` | standard | ITU-T L.1410 (11/2024), §§ 7.1.1, 7.2.3.5, 7.3.3.1 and 7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT inventory, lifecycle stages, service system boundaries and physical-driver allocation using actual study quantities. |
