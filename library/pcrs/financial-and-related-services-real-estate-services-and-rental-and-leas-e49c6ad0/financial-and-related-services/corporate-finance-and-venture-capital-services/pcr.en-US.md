---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.corporate-finance-and-venture-capital-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Own-account corporate venture capital subscription

## 1. Scope and Applicability

This PCR covers the work of one corporate principal making an early-stage venture investment on its own account through a fully funded cash subscription for newly issued preferred shares in one round of one separately owned private issuer. The corporate principal provides new capital to the issuer, bears the risk and acquires the shareholding. A corporate venture unit can perform the work on behalf of that principal. The narrower scope sits within CPC 3.0 subclass 71512, which includes corporate financing arrangements and a wider set of own-account investment and trading activities. [Source: `unsd-cpc-venture-2025`]

Intel's March 2026 proxy reports that its corporate venture unit Intel Capital invested in an issuer's Series A preferred stock financing in January 2026 and held an ownership stake afterward. Investors with earlier holdings made a separate investment in December 2025. Intel's April 2025 earnings remarks record management's decision to retain Intel Capital within Intel. Together the disclosures support an actual corporate-principal financing relationship distinct from separately managed venture funds. The reported financing by the issuer and resulting shareholding support a primary subscription interpretation. The public disclosures give no underlying payment confirmation, full settlement reconciliation, share-register entry, legal remitter identity, or physical activity quantities. An actual study must verify those facts with the records in section 8. [Sources: `intel-proxy-venture-2026`, `intel-capital-retention-2025`]

Exclude purchases of existing shares, separately managed pooled capital, unfunded commitments, partial funding as a standalone output, pre-funding advice as a standalone output, broker placement or underwriting, loans, convertible instruments or non-cash conversions, and later holding, monitoring, financing or exit. Exclude the issuer's operations, use of proceeds and products, independently incurred issuer work and other investors' work. The result describes the delivery footprint of the subscription activity. Financed emissions belong to a separate assessment.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.corporate-finance-and-venture-capital-services |
| classification_refs | CPC 3.0 71512, narrower than the full subclass |
| covered_products | Fully funded and reconciled own-account cash subscriptions for newly issued preferred shares by one corporate venture principal into one early-stage private issuer round |
| excluded_products | Secondary share purchases, separately managed pooled investment, advice, placement, underwriting, debt, conversions, incomplete commitments, portfolio management and issuer operations |
| representative_product | One fully funded and reconciled corporate-principal primary Series A preferred share subscription |
| production_route | Attributable deal analysis and diligence → subscription approval and closing coordination → verify receipt of own-account funds and issuance of new shares → reconcile ownership and close |
| market_state | Completed funded primary subscription with the issuing party and resulting principal ownership reconciled |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete one corporate principal's own-account cash subscription for newly issued preferred shares in one early-stage financing round of one separate private issuer |
| How much | One fully funded and reconciled subscription for the principal–issuer–round combination |
| How well | Authorized subscription terms, evidence of cleared cash received by the issuer, and a share issuance and holder record reconcile for the same principal, issuer and round |
| How long or cycle | From first recorded work attributable to this opportunity to the documented reconciliation of completed payment and share issuance |
| reference_flow_link | `funded_subscription` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fully funded own-account corporate venture capital subscription |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Pseudonymous funding principal key and own-account status; separate private issuer key; early-stage round key and instrument class; new issue and cash subscription status; covered activity window and locations; cleared receipt and share issuance reconciliation status; direct and supplier activity coverage; allocation basis and gaps |

Use one `Item(s)` for the fully reconciled principal–issuer–round subscription even when it covers multiple payments, documents, or share issuances. Record distinct principals and rounds separately. Money, number of shares, ownership fractions and valuation are transaction context. They cannot replace the reference count or the physical inventory.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `subscription_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use cp_close to count one only when this principal's full agreed cash payment and the issuance of all subscribed new shares are reconciled. A partial, unverified or unfunded case supplies no accepted reference amount. |
| `physical_numerators` | diligence_electricity, closing_electricity | Energy | kWh | Use the measured bill or metered energy with its site and period; convert units with a traceable factor when necessary. Retain the exchange numerator and use the accepted reference flow as denominator. |
| `service_numerators` | legal_review, data_room_hosting, settlement_processing | Time or number of items | h or Item(s) | Match each service activity, recorded unit and supplier inventory. Use provider-side hosted workspace hours for the hosting row and settled processing events for the settlement row. Retain the accepted reference denominator. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A due diligence or closing activity is first attributable to an identified planned own-account primary preferred equity subscription, with work and parties linked to the declared round |
| starting_condition_role | foreground_start |
| product_classification_scope | One verified own-account corporate venture capital subscription from first attributable work through reconciliation of cleared cash and newly issued shares |
| recursive_input_rule | Record attributable third-party hosting, legal and settlement processing as distinct upstream services when used. Where a supplier inventory already includes another purchased activity, count the shared part once. The shareholding and the funded issuer's product system do not recursively enter the inventory. |
| upstream_dataset_requirement | Geographically applicable electricity, equipment manufacture and contracted service inventories for actual attributable use. Record market, site, technology and recency gaps with their effect on completeness. |
| disclosure | Activity sites and period, direct and purchased work, allocation shares and denominators, eligibility evidence coverage and cutoffs, excluded post-reconciliation activities, and material supplier or inventory gaps |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_principal` | Include the principal's actual opportunity-specific evaluation, diligence, coordination, approval, payment execution and confirmation, and new share and holder reconciliation. Start at the first attributable work and stop when funding and the resulting issuance are reconciled. Retain same-case rework and intermediate payments within that window. | unsd-cpc-venture-2025, intel-proxy-venture-2026 |
| `boundary_ownership` | Confirm the actual source of funds and bearer of equity exposure. An internal corporate investment team can act for an identified corporate principal. An independent manager's separately pooled capital, fee-based arrangements and third-party co-investor business remain outside the output. | unsd-cpc-venture-2025, intel-proxy-venture-2026, intel-capital-retention-2025 |
| `boundary_overlap` | Include actual upstream support attributable to the principal's delivery. For a shared data room or legal engagement, reconcile operator, billed or metered share and work covered before including it. The remainder, separate issuer production or general fundraising and other principals' activities remain outside this inventory. |  |
| `boundary_later` | Disclose later portfolio monitoring, governance, follow-on funding and divestment separately. Leave the issuer's use of proceeds, physical operations, product inventories and financed emissions to their respective assessments. |  |

## 6. Process Inventory Structure

Screen actual electricity, device manufacture and use, network and supplier computing, travel by actual mode, premises heating or cooling, consumables, waste, and any attributable onsite releases or facilities services. Add a separate atomic exchange for each material activity omitted by the listed cards, with real use, applicable unit, coverage and source. Record credible absence, unavailable records and documented exclusions distinctly. The selected cards are conditional where indicated. The public case supports the existence and scope of the service without an inventory of those activities.

### Process Map

| process_id | Process name | inclusion | inclusion_condition | role | Quantitative reference |
| --- | --- | --- | --- | --- | --- |
| diligence | Attributable subscription evaluation and diligence | required | Work connected to the declared principal, issuer and round | foreground_production | per reference flow |
| close | Approve, fund and reconcile one new-share subscription | required | The declared principal's own-account cleared funding and resulting share issuance are verified | foreground_production | per reference flow |

### Process: Attributable subscription evaluation and diligence (`diligence`)

#### Inputs

##### Product flows

###### Due diligence alternating-current electricity (`diligence_electricity`)

Account for electricity attributable to the principal's deal work, including its actual office and device use where covered by the same meter. Identify supply region and voltage and record shared office allocation. Electricity already covered by a purchased supplier service stays in that supplier inventory.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered or bill-reconciled electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_diligence_energy`

###### Allocated laptop manufacture (`laptop_share`)

When a company laptop is used, record its attributable share of manufacture over observed or justified service life using actual use. Count it once over the complete activity window and include the relevant closing use in that share. Operational electricity is recorded at the applicable stage.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Allocated device manufacturing share per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_laptop`

###### Hosted transaction data room (`data_room_hosting`)

Include the attributable virtual workspace hosting when actually used and not included in another service inventory. Reconcile the period and resource scope of the provider's allocated hosting inventory. Retain separately observed user-side electricity and any incremental networks outside the supplier scope.

- Selected flow: Transaction data room hosting
- Flow property / unit: Time / h
- Amount rule: Attributable provider-hosted workspace hours per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_hosting`

### Process: Approve, fund and reconcile one new-share subscription (`close`)

#### Inputs

##### Product flows

###### Closing alternating-current electricity (`closing_electricity`)

Account for the actual power attributable to the principal's internal approval, funding confirmation and ownership reconciliation. Where electricity is from a meter shared with diligence, reconcile both stage shares to the same measured total.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered or bill-reconciled electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_closing_energy`

###### External legal review (`legal_review`)

Include external legal review hours specifically attributable to this principal's subscription. Include covered diligence time once here if the same engagement provided it. Resolve any overlap with another party's legal activity or an integrated supplier boundary before assigning a share.

- Selected flow: Equity subscription legal review
- Flow property / unit: Time / h
- Amount rule: Attributable delivered legal review hours per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_legal`

###### Electronic funds transfer processing (`settlement_processing`)

When an attributable provider processing service is used, link actual settled transfer events to that provider inventory, accounting for any separately evidenced reprocessing burden. The transfer event describes the processing service and the cash confirms eligibility.

- Selected flow: Electronic funds transfer processing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable settled transfer processing events per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_settlement`

#### Outputs

##### Product flows

###### Fully funded own-account corporate venture capital subscription (`funded_subscription`)

Accept an output only after the principal's own-account cash payment is received in full for the declared subscription and all resulting new preferred shares are issued and reconciled to that principal's holding.

- Selected flow: Fully funded own-account corporate venture capital subscription
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_close`
- Sources: `intel-proxy-venture-2026`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `allocation_direct` | Assign directly attributable measurements to the one subscription first. Subdivide the remaining shared resource by meter or traceable causal use. Use actual attributable equipment time, occupied office resource time or metered workspace use where the driver represents resource consumption. Match the numerator and driver period and document total driver amounts, unmet coverage and any proxy uncertainty. | ghg-protocol-product-2011 |
| `allocation_supplier` | Assign only the verified attributable portion of shared supplier work and confirm against other cost centers or parties and existing supplier inventories. Use one common ledger of included activities when a provider bundle spans diligence and close. Track later portfolio work and unrelated or unsuccessful opportunities separately. | ghg-protocol-product-2011 |
| `allocation_no_financial_split` | Subscription cash, share quantity, equity percentage, fees and valuation are eligibility or commercial context. They do not allocate the physical footprint. The one accepted delivery is the reference output. Retain any evidenced independent physical co-output and its documented allocation. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_diligence_energy` | diligence | diligence_electricity | Meter or utility record and allocation log | Site, meter, period, kWh, case driver and total driver, use covered | Read submeter or reconcile billed power to auditable case usage | kWh | Each measured or billed period used | Attributable diligence period | Principal sites and documented scope | per reference flow | Meter or bill, driver and electricity supply records |
| `cp_laptop` | diligence | laptop_share | Equipment register and use log | Device type and configuration, actual subscription use, lifetime-use basis, activities covered | Compare recorded use with justified lifetime-use budget for the same equipment | Item(s) | Each attributable device and case | Declared case window | Principal equipment used in diligence or close | per reference flow | Asset provenance, usage log, lifetime evidence and matching manufacture dataset |
| `cp_hosting` | diligence | data_room_hosting | Supplier activity and service record | Hosted room key, actual scoped hours, region, attributable and total use, provider inventory coverage | Reconcile actual scoped hosting use and remove overlap with bundled services | h | Each attributable hosting period | Declared case window only | Supplier hosting regions | per reference flow | Resource metering or provider report and service boundary |
| `cp_closing_energy` | close | closing_electricity | Meter or utility record and allocation log | Site, meter, period, kWh, case driver and total driver, prior allocated share | Read submeter or reconcile billed power to traceable closing use and other stage shares | kWh | Each measured or billed period used | Approval through reconciliation | Principal sites and documented scope | per reference flow | Meter or bill, matching use records and supply details |
| `cp_legal` | close | legal_review | Delivered legal work logs | Engagement scope, attributable review hours by task and stage, supplier coverage and location | Match completed work to this subscription and reconcile shared packages by actual work | h | Each attributable completed task | Declared case window only | Engaged provider work sites | per reference flow | Redacted work record and compatible supplier inventory |
| `cp_settlement` | close | settlement_processing | Provider settlement confirmations | Transfer key, completed status, provider route, reused or bundled coverage, linked subscription | Match settled processing events to payment confirmation and provider scope | Item(s) | Each settled transfer event | Payments for the declared subscription | Identified provider and applicable route | per reference flow | Redacted confirmations and compatible provider service inventory |
| `cp_close` | close | funded_subscription | Matched executed subscription, cash settlement and share issuance records | Case, funding principal, issuer and round keys, funding source and holder, primary instrument, authorized obligation, cleared receipt and issuance status and dates | Compare authorized terms to issuer receipt of cleared cash and issuance and holder records. Reconcile funding and equity ownership for the same principal, issuer and round. | Item(s) | Once per claimed qualifying subscription | From first attributable work through confirmed reconciliation | Corporate principal and separate issuer record scope | per reference flow | Redacted executed terms, approval, payment and receipt references, new issuance and reconciled holder evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `close_count` | funded_subscription | Count one accepted unit for the declared principal–issuer–round after cp_close is satisfied. Combine all cleared payments and new shares for that subscription without adding reference units. | cp_close | Accepted subscription count in Item(s) |  |
| `allocated_use` | diligence_electricity, laptop_share, data_room_hosting, closing_electricity, legal_review, settlement_processing | Sum directly measured amounts plus disjoint attributable shares. For a shared record multiply the measured amount by the verified case driver divided by the corresponding total driver for the same period. For device manufacture apply the recorded case-use share to the equipment over its justified total lifetime use. Divide the resulting amount by the accepted subscription count for the declared case. | cp_diligence_energy, cp_laptop, cp_hosting, cp_closing_energy, cp_legal, cp_settlement, cp_close | Each physical or service exchange in its own unit per reference flow | ghg-protocol-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_eligibility` | funded_subscription | Independently reconcile the same own-account principal, issuer, round, full agreed cash and newly issued preferred equity. Redact names, accounts, exact commercial amounts and private records from published metadata while preserving auditable restricted provenance. | Authorized redacted reconciliation and stable private references with access control |
| `quality_coverage` | all inventory rows | Assess the actual sites, timeframe, metered resources and third-party work. Document each absent or unmeasured material item and resulting limitations. Public disclosure and fees cannot supply physical quantities. | Site records, supplier coverage and overlap reconciliation, actual measurement or justified estimate and uncertainty |
| `quality_upstream` | all inventory rows | Verify provider service basis and compatible electricity and equipment inventory. Mark incomplete upstream coverage and retain provider, technology and temporal representativeness limitations. | Source identity, unit conversion and dataset coverage records |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_completed` | Require proof of full cleared funding and recognized new issuance for the same authorized own-account corporate principal, separate private issuer, early round and preferred instrument. Reject signatures alone, secondary holdings, pooled fund contributions, pending amounts or missing issuance evidence as countable output. | unsd-cpc-venture-2025, intel-proxy-venture-2026 |
| `validate_reference` | Confirm that the unique reference product output is one `Item(s)`. Scope and disclose every numerator unit separately; reconcile joint meters, device lifetime allocation, service bundles and counts of settled transfer events to the accepted denominator. |  |
| `validate_scope` | Confirm that the delivery boundary ends at reconciliation. Exclude later holdings management and the issuer's business activities. Distinguish documented absence from unavailable evidence and withhold a complete footprint claim if a material activity or compatible upstream inventory is unresolved. |  |
| `validate_confidentiality` | Check that disclosed keys and provenance preserve the eligibility audit without exposing private financial terms, counterparties, bank records or details of other investors. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Unit process or linked foreground model for one fully funded own-account primary corporate venture preferred equity subscription at the verified reconciliation stage |
| downstream_use | Inventory modelling of the principal's own delivery work and attributable purchased inputs |
| allowed_use | Use within the same instrument, stage, cash funding and reconciliation boundary and comparable technological and geographic conditions |
| excluded_use | Portfolio, secondary transactions, intermediary delivery, issuer or financed emissions studies, monetary quantities as emission proxies and investment decisions |
| required_metadata | Reference flow qualifiers, dates and geography at permitted aggregation, scoped process coverage, actual allocation basis and primary funding and issuance status |
| required_quality_disclosure | Report source representativeness, supplier boundaries and exclusions, unresolved inventory coverage, confidentiality restrictions and whether material gaps prevent full coverage. |
| update_trigger | Changes in instrument, funding entity role, workflow boundary, supplier or region, or new evidence of material resource use or scope error |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-venture-2025 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=389), pp. 388–389, subclass 71512 | Classification boundary, including broader financing and own-account investment activities |
| intel-proxy-venture-2026 | literature | [Intel Corporation, revised 2026 Proxy Statement filed with the SEC, 23 March 2026](https://www.sec.gov/Archives/edgar/data/50863/000005086326000066/intc-20260323.htm), p. 31, Related Party Transactions, Item 404(a), January 2026 Series A preferred stock financing entry | Historical corporate venture transaction, distinction of prior subscriptions and post-investment shareholding; no operational activity rates or underlying closing records |
| intel-capital-retention-2025 | literature | [Intel Q1 2025 earnings call prepared remarks, 24 April 2025](https://download.intel.com/newsroom/2025/corporate/67s2p/Intel-Q12025-Earnings-Call-Comments.pdf#page=3), p. 3, CEO balance-sheet discussion | Corporate venture unit retained within Intel, superseding its planned separation |
| ghg-protocol-product-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf#page=65), Ch. 9, tables 9.1–9.2 | Subdivision of shared activities, priority for physical relationships and consistent allocation documentation |
