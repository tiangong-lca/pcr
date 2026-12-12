---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.securities-brokerage-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Securities brokerage services

## 1. Scope and Applicability

This PCR covers a U.S. agency broker's commission-based execution of one institutional customer's instructed order in U.S. exchange-listed common stock on the secondary cash-equity market. For this route the executing broker accepts the customer's instruction, executes as agent and hands off the resulting trade to the customer's independent prime broker, which takes up the trade and is responsible for customer clearing, settlement and carrying. Restrict application to orders fully executed under final valid instructions within the declared execution channel and scope. [Sources: `unsd-cpc3-71521-2025`, `ibkr-annual-report-2024`, `ibkr-institutional-agreement-2022`]

Interactive Brokers Group's FY2024 Form 10-K reports actual execution-only customers who choose another prime broker or custodian bank and actual commission income from that customer group. Interactive Brokers LLC's institutional agreement form 3204, dated 20 December 2022 and filed with the SEC, describes the direction of give-up selected here: IB executes, reports trade data and confirms to the prime broker, with settlement and carrying assigned to the latter at the customer level. The form also describes an executing-broker credit account in the prime broker's name and delivery versus payment between the brokers. The operating disclosure establishes the actual service class and the filed form explains a route. For a specific order, verify the executing legal entity, applicable signed terms, agency capacity, common stock, commission and independent take-up against linked foreground records. The public disclosures provide no matched order, client-specific settlement evidence or physical resource quantities for this subset. [Sources: `ibkr-annual-report-2024`, `ibkr-institutional-agreement-2022`]

CPC 3.0 71521 covers securities brokerage more broadly, including options, specified crypto assets, mutual-fund selling agency and specified government-bond services. This method selects a narrower agency cash-equity execution route. Exclude principal dealing and market making, discretionary investment management and advice, primary issuance and underwriting, venue operation, clearing, settlement and custody as separate services, and brokerage of commodities, futures and other derivatives. Exclude the issuer's and client's underlying operations and any portfolio financed emissions. [Sources: `unsd-cpc3-71521-2025`, `ibkr-institutional-agreement-2022`, `ghg-product-standard-2011`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.securities-brokerage-services |
| classification_refs | CPC 3.0 71521, Securities brokerage services, narrower |
| covered_products | Commission-based U.S. agency execution of a customer-directed secondary-market order in U.S. exchange-listed common stock, with the trade given up to and taken up by an independent customer prime broker |
| excluded_products | Principal trades, market making, investment advice or discretion, issuance and underwriting, derivatives and other security instruments, venue operation, clearing, settlement, custody and account carrying as services |
| representative_product | One completed commission-based agency execution of one eligible cash-equity customer order |
| production_route | Electronic order receipt and checks, agency routing and fill capture, client confirmation, and broker-side trade-data handoff to the customer's independent prime broker |
| market_state | Full valid execution, matched confirmation sent, independent prime-broker take-up and actual customer-side settlement verified and positive paid agency execution commission reconciled |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver one completed agency execution of an eligible order and its broker-side confirmation and trade-data handoff |
| How much | One eligible parent customer order fully executed under the final authorized quantity, counted once across its valid fills and routing attempts |
| How well | Match final valid fills, confirmation sent to the client or its designated recipient, accepted trade-data handoff and paid execution commission to the eligible order |
| How long or cycle | From broker receipt of an identifiable eligible instruction through full valid execution, accurate confirmation and documented independent prime-broker take-up. Record the latest of these valid events as the gate and verify paid commission and actual independent settlement separately. |
| reference_flow_link | `agency_execution_output` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed commission-based agency execution of one externally cleared cash-equity order |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | executing legal entity and agency capacity; institutional client instruction and applicable agreement; U.S. market and eligible common-stock scope; execution channel and service locations; distinct independent prime broker and actual role split; order linkage and final authorized quantity; matched execution and confirmation and take-up evidence; paid commission evidence and exception dispositions; reporting period and resource coverage |

Declare the qualifiers in metadata, process notes or a reference-flow comment, with sensitive records retained under controlled access. An order acknowledgement, one isolated fill, commission alone or a pending give-up provides insufficient completion evidence. Use matched subsequent settlement records to verify that the independent broker actually fulfilled the customer-side role and to detect later fallback. Reconcile the broker's positive paid execution commission after reversals, excluding pass-through charges. Resolve pending settlement or payment evidence before using the order as an eligible observation. The actual movement of securities and cash is a separate service event beyond the execution gate. [Source: `ibkr-institutional-agreement-2022`]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| order_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count the unique eligible parent order once after full valid execution, confirmation and independent take-up, with positive paid execution commission and verified independent settlement. Deduplicate child orders, fills, replacements, corrections and confirmation copies. |
| physical_units | inventory exchanges | Exchange-specific | Exchange-specific | Keep every physical and purchased service exchange in its supported unit. Shares may reconcile fills. Treat share price, trade value, commission, rebates and margin balances as commercial or control fields. Exclude them from physical exchange amounts and resource drivers. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The agency broker receives an identifiable instruction intended for the declared independent prime-broker route in an eligible common stock. |
| starting_condition_role | foreground_start |
| product_classification_scope | U.S. institutional common-stock secondary cash-equity agency execution with independent customer clearing and carrying, narrower than CPC 3.0 71521 |
| recursive_input_rule | Include material services that the executing broker purchases and uses for the in-scope stages once within their own documented scope. Reconcile supplier coverage against owned and other purchased inputs. |
| upstream_dataset_requirement | Link representative supply and treatment inventories for energy, actual consumables, equipment, waste and material contracted digital or site services. Match units, geography, time and service coverage. |
| disclosure | Declare service entities, venue and independent prime-broker interfaces, agency and commission evidence, confirmation and handoff gates, cohort dispositions, sites, allocation and supplier and data gaps. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_execution | Include broker-side order intake and validation, routing, fill handling, delivery of valid confirmation, trade-data preparation and give-up, and attributable execution corrections. Use an accepted take-up status from the independent prime broker or another auditable matched record demonstrating the transfer of customer-side responsibility. Confirmations and give-up notices alone are insufficient. | ibkr-annual-report-2024; ibkr-institutional-agreement-2022 |
| boundary_exceptions | Include work on route-matched orders rejected or canceled after intake, terminal partial fills with a residual unexecuted, reversed executions and failed take-ups. These produce no reference output. Count an amended order only if contemporaneous instructions establish a valid revision and the final authorized quantity was fully executed, confirmed and taken up. An expired or canceled residual alone does not lower the authorized quantity. Exclude separate clearing work on fallback routes. | ibkr-institutional-agreement-2022; ghg-product-standard-2011 |
| boundary_actor_split | Include the executing broker's actual handling of the handoff and its associated work to resolve trade-data errors. The cited contract's broker-credit-account clearing and delivery against payment, independent clearing and settlement, venue price formation and matching, and customer custody and carrying are separate functions. Exclude their operational inventories from the execution foreground. Include any separately identifiable broker-procured execution-access service once as an input if demonstrably used in scope. Do not claim independent take-up if the customer trade reverts to settlement or carrying at the executing broker. | unsd-cpc3-71521-2025; ibkr-institutional-agreement-2022; ghg-product-standard-2011 |
| boundary_resources | Screen operator offices and owned and hosted systems for attributable electricity, backup power, cooling supply, on-site direct releases, equipment life cycle, consumables and waste. Include material applicable exchanges as separate rows with actual units and source coverage. Match the measured power boundary to the owned or supplier inventory to prevent omissions and overlaps. | ibkr-annual-report-2024; ghg-product-standard-2011 |
| boundary_assets | Exclude securities ownership and cash transfers, broker or client financing, client investment decisions and underlying business activity, issuer operations and portfolio financed emissions. Trade terms and account values serve the case evidence only. | unsd-cpc3-71521-2025; ibkr-institutional-agreement-2022; ghg-product-standard-2011 |

## 6. Process Inventory Structure

Track resource use through order intake and checks, execution, and confirmation and handoff within one broker foreground process. Log broker-side corrections and failed attempts in their actual stage. Treat workloads as drivers and quality records. Add each material exchange identified by `boundary_resources` separately. Conditional rows apply only when the declared configuration and records evidence actual consumption. Where a material purchased service is measured in another unit, use a separate scope-matched exchange with its provider-supported unit and linked collection protocol.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| agency_execution | Agency cash-equity order execution | required | Declared eligible execution route and independently verified completed orders | foreground_production | per reference flow |

### Process: Agency cash-equity order execution (`agency_execution`)

#### Inputs

##### Product flows

###### Broker office electricity (`office_electricity`)

Collect purchased grid electricity for actual operator and support sites. Allocate only the shared part. Keep geography and the supplied voltage or service boundary explicit.

- Selected flow: Grid electricity supplied to broker offices
- Flow property / unit: Energy / kWh
- Amount rule: Attributable office electricity delivered per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power`
- Sources: `ibkr-annual-report-2024`; `ghg-product-standard-2011`

###### Execution-site electricity (`execution_electricity`)

Use this row for grid electricity procured or separately metered and accounted for by the broker for execution infrastructure. Check whether supplier hosting already represents the same power and cooling. Partition relevant loads at a defined measurement point.

- Selected flow: Grid electricity supplied to broker execution infrastructure
- Flow property / unit: Energy / kWh
- Amount rule: Attributable execution-site electricity delivered per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power`
- Sources: `ibkr-annual-report-2024`; `ghg-product-standard-2011`

###### Data-center rack hosting (`rack_hosting`)

Conditional on purchased rack hosting with recorded allotted rack occupation and a compatible supplier inventory. Keep equipment, energy and cooling already covered by the supplier out of separate input totals.

- Selected flow: Data-center rack hosting service
- Flow property / unit: Rack occupation time / rack-h
- Amount rule: Attributable purchased hosting per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hosting`
- Sources: `ibkr-annual-report-2024`; `ghg-product-standard-2011`

###### Managed data transmission (`network_transmission`)

Conditional on a separately procured data transmission service measured by transferred data and matched to a supplier inventory on that basis. Use the agreed accounting convention for traffic direction and GB. Exclude transmissions already included in hosting or access inventories.

- Selected flow: Managed network data transmission service
- Flow property / unit: Data transferred / GB
- Amount rule: Attributable data transmitted by the purchased service per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_network`
- Sources: `ibkr-annual-report-2024`; `ghg-product-standard-2011`

###### Venue gateway access (`venue_access`)

Conditional on separately identified venue connectivity purchased for the execution desk, with recorded provisioned access time and a compatible provider inventory. Distinguish the access exchange from venue matching, regulatory charges and pass-through fees.

- Selected flow: Electronic order gateway access service
- Flow property / unit: Provisioned port time / port-h
- Amount rule: Attributable broker-procured gateway access per reference flow.
- Value mode: `calculated_value`
- Specificity: `route_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_access`
- Sources: `ibkr-annual-report-2024`; `ghg-product-standard-2011`

###### Office printing paper (`office_paper`)

Conditional on actual use of uncoated printing paper in this service. Match paper grade and recorded mass. Use documented sheet area and grammage or measured mass per sheet if stock records use counts.

- Selected flow: Uncoated office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable office printing paper consumed per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper`
- Sources: `ghg-product-standard-2011`

#### Outputs

##### Product flows

###### Completed agency execution (`agency_execution_output`)

Count one unique eligible order after the gates in the reference definition and the commission and independent settlement reconciliations.

- Selected flow: Completed commission-based agency execution of one externally cleared cash-equity order
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `product_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_orders`
- Sources: `ibkr-annual-report-2024`; `ibkr-institutional-agreement-2022`

##### Waste flows

###### Waste office paper (`waste_paper`)

Conditional on an attributable, separately documented paper waste stream. Match its mass to the actual collection and treatment and account for material file retention and disposal lag.

- Selected flow: Waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable paper waste sent to treatment per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste_paper`
- Sources: `ghg-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_direct | Meter or trace dedicated resources first. Subdivide intake and routing, fill handling, confirmation and give-up, and separately scoped venue or clearing functions. Include service-attributable corrections and unsuccessful attempts in the route's workload. Confirmations, cancellation notices and give-up records are service evidence and receive no separate output credit. | ibkr-institutional-agreement-2022; ghg-product-standard-2011 |
| allocation_shared | Reconcile each remaining pool by site, interval and resource against all functions drawing on it. Prefer tagged consumption. For dynamic computing or networking, verify that workload counters predict measured load before using them. For reserved capacity or standby load, use documented capacity time when it represents actual provision. For shared office demand, use verified attributable workstation use or occupancy time according to the load. Split material loads with different drivers, document driver coverage and test significant proxy sensitivity. Never use traded value, commission, fill count or raw order count as a substitute for measured or validated shared demand. | ibkr-annual-report-2024; ghg-product-standard-2011 |
| allocation_cohort | Form a declared reporting cohort of eligible orders meeting the output gate and route-matched unsuccessful orders reaching terminal disposition in the same period. Include their evidenced work from earlier intervals and carry open-order work for later reconciliation. Use actual intervention time for corrections where applicable. Amend the affected cohort for late changes to count or material workload with traceable versioning. Separate other service routes in the numerator while retaining their activity where they use the same measured pool. | ibkr-institutional-agreement-2022; ghg-product-standard-2011 |
| allocation_capital | Where material, apportion equipment life-cycle quantities by documented useful service life and attributable capacity or workload across users. Reconcile equipment manufacture and disposal with the hosted inventory to include each physical burden once. | ghg-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_orders | agency_execution | output and cohort | Order lifecycle, execution, confirmation, handoff and commission records | pseudonymous parent and child order IDs; eligible security and market; route and agency flag; order and fill times and quantities; valid revisions and reversals; final status; confirmation match and time; give-up recipient and take-up result and time; commission charge, payment and reversals; independent settlement and fallback evidence | Join versioned order records to valid fills, confirmation, independent take-up, actual settlement and paid execution-fee evidence. Match security, side, quantity and event IDs. Reconcile unfilled, partial, canceled, rejected, busted and failed give-up dispositions and later corrections. | Item(s) | By event with period-close reconciliation | Finalized reporting cohort with open and revised orders reconciled | Declared agency broker, channel, venues and independent provider interface | per reference flow | Redacted order lifecycle joins, effective agreement and route terms, confirmation, counterparty take-up and scope reconciliation |
| cp_work | agency_execution | resource attribution | Service and facility workload logs | order or route tag; stage; site and resource pool; interval; measured usage or validated driver quantity; other pool consumers; corrections and open orders | Trace work to the reporting cohort and retain competing functions in the measured pool driver record. Reconcile time zones, shared loads, carry-in and carry-out. | Resource-specific driver unit | Each work event and pool interval | Active intervals of the cohort including prior and adjusted work | Broker and applicable supplier sites | per reference flow | Tagged resource evidence, driver calibration and reconciled coverage across all pool users |
| cp_power | agency_execution | electricity | Meters and energy billing | site; supply region; interval; kWh; load type; meter boundary; direct or shared scope; hosted power coverage | Reconcile metered office and execution quantities by site and interval. Check shared drivers against `cp_work` and remove power already covered by hosting. | kWh | Per metering and billing interval | Matched service and facility intervals | Declared office and infrastructure power boundaries | per reference flow | Meter coverage, invoices, pool balance and documented power boundary |
| cp_hosting | agency_execution | purchased hosting | Rack usage and supplier records | service location; allotted racks and hours; reserved and used capacity; amount boundary; supplier coverage of equipment and power | Join service intervals to `cp_work`, reconcile rack capacity and attach the scope-matched supplier inventory. | rack-h | Each service interval | Matched hosting intervals | Actual supplier facility | per reference flow | Usage records, supplier scope and overlap reconciliation |
| cp_network | agency_execution | purchased network data transmission | Supplier usage and tagged counters | traffic direction convention; transferred data; link and service region; workload scope and supplier metering boundary | Extract attributable traffic by interval and match supplier usage at consistent direction and GB conventions. Exclude overlapping coverage. | GB | Each metering interval | Matched usage and service intervals | Broker-contracted links and relevant supplier service regions | per reference flow | Tagged counters and supplier volume and boundary reconciliation |
| cp_access | agency_execution | purchased gateway access | Venue contract and broker gateway logs | venue; gateway service scope; active provisioned ports and hours; consumers; interval; independent supplier inventory coverage | Reconcile provisioned port time with actual scope and shared use. Link only the consumed access service within the measured supplier boundary. | port-h | Each service and billing interval | Matched gateway provision intervals | Declared broker-procured venue interfaces | per reference flow | Service specification, port logs and supplier scope |
| cp_paper | agency_execution | printing paper | Printing and stock records | site; interval; grade; paper mass or sheet quantity with documented area and grammage or mass per sheet; attributable issue | Reconcile use from attributable print logs and stock movements. Convert sheet count to mass using documented paper specification or measured unit mass. | kg | Per issue or usage interval | Matched work and stock intervals | Declared work sites | per reference flow | Stock or meter records, paper specification and grade |
| cp_waste_paper | agency_execution | waste paper | Collection weights and waste transfer records | site; interval; segregated paper mass; stock carryover; receiver and treatment | Trace disposed paper to the work scope. Reconcile shared collections and retained files where material. | kg | Per collection or transfer | Matched activity with treatment lag disclosed | Declared work sites and actual treatment receivers | per reference flow | Waste mass record, handling evidence and treatment destination |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_orders | agency_execution_output | Determine the latest valid full-fill, confirmation and take-up event for each eligible parent order. Use it to assign the reporting period. Reconcile subsequent independent settlement and paid commission and any later reversals to the original order. Count eligible completed orders once to obtain N. Keep failed and partial dispositions and work. When N is zero retain the work records and report no unit result. Pool only across a documented comparable contiguous period if needed. | cp_orders | N, unique eligible completed orders | ibkr-annual-report-2024; ibkr-institutional-agreement-2022 |
| resource_per_order | all inventory rows except the reference output | For each exchange, sum directly traced cohort quantities and the attributable portions of each shared quantity. Multiply each shared quantity by cohort driver divided by the driver for all users of that matched site, resource and interval. Verify a positive driver total and reconcile shares to the pool. Divide each conserved attributable exchange total by N. | cp_work; cp_power; cp_hosting; cp_network; cp_access; cp_paper; cp_waste_paper; N; applicable supplier and asset records | Attributable native-unit quantity of each exchange per reference flow | ghg-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_route | orders and service proof | Retain the applicable agreement, actor roles and matched actual order, confirmation, independent take-up and settlement and payment of the execution commission. Reconcile provider fallback and unresolved cases and report with redacted evidence that protects identities and market-sensitive data. | cp_orders; agreement; reconciliation and exception register |
| quality_pools | resource coverage | Use contemporaneous site, interval and scope records for all material resources. Trace correction and exception work. Document dedicated and shared coverage, gaps and sensitivity to material proxy choices. | cp_work; metering and supplier evidence |
| quality_quantities | exchange amounts and upstream data | Record actual measured or calculated resource amounts and supported variability for the declared scope. The public evidence supplies no per-order kWh, hosting, data transmission, waste range or universal emissions factor. Distinguish documented absence from missing quantities. Keep materially unmeasured or unmatchable supplier and resource flows visible as incomplete. | resource protocols; upstream inventory records and dated gap disclosure |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validate_output | Require one linked reference product output of 1 Item(s) and a positive completed-order count for normalization. Reconcile agency capacity, security scope, full valid fills, confirmation, accepted independent take-up, actual external customer-side settlement and positive paid execution commission against the originating parent order. A filed form or broker-wide trading volume alone is insufficient. | unsd-cpc3-71521-2025; ibkr-annual-report-2024; ibkr-institutional-agreement-2022 |
| validate_exceptions | Verify that terminal rejected, canceled, partially filled, reversed or failed-give-up orders yield zero reference units and that their attributable execution work remains in the matched pool. Resolve child-order duplication, replacements, open cases and corrections with conserved workload and an auditable reporting cutoff. | ibkr-institutional-agreement-2022; ghg-product-standard-2011 |
| validate_interfaces | Verify actual independent prime-broker take-up and the executing broker's handoff scope. Separate collateral, custody, formal clearing and settlement, venue operation, advice, issuer activity, proprietary dealing and other brokerage routes. Verify that any broker-procured execution support has a distinct, non-overlapping inventory boundary. | unsd-cpc3-71521-2025; ibkr-institutional-agreement-2022; ghg-product-standard-2011 |
| validate_inventory | Reconcile all material physical exchanges and purchased services to their native amounts, provider boundaries and a compatible workload denominator. Exclude market and fee values from exchange quantities and workload allocation. Flag missing material coverage or unverified flow identities before relying on the inventory. | ibkr-annual-report-2024; ghg-product-standard-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | agency_cash_equity_execution |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | One compatible execution component for the documented agency cash-equity route with matched channel, instrument, independent-prime-broker role, geography and period |
| excluded_use | General brokerage benchmark, securities custody or clearing inventory, financed emissions, market or regulatory judgment, or issuer or portfolio footprint |
| required_metadata | Reference qualifiers, sites and period, cohort and exception counts, take-up and actor boundary, commission evidence basis, measured resource and supplier coverage, allocation drivers and cutoffs |
| required_quality_disclosure | Order linkage coverage, corrections and excluded routes, provider scopes, actual measurements and variability, unresolved material identities and other gaps |
| update_trigger | Changed contract roles, execution route, technology, sites or cloud service, confirmation or take-up evidence, resource measurements, material attribution driver or case scope |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71521-2025 | official_guidance | UNSD, Central Product Classification Ver. 3.0 Explanatory Notes, 30 June 2025, printed pp. 388–390, class 7152 and subclasses 71521–71523. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=389 | Securities brokerage product boundary and separation from commodity brokerage and clearing. |
| ibkr-annual-report-2024 | literature | Interactive Brokers Group, Inc., Form 10-K for FY ended 31 December 2024, Item 1, Business, automated controls and Customers, pp. 12–13, and Environmental Initiatives, p. 14. Item 7, Commissions, p. 47. https://www.sec.gov/Archives/edgar/data/1381197/000138119725000036/ibkr-20241231x10k.htm | Actual execution-only commissions from externally cleared customers and evidence of network and data-center infrastructure. Published activity and financial totals span routes and instruments and supply no matched order or environmental unit quantity. |
| ibkr-institutional-agreement-2022 | literature | Interactive Brokers LLC, Institutional Services Customer Agreement form 3204 dated 20 December 2022, SEC-filed copy, §§ A.2–4, A.7, A.9–10, B.1 and C.1–4, C.6(b)–8, PDF pp. 1–2, 4, 7–8. https://www.sec.gov/Archives/edgar/data/1948817/000194881723000011/IBKRClientAgreement.pdf | Specific agency, confirmation and independent give-up roles and executing broker credit-account, delivery-versus-payment and fallback distinctions. Verify the effective signed terms and actual order route in foreground records. |
| ghg-product-standard-2011 | standard | WRI and WBCSD, GHG Protocol Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Attributable boundary, evidence quality and preference for process subdivision and causal allocation. Route-specific drivers require empirical validation. |
