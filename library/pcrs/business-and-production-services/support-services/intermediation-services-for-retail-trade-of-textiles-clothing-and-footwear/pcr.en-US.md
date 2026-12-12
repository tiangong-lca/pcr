---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-textiles-clothing-and-footwear
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Online marketplace intermediation for a new plain knitted T-shirt

## 1. Scope and Applicability

This PCR covers a compensated online marketplace connection service for one retained new plain, unprinted, non-personalized, knitted short-sleeve adult casual crew-neck T-shirt. A professional merchant offers and sells its own goods to a retail customer through a separate marketplace in a documented UK retail channel. The platform provides the transaction interface and associated listing, checkout and digital case support without taking title or physical possession in the modeled route. The merchant remains the seller and is responsible for physical fulfilment. [Sources: `unsd-cpc3-clothing-marketplace` `ebay-uk-user-agreement` `ebay-fy2025-connection-service`]

The scope is narrower than CPC 3.0 subclass 85523 for intermediation in retail textiles, clothing and footwear. The associated garment is within 28225, and the merchant's own Internet clothing retail is within 62333. Exclude own-inventory sales by the platform, used and consumer-to-consumer trade, wholesale, raw fabric, footwear, promotional or custom imprinting, and other garments. Exclude manufacturing, merchant inventory and ordinary retail operation, physical fulfilment and returns transport, consumer use, standalone advertising, standalone payments, and separately supplied shipping. [Sources: `unsd-cpc3-clothing-marketplace` `ebay-uk-user-agreement` `ebay-fy2025-connection-service`]

eBay UK item 205351368366 is an actual new plain jersey T-shirt listing from TomsTshirtCabin, identified on the marketplace as a business seller with UK VAT information. Its size and shade choices are administered as variants and the listing describes variation in fiber composition. Verified-purchase comments under “This item” describe receiving and using the garment, including washing. Use these reports at the listing-family level. The seller-wide feedback contains other products, and the public record supplies no order-matched variant, destination, dates, return outcome, fee or seller payout. Separately, dated seller-channel rules and the issuer's FY2025 report document compensated marketplace connections. Reconcile the actual transaction, variant, compensation, and retained status from study records. [Sources: `ebay-uk-tshirt-205351368366` `ebay-uk-business-fees` `ebay-uk-rate-card-feb2026` `ebay-fy2025-connection-service`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-textiles-clothing-and-footwear |
| classification_refs | CPC 3.0 85523, narrower |
| covered_products | Compensated UK marketplace intermediation connecting a professional independent merchant and retail buyer for one retained new plain adult knitted casual crew-neck T-shirt |
| excluded_products | C2C, used goods, platform own-stock sales, wholesale, fabrics, footwear, customized or promotional garments, manufacture, retail physical operations, shipping and use |
| representative_product | One compensated connection for one qualifying retained garment unit tied to a reconciled order line and variant |
| production_route | Support documented variant listing → enable matching and checkout → reconcile digital service, order and disposition → confirm eligible retained unit at the cutoff |
| market_state | Paid third-party professional retail connection with confirmed completion and reconciled commercial treatment |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply the marketplace connection service resulting in a qualifying third-party sale and retention of an eligible garment |
| How much | One retained eligible garment unit within a unique completed compensated retail order line |
| How well | Verify the independent professional merchant, marketplace and retail buyer roles, exact ordered variant and quantity, completion, net retained quantity and matched connection compensation. |
| How long or cycle | Include attributable listing activity through the paid order and period close with resolved platform-side corrections. Document the actual applicable review cutoff for cancellations, returns and refunds, and trace later changes separately. |
| reference_flow_link | `completed_mediation` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed compensated marketplace connection for one retained qualifying knitted T-shirt |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | coded marketplace and professional seller roles, UK retail market and study period, garment eligibility and new condition, listing size and shade variant, matched order line and quantity, retained disposition and cutoff, compensation and adjustments, activity and resource coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_retained_unit` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use cp_order to count 1 Item(s) per unique retained garment unit in a completed compensated order line at the declared cutoff. Multiple units require evidenced quantities and dispositions. Listing, contact and refund events create no independent output. |
| `match_resource_denominator` | all inventory rows | Measured exchange property | Row-specific unit | Preserve the exchange unit and allocate measured activities to the scope and interval represented by the counted eligible units. Workload, service activity counts and monetary totals are separate records. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An eligible professional merchant listing for a new plain knitted T-shirt on a separate marketplace |
| starting_condition_role | foreground_start |
| product_classification_scope | Third-party professional-to-consumer online connection in a UK market for a new plain knitted adult short-sleeve casual T-shirt with a reconciled compensated retained sale |
| recursive_input_rule | Treat the already produced merchant garment and its base product information as starting conditions. Include measured marketplace work and purchased support for the connection, with any specifically required incremental merchant interface work separately tagged. |
| upstream_dataset_requirement | Match actual energy, office equipment, computing, support, materials and treatment to the measured resource unit, geography, technology and service coverage. |
| disclosure | Declare the roles, garment variant and order linkage, paid and retained status, cutoff and changes, commercial coverage, variant and support drivers, supplier scope and data gaps. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `bound_marketplace_work` | Include the marketplace's actual variant-listing support and maintenance, matching and paid checkout, attributable digital support for size and shade questions, and digital order, return and refund work within the scope. Include documented purchased services supporting those activities. Exclude merchant garments, ordinary retail activity, storage, packing, outbound and reverse carriage, wear and laundering. Include an incremental merchant interface exchange only when explicitly attributable and disjoint. | `ebay-uk-tshirt-205351368366` `ebay-uk-user-agreement` `ebay-fy2025-connection-service` `ghgp-product-standard` |
| `reconcile_sale_and_corrections` | Reconcile paid order line, verified retained quantity and reconciled transaction fee or other documented attributable consideration for the connection. Require recorded fulfilment or buyer acceptance as completion evidence and close applied issues through the documented cutoff. Exclude cancelled, returned, fully reversed or unresolved units from the count. Count a retained unit with a partial adjustment once if qualifying compensation remains. Trace replacements to the original unit and count a genuinely separate sale only under its own reconciled line. | `ebay-uk-business-fees` `ebay-uk-fee-credits` `ebay-fy2025-connection-service` |
| `account_for_no_sale_work` | Retain failed checkouts, unresolved or reversed transactions and abandoned listings as resource activity with zero eligible outputs. Include their comparable activities in the relevant period resource pool when modeling a representative cohort. Record later correction events and resources against their original line once, and revise the counted output where the underlying disposition changes. | `ebay-uk-fee-credits` `ghgp-product-standard` |

## 6. Process Inventory Structure

Record platform catalog work by size and shade variant and distinguish actual checkout and payment-interface workload, questions and digital correction work. Keep platform and each covered supplier separate. Add atomic exchanges for additional material utilities, devices, supplier services, travel, resources and treatment if evidenced. Actual checkout workload and support work can serve as activity drivers. Merchandise price, commissions, fee credits, refunds, taxes, payout and shipping charges belong in commercial records. Keep inventory quantities tied to measured resources and omit buyer details that are unnecessary to reconcile a coded order line.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| tshirt_marketplace | Deliver and reconcile the marketplace connection | required | Compensated third-party marketplace sale with an eligible retained garment unit | foreground_production | per reference flow |

### Process: Deliver and reconcile the marketplace connection (`tshirt_marketplace`)

#### Inputs

##### Product flows

###### Grid electricity (`office_electricity`)

Include attributable metered platform office or endpoint electricity. Remove overlap with nested meters, hosted computing and supplier-covered support.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured electricity per reference flow from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Source ids: `ghgp-product-standard`

###### Laptop production share (`laptop_production`)

Include the life-cycle production share of an actually used laptop where material. Account for operating energy in its corresponding inventory.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed laptop production fraction per reference flow from cp_assets.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Source ids: `ghgp-product-standard`

###### Hosted computing service (`hosted_computing`)

Include actual purchased computing where material and matched to the supplier's defined service-hour. Partition and record activity drivers for catalog, checkout and corrections, and reconcile hosted infrastructure and energy coverage.

- Selected flow: Hosted computing service
- Flow property / unit: Time / h
- Amount rule: Attributed verified computing service-hours per reference flow from cp_hosting.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hosting`
- Source ids: `ghgp-product-standard`

###### Outsourced online customer support (`outsourced_support`)

Include materially purchased support used for the connection, including applicable size or shade questions and digital corrections, using verified supplier service hours. Separate merchant-facing and buyer-facing coverage where the actual scopes differ.

- Selected flow: Outsourced online customer support service
- Flow property / unit: Time / h
- Amount rule: Attributed verified online support service-hours per reference flow from cp_support.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Source ids: `ghgp-product-standard`

###### Office printer paper (`office_paper`)

Include material actually consumed in platform or scoped supplier work. Exclude packaging, shipping labels and other fulfilment materials.

- Selected flow: Office printer paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed paper mass per reference flow from cp_materials.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Source ids: `ghgp-product-standard`

#### Outputs

##### Product flows

###### Completed compensated connection (`completed_mediation`)

Count one matched retained unit with eligible sale and compensation after corrections through the declared cutoff. Use the unique order-line and variant evidence.

- Selected flow: Completed compensated marketplace connection for one retained qualifying knitted T-shirt
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_order`
- Source ids: `unsd-cpc3-clothing-marketplace` `ebay-uk-tshirt-205351368366` `ebay-fy2025-connection-service`

##### Waste flows

###### Separately collected office paper waste (`office_paper_waste`)

Record actual attributable office paper when transferred to documented treatment. Identify other waste streams or equipment treatment separately.

- Selected flow: Separately collected waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed office paper waste per reference flow from cp_materials.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Source ids: `ghgp-product-standard`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `subdivide_activity_pools` | Subdivide directly attributable platform and purchased work by role, connection and activity. Allocate shared listing resources using evidenced variant activity, such as update time or attributable workload across the active size and shade catalog. Allocate shared checkout work over the matched processed lines or measured workload. Attribute question and correction work from documented minutes or actual supplier work. Reconcile total and residual usage for each pool. | `ebay-uk-tshirt-205351368366` `ghgp-product-standard` |
| `separate_support_and_fulfilment` | Treat listing, checkout and corrections as components of the connection. Separate physical fulfilment, advertising, separately priced services and any merchant-only activity from pooled resource coverage. Deduplicate shared input records across internal meters, hosted suppliers, support and payment processors. Exclude transaction value, fees and refunds as physical allocation drivers. | `ebay-fy2025-connection-service` `ghgp-product-standard` |
| `deduplicate_paid_outcomes` | Trace every cancellation, replacement, return and credit to the original unit and the matched paid compensation record. Disaggregate mixed orders by the verified line and disposition. Listings, impressions, refunds, settlement lines, shipped units and paid checkout counts add no co-products. | `ebay-uk-business-fees` `ebay-uk-fee-credits` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | tshirt_marketplace | completed_mediation | Listing, order and settlement records | pseudonymous parties, listing and variant keys, order and line keys, status and quantity, fulfilment or acceptance evidence, fee or matched paid consideration, adjustment and return state, cutoff | Confirm professional seller and eligible variant. Reconcile payment, actual completion, sales disposition and compensation at the same line. Use a supported allocation if bundled consideration applies to the connection. | Item(s) | each order and status change | listing work, checkout and closed cutoff, with later corrections tagged | UK retail channel and responsible platform suppliers | per reference flow | dated listing version, closed order, retained status and fee or compensated service reference |
| cp_electricity | tshirt_marketplace | office_electricity | Meter and operation records | supply region and voltage, interval, kWh, meter hierarchy, activity driver and matched total | Match dedicated and residual loads to process activities and subtract supplier-covered electricity. Use measured drivers for common pools. | kWh | each meter and work interval | attributable work and shared meter periods | platform and covered local work regions | per reference flow | dated reads, work records and matching energy balance |
| cp_assets | tshirt_marketplace | laptop_production | Asset, production and use records | device category, verified production scope, attributable use and matched total, lifetime and supplier coverage | Match actual device and production boundary. Allocate production over matched life or period use and reconcile shared equipment. | Item(s) | each device and period | attributable use and disclosed life basis | eligible work and asset supply regions | per reference flow | device record, usage and matched equipment scope |
| cp_hosting | tshirt_marketplace | hosted_computing | Supplier scope and computing use | supplier region and service-hour definition, attributable and total workload by variant, checkout or correction, covered electricity and hardware | Match verified usage by function to supplier workload data and boundaries. Reconcile total scope and overlapping network, assets and power. | h | each supplier and activity interval | included listing, checkout and correction activity | actual supplier service regions | per reference flow | measured activity and verified service unit and overlap check |
| cp_support | tshirt_marketplace | outsourced_support | Support supplier and work records | actual contract boundaries, service hours, catalog, sizing, shade and case-work totals, completed activity, scope and bundled resources | Match supplier delivery and recorded hours to the relevant activity. Separate digital work, additional products and physical fulfilment. | h | each support period | actual supported listing and case intervals through cutoff | covered online supplier operations | per reference flow | recorded supplier work and matched scope or staff-time accounting |
| cp_materials | tshirt_marketplace | office_paper, office_paper_waste | Consumable use and disposal | grade, purchased and issued quantity, measured mass, attributable activity and waste transfer route | Match actual use and weigh or use verified unit mass. Reconcile measured waste and treatment for included work. | kg | each issue and treatment transfer | actual office use and documented treatment | included operations and treatment geography | per reference flow | measured material use and disposal or treatment records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- |
| `count_retained_connections` | completed_mediation | Count each unique retained eligible unit with compensated completed intermediation as of the declared cutoff. Reconcile returns, cancellations, adjustments and replacement linkage. Separate cases with no retained compensated sale. | cp_order | eligible retained connections in Item(s) | `ebay-uk-business-fees` `ebay-uk-fee-credits` `ebay-fy2025-connection-service` |
| `attribute_work_and_supply` | office_electricity, laptop_production, hosted_computing, outsourced_support, office_paper, office_paper_waste | Add dedicated quantities and each residual pool multiplied by the appropriate attributable driver share of its positive total. Aggregate after deduplicating mixed-order, provider, energy and equipment coverage. Match the activity and time window for each scope. | cp_electricity, cp_assets, cp_hosting, cp_support, cp_materials | attributed amounts in their own exchange units | `ghgp-product-standard` |
| `normalize_resources` | all inventory rows | Divide the attributable exchange amounts by the positive count of matching retained completed connections. For a representative cohort include recorded attributable listing, checkout and correction work even when it generates zero eligible outputs. Document pending or later correction work separately and reconcile it once. | cp_order, attributable exchange quantities | exchange quantity per reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_verified_outcome` | completed_mediation | Match actual order, variant, condition, verified retention and connection compensation or documented paid allocation under actual terms. A public feedback entry, listed tariff, seller-wide count or payment alone is insufficient. | cp_order and reconciled records for the actual line |
| `quality_measured_resources` | all inventory rows | Require meaningful matched activity and physical evidence for all material exchanges and supplier components. Distinguish evidenced absence, immaterial use and unavailable data. Disclose relevant scope, exclusions and allocation sensitivity. | cp_electricity, cp_assets, cp_hosting, cp_support, cp_materials |
| `quality_cutoff_and_privacy` | all inventory rows | Report closure and later corrections with coded identifiers, aggregate work metrics and the applicable window. Preserve audit links under authorized custody and omit personal order details from published inventory. | dated status and adjustment records with controlled evidentiary references |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_marketplace_role` | Verify the separate intermediary, professional merchant and retail buyer roles and eligible variant. Exclude platform-held stock or physical fulfilment, fabric, footwear, promotional customization, used and wholesale offers. | `unsd-cpc3-clothing-marketplace` `ebay-uk-user-agreement` |
| `validate_reference` | Verify 1 Item(s) per eligible retained unit in a matched completed compensated line. Detect duplicate orders, payment lines and replacements. Reconcile refunds, credits and retention to the declared cutoff. | `ebay-uk-business-fees` `ebay-uk-fee-credits` `ebay-fy2025-connection-service` |
| `validate_resource_pools` | Require actual attributable resource quantities, valid exchange units, positive denominators and reconcilable pools. Identify excluded retail, logistics or independent supplier components and disclose missing measurements before claiming completeness. | `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Compensated online marketplace connection for one retained eligible new knitted T-shirt |
| downstream_use | Service input for the matching UK third-party retail channel, professional seller roles, garment class, documented cutoff and operating workload |
| allowed_use | Verified compensated marketplace connection for an eligible retained unit or representative cohort with attributed resources and confirmed closure |
| excluded_use | Garment production and use, own-stock retail, C2C and used sellers, wholesale, shipping, broad clothing and monetary intensity estimates |
| required_metadata | Coded roles and order-line and variant links, quantity, condition, channel and study scope, retained status and cutoff, compensation coverage, activity and supplier boundaries |
| required_quality_disclosure | Scope and physical exclusions, listing and support workload, correction treatment, data gaps, shared-resource drivers and allocation sensitivity |
| update_trigger | Garment or variant scope, party roles or sale route, fee coverage, cutoff, infrastructure, supplier coverage or allocation changes |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-clothing-marketplace | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 131, 335 and 450–451, 28225, 62333 and 855–85523. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=451 | Distinguishes the knitted garment, merchant online retail and retail intermediation. |
| ebay-uk-tshirt-205351368366 | literature | eBay UK item 205351368366, Item specifics, Seller business information, About this seller, Seller Feedback under This item, observed 3 December 2026. https://www.ebay.co.uk/itm/205351368366 | Professional seller, plain new jersey garment, size and shade variants and reported receipt and use. The listing-level feedback and mutable listing do not establish a specific variant, order, geography, fee or settlement. |
| ebay-uk-user-agreement | official_guidance | eBay UK, User Agreement, §§1–2, effective 10 August 2026 for existing users. https://www.ebay.co.uk/help/policies/member-behaviour-policies/user-agreement?id=4259 | Marketplace relationship, direct buyer–seller contract and limited physical possession exceptions. Apply the terms effective for the study order. |
| ebay-uk-rate-card-feb2026 | official_guidance | eBay UK Seller Centre, fee structure changes effective 12 February 2026, per-order and category final value fees. https://www.ebay.co.uk/sellercentre/news/2026-january/rate-card-change | Dated evidence of fee-bearing UK marketplace sales. Supplies no order-specific amount. |
| ebay-uk-business-fees | official_guidance | eBay UK, Fees for business sellers, updated 1 December 2026, Final value fees and Final value fees by category. https://www.ebay.co.uk/help/selling/selling-fees/store-fees?id=4809 | Transaction fee and fee-category distinction, with no specific past order evidence. |
| ebay-uk-fee-credits | official_guidance | eBay UK, Fee credits, Credits for refunds and cancelled orders, observed 3 December 2026. https://www.ebay.co.uk/help/selling/fees-credits-invoices/fee-credits?id=4128 | Potential fees and credits responding to distinct cancellations and refunds. Establish the actual disposition and effective terms for the study order. |
| ebay-fy2025-connection-service | literature | eBay Inc., FY2025 Form 10-K, Part II Item 7 Results of Operations and Item 8 Note 1, Revenue recognition and Marketplace revenues. https://www.sec.gov/Archives/edgar/data/1065088/000106508826000027/ebay-20251231.htm | Reports revenue from paid connections as distinct from optional advertising or shipping. The PCR's retained cutoff is an inventory boundary. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Function, system boundary, collection and allocation of measured resources. No case-specific values. |
