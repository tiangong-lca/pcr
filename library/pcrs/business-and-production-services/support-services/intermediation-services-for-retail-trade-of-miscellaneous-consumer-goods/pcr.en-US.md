---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-miscellaneous-consumer-goods
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Commission-based marketplace intermediation for single-guitar retail sales

## 1. Scope and Applicability

Use this PCR for a digital marketplace service that enables an independent U.S. retail merchant to sell one complete acoustic or electric guitar to a U.S. end consumer. The merchant and consumer are the parties to the sale. The platform acts as an intermediary, earns a separately evidenced commission from the merchant on the sale, holds no title to the guitar, and carries no merchandise stock for the sale. The merchant receives the listing, matching, order and closure service. A new or used playable instrument can qualify. Identify its condition and distinguish the route and resources where they differ.

CPC 3.0 subclass 85525 covers retail intermediation for miscellaneous consumer goods. The explanatory notes for the related specialized retail trade subclass 62259 explicitly include musical instruments in group 383. This musical instrument group includes string instruments and electrically amplified instruments. Subclass 62259 classifies a different supply, and group 383 identifies the goods involved. This PCR covers a narrower digital route under 85525 limited to fee-bearing domestic consumer guitar sales by independent merchants. Exclude wholesaling, B2B and private peer-to-peer sales, mixed or multiple-item orders, bare instrument parts, other goods, principal retail and any sale where the platform takes title or carries the stock. Exclude standalone promotion, listings or browsing without transaction intermediation, and the guitar's manufacture, renovation, transport, use and disposal.

Reverb's December 2024 guitar report ranks models including the Fender Player Telecaster by actual sold-item counts. Etsy's FY2024 filing describes Reverb as a two-sided musical-instrument marketplace with U.S. buyers and independent music stores. Its revenue-recognition note records seller transaction fees and payment processing fees separately, recognized upon consummation and net of refunds. A separate Reverb listing, 81951609, marks a new Fender Player Telecaster Electric Guitar in Polar White as sold by Huber Breese Music, Inc. in Fraser, Michigan. The merchant's own site confirms its retail guitar business. The public listing does not disclose the actual customer's market or status, accepted delivery, adjustments, or commission settlement, and its inclusion in the 2024 cohort is unverified. Use the public records to establish the route and specify what to collect. Require linked primary evidence for qualification and attributable inventory.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-miscellaneous-consumer-goods |
| classification_refs | CPC 3.0 85525 Intermediation services for retail trade of miscellaneous consumer goods, narrower scope |
| covered_products | Commission-based digital intermediation of one completed U.S. domestic consumer retail sale of a single complete playable guitar from an independent merchant |
| excluded_products | Title-taking and own-stock retail, B2B and private resale, unrelated goods, mixed or multiple-item orders, advertising alone, independently supplied payment processing and transport, and the guitar's life cycle |
| representative_product | One completed and accepted U.S. retail sale of a single guitar with positive net commission settled to a third-party marketplace |
| production_route | Qualify merchant and guitar listing → enable matching and order → verify acceptance or other disposition → reconcile the merchant commission and any adjustments |
| market_state | Accepted completed sale with verified net marketplace commission settlement by the reporting cut-off |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete the intermediary service for a single-guitar retail sale between a U.S. independent merchant and a U.S. end consumer, with a separately evidenced seller commission |
| How much | 1 completed commission-bearing retail intermediation service |
| How well | Link the eligible listing, parties and one-guitar order to acceptance and final disposition evidence. Verify the platform's intermediary role and positive net seller commission settled for the same order. At the evidence cut-off the accepted guitar must remain with the buyer and material disputes must be resolved. |
| How long or cycle | From eligible listing intake through matching and order handling to the later of accepted sale and reconciled commission settlement. Follow commission adjustments, refunds and dispute outcomes through the declared cut-off. For attempts without an accepted sale, track resources through disposition of the case or the cut-off. |
| reference_flow_link | completed_guitar_sale_intermediation |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed commission-bearing marketplace intermediation for one retail guitar sale |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | U.S. domestic market and reporting period, independent merchant and end-consumer roles, platform role and stock boundary, one complete guitar and condition, transaction channel and applicable fee terms, linked order and acceptance evidence, net commission settlement and adjustment status, cohort and evidence cut-off, resource coverage and evidence gaps |

The native count unit measures the completed service. A guitar, listing, session, offer, payment event, shipment or payout entry cannot provide an extra reference unit. Declare the required qualifiers in dataset metadata, process notes or the reference flow comment using protected evidence summaries.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| measure_service | completed_guitar_sale_intermediation | Number of items | Item(s) | Count eligible distinct completed orders from cp_close reconciled to cp_order. Consolidate split settlements, status events, retries and re-listings that represent the same sale. |
| measure_energy | platform_site_electricity | Energy | kWh | Collect metered electricity by site and period. If using measured device wattage by operating state and recorded hours, multiply watts by hours and divide by 1000 to get kWh. Reconcile against the matching meter boundary. |
| measure_processing | hosted_virtual_processing | Virtual processor time | vCPU·h | Sum metered virtual processor time for compatible service configurations and locations. Convert vCPU seconds to vCPU hours by dividing by 3600. Track idle or reserved capacity separately when attributable. |
| measure_storage | hosted_object_storage | Storage capacity-time | GB h | Multiply attributed decimal gigabytes by recorded elapsed hours within each storage tier and region. Document allocation, replicas and retention and reconcile the metering convention before aggregation. |
| measure_transmission | platform_data_transmission | Transferred data volume | GB | Use transferred bytes for the actual metered service segment and document ingress and egress conventions. For decimal GB divide bytes by one billion. Reconcile duplicate recording of the same segment. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A U.S. independent retail merchant submits an eligible guitar listing and authorizes the platform to facilitate the retail sale under applicable terms. |
| starting_condition_role | Record the merchant's role, stock and title responsibility, eligible item, listing processing and consumer channel. The guitar is the subject of the transaction. |
| product_classification_scope | Third-party digital retail intermediation for one accepted sale of one playable guitar to a U.S. end consumer by an independent U.S. retailer, with seller-paid commission and no platform title or stock. |
| recursive_input_rule | Trace material purchased platform work and supporting digital capacity to the actual supplier activity. For overlapping services or metering, assign each material exchange once and document covered components. |
| upstream_dataset_requirement | Match electricity, computing, storage, transmission and other material resources to evidenced technology, geography, time and coverage. Check supplier bundles for embedded energy, hardware, cooling and network use. |
| disclosure | Report parties' roles, eligibility, fee terms, channel, cohort and cut-off, handling and dispute coverage, actual resource drivers, supplier coverage, exclusions and unresolved evidence. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| sb_listing_order | listing_and_order | Include platform operation of eligible listing intake and checks, organic marketplace discovery, matching, checkout orchestration and accepted order confirmation. Include attributable application and operator work for these activities. Exclude seller merchandising and separately supplied advertising. | `unsd-cpc3-85525`, `reverb-seller-terms`, `etsy-fy2024-10k` |
| sb_close | closure_and_commission | Include platform verification of a completed sale, commission accounting, order status and customer support, and attributable corrective handling through the cut-off. Use dispatch, delivery or pickup status as evidence as needed. Exclude carrier transport, seller fulfillment and the payment processor's authorization, funds handling and bank settlement. | `reverb-seller-terms`, `reverb-us-direct-checkout`, `reverb-fee-breakdown`, `etsy-fy2024-10k` |
| sb_operations | digital_operations | Include attributable digital and workplace infrastructure, workstations, utility use and material support operated or purchased for the service. Subdivide external payment, shipping-label, advertising and similar separate services. Include jointly used systems only in the share demonstrated for this service and count the same underlying load once. | `etsy-fy2024-10k`, `ec-pef-2021`, `gsf-sci-1-1-0` |
| sb_exchanges | monetary and physical boundaries | Use sale value, taxes, commission, payout and optional fees as financial evidence. Keep the independent merchant's stock, seller and consumer devices and activities on their own account, guitar and packaging, logistics and returns, repairs, use and disposal outside this inventory. The platform's own administration of an eligible return or dispute remains in scope. | `unsd-cpc3-85525`, `reverb-seller-terms`, `reverb-us-direct-checkout`, `etsy-fy2024-10k` |

## 6. Process Inventory Structure

Use the process map to assign activities and the flow cards to quantify individual exchanges. Review actual platform-operated equipment, hardware replacement and end-of-life treatment, site utilities such as cooling water, on-site fuels, refrigerant losses, maintenance supplies and wastes. Add one documented exchange per material resource, waste or emission where present. Retain activity duration and workload as allocation observations unless a separately supplied exchange is evidenced. Document measured absence separately from missing evidence. Where a compatible supplier inventory bundles infrastructure, map the covered layers before adding any separately metered resource.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| listing_and_order | Eligible guitar listing, matching and order | required | Eligible listing or attributable attempt in the defined intake cohort | Supplies merchant onboarding attributable to the cohort, listing checks, matching and order confirmation | Linked listing, attempt and order events |
| closure_and_commission | Sale acceptance, correction and commission | required | Track each attributable order through acceptance or another disposition and through the declared adjustment cut-off | Confirms accepted sale, resolves eligible exceptions and reconciles the commission | 1 Item(s) of completed guitar sale intermediation |
| digital_operations | Platform infrastructure and workplace operations | conditional | Material support used by listing, matching, order, closure or corrective work | Captures attributable on-site and purchased resource exchanges for the service | Separate resource quantities per reference flow |

### Process: Eligible guitar listing, matching and order (`listing_and_order`)

Record merchant authorization, catalog checks, attributable queries, checkout orchestration and the linked order or disposed attempt using cp_order. Listing and order records substantiate activity. Record their material supporting exchanges under digital_operations.

### Process: Platform infrastructure and workplace operations (`digital_operations`)

#### Inputs

##### Product flows

###### Platform site electricity (`platform_site_electricity`)

Include metered electricity for platform-operated workplaces or infrastructure used by the service. Subdivide site and device loads. Exclude supplier-side electricity already represented in a linked service inventory.

- Selected flow: Platform site electricity
- Flow property / unit: Energy / kWh
- Amount rule: Divide attributable electricity for the reconciled cohort by the positive count of eligible completed sale services.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity`
- Sources: `ec-pef-2021`, `gsf-sci-1-1-0`

###### Purchased hosted virtual processor service (`hosted_virtual_processing`)

Use supplier-metered virtual processor time attributable to the covered application and supporting work when independently quantified. Link a compatible infrastructure inventory and remove overlaps with a supplier bundle covering the same workload.

- Selected flow: Hosted virtual processor service
- Flow property / unit: Virtual processor time / vCPU·h
- Amount rule: Divide attributable metered virtual processor time for the reconciled cohort by the positive count of eligible completed sale services.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_processor`
- Sources: `etsy-fy2024-10k`, `gsf-sci-1-1-0`

###### Purchased hosted object storage service (`hosted_object_storage`)

Include separately metered storage of eligible listing, order and resolution records and attributable retention when material. Record supplier coverage of replicas and backup, and remove overlaps against the processing service.

- Selected flow: Hosted object storage service
- Flow property / unit: Storage capacity-time / GB h
- Amount rule: Divide attributable storage capacity-time for the reconciled cohort by the positive count of eligible completed sale services.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_storage`
- Sources: `ec-pef-2021`, `gsf-sci-1-1-0`

###### Purchased data transmission service (`platform_data_transmission`)

Include material separately supplied platform transmission attributable to this service. Check actual network segments and their supplier inventory before adding a separately modelled segment.

- Selected flow: Purchased data transmission service
- Flow property / unit: Transferred data volume / GB
- Amount rule: Divide attributable metered transferred data for the reconciled cohort by the positive count of eligible completed sale services.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transmission`
- Sources: `etsy-fy2024-10k`, `gsf-sci-1-1-0`

### Process: Sale acceptance, correction and commission (`closure_and_commission`)

#### Outputs

##### Product flows

###### Completed commission-bearing marketplace intermediation for one retail guitar sale (`completed_guitar_sale_intermediation`)

Qualify the service only after the independent merchant's sale to the end consumer has been accepted and the seller-side commission has been reconciled to the settled positive net amount for that order. Use the actual records applicable to the service period.

- Selected flow: Completed commission-bearing marketplace intermediation for one retail guitar sale
- Flow property / unit: Number of items / Item(s)
- Amount: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_close`
- Sources: `unsd-cpc3-85525`, `reverb-seller-terms`, `etsy-fy2024-10k`, `reverb-fee-breakdown`
- Range: Defined reference count for one qualified service delivery
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `unsd-cpc3-85525`, `ec-pef-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| alloc_direct | platform work and supplier resources | Subdivide by site, supplier, workload and activity. Assign measurable dedicated consumption directly, using tagged processing time, storage capacity-time, transferred bytes or measured energy as appropriate. For remaining shared resources, use causal drivers such as operator task time by activity together with measured workstation power, or matching shared capacity utilization. Reconcile across eligible and other service lines and test sensitivity to material choices. | `ec-pef-2021`, `gsf-sci-1-1-0` |
| alloc_attempts | eligible listing and order cohort | Define the eligible intake population before filtering by outcome. Keep the attributable work of organic browsing and unsuccessful, cancelled, returned and disputed cases in the resource numerator, including shared overhead attributable to the cohort. Count only verified accepted, net commission-bearing outcomes. Use compatible time windows for resources and outcomes and disclose any unclosed work. | `reverb-seller-terms`, `etsy-fy2024-10k`, `ec-pef-2021` |
| alloc_separate | shared marketplace and separate services | Separate other goods, payment processing, seller merchandise activity, advertising and optional shipping-label or carrier services before attribution. Where they share platform infrastructure, document the source boundary, assign only the evidenced marketplace-intermediation share, and check that allocated amounts across all uses reconcile to the measured total. Commission or merchandise value supplies no physical allocation basis. | `etsy-fy2024-10k`, `reverb-us-direct-checkout`, `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Define the cohort by channel, market and intake interval, and declare a cut-off late enough to adjudicate acceptance and fee state. Link modelled activities and meter or supplier intervals to the same cohort, including in-scope work through disposition or the cut-off. Keep attributable shared work and failed paths in the numerator. Use protected internal pseudonymous keys to join originals and release only aggregated or de-identified information. Store no names, addresses, payment credentials or raw identifiers in published outputs. Separate unverified outcomes from proven failures and document missing operations data. Withhold a representative intensity for an empty eligible count or a material unresolved gap.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | listing_and_order | Listing and order eligibility and workload | Protected merchant, catalog, order and platform operations records | Pseudonymous listing, attempt, item and order keys, country and role classifications, title and stock responsibility, guitar type and condition, quantity, channel, event and workload tags, status and disposition, operator task and measured duration | Join eligibility and activity records to the order where one exists. Verify U.S. retail roles, one guitar and applicable terms. Retain linked failed attempts and attributable work without an order. | Item(s) | Each listing, attempt, support task and status event | Listing intake through order or other disposition or cut-off | Covered U.S. marketplace route and actual platform operating sites | per reference flow | Protected source records, activity counts and time reconciled to system and operator logs |
| cp_close | closure_and_commission | Accepted sale with reconciled commission | Protected order, acceptance or fulfillment evidence and seller settlement records | Pseudonymous order and item keys, acceptance or receipt evidence, dates and final disposition, terms, seller commission line, processing and optional fees separately, settlement, refunds, reversals and dispute outcomes | Join the merchant's accepted order and receipt or pickup evidence to the itemized fee ledger and settled merchant payout deduction or settled direct fee receipt. Confirm the positive net commission through the cut-off, resolve adjustments and aggregate only eligible orders. A partial adjustment can qualify only when the accepted guitar remains with the buyer and the settled net commission is still positive. | Item(s) | Each order closure, settlement and adjustment | From order to acceptance and reconciled fee or other disposition, including adjustments to cut-off | Covered U.S. marketplace route and relevant support and reconciliation sites | per reference flow | Linked acceptance and order records, effective terms and itemized reconciliation to settled entries |
| cp_electricity | digital_operations | Platform site electricity | Site meter or power measurement plus workplace activity | Meter or equipment identifier, site and grid, operating state, wattage and duration or kWh, period, site total, measured allocation inputs | Read relevant submeters or measure equipment load and record operating time. Subdivide the service share and reconcile to the metered site total in the same interval. | kWh | Each meter interval or measured operating period | Full attributable service work through disposition or cut-off | Actual offices and platform-operated infrastructure locations | per reference flow | Meter or measured load records, driver coverage and reconciled totals |
| cp_processor | digital_operations | Hosted virtual processor time | Supplier usage exports and workload telemetry | Supplier and region, service configuration, metering period and basis, workload, vCPU duration, idle share, covered energy, equipment and cooling | Join workload and capacity records to supplier meters. Attribute relevant active and idle capacity and match included inventory layers. | vCPU·h | Each usage interval and supplier period | Full attributable service work through disposition or cut-off | Actual hosted infrastructure region and technology | per reference flow | Compatible supplier meter, inventory and reconciliation records |
| cp_storage | digital_operations | Hosted storage capacity-time | Supplier storage export and attributable capacity records | Supplier, configuration and region, storage tier, metered byte capacity and interval, replicas, backup and retention, included service inventory | Match storage to covered activity or a documented shared driver. Calculate decimal GB and elapsed hours within each tier. Reconcile capacity and supplier overlaps. | GB h | Each storage interval and supplier period | Attributable storage through the declared retention and reporting boundary | Actual storage regions and tiers | per reference flow | Supplier usage report, retention and allocation evidence |
| cp_transmission | digital_operations | Purchased data transmission | Supplier traffic metering and application log | Supplier, network segment, ingress and egress convention, period, geography, transferred bytes, workload tag and bundled transport scope | Match separately supplied segments to scoped events. Attribute measured shared traffic if needed, and reconcile duplicate metering and bundled network coverage. | GB | Each traffic interval and supplier period | Full attributable service work through disposition or cut-off | Documented network segments and supplier service regions | per reference flow | Supplier metering and network boundary reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_completed_sales | completed_guitar_sale_intermediation | Count one per distinct accepted single-guitar order with verified independent merchant and consumer roles, U.S. domestic scope, platform intermediation and reconciled positive net commission through the cut-off. Consolidate duplicate keys, split payouts and retry events. Exclude unresolved, cancelled, returned and fully reversed outcomes. | cp_order, cp_close | Eligible completed service count in Item(s) | `unsd-cpc3-85525`, `reverb-seller-terms`, `etsy-fy2024-10k`, `reverb-fee-breakdown` |
| normalize_resources | platform_site_electricity, hosted_virtual_processing, hosted_object_storage, platform_data_transmission | Divide each separately attributed resource quantity for the declared intake cohort by the positive count from count_completed_sales. Keep attributable unsuccessful and corrective work in the numerator and require reconciled resource boundaries. | cp_electricity, cp_processor, cp_storage, cp_transmission, cp_order, count_completed_sales | Exchange quantity per reference flow | `ec-pef-2021`, `gsf-sci-1-1-0` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_transaction | completed_guitar_sale_intermediation | Verify merchant and consumer roles, domestic scope, one eligible guitar, order acceptance and net commission settlement with matched sources. Audit the time-specific terms and the separate categories of fee and adjustments. Protect personal records and disclose only qualification and coverage summaries. | Protected linked listing, merchant, order, acceptance and itemized commission settlement records |
| dq_workload | attribution and devices | Check that logs and metered activities cover successful and failed routes and corrective work. Check all material electricity, digital supplier loads, equipment capital, utilities, consumables and waste for actual inclusion, match and overlap. Disclose justified omissions and sensitivity. | Time-bound platform logs, measured devices and meters, supplier reports, resource boundary and allocation reconciliation |
| dq_cohort | sample and publication | Report route, cohort dates, evidence cut-off, final states, sampling, missing coverage, supplier conditions and allocation. Withhold a representative result if transaction or resource gaps materially affect completeness. | Reconciled cohort and coverage record with protected evidence and auditable quantities |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| vr_service | completed_guitar_sale_intermediation | Require the domestic independent-merchant and end-consumer relationship, one documented guitar and no platform title or stock. Verify accepted sale and settled positive net commission for the same order. A sold label, checkout authorization, aggregate rank or posted fee schedule cannot qualify an individual case. | `unsd-cpc3-85525`, `reverb-seller-terms`, `reverb-2024-guitar-orders`, `reverb-sold-81951609`, `huber-breese-retail`, `reverb-fee-breakdown` |
| vr_count | cohort and conversion | Check deduplication and count only accepted distinct orders meeting the terms. Exclude open, cancelled, returned and fully reversed outcomes. Verify that the reporting cut-off covers material adjustments and that all attributable failed and corrective work remains in the numerator. Withhold normalization for a zero or materially uncertain eligible count. | `reverb-us-direct-checkout`, `etsy-fy2024-10k`, `ec-pef-2021` |
| vr_boundaries | platform resources and supplier links | Reconcile each material quantity, unit, period, site or supplier, allocation driver and shared inventory scope. Verify that related cloud, network, equipment, payment, advertising and delivery scope contributes only the evidenced in-scope platform resource share. Check for omitted material exchanges and prevent monetary values from entering the physical inventory. | `etsy-fy2024-10k`, `ec-pef-2021`, `gsf-sci-1-1-0` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground inventory for one completed commission-bearing third-party U.S. retail guitar sale intermediation service |
| downstream_use | secondary_dataset, background_dataset |
| allowed_use | Comparable domestic, single-guitar digital retail intermediation with comparable merchant and consumer roles, closure evidence, geographic and temporal coverage and supplier resource boundaries |
| excluded_use | CPC 85525 as a whole, principal or wholesale trade, standalone advertising and payment or transport services, and proxy inventory for the guitar or its lifecycle |
| required_metadata | Reference qualifiers, cut-off and cohort definition, actual operating and supplier boundaries, allocation drivers, and documented exclusions |
| required_quality_disclosure | Verified order, acceptance and fee evidence coverage, unsuccessful work, sample limits, missing or uncertain activity, case and supplier coverage, and material boundary and allocation choices |
| update_trigger | Changes to sale and settlement terms, roles, order and return paths, reporting periods or places, platform architecture, supplier coverage or key resource drivers |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85525 | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 190, 327 and 450–451, group 383, subclasses 38320, 38340, 62259 and 85525. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=451 | Musical instruments as the goods family, companion miscellaneous retail scope, and the separate broader category of retail intermediation |
| reverb-2024-guitar-orders | literature | Reverb, The Best-Selling Guitars of 2024, 10 December 2024, opening notes and Overall Best-Selling Electric Guitars of 2024 table. https://reverb.com/news/best-selling-guitars-of-2024 | Marketplace actual sold-item ranking and named guitar models. The ranking provides no individual eligibility, settlement or resource quantities. |
| reverb-sold-81951609 | literature | Reverb, Fender Player Telecaster Electric Guitar - Polar White, listing 81951609, sold status and About the seller. https://reverb.com/item/81951609-fender-player-telecaster-electric-guitar-polar-white | Public sold marker for a named guitar and a Michigan merchant. No verified buyer location, acceptance, date, fee or cohort link. |
| huber-breese-retail | literature | Huber Breese Music, About Us, opening description of the Fraser store and guitar specialty. https://huberbreese.com/pages/about-us | Merchant's primary corroboration of the independent retail business and electric and acoustic guitar offering |
| etsy-fy2024-10k | literature | Etsy, Inc., FY2024 Form 10-K, filed 19 February 2025, Part I Item 1 The Reverb Marketplace and Part II Item 8 Note 1 Revenue Recognition, pp. 6–7 and 93–94. https://investors.etsy.com/sec-filings/all-sec-filings/content/0001370637-25-000017/etsy-20241231.htm | Actual two-sided marketplace and U.S. customer base, seller transaction and payment fee recognition net of refunds, and separate optional advertising and shipping labels. No order-level reconciliation or physical inventory. |
| reverb-seller-terms | standard | Reverb, Community Rules for Sellers, §5 Binding Sale and Shipping Obligations. https://reverb.com/legal/reverbcom-sellers | Distinguishes the binding merchant-consumer sale and platform facilitation, and assigns shipping responsibility to the seller |
| reverb-us-direct-checkout | standard | Reverb, Direct Checkout Terms & Conditions - United States, §§1–6 including payment transactions, deposits, recoupment and checkout fees. https://reverb.com/page/us-direct-checkout-terms | Distinguishes payment and deposit roles and identifies adjustments and service boundaries. Apply actual period-specific terms and records. |
| reverb-fee-breakdown | handbook | Reverb Help Center, How can I view the fee breakdown on my Reverb orders?, individual payout view and CSV export instructions. https://help.reverb.com/hc/en-us/articles/41988510920475-How-can-I-view-the-fee-breakdown-on-my-Reverb-orders | Identifies the seller-side order and payout reconciliation records to obtain. The public instructions supply no case-specific data. |
| ec-pef-2021 | official_guidance | European Commission Recommendation (EU) 2021/2279, Annex I §§3.2.1, 4.5 and 4.6.1. https://environment.ec.europa.eu/document/download/680503dc-5a19-4f6a-bb92-84d9bfc8f312_en?filename=Annexes+1+to+2.pdf | Functional unit, subdivision, physical attribution drivers and company-specific data |
| gsf-sci-1-1-0 | standard | Green Software Foundation, Software Carbon Intensity Specification v1.1.0, Software Boundary, Energy, and Hardware Embodied Emissions. https://sci.greensoftware.foundation/ | Relevant digital system components and measurement of energy and hardware shares. Use for boundary and resource evidence only. |
