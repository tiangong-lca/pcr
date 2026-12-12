---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-chemical-and-pharmaceutical-products
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Online marketplace intermediation for packaged household laundry detergent

## 1. Scope and Applicability

Apply to one paid marketplace sale line for a single new retail pack of ordinary household laundry detergent gel, directly sold by a legally separate professional merchant to a consumer for household use. The merchant remains responsible for supplying the goods. Verify actual UK domestic dispatch and delivery, the ordered retail pack and buyer receipt and retention through the declared cutoff. The platform facilitates the sale and records its earned compensation and the cleared merchant settlement, with applicable credits and exceptions reconciled.

The eBay UK record for item 127104346660 lists a new packaged household laundry detergent gel offered by a registered business seller. The seller's disclosed company number SC586983 matches SCOTVISION LTD in the Companies House register. In “This item” feedback, a human verified buyer confirms receipt. Separate platform-generated delivery entries also appear under the item. The published marketplace agreement identifies a direct sale contract between buyer and seller. The platform's fee and payment guidance describes transaction fee records and merchant proceeds settlement. Public records support an actual received product sale in this professional marketplace route. They leave the exact historical pack and listing revision, destination, buyer purpose, paid amount, final retention, platform compensation and cleared merchant payout to be verified on the studied line. Use the commercial terms in force at the time of that sale.

CPC 3.0 subclass 85527 covers intermediation for retail trade of chemical and pharmaceutical products. The underlying product here belongs to 35322, detergents and washing preparations, within class 3532. The explanatory note for online retail subclass 62375 explicitly includes goods in class 3532. This supports the merchandise and online retail boundary, while the assessed output is marketplace intermediation. Exclude medicines, specialty and industrial products, bulk or unlabelled goods, mixed product bundles, wholesale and direct or own-stock platform sales. The marketplace inventory excludes the retailer's physical stock, packaging and contents, fulfilment and transport, and the consumer's use and disposal of the product.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-chemical-and-pharmaceutical-products |
| classification_refs | CPC 3.0 85527 chemical and pharmaceutical retail intermediation, narrower ordinary packaged household detergent route |
| covered_products | One paid and retained marketplace order line for one new retail pack of ordinary household laundry detergent gel with an independent professional seller and confirmed domestic UK consumer delivery |
| excluded_products | Platform sales as principal, direct retail, other types of goods, wholesale, product packaging and contents, product handling and use, physical fulfilment and returns |
| representative_product | One reconciled marketplace transaction line for a new original retail pack of ordinary household laundry detergent gel delivered by a professional retailer to a domestic household buyer |
| production_route | Record the merchant and ordinary retail-pack catalogue identity → match the selected pack to a paid order line → associate fulfilment, receipt, compensation and cleared settlement → reconcile any documented case and retention |
| market_state | The correct pack has been paid for, received and retained, with qualifying compensation, merchant payout and associated cases reconciled |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Facilitate one paid sale line for one new originally packaged ordinary household laundry detergent gel between a professional merchant and a household buyer |
| How much | 1 paid and retained household detergent marketplace sale line |
| How well | Verify the selected retail-pack identity and revision, independent seller role, domestic UK fulfilment, receipt and retention, and reconciled platform compensation and merchant settlement |
| How long or cycle | From attributable catalogue and transaction work through receipt and retention confirmation and financial and case closeout, within the declared evidence window |
| reference_flow_link | retained_detergent_line |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Paid and retained intermediation for one packaged household detergent sale line |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Professional merchant and platform roles with applicable dated terms; Household buyer and verified domestic UK dispatch and delivery; Masked original order and sale line key; Historical category and stock-keeping or pack identifier with listing revision and ordered quantity; Paid state and received and retained pack with declared cutoff; Attributable platform compensation and cleared merchant settlement and credits; Case and replacement linkage and disposition with cohort dates; Site and supplier coverage with measured workload and allocation |

The native unit Item(s) has conversion factor 1. Count an eligible original line for one sellable retail pack once. Product mass, container count, different listings or copies of a receipt do not create additional platform outputs. Keep household identities and exact addresses in controlled source records. Dataset metadata uses only the requisite scoped facts and protected evidence references.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| measure_lines | retained_detergent_line | Number of items | Item(s) | Reconcile original qualifying lines with cp_sale_close. Use their distinct count N for the reference denominator. |
| keep_numerator_basis | Inventory rows | Exchange-specific property | Exchange-specific unit | Use actual storage GB-month, support time, kWh or purchased processing events on their recorded basis and divide attributable quantities by N. Retail volume, fees, credits and package dimensions do not measure platform resource use. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Operating online marketplace with an eligible merchant and attributable categorisation or preparation of a versioned retail-pack listing |
| starting_condition_role | Start of the platform work for presenting and intermediating the eligible line, including documented shares of reusable catalogue activities |
| product_classification_scope | CPC 3.0 85527 narrowed to remunerated online intermediation for one original retail pack of new ordinary household laundry detergent gel |
| recursive_input_rule | Model proven energy, equipment, data services and other purchased platform support with compatible upstream boundaries |
| upstream_dataset_requirement | Match actual activity unit, period, geography and contracted scope, and resolve overlap in shared hosting, equipment and supplier services |
| disclosure | Declare roles, product and retail-pack scope, channel, lookup and verification periods, receipt and retention evidence, remuneration, supplier coverage and exclusions or gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| include_marketplace_tasks | Catalogue and platform delivery | Include attributable item classification, listing and identifier linkage, checkout and transaction support, reconciliation and evidenced platform review of damage, wrong packs, missing delivery or refunds. Link each activity to an actual task, order or documented shared workload. | ebay-catalogue, ebay-item-specifics, ebay-platform-terms, ebay-return-cases, ghg-product-standard |
| separate_merchant_goods | Merchandise, fulfilment and use | Separate the merchant's buying, stock, package and contents, picking and dispatch, and physical delivery, replacements and returns. Keep product use and disposal outside this assessment. A delivery or damage record may establish case status and does not move the physical activity into the platform inventory. | unsd-cpc-3, ebay-detergent-item, ebay-platform-terms, ebay-return-cases |
| time_platform_cases | Actual work and exception cutoff | Use actual case and adjustment records to distinguish platform intake, a merchant response and a purchased support or payment step. Include only attributable platform resources through closure or documented later correction. Determine the cutoff from applicable payment, return and dispute evidence. | ebay-return-cases, ebay-payment-terms, ebay-fee-records |
| check_service_coverage | Platform suppliers and sites | Screen digital hosting, data transfer, equipment manufacture and retirement, site utilities, purchased support and payment, waste and direct emissions for material use. Model additional material exchanges with verified scope and prevent overlaps with supplier infrastructure, energy or support coverage. | ghg-product-standard |

## 6. Process Inventory Structure

Use the cards that match actual provider or facility records. Other material exchanges require separate cards and compatible evidence. The public product record supplies evidence of merchandise and delivery, without workspace or supplier resource quantities.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| maintain_pack_listing | Maintain the packaged item's marketplace listing | required | Eligible merchant and evidenced retail-pack listing revision | Provide catalogue category, identification and listing access | Resources per retained sale line |
| reconcile_sale | Intermediate checkout and reconcile sales proceeds | required | Paid order line is linked to merchant and marketplace records | Record marketplace transaction and merchant settlement | Resources per retained sale line |
| verify_closeout | Close receipt, retention and exceptions | required | Receipt, final retention, fee and settlement are verified | Resolve cases and count accepted line | 1 retained household detergent sale line |

### Process: Maintain the packaged item's marketplace listing (`maintain_pack_listing`)

#### Inputs

##### Product flows

###### Purchased catalogue record storage (`catalogue_storage`)

Use actual occupied storage for eligible catalogue item records and their revisions where separately purchased. Reconcile shared media and version retention with supplier-billed coverage.

- Selected flow: Hosted storage for versioned retail catalogue records
- Flow property / unit: Stored volume over time / GB-month
- Amount rule: Attributable occupied catalogue storage GB-month divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_catalogue`
- Sources: `ebay-catalogue`, `ghg-product-standard`

### Process: Intermediate checkout and reconcile sales proceeds (`reconcile_sale`)

#### Inputs

##### Product flows

###### Purchased merchant settlement processing (`merchant_payout_processing`)

Model separately supplied merchant settlement transfer activity when evidenced. A batched payout can contain several sale lines or credits. Attribute the verified settlement event across the actual recorded workload and check bundled payment coverage.

- Selected flow: Purchased merchant payout transfer processing service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable purchased payout transfer events divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_payout`
- Sources: `ebay-payment-terms`, `ebay-paid-balances`, `ghg-product-standard`

### Process: Close receipt, retention and exceptions (`verify_closeout`)

#### Inputs

##### Product flows

###### Externally provided marketplace case support (`purchased_case_support`)

Include actual purchased support time for the platform's cases where the service is measured on handler time. Distinguish damage or package mismatch cases linked to the eligible line from the merchant's own work.

- Selected flow: Purchased marketplace case handling service
- Flow property / unit: Handler time / h
- Amount rule: Attributable purchased case-handling hours divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `ebay-return-cases`, `ghg-product-standard`

###### Platform case site electricity (`support_electricity`)

Use evidenced site or device consumption for attributable platform support. Exclude electricity already embedded in a purchased support service and separately identify common office loads.

- Selected flow: Purchased grid electricity at the platform support supply point
- Flow property / unit: Energy / kWh
- Amount rule: Attributable platform case site electricity kWh divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `ghg-product-standard`

###### Separately purchased card refund processing (`separately_purchased_refund`)

Use the processor's actual covered refund event. Join it to the original paid line and any credits, and exclude duplicates and events already included in a modeled payment purchase.

- Selected flow: Purchased card refund processing service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable separately purchased card refund events divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refund`
- Sources: `ebay-payment-terms`, `ebay-fee-records`, `ghg-product-standard`

#### Outputs

##### Product flows

###### Retained packaged detergent sale line (`retained_detergent_line`)

Record one retained sale line from the correct historic pack and merchant, verified receipt and retention, and cleared payment, compensation and settlement records after adjustments.

- Selected flow: Paid and retained intermediation for one packaged household detergent sale line
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_sale_close`
- Sources: `ebay-detergent-item`, `ebay-platform-terms`, `ebay-fee-records`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocate_catalogue_work | Listing identity and no-sale activity | Assign dedicated activity using the actual category and revision or pack key. Partition shared catalogue capacity by occupied data over the actual retention period and shared category review by observed task effort. Include attributable unused listings and abandoned attempts in an evidenced pool for the same channel and eligible product family. They contribute zero output. Reconcile eligible, other and residual use to each supplier or site total. | ebay-catalogue, ebay-item-specifics, ghg-product-standard |
| split_case_and_settlement | Shared payment batches and service cases | Record platform case intake and processing linked to the original line. Use actual agent time or measured steps for common support. Allocate one payout event across the original and credited lines it actually serves using an evidenced activity driver. Distinguish merchant, carrier and supplier case work, and reconcile coverage where the purchased service already includes energy or another payment function. | ebay-payment-terms, ebay-paid-balances, ebay-return-cases, ghg-product-standard |
| reconcile_final_line | Cancellation, credit, replacement and retention | Count one original line only after the correct paid retail pack was received and retained and compensation and settlement were reconciled. Exclude unpaid, cancelled, returned, fully refunded, fully fee-reversed or unresolved lines from N. A documented equivalent replacement or partial credit keeps one output only where the original eligible line remains paid, retained and reconciled with earned compensation. Trace chargebacks or late credits to the original line and revise the affected cohort once. | ebay-return-cases, ebay-fee-records, ebay-payment-terms |
| record_finance_separately | Fees and physical inventory | Use actual retail payment, fees, rebates and payout records for commercial closure, accounting for tax and shipping charges separately. Keep prices, fee rates and product quantities out of platform resource allocation. Where necessary use causally measured activity and record any material inability to allocate. Normalize only when N is positive. | ebay-fee-records, ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_sale_close | verify_closeout | Retained reference line | Versioned catalogue and order, dispatch and receipt, case and finance ledgers | Masked party and original line keys, role and dated terms, route, catalogue category, original pack and quantity and revision, domestic dispatch and delivery, paid and retained status, actual fee, credits, payout and cutoff | Join the chosen retail pack from the historical order to domestic delivery and verified buyer receipt and retention. Reconcile the line with cleared payment, attributable compensation and merchant settlement, including eventual adjustments. When a broader agreement supplies compensation, verify its actual paid scope and link included intermediation to the line using commercial records. | Item(s) | Each accepted line and later correction | Cohort and declared receipt, payment and case cutoff | Eligible domestic marketplace channel and actual counterparties | per reference flow | Masked and traceable line-level joins, role, receipt, compensation and reconciled payment and payout evidence |
| cp_catalogue | maintain_pack_listing | Occupied catalogue storage | Provider usage and item revision logs | Catalogue and pack key, revision and date, supplier, region, period, occupied volume and duration, byte convention and service coverage | Reconcile actual occupied storage to the contributing pack and revision records using one identified supplier metric. Partition shared catalogue records and media by evidenced capacity and duration. | GB-month | Each relevant supplier interval | Listing establishment, maintenance and active retention assigned to the cohort | Actual catalogue storage region and account | per reference flow | Supplier activity export, revision linkage and reconciled shared volumes |
| cp_payout | reconcile_sale | Purchased payout transfer | Payment supplier statement and settlement ledger | Masked payout, line and batch keys, actual transfer status, event and period, scope and batched or purchased coverage | Verify supplied transfer events with reconciled merchant settlement. Deduplicate and assign the applicable share of mixed batches using documented activity scope. | Item(s) | Each payout batch | Eligible sales and documented later settlement work | Contracted payout entity and matched merchant settlements | per reference flow | Supplier event definition plus batch totals and payment closure |
| cp_support | verify_closeout | Purchased marketplace support time | Supplier time report and linked cases | Masked case and line, marketplace or merchant role, category, handler time, period, service contract and included functions | Join actual contracted support hours to closed and other attributable cases. Verify platform work, supplier scope and any common resource coverage. | h | Each completed step or evidenced supplier interval | Cohort and traced case activity including later corrections | Actual purchased platform support teams | per reference flow | Time and case records, supplier task boundary and duplicate controls |
| cp_power | verify_closeout | Platform support site electricity | Site and equipment metering with task records | Meter scope, region, voltage and interval, kWh, equipment power and activity time, shared use and service coverage | Use scoped meter and equipment records and cp_work for allocation. Check separate contracted support and supplier boundaries before adding site electricity. | kWh | Each eligible meter interval | Cohort and attributable later case work through cutoff | Actual marketplace support facility | per reference flow | Metered electricity and reconciled allocation with scope match |
| cp_refund | verify_closeout | Separately purchased card refund | Actual processor records and linked adjustments | Masked credit, refund, original payment and order keys, event status, period, covered workflow and supplier | Match contracted refund events to the original line and adjustment. Remove event duplicates and check capture, chargeback and payout coverage for overlap. | Item(s) | Each refund event and relevant retry | Cohort and applicable cutoff | Actual processor and transaction entities | per reference flow | Processor service definition, deduplication and actual reconciliation |
| cp_work | maintain_pack_listing | Catalogue and case effort drivers | Workload, facilities, case and task logs | Masked catalogue and case key, event class, timeframe, site and actor, observed minutes or other activity driver, measured draw and shared resource | Separate catalogue and platform case work from merchant and carrier tasks. Reconcile separately assigned and common work including unsuccessful attempts using the same channel and attributable period. | min | Each observed task or documented sample | Listing and completed or failed transaction periods including traced corrections | Platform and purchased platform support reporting scope | per reference flow | Logs or justified observation, documented attribution and balanced pools |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_retained | retained_detergent_line | Count unique paid and retained eligible single-pack order lines after applying reconcile_final_line and verifying independently evidenced compensation and payout through cutoff. | cp_sale_close | Eligible count N | ebay-detergent-item, ebay-fee-records, ebay-return-cases |
| calc_catalogue | catalogue_storage | Sum attributable occupied GB-month on a consistent provider basis and divide by N. | cp_catalogue, cp_work, N | GB-month per retained sale line | ghg-product-standard |
| calc_payout | merchant_payout_processing | Sum attributable non-overlapping payout event counts or apportioned events and divide by N. | cp_payout, cp_sale_close, N | Payout activity events per retained sale line | ebay-payment-terms, ghg-product-standard |
| calc_support | purchased_case_support | Sum verified purchased attributable platform handling hours and divide by N. | cp_support, cp_work, N | Purchased hours per retained sale line | ghg-product-standard |
| calc_power | support_electricity | Sum dedicated and causally allocated site kWh attributable to platform case work and divide by N. | cp_power, cp_work, N | kWh per retained sale line | ghg-product-standard |
| calc_refund | separately_purchased_refund | Sum separately covered and deduplicated attributable refund events and divide by N. | cp_refund, cp_sale_close, N | Refund processing events per retained sale line | ebay-payment-terms, ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_pack | Pack and parties | Verify the original listing revision and line match the relevant retail pack and household buyer and independent merchant criteria. Retain full participant details only in controlled records. | Masked line and original listing keys, role evidence, actual domestic fulfilment, receipt and retention records |
| quality_close | Settled transaction and exception scope | Require matched order, paid state, attributable marketplace compensation and cleared settlement with actual dispositions of any case or credit. Public buyer feedback alone does not substantiate financial closure. | Reconciled transaction and payment ledger, applicable terms and case links |
| quality_resources | Platform resource representativeness | Preserve actual activity data and region, scope and interval for each material input. Check assigned and residual quantities and whether any supplier covers the same activity. Gaps stay open pending appropriate evidence. | Supplier or meter records, allocation reconciliation, service boundaries and matching upstream inventory |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_pack_line | Goods and legal roles | Require a separate business seller and a domestic UK household buyer, one eligible new ordinary packaged detergent gel unit and confirmed supply under the applicable marketplace terms. Verify the actual ordered variant and exclude principal retail, mixed bundles and specialty products. | unsd-cpc-3, ebay-detergent-item, companies-house-scotvision, ebay-platform-terms |
| validate_paid_retention | Acceptance and closure | Require the original line's cleared payment, verified receipt and retention, earned marketplace compensation and reconciled merchant settlement. Carry traceable case or credit activity with one original line. Exclude unresolved and ineligible lines from N. | ebay-fee-records, ebay-payment-terms, ebay-paid-balances, ebay-return-cases |
| validate_resource_records | Foreground coverage | Require N greater than zero and each numerator matched to actual facility or supplier scope and units. Separate platform services, merchant goods and physical transport. Hold quantitative use if material quantities, allocation or matching exchanges remain unresolved. | ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | background_dataset |
| allowed_use | After scientific review and verified foreground collection, use per retained packaged detergent marketplace line with compatible market, product form, merchant and marketplace roles, channel and closeout. |
| excluded_use | Detergent production or use, retail or physical fulfilment footprints, repackaging, specialty goods or pharmaceuticals, wholesale, or estimates from prices |
| required_metadata | Masked sale and listing identifiers, pack and role evidence, domestic scope, retention and settlement, service dates and resource allocation and coverage |
| required_quality_disclosure | Receipt and closeout completeness, actual supplier activity and custody boundaries, limited estimates and resource and identity gaps |
| update_trigger | Material change to product and pack scope, marketplace term or compensation, geography, support, supplier boundary, case cutoff or activity data |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 451](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=451), goods subclass 35322 p. 172 and online retail subclass 62375 p. 339 | Positive scope of retail intermediation, underlying goods and the class 3532 coverage in the online retail explanatory note |
| ebay-detergent-item | literature | [eBay UK item 127104346660, Item specifics, Seller business information and verified purchase and automated delivery entries in This item feedback](https://www.ebay.co.uk/itm/127104346660) | Actual consumer-side receipt evidence and professional seller context, with historical paid and closure particulars unverified |
| companies-house-scotvision | official_guidance | [Companies House, SCOTVISION LTD, company SC586983, company overview](https://find-and-update.company-information.service.gov.uk/company/SC586983) | Independent company register lookup matching seller disclosure |
| ebay-platform-terms | standard | [eBay UK User Agreement, §2 About eBay, §8 Fees and managed payments provisions](https://www.ebay.co.uk/help/policies/member-behavior-policies/user-agreement?id=4259) | Buyer–merchant sale contract, marketplace roles and separately applicable payment terms |
| ebay-catalogue | handbook | [eBay UK Listing your item with details from our catalogue, using a catalogue match and product information](https://www.ebay.co.uk/help/selling/creating-managing-listings/listings/listing-item-product-details-catalogue?id=4653) | Digital item and retail pack identity, catalogue linkage and possible resource scope |
| ebay-item-specifics | handbook | [eBay UK Seller Centre, Item specifics, definition and priority levels](https://www.ebay.co.uk/sellercentre/listings/item-specifics) | Category-level finding and matching from item attributes |
| ebay-fee-records | handbook | [eBay UK How fees and selling costs are charged, Viewing your fees and selling costs and Your order earnings](https://www.ebay.co.uk/help/selling/fees-selling-costs-charged/fees-selling-costs-charged?id=5297) | Order-linked transaction fee, credit and earnings evidence, with applicable historical terms verified per study |
| ebay-payment-terms | standard | [eBay UK Payments Terms of Use, Payment Entities and Additional Payments Terms for eBay Commerce UK Ltd. §2](https://pages.ebay.co.uk/payment/2.0/terms.html) | Separates merchant settlement, payment processing, refunds and chargebacks, without assigning the version to the historical order |
| ebay-paid-balances | handbook | [eBay UK Getting paid for items you've sold, tracking and timing of payouts](https://www.ebay.co.uk/help/selling/getting-paid/get-paid-managed-payments-seller?id=4814) | Distinguishes sent from cleared merchant payout and references seller-side evidence |
| ebay-return-cases | handbook | [eBay UK How to handle a return request as a seller, merchant action and Ask eBay to step in and help](https://www.ebay.co.uk/help/selling/managing-returns-refunds/handle-return-request-seller?id=4115) | Separation of merchant remedies, platform escalation and documented case disposition |
| ghg-product-standard | standard | [WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Attributable process boundary, measurement evidence and allocation |
