---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-gambling-and-betting-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Attended retail terminal sale of a paper draw-lottery ticket

## 1. Scope and Applicability

Apply to a licensed physical retailer taking one paid play for one scheduled lottery drawing, registering it in the lottery central system and handing the customer one matching paper ticket from the attended retail terminal. Cover the retail sale and its attributable central registration support. CPC 96929 includes selling services of lotteries. This PCR covers a single-play, single-draw paper route. Exclude bundles with multiple plays or draws, remote/app and unattended purchases, scratch-offs, gambling machines, draw conduct, prize payment and unrelated retail.

Pennsylvania rules distinguish the licensed premises terminal, the central record, a play, and the ticket representing one or more plays. The lottery authority reported an actual Treasure Hunt draw ticket sold by a retailer in Brookville. This case establishes the physical sales channel but supplies neither a one-play configuration nor the order-level delivery, paper or power records required below. (unsd-retail-lottery, pa-terminal-definitions, pa-ticket-purchase, pa-brookville-retail-case)

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-gambling-and-betting-services |
| classification_refs | CPC 3.0 `96929` Other gambling and betting services (narrower). |
| covered_products | Paid one-play one-draw lottery sale completed by a licensed staffed retailer issuing a matching paper ticket. |
| excluded_products | Online customer purchase, unattended machine, multi-play or multi-draw tickets, scratch-off, printing alone, lottery draw operation and prize handling. |
| representative_product | One paid single-play single-draw sale at a licensed counter, registered by its central system and delivered on one paper ticket. |
| production_route | Request and take payment, confirm central registration, print matching ticket, hand it to the customer, and reconcile closure and printing exceptions. |
| market_state | Completed in-person counter transaction and physical handoff for one future drawing, with matching valid central registration. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | The retail selling service for one paid lottery play for one draw delivered on one matching authorized paper ticket. |
| How much | One eligible paid sale. Count each entitlement once after matching confirmed payment, accepted central registration and physical handoff. Count physical print attempts and paper consumption independently. |
| How well | Verify eligible place and channel, one play and one draw, issuance for the scheduled draw, and legible usable data aligned with permitted central information and the paid order. Document discrepancies and authorized dispositions. Draw outcomes, win status and prize approval do not assess the sale gate. |
| How long or cycle | From attributable terminal and stock readiness and handling of the specific request to confirmed payment, central record and actual paper handoff, all reconciled. Include the attributable end-of-shift closing and physical handling required to document and reconcile this sale. |
| reference_flow_link | `paid_draw_ticket_sale` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed paid retail sale of a single-play single-draw paper lottery ticket |
| Reference flow property | Number of items (01846770-4cfe-4a25-8ad9-919d8d378345) |
| Reference unit group | Units of items (5beb6eed-33a9-47b8-9ede-1dfe8f679159) |
| Reference unit | item |
| Required qualifiers | Jurisdiction and declared game draw and study period; licensed premises and staffed service channel; one play one draw one matching paper ticket; matched payment and central acceptance state and documented physical handoff; device and stock and print technology; observed exception and replacement states; allocation and treatment coverage. |

The Pennsylvania example forbids canceling or voiding terminal tickets after printing even if printed in error. Its authority can replace a defective ticket with one of equivalent sale price from a current game. Record original print, accepted central or pending state, handed-off paper and authorized remedy as distinct events. A replacement, even under a different permitted identifier, does not by itself add a paid sale. Only an authorized rectification that completes the same documented paid single-play, single-draw entitlement can close the original order once. A different-game remedy cannot establish that original entitlement's completed delivery. Any genuinely separate paid order with its own complete gate is accounted for separately. (pa-ticket-purchase, pa-ticket-validity)

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_sale | Eligible reference sale | Number of items | item | Use one confirmed paid single-play single-draw sale with paper handoff and matching central registration. Count print actions, screen accepts, ticket records, settlements and corrections as separate evidence streams. |
| m_ticket_paper | Ticket stock and each waste type | Mass or number of items by exchange | kg or item | Measure net usable stock and actual scrap separately. Record roll widths and measured per-ticket cut length or measured piece mass if using counts to estimate paper mass. Exclude cores from net ticket substrate and report their own balance. |
| m_power_assets | Electricity and installed equipment | Energy or Number of items by exchange | kWh or item-equivalent | Use metered or observed mode energy including powered idle and supply switches, and a verified complete all-user life for physical assets. Record technology and sourcing and check vendor inventory scope. |
| m_center | Network and computer workloads | Data quantity or measured processing time | GB or allocated compute-hours | Use matching provider workloads, never substitute entire lottery turnover or total tickets scanned for sales-specific activity. Keep provider electricity, hosting, storage and network transport coverage distinct. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A licensed staffed retail counter with declared game, draw, connected terminal and paper issuance route. Separate common equipment, payment channel and central sales services by actual scope. |
| starting_condition_role | Available games and authorized terminals enable the sale. The case includes the connected system for recording that sale and required counter and paper operations. |
| product_classification_scope | In-person paper draw-lottery selling, narrower than CPC 96929. |
| recursive_input_rule | Link purchased actual paper/printing consumables, equipment, shared shop power, attributable network and center operations and treatment once by physical boundary. |
| upstream_dataset_requirement | Match paper grade and any coating, printer and payment route, electrical region and time, measured remote service allocation, and authorized secure scrap disposition. |
| disclosure | State scope coverage for premises, equipment, terminal and central network and ledger; include stock/print state variation, foreseeable rejection and exceptions, waste destinations and uncertainty without disclosing protected codes. |

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| b_sale_support | Retail printed-sale gate and dependent central support | Include terminal and printer readiness, counter intake and payment, sales-specific central request and registration, matched physical issuance, routine closure, paper replenishment and authorized handling of sale faults and waste. Log physical energy and materials separately from accepted transaction states. | pa-terminal-definitions; pa-ticket-purchase; pa-ticket-validity; pa-retailer-hardware |
| b_other_outputs | Separate lottery and store uses | Distinguish a terminal-backed premises retailer from a customer buying over the web. Keep other games and nonqualifying paper purchases separate as recipients of the shared device. Exclude lottery programme administration, drawing and random draw machinery, prize validation and payout, advertising, customer travel and unrelated shopping. Office logs for the sales stage remain within scope only to the attributable extent. | unsd-retail-lottery; pa-terminal-definitions; pa-ticket-validity; pa-retailer-hardware |
| b_replace_scope | Ticket replacement and secure paper handling | Include directly attributable printing defects, retries and deferred issuance correction in the original sales cohort. Keep a replacement responding to a later prize dispute outside the sale activity and never count it as a paid sale merely because new paper is printed. Follow the authorized actual physical hold, return or treatment path, keeping unsuccessful transactions and defective or unsold prints auditable without assuming that a recorded sale has been voided. | pa-ticket-purchase; pa-ticket-validity |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| sell_and_issue | Operate the counter and issue paper tickets | required | Licensed attended terminal and attributable paper, equipment, payment, electricity and physical issuance. | foreground_production | `paid_draw_ticket_sale` |
| reconcile_center | Process and reconcile central sales support | required | Allocate the actual network and central transaction support necessary for the issued ticket and its resolved release. | foreground_production | Attributable central activities per completed eligible sale. |

Each card represents a separately exchanged physical product, waste or a separately measured service. The printed ticket is the evidence of the sold entitlement within the product output. The same delivered article does not create an additional commercial co-product. Add genuinely separate maintenance, sanitation or freight inputs when they are material and not included in the equipment, roll or service datasets. Keep printer consumables conditional on verified device type and paper specifications.

### Process: Operate the counter and issue paper tickets (`sell_and_issue`)

#### Inputs

##### Product flows

###### Net ticket paper from supply rolls (`lottery_ticket_roll`)

Identify actual roll stock grade, construction, width and compatibility with the installed printer. Exclude the core from net substrate. Count a roll's stock only as consumed for the attributed sale group, including startup, retries and lost usable substrate. Keep measurable unused rolls and partial rolls in closing stock or returns. Count suppliers' included packaging and covered transports once.

- Selected flow: Net ticket paper from supply rolls
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_lottery_ticket_roll`
- Sources: pa-ticket-purchase; pa-retailer-hardware

###### Replacement ribbon for ribbon-fed ticket printer (`lottery_ribbon`)

Use only on a measured print route with a separately consumed ribbon. Record device and consumable type, attributable duty and leftover quantity. For a documented thermal or distinct print route model the supplied stock and actual consumables applicable there. Do not add an assumed ribbon or coating.

- Selected flow: Replacement ribbon for ribbon-fed ticket printer
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_lottery_ribbon`
- Sources: pa-retailer-hardware

###### Purchased counter electricity for attended terminal printing (`lottery_counter_grid`)

Measure interval electricity at the actual venue feeding the terminal, printer, payment device and attributable standby/control and counter lighting. Separate circuits serving other categories where possible; log power by idle, active printing, reporting and cashing modes. If the customer sale uses a different verified power source, add its separate appropriate energy exchange.

- Selected flow: Purchased counter electricity for attended terminal printing
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_lottery_counter_grid`
- Sources: pa-terminal-definitions; pa-retailer-hardware

###### Reusable attended retail lottery terminal (`lottery_retail_terminal`)

Attribute observed duty or occupied operational capacity of the exact installed model and covered assemblies over all its uses. The operating provider may be different from the retailer; use physical coverage, service and contract evidence. Count the printer or payment peripheral separately only if outside the terminal bill.

- Selected flow: Reusable attended retail lottery terminal
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_lottery_retail_terminal`
- Sources: pa-terminal-definitions; pa-retailer-hardware

###### Reusable retail lottery ticket printer (`lottery_ticket_printer`)

Attribute actual standalone print device component by device-matched total life usage including other lottery products and reporting. Keep starter or replacement assemblies and any included printer in an integrated terminal dataset from overlapping. Nameplate voltage is not energy.

- Selected flow: Reusable retail lottery ticket printer
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_lottery_ticket_printer`
- Sources: pa-terminal-definitions; pa-retailer-hardware

###### Reusable cashless payment PIN pad (`lottery_pin_pad`)

Include the attributable installed peripheral for eligible cashless sales, only where used and only outside a purchased payment bundle that already includes it. For cash and unrelated goods assign their actual device use separately. Use configured payment share supported by terminal or accounting logs, without card data.

- Selected flow: Reusable cashless payment PIN pad
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_lottery_pin_pad`
- Sources: pa-retailer-hardware

#### Outputs

##### Product flows

###### Completed paid retail sale of a single-play single-draw paper lottery ticket (`paid_draw_ticket_sale`)

Count a separately verified paid unit once with one authorized drawing and one play, central record and actual matching paper delivery. Use opaque reconciled order reference and timestamp evidence. Do not disclose credentials, security markings, play selections, customer or payment data in the study.

- Selected flow: Completed paid retail sale of a single-play single-draw paper lottery ticket
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paid_draw_ticket_sale`
- Sources: unsd-retail-lottery; pa-terminal-definitions; pa-ticket-purchase; pa-ticket-validity; pa-brookville-retail-case

##### Waste flows

###### Authorized discarded printed draw lottery tickets (`lottery_print_waste`)

Use actual spoiled, unusable or retained prints eventually surrendered to an evidenced authorized waste route. Hold and return under applicable authority coverage until custody/disposal is recorded. Do not treat pending held ticket stock or handed-off customer tickets as the retailer's disposed waste. Exclude unprinted waste and returned core mass.

- Selected flow: Authorized discarded printed draw lottery tickets
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_lottery_print_waste`
- Sources: pa-ticket-purchase; pa-ticket-validity

###### Discarded unprinted lottery paper trimmings (`lottery_unused_paper_waste`)

Separate weighed unused unsalvageable stock or unprinted trimmings from returned usable paper and controlled printed records. Match actual substrate and coating and waste operator acceptance before assigning treatment.

- Selected flow: Discarded unprinted lottery paper trimmings
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_lottery_unused_paper_waste`
- Sources: pa-ticket-purchase; pa-retailer-hardware

###### Discarded paperboard ticket-roll core (`lottery_paper_core_waste`)

Record paperboard cores only if actually made from paperboard and discarded by the counter. Count recoverable supplier returns separately; add distinct plastic or other actual material exchange when applicable. Do not add core material twice if embedded in supplied roll packaging.

- Selected flow: Discarded paperboard ticket-roll core
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_lottery_paper_core_waste`
- Sources: pa-retailer-hardware

### Process: Process and reconcile central sales support (`reconcile_center`)

#### Inputs

##### Product flows

###### Allocated central compute for point-of-sale lottery registration (`lottery_central_sale_compute`)

Use provider records of computing duration allocated to sales registrations and their processing such as confirmation, synchronized ledger updates and order reconciliation. Use a matched equipment instance and workload basis where linking hours. Storage for the defined gate, network, payment processing, equipment, power and waste each follow the actual coverage; count embedded components only once. Exclude volumes for online purchases, winning draws and prize approvals.

- Selected flow: Allocated computing service for central lottery point-of-sale registration
- Flow property / unit: Time / h
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_lottery_central_sale_compute`
- Sources: pa-terminal-definitions; pa-ticket-validity; pa-retailer-hardware

###### Network data transfer attributable to staffed lottery sales (`lottery_sale_data_transfer`)

Use measured send and receive loads for eligible sale actions and associated retries, only in directions and boundaries supported by the network dataset. Keep the communications for other retail and lottery functions distinct. If the central registration bundle already contains relevant traffic, add outside transport only where physically distinct and measured.

- Selected flow: Network data transfer attributable to staffed lottery sales
- Flow property / unit: Data quantity / GB
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_lottery_sale_data_transfer`
- Sources: pa-terminal-definitions; pa-ticket-validity; pa-retailer-hardware

## 7. Allocation and Co-product Handling

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| a_terminal | Shared retail terminal, counter and peripheral equipment | Directly assign dedicated equipment, consumed ticket paper and readings before allocating shared circuits, payment devices and area. Use measured active or reserved time, distinct mode energy or an evidenced area-and-time basis for common light where causal. Include all functions in denominators, including other games, scratch-ticket stock, reports, prize payment and ordinary shopping where they use the pool. Allocate branch and parent readings without overlap. | pa-terminal-definitions; pa-retailer-hardware |
| a_full_life | Installed hardware and replacement parts over all beneficiaries | Assign a device's verified manufacturing, maintenance and retirement scope by eligible use or reserved capacity-time divided by the corresponding full all-use life. Include past, current and remaining future beneficiaries and estimate the uncertainty of the remainder. Across all users and periods, reconcile the cumulative shares to one at retirement. Within a supplier bundle, add only uncovered documented parts or substitute a fully disjoint reconstruction. | pa-retailer-hardware |
| a_center | Shared network, payment and central lottery services | Use individualized provider metering or task trace first. For sales-only operations use measured compute, communication or occupied capacity and partition common fixed duties by causal consumption or reservation across all supported channels or processes. Link a relevant verified provider bundle and fill its uncovered components once, or build a complete disjoint replacement inventory. Match storage time and measured workload; neither fee revenue nor counts including payout requests establish the sales share. | pa-terminal-definitions; pa-ticket-validity; pa-retailer-hardware |
| a_exceptions | Pending, failed, duplicate/replacement and completed sales | Assign attributable retries and authorized issuance correction to the original order once. Hold opening and closing pending records to resolve once to the eventual completed or failed group. If estimating ordinary provision through a comparable completed cohort, assign unrecovered burdens of permanently failed orders only when supported by a causal and compatible grouping. Otherwise segregate failed burdens and disclose that they are not normalized into the completed outputs. Do not reclassify a replacement as a paid sale without a genuinely new paid transaction and a complete handoff gate. | pa-ticket-purchase; pa-ticket-validity |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_lottery_ticket_roll | sell_and_issue | lottery_ticket_roll | Traceable order or supplier record | Paper specification and receipts, scale/roll mass and core weight, opening/closing and returned lengths or mass, actual print counts/cut lengths and spoilage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_lottery_ribbon | sell_and_issue | lottery_ribbon | Traceable order or supplier record | Installed printer identity, procurement record, actual ribbon changes/cycles, partial stock, provider materials scope | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_lottery_counter_grid | sell_and_issue | lottery_counter_grid | Interval meter or matched device state | Retail meter/interval, observed device states and runtime, circuited devices or parent meter, mix of sales and other uses, actual grid and charging boundaries | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kWh | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_lottery_retail_terminal | sell_and_issue | lottery_retail_terminal | Traceable order or supplier record | Site, make/identifier, serial or secure asset surrogate, functions, respective measured use, coverage and complete service life | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_lottery_ticket_printer | sell_and_issue | lottery_ticket_printer | Traceable order or supplier record | Printer model and included components; item count, mode or attributable print cycles, expected lifetime and maintenance | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_lottery_pin_pad | sell_and_issue | lottery_pin_pad | Traceable order or supplier record | Installed payment device coverage and model, anonymized activity and mode totals, utilization across sale types, lifetime | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_lottery_print_waste | sell_and_issue | lottery_print_waste | Traceable order or supplier record | Controlled category, reconciled print ledger, held opening/closing mass, authorized physical release and weight, disposition date, treatment coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_lottery_unused_paper_waste | sell_and_issue | lottery_unused_paper_waste | Traceable order or supplier record | Unused and trim categories, scale readings and coating or grade, rolling stock balance and matching destination | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_lottery_paper_core_waste | sell_and_issue | lottery_paper_core_waste | Traceable order or supplier record | Core material and count and sampled mass, supplier returns, whether included in roll, collected waste tickets and actual route | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_paid_draw_ticket_sale | sell_and_issue | paid_draw_ticket_sale | Traceable order or supplier record | Anonymized order surrogate, one play and one draw, accepted central state, actual handoff evidence, payment state, reconciliation, authorized exception or remedy flag | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_lottery_central_sale_compute | reconcile_center | lottery_central_sale_compute | Traceable order or supplier record | Actual provider and instance type, accepted/retried request totals or processing seconds by task, metering period, storage and energy/facility coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | h | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_lottery_sale_data_transfer | reconcile_center | lottery_sale_data_transfer | Traceable order or supplier record | Verified traffic counters, byte unit and transfer path, ownership, state-machine activity allocation and supplier bundle inclusion | Reconcile original site/activity or supplier measurements with the unique job and boundary. | GB | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_gate | Reference units and reconciliation cutoffs | Join unique paid order and matched qualified central one-play one-draw record with verified actual handoff, then count once at the point all three are evidenced. Protect confidential identifiers through opaque references and count nonidentifying aggregates. Reconcile each cohort of opening unfinished plus new activity less still-open balances to eventual eligible or failed records, including issued-to-hold or selected secure print statuses. Never count a soft accept, payment alone or a different game replacement as completion. | cp_paid_draw_ticket_sale, payment and center status, issued paper receipts and actual handoff evidence, pending and authorized remedy registers | Positive reconciled qualifying sales, kept separate from raw printed counts | pa-terminal-definitions; pa-ticket-purchase; pa-ticket-validity; pa-brookville-retail-case |
| c_paper | Ticket paper stock and separate waste materials | Reconcile opening plus received net substrate mass less closing usable stock and unused supplier returns to delivered substrate, actual classified trim and printed rejects, net changes in printed hold, and documented other accountable loss or discrepancy. Derive net cut mass from verified width, length and basis weight or from weighed matching sample when mass not logged. Cross-check printed signaled counts against actual pieces and yield once. Track and balance roll cores by material independently. | cp_lottery_ticket_roll, cp_lottery_print_waste, cp_lottery_unused_paper_waste, cp_lottery_paper_core_waste, stock and disposal records | Physically reconciled quantities by condition, treatment and timing cohort | pa-ticket-purchase; pa-ticket-validity; pa-retailer-hardware |
| c_energy | Electric and remote sales services | Use interval meter difference or sum measured mode power multiplied by times, resolving meter hierarchy. Allocate matched sales, reporting, prize and other loads across their actual beneficiaries. Use supplier-covered energy within a complete remote service, or measured electrical and facility portions in a full matched reconstruction, but do not recount the same compute or network service with energy it embeds. | cp_lottery_counter_grid, cp_lottery_central_sale_compute, cp_lottery_sale_data_transfer; mode power and duration; provider supply-share records | Cohort physical energy or nonoverlapping matched remote service | pa-terminal-definitions; pa-retailer-hardware |
| c_normalize | All attributed foreground exchanges | After comparing material, electricity, equipment and service coverage, divide each closed and attributed cohort quantity once by qualifying paid sales in that same group. Disclose included rejected work and explain differences between units sold, tickets printed, closed central records and actions in the period. A nonpositive or unverifiable denominator yields no per-sale result. | Cohort inventories, positive accepted sale count and allocation and balance records | Attributed quantity per reference flow | unsd-retail-lottery; pa-terminal-definitions; pa-ticket-purchase; pa-ticket-validity |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_gate_state | Payment, central and paperwork evidence | Retain matched approved records, anonymous delivery observations or reconciliations showing these gates separately, not screenshots of secure ticket details. Document sampling or allocation and unresolved event rate. | Auditable context-preserving summaries, exceptions and dated records |
| q_print_material | Printer supply and material composition | Verify actual printer and consumed paper and waste in the modeled location/range. Do not infer the printer action, paper coating, retailer material mass or actual equipment electricity from the official terminal model example. | Site observation, material documentation, equipment/roll inventory, measured energy and local treatment audit |
| q_centre | Remote supply and inventory coverage | Require provider or service-account logs that separate covered sales registration from common store support, draw computation, prize service and the remote online channel. If data are missing, flag scope and uncertainty instead of using gross transaction sales as electricity. | Provider coverage documentation and traced measured workload allocation |

## 9. Validation Rules

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| v_gate | Reference eligibility and output closure | Check one paid single-play single-draw and matching accepted central record and physical handoff. Validate disposition of duplicate print, erroneous print, pending and correction separately; a later authorized award/payment outcome does not determine an earlier sale's inventory. Restrict assertion of jurisdiction-specific rules to documented coverage. | pa-terminal-definitions; pa-ticket-purchase; pa-ticket-validity; pa-brookville-retail-case |
| v_balance | Observed exchanges and shared service allocations | Check paper and core segregation, pending secure tickets and actual waste custody; check assumptions about printer stock, device composition and lifetime all-user shares; measure event-period mode/idle power and ensure equivalent central/data/payment systems counted once by terms. Keep compatible measurement evidence. | pa-terminal-definitions; pa-ticket-purchase; pa-ticket-validity; pa-retailer-hardware |
| v_compare | Comparison, traceability and confidentiality | Compare only in equivalent declared game-draw selling conditions, with compatible print/articles, actual burden scope, outcome-independent delivery, periods, exceptional treatment and shared facilities. Disclose missing binding or data. Do not export credentials, validation strings, full customer identifiers or confidential program logic. | unsd-retail-lottery; pa-terminal-definitions; pa-ticket-purchase; pa-ticket-validity; pa-retailer-hardware; pa-brookville-retail-case |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Candidate unit process for completed in-person single-play single-draw paper ticket sale. |
| downstream_use | Link one eligible terminal selling service into a compatible lottery retail study. |
| required_metadata | Jurisdiction, game/draw, physical staffed terminal, actual stock and equipment, three matched gate records, sale-period coverage, relevant remote operations and treatment. |
| required_quality_disclosure | Issued vs recorded and handed-off, real measured inputs vs allocation, unresolved quantities or UUIDs, no implied transfer of neighboring services. |
| allowed_use | Completed single paid draw entry physically issued and handed over in the declared licensed retail channel. |
| excluded_use | Multi-play, multi-draw, online or unattended output, scratch-off services, independent ticket printing, draw and prize operations. |
| update_trigger | Changes in jurisdictional route, payment or central registration rule, paper or printing system, or material device and coverage. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-retail-lottery | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, PDF p. 529, subclass 96929](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Includes selling services of lotteries. Only the declared retail paper-ticket subset is modelled. |
| pa-terminal-definitions | official_guidance | [61 Pa. Code §875.3, Definitions for central system, retailer, play and terminal-based ticket](https://www.pacodeandbulletin.gov/secure/pacode/data/061/chapter875/s875.3.html) | Distinguishes authorized physical retailer, centralized registration, a play and a ticket with possibly multiple plays. It does not require the one-play study limit. |
| pa-ticket-purchase | official_guidance | [61 Pa. Code §875.8(a)–(c), Terminal-based lottery game purchase and ticket characteristics](https://www.pacodeandbulletin.gov/secure/pacode/data/061/chapter875/s875.8.html) | Printed ticket sale evidence and printed-error non-cancellation within Pennsylvania. No universal cancellation or secure disposal rule inferred. |
| pa-ticket-validity | official_guidance | [61 Pa. Code §875.10(a)(5),(8),(10) and (b)(1)–(3), Ticket validation and requirements](https://www.pacodeandbulletin.gov/secure/pacode/data/061/chapter875/s875.10.html) | Licensed issue, matching pre-draw record and processability, distinction from authorized replacement and downstream prize validation. No confidential mechanism used. |
| pa-retailer-hardware | official_guidance | [Pennsylvania Lottery Retailer Equipment Quick Reference Guide, PDF p. 1, WAVE 8 Terminal and Peripherals](https://www.palottery.pa.gov/PaLotteryWebSite/media/Retailer-Documents/QRG/Retailer-Equipment_QRG_10-31-2025.pdf) | Local example provides distinct printer, terminal and other-use equipment evidence. No listed dimensions, voltage, paper type or environmental coefficient assumed. |
| pa-brookville-retail-case | literature | [Pennsylvania Lottery SalesMaker Summer 2025, PDF p. 5, Making Waves / Treasure Hunt](https://www.palottery.pa.gov/PaLotteryWebSite/media/Retailer-Documents/News/SalesMaker_Summer2025.pdf) | Observed draw ticket sold through named Brookville premises. Neither ticket configuration, completed gate records nor measured resources are verified by the story. |
