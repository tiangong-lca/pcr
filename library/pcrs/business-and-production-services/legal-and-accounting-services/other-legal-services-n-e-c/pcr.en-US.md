---
pcr_id: pcr.business-and-production-services.legal-and-accounting-services.other-legal-services-n-e-c
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Legal escrow for the sale of LLC membership interests

## 1. Scope and Applicability

Apply this PCR to the cash closing escrow for a negotiated sale of membership interests in a Florida limited liability company. A law practice acting as escrow agent holds settled closing funds for the purchaser and sellers under a separate written escrow mandate, processes the joint written release instructions and closes the file after reconciling the release. The output provides conditional custody, controlled release and a traceable closeout for the transaction parties. The role can be identified separately even when the same practice also supplies legal work. The UN classification explicitly includes escrow services within CPC 3.0 subclass 82199. This route covers the limited cash closing mandate described here. Source `unsd-cpc3-other-legal`.

The January 22, 2025 purchase of KJM Land Surveying, LLC by ZenaTech, Inc. identifies Schultz Law Group, P.L.L.C. as the escrow agent. In file 25.00017.L, Exhibit D makes release contingent on written instructions from both sellers specifying payees and amounts and on funds being finally settled and credited to the agent's trust account. The signature on PDF p. 27 acknowledges receipt. The signed settlement statement for the same file identifies the escrow provider as settlement agent, records January 22 for both settlement and disbursement and contains the agent's undertaking or confirmation of disbursement in accordance with the statement. The issuer also reports that it acquired KJM on January 22. These records establish the mandate, actual receipt, a documented settlement and the acquisition result. A qualifying dataset also needs matched evidence of actual release, final case ledger reconciliation and environmental resources. The purchase agreement also refers to members’ retained cash in §1.6. Confirm by mandate and ledger which receipts belong to the modeled closing-funds service before aggregating any balances. The published figures describe the deal and settlement charges. They provide no separate, evidenced fee for this escrow function, workload, bank-transaction inventory or physical quantities. Sources `kjm-escrow-agreement`, `kjm-settlement-statement` and `zenatech-2024-form-20f`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.legal-and-accounting-services.other-legal-services-n-e-c |
| classification_refs | CPC 3.0 82199, Other legal services n.e.c.; this cash closing escrow is narrower than the subclass |
| covered_products | A law practice's separately identifiable escrow for settled cash closing funds in one Florida LLC membership-interest sale, ending in joint-instruction release and reconciled closeout |
| excluded_products | Standalone legal advice, negotiation and transaction-document drafting, title or conveyancing work, ongoing securities custody, investment management, trusteeship under a separate mandate, general payment processing, financing and acquisition or operation of the underlying business, and cases closed by a court deposit |
| representative_product | Completed legal escrow for the sale of LLC membership interests |
| production_route | Accept mandate → receive and match settled funds → check and resolve release instructions → release funds → reconcile ledger and issue closure evidence |
| market_state | Delivered service with authorized, evidenced disbursement and reconciled file closure |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete one mandate to receive and hold cash closing funds, release them under matched joint written instructions and reconcile the escrow file for the purchaser and sellers |
| How much | One completed escrow engagement |
| How well | Match the accepted mandate, finally settled incoming funds, effective joint release instructions, executed disbursements, final account reconciliation and closure evidence to one file. Require all balances attributable to the selected mandate to be explained and cleared. |
| How long or cycle | From the service provider's acceptance of the escrow mandate, including in-scope setup, through documented release and verified reconciliation at closeout. Include routine instruction rework and case activity during any hold. |
| reference_flow_link | `completed_escrow` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed legal escrow for the sale of LLC membership interests |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Florida LLC sale route and jurisdiction; pseudonymous mandate key and provider and party roles; funds and asset scope; effective release conditions and instruction version; receipt and settlement status; release and ledger reconciliation evidence; exception and closeout status; service dates and modes; work sites, supplier coverage and allocation basis |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_reconciled_escrow | reference product | Number of items | Item(s) | Count each eligible mandate once using cp_case. Use per reference flow for inventory amounts. Deposits, payees, wires, amendments and closing documents carry no additional escrow count. |
| measure_electricity | office_electricity | Energy | MJ | Preserve meter kWh and its supply location and period. Convert attributable consumption using 1 kWh = 3.6 MJ. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Effective acceptance of a limited written escrow mandate for cash closing funds in one Florida LLC membership-interest sale |
| starting_condition_role | The executed sale agreement, mandate and closing instructions define the service conditions. Include the agent's intake and review of these documents for escrow performance. |
| product_classification_scope | Legal escrow in CPC 3.0 subclass 82199, confined to the eligible LLC sale and release route |
| recursive_input_rule | Link actual accountable purchased operations such as bank wire processing, hosting, or paper destruction, or inventory measured attributable supplier resources. Reconcile overlapping provider, component and bundled inventories. |
| upstream_dataset_requirement | Match each material supply with its actual region, period, technology, measured unit and responsibility. Disclose missing coverage and uncertainty about supplier boundaries. |
| disclosure | Describe case stage and outcome, custody and release conditions, account reconciliation, boundary with legal and banking services, exceptions, work locations, supplier coverage and post-close records retention cut-off. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_intake_hold | Intake and conditional hold | Include mandate acceptance, file setup, recording receipts and verifying available settled funds against matched bank and matter records. Include case-specific communication, records maintenance and review during the hold. Trace pass-through amounts and account balances in the evidence ledger. | unsd-cpc3-other-legal; kjm-escrow-agreement; florida-bar-trust-records |
| b_release_close | Release and closeout | Include checking the authority, payee and amount in the operative instructions, handling mismatches or missing instructions within the mandate, rechecking revised instructions, authorizing and verifying release, giving the parties any required settlement record and reconciling the escrow file. Track rejected or reversed transactions, pending items and amendments under the same mandate. Court deposit and formal interpleader lie outside this completion route. Include retention activity through reconciled closeout and disclose later retention or work at the cut-off. | kjm-escrow-agreement; kjm-settlement-statement; florida-bar-trust-records |
| b_other_services | Adjacent activities | Exclude separately identifiable advice, negotiation, drafting of deal or conveyancing documents, brokerage, securities custody, separate trusteeship, general bank and payment products, purchase financing, and the acquisition and operations of the target business. Include coordination by the escrow agent and the actual upstream services it uses for this escrow. Where one firm performs several roles, use activity records and supplier scope to identify the escrow layer. | unsd-cpc3-other-legal; kjm-escrow-agreement; kjm-settlement-statement; zenatech-2024-form-20f |
| b_resource_screen | Attributable inventory | Screen office and remote activity, electricity, premises heat and on-site assets, hardware manufacture, hosted signature, storage, backup, compute and network services, bank services, paper, mail, travel and waste. Record actual use and separate conditional material exchanges by type, supplier coverage, transport mode, waste treatment or emission where applicable. | kjm-escrow-agreement; kjm-settlement-statement; ghg-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| legal_escrow | Administer and close the legal escrow | required | Eligible mandate, verified release and reconciled file closure | One integrated service process with intake and hold, instruction and release, and reconciliation and closeout stages | per reference flow |

### Process: Administer and close the legal escrow (`legal_escrow`)

Record resource use by stage, work site and provider using the same case key. Receipts, funds held, fees and amounts paid, reimbursed or due are financial evidence. Physical resource amounts and purchased activity units come from the corresponding inventory records.

#### Inputs

##### Product flows

###### Premises electricity (`office_electricity`)

Attribute office and remote-site electricity from interval records. Identify the computers, printers and on-site servers already covered by each meter.

- Selected flow: Low-voltage alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Convert the attributable metered kWh to MJ.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `ghg-product-standard`

###### Manufacture of the casework laptop (`laptop`)

Separate the allocated manufacture of the device used from its operating electricity. Screen materially different equipment individually.

- Selected flow: Laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Multiply the configured unit mass by attributable use divided by total expected lifetime use on the same driver.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_device`
- Sources: `ghg-product-standard`

###### Purchased electronic case storage (`hosted_storage`)

Use where a supplier delivers metered storage. Identify whether backups, computation or data transfer are already covered by the supplier inventory.

- Selected flow: Hosted electronic case-file storage service
- Flow property / unit: Data storage over time / GB h
- Amount rule: Sum attributable stored GB multiplied by the hours in each covered metering interval.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_storage`
- Sources: `ghg-product-standard`

###### Procured domestic bank wire processing (`bank_wire`)

Use this upstream input where the escrow provider procures domestic wire processing. Match the bank's actual service unit. Screen for coverage in the trust-account service and for failed or returned attempts the bank actually processed.

- Selected flow: Domestic bank wire transfer processing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Count distinct service events processed under the matching inventory unit, reconciling returns, retries and bundled coverage.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_wire`
- Sources: `kjm-escrow-agreement`; `florida-bar-trust-records`

###### Case-file printing paper (`print_paper`)

Include stock issued for in-scope instructions, correspondence and closeout documents, including misprints and superseded copies.

- Selected flow: Uncoated office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Use net paper mass or multiply issued sheet count by sheet area and evidenced grammage and convert to kg.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper`
- Sources: `ghg-product-standard`

###### Postal carriage of case correspondence (`letter_post`)

Where used, match actual dispatches to the purchased carrier product, mail class and weight band.

- Selected flow: Domestic letter postal delivery service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Count evidenced eligible dispatches and redispatches by carrier service.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_post`
- Sources: `ghg-product-standard`

###### Procured case-related taxi travel (`taxi_travel`)

Where used, assign the attributable share of completed trips to the file. Screen any other actual transport mode separately. A settlement address alone establishes no trip.

- Selected flow: Taxi passenger transport service
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Multiply actual passenger leg distance by the number of in-scope passengers and apply the documented case share.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `ghg-product-standard`

#### Outputs

##### Product flows

###### Completed legal escrow for the sale of LLC membership interests (`completed_escrow`)

The output is the provider's evidenced conditional hold and authorized release under one reconciled mandate. Link receipts, instructions and settlements or release confirmations to that engagement.

- Selected flow: Completed legal escrow for the sale of LLC membership interests
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_case`
- Sources: `kjm-escrow-agreement`; `florida-bar-trust-records`

##### Waste flows

###### Confidential waste office paper (`confidential_paper_waste`)

Record pre-close discarded paper attributable to the case, including that sent for secure destruction. Distinguish supplier treatment and its transport coverage from on-site activity.

- Selected flow: Confidential waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Weigh the separate stream or attribute measured batch mass using documented case-specific paper disposal records.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-standard`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct | Resources and co-products | Assign dedicated exchanges directly to the responsible service and case. One eligible escrow release and reconciled closure has one output. Treat principal, fees, interest, disbursements, financing, conveyed membership interests and settlement statements as financial or service evidence. When the same practice delivers separate legal work, assign its recorded resources to that service, including its share of common resources. | kjm-escrow-agreement; kjm-settlement-statement; ghg-product-standard |
| a_shared | Shared overhead | Subdivide by stage and site where records permit. Allocate each remaining resource pool by documented use in the same period and site. Use equipment operating time for equipment and staffed workstation time for premises electricity only where supported. Reconcile the numerator, denominator and residual with all other services and case outcomes sharing that pool. Use bank supplier activity measures for its purchased exchanges when separately quantified. | ghg-product-standard |
| a_exception | Rework and incomplete matters | Include routine conflicting instructions, corrections and failed attempts in the case activity that caused them. Tag formal interpleader, court deposits and separately commissioned dispute representation to the exceptional route, and assign its actual resources and shared use to that route. Record spent routine resources of canceled or abandoned mandates in the same documented opening cohort when producing a representative ordinary-service average. Track open mandates and their resource use as work in progress until disposition, with a documented carry and no repeated attribution. An individual completed case uses its own attributable resources. | kjm-escrow-agreement; ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | legal_escrow | Completed engagement | Mandate and reconciled closure record | Pseudonymous case key, provider and party roles, mandate, receipt and settled-credit references, instruction versions and authority, payout and return trail, case ledger balance, reconciliation and closure status | Match mandate and effective instructions to actual clearing and disbursement records, the matter ledger and the parties' closure evidence. Preserve access-controlled records and publish anonymized qualifiers. | Item(s) | At each case event | Acceptance through disposition | Agent, parties and trust-bank interface | per reference flow | Signed mandate, instructions, bank confirmations, matter ledger, reconciliation and evidenced closure |
| cp_activity | legal_escrow | Work and exception attribution | Stage, time and responsibility records | Case key, date, stage, site, actor, duration, service owner, supplier overlap, error or dispute status, route and final outcome | Reconcile contemporaneous case and supplier logs, tagging separately commissioned work and any formal proceeding or court deposit. Cover unbilled work. | h | At each task or exception | Acceptance through disposition | Office, remote and purchased work sites | per reference flow | Dated task records and interval or cohort reconciliation |
| cp_power | legal_escrow | Premises electricity | Meter and usage records | Site, voltage and location, period kWh, equipment coverage, case use and total usage driver | Match readings and usage logs, preferring separately metered use and reconciling any remaining allocation. | kWh | Each meter interval | Acceptance through disposition | Actual work sites | per reference flow | Meter or utility record and reconciled driver |
| cp_device | legal_escrow | Laptop manufacture | Asset and duty records | Device model, configured mass, service life, use by case, total expected lifetime use and evidence | Match actual assets to evidenced mass and estimated or recorded lifetime use. Disclose service-life assumptions. | kg | Each asset used | Case activity and equipment lifetime | Actual device work sites | per reference flow | Asset and device-use records |
| cp_storage | legal_escrow | Hosted case storage | Supplier usage and scope | Supplier region, attributable GB, interval hours, backups, compute and transfer coverage | Join scoped vendor usage and metered intervals to the case. Disclose estimates and overlapping service layers. | GB h | Each metered interval | Acceptance through disposition | Actual supplier regions | per reference flow | Supplier usage export and declared scope |
| cp_wire | legal_escrow | Domestic bank wire processing | Service and trust account records | Case key, provider and bank role, service event ID, direction, service unit, location, status and bundle scope | Match executed, rejected or returned events to the actual bank service. Identify retries and which party procured the service. | Item(s) | At each processed event | Acceptance through disposition | Actual bank service area | per reference flow | Bank event confirmation, subscription or invoice and matching service description |
| cp_paper | legal_escrow | Printing paper | Supply and printing records | Paper grade, weight or sheet count, area, grammage, reprints and misprints | Weigh issued paper or reconcile paper specifications and print logs with stock records. | kg | Each issue or print job | Acceptance through disposition | Actual print sites | per reference flow | Stock issue and print records or weighed amount |
| cp_post | legal_escrow | Letter carriage | Dispatch and carrier records | Dispatch and case key, carrier, date, destination region, mail class, weight band and quantity | Match each dispatch and redispatch to a carrier manifest or mailroom record. | Item(s) | Each dispatch | Acceptance through disposition | Actual origin and destination | per reference flow | Dispatch manifest and carrier service details |
| cp_travel | legal_escrow | Taxi passenger travel | Trip and case activity records | Case key, route, mode, completed distance, passengers and shared-purpose split | Match booked and completed travel to the case and verify the actual mode, passenger count and travel distance. | passenger-km | Each completed leg | Acceptance through disposition | Actual journey regions | per reference flow | Journey log, carrier record and attribution |
| cp_waste | legal_escrow | Confidential paper waste | Waste stream and supplier records | Site, stream, weighed batch mass, case attribution, secure destruction route and supplier transport scope | Weigh distinct waste streams or reconcile a measured batch to attributable matter records and documented treatment. | kg | Each batch or dispatch | Acceptance through disposition | Work site and actual treatment region | per reference flow | Weighing, waste transfer or destruction record and supplier coverage |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_mandates | completed_escrow | Count distinct case keys with finally settled receipts, applicable authorized release, verified disbursement and a reconciled case ledger and closure record. An eligible engagement contributes one. | cp_case | Count of eligible completed mandates | kjm-escrow-agreement; florida-bar-trust-records |
| allocate_resources | office_electricity, laptop, hosted_storage, confidential_paper_waste | Assign demonstrably dedicated resources first. Subtract direct assignments and their drivers from any overlapping pool. Multiply the remaining total by the case driver divided by the remaining total driver. Reconcile all allocations and residuals. Convert attributed electricity in kWh to MJ with factor 3.6. | cp_activity, cp_power, cp_device, cp_storage, cp_waste | Attributable exchange quantity | ghg-product-standard |
| per_mandate | all inventory rows | Sum attributable resource quantities for one eligible completed mandate. For a provider average, select a comparable opening cohort, follow it through closure or documented disposition, reconcile open cases and prior-period carry, and divide its ordinary-service resource totals by the count of eligible completed mandates. Include spent ordinary resources of failed mandates in that cohort. Report unresolved carry separately and withhold the final average while material case disposition or resource attribution is unresolved. A zero count yields no average. | cp_case, cp_activity, attributable exchange quantities | Amount per reference flow | ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_completion | Case and output | Preserve linkage across mandate, settlement evidence, actual receipt and release events, reconciled ledger and closure. Record scope when documents also cover the sale or other roles. | Controlled case file, bank and ledger records, releasable anonymized evidence |
| dq_allocation | Shared and exceptional activity | Document scope, use driver, numerator, denominator, residual, stage, time period, responsibility and any unlinked work. Reconcile canceled and open cases and exceptional proceedings. | Time and stage logs, meter and supplier data, case status roll-forward |
| dq_resources | Physical exchanges | Verify material inventory layers and supplier overlap. Distinguish measured zero, justified inapplicability and unknown quantity. Record gaps, estimation method and effect on downstream use. | Screened activities, quantities, measured intervals, matched suppliers and gap record |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_eligibility | Scope | Require a Florida LLC interest sale, a separate law-practice escrow mandate for cash closing funds and attribution to the escrow role. Reject joint counting of the business purchase, party-side activity or distinct legal, trustee or bank services as escrow outputs. | unsd-cpc3-other-legal; kjm-escrow-agreement; kjm-settlement-statement |
| v_count | Reference output | Count only verified joint-instruction release and reconciled closure for the same mandate. Check the final settlement and credit of incoming funds, actual disbursement evidence, documented handling of mismatches and the final file balance. A signed receipt or closing statement alone is incomplete evidence. Exclude open, canceled, interpleaded and unreconciled matters from the count. | kjm-escrow-agreement; kjm-settlement-statement; florida-bar-trust-records |
| v_pool | Attribution | Require cohort comparability, full disposition accounting, evidence for retained routine work from failures and separate attribution for exceptional proceedings. Resolve denominator and resource overlap before comparing averages. | kjm-escrow-agreement; ghg-product-standard |
| v_quantity | Inventory and evidence | Reject resource amounts or allocation drivers inferred only from principal, asset value, fees or elapsed holding time. Require dimensionally consistent units, applicable region and time, recorded activity or justified estimation and a single counted layer per supplier exchange. Flag unknown material activity. | kjm-settlement-statement; zenatech-2024-form-20f; ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional cradle-to-gate unit process for one completed legal cash escrow in the defined membership sale, or a documented average for the same route |
| downstream_use | Procured legal escrow input to a study with an identified matching LLC sale transaction or service supply chain |
| allowed_use | Evaluate attributable escrow resources and compare scopes with aligned completion and data coverage |
| excluded_use | Value or footprint of the transferred interests or operating business, generic custody or investment management, legal compliance determination, fee benchmarking or an interpleader proceeding |
| required_metadata | Reference qualifiers, case and service boundary, sites and periods, account closure evidence, supplier scope, included resources, exception routing and allocation and cohort basis |
| required_quality_disclosure | Primary versus estimated quantities, material inventory gaps, provider and background overlap checks, uncertainty, open-case resource carry and retention cut-off |
| update_trigger | Changes in the escrow route, release or reconciliation conditions, supplier model or material resource coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-other-legal | official_guidance | [UNSD CPC 3.0 Explanatory Notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=411), printed and PDF p. 411, subclass 82199 | Explicit inclusion of escrow services within the broader legal subclass |
| kjm-escrow-agreement | dataset | [ZenaTech SEC Form 6-K, Exhibit 99.4](https://www.sec.gov/Archives/edgar/data/1997403/000137647425000458/zt_ex99z4.pdf#page=25), acquisition agreement §§1.2, 1.3 and 1.6, signed Exhibit D PDF pp. 25–27, §§1–2, 4, 6–7 and receipt signature | Separate escrow role, funds receipt, settled-credit and joint-instruction release conditions, conflict and formal interpleader route |
| kjm-settlement-statement | dataset | [ZenaTech SEC Form 6-K, Exhibit 99.2](https://www.sec.gov/Archives/edgar/data/1997403/000137647425000458/zt_ex99z2.pdf#page=59), signed HUD-1, PDF pp. 59–60, sections G–I and L and settlement agent's signature | Match to the escrow file and dated settlement and disbursement entries, named provider, signed settlement record and charges for distinct activities |
| zenatech-2024-form-20f | dataset | [ZenaTech Form 20-F/A for 2024](https://www.sec.gov/Archives/edgar/data/1997403/000137647426000218/zena-20241231_20fz.htm), Item 4.B, p. 36, and financial statements Note 21.A, p. 171 | Reported January 22, 2025 acquisition and separate cash and note consideration |
| florida-bar-trust-records | official_guidance | [The Florida Bar, Trust accounting – basic records and procedures](https://www.floridabar.org/the-florida-bar-news/trust-accounting-basic-records-and-procedures/), bank records, journal, matter ledgers, reconciliation and comparison | Accounting evidence chain and links for matter-level cash reconciliation |
| ghg-product-standard | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf), chapters 7–9 | Activity boundary, primary data quality, allocation of shared resources and evidence requirements |
