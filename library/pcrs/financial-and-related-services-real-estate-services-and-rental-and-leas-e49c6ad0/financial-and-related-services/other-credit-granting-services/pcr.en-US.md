---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-credit-granting-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Purchase-specific installment financing at online retail checkout

## 1. Scope and Applicability

This PCR covers the initial delivery of purchase-specific sales financing for one identifiable US online retail sale to a consumer. A lender grants and funds a single advance under a fixed installment schedule agreed at the merchant's checkout, and the financing route clears the linked proceeds due to that merchant for the confirmed sale. Use a single merchant of record, sale and origination on the declared route. The lender supplies credit to the buyer and may engage a platform or processor to support origination and initial payout. This is a narrower part of CPC 3.0 subclass 71139, whose explanatory note includes sales financing and other credit-granting services n.e.c. [Sources `unsd-cpc3-sales-finance`, `affirm-fy2025-form10k`, `shopify-installment-payouts`]

Shopify's May 2021 Pillow Cube case study documents sales actually made through integrated Shop Pay Installments and describes upfront merchant payment under the Affirm-backed four-payment route. Affirm's 2025 filing on the Shopify agreement separately identifies the program and participating merchants, and the CFPB's 2025 study uses actual US pay-in-four originations from six firms including Affirm. Affirm's FY2025 annual report describes loans initially funded and issued by partner banks including Cross River Bank, Celtic Bank and Lead Bank. It separately describes direct subsidiary originations, merchant-confirmed transactions and subsequent receivable purchases. The public sources establish historical activity and operational roles at cohort or platform level. They do not identify the original lender, settlement record or adjustment status of an individual Pillow Cube order. Each modeled transaction needs its own linked records. [Sources `shopify-pillow-cube-2021`, `affirm-shopify-2025-form8k`, `cfpb-pay-in-four-2025`, `affirm-fy2025-form10k`]

Exclude unrestricted personal credit such as general-purpose debt loans (71133), revolving card credit (71134), credit arranged through a general-purpose card or financed after retail checkout, standalone payment processing, pay-in-full orders, guarantees with no purchase advance, lender matching with no delegated origination, business credit, and ownership transfers of already-issued receivables. A card token used to collect a contractual installment does not by itself classify the loan as card credit. Exclude the ordinary retail purchase, goods production and use, retail fulfillment, and ongoing repayment and receivables servicing. [Sources `unsd-cpc3-sales-finance`, `affirm-fy2025-form10k`, `cfpb-pay-in-four-2025`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-credit-granting-services |
| classification_refs | CPC 3.0 71139, narrower |
| covered_products | Initial origination, funding and cleared merchant payout under a fixed installment agreement for one identified US online consumer retail sale |
| excluded_products | General-purpose consumer loans, card and post-purchase credit, standalone settlement, guarantees and matching alone, business credit, ongoing servicing and later receivable sales, and the purchased product |
| representative_product | One funded, cleared and reconciled checkout installment financing transaction for one confirmed retail sale |
| production_route | Receive sale-specific checkout request → confirm terms, underwriting and agreement → record merchant confirmation, funding and capture → reconcile cleared payout and eligible adjustments |
| market_state | Initially funded and cleared for the linked sale, with an eligible retained financing event verified at the declared cutoff |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the initial funding and cleared merchant payout for one purchase-specific, fixed-installment retail financing transaction |
| How much | One qualifying sale and origination pair on one declared checkout route |
| How well | The original lender's agreement, funding and merchant confirmation or capture trace to the same sale as the cleared payout line, with an eligible positive financed portion retained after evidenced adjustments by cutoff |
| How long or cycle | From the sale-specific financing request through origination, merchant payout clearance and initial reconciliation. Declare a closeout cutoff at or after initial reconciliation, with the time zone and consistent cutoff rule for the cohort. Account for linked funding and settlement adjustments recorded through it. The installment term describes the contract and is outside the period of modeled ongoing service. |
| reference_flow_link | `funded_retail_sale` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Funded and reconciled online retail installment financing transaction |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | pseudonymous sale and origination key; US checkout route and merchant entity; original lender and delegated roles; fixed schedule class; funding and capture status and dates; cleared payout and reconciliation dates; adjustment state and cutoff; funded and retained sale linkage; operations and supplier regions; covered activities and exclusions |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_funded_retail_sale` | funded_retail_sale | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one eligible joined sale and origination key using cp_completion. Exclude duplicate entries, installment payments and separate payout lines from the output count. Verify cutoff eligibility, including the retained financing and reconciliation after any included adjustments. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One identified online merchant sale and associated purchase-specific financing request recorded at checkout |
| starting_condition_role | foreground_start |
| product_classification_scope | Initial provision of fixed-installment consumer sales financing for one confirmed retail order through cleared payout and initial reconciliation |
| recursive_input_rule | Split delegated checkout credit processing and settlement legs into their attributable activities or matched purchased service inputs. Treat the same financing arranged across lender, platform and settlement processor as one service. A later receivable purchase does not create a foreground financing input or a second counted output. |
| upstream_dataset_requirement | Match actual electricity, equipment manufacture, hosting, network and any additional material exchange by unit, technology, region, time and coverage. Require quantitative activity and boundary evidence before linking a purchased service inventory. |
| disclosure | State the original lender, merchant, route and delegate roles, observation window, payout and reconciliation dates, cutoff and adjustment rules, failure or rework treatment, supplier coverage, exclusions and uncertainty. This is a partial service inventory ending at initial delivery and reconciliation. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_origination` | checkout_financing | Include sale-specific checkout integration activity, necessary origination screening and contract processing, merchant confirmation or capture, original funding, and clearance and reconciliation of the financing-linked merchant payout. Include the original lender's activity and the incremental work by platform, processor and merchant that performs these stages. Exclude standalone sales and payment processing unrelated to the financing and general acquisition or marketing. | `affirm-fy2025-form10k` `affirm-shopify-2025-form8k` `shopify-pillow-cube-2021` `shopify-installment-payouts` |
| `boundary_adjustments` | checkout_financing | Reconcile documented capture failures, retries, settlement corrections and returns that affect initial delivery through the declared cutoff. A fully reversed transaction yields no counted output even after an earlier payout; retain actual attributable effort in the studied route cohort. Keep an eligible partly refunded transaction as one count only when the retained financed portion and both sides of the adjustment reconcile. Hold pending or unresolved cases out of the count and disclose them. A completed or early repayment alone does not reverse the initial financed sale. Disclose known later status changes separately and exclude subsequent collection, delinquency handling and receivable transfers from the modeled delivery. | `shopify-installment-payouts` `shopify-installment-faq` `affirm-fy2025-form10k` `ghgp-product-standard` |
| `boundary_resources` | checkout_financing | Include attributable facilities, equipment, computing and network activity across roles. Screen additional material resources and wastes, including storage, equipment disposal, other energy or consumables and evidenced elementary releases. Record each separately with its verified unit and supplier coverage. Financial ledger entries, principal, fees, net payouts, rebates and refunds are control evidence; they have no physical exchange quantities. Exclude ordinary consumer device use, travel or acquisition of the purchased item. | `itu-ict-lca-2024` `ghgp-product-standard` |

## 6. Process Inventory Structure

Record screening, contracting and authorization, merchant confirmation, origination and funding, and initial clearing, adjustment and reconciliation as stages of one service. Inventory resources at the original lender and their source at each participating delegate and merchant. For facilities and outsourced infrastructure, reconcile location, interval and coverage before selecting flow amounts, including material storage and backup services. Screen the waste and elementary flow groups using actual activity and supplier inventories.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| checkout_financing | Originate and reconcile purchase-specific installment financing | required | Confirm financing at checkout, fund the purchase and reconcile the linked cleared merchant payout and applicable adjustments by cutoff | foreground_production | per declared reference flow |

### Process: Originate and reconcile purchase-specific installment financing (`checkout_financing`)

#### Inputs

##### Product flows

###### Electricity for covered operations (`operating_electricity`)

Include grid power for attributable work and self-operated systems where electricity is outside a modeled supplier inventory. Separate supplies by technology, region and actual metering boundary.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered or calculated grid electricity from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Laptop manufacture share (`laptop_manufacture`)

Include when directly or jointly used in covered work and manufacture is outside supplied inventories. Use separate exchanges for other device types and count device operation through its electricity supply once.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable manufacture-only inventory share from cp_laptop.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_laptop`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Hosted compute instance service (`hosted_compute`)

Use for actual external hosted computing when a matched inventory uses an instance-hour for the documented instance class and hosting region. Match and distinguish other vendor units and separately metered components as applicable. Include self-operated systems through their actual physical exchanges.

- Selected flow: Hosted virtual compute instance service
- Flow property / unit: Instance service time / instance-hour
- Amount rule: Attributable instance service time from cp_compute.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_compute`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Network data transport service (`network_service`)

Use for attributable provider-side data transport outside the included hosting supply if a matching inventory uses a documented data-volume basis. Define the measured boundary and endpoint to deduplicate transfers. Use separately verified exchanges where the actual supplier inventory has a different reference unit.

- Selected flow: Network data transport service
- Flow property / unit: Transferred data volume / GB
- Amount rule: Attributable transferred data volume from cp_network.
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

###### Funded and reconciled retail sale financing (`funded_retail_sale`)

Require the original lender's funding record and cleared merchant payout on the same joined sale and origination key. Confirm one fixed installment agreement for the financing and evaluate its status through the cutoff.

- Selected flow: Funded and reconciled online retail installment financing transaction
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_completion`
- Sources: `shopify-pillow-cube-2021` `affirm-fy2025-form10k` `shopify-installment-payouts`

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `exclusive_service_inventory` | checkout_financing | Attribute direct activity by transaction and stage. Separate installment origination, payout and initial adjustments from card settlements, retail fulfillment, separately sold services and ongoing servicing. Reconcile a common register of nested meter and supplier coverage so one delegated activity is included only once. A pass-through charge, lender's principal or platform fee creates no additional exchange or co-product. | `ghgp-product-standard` `itu-ict-lca-2024` `affirm-fy2025-form10k` |
| `shared_service_inventory` | checkout_financing | For each shared physical resource use a measured driver representing actual resource use over the same scope and interval, for example machine time per instance class or metered network volume on the covered link. Validate the driver before use. Retain attributable in-route failed, canceled and reversed work in the applicable route cohort inventory; use only eligible completed outputs in the denominator. Do not use financed principal, merchandise value, fees or installment count to apportion a physical resource. | `ghgp-product-standard` `itu-ict-lca-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_completion | checkout_financing | funded_retail_sale | Restricted merchant, lender and processor records | pseudonymous join key, declared route and roles, fixed schedule class, agreement and original funding status and date, captured order version, cleared payout line and currency, reconciled deductions, linked reversals or adjustments, reconciliation and cutoff timestamps | Join agreement, funding and merchant-confirmed sale to its payout line and cleared deposit or clearing confirmation. Reconcile funded and other tender components, gross-to-net amounts and any batch deductions separately. Match adjustments on the merchant and contract records through cutoff. | Item(s) | per sale, funding, payout and linked adjustment | request through verified clearance and initial reconciliation, with declared adjustment cutoff | original lender, checkout processor, merchant and delegated payout provider | per declared reference flow | access-controlled ledger correlation, agreement version, clearance evidence and reconciliation status |
| cp_electricity | checkout_financing | operating_electricity | Meters, work logs and supplier coverage records | supply, geography, site or endpoint, interval, measured kWh or measured operating power and duration by state, activity and shared totals, overlapping supplier boundaries | Match measurements by site and stage. Reconcile nested and facility meters. Apply documented activity shares to uncovered shared electricity. | kWh | each meter and activity interval | covered operations through cutoff | provider and incremental merchant sites and self-operated systems | per declared reference flow | meter evidence, time match and coverage reconciliation |
| cp_laptop | checkout_financing | laptop_manufacture | Asset register, use logs and manufacturing inventory | actual model, attributable and total use, lifetime use estimate and basis, use site and manufacture coverage | Match covered use to the actual equipment and justify the lifetime-use denominator. Apply the nonoverlapping share to a manufacture-only inventory. | Item(s) | per asset and use interval | actual covered device use through cutoff | sites of included participants | per declared reference flow | equipment use record, lifetime documentation and matched manufacturing inventory |
| cp_compute | checkout_financing | hosted_compute | Supplier telemetry and inventory | hosting region, instance class, covered instance-hours, matched activity and total use, interval, includes electricity, equipment, storage or network | Match workloads associated with covered stages to supplier logs and quantities, deduplicate overlapping tenant records and reconcile components covered by the linked inventory. | instance-hour | per workload and supplier interval | covered usage through cutoff | external hosting system and region | per declared reference flow | matching unit, supplier boundary and metered usage |
| cp_network | checkout_financing | network_service | Measured data traffic and supplier inventory | link and measured endpoint, region, interval, covered volume and total, unit conversion convention, route workload and hosting overlap | Attribute measured GB using the supplier's declared byte conversion. Reconcile sender and receiver logs for the same link; do not add them together. Require a supplier inventory that covers that link and unit. | GB | per traffic and supplier interval | covered usage through cutoff | participating provider links outside the hosting boundary | per declared reference flow | measured link records, unit convention and coverage cross-check |

### Calculation Rules

| rule_id | applies_to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `reconcile_output` | funded_retail_sale | Count one eligible joined sale and origination key by cutoff, once clearance is verified. Reconcile the original funded portion, any non-financing tender, fees and other payout deductions, corrections and reversals with the recorded currency and payout batch. Confirm that partial returns preserve a positive financed portion of the same sale in both the contract and settlement records. | cp_completion | eligible count in Item(s) | `affirm-fy2025-form10k` `shopify-installment-payouts` `shopify-installment-faq` |
| `attribute_resources` | operating_electricity, laptop_manufacture, hosted_compute, network_service | Sum directly assigned quantities and nonoverlapping shared quantities multiplied by covered driver use divided by positive total driver use for each component and interval. For manufacturing use the documented attributable laptop lifetime-use share. Retain actual in-scope failed and reworked activity once. | cp_electricity, cp_laptop, cp_compute, cp_network, covered driver use and total use | attributable quantity by exchange | `itu-ict-lca-2024` `ghgp-product-standard` |
| `normalize_resources` | all inventory rows | Use the attributed quantity for one qualified sale. For a declared homogeneous cohort retain all eligible stage and in-route failed work and divide each nonoverlapping exchange total by the positive count of eligible unique sales. Where route-level failed and fully reversed work supports more than one sale, share it across the accepted outputs of that route once. | cp_completion, attributable and shared quantities, cohort count | amount per declared reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_join` | funded_retail_sale | Require a joined original agreement, disbursement, capture, linked settlement and evidence of clearing and adjustments. Preserve protected verification references and publish only redacted linkage and status, route and coverage metadata. Report separately any cutoff exceptions or later known changes. | cp_completion and independently usable restricted verification locators |
| `quality_inventory` | all inventory rows | Match recorded activities and supplied inventories to route, participating role, region, unit, time and coverage. Distinguish verified absence, justified exclusion and unknown resource or activity quantities. Unresolved material quantities, supplier overlap or unapportioned activity prevent a complete inventory result. | collection records, supplier inventories, coverage register and allocation evidence |
| `quality_comparison` | checkout_financing | Compare only like checkout routes with comparable origination, payout, failure and refund treatment, shared-work allocation, regions, cutoff, and upstream coverage. Declare plan and workflow mix without using financial values as footprint proxies. | disclosed dataset scope, cohort and stage records |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | checkout_financing | Require one identifiable online consumer retail sale in the United States, the original lender and a fixed purchase-specific installment agreement made at checkout. Reject general-purpose, revolving or post-purchase credit and inseparable sale or payment bundles. | `unsd-cpc3-sales-finance` `shopify-pillow-cube-2021` `affirm-fy2025-form10k` |
| `validate_completion` | funded_retail_sale | Require exactly 1 Item(s) on the accepted reference row, verified original funding and matching cleared merchant payout, and resolved funding or settlement corrections through cutoff. Reject an approval, authorization, uncaptured order, unsettled payout, unknown material status, full reversal or duplicate key as an output. Confirm any retained financed portion and adjustments before counting one partially refunded sale. | `affirm-fy2025-form10k` `shopify-installment-payouts` `shopify-installment-faq` |
| `validate_inventory` | all inventory rows | Confirm documented attribution across parties and suppliers. Reject double-counted stages, nested meters, duplicated supplier coverage and money-based quantities. Require correct numerator units, positive cohort denominator and disclosure of gaps, allocation and included failed work. | `itu-ict-lca-2024` `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Initial purchase-specific online retail installment financing service inventory |
| downstream_use | background_dataset |
| allowed_use | Model a purchased US online retail installment origination and matched merchant payout service with comparable delivery, cutoff and upstream coverage |
| excluded_use | Whole loan-life servicing, portfolio or financed emissions, purchased goods, standalone payment clearing, card credit, profitability, underwriting and consumer choice assessments |
| required_metadata | Reference qualifiers, route, dates, original lender, participating roles, clearing and adjustment cutoff, outcome mix, uncertainty and physical supplier scope |
| required_quality_disclosure | Missing physical or coverage evidence, treatment of failed and reversed transactions, limits of shared allocation and comparisons, and material changes after cutoff |
| update_trigger | Changes to checkout and origination route, initial settlement and adjustment responsibility or timing, shared physical infrastructure or supplier coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-sales-finance | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 382–383, subclasses 71133, 71134 and 71139. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=383 | Sales financing classification and adjacent credit categories. |
| shopify-pillow-cube-2021 | literature | Shopify, Pillow Cube case study, 24 May 2021, sections on sales, upfront merchant payment and integrated checkout. https://www.shopify.com/blog/shop-pay-installments-pillow-cube | Actual named merchant use of the Affirm-backed checkout route, with installment sales and upfront merchant payment described. No individual settlement proof or environmental quantities. |
| affirm-shopify-2025-form8k | literature | Affirm Holdings, Form 8-K of 14 February 2025, Item 1.01 and Exhibit 99.1. https://www.sec.gov/Archives/edgar/data/1820953/000182095325000017/afrm-20250214.htm | Identifies the participating companies and merchant installment program. The exhibit reports prior use in the US. |
| affirm-fy2025-form10k | literature | Affirm Holdings, FY2025 Form 10-K, Item 7 pp. 62–63 and Note 3 pp. 102–103. https://www.sec.gov/Archives/edgar/data/1820953/000182095325000080/afrm-20250630.htm | Actual partner-funded and direct originations, subsequent receivable purchases, merchant-confirmed transaction fees and separate card-network activity. Individual sale-level roles and terms must be verified. |
| cfpb-pay-in-four-2025 | literature | CFPB, Consumer Use of Buy Now, Pay Later and Other Unsecured Debt, January 2025, pp. 8–9 and Table 1, and pp. 17–18 on merchant partnerships and other credit. https://files.consumerfinance.gov/f/documents/cfpb_BNPL_Report_2025_01.pdf | Historical actual US pay-in-four applications and originations from six firms, including Affirm. It does not identify the route or original lender for a particular order. |
| shopify-installment-payouts | handbook | Shopify Help Center, Getting paid for orders placed using Shop Pay Installments, sections on payouts, payout transactions and refunds. https://help.shopify.com/en/manual/payments/shop-pay-installments/getting-paid | Capture and merchant payouts, batch payout records and refund reconciliation. Uses current instructions only as evidence of relevant record types; historical terms and timing require actual records. |
| shopify-installment-faq | handbook | Shopify Help Center, Shop Pay Installments FAQ, sections on getting paid and returns. https://help.shopify.com/en/manual/payments/shop-pay-installments/faq | Merchant settlement and the possible effects of returns on the linked financing. Apply the mechanism evidenced for the studied transaction. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Boundary, primary data and allocation by subdivision and measured physical relationships. No sales-financing environmental factor. |
| itu-ict-lca-2024 | standard | ITU-T L.1410 (11/2024), Part I, section 7 and Annex E. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Equipment and infrastructure operation, ICT service inventories and allocation. No provider-specific quantities or factors. |
