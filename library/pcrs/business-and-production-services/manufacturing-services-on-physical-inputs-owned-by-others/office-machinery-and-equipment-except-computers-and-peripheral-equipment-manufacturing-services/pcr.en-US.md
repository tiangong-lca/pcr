---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.office-machinery-and-equipment-except-computers-and-peripheral-equipment-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract assembly of customer-owned pocket electronic calculators

## 1. Scope and Applicability

Count the paid work of assembling a new, standalone pocket electronic calculator from the customer's prepared parts. The customer supplies and owns the arithmetic electronics, display, keypad and casing, retains title through work in progress and completion, and pays the assembler for conversion. The service ends when a conforming unit has both passed authorized acceptance and physically left factory custody for the customer or its designated recipient. [un-cpc3] [un-isic2817]

Use one order, site, model revision and bill of materials per closed lot. This method covers dry final assembly with an LCD, integral keypad, two plastic case halves and an installed button cell. Distinguish a separately received populated board and display from a display with integrated arithmetic circuitry. The agreed configuration determines the actual parts and cell type. A computer, peripheral, connected checkout terminal, general-purpose handheld or standalone component falls outside this method.

Nanhua Machinery Factory signed customer-supplied processing and assembly contracts that included pocket electronic calculators. Fujian's trade history independently lists electronic calculators under supplied-material assembly. The same history records a garment processor buying fabric and selling the finished garments back under separately priced contracts. A trade label alone cannot prove ownership. The period account of fee processing and the later Chinese statistical distinction explain what to check. Neither verifies the settlement, parts, title or acceptance of an individual calculator lot. [nanhua-1980] [fujian-trade] [processing-1981] [safe-2022]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.office-machinery-and-equipment-except-computers-and-peripheral-equipment-manufacturing-services` |
| classification_refs | Narrower service under the manifest's CPC 3.0 subclass. The physical calculator belongs to the office machinery activity described in ISIC Rev. 4 class 2817. |
| covered_products | Fee-paid final assembly, functional checks and first accepted handback of new customer-owned pocket calculators in the specified configuration. |
| excluded_products | Provider-owned goods sales, build-to-print sales, repair, refurbishment, board fabrication, test-only or packing-only contracts, other office machines and computing equipment. |
| representative_product | Assembly service for a battery-powered pocket LCD calculator with its own arithmetic circuit, keys and display. |
| production_route | Receive owner stock, reconcile issues, fit the electronics and keypad into the case, install the cell, close, test, correct defects and release against the order. |
| market_state | Completed conversion at the factory gate before distribution or use. The owner retains the finished article. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Paid final assembly of a customer-owned pocket electronic calculator. |
| How much | One service for one distinct complete calculator first accepted and physically returned. |
| How well | The customer or authorized inspector confirms the specified configuration and records passing key input, arithmetic result, display and power checks against the order's acceptance plan. |
| How long or cycle | One closed lot from first receipt through the last handback and disposition of remaining stock, including all test and rework cycles. |
| reference_flow_link | `assembly_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Final assembly service for one accepted customer-owned pocket electronic calculator |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | customer and assembler; site and production dates; order and lot identifiers; model and bill revision; circuit and display architecture; cell type and count; ownership of principal parts, work in progress and output; fee settlement reference; test plan and authorized acceptance; custody transfer and recipient; unique accepted count and stock closure; energy supply and allocation basis |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `service_count` | Reference service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | N counts distinct accepted handbacks in the eligible lot. Require a positive integer. Count each completed unit once even if retested, split across documents or later returned for repair. |
| `custody_mass` | Parts, finished articles and waste | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Measure net mass with a calibrated scale and recorded tare. Convert grams to kilograms once by dividing by 1000. Weigh count-based cells by lot as well. Include installed cells in net finished mass and exclude shipping packaging. |
| `power_units` | Electricity | Energy | MJ | Keep meter readings in kWh. Multiply the attributed kWh by 3.6 once for MJ. The native property label on the electricity flow is an energy-unit convention here. Do not apply a fuel heating value or a generation efficiency. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Receipt at the assembly site of identified customer-owned prepared calculator parts under a conversion order. |
| starting_condition_role | Opens custody and activity accounting. Record prior component production separately. |
| product_classification_scope | Only dry final assembly of customer-owned pocket calculators for a fee through first accepted factory handback. Require an LCD, integral keypad, two plastic case halves and an installed button cell. Exclude wet cleaning. Record every additional exchange separately and substantiate absence. |
| recursive_input_rule | Keep same-lot transfers, rework and retests inside the process. Do not purchase the same assembly service from itself. Separate any outsourced stage with its own gate and remove overlaps. |
| upstream_dataset_requirement | Preserve linkable quantities for actual component supply, purchased consumables, power and packaging. In a product study connect each supply once and avoid overlapping finished-calculator production. |
| disclosure | Declare the two parties, title provisions, lot dates and boundary, included operations, meter coverage, handback evidence, unresolved flows and separate transport and treatment links. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `order_title` | Order eligibility | Match signed terms to receipts, stock issues, work in progress, accepted output, dispatch and paid processing invoice on the same order and lot. Follow title through every stage. Require traceable allocation of a bulk payment to the order. Exclude a transfer of finished goods ownership by the assembler. Customer tooling, a design, a supplied accessory or a price difference alone cannot establish eligibility. | `un-cpc3`, `processing-1981`, `safe-2022`, `fujian-trade` |
| `factory_gate` | Production | Include receipt, handling, setup, final assembly, checks, attributable idle time, failed attempts, rework, any actual packing and handback. Exclude upstream fabrication, external carriage, subsequent use, post-acceptance repair and off-site treatment. Record internal waste handling up to actual transfer. Use only applicable cards. Record every additional part, utility, package, residual and direct resource withdrawal individually. Track usable returns by part and lot. Separate direct releases by substance and compartment. Attribute off-site treatment emissions to treatment. Prove absence from the bill, shop records and waste survey. Keep missing measurements open. | `casio-line`, `sharp-design`, `ilcd-2010` |
| `configuration` | Physical inputs | Select one documented architecture per lot. Require both board and display on the separate route or one processor-bearing display on the integrated route. Never charge a constituent already inside a received assembly. Check the cell against the model revision. Require dry final assembly with an LCD, integral keypad, two plastic case halves and an installed button cell. An order including wet cleaning falls outside this scope. | `sharp-design`, `sharp-cells`, `casio-line` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `calculator_order` | Pocket calculator final assembly and handback | `required` | Every eligible closed lot | One factory process with linked custody records | 1 item of accepted assembly service |

### Process: Pocket calculator final assembly and handback (`calculator_order`)

Use the cards for the exchanges actually present. Add a separate specific exchange for every additional fastener, contact, cell type, packaging article, utility, emission or residual crossing the gate. Record every usable return by part and lot. Support absence with the actual bill, shop records and waste survey. An omitted measurement is a gap.

#### Inputs

##### Product flows

###### Prepared arithmetic board (`board_in`)

Separate route only. For this at-plant production mix require evidence of solder paste printing, component placement, reflow soldering and testing for the received boards. Match the lot, exclude bare boards and displays fitted later, and record other or unverified routes separately without this identity.

- Selected flow: Populated printed circuit board assembly (PCBA) `19e4057c-9e0d-5f65-a453-3b31d6396865`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net mass of boards received / N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_parts`
- Sources: `casio-line`, `ilcd-2010`

###### Separate liquid crystal display (`lcd_in`)

Separate route only. Require a distinct display module on the receipt and bill. Its presence cannot be inferred from a board process.

- Selected flow: LCD display module `264605c6-41b8-4baa-82b0-e27e815063a0`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net mass of separate modules received / N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_parts`
- Sources: `sharp-design`, `ilcd-2010`

###### Integrated arithmetic and display unit (`core_in`)

Integrated route only. Trace the single assembled module, including its mounted chip, by part revision.

- Selected flow: Calculator LCD module with integrated arithmetic chip
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net mass of integrated modules received / N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_parts`
- Sources: `sharp-design`, `ilcd-2010`

###### Key input (`keypad_in`)

Identify the prepared key assembly and record whether its contact film is integral. Account for any separate film independently.

- Selected flow: Calculator keypad assembly
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net mass of keypads received / N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_parts`
- Sources: `sharp-design`, `ilcd-2010`

###### Upper case (`front_in`)

Record the upper shell with key openings by part number and resin. The generic housing identity supplies no process estimate.

- Selected flow: Plastic housing `8751d2f6-df48-47d3-ac51-d34f96fbec96`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net mass of upper shells received / N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_parts`
- Sources: `sharp-design`, `ilcd-2010`

###### Lower case (`back_in`)

Trace the lower shell separately even if the same resin is used. Distinguish fitted contacts from loose ones.

- Selected flow: Plastic housing `8751d2f6-df48-47d3-ac51-d34f96fbec96`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net mass of lower shells received / N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_parts`
- Sources: `sharp-design`, `ilcd-2010`

###### LR44 button cell (`cell_in`)

Use only for verified LR44 alkaline cells. Record the actual number per calculator and all replacements. For a different cell use its own verified exchange.

- Selected flow: Alkaline zinc-manganese dioxide battery `b8cd9a54-b808-450f-8aa6-3ea2a037c416`
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Count of LR44 cells received / N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_parts`
- Sources: `sharp-cells`, `ilcd-2010`

###### Case fastening (`screw_in`)

Include separately supplied steel screws only where specified. Split different sizes by stock code and weigh by batch.

- Selected flow: Steel calculator case screw
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net mass of steel case screws received / N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_parts`
- Sources: `ilcd-2010`

###### Delivered grid power (`grid_power`)

Use this flow only for grid-average AC delivered below 1 kV to a user in China (CN). Verify the supply and period before linking. Record other regions and supplies separately.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 times attributed kWh / N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy`
- Sources: `ilcd-2010`

###### Shipping box received (`box_in`)

Where used, record actual incoming boxes including those subsequently reused. Keep incoming pack codes apart from newly bought stock.

- Selected flow: Corrugated fibreboard shipping box
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net mass of boxes received / N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pack`
- Sources: `ilcd-2010`

##### Waste flows

No waste feed is prescribed.

##### Elementary flows

Record any direct resource withdrawals individually.

#### Outputs

##### Product flows

###### Reference service (`assembly_service`)

Link the fee and owner stock to first authorized acceptance and physical handback. Count neither repeated tests nor the returned article again.

- Selected flow: Final assembly service for one accepted customer-owned pocket electronic calculator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_release`
- Sources: `un-cpc3`, `ilcd-2010`

###### Customer property handed back (`calculator_out`)

Custody entry only. Record the unpackaged complete article with installed cell. It carries no second service demand or sale.

- Selected flow: Accepted customer-owned pocket LCD calculator
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net mass of accepted calculators handed back / N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_release`
- Sources: `un-cpc3`, `ilcd-2010`

###### Usable board returned (`board_return`)

On the separate route record only unused, serviceable boards actually returned from a lot verified for the same at-plant production mix of solder paste printing, component placement, reflow soldering and testing. Exclude returns from consumed supply. Record other or unverified routes separately without this identity.

- Selected flow: Populated printed circuit board assembly (PCBA) `19e4057c-9e0d-5f65-a453-3b31d6396865`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net mass of usable boards returned / N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_exits`
- Sources: `ilcd-2010`

###### Nonconforming unit returned (`reject_return`)

Include only an authorized non-waste return with a recorded component state and no acceptance. Trace later disposition. A return for internal rework stays inside the lot.

- Selected flow: Rejected pocket calculator returned for customer evaluation
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net mass of nonconforming units handed back / N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_exits`
- Sources: `ilcd-2010`

###### Shipping box dispatched (`box_out`)

Count the tare dispatched once including directly reused boxes. Keep a separate record of reuse cycles.

- Selected flow: Corrugated fibreboard shipping box
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net mass of boxes dispatched / N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pack`
- Sources: `ilcd-2010`

##### Waste flows

###### Separated cell sent to recycling (`cell_waste`)

Include only separately discarded LR44 cells accepted for recycling. Exclude installed cells and verify the receiver and chemistry. Require a mass-based waste flow for the transfer, distinct from any recovered product.

- Selected flow: Waste LR44 alkaline button cell
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net mass of separated LR44 waste dispatched for recycling / N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_exits`
- Sources: `sharp-cells`, `ilcd-2010`

###### Discarded calculator (`calculator_waste`)

Use only for confirmed waste transfers after cell removal. Keep removed cells separate. Report an intact discarded unit with its cell as a different exchange.

- Selected flow: Waste pocket LCD calculator without battery
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net mass of battery-free waste calculators transferred / N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_exits`
- Sources: `ilcd-2010`

###### Discarded fibreboard (`box_waste`)

Weigh discarded box board at transfer. Exclude boxes dispatched with products or retained for reuse.

- Selected flow: Waste corrugated fibreboard
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net mass of waste box board transferred / N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pack`
- Sources: `ilcd-2010`

##### Elementary flows

Identify actual direct releases separately by substance and compartment. Assign emissions from off-site waste treatment to the treatment process.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `sole_service` | Ownership and outputs | Assign assembly burdens to the accepted service. The returned calculator, unused parts and returnable packaging document custody. They earn no co-product credit. Subdivide any independently sold output or hold the lot for a separate multifunctionality assessment. | `un-cpc3`, `ilcd-2010` |
| `pool_power` | Shared resources | Separate dedicated consumption first. Allocate only the remaining common load using a documented physical driver for all users in the same interval. Use runtime alone only with evidence of comparable loads. A fee, product price or physical yield cannot substitute for that driver. | `ilcd-2010` |
| `retained_losses` | Failed work | Retain the attributable burdens of scrap, failed tests, replacements and repeat work. Keep physical movements gross. In a linked study charge usable stock returned unchanged only when consumed, and charge packaging production across documented uses only once. Apply no automatic avoided-production credit. | `ilcd-2010` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_parts` | `calculator_order` | Receipts and custody | Owner ledger and bill | order, owner, part revision, quantity, tare, mass, issues, installed count, stock, rework | Match lot scans to signed delivery and issue slips, weigh each net part batch, retain cell counts and mass | kg, item | Each event and stocktake | Opening through closure across shifts | Receiving and line stores | Gross receipts of each part / accepted items of the same configuration | Signed custody terms, approved bill, scale calibration and count checks |
| `cp_energy` | `calculator_order` | Electricity | Meters and station log | meter tree, readings, interval, order, run state, power, hours, shared users | Read calibrated meters and align clocks with setup, test, idle and rework logs. Validate load profiles against submeter readings | kWh, kW, h | Each interval and changeover | Full lot and overlapping loads | Workshop and attributed support loads | Dedicated and attributed residual energy in MJ / accepted items of the same configuration | Meter hierarchy, calibration, time logs and reconciled site totals |
| `cp_pack` | `calculator_order` | Shipping materials | Packing ledger | box ID, tare, receipts, dispatch, reuse, scrap, stock | Count and weigh empty packaging by type and link movements to lot and receiver | kg, item | Each crossing and stocktake | Receipt through final disposition | Receiving and dispatch | Total kg by direction and fate / accepted items of the same configuration | Weigh tickets, reuse log and transfer receipts |
| `cp_release` | `calculator_order` | Accepted service and article | Order, test and release records | parties, title, order, lot, revision, unit ID, test results, release, recipient, date, tare, fee and settlement | Match unique serials or controlled lot positions to signed acceptance and actual custody transfer. Check paid invoice and weigh net accepted articles. Count unique accepted physical handbacks of the same configuration as N after reversals. Require N > 0. Report assembly_service as N/N = 1 item and calculator_out as accepted net kg/N. | item, kg, invoiced currency | Each release and settlement | Entire order through reconciliation | Factory gate | Service count N or net accepted mass (kg) / accepted items of the same configuration | Signed agreement, test sheet, payment reference, dispatch and recipient acknowledgment |
| `cp_exits` | `calculator_order` | Returns and waste | Disposition records | part, state, unit ID, owner, count, net mass, authorization, receiver and fate | Weigh segregated exits and trace components remaining inside units. Match returns and waste to distinct signed transfers | kg, item | Each exit and stocktake | Through clearance of quarantine | Stores and waste gate | Quantity of each distinct exit by state / accepted items of the same configuration | Return note, nonconformance report, scale record and receiver confirmation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_count` | Service | In all aggregation rules, accepted items are accepted handbacks. N = count of unique units in the intersection of authorized passes and physical handbacks for the eligible lot. Resolve reversals and partial shipments before closing. Hold lots with zero or unknown N. | `cp_release`, `cp_exits` | Positive accepted service count | `un-cpc3` |
| `stock_balance` | Each component and net article balance | Opening stock + receipts = contents of accepted units physically handed back + usable returns + other documented exits + transferred waste + measured losses + closing stock. Include work in progress, quarantine and accepted units awaiting handback in stock. At a reporting cut carry these forward without adding to N. Match each closing entry to the next opening once. Reconcile part counts against actual fitment and the whole lot in kg. Use component contents or whole devices at a given level, never both. Balance packaging separately. | `cp_parts`, `cp_release`, `cp_exits`, `cp_pack` | Residual by part and total net kg with measurement uncertainty | `ilcd-2010` |
| `energy_share` | Each common meter interval | R = parent kWh less all separately metered disjoint child loads. For zero R assign zero shared kWh without division. For positive R add to lot i's dedicated kWh the share R × d_i / sum(d_j), where d_j is the nonnegative physical driver for each user j of that residual. Use verified load-weighted time for comparable operations or a validated driver for each distinct pool. Reconcile shares to R. Hold negative residuals, missing users or a positive R without a positive driver total. | `cp_energy` | Attributed lot kWh | `ilcd-2010` |
| `per_service` | All inventory rows | Divide each reconciled lot numerator by N once, after unit conversion. Retain gross gate exchanges separately from net use. For each material calculate consumption from opening usable stock plus receipts less unchanged usable returns and closing usable stock, correcting for documented transfers between lots. Use the full lot from first receipt, with no unfinished opening or closing units. Roll interim stock and its burdens forward together. Record unused stock before reuse elsewhere and do not charge its production again. Retain burdens of documented losses and failed work. Resolve all pending work before final reporting. | `cp_parts`, `cp_pack`, `cp_energy`, `cp_release`, `cp_exits` | Exchanges per 1 item of service | `ilcd-2010` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `chain` | Eligibility | Reconcile title, lot, inspection, payment and recipient records across both parties. A processor's general capability cannot qualify an order. | Matched primary records and discrepancy log |
| `coverage` | Inventory | Reconcile the entire lot across accounting periods. Keep actual stock and related burdens together. Record calibration uncertainty, sampling coverage and missing intervals. | Dated balances and instrument records |
| `specificity` | Exchange selection | Check state, configuration, unit and technological and geographic representativeness before linking a provider. Generic identities carry no recipe or intensity. No historical output rate supplies a default range. | Bill, specifications, delivery and provider metadata |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `check_title` | Eligibility | Reject provider-owned production, bought-in goods resale, component-only work and repair. Hold any lot with missing evidence of continued customer ownership, fee settlement, conformity or physical handback. | `un-cpc3`, `un-isic2817`, `safe-2022` |
| `check_count` | Denominator | Rebuild N independently. A retest followed by one accepted handback counts once. An accepted unit awaiting shipment, a rejected return and a discarded calculator each add zero. Verify the same N on every row. | `un-cpc3`, `ilcd-2010` |
| `check_closure` | Physical account | Check exclusive architectures, actual cell fitment, packaging tare, opening and closing quantities and disjoint dispositions. Investigate differences beyond documented measurement uncertainty. Never force a residual into waste or assume missing data equal zero. | `sharp-design`, `sharp-cells`, `ilcd-2010` |
| `check_burden` | Allocation and linkage | Reconcile dedicated loads plus shares to each parent and verify one energy conversion. Block duplicate assembly, component supply, packaging or waste treatment. Report unverified bindings and incomplete checks. Leave affected results incomplete until material gaps are resolved. | `ilcd-2010` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific foreground unit process, eligible for use as a secondary_dataset after verification. |
| downstream_use | Link once to the owner's calculator model, with owner stock, other supplies, transport and treatment accounted for at their respective gates. |
| allowed_use | Attributional assessment of comparable, evidenced contract assembly lots with the same configuration and gate. |
| excluded_use | Whole-calculator footprint on its own, industry average, other products, fee-based impact estimates or ownership certification. |
| required_metadata | All reference qualifiers, gross and net material accounts, lot coverage, measurement dates, accepted count, exclusions and linked providers. |
| required_quality_disclosure | Uncertainty, missing data, checks performed and skipped, unresolved identities, stock carryover, shared drivers, rework and receiver evidence. |
| update_trigger | Change in ownership terms, configuration, site, metering, process, acceptance, packaging reuse or disposition route. |

## 11. Data Sources

Web sources consulted on 2026-12-12.

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3 | official_guidance | [UNSD, CPC Version 3.0, October 2026 pre-edited white cover, pp. 514, 803–804, 816](https://unsdsna.azure-api.net/files/pages/cpc/CPC3_Ver3_Draft_Publication_2026-10-23_for_Website.pdf) | Goods distinction, division 88 title and fee test and office machinery service scope |
| un-isic2817 | official_guidance | [UNSD, ISIC Rev. 4 class 2817, explanatory note](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2817) | Explicit inclusion of electronic calculators and exclusion of computers and peripherals |
| nanhua-1980 | literature | [People’s Daily, 19 February 1980, p. 2, report on Nanhua Machinery Factory, archived text, article 532000](https://cn.govopendata.com/renminribao/1980/02/19/2/) | Named operator and reported contracts across several products including pocket calculators |
| fujian-trade | literature | [Fujian provincial trade gazetteer, Export trade, section 4, VI (1) and following paragraph](https://data.fjdsfzw.org.cn/upload/Annals/2011/%E5%AF%B9%E5%A4%96%E7%BB%8F%E8%B4%B8%E5%BF%97/epub/ops/30.htm) | Calculator processing history and a contrasting garment purchase arrangement |
| processing-1981 | literature | [Zhi Hai, People’s Daily, 7 November 1981, p. 3, archived trade glossary](https://www.rmrb.zhouenlai.info/%E4%BA%BA%E6%B0%91%E6%97%A5%E6%8A%A5%EF%BC%881946-2003%EF%BC%89/1981/11/1981-11-07.htm) | Period description of client supply, return and processing fee |
| safe-2022 | official_guidance | [SAFE Tianjin, Trade credit survey Q&A (III), 19 December 2022](https://www.safe.gov.cn/tianjin/2022/1219/2074.html) | Ownership and fee distinction in Chinese trade statistics |
| sharp-design | literature | [Sharp, Liquid crystal display calculator construction, GB1568821A, 1980, Figs. 1–3, 11, 13 and power supply description](https://patents.google.com/patent/GB1568821A/en) | Example of handheld construction including integrated circuit on display glass, keypad and housing |
| casio-line | literature | [Casio, Yamagata automated scientific calculator line announcement, 31 August 2020](https://world.casio.com/news/2020/0831_ycnewline_en/) | Separates board mounting, main-unit assembly and packing. No consignment claim |
| sharp-cells | handbook | [Sharp, Calculator consumables, February 2024, LR44 list and variant note](https://jp.sharp/support/e_calc/supply.html) | Alkaline button cell example and need to check variants |
| ilcd-2010 | handbook | [European Commission JRC, ILCD Handbook, General guide for LCA, Detailed guidance, March 2010, ch. 7, especially §§7.9.2–7.9.3](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf) | Collection, balance checks, subdivision and physical causality. Lot controls and the meter calculation are specific to this PCR |
