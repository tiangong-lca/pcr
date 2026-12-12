---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-food-beverages-and-tobacco
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Marketplace intermediation for prepacked sweet-biscuit retail orders

## 1. Scope and Applicability

This PCR covers one paid digital marketplace intermediation service for a domestic household retail order line of new shelf-stable prepacked sweet biscuits. The platform connects a professional retailer and a household customer, facilitates their order and supports resolution through documented closure. The retailer sells the goods and fulfils the sale directly or through its contracted providers. The marketplace does not take title to goods in this scope. CPC 3.0 subclass 85522 covers intermediation for retail trade of food, beverages and tobacco. The specified biscuit order line is a narrower case. The retailer's own Internet bakery-product retail service and the sweet biscuit goods themselves have distinct CPC references, 62325 and 23420. [Source: `unsd-cpc-biscuit-intermediation-2025`]

eBay UK item 393043646958 lists new boxed Walker's shortbread in the pantry food category. The listing's seller business disclosure identifies company number 12736901. Companies House names TRI BROTHERS ENTERPRISE UK LTD with Internet retail activity and separately registers the biscuit manufacturer WALKER'S SHORTBREAD LTD under SC063233. The item-specific `This item` feedback includes a verified buyer's report of receiving the shortbread and a separate verified buyer comment describing the product experience. Treat these as different evidentiary observations. Use the exact item's seller feedback and business disclosure together. Seller-wide feedback and shared product reviews cannot establish the delivery of this merchant's item. The records establish a performed marketplace retail transaction with product delivery. They do not establish the destination or ultimate retention of the evidenced order line, its settlement, the actual fee or physical resource amounts. [Sources: `ebay-uk-biscuit-listing-393043646958`, `uk-retailer-12736901`, `uk-manufacturer-sc063233`]

eBay's UK agreement describes direct buyer–seller sale and the marketplace role. Its current business seller terms describe fees and payout accounting, and its FY2025 Form 10-K identifies the distinct connection service and separates advertising and shipping accounting. These sources establish the commercial role and service distinction. Use the terms and actual ledger for the observed transaction date when verifying the line. This PCR's retention cutoff is its own inventory boundary. The issuer describes recognizing connection-service revenue at payment. [Sources: `ebay-uk-marketplace-agreement`, `ebay-uk-business-fees`, `ebay-2025-connection-service`]

Exclude wholesale, private seller transactions, cross-border orders, meals and catering services, separate advertising, the merchant's own sale or stock activity, physical fulfilment and transport, goods manufacture, packaging and household use. Include only actual marketplace work for this order line. Packaging format or condition, lot or date messages, and issue correction are records of the service. They carry no food safety or suitability determination.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-food-beverages-and-tobacco |
| classification_refs | CPC 3.0 85522, narrower than the full subclass |
| covered_products | Paid marketplace intermediation of a retained domestic order line of new shelf-stable prepacked sweet biscuits sold by a professional retailer to a household customer |
| excluded_products | Merchant own sale and physical distribution, food production or use, wholesale, cross-border or private sales, prepared meals, stand-alone advertising and food advice |
| representative_product | One eligible order line with verified item receipt and reconciled payment, marketplace consideration, payout and retention |
| production_route | Publish and support a scoped offer → connect the counterparties and process paid checkout → reconcile receipt, any attributable issues and final retained line |
| market_state | Delivered and retained paid order line with applicable marketplace service completion evidenced |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide one paid domestic marketplace connection service for a household order line of prepacked shelf-stable sweet biscuits |
| How much | One paid and retained order line of one declared listing and pack variant, regardless of units in the line |
| How well | Verify business seller and household roles, matching listing and buyer order, actual receipt, marketplace fee or settlement evidence and reconciled final retention |
| How long or cycle | From first attributable offer preparation or connection activity through the documented delivery, settlement and closure of the line after its applicable correction or return period |
| reference_flow_link | `retained_line` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed retained sweet-biscuit retail intermediation order line |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Marketplace and exact offer item and variant; professional retailer and household consumer role; domestic origin and destination status; item class and pack description and condition; dated order and receipt evidence; settlement and retained closure status; documented packaging or lot or date issues and rework status; activity scope and supplier coverage |

Count one order line of a declared listing and pack variant once after matching closure. Multiple packs, retry events, a replacement or issue communications for the same line do not add counted services. A line fully returned, refunded or reversed yields no retained output. Disclose wholly unsuccessful work and any approved allocations separately. Order amounts, payout, fee or delivery metadata support eligibility or context. Their quantities are separate from physical inventory values.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_closed_line` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count a paid retained line using cp_closed_line only when exact variant, receipt and settlement reconcile. Where a partial adjustment occurred document what was retained, its settlement and issue closure. |
| `physical_energy` | catalogue_electricity, checkout_electricity, support_electricity | Energy | kWh | Record actual electricity with a matched supply geography, site and period. Convert energy units with a documented factor while preserving the accepted line denominator. |
| `service_and_equipment_units` | service_hosting, payment_processing, support_workstation | Time or number of items | h or Item(s) | Measure hosted resource hours and processing events on their actual service bases. A workstation manufacturing share uses attributable use over documented lifetime use. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | First documented offer presentation, catalogue update or connection activity attributable or allocable to the specific line |
| starting_condition_role | foreground_start |
| product_classification_scope | Paid marketplace intermediation for one retained domestic household order line of prepacked sweet biscuits |
| recursive_input_rule | Count attributable listing, checkout, payment processing and case coordination resources once. Purchased workload inventory ends where provider coverage ends. Merchant inventory, goods, transport and its physical packaging remain separate systems. |
| upstream_dataset_requirement | Verify applicable supply geography and voltage, equipment manufacture and purchased hosting or processing units, supplier scope and time. Report unavailable or duplicated coverage. |
| disclosure | Product and pack variant, professional retailer and consumer roles, domestic geography, dated receipt and settlement and retention, intermediary work period and actual after-order support, allocation and evidence gaps |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_marketplace` | Include the marketplace's attributable catalogue display and update, listing and order connection, paid checkout, transaction and payout reconciliation, and support through retained closure when performed. Keep sale by the retailer and the underlying goods identity separate. | unsd-cpc-biscuit-intermediation-2025, ebay-uk-marketplace-agreement, ebay-2025-connection-service |
| `boundary_product_information` | Account for platform work on verified pack or listing condition updates, and actual packaging damage, lot, date, cancellation, refund or return messages and corrections. Require evidence that the intermediary performed the work and reconcile it to the order line. Separate product suitability and related advice and the seller's own service. | ebay-uk-biscuit-listing-393043646958, ebay-uk-marketplace-agreement |
| `boundary_retained_receipt` | Close at the reconciled paid and retained status after verified receipt and the applicable correction or return period. Match the platform and merchant records and verify compensation, credits and payout. A first-person comment can corroborate receipt of its exact item but cannot establish settlement, absence of later changes or domestic destination. | ebay-uk-biscuit-listing-393043646958, ebay-uk-business-fees, ebay-2025-connection-service |
| `boundary_disjoint_services` | Keep goods production, retailer inventory and packing, fulfilment, carrier operations, purchaser use and food waste outside the marketplace service. Include only attributable marketplace administration of such cases and deduplicate any bundled provider work. Separately scoped advertising, shipping and merchant activities have their own inventories. | unsd-cpc-biscuit-intermediation-2025, ebay-uk-marketplace-agreement, ebay-2025-connection-service |

## 6. Process Inventory Structure

Screen actual supporting electricity, device manufacture, purchased computing and networking, storage and support, premises services and any attributable consumables, travel, waste and releases. Add separate concrete exchanges for actual material work. Record verified absence, separate service scope and unavailable measurements distinctly. Exclude physical packaging and carriage of the sold items. For packaging or return issues, this service inventory records actual marketplace work, including documented corrections and resolution tasks. It omits the underlying goods and parcel flows.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| catalogue | Maintain and present the eligible offer | required | Attributable listing and detail activities are identified | foreground_production | per reference flow |
| connect | Connect counterparties and support paid checkout | required | The declared order line is paid and attributable operations are recorded | foreground_production | per reference flow |
| close | Reconcile receipt, support and retained closure | required | Receipt, settlement and closure records are matched | foreground_production | per reference flow |

### Process: Maintain and present the eligible offer (`catalogue`)

#### Inputs

##### Product flows

###### Catalogue alternating-current electricity (`catalogue_electricity`)

Account for actual platform catalogue, content maintenance and listing presentation power. Relate shared platform periods to the scoped listing and reconcile allocation across other lines and services.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured catalogue electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_catalogue_power`

###### Purchased marketplace computing hosting (`service_hosting`)

When marketplace hosting is purchased, record actual attributable compute-resource use across covered work. Identify supplier region, service resource profile, data storage and network boundaries. Reconcile included energy and equipment with any direct platform quantities.

- Selected flow: Marketplace server hosting service
- Flow property / unit: Time / h
- Amount rule: Attributable hosted compute-resource hours per reference flow.
- Value mode: `foreground_record`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_hosting`

### Process: Connect counterparties and support paid checkout (`connect`)

#### Inputs

##### Product flows

###### Connection and checkout alternating-current electricity (`checkout_electricity`)

Record attributable electricity for actual basket, listing-to-order connection and paid checkout activity. Shared basket or backend events require a matched resource driver and recorded split across lines and services.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured checkout electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_checkout_power`

###### Purchased electronic payment processing (`payment_processing`)

Include separately purchased processing only when it supports the actual paid line and a compatible supplier profile exists. Reconcile processing, documented correction or reprocessing, and the scope of included infrastructure. The payment record confirms the transaction and its monetary amount has no inventory quantity role.

- Selected flow: Checkout electronic payment processing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable delivered payment processing events per reference flow.
- Value mode: `foreground_record`
- Specificity: `route_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_payment`

### Process: Reconcile receipt, support and retained closure (`close`)

#### Inputs

##### Product flows

###### Closure and support alternating-current electricity (`support_electricity`)

Account for actual marketplace power for receipt and case checking, records and any attributable corrections or support. Preserve operator, stage and supplier boundaries. Exclude electricity already covered by another counted site or platform service.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured closure and support electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_close_power`

###### Marketplace support workstation manufacture share (`support_workstation`)

When a workstation is used for eligible support, include its verified manufacture share once using actual attributable use and supported lifetime use. Account for operational power within its actual meter scope.

- Selected flow: Desktop support workstation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable workstation manufacturing share per reference flow.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_workstation`

#### Outputs

##### Product flows

###### Completed retained sweet-biscuit retail intermediation order line (`retained_line`)

Count the line after verifying its declared domestic retail route, receipt of the eligible product, reconciled marketplace consideration and merchant payout, and closure with retained goods. Obtain the exact line and any adjustments affecting its final status.

- Selected flow: Completed retained sweet-biscuit retail intermediation order line
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_closed_line`
- Sources: `ebay-uk-biscuit-listing-393043646958`, `ebay-2025-connection-service`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `direct_first` | Assign actual line-specific activity directly. Subdivide mixed workloads by listing, checkout or support where feasible. Keep unrelated listings and orders, advertising, merchant activity and carrier work in the common totals wherever they also use a shared resource. | ghg-product-standard-2011 |
| `resource_drivers` | Allocate remaining shared resources using actual compute, occupancy or measured workload drivers. Record the numerator, denominator and matching period. For multi-line checkout verify the burden associated with the eligible line and document other lines, unsuccessful events and retry work. Financial amounts, goods mass and retail margin do not allocate physical work. | ghg-product-standard-2011, ebay-2025-connection-service |
| `deduplicate` | Reconcile provider bundles and actual listing, checkout and support event coverage before scoring extra inputs. Count each retained line only once, even if multiple payments or adjustments are documented. Track material unsuccessfully retained lines and related work separately. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_catalogue_power` | catalogue | catalogue_electricity | Meter and content activity records | Site, supply, period, measured kWh, activity and total usage driver | Match measured power to scoped listing work and separately identify shared resource use | kWh | Each measured interval | Actual attributable catalogue activity period | Identified marketplace sites | per reference flow | Meter or bill, supply proof and attributable activity log |
| `cp_hosting` | catalogue | service_hosting | Provider workload and boundary records | Provider region, workload hours, capacity profile, scope and shared use | Match actual attributable resource hours to the supplier inventory and reconcile bundle overlap | h | Each billed or measured workload period | In-scope activity window | Actual provider regions | per reference flow | Supplier measurement and compatible resource boundary |
| `cp_checkout_power` | connect | checkout_electricity | Power and checkout records | Meter, supply, period, kWh, line workload and corresponding total, previous allocations | Reconcile line and batch work with attributable metered resources and separate supplier scopes | kWh | Each measured or billed interval | Basket and checkout activity period | Covered marketplace processing locations | per reference flow | Meter records and line activities with matched allocation driver |
| `cp_payment` | connect | payment_processing | Processing contract and completion events | Processing role, route, line key, event status, adjustments and bundled scope | Match delivered provider events to the paid line and reconcile eligible separate coverage and distinct events | Item(s) | Each attributable completed event | Paid line and related adjustment period | Identified provider service coverage | per reference flow | Redacted processing confirmation and matching supplier inventory |
| `cp_close_power` | close | support_electricity | Meter, bill and case activity records | Site, supply, kWh, period, receipt and support activity, common totals | Verify actual line support and closure work, attributing shared power without repeating prior assignments | kWh | Each measured interval | Receipt and any support through closure | Actual platform support sites | per reference flow | Site metering and traceable issue or closure work evidence |
| `cp_workstation` | close | support_workstation | Equipment register and actual use log | Configuration, assigned use, lifetime usage, work and location | Match attributable use with verified total lifetime-use basis and compatible manufacture | Item(s) | Each covered device and line | In-scope support activities | Actual operator equipment | per reference flow | Asset, activity and lifespan evidence and linked manufacture inventory |
| `cp_closed_line` | close | retained_line | Matched dated order, receipt and settlement records | Order and line keys, listing and variant, roles, domestic route, receipt, compensation and payout references, correction and final return state | Match approved domestic and product scope to independent receipt and reconciled dated settlement and closure. Retain only approved redacted evidence. | Item(s) | Once per qualifying retained line | Offer activity through final line closure | Marketplace, merchant and recipient records | per reference flow | Matching dated order, receipt, retained compensation and payout, credit and retention records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- |
| `count_retained` | retained_line | Count one once cp_closed_line confirms the eligible receipt, paid service and retained status. Linked remediation, replacement and pack quantities do not increase the accepted line count. | cp_closed_line | Accepted count in Item(s) |  |
| `physical_resource_share` | catalogue_electricity, service_hosting, checkout_electricity, payment_processing, support_electricity, support_workstation | Sum measured direct amounts and disjoint shared portions. For each common resource multiply the measured total by scoped driver usage divided by corresponding total measured driver usage. Apply the supported lifetime-use denominator to manufacture. Divide totals by retained eligible line count and preserve numerator units. | cp_catalogue_power, cp_hosting, cp_checkout_power, cp_payment, cp_close_power, cp_workstation, cp_closed_line | Each recorded exchange per reference flow in its original unit | ghg-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_exact_line` | retained_line | Match the exact item and eligible variant, order line and counterparties, domestic route, physical receipt and reconciled final retention and marketplace settlement. Keep consumer identity, address and payment information out of public evidence. | Redacted dated order and receipt records, scope and closure evidence |
| `quality_food_metadata` | retained_line | Retain only available product pack or condition data and actual intermediary cases about packaging, lot or dates. Mark unavailable records without deriving safety, health or product suitability findings. | Listing revision, matched product record and redacted case trail |
| `quality_coverage` | all inventory rows | Validate actual resource quantity, unit, geography, period and inclusion boundaries. Document materially missing activity, estimated shares and upstream coverage separately from verified absence. | Measured, supplier or approved allocation records and documented limitations |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_eligible` | Require one domestic business-to-household marketplace line with verified eligible prepacked biscuits, actual receipt, net retained goods and reconciled commercial service and payout. Check intermediary and retailer roles and reject unclosed or fully reversed lines as accepted outputs. | unsd-cpc-biscuit-intermediation-2025, ebay-uk-marketplace-agreement, ebay-uk-business-fees |
| `validate_exact_evidence` | Bind evidence to this item, variant and line. Keep merchant-specific item feedback distinct from other sales and shared reviews. Do not infer country of receipt, settlement, fee or retention from public listing data or published terms. | ebay-uk-biscuit-listing-393043646958, ebay-uk-business-fees |
| `validate_inventory` | Validate one Item(s) as the denominator and distinct physical or supplier service units as numerators. Check disjoint provider boundaries and keep goods, stock, physical packaging, logistics and consumer flows in separate inventories. | ghg-product-standard-2011, ebay-2025-connection-service |
| `validate_limits` | Distinguish measured, affected, missing and out-of-scope resources and note any omitted intermediary rework. Withhold a complete footprint claim where material amounts or upstream scope remain unresolved. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Unit process or linked foreground model for one concluded paid domestic marketplace intermediation line for prepacked sweet biscuits |
| downstream_use | Environmental inventory of a comparably scoped marketplace connection and closure service |
| allowed_use | Equivalent professional retail route, product and pack class, geographic setting and retention boundary, with compatible operator and supplier coverage |
| excluded_use | Goods manufacture, food characteristics or safety assessment, product suitability, physical sale and fulfilment, household consumption and waste, or unrelated platform lines |
| required_metadata | Matched reference qualifiers, dated condition and order scope, actual receipt and closure, role boundaries and operations, upstream source and resource allocations |
| required_quality_disclosure | Actual and estimated usage, seller and supplier exclusions, case coverage, missing closure evidence or amounts, and limits on completeness |
| update_trigger | Change in product or pack scope, seller or platform role, payment or returns handling, delivery and closure, allocation or evidence coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-biscuit-intermediation-2025 | official_guidance | [UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=451), p. 451 subclass 85522, p. 334 subclass 62325, p. 104 subclass 23420 | Distinct marketplace service, Internet bakery-product retail trade and underlying sweet biscuits |
| ebay-uk-biscuit-listing-393043646958 | dataset | [eBay UK item 393043646958](https://www.ebay.co.uk/itm/393043646958), title and item specifics, seller business CRN and Seller Feedback under This item | Exact prepacked product, registered retailer and verified same-item receipt evidence, with no transaction ledger or buyer location |
| uk-retailer-12736901 | official_guidance | [UK Companies House, TRI BROTHERS ENTERPRISE UK LTD, 12736901](https://find-and-update.company-information.service.gov.uk/company/12736901), overview and Nature of business | Registry identity and mail order or Internet retail activity |
| uk-manufacturer-sc063233 | official_guidance | [UK Companies House, WALKER'S SHORTBREAD LTD, SC063233](https://find-and-update.company-information.service.gov.uk/company/SC063233), overview and Nature of business | Separate manufacturer and biscuit production activity |
| ebay-uk-marketplace-agreement | official_guidance | [eBay UK User Agreement](https://www.ebay.co.uk/help/policies/member-behaviour-policies/user-agreement?id=4259), About eBay | Buyer, seller and intermediary roles |
| ebay-uk-business-fees | official_guidance | [eBay UK Fees for business sellers](https://www.ebay.co.uk/help/selling/fees-credits-invoices/store-selling-fees?id=4809), Final value fees | Current marketplace fee and payout distinctions, without an evidenced historic charge |
| ebay-2025-connection-service | literature | [eBay Inc., FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1065088/000106508826000027/ebay-20251231.htm), Note 1, Revenue recognition and Marketplace revenues | Distinct connection, shipping and advertising obligations and recognition at payment |
| ghg-product-standard-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf#page=65), Ch. 9, tables 9.1–9.2 | Subdivision and verified causal resource allocation |
