---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-textiles-clothing-and-footwear
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Online wholesale intermediation for new ready-to-wear clothing

## 1. Scope and Applicability

Use this method when a paid online intermediary connects a brand or apparel wholesaler with an independent retailer buying new finished ready-to-wear garments for resale. The seller and retailer contract directly for the garments; the intermediary never takes title and can evidence a distinct service fee paid or retained for the completed seller order. The service includes order routing, coordination of the seller's acceptance, and reconciliation of the final order and fee. Apply to seller orders composed wholly of finished new clothing with auditable style, colour and size lines. Exclude textiles sold by length or weight, footwear, fashion accessories, second-hand goods, and mixed seller orders containing goods outside scope. CPC 3.0 85513 also covers wholesale intermediation for textiles and footwear. This PCR covers a narrower scope. Source `unsd-cpc3-85513`.

Paris Fashion Shops (PFS) hosts E&F buyer reports open only to customers who placed an order with the seller. The 17 August 2026 report describes two actual orders, including dresses and T-shirts that the retailer's customers liked. The 22 October report describes conforming delivery of knitwear, and the 6 November report describes a remaining shortage after another delivery on the same order. These are buyer observations at seller level. The public listing's garment is a different evidentiary item. The PFS terms published for 26 October 2026 expressly exclude platform ownership and describe bilateral sales, order confirmation and seller invoice arrangements. The seller settlement guide refers to dispatch from a PFS warehouse. Where the operator also supplies physical fulfillment, substantiate the split from platform activity using the actual record. Seller help documents per-order commission, net payout and settlement handling for disputes. Use the actual contract version, order, fulfillment, credit and fee records to prove the modeled case. The public reports establish delivery and trading activity. Private settlement records and foreground meter data must be collected separately. Sources `pfs-ef-buyers`, `pfs-terms`, `pfs-commission`, `pfs-settlement` and `pfs-claims`.

In a separate historical French example, LFC retailer Robin Chauvin reports initial purchases, some direct payments and rapid restocking through Ankorstore for a boutique centred on men's ready-to-wear that also stocked other goods. Ankorstore's historical terms describe the brand-funded service and absence of platform title, possession and stock. Treat the interview and terms as corroboration of the business model. A particular seller order or handling mode requires its own evidence. Sources `ankor-lfc-2024` and `ankor-historic-terms`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-textiles-clothing-and-footwear |
| classification_refs | CPC 3.0 85513, Intermediation services for wholesale trade of textiles, clothing and footwear (narrower scope) |
| covered_products | Online, fee-paid wholesale transaction intermediation for a seller order of new ready-to-wear clothing sold by one brand or apparel wholesaler to one independent retailer |
| excluded_products | Title-taking wholesale, retail or consumer intermediation, clothing supply, raw or intermediate textiles, footwear, fashion accessories, used clothing, mixed seller orders outside scope, stand-alone directories or advertising, separate financing, and physical fulfillment |
| representative_product | Settled wholesale intermediation service for one new ready-to-wear seller order |
| production_route | Maintain relevant seller listing and access → route retailer order to seller → coordinate acceptance and exceptions → document accepted receipt and reconcile seller and service-fee settlement |
| market_state | Seller order accepted by the seller and closed with evidenced retailer acceptance of the final retained lines, seller settlement and a settled positive intermediation fee |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Facilitate one direct wholesale seller order of new finished ready-to-wear clothing between one seller and one independent retailer, with accepted receipt and reconciled seller and service-fee settlement |
| How much | One qualifying seller order. Record the actual line count and accepted garment quantity by style, colour and size. |
| How well | Trace the same seller-order key through the seller's acceptance, the retailer's acceptance of the final retained lines or the applicable evidenced contractual closure, final invoice and credits, seller payout and retained or paid service fee. Resolve all open claims affecting these records. At least one clothing line has retained units and the final net intermediation fee is positive. |
| How long or cycle | From submission of the seller order to documented closure including material corrections and final fee reconciliation by the declared cutoff. Include attributable preparatory and shared platform activity in the inventory. Multiple parcels, adjustments or payment events for the same order remain one service output. |
| reference_flow_link | `settled_order` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Settled wholesale intermediation service for one new ready-to-wear seller order |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Intermediary, contractual seller and independent retailer roles; sales and fee agreement versions and geography; no intermediary title; seller-order key or controlled reference; declared garment and size/colour-line profile and final retained quantities; initial order or reorder; support and logistics responsibility; acceptance and settlement dates and evidence references; treatment of disputes/credits; cutoff, sample selection and platform operation and hosting regions |

The unit `item` counts an order-level service. Product quantities, parcels, platform sessions, financial transactions and multi-seller basket identifiers describe the work and cannot substitute for the seller-order count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| order_count | reference product | Number of items | item | Count one distinct qualifying seller-order key from cp_order after acceptance and fee settlement. Use per reference flow normalization. |
| electricity_conversion | office_electricity; hosting_electricity | Net calorific value | MJ | Collect metered electricity in kWh and convert 1 kWh to 3.6 MJ. Retain the site, supply and voltage. |
| hardware_mass | laptop_share; server_share; retired_laptop | Mass | kg | Use actual configuration-specific net mass in kg. Apply lifetime use share to manufactured equipment and a separately evidenced waste allocation to actual retirement. |
| cloud_usage | hosted_compute | Time | h | Use recorded instance-hours for the specified configuration and region. Convert instance-minutes to hours by dividing by 60. Use a matched service dataset on the same basis. |
| storage_usage | hosted_storage | Storage capacity-time | GB h | Multiply capacity by elapsed hours at the same storage tier and location. State whether the provider reports decimal or binary capacity and convert consistently using bytes. |
| transfer_usage | hosted_data_transfer | Transferred data volume | GB | Use actual transferred bytes divided by one billion for decimal GB, matched by direction and network path. Keep incompatible usage bases separate. |
| payment_events | payment_processing | Number of items | item | Count billable technical events by the supplier's documented unit. Split authorization, capture and refund where their units or resource profiles differ. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Eligible professional parties, a versioned seller garment listing, and a retailer's submitted wholesale seller-order request with traceable style, colour, size and quantity lines |
| starting_condition_role | The request starts the attributable transaction. Include the evidenced share of eligibility checks, seller listing maintenance, catalogue/search and other supporting platform work serving the scoped orders. |
| product_classification_scope | Paid no-title online intermediation for new finished ready-to-wear garments for independent retailer resale, a subset of CPC 3.0 85513 |
| recursive_input_rule | Record an attributable outsourced technical operation once as a matched upstream service or replace it with its disaggregated inventory. Reconcile embedded facility, equipment, network and operational layers. |
| upstream_dataset_requirement | Match the energy market, voltage, time, technology, equipment configuration, service unit and included processes as applicable. Disclose any unmatched layer and its expected significance. |
| disclosure | Identify the actual contract, title and handling separation, evidence of closure, resource and supplier boundaries, retained records, allocation choices, cutoff and unresolved layers. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_matching | platform listing and transaction | Include the intermediary's supplier and retailer verification, active listing validation and indexing, order routing, acceptance messaging, status tracking, and case handling. Attribute the relevant annual or shorter period of shared work, including demand generation within the core marketplace. Partition separately sold advertising and unused or out-of-scope listings where evidence supports subdivision. | pfs-terms; ankor-historic-terms; ghg-product-standard-2011 |
| b_title | garment and fulfillment boundary | The seller and retailer have the goods sale. Keep production, seller stocks and stock losses, picking, packing, carrier movements, optional consolidation or storage, physical returns and downstream retail outside this service. Verify a route without intermediary title and separate physical fulfillment activity and burdens even when another service of the same provider performs them. Include only the intermediary's digital status and exception work for those interfaces. A bundled route without a defensible split falls outside this method. | unsd-cpc3-85513; pfs-terms; ankor-historic-terms; pfs-claims |
| b_settlement | records and financial flows | Include the attributable electronic invoice, payout and fee reconciliation and technical processing needed to close the platform order. Charge, discount, tax, payout, financing principal and interest are monetary records. Separate standalone credit, payment products and their charges from the reference service. Use the price and seller records to demonstrate the service transaction. | pfs-terms; pfs-commission; pfs-settlement |
| b_resources | owned and purchased infrastructure | Bring in actual intermediary workstations, electricity, hosting and attributable storage, backup and network resources. Screen separately for measured heat, cooling water, backup fuel, refrigerant loss, printing, electronic waste and other material resources. For each applicable layer add individual exchanges with evidence and corresponding upstream links. Leave unresolved layers visible. Never infer physical flows or direct emissions from an invoice, an event count or electronic delivery. | gsf-sci-1-1-0; ghg-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare | Maintain scoped participants and garment listings | required | Assign the documented share of onboarding, listing and search work supporting this service | pre-order support | per reference flow |
| route | Route order and coordinate seller acceptance | required | Trace versioned SKU and size lines, seller acceptance, fulfilment status messaging and exceptions | transaction work | per reference flow |
| close | Reconcile receipt, credits and fee settlement | required | Resolve claims affecting accepted lines, invoices or settlement before counting the output | final order intermediation output | per reference flow |
| support | Supply platform and operator resources | required | Include disjoint resources of the applicable owned and supplier routes | shared or dedicated supporting inventory | per reference flow |

### Process: Maintain scoped participants and garment listings (`prepare`)

#### Inputs

##### Product flows

Record access validation, listing moderation, indexing and attributable queries. Preserve seller, listing and category tags and record operator or workload drivers. The seller's ready-to-wear catalogue data describe the information starting condition.

### Process: Route order and coordinate seller acceptance (`route`)

#### Outputs

##### Product flows

Retain the seller's decision, versions of style/colour/size lines, and messages for partial acceptance, stock substitution, release and shipment status. Record these as linked order events. The seller's physical dispatch remains a different operation.

### Process: Reconcile receipt, credits and fee settlement (`close`)

#### Outputs

##### Product flows

###### Settled wholesale intermediation service (`settled_order`)

The closed seller order, accepted final lines, seller settlement record and paid or retained fee together evidence one service. Full cancellations, wholly returned orders, trials and unresolved orders contribute no completed service at the cutoff.

- Selected flow: Settled wholesale intermediation service for one new ready-to-wear seller order
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_order`
- Sources: `unsd-cpc3-85513`; `pfs-terms`; `pfs-commission`; `pfs-settlement`
- Range: Defined reference count for one eligible closed seller order
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: item
  - Basis: per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `pfs-terms`; `pfs-settlement`

### Process: Supply platform and operator resources (`support`)

#### Inputs

##### Product flows

###### Intermediary office electricity (`office_electricity`)

Include metered electricity attributable to staff processing and the relevant share of office loads. Select the electricity exchange only after confirming the office supply and voltage.

- Selected flow: Office-supply alternating current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable metered office electricity converted from kWh to MJ per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office`
- Sources: `ghg-product-standard-2011`

###### Operator-hosted site electricity (`hosting_electricity`)

Use when the intermediary operates the host facility. Partition attributable IT and overhead loads once. Verify the delivered electricity supply, voltage and geographic market.

- Selected flow: Hosting-site-supply alternating current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable metered hosting-site electricity converted from kWh to MJ per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_host`
- Sources: `gsf-sci-1-1-0`

###### Purchased virtual compute instance service (`hosted_compute`)

Use an evidenced supplier instance configuration, ordered service and actual instance-hours. Check the supplier data's energy, cooling and equipment coverage. Separately measure purchased storage or data transfer omitted from this compute service and link each distinct exchange once.

- Selected flow: Purchased virtual compute instance service
- Flow property / unit: Time / h
- Amount rule: Attributable instance-hours of the configured service per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cloud`
- Sources: `gsf-sci-1-1-0`; `ghg-product-standard-2011`

###### Purchased hosted object storage service (`hosted_storage`)

Use when the intermediary purchases object storage outside the matching compute service. Track actual provider-metered capacity, storage tier, region, attributable copies and their billed duration. Include replicas or backups only to the extent the provider's unit and linked service inventory do not already account for them.

- Selected flow: Purchased hosted object storage service
- Flow property / unit: Storage capacity-time / GB h
- Amount rule: Attributable storage capacity multiplied by hours, in decimal GB h per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_storage`
- Sources: `gsf-sci-1-1-0`; `ghg-product-standard-2011`

###### Purchased outbound platform data transfer (`hosted_data_transfer`)

Use when the intermediary buys separately recorded outbound delivery of catalogue, order or support data. Match the provider's served network segment and region. Add a separate exchange for other material network paths that the purchased outbound service does not include.

- Selected flow: Purchased outbound platform data transfer service
- Flow property / unit: Transferred data volume / GB
- Amount rule: Attributable decimal GB of data transferred on the matched path per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transfer`
- Sources: `gsf-sci-1-1-0`; `ghg-product-standard-2011`

###### Purchased electronic payment transaction processing (`payment_processing`)

Include the intermediary's attributable purchased technical processing of qualifying order events, including actual reversals. A provider handling a batched payment can serve several seller orders; attribute each event only once using representative event workload. Exclude separate credit provision and avoid duplicating the supplier's embedded layers.

- Selected flow: Purchased electronic payment transaction processing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable processed events by supplier scope and unit per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_payment`
- Sources: `pfs-settlement`; `ghg-product-standard-2011`

###### Operator laptop manufacture share (`laptop_share`)

Use for the configured operator-owned laptop when its manufacture is not included in a purchased service. Attribute by observed use and supported service life.

- Selected flow: Portable laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Attributable net laptop mass per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `gsf-sci-1-1-0`

###### Operator-owned rack server manufacture share (`server_share`)

Use only for the configured server owned by the intermediary. Separately account for material storage appliances and network equipment where they are not part of its manufactured configuration.

- Selected flow: Rack-mounted server computer
- Flow property / unit: Mass / kg
- Amount rule: Attributable net server mass per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `gsf-sci-1-1-0`

#### Outputs

##### Waste flows

###### Separately collected retired operator laptop (`retired_laptop`)

Use documented retirement and weigh the whole device as transferred to the treatment route. Keep a removed battery or other separately transferred component in its own row and reconcile weights. Where no retirement occurred in the observation record, disclose the coverage of equipment retirement when reporting life-cycle completeness.

- Selected flow: Separately collected waste laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured net mass of separately collected waste laptop per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_separate | platform, fulfillment and other services | First subdivide workload, meters, supplier records and operator time by service activity. Match the intermediation activity ledger with its cost centre or equivalent operating records. Reconcile that attribution with charges for physical fulfillment, advertising, credit and other services. Monetary ledgers delimit service responsibility; use measured activity or physically motivated drivers to allocate environmental quantities. Garment value, commission rates and margin do not estimate physical load. | pfs-terms; pfs-commission; ghg-product-standard-2011 |
| a_pool | shared equipment, staff, and platform load | Directly assign dedicated measurements first. Attribute the remaining office loads by evidenced power-weighted workstation time and applicable facility drivers; compute by measured energy or configuration and load-adjusted compute time; storage by allocated capacity-time; network by transfer volume within a comparable network path. For order review, support and shared payments use measured handling effort or calibrated events weighted by resource demand. Share listing/search work across all measured beneficiary categories with evidenced workload. Reconcile included, other-beneficiary and unresolved idle shares to each original pool. | ghg-product-standard-2011; gsf-sci-1-1-0 |
| a_attempts | retries, complaints, cancelled and fully returned orders | Attach amendments, support tickets, substitutions, refunds and retry work to the originating seller-order key. Retain the environmental load of a zero-output attempt in the matched service cohort when it was undertaken to deliver that service. Attribute abandoned search and verification work when an evidenced cohort-level link exists. Disclose orphan workload and unresolved shares explicitly. | pfs-ef-buyers; pfs-claims; pfs-commission; ghg-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | close | settled_order | order event, acceptance, invoice and payout ledger | coded party and seller-order keys; listing version; each SKU/style/colour/size; ordered/accepted/returned quantities; acceptance, claims and credits; line totals, fees and seller settlement references; payout batch; cutoff and logistics role | Join versioned seller, buyer and platform records and reconcile separate service fee and seller order invoice to the seller payout. Validate explicit acceptance or the documented contract rule and actual closure evidence. Retain links to unsuccessful attempts. One count per eligible closed seller-order key; work normalized per reference flow. | item | each submitted seller order and case event | submission window plus follow-up to declared cutoff | applicable market, platform and professional counterparties | per reference flow | applicable contracts and redacted acceptance/order, invoice, fee, payout and correction records |
| cp_tasks | prepare | transaction workload | service activity ledger | listing/party/category keys; event type; order ID where applicable; staff minutes; measured or calibrated resource driver; cost centre and exclusions | Tag task and platform workload by commercial service and reconcile the responsibility split and operating pools, including work with no order output. | min | each workload interval and manual task | same observation and follow-up intervals as the resource pools | actual operator teams and technical sites | maintain separate pools by supported service and resource | logged driver, task tags and reconciled scope |
| cp_office | support | office_electricity | meter and workplace records | office site, supply and voltage; period kWh and task/device use; other beneficiaries | Read calibrated submeter or bounded office meter and compare dedicated and shared quantities. Sum disjoint shares per reference flow. | kWh | each meter period | actual workflow observation and follow-up | provider office sites | per reference flow | meter records and driver reconciliation |
| cp_host | support | hosting_electricity | facility and infrastructure logs | actual region, voltage, facility and ICT kWh, meter boundary, compute load, storage capacity-time and network scope | Prefer facility/submeter reconciliation. Apply verified same-site/same-period PUE once only to measured ICT electricity lacking the facility overhead layer. Keep measured and estimated layers distinguishable. Sum by resource and supply per reference flow. | kWh | each period and hosting workload | observation and allocated availability, retries, backups and retention | operator-hosted sites | per reference flow | measured electricity, dispatch/usage tags and overhead evidence |
| cp_cloud | support | hosted_compute | supplier usage and boundary evidence | supplier instance type, region, allocated instance time and utilization, reserved capacity, cooling, equipment, electricity and separately served resources | Reconcile the allocated runtime and evidenced reservations against the actual supplier-metered pool. Check embedded and omitted layers against supplier inventory. Aggregate the same configuration and region per reference flow. | h | each workload and supplier period | observation, follow-up and attributable provisioned capacity | actual purchased hosting regions | per reference flow | supplier usage export and matched background service |
| cp_storage | support | hosted_storage | supplier storage usage and service inventory | storage tier, account, object and region; timestamp; allocated capacity in bytes; duration in hours; copies and retention; supplier unit and included layers | Match order/service tags or evidenced shared capacity use. Integrate metered capacity over the relevant period, then convert the reported capacity consistently to decimal GB. | GB h | each usage interval and supplier period | storage through the declared cutoff, including attributable backups and retention | actual purchased storage regions | per reference flow | measured capacity, allocation evidence and matched inventory |
| cp_transfer | support | hosted_data_transfer | supplier network transfer logs | time, bytes, direction, path and region; service and activity tag; cache/replica boundary and supplier coverage | Match attributable bytes to the provider-billed boundary, including relevant retries. Convert to decimal GB and reconcile byte counts without counting the same network layer twice. | GB | each measured interval and supplier reporting period | observation and follow-up through the cutoff | purchased network path and actual supplier regions | per reference flow | supplier usage statement, disjoint path and matching inventory evidence |
| cp_payment | support | payment_processing | processor event and service ledger | hashed event ID, event type and date, seller-order and batch linkage, provider service unit, embedded inventory, refunds and reversals | Match processor records to the order through controlled references; split batched event quantities with a supported workload driver. Establish supplier inventory on the same scope. Sum like event quantities per reference flow. | item | each attributable event and provider reporting period | order intake through documented closure | contracted provider and applicable processing locations | per reference flow | redacted event trace, service unit and supplier inventory |
| cp_assets | support | laptop_share; server_share | asset and utilization ledger | site, asset and hardware configuration; net kg; measured use or capacity-time; lifetime pool and evidence | Weigh actual configuration or use traceable configuration-specific mass; estimate lifetime only from supported equipment records. Preserve allocation totals over all beneficiaries. Aggregate allocated mass by equipment type per reference flow. | kg | each configuration and share period | installed life with observed and projected intervals distinguished | operator-owned sites and devices | per reference flow | asset records, mass and driver evidence |
| cp_waste | support | retired_laptop | retirement and transfer ledger | retirement date; configured device mass; route and receiver; components removed; allocation across device use | Read mass and treatment from actual transfer record and reconcile the device's recorded use. Account separately for differences in waste-treatment scope. Aggregate attributed waste mass per reference flow. | kg | each retirement event | evidenced retirement and relevant service-life allocation | actual operator and treatment location | per reference flow | transfer evidence and reconciled mass ledger |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| seller_reconciliation | settled_order | Match accepted and retained quantities by versioned SKU. Reconcile the final seller invoice and credit records to the seller net payout after actual documented fee and other deductions or additions. Trace order shares of batched payouts and resolve unexplained differences before counting. Count one distinct key only if all closure conditions are met. | cp_order | item per reference flow | pfs-terms; pfs-commission; pfs-settlement |
| asset_pool | laptop_share; server_share; retired_laptop | Multiply the evidenced configuration mass or actual waste mass by the attributable share of the corresponding lifetime use pool. Check that fractions across disjoint uses sum to at most one; disclose residual or future uses. | cp_assets; cp_waste; cp_tasks | kg per reference flow | gsf-sci-1-1-0; ghg-product-standard-2011 |
| apportioned_pool | shared pools | Subtract direct assignments from each measured resource pool. Multiply its shared remainder by the in-scope driver divided by the compatible driver for all beneficiaries in the same interval. Add direct quantities. Keep resource pools and sites disjoint and report unexplained residuals. | cp_tasks; cp_office; cp_host; cp_cloud; cp_payment | resource quantities in original units per reference flow | ghg-product-standard-2011; gsf-sci-1-1-0 |
| electricity_mj | office_electricity; hosting_electricity | Use attributable office and facility kWh; apply substantiated same-site and same-period dimensionless PUE once only if the hosting data meter ICT load without overhead. Multiply by 3.6 MJ/kWh for each electricity supply. | cp_office; cp_host | MJ per reference flow | gsf-sci-1-1-0 |
| separate_items | hosted_compute; payment_processing | Use actual supplier-region instance-hours or distinct processor-event counts, partitioned using evidenced workload. Match the service units and omit stand-alone resource exchanges already covered by the selected supplier service. | cp_cloud; cp_payment; cp_tasks | h of configured service or item of processing per reference flow, respectively | ghg-product-standard-2011; gsf-sci-1-1-0 |
| storage_capacity_time | hosted_storage | Convert attributable measured storage capacity to decimal GB and multiply by the hours in each same-tier interval. Sum compatible intervals. Account for copies and equipment overhead once across the provider and separate supply. | cp_storage; cp_tasks | GB h per reference flow | gsf-sci-1-1-0; ghg-product-standard-2011 |
| outbound_transfer | hosted_data_transfer | Divide attributable outbound bytes by one billion and sum by comparable purchased path and region. Reconcile with supplier scope and do not add overlapping compute or purchased network layers. | cp_transfer; cp_tasks | GB per reference flow | gsf-sci-1-1-0; ghg-product-standard-2011 |
| cohort_mean | repeated orders | Select comparable seller requests by submission date, keep all relevant attempts in that cohort and follow them to the common declared closure policy. For each exchange divide the attributable cohort quantity, including unfinished or rejected work by the cutoff, by the positive count of unique eligible settled orders from the same cohort. Record outstanding work and recalculate if a material late adjustment changes acceptance or inventory. | cp_order; cp_tasks; cp_office; cp_host; cp_cloud; cp_storage; cp_transfer; cp_payment; cp_assets; cp_waste | each exchange quantity in its own unit per reference flow | pfs-claims; ghg-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_order_trace | settled_order | Preserve an auditable chain from style/colour/size quantities and acceptance through final credits, seller settlement and fee. Retain only pseudonymous or aggregate references in shared datasets. Buyer reports, a pro forma invoice, or a fee schedule cannot substitute for the actual closure trail. | cp_order |
| dq_coverage | shared and purchased operations | Reconcile platform activity and resource pools, disclose measurement versus estimation, incomplete supplier coverage and uncertainty. Test material shared allocations against a plausible alternative and record sensitivity. | cp_tasks; cp_office; cp_host; cp_cloud; cp_storage; cp_transfer; cp_payment; cp_assets; cp_waste |
| dq_comparability | repeated orders | Disclose distribution of lines, garment units, first orders and reorders, cancellation and dispute intensity, service boundary and geography. Use a separate cohort where materially different workload or included services would obscure the ratio. | cp_order; cp_tasks |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_title_order | applicability and settled_order | Verify professional parties, independent retailer resale, seller title chain, fee agreement and all in-scope style/colour/size lines. Check the final accepted quantities, closure records, settlement and separate fee under the agreement applicable to that order. Reject mixed seller orders, non-qualifying outputs, duplicates and any intermediary title. | unsd-cpc3-85513; pfs-terms; pfs-commission; pfs-settlement |
| v_attempts | numerator and denominator | Require the same eligible cohort and cutoff for work and orders. Check partial returns or split shipments remain attached to the original key and fully returned, rejected or open orders contribute zero to the count. Check late-event disclosure. | pfs-ef-buyers; pfs-claims; ghg-product-standard-2011 |
| v_layers | operational inventories and allocations | Verify physically meaningful drivers, amounts and unit conversions, partitioned meter and supplier boundaries, no double accounting of logistics and hosting, valid numerator and positive denominator, and treatment of unresolved layers. Check evidence before deriving empirical ranges; a commission or gross merchandise amount cannot validate energy or materials. | ghg-product-standard-2011; gsf-sci-1-1-0; pfs-commission |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground inventory for one settled online wholesale intermediation service for a new ready-to-wear seller order, with matched upstream links |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Input representing a comparable paid order-level intermediation service with matched scope, workload, exceptions, sites and settlement boundary |
| excluded_use | Garment production, wholesale margin or garment value proxy, parcels or transportation, physical fulfillment, financial products, consumer retail, broader mixed trade and unlike service configurations |
| required_metadata | Reference qualifiers, sampled requests and closure counts, acceptance and settlement evidence references, accounting split, qualification date and source period, applicable rules, site and supplier scopes, and allocation/normalization drivers |
| required_quality_disclosure | Observed and estimated shares, unresolved identities or layers, excluded workloads, evidence limitations, uncertainty, and equivalence or coverage limitations |
| update_trigger | Material changes to order eligibility, participant/title or handling responsibilities, payment/closure rules, architecture, fees and separately supplied services, allocation drivers, order profile or actual lifecycle inventory |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-85513 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, p. 450, division 85, group 855, class 8551 and subclass 85513, adjacent class 8552 p. 451; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=450 | Trade intermediation at wholesale, goods scope and separation from retail; the subclass entry gives its title without further detailed inclusions |
| pfs-ef-buyers | literature | Paris Fashion Shops, E&F seller reviews under ROBE PULL, review eligibility and entries dated 17 August, 22 October and 6 November 2026; https://parisfashionshops.com/fr/femme/produit/ef-robe-pull_6af36a48e2c0d?color=ECRU | Actual finished garment purchases and receipt in the wholesale channel and an example of a same-order shipment shortfall, based on seller-level reports without displayed SKU, agreed fee, logistics path or private acceptance evidence |
| pfs-terms | handbook | Paris Fashion Shops, general terms and terms of sale dated 26 October 2026, GTU preamble and sales terms preamble and sections 2.3–2.4 and 7; https://parisfashionshops.com/fr/conditions | Professional access, bilateral brand/wholesaler to retailer sale, intermediary role, marketplace order workflow, and seller responsibility; apply the actual dated agreement for a given order |
| pfs-commission | handbook | Paris Fashion Shops seller help, Est-ce que vous prenez des commissions ? fee, full withdrawal refund and timing provisions; https://faq-wholesaler.parisfashionshops.com/fr/inscription/est-ce-que-vous-prenez-des-commissions | Separate seller commission, refund treatment and net payout; collect the actual applicable fee rather than importing a rate |
| pfs-settlement | handbook | Paris Fashion Shops seller help, Quand puis-je recevoir les virements de mes commandes ?, sections on commission invoice and payouts; https://faq-wholesaler.parisfashionshops.com/fr/inscription/quand-puis-je-recevoir-les-virements-de-mes-commandes | Documents gross orders, marketplace commissions, net payout, suspension pending dispute resolution, settlement linkage and the separate PFS warehouse interface |
| pfs-claims | handbook | Paris Fashion Shops retailer help, Comment effectuer une réclamation ?, procedure for an order-specific claim after delivery; https://faq.parisfashionshops.com/fr/reclamation/detaillants/comment-effectuer-une-reclamation/ | Order-specific exception case and closure dependency; use the actual contractual window |
| ankor-lfc-2024 | literature | Ankorstore interview with Robin Chauvin, LFC, 26 February 2024, questions on brand selection, placing initial orders, restocking and payment; https://blog.ankorstore.com/retailers-stories-robin/ | Actual wholesale service use in a men's ready-to-wear retail context, with other categories also stocked and no disclosed seller-order or fee record |
| ankor-historic-terms | handbook | Ankorstore, historical retailer terms, sections 2.1–2.4; https://www.ankorstore.com/docs/legal/en/20211209_TOS_Retailer_EN.pdf#page=2 | Historical no-title and no-stock participant model, brand-paid purchase commission and professional eligibility |
| gsf-sci-1-1-0 | standard | Green Software Foundation, Software Carbon Intensity Specification v1.1.0, software boundary, energy, embodied emissions and quantification; https://sci.greensoftware.foundation/ | Software energy, evidence-based resource and hardware attribution; no default utilization, PUE or service life |
| ghg-product-standard-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 7–9; https://ghgprotocol.org/product-standard | Inventory boundary, activity collection and allocation, without asserting conformity |
