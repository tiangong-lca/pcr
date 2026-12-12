---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-miscellaneous-consumer-goods
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Online wholesale intermediation for tabletop games

## 1. Scope and Applicability

Apply to one commission-bearing website marketplace order of finished physical board or card games from one business seller to one independent business retailer in the European Union for consumer resale. Include only orders acquired through the marketplace itself, with delegated order acceptance and payment administration, a direct seller-to-retailer sales contract and title transfer, documented receipt, completed settlement and a positive marketplace commission retained against that order. Multiple eligible game stock-keeping units can share the same order if every line qualifies. A business account alone cannot prove resale. Sources `faire-eu-brand`, `faire-eu-retailer` and `faire-eu-payout`.

CPC 3.0 subclass 85515 sits under class 8551 for wholesale intermediation. The 30 June 2025 explanatory notes give the subclass heading on p. 450 without item-level definitions. This method covers a narrower subset of 85515. Exclude household appliances, articles and equipment (85514), household purchases and other end-consumer trade intermediation (class 8552), direct orders routed into the site by the seller, mixed merchandise baskets, purchases for the buyer's own use, digital game licences, title-taking by the platform, warehousing, physical returns, shipping and stand-alone advertising or payment services. Sources `unsd-cpc3-games-2025`, `faire-eu-brand` and `faire-eu-retailer`.

Oh Happy Games SASU is a French publisher and seller of tabletop games. A 17 August 2026 buyer review on its Faire B2B store from Xinzo de Limia, Spain reports timely shipment, good packing and stock turnover, under a purchased-product entry. On the product page for El Embustero (SKU EMBUSTERO_ES), a physical Spanish-language tabletop card game, the same buyer reports stock turnover in the product review displayed on 18 August 2026. The platform ties reviews to an order. These records document a cross-border goods order and support resale use, with review dates recorded as displayed. The published EU terms dated 15 April 2026 describe an agency and settlement route for these markets. The public review supplies no order date, invoice, full basket, channel attribution, retained commission, controlling order terms, closure record or operating quantities. Verify all those fields on the actual case. Sources `ohg-legal`, `faire-ohg-order`, `faire-embustero-order`, `faire-order-reviews` and `faire-eu-brand`.

The January 2024 Toysmith interview reports wholesale ordering and marketplace discovery in aggregate. The 5 July 2023 USA/Canada brand terms expressly pass title through Faire for orders between a US seller and a US retailer. An aggregate discovery rate or the existence of a marketplace order cannot establish direct title, seller-independent sourcing or retained commission for an individual case. Source `faire-toysmith` and `faire-us-2023`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-miscellaneous-consumer-goods |
| classification_refs | CPC 3.0 85515 (narrower scope) |
| covered_products | Commission-bearing website intermediation of one EU wholesale order solely for finished physical board or card games bought by an independent retailer for consumer resale |
| excluded_products | Seller-sourced direct channel, mixed goods, own-use orders, end-consumer sales, downloadable games, platform title-taking and own-account resale, separately supplied advertising, payment, fulfilment and transport |
| representative_product | Completed online wholesale intermediation order for tabletop games |
| production_route | Verify seller and retailer and list goods → marketplace discovery and accepted order → reconcile receipt, payment, seller payout, commission and case closure |
| market_state | One eligible, received and settled wholesale order with a retained marketplace commission and evidenced closure of adjustments and disputes |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the intermediation service that arranges and closes an eligible direct wholesale sale of tabletop games between the seller and the retailer. |
| How much | One completed eligible order. Record the final game lines and counts as qualifiers. |
| How well | Match delegated acceptance, buyer resale purpose, the principal and direct title chain, receipt, buyer payment, seller payout, positive retained marketplace commission and final dispute and adjustment status to the same order. |
| How long or cycle | Follow the order from attributable marketplace matching through receipt and final settlement and dispute closure. Assign eligible preparatory, failed, retry and retention work using the documented collection cohort and record operating intervals. |
| reference_flow_link | `completed_order` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed online wholesale intermediation order for tabletop games |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Redacted order and participant identifiers; buyer and seller countries and roles; verified resale purpose; marketplace and order channel; controlling terms version and platform authority; goods title and custody; final game lines and counts; acceptance; receipt; buyer payment; seller payout; retained commission and exception closure; cohort and retention dates; operator and supplier geography and inventory coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_orders | reference product | Number of items | item | Count each eligible final closed order key once using cp_order. Separate orders from stock counts, revisions, payments and shipments. Count cancelled, fully reversed, ineligible or unclosed orders as zero accepted output. Use the same per reference flow basis for all inventory. |
| electricity_unit | office_electricity; hosting_electricity | Net calorific value | MJ | Convert metered electricity at 1 kWh = 3.6 MJ. Preserve site, supply technology, voltage, meter boundary and period. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A verified business seller offers identified physical tabletop games available for resale and a verified independent retailer is eligible to purchase through the marketplace. |
| starting_condition_role | The order episode begins with traceable eligible matching work. Attribute prior seller onboarding, retailer verification and eligible catalogue maintenance that supported this episode using the actual resource pools. |
| product_classification_scope | Delegated website marketplace intermediation of an EU seller-to-retailer wholesale order solely for physical board or card games for consumer resale, with direct title transfer and retained marketplace commission. |
| recursive_input_rule | Link an independently purchased input only once, as a boundary-matched supplier service or as disaggregated physical inventory. Identify subcontracted intermediation separately and reject cyclic references or supplier overlaps. |
| upstream_dataset_requirement | Match supplier and operator electricity, equipment and service records to actual resource, geography, technology and period. Verify which ICT, site energy, hardware and payment activities a purchased service already covers. |
| disclosure | Declare channel, contracting parties and responsibilities, buyer and seller markets, actual resource and supplier regions, order and cohort dates, case exceptions, missing layers and any separable logistics, retention or ancillary operations. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_marketplace | matching and order administration | Include attributable seller, retailer and listing checks, search and matching, order acceptance and change handling, receipt confirmation, interaction with payment and exception staff, commission/payout reconciliation and attributable record retention. Segregate marketplace-acquired activity from seller-sourced links and independent advertising. | faire-eu-brand; faire-eu-retailer; ghg-product-2011 |
| b_close | underlying goods and exceptions | Include order-related administrative work for shortages, disputes, partial adjustments and reversals. If any initial sale or return transfers title to the platform, exclude that case from this route and segregate its work when separable. Include qualifying partial adjustments only where retained game sales meet every gate and the adjusted commission is positive. Goods production, storage, fulfilment, packaging, freight and return movement remain in their own systems. | faire-eu-brand; faire-eu-retailer; faire-us-2023 |
| b_resources | marketplace support | Include attributable site electricity, hosted application compute, search/indexing, storage and backups, network, office and server equipment life-cycle inputs and payment processing when material. Screen actual site heat, cooling water, backup fuel, refrigerant losses, device retirement and work travel by resource. Record each applicable exchange separately and document missing layers and boundaries. | gsf-sci-1-1-0; ghg-product-2011; faire-eu-payout |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| qualify | Verify seller, retailer and game catalogue | required | Attribute eligible onboarding and listing work to all beneficiaries of those pools | supporting | per reference flow |
| match | Match and accept the eligible wholesale order | required | Trace marketplace acquisition, accepted lines, changes and exceptions by order key | foreground | per reference flow |
| close | Reconcile receipt, payment and retained marketplace commission | required | Require a final settlement, receipt and closure record for the accepted output | foreground | per reference flow |
| operate | Operate marketplace infrastructure and supplier interfaces | required | Record measured and supplier-supported activity and reconcile their coverage | supporting | per reference flow |

### Process: Verify seller, retailer and game catalogue (`qualify`)

Record seller approval, retailer eligibility, resale evidence and game-stock listing changes with attributable work keys. Keep unsuccessful onboarding and listings in the resource pool they actually serve. Record the physical or purchased exchanges under `operate` once.

### Process: Match and accept the eligible wholesale order (`match`)

Retain marketplace-origin events, accepted order versions and actor authority. Link search and order-work events through the same case. Retain failed and abandoned matching attempts under a work key even if no order key is issued. A click or invoice alone produces no reference output.

### Process: Reconcile receipt, payment and retained marketplace commission (`close`)

#### Outputs

##### Product flows

###### Completed online wholesale intermediation order for tabletop games (`completed_order`)

Close the service on matched receipt evidence and reconciled payment, seller payout and retained commission after resolving any adjustments or disputes required by the declared case boundary.

- Selected flow: Completed online wholesale intermediation order for tabletop games
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_order`
- Sources: `faire-eu-brand`; `faire-eu-retailer`; `faire-ohg-order`; `faire-embustero-order`; `faire-order-reviews`

### Process: Operate marketplace infrastructure and supplier interfaces (`operate`)

#### Inputs

##### Product flows

###### Marketplace operator office electricity (`office_electricity`)

Use only for the actual premises serving the eligible activity. Include the attributable share of workstation and common loads within the meter boundary. Match the supply interface before assigning a native exchange.

- Selected flow: Office electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable office electricity in MJ per reference flow from cp_electricity.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity`
- Sources: `ghg-product-2011`

###### Order platform hosting electricity (`hosting_electricity`)

Use for a verified electricity interface serving search, orders, messaging and retention. Disaggregate separately measured energy or substantiated supplier energy for these workloads. Account for facility overhead once. Screen any purchased hosting inventory for overlap.

- Selected flow: Hosting facility electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable hosting electricity in MJ per reference flow from cp_electricity.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity`
- Sources: `gsf-sci-1-1-0`; `ghg-product-2011`

###### Purchased marketplace application hosting (`hosting_service`)

Use this row only where the contracted provider delivers a defined, count-based managed hosting unit. Verify the supplier's delivery unit and physical boundary, including the coverage of compute, storage and networking. If the unit differs, record the actual exchange and unit or its substantiated physical disaggregation.

- Selected flow: Managed marketplace application hosting service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable delivered hosting service units per reference flow from cp_supplier.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `gsf-sci-1-1-0`; `ghg-product-2011`

###### Purchased electronic payment processing (`payment_service`)

Use for an identified processor furnishing count-based processing and settlement to the marketplace. Reconcile the provider's action definitions, retries and refunds before recording delivered units. If it supplies a different unit, use the verified exchange and unit or its substantiated physical disaggregation.

- Selected flow: Electronic order payment processing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable delivered payment processing units per reference flow from cp_supplier.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `faire-eu-payout`; `ghg-product-2011`

###### Manufacture of operator laptop computer (`laptop_manufacture`)

Apply where an operator-owned laptop serves the eligible activity. Select the actual configuration and record its lifetime manufacturing share. Use a supplier service inventory once where it already contains the attributable device.

- Selected flow: Portable laptop computer
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable configured net device mass in kg per reference flow from cp_asset.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `gsf-sci-1-1-0`; `ghg-product-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct_then_share | digital and site resources | Assign directly metered or identified units first. Split remaining loads by causal usage, such as measured or power-weighted staff device time, compute capacity-time, storage capacity-time or processor units, using totals for all users of the same pool and interval. Account for idle and reserved capacity and disclose unexplained residuals. Segregate separate advertising, direct orders and logistics before calculating the marketplace share. | ghg-product-2011; gsf-sci-1-1-0 |
| a_failures | order cohorts | Apply the same initial eligibility and reporting window to completed and failed marketplace cases. Keep eligible retry, cancellation and reversal work in the numerator. Treat permanently ineligible channel/title work separately using the underlying activity evidence. Follow pending cases to disposition or mark the cohort incomplete. One order yields at most one output. | faire-eu-brand; ghg-product-2011 |
| a_no_monetary_flow | trade money and product ownership | Keep goods prices, commission, rebates, tax, freight reimbursements, credit and payouts in accounting and eligibility records. Resource attribution uses physical evidence. A completed intermediation order yields no game, shipping, credit or avoided-freight co-product. | faire-eu-brand; faire-eu-retailer; ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | close | completed_order | order and linked participant, receipt and settlement records | case and participant keys, failed-attempt work keys, countries, approval and resale evidence, governing terms, purchase and title chain, source channel and event time, final order and game lines, receipt, payer and seller payout entries, commission adjustment and closing status | Join marketplace acquisition, accepted order versions, retailer receipt and finance records by order key. Match the final adjusted commission, buyer payment and seller payout to that order. Identify marketplace commission separately from processor and payout fees even when the ledger books them together. Keep failed and superseded events with their work keys. Use restricted raw records and a redacted audit extract. | item | each order event | cohort by first traceable eligible matching or order initiation, followed through final disposition | EU marketplace, eligible parties and finance interfaces | per reference flow | transaction-specific agreement, status trail, receipt, ledger and remittance evidence |
| cp_electricity | operate | office_electricity; hosting_electricity | meter and operational workload records | meter ID, kWh, dates, actual site and supply, operator work tags, lease and shared load boundary, tagged host tasks, reservation, storage and overhead | Reconcile site and host meter readings or evidenced supplier disaggregation to usage over the same intervals. Count meter overlap and supplier coverage once. Apply the measured facility-to-ICT energy ratio only to separately metered ICT when overhead is absent from the recorded quantity. Preserve absolute loads and attributable shares. | kWh | each metered and matching work interval | all workload intervals serving the cohort including backups and attributable retention | actual office and hosting regions and supply interfaces | per reference flow | calibrated meter or matched supplier record, workload trace and residual accounting |
| cp_supplier | operate | hosting_service; payment_service | supplier service records | contractual unit and region, delivered units and period by action, case or workload keys, retries, refund or payout actions, provider coverage and exclusions | Reconcile delivery records and measured activity by supplier with its inventory coverage. Separate electronic authorizations, captures, refunds and payouts according to provider units and retain native definitions. Verify retail payment and brand payout links separately. | item | each delivered service event or interval | supplier intervals for the same cohort including retries and closure | contracted supplier operations and locations | per reference flow | service agreement, usage export and physical boundary reconciliation |
| cp_asset | operate | laptop_manufacture | equipment and utilization records | asset type, net kg, actual or justified life, workload records, use and reserve shares by beneficiary | Verify hardware and net configured mass from equipment records or weighing. Trace lifetime shares with device-use and availability records. Screen owned or purchased server and network assets and use separate exchange rows when material. | kg | each equipment or use change | documented useful life and relevant cohort workload intervals | actual operator premises and equipment | per reference flow | equipment records, confirmed net mass and life/share reconciliation |
| cp_ancillary | operate | separately screened material exchanges | premises, facilities, equipment retirement, carrier and connectivity records | exchange and unit, date, site, supplier, resource use, route and work keys, coverage and transport purpose | Screen each actual activity and separate supply or waste type. Verify material quantities from site or supplier records and add atomic exchanges for applicable uncovered components. Record known absences and disclose unverified omissions. | matched exchange unit | each measured interval or event | actual operations serving the same cohort and retention share | actual source, destination or facility | per reference flow | activity, invoice and coverage reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_pool_share | shared support exchanges | After direct assignment, multiply each compatible residual resource pool by the eligible driver divided by the corresponding total driver. Include documented idle/reserve allocation, reconcile the sum with the original pool, then add direct quantities once. Keep unresolved material residuals visible. | cp_order; cp_electricity; cp_supplier; cp_asset; cp_ancillary | quantity by exchange and cohort | ghg-product-2011; gsf-sci-1-1-0 |
| calc_energy | office_electricity; hosting_electricity | Multiply attributable kWh by 3.6 MJ/kWh. If operator ICT electricity excludes facility overhead, apply verified same-site and interval overhead once before conversion. Missing meter geography, boundary or material load prevents a complete result. | cp_electricity | MJ after order normalization | gsf-sci-1-1-0 |
| calc_asset | laptop_manufacture | Multiply net configured laptop mass by the cohort's evidenced fraction of the actual or documented projected lifetime allocation pool. Apply the manufacture share once. | cp_asset | kg after order normalization | gsf-sci-1-1-0 |
| calc_order_normalization | all inventory rows | Sum each resource separately for the selected cohort, including qualifying failed attempts. Divide by the positive number of distinct completed eligible order keys in that cohort. An empty denominator or an unresolved material resource or order population yields no complete dataset. | cp_order; cp_electricity; cp_supplier; cp_asset; cp_ancillary | native exchange amount per reference flow | faire-eu-brand; ghg-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_route | completed_order | Confirm that the actual buyer bought for resale, the basket holds only eligible games, the platform acted as agent, and the order originated on the marketplace. Confirm the positive commission settled under the controlling agreement. | cp_order |
| dq_cohort | observation cohort | Report inclusion dates, marketplace and seller-sourced separation, completed and failed counts, unresolved cases and censored work, settlement and receipt boundary, and the game count distribution. | cp_order |
| dq_resources | supplier and operator inventory | Report site and supplier geography, measured versus estimated layers, allocation and uncertainty, whether supplier inventories overlap, and individually identified material gaps. No zero or default range substitutes for missing energy, device, network, payment or work records. | cp_electricity; cp_supplier; cp_asset; cp_ancillary |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | eligibility | Require a website-acquired EU B2B resale order containing eligible tabletop games only, a direct seller-retailer sale and title chain, and traceable platform authority and fee. Exclude own-use, own-principal, title-taking, direct-channel and mixed-goods orders. Check operative terms at order date. | unsd-cpc3-games-2025; faire-eu-brand; faire-eu-retailer; faire-us-2023 |
| v_closure | output and cohort | Match one final order, receipt, completed payment and seller payout, positive retained commission and closed exceptions to the same key. Reject pending, reversed and duplicate outputs. Do not substitute a review, platform pricing or aggregate channel statistics for settlement evidence. Reconcile qualifying unsuccessful work against cohort records. | faire-ohg-order; faire-embustero-order; faire-order-reviews; faire-eu-brand; faire-eu-payout; faire-toysmith |
| v_inventory | resource inputs | Check matched site, unit, period and attribution for each exchange. Account for direct, shared, residual and supplier quantities and block duplicate layers. Disclose any material missing activity and withhold a complete result until resolved. | ghg-product-2011; gsf-sci-1-1-0 |
| v_separate | downstream use | Check that goods, physical distribution, end-consumer sale and monetary flows remain outside the intermediation inventory. Assign no avoided logistics or product credit. | faire-eu-brand; ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Link one separately evidenced qualifying wholesale intermediation order as a service input. Link the goods and logistics as separate inventories where appropriate. |
| allowed_use | Equivalent tabletop-game-only marketplace route with matching role, jurisdiction, acquisition channel, receipt and settlement definition and resource boundary. |
| excluded_use | An average for all of CPC 85515, general web advertising or payment processing, end-consumer retail, game production or delivery, avoided freight or own-account wholesale. |
| required_metadata | Reference service and unit, roles, terms and title evidence, qualifying basket, marketplace channel, completion status and observation dates, service/resource regions and supplier boundaries. |
| required_quality_disclosure | Accepted, failed and pending cohort counts, unresolved resources, cutoffs, activity and supplier coverage, uncertainty and allocation sensitivity. |
| update_trigger | Change in contract or title regime, attribution or commission policy, payment or exception handling, game-basket scope, hosting/supplier geography, operating technology or material workload evidence. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-games-2025 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, printed pp. 450–451, headings 8551, 85514, 85515 and 8552; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=450 | Wholesale and retail hierarchy and limits on reading item-level scope from headings. |
| ohg-legal | official_guidance | Oh Happy Games, Mentions légales, site publisher identification; https://ohhappygames.com/policies/legal-notice | Names Oh Happy Games SASU and confirms its French seat and tabletop-game offering. |
| faire-ohg-order | dataset | Faire, Oh Happy Games - Jeux de société, Évaluations et avis, 17 August 2026, Xinzo de Limia, Spain, comment and Produit acheté entry; https://www.faire.com/fr/brand/b_qnk8vnhvuk | Actual order-level buyer report of shipment, packaging and stock turnover. Does not identify the entire basket, channel or settlement. |
| faire-embustero-order | dataset | Faire, El Embustero (SKU EMBUSTERO_ES), Detalles and Valoraciones y opiniones, review dated 18 August 2026 from Xinzo de Limia, Spain; https://www.faire.com/es/product/p_ps8p4dq73h | Names a physical tabletop card-game line and records the same reviewer’s stock turnover. Review dates are display dates and do not establish placement, payment or order closure. |
| faire-order-reviews | handbook | Faire, Can I leave a review for a brand?, How to leave a review for a brand; https://www.faire.com/support/articles/360030642212 | Buyer creates a review from a specific order. Reviews evidence experience and supply no settlement or fee record. |
| faire-eu-brand | standard | Faire Wholesale B.V., Brand Terms of Service, updated 15 April 2026, §§2–4, 8–10 and 21; https://www.faire.com/support/articles/18525516887963 | Qualifications, seller product listing, delegated direct order, separate return title, payment and fee, and eligible zero-commission Faire Direct channel. Check the actual order's terms. |
| faire-eu-retailer | standard | Faire Wholesale B.V., Retailer Terms of Service, updated 15 April 2026, §§2–5, 8 and 17–18; https://www.faire.com/support/articles/18524831904667 | Retailer eligibility and authority of parties, purchasing and payment obligations and return conditions. Retailer definitions alone do not prove resale. |
| faire-eu-payout | handbook | Faire, How do I set up payouts to a European bank account?, payout provider and payout breakdown; https://www.faire.com/support/articles/1260807391309 | European payouts via Adyen documented by the platform. No order-specific provider record, selected payout term, retained fee or physical workload is public. |
| faire-toysmith | dataset | Faire, Inside Toysmith’s Eight-Figure Journey With Faire, 16 January 2024, opening and discovery discussion; https://www.faire.com/news/2024-01-16-inside-toysmiths-eight-figure-journey-with-faire | Actual wholesale orders in the category at aggregate level only. |
| faire-us-2023 | standard | Faire Wholesale Inc., USA/Canada Brand Terms of Service, 5 July 2023, §8(a)–(c), printed p. 5, and §§9 and 21; https://cdn.faire.com/Brand-TOS-July-5-2023-English-version-2.pdf#page=5 | Historical US-to-US example of a title-passing route and separate return title and direct-channel terms. |
| gsf-sci-1-1-0 | standard | Green Software Foundation, Software Carbon Intensity Specification v1.1.0, Software boundary, Energy and Hardware embodied emissions; https://sci.greensoftware.foundation/ | Physical ICT workload, energy and equipment scope and shared resource screening. |
| ghg-product-2011 | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 7–9; https://ghgprotocol.org/product-standard | Boundary, data collection and shared process allocation. |
