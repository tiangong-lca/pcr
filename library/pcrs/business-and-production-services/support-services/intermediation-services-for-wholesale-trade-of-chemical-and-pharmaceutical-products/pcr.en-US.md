---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-chemical-and-pharmaceutical-products
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Marketplace intermediation for wholesale cases of household laundry detergent

## 1. Scope and Applicability

Apply to an independent B2B digital marketplace that arranges one commission-bearing Canadian domestic wholesale order from one independent brand or authorized wholesale seller to one approved business retailer purchasing for resale. The entire order is for one full trade case of identical, individually packaged bottles of ordinary household liquid laundry detergent, for one receiving location. The eligible platform acts on the seller’s behalf to arrange a direct seller-to-retailer sale without taking inventory title or reselling the case. Require order-level confirmation of the transaction and verified resale purpose. Finishing the service requires final seller acceptance, confirmed receipt and final reconciliation of a positive marketplace commission earned from that seller on the same order. Sources `faire-brand-terms-2026`, `faire-retailer-terms-2026` and `faire-direct-policy`.

CPC 3.0 groups the fee or contract wholesale intermediation of chemical and pharmaceutical products under 8551/85517. The 30 June 2025 explanatory notes give the heading without a subclass-specific description. The goods are detergents and washing preparations in CPC 3.0 subclass 35322 within chemical products division 35. The CPC 2.1 explanation for 61275 includes wholesale agency for goods of class 3532, and UNSD documents the transfer of fee or contract trade intermediation into group 855 in CPC 3.0. Together they support treating this wholesale detergent marketplace service as narrower than 85517. Determine wholesale status from the actual transaction and evidenced resale purpose. CPC 85527 concerns intermediation of retail sales, even where the same detergent is involved. Own-account wholesale of chemical products belongs to class 6107, and operating a stand-alone listing, providing payment processing alone or arranging transport alone is outside the declared service. Sources `unsd-cpc3-notes-2025`, `unsd-cpc3-detergents`, `unsd-cpc21-wholesale-detergents`, `unsd-cpc3-introduction` and `unsd-cpc3-own-account`.

Faire’s first-party guide of 19 October 2026 reports actual liquid-detergent order activity by store type. Its top-brand ranking uses category sales over a trailing 12-month period and is refreshed periodically about every eight weeks. The guide does not provide the order population, country filter or final disposition behind its typical-order figures. The Canadian Faire product page for Guests on Earth Green Hinoki bottled liquid detergent, SKU LDR-GH-FB-W, displays exact-product reviews posted from Canadian locations on 16 and 29 September 2026. Faire’s review policy ties a product review to an order that has been delivered. A separate Canadian retailer, Goodness Me!, lists the same 750 mL bottled product for consumer sale under matching UPC 628693220705. These records corroborate actual delivery and a domestic resale market for the article. They do not link that retailer to a reviewed order or establish actual resale intent, a whole-case quantity, order and terms dates, or a closed positive commission for any reviewed order. One review mentions gifts, which is insufficient to demonstrate resale. Sources `faire-laundry-orders-2026`, `faire-guests-on-earth-sku`, `faire-delivered-order-reviews` and `goodness-me-detergent`.

Use the brand and retailer terms in force for the actual order. The 15 September 2026 US/Canada brand terms distinguish authorization to accept on the seller’s behalf, marketplace commission and payment processing. The historical 5 July 2023 terms expressly describe a temporary title transfer for US-to-US transactions. The Canadian route requires confirmation of direct sale and no platform acquisition of title, excludes the platform’s resale of returned stock and recognizes that eligible Faire Direct orders can bear zero commission. An opening or repeat order is eligible only when the order-level evidence supports its final commission and completion. Sources `faire-brand-terms-2026`, `faire-brand-terms-2023`, `faire-retailer-terms-2026` and `faire-direct-policy`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-chemical-and-pharmaceutical-products |
| classification_refs | CPC 3.0 85517 (narrower scope) |
| covered_products | Commission-bearing digital marketplace intermediation of one Canadian domestic B2B order for one full case of identical prepackaged ordinary household liquid laundry detergent bottles from one independent seller to one approved retailer for resale |
| excluded_products | Consumer or own-use orders, zero-commission routes, intermediary-owned stock, mixed or multi-case orders, industrial detergent, specially controlled or hazardous goods, and pharmaceuticals or medical products, detergent and packaging production, physical fulfillment, stand-alone payment, advertising and logistics services |
| representative_product | Completed marketplace intermediation of one domestic wholesale laundry detergent case order |
| production_route | Verify seller, retailer and listing → match, accept and confirm binding order → follow receipt and exceptions → reconcile seller commission and close |
| market_state | One final seller-accepted order, matched to buyer receipt of the whole case and documented closure with a reconciled positive marketplace commission |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the marketplace intermediation service for one eligible Canadian wholesale transaction between the independent seller and approved business retailer purchasing for resale. |
| How much | One completed wholesale order containing exactly one full seller-defined trade case of one detergent SKU. State actual bottle count, pack format and nominal fill per bottle as case qualifiers. |
| How well | Match seller acceptance, retailer receipt of the full case, resolved exceptions and actual positive seller commission to the same order. Verify direct sale, domestic origin and destination of the transfer, and the retailer’s resale purpose. |
| How long or cycle | Follow one episode from eligible order intake through receipt, final reconciliation and documented close after applicable returns or disputes. Attribute relevant preparatory eligibility and listing work, retries, unsuccessful work and in-scope retention to the service. Use actual timestamps and the governing terms. |
| reference_flow_link | `closed_case_order` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed marketplace intermediation of one domestic wholesale laundry detergent case order |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Channel and governing terms version; independent seller and approved retailer with resale evidence; direct seller-to-retailer sale and marketplace title status; Canadian dispatch and receipt geography; single SKU and case configuration including bottle count and nominal fill; non-identifying order key and final version; order acceptance and receipt through commission reconciliation and closure; cohort selection and reporting interval; actual operator sites with ICT regions and supplier scope; unsuccessful activity and missing coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| closed_order_count | reference product | Number of items | Item(s) | Use cp_order. Count each distinct finally closed, eligible order key once. A case revision, split status message, replacement fulfilling the same obligation or payment retry adds no output. Pending, cancelled, fully refunded, disputed and ineligible orders contribute no reference output. State inventory on a per reference flow basis. |
| electricity_unit | office_electricity; operated_hosting_electricity | Net calorific value | MJ | Convert matched electricity using 1 kWh = 3.6 MJ. Maintain distinct supplier, site, voltage and meter boundaries. |

Bottle count and volume describe case composition. Listings, page views, shipments, cash proceeds, payment events and commissions do not measure the service output.

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One independent eligible seller can supply the listed full case of prepackaged detergent and one approved Canadian business retailer can buy that case for resale, with both dispatch and receipt within Canada. |
| starting_condition_role | The case opens at receipt of an eligible order request. Allocate attributable pre-order seller, retail-account and listing checks supporting this channel, together with order handling through actual closure and applicable operational record retention. |
| product_classification_scope | Independent commission-bearing digital wholesale intermediation of one Canadian domestic full-case detergent order from an independent brand or authorized wholesale seller to a retailer purchasing for resale |
| recursive_input_rule | For attributable purchased digital infrastructure, network or payment processing, model the verified supplier service or its physical inventory once per covered activity and interval. Subdivide disjoint activities where coverage differs. |
| upstream_dataset_requirement | Match resources and purchased services to their actual periods, sites, electricity regions, technologies and supplier interfaces. Document missing or confidential coverage and its effect on completeness. |
| disclosure | Record the actual title and sales roles, ownership and commission evidence, merchant and retailer locations, excluded goods and fulfillment, failed and open work, applicable close and retention periods, resource locations, allocation methods and unresolved layers. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_digital_episode | marketplace service | Include attributable preparation of seller listing and accounts, trade eligibility review, search and routing work attributable to the order channel, seller acceptance, retailer confirmation and order-specific messages, receipt verification, follow-up reviews of exceptions, commission reconciliation and attributable retention. Preserve rejected and reworked attempts with their actual resource use. | faire-brand-terms-2026; faire-retailer-terms-2026; ghg-product-standard-2011 |
| b_goods_and_trade | goods and fulfillment boundary | Seller and retailer records establish the direct wholesale sale and the case receipt. Keep the case, detergent, product and shipment packaging, manufacture, stock handling, delivery and returns carriage, downstream resale, use and end of life outside the service inventory. Include the platform’s order-specific electronic coordination only. Keep stand-alone freight brokerage, advertising, owned-inventory resale and stand-alone financial services out of the foreground. | unsd-cpc3-notes-2025; unsd-cpc3-own-account; faire-brand-terms-2026; ghg-product-standard-2011 |
| b_physical_resources | operator and supplier resources | Inventory attributable office and workstation electricity, application compute and storage including backups and retention, network and data-centre overhead, equipment manufacture and retirement and material ancillary facility or operator activities. Screen actual scope for heating, cooling water, backup generation, refrigerant losses, attributable travel and end-of-life exchanges. Create distinct atomic exchanges for applicable material resources using evidence of their actual operation and responsibility. Record missing material layers explicitly. | ghg-product-standard-2011; gsf-sci-1-1-0 |
| b_supplier_coverage | purchased hosting, network and payment | Match actual outsourced regions, service units, time and coverage for contracted work. Map compute, storage, network, facility electricity and overhead, hardware and end of life, and the included payment-processing operations. Book the contracted stage once as a verified service unit or disaggregate its actual exchanges. Remove duplicate submeter totals, included supplier layers and overlapping service receipts. A platform fee or a payment amount is commercial evidence and supplies no physical quantity. | faire-brand-terms-2026; ghg-product-standard-2011; gsf-sci-1-1-0 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| qualify | Verify trade roles and eligible case | required | Capture account, resale, title, product and case checks and attributable setup | supporting | per reference flow |
| arrange | Arrange binding wholesale case order | required | Link intake, seller acceptance, purchase confirmation and unsuccessful attempts | foreground | per reference flow |
| close | Verify receipt and reconcile commission | required | Link receipt, resolved exceptions, final commission and closure | foreground | per reference flow |
| operate | Account for physical and contracted resources | required | Trace directly measured and shared resources and distinct supplier coverage | supporting | per reference flow |

Document roles, case specification and verified eligibility in `qualify`. Retain binding order and status links in `arrange` and final completion evidence in `close`. These information records support resource attribution. Enter supplier and operating resources once under `operate`. The individual cards illustrate atomic exchanges for the relevant operating modalities. Use separately verified purchased-service exchanges or provider physical exchanges in their actual units. Treat an unknown resource as incomplete until absence, disaggregation or suitable coverage is evidenced.

### Process: Verify trade roles and eligible case (`qualify`)

#### Inputs

##### Product flows

Account eligibility, resale evidence and the listing’s case configuration are informational records. Use preparation and checking time or work tags to assign attributable operating resources.

### Process: Arrange binding wholesale case order (`arrange`)

#### Outputs

##### Product flows

Retain the order status and seller acceptance as intermediate evidence. Relate updates and retries to the same episode and pass the final terms and order status to closure.

### Process: Verify receipt and reconcile commission (`close`)

#### Outputs

##### Product flows

###### Completed wholesale case intermediation service (`closed_case_order`)

The final service is delivered when one eligible order has been accepted, received and closed with the positive seller commission reconciled. Link all qualifying records to one final order key under cp_order.

- Selected flow: Completed marketplace intermediation of one domestic wholesale laundry detergent case order
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_order`
- Sources: `faire-brand-terms-2026`; `faire-direct-policy`
- Range: Defined count of one service per qualifying closed order
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `faire-brand-terms-2026`; `faire-direct-policy`

### Process: Account for physical and contracted resources (`operate`)

#### Inputs

##### Product flows

###### Metered operator office electricity (`office_electricity`)

Use each separately matched electricity interface for operator workstations and attributable office common loads. Verify site, period, voltage and supply. Exclude separately metered application hosting from the office meter pool.

- Selected flow: Office electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable office electricity in MJ per reference flow from cp_office.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office`
- Sources: `ghg-product-standard-2011`

###### Electricity for disaggregated application hosting (`operated_hosting_electricity`)

Apply where physical hosting electricity is measured or separately reported and the same load is outside any linked bundled supplier inventory. Reconcile ICT load with site overhead, including shared or reserved capacity.

- Selected flow: Application hosting facility electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable hosting electricity in MJ per reference flow from cp_host.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_host`
- Sources: `ghg-product-standard-2011`; `gsf-sci-1-1-0`

###### Attributable manufacture of an operator laptop (`operator_laptop`)

Apply where an operator laptop serves the relevant work. Identify the actual device configuration, its supported native flow and lifetime utilization. Check that the applicable upstream dataset does not already attribute the same hardware for the same activity.

- Selected flow: Laptop computer
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attribute configured laptop mass in kg per reference flow from cp_assets using its evidenced lifetime work share.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ghg-product-standard-2011`; `gsf-sci-1-1-0`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_physical_drivers | operating resources and purchased services | Assign directly separable amounts to their matched activities. Split shared site and interval pools using evidenced drivers such as workstation time weighted by measured power, utilized and reserved compute, storage capacity-time, attributable network use or actual provider activities. Reconcile idle, overhead and residual shares across all beneficiaries. Describe uncertainty and sensitivity where a material driver is estimated. | ghg-product-standard-2011; gsf-sci-1-1-0 |
| a_attempts_and_cohort | order cohort and unsuccessful work | Select eligible requests by initial intake date and follow that cohort to disposition. Attach eligible failed, reversed or reworked case activities and pre-order support to that cohort without additional outputs. Allocate shared marketplace and other-channel work with evidenced activity drivers. Open or unmatched work that materially affects the cohort requires explicit incomplete coverage and follow-up. | faire-brand-terms-2026; faire-direct-policy; ghg-product-standard-2011 |
| a_commercial_evidence | charges and case contents | Commission establishes the eligible service relationship. Exclude gross goods value, taxes, rebates, payouts, refunds, payment processing fees and detergent amounts from physical inventory quantities and allocation shares. The case is the object of trade. Credit no detergent, resale, packaging or transport avoidance to the platform. | faire-brand-terms-2026; ghg-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | close | closed_case_order | trade-eligibility, order, receipt and commission state records | non-identifying case key and final version; business roles, resale flag and supporting evidence class; governing terms and title chain; dispatch and receipt countries; product and case configuration; acceptance, quantities received, exception state, order-level positive commission flag, reconciliation and close times | Compare the order event history with the terms, seller acceptance, matched receipt and final seller-side settlement and adjustment records. Keep rejected, cancelled, returned, revised and open cases in the audit cohort. Verify commission separately from processing fees. Publish only redacted or aggregated evidence without personal or payment identifiers. | Item(s) | every episode and material change | first eligible intake in observation window through actual close, with attributable preparation and retention | seller, retailer and order interfaces for Canadian domestic cases | per reference flow | redacted proof of resale, case specification, binding acceptance, receipt, final commission reconciliation and status history |
| cp_office | operate | office_electricity | office electricity meters and attributed work logs | site, supply voltage and source, period and kWh, meter scope, attributable device or activity times and common load drivers | Reconcile meters, work tags and any submeter or common-load overlap before allocating. Observe unsuccessful and support activities in the same period and resource pools. | kWh | each meter and linked activity interval | matched work intervals including preparation and closure | actual office and meter sites | per reference flow | meter records, disjoint supply boundaries and reconciled usage |
| cp_host | operate | operated_hosting_electricity | application meters, hosting workload and facility records | hosting or supplier region, time and kWh, compute utilization and reservation, storage and backups, network and facility scope, overhead measurement | Align actual workload and power evidence. Where electricity is ICT-only, add separately substantiated facility overhead once with a matched facility and period. Reconcile meters with overlapping provider layers. | kWh | each meter, capacity and workload interval | attributable application use, reservations and retention | actual computing and facility regions | per reference flow | electricity or supplier physical record, coverage matrix and allocation evidence |
| cp_assets | operate | operator_laptop | operator laptop configuration and use record | actual configuration and bare device mass, site, service lifetime, useful and reserved use and matched beneficiaries | Verify device mass from configuration record or direct measurement. Allocate upstream manufacture over evidenced service lifetime usage and screen separate retirement stages. | kg | each device change and relevant usage interval | measured or justified lifetime and attributable work interval | actual device and operation sites | per reference flow | equipment record, mass evidence, allocation and supplier coverage |
| cp_purchased | operate | purchased hosting, network and payment processing | supplier coverage and delivered service or physical inventory | provider role and actual region, native contract and physical units, time, covered service actions and workload, retries, documented physical layers and overlap | Cross-check supplier contract, evidence of received work and actual usage. Screen covered versus additional physical exchanges. Add each matched service or disaggregated atomic exchange in its verified unit. Use aggregated supplier activity without payment identifiers. | verified supplier or exchange unit | each provider reporting interval and linked episode | affected processing, computing and retention intervals | actual supplier facilities and regions | per reference flow | supplier activity and coverage record, redacted contract scope and duplicate-exchange reconciliation |
| cp_ancillary | operate | applicable ancillary operation and asset retirement | site or activity record for a distinct physical exchange | actual source, activity and period, measured unit and quantity, operator responsibility, verified overlap and destination where relevant | Screen for presence in actual site, assets and activity records. Collect and represent each material applicable exchange separately. Document verified absence and unresolved gaps. | verified exchange unit | by activity or measured interval | attributable site operation, travel or equipment retirement | actual activity geography | per reference flow | site, asset or activity record and documented supplier scope |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| pool_attribution | shared inventory | For each compatible exchange pool and interval, subtract direct assignments first. Multiply the residual by the cohort’s evidenced activity driver divided by the driver total for all affected users. Add the eligible direct quantity once. Retain explicit residual and unmet scope until reconciliation. | cp_order; cp_office; cp_host; cp_assets; cp_purchased; cp_ancillary | attributable quantities by exchange, site and cohort | ghg-product-standard-2011; gsf-sci-1-1-0 |
| electrical_quantity | office_electricity; operated_hosting_electricity | Multiply attributable electricity in kWh by 3.6 MJ/kWh. For hosting, add confirmed infrastructure overhead once if absent from the applicable meter boundary. | cp_office; cp_host | attributed MJ by supply interface for cohort normalization | gsf-sci-1-1-0 |
| asset_share | operator_laptop | Multiply the verified configured device mass by the evidenced share of lifetime device use attributable to the eligible cohort. Reconcile shared use and existing asset coverage before including the upstream exchange. | cp_assets | attributed kg for cohort normalization | ghg-product-standard-2011; gsf-sci-1-1-0 |
| case_order_normalization | all inventory rows | Sum attributable amounts for each exchange over the same eligible intake cohort, including failed, reversed and revised episodes and relevant closure and retention work. Divide each sum by the positive count of distinct eligible finally closed orders in that cohort once. An empty denominator or materially unresolved outcome or resource coverage prevents a complete inventory. | cp_order; cp_office; cp_host; cp_assets; cp_purchased; cp_ancillary | native exchange quantity per reference flow | faire-brand-terms-2026; ghg-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_order_evidence | closed_case_order | Use same-case private verification records for wholesale resale, single-case completion, title and positive commission. Release aggregate evidence and disclosure only. | cp_order |
| dq_coverage | operating inventory | Disclose actual sites, supplier boundaries and regions, observation cohort counts and exceptions, and measured, supplier-backed, modelled, missing and screened-out resource layers. Document materiality and quantify uncertainty where supported. | cp_order; cp_office; cp_host; cp_assets; cp_purchased; cp_ancillary |
| dq_no_default | initial inventory | Establish physical quantities with matched records and documented drivers. Public product volumes, order statistics, commercial values and reviews may support context without establishing foreground quantities or ranges. | cp_order; cp_office; cp_host; cp_assets; cp_purchased; cp_ancillary |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_wholesale_scope | episode eligibility | Verify Canadian domestic business roles, evidenced resale, one homogeneous eligible case, direct sale and the platform’s independent role. Reject own-use, consumer, mixed and multi-case, unverified-title, platform-stock and zero-commission cases. | unsd-cpc3-notes-2025; unsd-cpc21-wholesale-detergents; faire-brand-terms-2026; faire-direct-policy |
| v_unique_close | reference output | Reconcile final acceptance, whole-case receipt and final positive marketplace commission against the same key and period. A payout or processing fee alone does not demonstrate commission. Resolve returns and exceptions before recognizing output, and match a replacement to its original order. | faire-brand-terms-2026; faire-retailer-terms-2026; faire-direct-policy |
| v_physical_coverage | foreground inventory | Match measured, allocated and purchased quantities to the same denominator cohort. Verify sites, supplier coverage, driver totals, unit conversions and non-overlapping exchange boundaries. Mark unresolved material physical activity or cohort coverage incomplete. | ghg-product-standard-2011; gsf-sci-1-1-0 |
| v_separate_goods | boundary and use | Keep detergent and packaging supply, physical logistics, retail operations and end use outside the intermediation dataset. Treat physical case quantities, fees, and transaction-related evidence as qualifiers or records for this service. | faire-brand-terms-2026; ghg-product-standard-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use one qualified closed-order platform service in a matched wholesale system. Model the supplied goods, fulfillment and any stand-alone service separately. |
| allowed_use | Comparison or linking where the defined service function, case configuration, cohort rules, commission criteria and provider resource boundaries are comparable |
| excluded_use | General CPC 85517 benchmark, consumer marketplace or financial service proxy, own-account wholesale, logistics or detergent supply inventory, or a claim of avoided goods emissions |
| required_metadata | Reference configuration and evidence gate, domestic resale role and terms, commission and close verification, case and cohort counts, observation period, operator and supplier geography, included physical activities and matching logic |
| required_quality_disclosure | Non-identifying evidence scope, accepted and unsuccessful case counts, unresolved and excluded work, provider overlap, actual physical data coverage, allocation and uncertainty |
| update_trigger | Change in purchase or title terms, commission or Direct rules, buyer resale verification, case profile, operating technology or supplier regions, cohort treatments or material data quality |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, printed pp. 450–451; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=450 | Wholesale 8551/85517 and retail 8552/85527 hierarchy and heading-only subclass note |
| unsd-cpc3-detergents | official_guidance | UNSD, CPC 3.0 class 3532, division 35 and subclass 35322 hierarchy; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/3532 | Chemical product family for ordinary liquid laundry detergent |
| unsd-cpc21-wholesale-detergents | official_guidance | UNSD, CPC 2.1 subclass 61275 and Explanatory note; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/1074/61275 | Historical explanation explicitly covers fee or contract wholesale of goods of class 3532 |
| unsd-cpc3-introduction | official_guidance | UNSD, Introduction to the Central Product Classification Version 3, PDF p. 46; https://unstats.un.org/UNSDWebsite/statcom/session_56/documents/BG-3o-Introduction_to_the_Central_Product_Classification_Version3-E.pdf#page=46 | Transfer of the former fee or contract trade categories into the goods-intermediation group |
| unsd-cpc3-own-account | official_guidance | UNSD, CPC 3.0 group 610, breakdown and Explanatory note; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/610 | Distinguishes own-account wholesale including 6107 from 8551 |
| faire-brand-terms-2026 | standard | Faire Wholesale, Inc., Brand Terms of Service for US/Canada, effective 15 September 2026, §§2–4, 8–11 and 19; https://www.faire.com/support/articles/18525420655003 | Seller, case catalogue and agency roles, order acceptance, commission, payment handling, fulfillment, returns and Direct. Verify governing version for each order. |
| faire-brand-terms-2023 | standard | Faire Wholesale, Inc., Brand Terms of Service, effective 5 July 2023, §§8–9 and 19; https://cdn.faire.com/Brand-TOS-July-5-2023-English-version-2.pdf | Historical US-to-US flash-title exception, marketplace fees and qualified Direct. No inference of the terms for a specific reviewed order. |
| faire-retailer-terms-2026 | standard | Faire Wholesale, Inc., Retailer Terms of Service for US/Canada, updated 15 April 2026, definitions and scope of purchase, order and returns provisions; https://www.faire.com/support/articles/18525251461915 | Approved business buyer, distinction between resale and own use, and confirmation or return conditions |
| faire-direct-policy | handbook | Faire Help Center, Faire Direct commission policy, What is the Faire Direct policy? and Commission change requests, accessed 3 December 2026; https://www.faire.com/support/articles/360031800672 | Conditions for zero commission, date dependence and retrospective adjustment. Actual seller commission must be verified. |
| faire-laundry-orders-2026 | handbook | Faire, How to buy wholesale laundry supplies: Trends, top brands & retailer insights, 19 October 2026, Who’s buying and Top wholesale laundry supplies brands sections; https://www.faire.com/hub/home-decor/household-supplies-diy/laundry/buying-guide-trends | Observed liquid-detergent order activity by retailer type and sales-based placement. Aggregate figures do not prove an eligible closed case order or supply physical resource data. |
| faire-guests-on-earth-sku | dataset | Faire Canada, Guests on Earth Green Hinoki liquid laundry detergent, LDR-GH-FB-W, UPC 628693220705, Details and Product reviews, exact-product entries dated 16 and 29 September 2026; https://www.faire.com/en-ca/product/p_tch9pectbg | Identifies the packaged liquid product and corroborates delivery to Canadian product reviewers. No case size, resale flag, governing order date or commission reconciliation is public. |
| faire-delivered-order-reviews | handbook | Faire Help Center, Can I leave a review for a brand?, How do I leave a review?, accessed 3 December 2026; https://www.faire.com/support/articles/360030642212 | Product review is submitted from an order item once the order has been delivered |
| goodness-me-detergent | dataset | Goodness Me!, Guests on Earth Green Hinoki laundry detergent 750 mL retail listing with UPC 628693220705 and Ontario store availability, accessed 3 December 2026; https://goodnessme.ca/collections/laundry/products/guests-on-earth-laundry-detergent-green-hinoki-750-ml | Independent evidence of the SKU’s Canadian resale market, with no evidence of that merchant’s wholesale purchase route |
| ghg-product-standard-2011 | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9; https://ghgprotocol.org/product-standard | Boundary, attributable inventory, evidence and allocation principles |
| gsf-sci-1-1-0 | standard | Green Software Foundation, Software Carbon Intensity Specification v1.1.0, Software boundary, Energy and Embodied emissions; https://sci.greensoftware.foundation/ | Computing capacity, actual energy, hardware attribution and facility coverage for inventory development |
