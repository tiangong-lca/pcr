---
pcr_id: pcr.business-and-production-services.support-services.intermediation-service-for-food-and-beverage-services-activities
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Online marketplace intermediation for restaurant takeaway pickup

## 1. Scope and Applicability

Apply to one completed DoorDash Marketplace Pickup order for prepared takeaway from one independent US restaurant to one diner. The diner discovers and orders from the restaurant on DoorDash and collects the food in person. DoorDash promotes the merchant, routes and administers the order, notifies the diner and reconciles payment and the merchant-paid Pickup commission. The independent restaurant accepts the order and prepares, packs and hands the meal to the diner. The applicable merchant agreement, Marketplace Addendum and Rate Card must support those roles and a positive commission remaining on the settled order. Use the terms governing the transaction. The publicly dated 21 April 2022 Addendum documents the service structure, and advertised plan prices are examples of commercial terms. Sources `dd-marketplace-addendum`, `dd-merchant-faq`, `dd-marketplace-plans` and `dd-order-pickup`.

CPC 3.0 subclass 85650 covers fee- or commission-based matching of customers with independent food and beverage service providers, including restaurant reservations. This method covers the narrower Marketplace prepared-food self-pickup route. Keep the restaurant's primary food serving activity within the restaurant system (CPC 633). Independently screen any retail grocery or packaged-product order under retail trade or retail intermediation, including 85522 where applicable. CPC 85640 specifically includes platforms for booking food delivery. Exclude courier booking and fulfilment here and assess any independently contracted logistics or delivery service on its own boundary. Exclude food production and physical distribution, diner travel, restaurant reservations, standalone advertising, payment-only services and all restaurant-direct channels, including commission-free DoorDash white-label Direct Ordering even if a separate payment processing fee applies. Sources `unsd-cpc3-food-intermediation-2025` and `dd-direct-ordering`.

DoorDash's reported Q1 2024 Marketplace metric includes completed Pickup activity. The family-owned Twisted Tomato Pizzeria in Cuyahoga Falls, Ohio, provides a named example of an independent restaurant. DoorDash store 849352 offers Pickup for prepared food and displays a 23 January 2022 diner review describing in-person collection. The review supplies public evidence of customer-reported fulfilment. It predates the cited Addendum and supplies no authenticated receipt, fee or pickup record. The restaurant's own online order link uses a separate Toast channel. For a foreground dataset use authenticated records from the covered Marketplace route. Sources `dd-q1-2024-results`, `dd-twisted-tomato`, `twisted-tomato-restaurant` and `twisted-tomato-locations`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-service-for-food-and-beverage-services-activities |
| classification_refs | CPC 3.0 85650 (narrower scope) |
| covered_products | Fee-based DoorDash Marketplace Pickup intermediation for prepared takeaway from one independent US restaurant to one diner collecting in person |
| excluded_products | Restaurant food and handoff, meal manufacturing or physical sale and distribution, grocery and packaged-goods retail, delivery and courier booking, consumer travel, restaurant-direct and white-label checkout, standalone payments, advertising and reservations |
| representative_product | Completed fee-bearing Marketplace restaurant takeaway pickup intermediation |
| production_route | Restaurant and menu discovery → Marketplace Pickup order and payment authorization → merchant acceptance and diner pickup notice → evidenced restaurant-to-diner handoff → charge, merchant commission and support reconciliation |
| market_state | One confirmed and collected Pickup order, with a reconciled customer charge and positive net merchant commission and all order-specific exceptions closed at the documented cutoff |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the independent matching and order intermediation service for a prepared takeaway order placed through DoorDash Marketplace Pickup and collected in person from the restaurant by the diner. |
| How much | One completed and reconciled fee-bearing Pickup order. |
| How well | Match actual applicable agreement and Rate Card, channel, restaurant acceptance, customer receipt and final charge, handoff and merchant commission posting and adjustments to one order key. Resolve any refund, dispute or support exception and verify that the accepted pickup and positive commission stand. |
| How long or cycle | Follow the order from its first Marketplace submission through handoff, financial reconciliation and order-specific support closure at a justified observation cutoff. Attribute order-facing preparatory work, failed attempts and retries to the appropriate cohort. |
| reference_flow_link | `completed_pickup` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed fee-bearing Marketplace restaurant takeaway pickup intermediation |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Marketplace Pickup channel and US restaurant site; roles of the independent restaurant and diner and platform; governing agreement and Rate Card version and effective dates; prepared takeaway menu scope; order key and accepted version; evidence of charge and receipt and handoff and commission and financial adjustment and closure; cohort and follow-up dates; resource sites and suppliers and coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| pickup_order_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use the same per reference flow basis for inventory. Count one output for each distinct completed eligible order key with acceptance, pickup and final charge and commission reconciliation. Count no output for a duplicate, cancellation, no-show, full reversal or unresolved case. |
| electricity_unit | office_electricity; merchant_terminal_electricity; hosting_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Convert metered electricity using 1 kWh = 3.6 MJ. Preserve region, voltage, supply technology and meter boundary. |

Items of food, meals or portions, menu views, payment events, money and trips do not scale the count. The restaurant's line items and financial amounts serve as eligibility, reconciliation and study descriptors.

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A separable third-party Marketplace listing offers an eligible prepared takeaway menu from one independent US restaurant. The diner submits a Marketplace Pickup order for that location. |
| starting_condition_role | Start the case at first order submission. Include the matched share of onboarding, menu and listing, discovery and unsuccessful checkout resources needed to provide this route. |
| product_classification_scope | Merchant-commission-bearing online matching and administration of a prepared-food pickup order where the independent restaurant supplies the meal directly to the diner |
| recursive_input_rule | Include each attributable purchased ICT, transmission or payment service once as a verified upstream service or as the corresponding evidenced physical inventory. Reconcile overlaps by order, workload and supplier boundary. |
| upstream_dataset_requirement | Match amounts, unit, technology, time and geography to the actual provider and operating site. Separate measured activity, supplier-specific layers and disclosed estimates. |
| disclosure | Identify the route, order and merchant scope, enacted contract and fee terms, cohort and closure cutoff, cancellation and failed cases, shared resource methods, electricity and supplier regions, excluded physical fulfilment and material data gaps. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_matching | intermediation | Include attributable merchant setup and menu maintenance, marketplace discovery and checkout, order routing, merchant response, notification and platform support. Include attributable charge administration, reconciliation, exception handling, failed attempts and required record retention. | dd-marketplace-addendum; dd-order-pickup; dd-order-management; dd-financials |
| b_handoff | physical service | Use restaurant-to-diner handoff to verify service completion. Assign ingredients, food preparation, cooking, warming, meal packaging, physical handling and handoff to the restaurant. Keep diner travel, courier trips, last-mile and other logistics outside the reference system and model them separately where required by the study. Count only order-facing digital merchant actions attributable to the platform route. | unsd-cpc3-food-intermediation-2025; dd-marketplace-addendum; dd-order-pickup |
| b_resource_boundary | operator and suppliers | Include attributable operator premises and user-support equipment, order-serving merchant endpoint use, application compute, data storage and backups, transmission, facility energy, equipment manufacture and end of life, and contracted payment processing. Screen separate cooling water, backup diesel and refrigerant losses when an applicable facility has evidenced material exchanges and itemize each verified exchange separately. | gsf-sci-1-1-0; ghg-product-standard-2011; dd-marketplace-addendum |
| b_overlap | separate routes and suppliers | Segment other Marketplace products, advertising, restaurant-branded direct orders, meal service and delivery before allocation. Reconcile the respective operator, merchant and supplier burdens across their overlapping processes. A processor invoice or a bundled commission can identify scope without establishing a physical inventory amount. | dd-direct-ordering; dd-marketplace-addendum; ghg-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| discover | Maintain eligible listing and enable discovery | required | Attribute menu, search, merchant onboarding and unsuccessful checkout work for the declared route. | supporting | per reference flow |
| accept | Route order and obtain merchant acceptance | required | Reconcile order channel, pickup mode, payment authorization and merchant response. | foreground | per reference flow |
| close | Confirm pickup and reconcile payment and support | required | Verify collection, charged receipt, merchant commission and final disposition by order key. | foreground | per reference flow |
| resources | Operate attributable platform and supplier resources | required | Collect quantities by site and activity and represent each support exchange once. | supporting | per reference flow |

### Process: Maintain eligible listing and enable discovery (`discover`)

Use merchant and channel records to tag the in-scope restaurant setup, menu updates, search and checkout workload. Resource exchanges for this work are reported in `resources`.

### Process: Route order and obtain merchant acceptance (`accept`)

Preserve acceptance, rejected orders, updates, failed authorizations and notification work. Link order revisions to their original order episode.

### Process: Confirm pickup and reconcile payment and support (`close`)

#### Outputs

##### Product flows

###### Completed fee-bearing Marketplace restaurant takeaway pickup intermediation (`completed_pickup`)

Count the service when pickup, charge and commission evidence agree and order-specific support is closed. Establish eligibility and the observation denominator using `c_completed_count`.

- Selected flow: Completed fee-bearing Marketplace restaurant takeaway pickup intermediation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `dd-marketplace-addendum`; `dd-order-pickup`; `dd-order-management`; `dd-financials`

### Process: Operate attributable platform and supplier resources (`resources`)

Use the resource collection protocols and matched cohort calculations in section 8 to derive the amounts for the scoped exchange once its identity is verified. Screen the attributable customer endpoint's ordering activity separately when material. Record actual operating and equipment burdens within their supported boundaries.

#### Inputs

##### Product flows

###### Operator office electricity (`office_electricity`)

Include order-support workstation and attributable shared building loads. Verify separate electricity exchanges for each material supply interface.

- Selected flow: Office electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable actual MJ per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ghg-product-standard-2011`; `gsf-sci-1-1-0`

###### Merchant order terminal electricity (`merchant_terminal_electricity`)

Attribute the measured share consumed by the merchant's tablet or point of sale when processing eligible platform orders. Reconcile any shared printer or device use separately. Physically operated restaurant equipment belongs to the restaurant system.

- Selected flow: Merchant order terminal electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable actual MJ per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `dd-marketplace-addendum`; `dd-order-pickup`; `gsf-sci-1-1-0`

###### Disaggregated hosting electricity (`hosting_electricity`)

Include attributable data-centre electricity for separately metered or evidenced disaggregated hosting. Reconcile ICT metering and facility overhead. Use a bundled service inventory when it already covers this electricity.

- Selected flow: Data-centre electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable actual MJ per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ghg-product-standard-2011`; `gsf-sci-1-1-0`

###### Purchased order application hosting (`purchased_hosting`)

Record an evidenced supplier hosting unit for the scoped order service. When representing a hosting instance-hour, confirm its instance configuration, region and life-cycle coverage. If the provider offers a different exchange, verify its actual unit and scope.

- Selected flow: Managed order application hosting service
- Flow property / unit: Time / h for a verified hosting instance-hour
- Amount rule: Attributable delivered hosting instance-hours per reference flow where that service unit is verified.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `gsf-sci-1-1-0`; `ghg-product-standard-2011`

###### Purchased electronic order payment processing (`payment_processing`)

Measure the processor's attributable service by verified event unit, covering authorization, capture, reversal or settlement as actually delivered. Distinguish unique processing events from mirrored status entries. Document any aggregate service unit and reconcile its components.

- Selected flow: Electronic order payment processing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Verified attributable processing events per reference flow where the processor uses an event-based unit.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `dd-marketplace-addendum`; `ghg-product-standard-2011`

###### Purchased data transmission (`network_service`)

Apply to an attributable data transmission service outside the verified hosting bundle. Identify the covered links and avoid overlapping traffic and facility allocation. Quantify with verified regional supplier activity rather than an assumed quantity per order.

- Selected flow: Internet data transmission service
- Flow property / unit: Data volume / GB where the supplier uses a data-volume unit
- Amount rule: Attributable transmitted GB per reference flow where that service unit is verified.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `gsf-sci-1-1-0`; `ghg-product-standard-2011`

###### Manufacture of an operator laptop (`laptop_manufacture`)

Use actual device asset records and its documented lifetime-use share. Select the exchange matching the configured equipment. Screen other material assets and retirement separately using their own verified exchanges.

- Selected flow: Portable laptop computer
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable configured device mass in kg per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `gsf-sci-1-1-0`; `ghg-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_resource_share | shared resources | Assign separable activity directly. Allocate the remaining same-site, same-period pool across all benefiting services by a causal physical driver. Use power-weighted device time for device use, tagged compute or reservations for compute, GB-hours for storage, transmitted GB for network and typed event counts for comparable payment activity. Reconcile directly measured and allocated components and disclose uncovered idle load. | gsf-sci-1-1-0; ghg-product-standard-2011 |
| a_failures | closed and open cases | Attribute retries, duplicate messages, revisions, failed payment attempts, cancellations, no-shows, reversals and support to the original episode or the attributable failed checkout pool. Keep the resources for attributable failed cases in the numerator with zero completed output. Record pending cases and follow them to closure. Material unresolved work makes the completed cohort unqualified. | dd-order-management; dd-financials; ghg-product-standard-2011 |
| a_one_service | co-products and money | One fulfilled episode yields one output regardless of the number of menu items, service actions and settlement lines. Itemize the financial records for reconciliation only. Avoid allocation by gross order value or commission and avoid credits for displaced delivery or travel. Exclude the restaurant's food-serving activity from the shared platform pool and prevent double counting of merchant order-response activity. | dd-marketplace-addendum; dd-financials; ghg-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | close | eligible output count basis | platform order and merchant POS, collection and payout records | pseudonymous order root and revision IDs; merchant and diner roles; channel, fulfilment type and store; prepared food scope; offer, first submission, acceptance and notification times; actual handoff time and authenticated confirmation; receipt and charge capture; applicable agreement and Rate Card; fee payer, commission, currency, adjustments, refunds, reversals and support closure | Join Marketplace order, merchant reconciliation and handoff records by order key. Use an authenticated actual pickup record or contemporaneous merchant handoff record linked to the order. Reconcile customer charge and receipt to the actual order-level merchant commission and finalized payout. Retain the history of failed and reversed cases. | Item(s) | every episode and finance or support update | first submission in declared observation interval through a justified closure cutoff | selected independent US restaurant and matching Marketplace channel | Count one final eligible order per root key once. Deduplicate retries, receipt reprints, payment entries and settlement lines. Count zero for unresolved and unsuccessful cases. | Archived dates and terms, authenticated order and pickup status and event linkage, final transaction and payout entries and support disposition |
| cp_energy | resources | interval electricity and drivers | meter, endpoint telemetry and pool records | electricity kWh; site and supply technology, voltage and boundary; measured device power, attributable and total device minutes; ICT and facility meter relationship; covered workloads and time | Match invoices or meters to intervals and allocate using logged activities or measured device duty. Keep office, order-serving terminal and data-centre meters distinct. Record measured facility-to-ICT ratio only if overhead lies outside the ICT meter. | kWh; device-min; W | meter interval and workload event | matched operating periods for the selected order cohort including follow-up | actual platform premises, merchant endpoints and disclosed data centres | Deduplicate meters, common load and supplier-covered electricity. Allocate residual by the corresponding physical driver to all benefiting routes. | Meter reconciliation, endpoint and site IDs, equivalent interval, supply and workload coverage |
| cp_workload | resources | ICT workload drivers and supplier activity | workload telemetry and supplier resource records | compute and instance configuration, active or reserved core-hours and instance-hours; storage and backup GB-hours; transmitted GB and routing scope; resource group, site region, matched period and all beneficiaries; actual supplier-delivered unit and ICT layers | Match tagged workloads to facility and supplier exports. Sample only with documented coverage and stratification by channel, outcome and resource type. | core-h; instance-h; GB-h; GB | event and supplier reporting period | usage intervals and capacity windows corresponding to the cohort | actual cloud, data centre, backup and transmission regions | Keep compute, storage and transmission drivers distinct. Reconcile physical coverage to the purchased hosting unit or a physical inventory, counting each layer once. | Usage exports, billing records confirming delivered units, region and service inventory boundary |
| cp_payment | resources | payment service activity | processor event and reconciliation records | pseudonymous order and processor event keys; action, attempts, outcomes; actual supplied service and unit; provider and region, included processing layers and times | Match supplier operation records to order and settlement data by event IDs while keeping settlement amounts separate. Record failed activity and adjustments. | event count by type or verified contracted service unit | every event plus supplier reporting period | order cohort initiation through financial closure | processor boundary and actual service geography where available | Deduplicate retransmitted status records and inventory the verified service once for payment activities that use it. | Processor reports or matched operator evidence, supplier function, geography and inclusion coverage |
| cp_assets | resources | device use and life-cycle activity | hardware and retirement asset ledger | device, net mass kg, actual configuration and region, productive and reserved device-hours, deployment dates, supported life, retirement route and supplier boundary | Document equipment mass without packaging and match use logs and service life to device configuration. Account for actual retirement and other material applicable facility activities as individual exchanges. | kg; device-h | per acquisition, use interval and retirement | asset service life and cohort activities | actual use sites and upstream device or waste treatment regions | Apply cohort device use over total lifetime device use. Exclude duplicated hardware from supplier inventories and separate operational power from manufacture and retirement. | Asset records, workload logs, lifetime basis and retirement record |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_completed_count | completed_pickup | Select episodes by first Marketplace Pickup order submission in the declared interval. Track related retries and handoff, charge, fee adjustments and support through the cutoff. Count unique eligible completed order keys once. Track cancelled, rejected, no-show, fully reversed, fee-waived and pending cases separately with zero output. | cp_order | count of completed fee-bearing orders in Item(s) | dd-marketplace-addendum; dd-order-management; dd-financials |
| c_shared_quantity | shared exchanges | For each resource and matched interval subtract direct assignments from the pool. Multiply the remaining pool by the cohort's causal driver divided by the same driver for all beneficiaries. Add the cohort's direct assignments once. Assign workload attributable to unsuccessful cases, including failed checkouts where supported, and keep uncovered data gaps explicit. | cp_energy; cp_workload; cp_payment; cp_assets; cp_order | attributed exchange quantities for the order cohort | ghg-product-standard-2011; gsf-sci-1-1-0 |
| c_energy | electricity | Convert attributed electricity using 3.6 MJ/kWh. When starting from ICT-only kWh with incomplete facility coverage, apply an evidenced same-site, same-period factor for the relevant facility boundary once. Count that facility layer only once. | cp_energy; cp_workload | MJ for each in-scope electricity supply | gsf-sci-1-1-0 |
| c_asset | laptop_manufacture | Multiply actual configured net device mass by the matched cohort's device-use fraction of the justified total lifetime-use pool. Reconcile productive and reserved use and ensure no duplication of supplier-embedded hardware. | cp_assets | attributed kg of configured device | gsf-sci-1-1-0 |
| c_per_order | all quantified inputs | Divide the attributable amount of each exchange by the positive count of distinct completed fee-bearing orders for that same cohort. Include attributable unsuccessful activity in the numerator and match the workload, meter and payment follow-up windows. With zero output or material unresolved resources or cases, report the coverage gap and withhold a complete result. | cp_order; cp_energy; cp_workload; cp_payment; cp_assets | native exchange quantity per reference flow | ghg-product-standard-2011; gsf-sci-1-1-0 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_pickup_proof | completed_pickup | Preserve order, receipt, authenticated pickup and merchant payout evidence under a pseudonymous key. Identify actual merchant and diner roles and close support and charge exceptions. Never use customer-facing marketing, public plan rates, a ready flag or a public review as a substitute for the order records. | cp_order |
| dq_matching_population | observation cohort | Report start, follow-up and resource intervals, count accepted and collected orders, cancelled and failed cases and open discrepancies, and state unmatched logs and missing supplier layers. Document residual or censored activity. | cp_order; cp_energy; cp_workload; cp_payment; cp_assets |
| dq_resource_provenance | inventory exchanges | Retain the provenance and use of actual meter, asset, usage and supplier records. Verify each site, unit and method and disclose sampling uncertainty and each material unresolved exchange. Keep operator metrics for other service modes out of this dataset unless apportioned with a matching driver. | cp_energy; cp_workload; cp_payment; cp_assets |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_route | applicability | Match one independent, eligible US restaurant preparing the food and handing it directly to the diner. Verify Marketplace and Pickup in the actual order and absence of a courier. Exclude direct, delivery, grocery and packed merchandise routes, reservations and separate advertising. | unsd-cpc3-food-intermediation-2025; dd-marketplace-addendum; dd-order-pickup; dd-direct-ordering |
| v_closure | completed_pickup | Verify final accepted order, actual diner collection, receipt and captured charge, positive net merchant commission under the applicable agreement and Rate Card, settled adjustments and no unresolved support issue. Use one order key across these records. A mere ready flag, aggregated receipt, payment authorization alone or a canceled fee-bearing case does not establish a completed pickup. | dd-order-pickup; dd-order-management; dd-financials; dd-marketplace-addendum |
| v_pool | normalized inventory | Check that every inventory quantity uses the same cohort and attribution basis as the positive completed order denominator. Review cancellations and failures with zero output, detect duplicate charges, supplier exchanges and pooled assignments, and disclose material residual and unknown resource coverage. | dd-order-management; ghg-product-standard-2011; gsf-sci-1-1-0 |
| v_physical | downstream boundary | Verify that the dataset models the intermediation service. Separately represent the underlying meal preparation and packaging, diner travel or logistics if the downstream study calls for them. Use no avoided-delivery or avoided-travel credit for the covered channel. | unsd-cpc3-food-intermediation-2025; dd-marketplace-addendum; ghg-product-standard-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Fee-bearing Marketplace takeaway self-pickup intermediation per completed order for the declared service, collection and resource boundary. |
| allowed_use | A separately identifiable intermediation input or comparison of like Marketplace pickup routes with compatible contract and fee, endpoint, order completion and matched resource boundaries. |
| excluded_use | Proxy for cooking, food or retail trade, physical delivery, avoided trips, restaurant reservations, a direct checkout vendor, or all CPC 85650 services. |
| required_metadata | Intermediary, merchant and diner roles, order and close criteria, contractual fee scope, geography of order sites, facility and supplier regions, cohort and coverage, allocated drivers and native units. |
| required_quality_disclosure | Failed, cancelled and pending case treatment, order and resource evidence coverage, supplier and hardware scope, material omissions, uncertainty and allocation reconciliation. |
| update_trigger | Change of channel, contract, commission or settlement basis, seller/diner roles, delivery inclusion, resource geography, platform and supplier services or material coverage. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-food-intermediation-2025 | official_guidance | UNSD CPC 3.0 Explanatory Notes, 30 June 2025, PDF p. 453 for 85640 and 85650, division 63 for restaurant food service and class 8552 for retail intermediation. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=453 | Distinguishes fee-based restaurant-service intermediation, primary restaurant activity and food delivery booking. |
| dd-marketplace-addendum | standard | DoorDash US Marketplace Product Addendum, effective 21 April 2022, §§2–4 and 6–7. https://help.doordash.com/en-us/merchants/article/merchant-terms-of-service-us-english-marketplace-product-addendum | Route definitions, party responsibilities, applicable Rate Card, commission, processor and equipment. Verify the actual contractual snapshot separately. |
| dd-merchant-faq | handbook | DoorDash for Merchants US FAQ, “What is commission?” and US Pickup pricing eligibility, accessed 2 December 2026. https://merchants.doordash.com/en-us/faq | Identifies the merchant payer and advertised route economics. |
| dd-marketplace-plans | handbook | DoorDash Marketplace, product features and commission plan table, accessed 2 December 2026. https://merchants.doordash.com/en-us/products/marketplace | Advertised Pickup and delivery terms. Individual orders require actual terms and fee evidence. |
| dd-order-pickup | handbook | DoorDash, “How Order Pickup Works on DoorDash,” pickup workflow, pricing and pickup sales reporting, accessed 2 December 2026. https://help.doordash.com/en-us/merchants/article/order-pickup | Customer order and online payment, kitchen preparation, readiness, diner collection, merchant price and fulfilment-type records. |
| dd-order-management | handbook | DoorDash, “How to Find and Manage Orders in the Merchant Portal,” order details and cancelled orders, accessed 2 December 2026. https://help.doordash.com/en-us/merchants/article/merchant-portal-orders | Distinct channel and fulfilment identifiers, order status, actual times where available and cancellation evidence. |
| dd-financials | handbook | DoorDash, “How to View Financial Statements in the Merchant Portal,” Transactions and Payouts, accessed 2 December 2026. https://help.doordash.com/en-us/merchants/article/how-can-i-receive-my-weekly-pay-statements | Distinguishes preliminary transaction views from finalized order-level payout data for reconciliation. |
| dd-direct-ordering | handbook | DoorDash, “Direct Ordering System for Restaurants by DoorDash,” pricing and how it works, accessed 2 December 2026. https://merchants.doordash.com/en-us/products/online-ordering | Restaurant-branded direct orders without marketplace commission, even where payment processing is charged. |
| dd-q1-2024-results | literature | DoorDash First Quarter 2024 Financial Results, 1 May 2024, “Key Business Metrics,” Marketplace GOV definition. https://ir.doordash.com/news/news-details/2024/DoorDash-Releases-First-Quarter-2024-Financial-Results/default.aspx | Confirms that reported Marketplace operations include completed Pickup and separate Storefront and Drive. Aggregate metrics do not supply a scoped count, fee or resource intensity. |
| dd-twisted-tomato | literature | DoorDash Twisted Tomato Pizzeria, Cuyahoga Falls, store 849352, Pickup selector and 23 January 2022 review describing in-person collection. https://www.doordash.com/store/twisted-tomato-pizzeria-cuyahoga-falls-849352/ | Named Marketplace offer and unverified customer-reported pickup. The item is marked a DoorDash review and supplies no authenticated transaction details. |
| twisted-tomato-restaurant | handbook | Twisted Tomato Pizzeria restaurant homepage, family ownership description and Cuyahoga Falls and Stow locations. https://twisted-tomato.com/ | First-party evidence of the independent restaurant's identity and sector. |
| twisted-tomato-locations | handbook | Twisted Tomato Pizzeria Locations, Cuyahoga Falls and “Order Online,” listing 1909 Bailey Road and the restaurant's separate Toast link. https://twisted-tomato.com/locations | First-party restaurant site and separation of restaurant-direct ordering. |
| ghg-product-standard-2011 | standard | WRI and WBCSD Product Life Cycle Accounting and Reporting Standard, chapters 7–9. https://ghgprotocol.org/product-standard | Life-cycle boundary, data collection and allocation principles. |
| gsf-sci-1-1-0 | standard | Green Software Foundation Software Carbon Intensity Specification v1.1.0, software boundary, energy and embodied emissions sections. https://sci.greensoftware.foundation/ | Location-specific software, hosting and equipment boundary and resource attribution principles. |
