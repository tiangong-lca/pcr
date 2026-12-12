---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-construction-materials-and-hardware
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Online marketplace intermediation for retail orders of new adjustable hand spanners

## 1. Scope and Applicability

This PCR covers one paid and financially reconciled UK domestic online marketplace order for new, manually operated adjustable hand spanners. The platform connects one independent professional seller with a consumer buying for final use. The seller and buyer contract directly for the goods. The platform earns a linked transaction intermediation fee, administers order acceptance and settlement, and never takes title to the tools under this route. Limit the order to in-scope spanners and verify the domestic sale and consumer role from the study records. This is a narrower part of CPC 3.0 subclass 85526, intermediation for retail trade of construction materials and hardware. The explanatory note for hardware and hand-tool retail subclass 62265 explicitly identifies hand-operated spanners in class 4292, corresponding to subclass 42921 hand tools. The service output remains intermediation under 85526. [Sources `unsd-cpc3-hardware-retail`, `ebay-uk-user-agreement`, `ebay-uk-business-fees`]

The eBay UK listing 115741881093 identifies new Stanley Fatmax adjustable hand spanners, a registered business seller and company number 11238907. Companies House identifies that company as Delta Tool Co Limited. The listing shows completed sales and includes buyer-authored verified-purchase feedback for this item reporting the tool and its delivery. This is separate from automated feedback. eBay's user agreement describes the direct seller–buyer goods contract. Its UK business fee materials describe a fee charged when an item sells, and its quarterly filing reports actual connection-service commission revenue and separately reported advertising revenue. These sources show the underlying hardware, real sale activity and the marketplace role, with no public order-level proof of the actual fee or settlement, buyer location or final use, transaction date or returns status. Model an order only after verifying these scope and completion conditions with its own records. [Sources `ebay-delta-spanner-listing`, `companies-house-delta-tool`, `ebay-uk-user-agreement`, `ebay-uk-business-fees`, `ebay-q3-2026-form10q`]

The service covers marketplace listing and matching, order administration and directly associated clearing, payout reconciliation and case handling. Exclude used tools, powered tools and mixed orders with out-of-scope goods. Exclude resale and wholesale, platform-owned inventory retail, offers or referrals without a completed marketplace order, and separately supplied advertising, logistics, payments and financing. An underlying tool's manufacture, inventory handling, packaging, freight, use and end of life are outside the intermediary service. Fees and settlement amounts serve as reconciliation records. [Sources `unsd-cpc3-hardware-retail`, `ebay-uk-user-agreement`, `ebay-q3-2026-form10q`, `ebay-uk-sales-reconciliation`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-construction-materials-and-hardware |
| classification_refs | CPC 3.0 85526, narrower |
| covered_products | One paid, completed and reconciled intermediation service for a UK domestic retail order of new manually operated adjustable hand spanners |
| excluded_products | Wholesale and resale orders, resale by a platform as principal, other goods and used tools, listing or referral alone, separate advertising, freight, payment or credit services, and the supplied tools |
| representative_product | Completed order between a professional third-party merchant and a consumer with documented delivery or acceptance and an order-linked platform fee retained at reconciliation |
| production_route | List eligible seller inventory → match buyer and confirm order → process checkout and linked status messages → verify completion → reconcile order proceeds and fees through cutoff |
| market_state | Accepted, financially reconciled fee-bearing intermediation for one identifiable retained order |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete one qualifying marketplace intermediation service for a UK domestic retail order of new adjustable hand spanners |
| How much | One accepted platform order and merchant key, regardless of the number of eligible spanners, messages, payments or packages linked to it |
| How well | Verify buyer payment, completed delivery or other recorded buyer acceptance, a retained eligible retail sale and a positive retained order-linked intermediation fee against reconciled marketplace and seller records through cutoff |
| How long or cycle | From the eligible listing and matching work to accepted order and initial settlement reconciliation. Declare a consistent cutoff and time zone at or after initial reconciliation and include affecting adjustments through that cutoff. Report known later changes separately. |
| reference_flow_link | `reconciled_spanner_intermediation` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Reconciled marketplace intermediation for an adjustable hand spanner retail order |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | pseudonymous platform order and merchant key; professional seller and platform roles; UK dispatch and delivery with verified retail consumer role; new adjustable manual hand spanner scope; payment and acceptance status and dates; order-specific transaction fee and payout reconciliation status; refunds and credits through cutoff; covered platform and supporting activities; operating regions and supplier scope |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_accepted_order` | reconciled_spanner_intermediation | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one eligible accepted platform order and merchant key using cp_order. Items, split parcels, retry events, payout batches and case records do not add outputs. Count zero for canceled, fully reversed, fee-free or unresolved orders at cutoff. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified professional seller, new adjustable manual spanner listing, and a declared UK domestic consumer retail route |
| starting_condition_role | foreground_start |
| product_classification_scope | Marketplace intermediation for one completed and reconciled domestic retail order of new adjustable manual hand spanners |
| recursive_input_rule | Represent one platform, merchant and order relationship once. Charge and payout records, outsourced system components and seller-side records support the same output. Link any separate supplied process only for its attributable work with an exclusive system boundary. |
| upstream_dataset_requirement | Match actual electricity supply, device manufacture, server manufacture, computing, network and each additional material supplier component by unit, place, technology, time and coverage. Reconcile nested facilities and vendor inventories before summing them. |
| disclosure | State the eligible listing and order scope, platform and seller roles, evidence of domestic delivery and consumer sale, acceptance criterion and cutoff, net settlement and reversal treatment, supplier overlaps, attributable activity, omissions and uncertainty. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_marketplace` | marketplace_order | Include incremental seller and platform work for listing and maintaining eligible offers, matching and ordering, checkout integration, acceptance and customer support for the order, and reconciliation of the linked sale and transaction fee. Include attributable platform-operated and delegated digital activity. Exclude ordinary seller promotion, provider acquisition campaigns, separately purchased listing-only services and separately contracted advertising. | `ebay-uk-user-agreement` `ebay-q3-2026-form10q` `ghgp-product-standard` |
| `boundary_settlement` | marketplace_order | Include order-specific payment status, payout administration and the linked platform handling of fee credits, refunds and disputes through the declared cutoff. Include the attributable settlement integration workload. Separate standalone acquirer, funding and payment service inventories from the platform intermediation and include only a documented serving component when it is necessary and inside the declared service boundary. Keep the actual goods fulfillment, packaging, delivery and return transport separate. Delivery evidence qualifies the order. | `ebay-uk-sales-reconciliation` `ebay-uk-fee-credits` `ebay-q3-2026-form10q` |
| `boundary_exceptions` | marketplace_order | Record cancellations, unresolved states, returns and fee reversals by the original order key. Exclude fully reversed and unsettled orders from the denominator. Count a partly refunded order once only when the retained eligible sale and positive transaction fee reconcile and all material in-scope cases are closed at cutoff. Account for attributable retries or unsuccessful listing, checkout and resolution activity in its applicable route workload. | `ebay-uk-transaction-charges` `ebay-uk-sales-reconciliation` `ebay-uk-fee-credits` `ghgp-product-standard` |
| `boundary_physical` | marketplace_order | Include material attributable operating electricity, equipment stages, computing, storage and data transport for the platform and incremental seller work, and screen material buyer-endpoint use for the necessary service interaction. Exclude the broader shopping and use of the tool. Record any further material resources, wastes or direct releases in distinct supported exchanges. Monetary amounts, shown or paid, are ledger evidence with no physical quantities. | `itu-ict-lca-2024` `ghgp-product-standard` `ebay-q3-2026-form10q` |

## 6. Process Inventory Structure

Organize the foreground activity by listing and matching, order and completion handling, and linked fee, adjustment and settlement records. Distinguish platform-owned and hosted infrastructure and actual incremental seller and buyer-endpoint use. Screen travel, cooling, storage, backup, endpoint and server end-of-life, office supplies, waste and relevant releases using actual resource and supplier records. Include separately measured exchanges where material. The common marketplace activities can support many sales, including unsuccessful attempts. Assign each documented share once.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| marketplace_order | Intermediation of a retail spanner order | required | Verify the in-scope completed sale, linked retained platform fee and initial reconciliation at cutoff | foreground_production | per declared reference flow |

### Process: Intermediation of a retail spanner order (`marketplace_order`)

#### Inputs

##### Product flows

###### Electricity used in the service (`marketplace_electricity`)

Use for attributable grid electricity at participating work sites, service endpoints and self-operated platform infrastructure. Use this row where an included supplier inventory does not already cover electricity. Split supplies by geography, technology or other material boundary.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable electricity from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Laptop manufacture share (`marketplace_laptop`)

Use for the share of manufacture of a laptop actually used in the covered work. Split other hardware types and use an equipment lifecycle scope with operation counted through its actual supply once.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable laptop manufacturing share from cp_laptop.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_laptop`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Server manufacture share (`marketplace_server`)

Use for operation of owned or otherwise physically identified server equipment when its manufacture is outside a matched hosting inventory. Use the actual server configuration and supported lifetime service basis. Count operating and facility electricity separately once.

- Selected flow: Computer server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable server manufacturing share from cp_server.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_server`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### External hosted computing (`marketplace_hosting`)

Use for a supplied computing instance with a matched inventory in instance-hours for the actual instance class and provider region. Track distinct provider units and additional service components separately. Reconcile electricity, hardware, storage, backup and network coverage.

- Selected flow: Hosted virtual compute instance service
- Flow property / unit: Instance service time / instance-hour
- Amount rule: Attributable hosted instance service time from cp_hosting.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hosting`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Data transport (`marketplace_network`)

Use for covered traffic outside a linked hosting or other network inventory when provider scope and unit support GB for the specified network segment. Define the endpoint boundary and reconcile duplicates. Use actual supplier units where they differ.

- Selected flow: Network data transport service
- Flow property / unit: Transferred data volume / GB
- Amount rule: Attributable traffic volume from cp_network.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_network`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Reconciled eligible marketplace intermediation (`reconciled_spanner_intermediation`)

Require an accepted and paid order, retained eligible sale, cleared seller settlement and a positive order-linked intermediation fee after credits through cutoff. Treat multiple products, parcels and financial entries on the same eligible order as evidence for a single service.

- Selected flow: Reconciled marketplace intermediation for an adjustable hand spanner retail order
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_order`
- Sources: `ebay-delta-spanner-listing` `ebay-uk-business-fees` `ebay-uk-sales-reconciliation` `ebay-uk-fee-credits`

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `separate_work` | marketplace_order | Subdivide actual activity by order, listing, actor and stage. Separate paid promotion, seller's own procurement and shipping, payment financing and standalone services. Attribute explicit fees to check service eligibility without using them as resource weights. One accepted order gives one intermediation output, including all necessary actors' shares. | `ebay-q3-2026-form10q` `ebay-uk-user-agreement` `ghgp-product-standard` |
| `allocate_shared_work` | marketplace_order | When subdivision cannot isolate a measured resource, match the driver to that resource and its actual interval. Use, for example, covered compute time by class, metered data by network segment, or occupied task time for a related workplace. Shared listing and failed activity may serve an identifiable route cohort. Use measured attributable load for shared activity and disclose the scope and denominator. Use eligible unique orders for normalization. Tool count, gross merchandise value, fee and order value cannot allocate shared resource use. | `itu-ict-lca-2024` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | marketplace_order | reconciled_spanner_intermediation | Restricted listing, platform transaction and payout reports, seller settlement and exception records | pseudonymous merchant and order key, listing identifier and eligible item or SKU class, condition, professional seller contract, UK dispatch and destination indicators, consumer role evidence, paid status, completion event and date, fee class and signed amounts, transaction or reference ID, cleared payout line and payout ID, refunds, fee credits, disputes and cutoff | Match seller and listing to the order. Verify payment and delivery or recorded buyer acceptance. Join the platform order and transaction to the cleared payout line and matched seller settlement, using the platform payout identifier when clearing is batched. Reconcile the gross amount, adjustments, deductions and actual order-specific transaction fee. Verify the retained in-scope sale and fee as of cutoff. | Item(s) | each order, status and adjustment | attributable listing and order work through verified reconciliation and cutoff | platform and seller route, with UK domestic scope verified | per declared reference flow | restricted verification of qualified scope, actual order, fee, acceptance, clearance and exceptions |
| cp_electricity | marketplace_order | marketplace_electricity | Meter data, activity records and supply inventory | site and interval, location, delivery technology, measured kWh or measured power and attributable time, matched load and total, meter coverage and supplier overlap | Match consumption and covered activity by site, system and interval. For endpoint calculations use measured state power and logged operating time and reconcile nested meters and already purchased electricity coverage. | kWh | per metered or recorded work interval | actual attributable activity through cutoff | participating work sites, endpoints and self-operated systems | per declared reference flow | meter or operating-state evidence and reconciled coverage |
| cp_laptop | marketplace_order | marketplace_laptop | Equipment record, actual activity and manufacturing inventory | actual model, use site, task duration and total lifetime use basis, inventory coverage | Trace actual activity to the device model and calculate its share of documented lifetime use. Model only the matching manufacture fraction here. | Item(s) | per equipment unit and use interval | documented covered usage through cutoff | sites using covered laptops | per declared reference flow | device trace, use duration and justified lifetime inventory basis |
| cp_server | marketplace_order | marketplace_server | Server asset, workload counters and manufacturing inventory | actual server class and components, site, supported lifetime workload and expected duty, covered and total utilization, provider overlap | Use measured class-specific resource use and a substantiated service-life workload to assign the server manufacture share. Document the treatment of idle capacity and use the same workload basis across all served activity. Reconcile any coverage in an external inventory. | Item(s) | per server class, asset and workload interval | documented covered usage through cutoff | platform or other physically identified server facility | per declared reference flow | technical asset match, workload evidence and justified lifetime basis |
| cp_hosting | marketplace_order | marketplace_hosting | Provider inventory, workload and instance activity metadata | supplier region, instance class, service unit and period, attributable and total use, included hardware, energy, storage and network components | Align measured covered workload and actual capacity with the provider inventory. Match the declared unit and isolate overlap with data centres and other suppliers. | instance-hour | each instance and supplier interval | documented covered workload through cutoff | provider workload and infrastructure geography | per declared reference flow | supplier boundary, instance-class match and workload reconciliation |
| cp_network | marketplace_order | marketplace_network | Traffic measurements and supplier network records | network segment and registered endpoint, region, interval, covered and total transfer volumes, supplier unit and convention, hosting overlap | Reconcile sending and receiving views of each measured segment without repeating traffic. Match the supported data volume convention and verify the overlap with supplied hosting or platform network. | GB | each traffic and supplier interval | documented covered network activity through cutoff | actual covered link and provider geography | per declared reference flow | counted segment traffic, provider boundary and reconciled aggregate |

### Calculation Rules

| rule_id | applies_to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `reconcile_order` | reconciled_spanner_intermediation | For each joined order use actual settlement components to reconcile funds and clearing in recorded currency. Calculate retained order-specific intermediation fee as charged fee less its credits or reversals. Reconcile any adjustments to the same eligible sale. When acceptance, reconciliation, retained eligible sale and positive retained fee are evidenced by cutoff, count the unique order key once. | cp_order | accepted intermediation count in Item(s) | `ebay-uk-sales-reconciliation` `ebay-uk-transaction-charges` `ebay-uk-fee-credits` |
| `attribute_activity` | marketplace_electricity, marketplace_laptop, marketplace_server, marketplace_hosting, marketplace_network | Sum directly attributable quantities and nonoverlapping shared quantities. For each shared amount multiply the record by covered driver use divided by the positive reconciled driver total for that resource and interval. Use documented lifetime shares for hardware manufacture. Retain attributable activity of cancellations and rework once within the covered route. | cp_electricity, cp_laptop, cp_server, cp_hosting, cp_network, driver and total activities | amount by distinct exchange | `itu-ict-lca-2024` `ghgp-product-standard` |
| `normalize_order` | all inventory rows | Use each attributable quantity for one accepted order. If aggregating a declared comparable cohort, sum each like exchange's attributable quantities and divide by the positive count of unique qualified orders. Include attributable in-scope non-converting activity served by that same workload pool and reconcile it once before normalization. | cp_order, attributed amounts and comparable cohort coverage | amount per declared reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_order` | reconciled_spanner_intermediation | Independently verify eligibility, original order, completed service, clearance and retained fee through cutoff. Public sale counters or reviews support the example and do not replace joined foreground records. Verify consumer and UK scope from evidence tied to the order, and retain access-controlled references without publishing buyer identifiers. | cp_order, signed or recorded merchant role, verified delivery or acceptance and financial linkage |
| `quality_resources` | all inventory rows | Match infrastructure, people or device activities, time, site, reference units and upstream inventory boundaries. Distinguish measured absence, justified exclusions and unresolved activity quantities. Material unquantified or overlapping contributions prevent a complete inventory claim. | activity and meter records, device inventories, provider inventories and coverage reconciliation |
| `quality_comparison` | marketplace_order | Compare only appropriately matched scopes for platform and seller duties, digital architecture, listing, payment and resolution phases, order mix, cutoff and supplier coverage. Disclose unverified activity, shared drivers, failures and scope changes. | route metadata, stage records, actor responsibilities and comparison groups |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | marketplace_order | Require an independent professional seller, a retail consumer, an eligible new manual adjustable hand spanner order in the UK domestic route and a transaction intermediation role for the platform. Exclude resale, uncertain end-use status, mixed out-of-scope orders and platform first-party retail. | `unsd-cpc3-hardware-retail` `ebay-uk-user-agreement` `ebay-delta-spanner-listing` |
| `validate_completion` | reconciled_spanner_intermediation | Require 1 Item(s) on the accepted row, verified buyer payment and delivery or recorded buyer acceptance, joined cleared seller settlement and positive retained transaction fee. Reject cart events or listings without sale, duplicate orders, canceled, unsettled, fee-free or fully reversed sales. Reconcile partial refunds and credits and reject unresolved material disputes at cutoff. | `ebay-uk-sales-reconciliation` `ebay-uk-business-fees` `ebay-uk-fee-credits` |
| `validate_inventory` | all inventory rows | Check documented allocation, correct numerator units and a positive denominator of eligible unique orders. Check for repeated activity, payout work, or nested supplier and equipment coverage. Keep separately delivered products and physical logistics out of the intermediation inventory, and disclose material coverage gaps. | `itu-ict-lca-2024` `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Financially reconciled online retail intermediation service for new adjustable hand spanners |
| downstream_use | background_dataset |
| allowed_use | Model a purchased marketplace intermediation service for a comparable UK domestic consumer order, where seller independence, completion, fee, cutoff and physical scope are comparable |
| excluded_use | Product or logistics footprint, wholesale or first-party retail, advertising, finance, payment-only services, price, rate or buyer-behaviour estimates |
| required_metadata | Reference qualifiers, order route and boundaries, settlement and acceptance support, cutoff and outcome coverage, included roles and system geography, supplier scope and allocation |
| required_quality_disclosure | Limits in eligibility, reversal and outcome coverage, attributable activity, supplier scope, data quality and uncertainty |
| update_trigger | Material changes to intermediation role, eligible goods or retail route, order and refund workflow, operating resources, or supplier boundaries |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-hardware-retail | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, subclass 85526 p. 451, and subclass 62265 p. 328, referring to class 4292 and hand-operated spanners, and subclass 42921 p. 218. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=451 | Exact intermediation subclass and hardware retail commodity correspondence. The goods classification supports scope and is separate from service identity. |
| ebay-delta-spanner-listing | literature | eBay UK, item 115741881093, Item specifics, Seller business information, sold indicator and buyer-authored verified purchase under Seller Feedback, This item. https://www.ebay.co.uk/itm/115741881093 | New manual adjustable spanner sold through the route, registered seller role and company number, and verified purchase feedback about the tool and delivery. No exact order fee, geography or end-use evidence. |
| companies-house-delta-tool | literature | Companies House, DELTA TOOL CO LIMITED, company number 11238907, overview and nature of business. https://find-and-update.company-information.service.gov.uk/company/11238907 | Identifies the registered seller entity named by company number in the listing and company-level Internet retail activity. |
| ebay-uk-user-agreement | standard | eBay UK User Agreement, sections 1–2. https://www.ebay.co.uk/help/policies/member-behaviour-policies/user-agreement?id=4259 | Marketplace role and underlying buyer–seller contract. Verify terms applicable to the specific studied order. |
| ebay-uk-business-fees | handbook | eBay UK Seller Centre, Fees, final value fee section. https://www.ebay.co.uk/sellercentre/selling/start-selling/fees | Transaction-linked seller fees and difference from listing costs. Does not verify fee booked or paid for a particular historic order. |
| ebay-q3-2026-form10q | literature | eBay Inc., Form 10-Q for the period ending September 30, 2026, Item 2, Net Revenues, Key Operating Metrics and Cost of Net Revenues. https://www.sec.gov/Archives/edgar/data/1065088/000106508826000212/ebay-20260930.htm | Actual connection-service commission revenue, separation of paid transactions, advertising and shipping, and relevance of processing and data-centre operation. Gives no order-level quantities. |
| ebay-uk-sales-reconciliation | handbook | eBay UK, Reconciling your eBay sales transactions, Transaction report, including single and multi-item orders and payout IDs, and the financial statement and credit note sections. https://www.ebay.co.uk/help/fees-billing/sell-fees-payments/reconciling-ebay-sales-transactions?id=4847 | Links order, selling costs and payout record types for reconciling marketplace and seller records. |
| ebay-uk-transaction-charges | handbook | eBay UK, How fees and selling costs are charged, Transaction fees and payout deduction guidance. https://www.ebay.co.uk/help/selling/fees-selling-costs-charged/fees-selling-costs-charged?id=5297 | Treats fees, payout deductions and other selling costs as distinct records. |
| ebay-uk-fee-credits | handbook | eBay UK, Fee credits, eligibility and business seller examples. https://www.ebay.co.uk/help/selling/fees-credits-invoices/fee-credits?id=4128 | Order-specific fee credits, refunds and exceptions. Actual credits must be checked on the studied order under period-specific rules. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional unit, system boundaries, primary evidence and subdivision and allocation by physical relationships. No marketplace-specific measurements. |
| itu-ict-lca-2024 | standard | ITU-T L.1410 (11/2024), Part I, section 7 and Annex E. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT equipment, grid energy, networks and hosted service inventory scope. No provider-specific quantities or emission factors. |
