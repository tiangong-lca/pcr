---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-household-appliances-articles-and-equipment
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Online auction intermediation for one wholesale liquidation lot of major household appliances

## 1. Scope and Applicability

Apply this PCR to an independent intermediary's online auction service for a seller liquidating one manifest-defined lot of major household appliances to a business buyer for resale in the United States. The lot has one declared condition class and item-level records that identify the appliances offered and handed over. Eligible goods are appliances offered for resale as appliances, such as full-size refrigerators and freezers. The seller is principal in the goods sale. The intermediary operates the auction and arranges the transaction for identifiable compensation, which can be paid by either party. The business buyer receives the intermediary's award and order service and receives the goods from the seller or its carrier. The scope is narrower than CPC 3.0 subclass 85514, which covers wholesale intermediation for household appliances, articles and equipment. Sources `unsd-cpc3-85514`, `lowes-purchase-terms`, `lowes-auction-faq`.

B-Stock's Lowe's auction archive #11463 identifies a lot advertised as 36 used refrigerators and freezers in Tracy, California, closed on 26 February 2026. The archive describes a transaction-size-based B-Stock fee distinct from the bid, shipping and taxes. The advertised unit count and condition describe the listing. The public close marker, bid screen and fee description do not establish an authenticated award, the final amount paid for the goods, the fee assessed or paid, the definitive manifest, transfer of title or actual receipt. The separate Hayward listing 69884-LJ9-T58M corroborates operation with a used-condition manifest summary, model breakdown, bid count and dated auction close. Its public bidding panel does not provide completed payment or receipt evidence. B-Stock's interview with Jeff Miars of Camden Appliances reports actual appliance sourcing through its appliance marketplaces including Lowe's. Camden's own Scratch & Dent Center corroborates its business resale role. The buyer account is separate evidence of use of the service, without a documented tie to #11463 or any private payment, operating or delivery records for that lot. Sources `lowes-auction-11463`, `lowes-appliance-archives`, `bstock-camden-buyer`, `camden-resale`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-household-appliances-articles-and-equipment |
| classification_refs | CPC 3.0 85514, Intermediation services for wholesale trade of household appliances, articles and equipment, narrower |
| covered_products | Separately compensated online auction intermediation for one manifested lot of major household appliances in one declared condition class, from a seller to one business buyer for resale in the United States |
| excluded_products | Own-account purchase and resale by the platform, consumer auctions and retail sales, simple listing or advertising, fixed-price sales, mixed general merchandise, lots marketed for parts or scrap, stand-alone freight and storage, appliance manufacture, repair, refurbishment, buyer testing and resale, and waste treatment |
| representative_product | Completed wholesale auction intermediation for one defined lot of major household appliances |
| production_route | Seller mandate and lot intake → buyer eligibility and listing → bidding and valid award → price and fee reconciliation → documented transfer and handoff → closure of in-scope discrepancies |
| market_state | Completed and evidenced service for a valid award with a reconciled fee, accepted goods settlement, transfer and handoff |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | The delivery of wholesale auction intermediation for a single eligible appliance lot with a valid award, settled goods payment, reconciled intermediary fee, transfer and evidenced handoff |
| How much | One completed lot intermediation service |
| How well | Match seller authority, reseller qualification, the final lot manifest and condition, effective award, settlements, transfer and receipt to the same lot and transaction. Record differences, responsibility and resolution. |
| How long or cycle | From the intermediary accepting the seller's lot mandate through evidenced handoff and closing the intermediary's material transaction discrepancies. Include attributable preparation, repeat attempts and closure work. |
| reference_flow_link | `completed_auction` |

| Field | Value |
| --- | --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed wholesale auction intermediation for one defined lot of major household appliances |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Pseudonymous persistent lot and transaction keys, manifest versions and receipt reconciliation, appliance type and condition class and lot composition, principal seller and independent intermediary and qualified resale buyer roles, service geography and dates, effective award and settlement evidence, fee payer and separate fee line, transfer and handoff evidence, exception and relisting status, included activity and supplier coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_closed_lot | reference product | Number of items | Item(s) | Count each qualifying completed lot once using cp_lot. Normalize exchanges per reference flow. Record appliance units and pallet counts as lot descriptors. |
| electricity_unit | office_electricity, handling_electricity | Energy | MJ | Collect kWh with the applicable site and period. Convert attributable electricity using 1 kWh = 3.6 MJ. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The intermediary accepts a seller mandate for an identifiable lot of existing major household appliances intended for wholesale resale. |
| starting_condition_role | Seller-supplied lot information and evidence of authority are inputs to the service. Inventory the intermediary's intake and any attributable resource used to verify the lot. |
| product_classification_scope | Online auction intermediation for a defined major household appliance liquidation lot within CPC 3.0 85514 |
| recursive_input_rule | Link the actual purchased input for delegated in-scope work, or document its attributable component exchanges. Reconcile overlap with operator records and count each resource once. |
| upstream_dataset_requirement | Match actual supplier, covered service, location, period, technology and the unit of usage. Document the extent of infrastructure, energy, network and other coverage. Flag material gaps. |
| disclosure | Disclose the role, handoff milestone, service sites, contract and grade version, risk and title points, fee separation, condition and count discrepancies, exclusions, data gaps and resource attribution. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_core | Mandate, auction and settlement | Include attributable intake, lot and manifest checks, buyer qualification, listing and communications, bid processing and award, order/payment reconciliation, fee administration, handoff coordination and exception work through service closure. Reuse shared marketplace authentication and support records for attribution when the resources are material. | lowes-purchase-terms; lowes-auction-faq; ghg-product-standard |
| b_handoff | Transfer, carrier and buyer roles | Verify title, risk, possession and receipt separately under the applicable order terms. Under the cited Lowe's terms §5.2, title remains with the seller until the buyer takes possession, with a separately specified risk trigger. A dispatched order, handoff to a carrier or proof of payment alone is insufficient evidence of delivery to the buyer. Include the intermediary's work coordinating and confirming handoff. Exclude the carrier's physical transport, independent warehousing and the buyer's unloading, inspection and repair from the service inventory. Where a broader study includes freight, use a separate process with actual carrier, mode, route, payload and movement evidence. | lowes-purchase-terms; lowes-auction-faq; lowes-receiving |
| b_handling | Physical activities for the intermediary | Include only lot verification, staging, labeling, protective wrapping and similar incidental handling actually performed under the intermediary's own service mandate or by a supplier it engages for that work. Verify site, custody and responsibility. Seller-owned stockholding, preparation and loading stay in the seller's boundary when performed for its own goods operation. A photograph or listing origin provides no evidence of operator energy or packaging use. | lowes-purchase-terms; lowes-auction-11463; ghg-product-standard |
| b_exceptions | Cancellations, short deliveries and disputed condition | Keep unsold, rejected, forfeited, withdrawn and canceled events and replacement awards linked to the underlying lot. Distinguish awarded, paid, released, received and reconciled states. A fully reversed, undelivered or irreconcilable transaction yields no eligible output. For a shortage or grade exception, count once only if the accepted receipt, goods and fee adjustments and scope of the remaining eligible lot are documented. Exclude salvage or mixed general merchandise as the contracted lot even if sold at auction. | lowes-purchase-terms; lowes-auction-faq; lowes-receiving |
| b_resource | Environmental inventory | Screen actual office and remote work, purchased compute, storage and network, shared platform and equipment, applicable ancillary activities and their wastes. Add separate atomic flows for each material input, waste and direct emission, including distinct power, packaging, transport of operator staff and equipment or fuels if applicable. Exclude appliance manufacture, use, refurbishment and end of life, and avoided burdens from hypothetical product substitution or disposal. | ghg-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| operate_auction | Operate and reconcile the auction and handoff | required | A single qualifying seller mandate, lot, effective award and matched completion trail | Intermediary work and delivery of the service output | per reference flow |
| incidental_handling | Perform attributable physical lot handling | conditional | Actual handling commissioned or undertaken as part of the intermediary's own service scope | Ancillary inspection, staging or protection assigned to the same service | per reference flow |

### Process: Operate and reconcile the auction and handoff (`operate_auction`)

Use the same lot key for preparation, auction, award, reconciliation, handoff and related exception activity. Link clocked or logged provider work and purchased inputs to the work site, actual provider scope and resource records.

#### Inputs

##### Product flows

###### Operator workplace electricity (`office_electricity`)

Match the supply and metered period at office or remote work sites. Reconcile workstation loads already inside the meter.

- Selected flow: Low-voltage alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Attribute the measured workplace electricity and convert kWh to MJ.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office_power`
- Sources: `ghg-product-standard`

###### Manufacture of laptop used to support the auction (`laptop`)

Include the attributable share of the configured device where material. Record operating load under the applicable workplace supply row.

- Selected flow: Laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Multiply the configured mass by the proportion of evidenced device lifetime use attributable to the service on a common use basis.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_device`
- Sources: `ghg-product-standard`

###### Purchased cloud compute for the auction (`auction_compute`)

Use the actual workload, supplier region and reported processor basis. Keep allocated capacity and active usage on distinct bases.

- Selected flow: Hosted virtual processor service
- Flow property / unit: Virtual processor time / vCPU-hour
- Amount rule: Sum directly matched and allocated vCPU-hours on the same supplier basis. Use a matching upstream dataset.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_compute`
- Sources: `ghg-product-standard`

###### Purchased electronic auction record storage (`auction_storage`)

Use actual vendor coverage of listings, manifests, bid and order records and applicable backups. Screen storage separately from compute when it is outside the compute dataset.

- Selected flow: Hosted electronic record storage service
- Flow property / unit: Data storage over time / GB h
- Amount rule: Sum attributable stored GB multiplied by the hours in each measured interval. Retain the vendor's decimal or binary unit convention and convert consistently.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_storage`
- Sources: `ghg-product-standard`

###### Purchased internet data transmission (`auction_network`)

Account for material network segments omitted from other purchased inventories. Verify the counted endpoints, traffic direction, edge caching and overlap.

- Selected flow: Internet data transmission service
- Flow property / unit: Data volume / GB
- Amount rule: Sum attributable transferred bytes for the defined segment on a consistent convention and convert to the matching supplier unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_network`
- Sources: `ghg-product-standard`

#### Outputs

##### Product flows

###### Completed auction intermediation (`completed_auction`)

The deliverable includes the effective award, reconciled settlement and evidenced transfer and handoff to the eligible buyer. The lot counts only after all eligibility and settlement checks pass.

- Selected flow: Completed wholesale auction intermediation for one defined lot of major household appliances
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_lot`
- Sources: `lowes-purchase-terms`; `lowes-auction-faq`

### Process: Perform attributable physical lot handling (`incidental_handling`)

Apply only with attributable activity and site evidence. Keep a custody and responsibility log. Retain records of metering, supplies, equipment manufacture and utilization when material, and actual waste or emissions. Add a separate row for each additional verified exchange.

#### Inputs

##### Product flows

###### Electricity for operator handling (`handling_electricity`)

Include power for the intermediary's verified staging and handling scope. Include electric handling equipment charging once within the applicable supply boundary.

- Selected flow: Low-voltage alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Allocate metered electricity on the same site and period and convert kWh to MJ.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_handling_power`
- Sources: `ghg-product-standard`

###### New LLDPE stretch film (`new_stretch_film`)

Count newly consumed film only when this polymer is verified and used in the intermediary's scope. Track film remaining on goods separately from film discarded at the handling site.

- Selected flow: Linear low-density polyethylene stretch film
- Flow property / unit: Mass / kg
- Amount rule: Weigh film issued less unused film returned on a consistent mass basis.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_wrap`
- Sources: `ghg-product-standard`

#### Outputs

##### Waste flows

###### LLDPE stretch film waste (`waste_stretch_film`)

Record the actual separately identified film waste arising in the intermediary's handling scope, with its treatment route. Exclude packaging that leaves on goods and buyer waste.

- Selected flow: Waste linear low-density polyethylene stretch film
- Flow property / unit: Mass / kg
- Amount rule: Weigh the stream or allocate the measured batch mass from evidenced physical use and segregation records.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-standard`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_subdivision | Direct and shared intermediary resources | Assign actual lot-specific meter, work and supplier records directly first. For each remaining shared resource pool, use the same measured driver, site or provider region, interval and technology for the lot numerator and the denominator of all workloads served, including other sellers, product categories and unsuccessful attempts. Use, for example, logged active workstation or equipment time, comparable processor work, or storage over time where supported. Remove directly assigned resources and corresponding activity before allocation and reconcile to the measured pool with residuals disclosed. Test alternative drivers for material pools where attribution is uncertain. | ghg-product-standard |
| a_finance | Goods and intermediary fees | Preserve separate fields for goods proceeds, buyer-paid or seller-paid intermediary fees, freight, taxes, refunds, credits and pass-through amounts. Use actual fee reconciliation to support the service record. Gross bid, money routed for the seller, price discounts, grade and appliance value supply no physical driver, second product output or avoided burden. | lowes-purchase-terms; lowes-auction-11463; ghg-product-standard |
| a_failed_work | Relistings and closed cohorts | Attribute a lot's own unsuccessful listings, repeated checks and in-scope exceptions to that lot. For a representative cohort include attributable failed, canceled and withdrawn lot activity, with zero outputs from those lots, and shared work assigned to that cohort. Track cross-period lots to a known outcome and explain carry-in, carry-out and unmatched residuals. Do not transfer unrelated failures into a single-lot inventory or omit platform-wide activity from the shared resource denominator. | lowes-purchase-terms; lowes-auction-faq; ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_lot | operate_auction | Completed eligible lot | Mandate, award, order and receipt trail | Persistent lot/order and event keys, role and eligibility, listing and final manifest versions, item and grade records, award time and winner key, goods and fee payer and amounts and currency, payment confirmation, credits, freight and tax fields, transfer terms, receipt and discrepancy status | Match seller and operator mandate and manifest to effective award notice or order, settled ledger, reconciled fee, and buyer or carrier proof of delivery plus discrepancy reconciliation. Preserve redacted records or auditable source keys. | Item(s) | Each event | Mandate to handoff and in-scope case closure | Intermediary, seller, buyer and carrier evidence interfaces | per reference flow | Dated matched records and explicit resolution or state of non-completion |
| cp_activity | operate_auction | Task and allocation driver support | Staff, system and provider logs | Event and lot keys, task, actor, site, period, verified time or resource driver, outcome, supplier coverage, workload cohort and shared pool totals | Join actual staff and system work and supplier duties to lot stages or a documented comparable cohort. Match failed and relisted events to the lot. | h | Each event or measured interval | Matched resource and lot periods | All in-scope operating sites and suppliers | per reference flow | Work log, reconciled population, attribution and overlap record |
| cp_office_power | operate_auction | Workplace electricity | Meter and workplace logs | Site and voltage, kWh, time interval, covered equipment, activity drivers and population | Reconcile site meter, logged use and represented loads, with submetering when available. | kWh | Each meter interval | Matched resource and lot periods | Actual operator office or remote work sites | per reference flow | Meter, supply record and site attribution |
| cp_device | operate_auction | Laptop manufacturing share | Asset and utilization record | Configuration, mass, actual assigned use, expected service life and total use on the same basis | Match asset and manufacturer data to measured activity. Record lifetime basis and uncertainty. | kg | Each used asset | Lot work and device service life | Actual equipment use sites | per reference flow | Asset and utilization records and matching upstream scope |
| cp_compute | operate_auction | Hosted compute | Supplier workload and metering export | Service, region, tenant, workload keys, processor capacity or usage, processor hours, matching interval and other workloads | Reconcile assigned or used virtual processor time with supplier meters and matching resource basis. Document attributable failed workloads and shared capacity. | vCPU-hour | Each metering interval | Matched resource and lot periods | Hosting regions and covered service | per reference flow | Tenant metering, case activity and matched supplier boundary |
| cp_storage | operate_auction | Hosted records | Storage metering | Region, assigned volumes and interval hours, backups, replication and retention boundary | Integrate recorded volume over time and identify backups or replicas covered by the upstream dataset. | GB h | Each measured interval | In-scope storage intervals | Hosting regions and attributable records | per reference flow | Supplier usage export and coverage |
| cp_network | operate_auction | Network transmission | Traffic metering | Network segment, endpoints and direction, interval bytes, cache and overlap | Reconcile attributable byte counts with the corresponding network layer and exclude duplicate segment coverage. | GB | Each measured interval | In-scope transmission intervals | Actual networks and supplier geography | per reference flow | Metered traffic export and supplier boundary |
| cp_handling_power | incidental_handling | Site electricity | Site meter and custody/work records | Site, custody, responsible party, kWh, interval, equipment charges, actual resource and total drivers | Match attributable handling or staging time and equipment operation to meter readings with duplicate charge records removed. | kWh | Each meter interval | Matched site and lot periods | Actual intermediary handling sites | per reference flow | Power meter and evidence of mandate and activity |
| cp_wrap | incidental_handling | New LLDPE film consumed | Stock and usage records | Site, polymer, weight issued, unused return, waste and film handed over, lot key | Weigh and reconcile the film drawn, returned unused, present on goods and separately discarded. | kg | Each recorded issue or lot | Actual in-scope handling window | Verified wrapping site | per reference flow | Identified polymer, mass record and lot usage |
| cp_waste | incidental_handling | Waste LLDPE film | Weighing and transfer record | Site, polymer, mass, transfer date, treatment and recipient, driver for shared stream | Weigh separately or apportion the weighed segregated stream on the physical use basis. Match treatment records. | kg | Each lot or measured waste batch | In-scope waste generated and confirmed route | Handling site and receiving waste facility | per reference flow | Weight, stream identity and treatment documentation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_count | completed_auction | Count distinct persistent qualifying lot keys once after matching the final valid award, reconciled goods and fee records, transfer and accepted handoff. Aggregate delivery splits or replacement awards for the original lot under one reference only if the final award and scope remain one eligible sale to one buyer. A zero eligible count yields no reference flow. | cp_lot | eligible completed lot count | lowes-purchase-terms; lowes-auction-faq; lowes-receiving |
| calc_pool | shared resource amounts | For each measured pool and interval, deduct already direct quantities and their corresponding activity. Allocate the remaining quantity using the lot's remaining driver divided by the total remaining driver for all covered workloads. Reconcile allocated shares plus any separately disclosed residual to the measured remainder. Match energy supply, digital usage, site and equipment scopes. Multiply attributed kWh by 3.6 for MJ. | cp_activity, cp_office_power, cp_device, cp_compute, cp_storage, cp_network, cp_handling_power, cp_waste | attributable exchange in its inventory unit | ghg-product-standard |
| calc_normalize | all inventory amounts | Sum actual attributable quantities for one completed lot and report per reference flow. For a representative average, declare a route and grade-matched cohort with a lot-mandate window, follow each lot to eligible completion or a documented other outcome, retain related exception and zero-output work, and divide matched quantities by the unique eligible completed lot count. For each pool distinguish the activity denominator from this output count. Disclose excluded or unreconciled resources and unfinished lots. | cp_lot, cp_activity and attributable exchange quantities | amount per reference flow | ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_match | Completed transaction and goods status | Verify seller and reseller roles, versions, manifests, accepted award, settled goods payment, separate fee reconciliation, title and risk and actual receipt, plus any negotiated adjustment. A public listing, end marker, bid screen or general fee policy is insufficient to qualify the lot. | Matched mandate, authorized award or order, payment and fee ledger, receipt and reconciled discrepancies |
| dq_amounts | Physical and procured resources | Distinguish evidenced zero, inapplicability and missing quantities. Verify actual sites, grid and hosting regions, task or workload records, meters, material use, responsible providers and whether purchased inventories already cover components. No default physical quantities follow from price, advertised condition or appliance counts. | Meter, supplier usage export, asset and consumables records, actual responsibility and boundary evidence |
| dq_cohort | Shared pools and comparison | Document the eligible lot population and its outcomes, period, numerator and all users in each measured pool, attribution quality, residuals and uncertainty. Compare service types only with comparable grade, lot scope, intermediary duties and delivery proof. | Allocation reconciliation, actual provider records and sensitivity assessment |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | Route and responsibility | Require one manifest-defined and condition-defined major appliance lot, one qualifying business resale buyer and a seller acting as goods principal independent of the service operator. Reject own-account resale, mixed merchandise or scrap lots and single-package records that cannot separate independent freight, seller activities or buyer work. | unsd-cpc3-85514; lowes-purchase-terms; lowes-auction-faq |
| v_complete | Completion and exceptions | Require one effective award, matched settled goods payment, fee line and payer with payment or documented net settlement, transfer evidence and accepted receipt for the same lot. Resolve material mismatches or record no eligible output. Do not infer receipt from a scheduled or dispatch event, or operation of the appliances from receipt. | lowes-purchase-terms; lowes-auction-faq; lowes-receiving |
| v_amount | Resource evidence | Require actual resource and driver evidence, spatial and temporal compatibility, matching units, overlap checks and a reconciled class of completed outputs for normalization. Report missing material input amounts and background matches. Do not derive resource or freight quantities from a fee, bid, advertised units, receipt alone or calendar auction length. | lowes-auction-11463; ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional unit process for one qualifying completed wholesale auction intermediation service or a documented matched average |
| downstream_use | Intermediary contribution in a resale supply chain with appliance, seller, freight and buyer processes linked separately when included in the study |
| allowed_use | Quantify or compare comparable service contracts when closure, lot and provider boundary evidence and inventory coverage align |
| excluded_use | Appliance or freight footprint, own-account margin, repair or waste service, proceeds forecasting, assumed avoided product manufacture or disposal |
| required_metadata | Reference qualifiers, lot and manifest scope, actor and site responsibilities, dates and terms version, exchange and supplier boundaries, coverage and transaction evidence |
| required_quality_disclosure | Evidence provenance and access limits, absent physical amounts, cut-offs, split and relisted events, allocation drivers and residuals, cohort details and uncertainty |
| update_trigger | Material change in auction/payment/transfer route, lot type and condition, site and supplier model, boundary evidence or representativeness |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85514 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=450), PDF p. 450, class 8551 and subclass 85514 | Parent wholesale intermediation branch and appliance subclass title |
| lowes-purchase-terms | standard | [Lowe's Liquidation Terms of Purchase](https://bstock.com/lowes/terms-of-purchase/), marked updated 20 October 2019, and [the corresponding PDF](https://docserv.bstock.com/v1/documents/69b84d90b98375f100509888), §§1.1, 2.2, 3.1–3.3, 4.1–4.3 and 5.1–5.4 | Product principal and platform roles, award and nonpayment, payment, title and risk, acceptance and disputes under that posted version. Require the terms actually applicable to the order. |
| lowes-auction-11463 | dataset | [Lowe's Liquidation auction archive #11463](https://bstock.com/lowes/auction/auction/view/id/11463/), 26 February 2026, title, close date, fee and bid confirmation panels | An actual ended appliance listing, advertised lot count and grade, and separate fee category. The public record stops before authenticated award, payment and handoff. |
| lowes-appliance-archives | dataset | [Lowe's Liquidation appliance marketplace](https://bstock.com/lowes/appliances/) and [Hayward listing 69884-LJ9-T58M](https://bstock.com/buy/listings/details/6afc745a54510b4dac19e59b), 19 November 2026, Manifest, Details and ended-auction panel | Corroborates channel activity, declared lot composition and bidding under a distinct lot key, without a payment or receipt trail |
| lowes-auction-faq | handbook | [Lowe's Liquidation FAQ](https://bstock.com/lowes/faq/), applying, current bid, winning notification, payment, post-payment, shipping and order dispute entries | Reseller qualification, use of order and settlement records, distinctions among bidding, notification, release and shipment, and separate buyer receipt evidence |
| lowes-receiving | handbook | [Lowe's Liquidation Receiving Procedures](https://bstock.com/lowes/receiving-procedures/), shipment verification, delivery receipt or bill of lading, condition documentation and reporting | Supports distinct receipt evidence and post-handoff condition disputes. Use the terms applicable to the order for timing. |
| bstock-camden-buyer | literature | [B-Stock, Buyer Spotlight: Jeff Miars, Camden Appliances](https://bstock.com/blog/buyer-spotlight-jeff-miars-camden-appliances/), account of purchasing via B-Stock appliance marketplaces | Named B2B buyer account of actual sourcing through the platform, including Lowe's, with no link to lot #11463 |
| camden-resale | dataset | [Camden Appliance, Scratch & Dent Center](https://www.camdenappliance.com/catalog/special/brandsource_point_of_sale_marketing/Scratch%20and%20Dent), reseller's own channel | Corroborates reseller role, with no auction order evidence |
| ghg-product-standard | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf), chapters 7–9 | Service boundary, data collection and subdivision or physical attribution of shared resources |
