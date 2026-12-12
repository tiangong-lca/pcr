---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-household-appliances-articles-and-equipment
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Online marketplace intermediation for a new wooden household bed frame

## 1. Scope and Applicability

Apply to a remunerated online marketplace sale line for one new, standalone, ordinary wooden household bed frame sold by a legally distinct professional merchant to a consumer for household end use. Verify that the frame is dispatched and delivered domestically on the UK mainland. The consumer has received, accepted and retained the frame through the documented closeout cutoff, and the sale, the platform's attributable remuneration and the merchant settlement have been reconciled. The merchant is responsible for supplying the frame. The marketplace provides the commercial interface and transaction support under the applicable agreements, without taking title as principal.

An actual product-specific record is eBay UK item 204293779699 from Happy Beds. The current listing identifies a new wood frame with no included mattress and a choice of double or king size. Under its “This item” tab, a verified buyer reports receipt of the frame and comments on assembly. The merchant publicly replies. The listing's company number matches the Companies House record for Happy Beds Limited. The merchant's displayed terms address consumer orders and UK mainland service and identify Happy Beds as the seller. eBay's published marketplace and payment terms distinguish the buyer–seller contract and the payment entity's processing and settlement role. Its seller documentation separates transaction fees from sale proceeds. The live listing was revised after the reported purchase. Public records do not establish the historical size or revision, exact delivery destination or date, final retention, individual fee or cleared payout. Apply the agreements and verify actual records for the studied order. A separate Kingfisher FY 2023/24 disclosure reports actual third-party B&Q marketplace bed-frame sales and does not describe this transaction.

CPC 3.0 subclass 85524 covers intermediation of retail household appliances, articles and equipment. The underlying goods in this PCR are ordinary household furniture of group 381. Subclass 62241 describes specialized retail of that household-furniture category and supports the merchandise boundary. The assessed output is the marketplace intermediation of the defined frame, with the merchant's retail service and goods accounted for separately. Exclude mattress or bedroom-set bundles, used or refurbished furniture, trade resale, separately sold assembly and own-inventory platform sales. Exclude furniture manufacture, packaging, warehouse operations and physical outbound and return logistics from the platform inventory.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-household-appliances-articles-and-equipment |
| classification_refs | CPC 3.0 85524 intermediation for retail of household appliances, articles and equipment, narrower route for wooden household bed frames |
| covered_products | One reconciled marketplace sale line for a single new standalone wooden bed frame with domestic UK mainland merchant fulfilment and household buyer acceptance and retention |
| excluded_products | Own-title or direct retail, furniture and related physical goods or fulfilment, mattress bundles, used furniture, trade resale, assembly and separately sold advertisements |
| representative_product | A received and retained new wooden double or king household bed frame, transacted through a paid marketplace listing for an independent professional retailer |
| production_route | Register merchant and version frame listing by size → confirm selected order line → process and reconcile transaction → check merchant fulfilment and buyer retention → close exceptions and fee evidence |
| market_state | Eligible frame received and retained, applicable platform remuneration and merchant proceeds reconciled, and linked exceptions closed |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Facilitate one remunerated sale line for one new standalone wooden household bed frame sold by a professional merchant to a household consumer |
| How much | 1 retained and reconciled marketplace frame sale line |
| How well | Match the selected eligible variant, separate retailer, domestic fulfilment, buyer receipt and retention, attributable earned platform remuneration and cleared merchant settlement |
| How long or cycle | From attributable catalogue and listing work through order handling and reconciled receipt and retention, including platform support and corrections through the documented cutoff |
| reference_flow_link | retained_frame_line |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed and reconciled intermediation of one retained wooden bed frame sale line |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Marketplace and professional merchant roles and applicable dated terms; Household buyer role and verified domestic UK mainland dispatch and delivery; Masked original order and eligible line keys; Listing revision and selected frame size plus condition and mattress exclusion; Buyer receipt and documented retention cutoff; Earned platform service compensation and reconciled merchant settlement with applicable credits; Case and replacement links with unresolved state and cohort dates; Sites and suppliers with workload and allocation coverage |

The native Item(s) conversion factor is 1. Count one eligible original single-frame line. A listing view, revision, carton, partial shipment or replacement part provides no additional output. Document qualifiers in dataset metadata or linked protected records, with personal details and full addresses retained only in controlled source evidence.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_retained_lines | retained_frame_line | Number of items | Item(s) | Verify one eligible original line for one standalone frame using cp_line_close. Use the total eligible line count N as the shared denominator. |
| preserve_units | Inventory rows | Exchange-specific property | Exchange-specific unit | Keep actual activity units, such as outbound GB, vCPU-hour, kWh or purchased processing events, in each numerator and divide by N. Frame dimensions, mass, carton count and payment amounts do not measure marketplace resource use. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Operating marketplace, eligible merchant account and attributable catalogue setup, listing publication or revision |
| starting_condition_role | Start of platform work needed to present and intermediate the qualifying frame line, including allocated reusable listing work |
| product_classification_scope | CPC 3.0 85524 retail intermediation narrowed to the defined standalone new wooden household bed frame channel |
| recursive_input_rule | Recursively model evidenced energy, infrastructure, hardware and contracted marketplace support within non-overlapping boundaries |
| upstream_dataset_requirement | Match actual supplier contract and activity, region, period, unit, technology and coverage. Disclose material proxy and allocation gaps. |
| disclosure | Record parties and title responsibility, applicable scope and case window, listing revision and variant, exclusions and independent merchant work, supplier coverage, overlap and missing resource evidence. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| online_functions | Marketplace delivery | Include attributable merchant onboarding, catalogue and variant maintenance, image serving, search and matching, checkout and payment support, and platform case intake and escalation through agreed closeout. Link work to order and listing versions or evidenced shared pools. | ebay-uk-user-terms, ebay-frame-listing, ebay-seller-returns, ghg-product-standard |
| separate_goods | Product and merchant operations | Separate retailer sourcing, physical goods, stock, packaging, shipment, replacement parts, collection, return, repair, assembly and later use from the marketplace. A platform message or return label is evidence of case handling. Model purchased physical transport separately if provided and never count the carriage both in the case and in the physical supply inventory. | unsd-cpc-3, ebay-frame-listing, ebay-uk-user-terms, ebay-seller-returns |
| handle_frame_case | Dimensions and order issues | Use historical listing and order records for the variant, boxed access constraints where relevant, and correct product delivery. Include attributable platform intake for damage, missing components, size mismatch and returns and record actions by merchant or platform. Record merchant-provided parts and physical redelivery in the goods route. | ebay-frame-listing, ebay-seller-returns, ebay-payment-disputes |
| coverage_and_cutoff | Supplier coverage and observation periods | Verify the fee, payout, refund and dispute observation windows and declare the cutoff. Tie later case work back to the relevant cohort. Screen hosting, assets, site and attributable device energy, transport, waste and direct emissions, and model material distinct exchanges. Verify payment and digital supplier overlap before adding covered components. | ebay-payments-uk, ebay-payment-disputes, ghg-product-standard |

## 6. Process Inventory Structure

The cards give conditional resource definitions for a marketplace's actual operating route. Use supplier and foreground records to establish applicability. Add material uncovered exchanges separately, including actual purchased payouts or off-site support if those purchases fall outside the modeled coverage.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| present_frame | Present merchant and frame variants | required | A professional merchant offers eligible standalone frame variants | Publish and maintain variant and media records | Resources per retained marketplace line |
| transact_line | Arrange checkout and record proceeds | required | The buyer accepts an eligible merchant line and pays | Record settlement and transaction evidence | Resources per retained marketplace line |
| close_line | Confirm retention and resolve cases | required | The accepted line has verified receipt, retention and financial reconciliation | Close cases and count the eligible output | 1 retained and reconciled marketplace line |

### Process: Present merchant and frame variants (`present_frame`)

#### Inputs

##### Product flows

###### Catalogue image delivery (`catalogue_media_transfer`)

Count separately purchased outbound catalogue media transfer for the relevant listings. Resolve shared images and actual delivery bytes by supplier logs without duplicating traffic covered by a hosted application dataset.

- Selected flow: Outbound catalogue image transfer service
- Flow property / unit: Data volume / GB
- Amount rule: Attributable outbound catalogue image data GB divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `ebay-frame-listing`, `ghg-product-standard`

### Process: Arrange checkout and record proceeds (`transact_line`)

#### Inputs

##### Product flows

###### Checkout processing compute (`checkout_compute`)

Include actual hosted checkout computation where purchased. Maintain a consistent supplier usage basis and separate shopping, payment and support workloads only where the service coverage warrants it.

- Selected flow: Hosted virtual compute service for marketplace checkout
- Flow property / unit: Virtual processor time / vCPU-hour
- Amount rule: Attributable hosted checkout vCPU-hour divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_compute`
- Sources: `ghg-product-standard`

###### Card capture processing (`paid_capture`)

Use supplier-reported captured card payment events when covered by the purchase. Keep the actual payment method and batch or shared checkout scope. Record authorization and capture overlap and avoid treating payout as another capture.

- Selected flow: Purchased card payment capture service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable purchased card capture events divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capture`
- Sources: `ebay-payments-uk`, `ghg-product-standard`

### Process: Confirm retention and resolve cases (`close_line`)

#### Inputs

##### Product flows

###### Marketplace support site electricity (`support_site_power`)

Include verified electricity used by marketplace staff to handle attributable enquiries or cases. Use task and equipment use records and distinguish merchant-run support and externally supplied support site electricity.

- Selected flow: Purchased grid electricity at the marketplace support site
- Flow property / unit: Energy / kWh
- Amount rule: Attributable marketplace support site electricity kWh divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support_power`
- Sources: `ebay-seller-returns`, `ghg-product-standard`

###### Separable refund processing (`separate_refund`)

Include verified purchased processing for a refund tied to attributable activity where supplier coverage is separate. Link partial refunds and retries to the original capture and confirm that existing payment services exclude the separately modeled events.

- Selected flow: Purchased card refund processing service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable separately covered card refund events divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refund`
- Sources: `ebay-payments-uk`, `ebay-payment-disputes`, `ghg-product-standard`

#### Outputs

##### Product flows

###### Retained frame-line intermediation (`retained_frame_line`)

Count one eligible single-frame line from matched historical listing, buyer receipt and retention, dispute disposition, earned intermediation remuneration and cleared merchant settlement.

- Selected flow: Completed and reconciled intermediation of one retained wooden bed frame sale line
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_line_close`
- Sources: `ebay-frame-listing`, `ebay-uk-user-terms`, `ebay-fee-ledger`, `ebay-payments-uk`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| attribute_variants | Shared catalogue and failed attempts | Assign dedicated inventory directly by versioned listing, variant or checkout workload. Partition shared images, clicks and listing maintenance using attributable bytes or measured task effort. Include relevant unsuccessful listing and checkout work using an evidenced allocation to the same service, channel and period. Such attempts have zero eligible output. Reconcile eligible, other and unassigned usage to each supplier or facility total. | ebay-frame-listing, ghg-product-standard |
| assign_case_work | Seller, platform and bundled processors | Allocate actual platform intake and coordination using tracked case time and device duty. Separate merchant response and physical fulfilment unless an evidenced shared platform service is explicitly in scope. For purchases shared across checkout lines, identify actual supplier activity and allocate each processing event once using comparable workload or measured steps. Keep capture, payout, refund and dispute steps distinct where separately covered. | ebay-payments-uk, ebay-seller-returns, ebay-payment-disputes, ghg-product-standard |
| retain_once | Corrections, claims and acceptance | Assign a line once to the original accepted and retained frame sale. A refused, returned, cancelled, fully refunded, fully fee-reversed or unresolved line contributes zero. When a documented replacement or partial adjustment preserves the eligible retained line and evidenced earned compensation with applicable settlement, count the original once. Trace returns, refunds and corrections to that line and record late cases once against the originating cohort. | ebay-seller-returns, ebay-payment-disputes, ebay-fee-ledger |
| separate_remuneration | Reconciliation and physical quantities | Use applicable marketplace fees, credits, reimbursements and transaction records to verify compensation and settlement. Use causal metered or activity drivers for environmental attribution. Price, commission percentage, frame mass, dimensions and tax do not allocate resources. If a material pool has no evidenced causal split, report the gap and hold quantitative use. Require N greater than zero. | ebay-fee-ledger, ebay-business-fees, ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_line_close | close_line | Eligible reference output | Versioned listing and order, carrier and buyer confirmation, fee and settlement records | Masked parties and original line key, merchant professional and buyer household roles, applicable terms, domestic scope, listing version and selected size, wood and condition and bundle attributes, dispatch and receipt, retention and cutoff, amount and remuneration basis, seller settlement, related exceptions and replacements | Join the historically selected variant, order line and buyer receipt with reconciled fee and cleared merchant settlement. Verify retention at closeout and any agreed correction. Reconcile eligible charges, credits and sales proceeds to the purchase and payout ledger. For remuneration through a broader two-sided agreement, require actual commercial records identifying the paid intermediation service and linking it to this line. An account fee alone cannot establish eligibility. | Item(s) | Each eligible order line and linked correction | Reporting cohort and declared observation cutoff | Eligible UK mainland channel and settlement entities | per reference flow | Masked join keys, dated receipt and closeout, evidence that platform earns compensation and the professional merchant is principal |
| cp_media | present_frame | Catalogue data transfer | CDN usage and marketplace version/media logs | Supplier region, outbound bytes and GB convention, variant and listing revision, asset key, period, billed scope and coverage | Reconcile actual outbound catalogue images served to the listing version and channel. Partition shared assets through request and transfer logs on the same supplier unit. | GB | Each supplier usage interval | Listing work and merchant order cohort | Actual endpoints, supplier sites and eligible marketplace channel | per reference flow | Provider usage export, version trace and reconciled shared traffic |
| cp_compute | transact_line | Hosted checkout compute | Provider metering, checkout logs and job attributes | Project key, region, instance or service type, vCPU-hour basis, period, eligible process and pool metadata | Trace supplier metered or provisioned vCPU use on one consistent basis to observed checkout workload. Reconcile channel and workload partitions to the supplier pool. | vCPU-hour | Each metered or billed interval | Eligible order cohort including attributable failed or corrective workload | Checkout operator and supplier regions | per reference flow | Provider and workload exports, attribution and coverage reconciliation |
| cp_capture | transact_line | Purchased card payment capture | Processor event records and marketplace line linkage | Masked event, checkout and line keys, payment method, outcome, time, retry or duplicate, bundled scope | Match actual card capture events to the checkout and eligible line. Partition joint activities across lines using evidenced effort or event scope. Verify the purchase definition and other bundled steps. | Item(s) | Each card capture | Cohort and applicable settlement observation | Actual contracting entity and payment service | per reference flow | Processor event definition, deduplication and batch reconciliation |
| cp_support_power | close_line | Marketplace support consumption | Site metering, purchased electricity and activity records | Site meter and region, supply voltage, kWh interval, device draw and use, case work time and scope | Reconcile actual device or site loads and attribute with cp_work. Keep marketplace team consumption disjoint from merchant staff and purchases covering the same physical electricity. | kWh | Each eligible site meter interval | Reporting period and attributable later corrections through cutoff | Actual marketplace support sites | per reference flow | Metered load and cause-based reconciliation to measured total |
| cp_refund | close_line | Purchased refund processing | Processor logs and adjustment ledger | Masked refund, capture and line keys, event status and date, service scope and duplicate, linked claim or return | Match purchased refund processing to the original line and its adjustments. Identify overlaps with other modeled payment coverage and actual processed retries. | Item(s) | Each applicable refund and adjustment | Cohort and declared case closeout | Actual processor scope and marketplace entity | per reference flow | Reconciliation of identified events, final status and purchase boundary |
| cp_work | close_line | Listing and exception workload | Task and case histories, devices and shared provider pool | Masked listing, line and case keys, variant, provider and actor, role, task status and duration, observed workload counter or measured draw | Identify and separate platform intake, merchant fulfilment work, shared listing maintenance and unsupported tasks. Allocate causally supported work to the same service, channel and cohort, and retain distinct records for zero-output cases. | min | Each logged task or representative evidenced sample | Original order period and attributable follow-up | Marketplace and its purchased platform-facing support | per reference flow | Actual activity or supported sampling, assigned and residual pool totals |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_lines | retained_frame_line | Count distinct original eligible single-frame lines after applying retain_once and reconciling delivery, retention, earned remuneration and settlement through the cutoff. | cp_line_close | Eligible count N | ebay-frame-listing, ebay-fee-ledger, ebay-seller-returns |
| calc_media | catalogue_media_transfer | Sum direct and allocated catalogue outbound GB on one verified provider basis and divide by N. | cp_media, cp_work, N | GB per retained frame line | ghg-product-standard |
| calc_compute | checkout_compute | Sum attributable checkout vCPU-hour on one verified basis and divide by N. | cp_compute, cp_work, N | vCPU-hour per retained frame line | ghg-product-standard |
| calc_capture | paid_capture | Sum deduplicated and attributable captured card events with mixed-checkout coverage resolved and divide by N. | cp_capture, cp_line_close, N | Capture events per retained frame line | ebay-payments-uk, ghg-product-standard |
| calc_support | support_site_power | Sum measured or causally partitioned marketplace support electricity and divide by N. | cp_support_power, cp_work, N | kWh per retained frame line | ghg-product-standard |
| calc_refund | separate_refund | Sum separately covered and deduplicated attributable processed refund events and divide by N. | cp_refund, cp_line_close, N | Refund events per retained frame line | ebay-payment-disputes, ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_variant | Domestic purchase and receipts | Check actual order-time listing, size and frame-only condition, household buyer and commercial seller, and confirm domestic receipt and retention. Keep personally identifying information and complete addresses in protected files. | Linked and masked listing and line records, proof of fulfilment and buyer acknowledgement or equivalent verified evidence |
| quality_finance | Remuneration and case status | Verify the applicable agreement, fee scope, gross and net settlement and cleared merchant balance alongside returns, replacements and case disposition. A public review does not supply these records. | Order-linked remuneration and payout records, dates and adjustment ledger |
| quality_resources | Allocation and coverage | Require measured or supplier activity for all material included resources. Reconcile coverage, period, representativeness and shared workload to the supplier or site total. Preserve unresolved quantities or identities as gaps. | Supplier metering, facilities and task logs, documented exclusions and inventory match |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_merchant_frame | Route and eligibility | Confirm a professional merchant’s sale to a household buyer under direct purchase terms. Check the ordered new wooden frame variant, separate furniture and any mattress or assembly, and verify domestic fulfilment and retained status. | unsd-cpc-3, ebay-frame-listing, companies-house-happy-beds, ebay-uk-user-terms |
| validate_retention | Line count and commercial closeout | Link the original line to actual buyer receipt, retention, earned marketplace remuneration, settled merchant funds and closed corrections. Each eligible original line contributes one item. Rejected, reversed or unsettled lines contribute zero and retain attributable work where evidenced. | ebay-fee-ledger, ebay-payments-uk, ebay-seller-returns, ebay-payment-disputes |
| validate_inventory | Foreground and supplier scopes | Require N to be positive, all activity units to match their records, and complete traceable allocation for material sources. Check platform, merchant, carrier and processor separation, and hold quantitative use for unresolved overlap or missing material quantities or exchange identities. | ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | background_dataset |
| allowed_use | After scientific review and foreground verification, use per retained marketplace frame line in comparable domestic business-to-consumer trade with matching operator and merchant roles, digital channel, service scope and closeout basis. |
| excluded_use | Furniture lifecycle footprint, merchant retail, transport, installation or assembly, other goods or sales channels, and price-based impact inference |
| required_metadata | Roles and applicable terms, masked order and listing keys and variant, receipt and retention, compensation and settlement state, cohort and observation cutoff, resource coverage and allocation |
| required_quality_disclosure | Closed case and receipt coverage, unassigned or missing resources, exclusions and upstream non-overlap, data reliability and proxy limits |
| update_trigger | Change to role, product scope or size handling, marketplace channel, payment and settlement terms, supplier coverage or case process, or material correction in order or resource records |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 451](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=451), with group 381 on pp. 187–188 and subclass 62241 on p. 325 | Retail intermediation and household furniture product boundaries |
| ebay-frame-listing | literature | [eBay UK item 204293779699, Item specifics, Seller business information, displayed seller terms §§2–3 and 6 and 11, and This item verified feedback and seller reply](https://www.ebay.co.uk/itm/204293779699) | Listed frame specification and seller terms, actual item-specific buyer receipt account and retailer reply. Public listing revisions and feedback do not establish a particular historical size, payout or closeout. |
| companies-house-happy-beds | official_guidance | [Companies House, Happy Beds Limited, company number 10884409, company overview](https://find-and-update.company-information.service.gov.uk/company/10884409) | Register evidence matching the commercial merchant to the seller disclosure |
| ebay-uk-user-terms | standard | [eBay UK User Agreement, §2 About eBay, §8 Fees, and managed payments and direct sale contract terms](https://www.ebay.co.uk/help/policies/member-behavior-policies/user-agreement?id=4259) | Distinct platform, professional merchant and consumer roles and fee authority |
| ebay-business-fees | handbook | [eBay UK Fees for business sellers, types of fees and Final value fees](https://www.ebay.co.uk/help/selling/selling-fees/store-fees?id=4809) | Published commercial listing and transaction fee categories, with no historical fee assumption |
| ebay-fee-ledger | handbook | [eBay UK How fees and selling costs are charged, Viewing your fees and selling costs and Your order earnings](https://www.ebay.co.uk/help/selling/fees-selling-costs-charged/fees-selling-costs-charged?id=5297) | Per-order charge breakdown and merchant proceeds reconciliation |
| ebay-payments-uk | standard | [eBay UK Payments Terms of Use, Payment Entities and Additional Payments Terms for eBay Commerce UK Ltd. §2](https://pages.ebay.co.uk/payment/2.0/terms.html) | Acquisition and settlement for the payee by the relevant payment entity, separation of refund, chargeback and payout. Verify terms effective at the historical sale. |
| ebay-seller-returns | handbook | [eBay UK How to handle a return request as a seller, seller resolution and Ask eBay to step in and help](https://www.ebay.co.uk/help/selling/managing-returns-refunds/handle-return-request-seller?id=4115) | Distinguish merchant remedy, marketplace case work and returns or adjustment handling |
| ebay-payment-disputes | handbook | [eBay UK Handling payment disputes, evidence for damaged or missing parts cases and outcome sections](https://www.ebay.co.uk/help/selling/getting-paid/handling-payment-disputes?id=4799) | Scope of platform dispute records, merchant resolution evidence, financial holds and reversal |
| kingfisher-marketplace | literature | [Kingfisher FY 2023/24 Final Results, Part 1, p. 22, Marketplace strengthening our 1P business](https://www.kingfisher.com/content/dam/kingfisher/Corporate/Documents/Other/2024/20240325-2023_24-Full-year-results_RNS_PART-1.pdf#page=22) | Separate reported third-party marketplace sales of bed frames in the UK, independently of the eBay case |
| ghg-product-standard | standard | [WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Attributable process boundary, physical evidence collection, subdivision and causal allocation |
