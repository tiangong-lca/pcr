---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-the-distribution-of-water-except-through-mains
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Fee-based brokerage of independently supplied raw water delivered by tanker

## 1. Scope and Applicability

This method covers a digital intermediary that arranges delivery of bulk raw water by road tanker from an independent supplier to a documented buyer, for a separately identifiable brokerage fee. The supplier is the seller, sources the water and is responsible for supply. Verify who physically sources, loads and delivers the water from the actual records. A carrier retained by the seller remains in the supplier's delivery chain. The platform takes no title or economic ownership of the water and acts for the supplier when issuing the invoice, collecting funds and reconciling settlement. The delivery is to an identified destination by tanker, outside mains distribution. Match the actual order, buyer receipt and settlement to the same shipment.

The Tamil Nadu Authority for Advance Ruling's 30 November 2021 record for BookWater Tech Private Limited in Chennai describes this business model. Section 2.1 presents BookWater's account of independent supply, tanker booking, payment and fees. Section 3.2 lists consumer terms, a consumer payment policy and an original water-supply invoice submitted to the authority. Section 6.1 records its examination of sample supplier agreements and invoice copies, which identified a supplier as seller and listed billing and delivery information, tanker charges, a convenience fee and payment gateway charges. Use this evidence for the historical market roles and route. The order supplies neither the underlying buyer acceptance and settlement records for a particular shipment nor a basis for present tax treatment or water-quality claims. Apply the method in Chennai or another market only with primary records establishing equivalent roles and a completed qualifying shipment. Sources `bookwater-chennai-aar-2021`, `unsd-cpc3-intro-2025` and `unsd-cpc3-water-2025`.

Exclude own-account truck distribution and operation (69230), mains water intermediation (85684), freight-only brokerage (85630) and standalone haulage, separately leased sensors, packaged drinking water, sewage evacuation and platform functions unrelated to arranging raw-water delivery. Exclude referrals, empty vehicle bookings and inquiries that never become eligible shipments from the accepted output count.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-the-distribution-of-water-except-through-mains |
| classification_refs | CPC 3.0 85686, Intermediation services for the distribution of water, except through mains (narrower scope) |
| covered_products | Paid platform brokerage of a supplier-accepted, buyer-received and financially reconciled shipment of independently supplied bulk raw water by road tanker |
| excluded_products | Water supply or resale on own account, mains brokerage, freight-only brokerage or haulage, separately leased sensors, packaged drinking water, sewage evacuation and unfulfilled bookings |
| representative_product | Completed raw-water tanker shipment brokerage service |
| production_route | Buyer order intake and supplier match → supplier acceptance and tanker coordination → proof of receipt and fee and supplier settlement reconciliation |
| market_state | One completed brokered shipment for a documented buyer, with an identified external water supplier, off-mains receipt and an auditable financial close |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Arrange a bulk raw-water shipment by road tanker from a water supplier independent of the intermediary to a documented buyer, with a separately identifiable brokerage fee |
| How much | One unique supplier-accepted, buyer-received and financially reconciled shipment |
| How well | Reconcile buyer assent to the recorded order, seller and physical provider roles, off-mains dispatch, delivered volume and declared quality or use grade, evidence of buyer receipt and fee and supplier settlement. Verify conformity against the actual order terms. |
| How long or cycle | From receipt of the buyer's service request through the later of verified delivery acceptance and financial reconciliation. Record the observation period and the follow-up cutoff for failed or open cases. |
| reference_flow_link | `reconciled_shipment` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed raw-water tanker shipment brokerage service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Market and observation window; linked buyer order and unique shipment key; roles and ownership terms for the intermediary and seller as well as the physical water source and carrier; buyer destination and off-mains tanker delivery; ordered and delivered volume and measurement basis; declared water grade with intended use and buyer acceptance conditions; supplier acceptance and linked buyer receipt dates; separately identifiable brokerage fee and payer; settlement and corrections cutoff |

The count unit `item` denotes the factor-one `Item(s)` entry. A single qualifying shipment and its amended, retry or refund records share one shipment key. Count distinct split shipments only if each has its own supplier acceptance, dispatch and buyer receipt, together with an auditable link to applicable charges and final settlement. The delivered quantity, tanker capacity, quality and payment amounts qualify or substantiate the order. The brokerage service is measured in completed shipments.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| shipment_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each distinct shipment once after the checks in cp_shipment. Use the same per reference flow basis for every foreground inventory exchange. |
| volume_qualifier | ordered and delivered water | Volume | m3 | Retain original units and their evidence. Convert measured litres to m3 by dividing by 1000. Check the discrepancy against the applicable buyer terms. Tanker capacity alone cannot establish actual delivery volume. |
| energy_conversion | office_electricity | Energy | MJ | Keep meter or billing observations in kWh and multiply attributable kWh by 3.6 MJ/kWh. Reconcile the meter boundary and period. |
| payment_evidence | gateway_service | Number of items | item | Count actual gateway events in the contracted service unit. Use the card for a provider-billed processed event only when that is the supplied unit. Reconcile reversals, retries and settlement without converting currency into events. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A buyer's raw-water tanker request enters the platform with an identifiable delivery destination and documented scope, volume and acceptance terms |
| starting_condition_role | Foreground brokerage starts with intake and role and eligibility checks. Buyer specifications, supplier records and route evidence establish eligibility. |
| product_classification_scope | Fee-based digital brokerage for a completed delivery of bulk raw water by tanker, where another supplier is responsible for sourcing and providing water, within CPC 3.0 subclass 85686 |
| recursive_input_rule | For an independently purchased operation that contributes to the same brokerage, use one matched service input or separately model its directly evidenced activities. Reconcile the contracted activities so they enter the inventory once. |
| upstream_dataset_requirement | Link applicable electricity, hosting, payment processing, equipment and other support to matching service boundaries, regions, observation periods and native units. Declare unmatched resource or provider coverage as a gap. |
| disclosure | Record roles and ownership, inclusion and cutoff for buyer delivery and money reconciliation, treatment of failed and open work, platform operations by location, allocation pools, matched upstream layers and inventory gaps. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_brokerage | brokerage foreground | Include the platform's order intake, supplier eligibility and matching, confirmation, delivery coordination, buyer receipt checks, invoicing on behalf of the seller, payment routing, settlement, and case-related rework through financial close. Link identifiable platform work on failed, cancelled or disputed attempts to the order or to the matching cohort. | bookwater-chennai-aar-2021; ghg-product-standard-2011 |
| b_supply | water and tanker activities | Exclude physical water withdrawal, sourcing and treatment, loading and pumping, tanker and fuel, empty repositioning, spillage and unloading, buyer storage and use, and water infrastructure. The supplier and its carrier account for these physical activities. An LCA of delivered water can use an independently modelled physical supply and logistics chain and add only an equivalent brokerage layer that it has not already included. | unsd-cpc3-intro-2025; unsd-cpc3-water-2025; bookwater-chennai-aar-2021 |
| b_platform | platform resources | Include attributable staff facilities, devices, hosting and payment processing through close. Screen for material separately billed storage and data transfer, cooling, office piped water, travel and equipment end-of-life. Add each applicable material exchange separately or disclose the gap. Reconcile hosted electricity, equipment and networking against the provider inventory before adding any of them separately. Distinguish the site of electricity use from the tanker route. | ghg-product-standard-2011; gsf-sci-1-1-0; bookwater-chennai-aar-2021 |
| b_other_offerings | shared platform activities | Exclude separately leased sensor hardware and maintenance, sewage evacuation, packaged drinking water, and any standalone payment or freight contract. An actual monitoring message used to close an eligible booking can inform casework and attributable platform processing. Isolate that processing from sensor rental operations and the water supplier's monitoring or quality obligations. | bookwater-chennai-aar-2021; unsd-cpc3-intro-2025; ghg-product-standard-2011 |
| b_money | financial records | Identify the charge for the delivered water and tanker, the convenience fee, gateway charges, applicable taxes, credits or refunds, and actual amounts collected and remitted as monetary evidence. Follow the actual ledger rather than assuming that every order includes every line. Include actual gateway processing as a purchased service where it is attributable. Money and the underlying water quantity do not enter the brokerage inventory as physical exchanges. | bookwater-chennai-aar-2021; ghg-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| intake | Screen and match the buyer order | required | Verify buyer terms, independent seller and physical provider roles and tanker route | Brokerage casework | per reference flow |
| coordinate | Confirm supplier acceptance and coordinate tanker receipt | required | Match seller acceptance, dispatch and buyer delivery evidence | Brokerage casework | per reference flow |
| reconcile | Reconcile delivery, fees and supplier settlement | required | Record qualifying closure or unresolved or failed outcome | Brokerage reference output | per reference flow |
| support | Supply platform resources | required | Attribute observed operating and upstream resources within the brokerage scope | Foreground support | per reference flow |

### Process: Screen and match the buyer order (`intake`)

Link the buyer's submitted terms to the independent seller, its source or contracted carrier, and the actual non-mains mode. Log eligibility checks and changes in `cp_shipment`. These records audit the service. Record attributable resource exchanges once under `support`.

### Process: Confirm supplier acceptance and coordinate tanker receipt (`coordinate`)

Record seller acceptance, dispatch, any failed or replacement attempts and the actual volume, delivery and buyer receipt evidence in `cp_shipment`. Dispatch and arrival status alone do not prove buyer acceptance. Preserve links to any rejected delivery, disputed grade or shortage and their resolutions.

### Process: Reconcile delivery, fees and supplier settlement (`reconcile`)

#### Outputs

##### Product flows

###### Completed raw-water tanker shipment brokerage service (`reconciled_shipment`)

Issue one brokerage reference output after the accepted shipment, buyer receipt and financial records pass `cp_shipment`. Open disputes and ultimately unfulfilled attempts generate zero accepted outputs. A replacement attempt only counts when it independently fulfils the evidenced scope and closes the original commitment without duplicate counting.

- Selected flow: Completed raw-water tanker shipment brokerage service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_shipment`
- Sources: `unsd-cpc3-water-2025`, `bookwater-chennai-aar-2021`

### Process: Supply platform resources (`support`)

#### Inputs

##### Product flows

###### Brokerage office grid electricity (`office_electricity`)

Use observed electricity for actual brokerage workplaces and terminals. Record site, voltage and supply boundary. A workstation already covered by the site meter appears only once in the energy balance.

- Selected flow: Grid electricity supplied to the brokerage office
- Flow property / unit: Energy / MJ
- Amount rule: Attributable measured office electricity converted from kWh to MJ. See cp_office.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office`
- Sources: `ghg-product-standard-2011`

###### Purchased virtual processor capacity (`cloud_compute`)

Use this exchange when the hosting arrangement meters the actual purchased capacity in vCPU hours. Use the actual supplied service and unit when the provider meters it differently. Check capacity, workloads, region and the provider's inventory layers. Identify separate material hosting exchanges with independent units and upstream links when they fall outside this service.

- Selected flow: Hosted virtual processor capacity
- Flow property / unit: Time-integrated virtual processor capacity / vCPU-hour
- Amount rule: Attributable virtual processor capacity used. See cp_cloud.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cloud`
- Sources: `bookwater-chennai-aar-2021`, `ghg-product-standard-2011`, `gsf-sci-1-1-0`

###### Purchased online payment gateway processing (`gateway_service`)

As an activity input, record actual processed gateway events when supplied in that unit, including attributable reversals or retries where they use the service. Deduplicate each provider event. Separate payment processing already included in a matched hosted service inventory from independently purchased processing.

- Selected flow: Online payment gateway event processing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable processed gateway events in the service provider's event unit. See cp_gateway.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gateway`
- Sources: `bookwater-chennai-aar-2021`, `ghg-product-standard-2011`

###### Brokerage laptop manufacturing share (`laptop_share`)

When brokerage staff use a laptop, model the manufacturing share of the actual equipment model based on substantiated useful service hours. Screen for other material hardware and use separate exchanges for each applicable device. Check upstream coverage of manufacture and end-of-life.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable fraction of a laptop's manufacturing reference unit. See cp_hardware.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hardware`
- Sources: `ghg-product-standard-2011`, `gsf-sci-1-1-0`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_subdivide | direct and common resources | Subdivide by service function and measured activity first. Directly assign confirmed brokerage resource use. For the remaining genuinely shared quantity, use a causal driver for each pool and period, such as workload use for hosting or logged staff hours for common office loads. Match denominator scope to all beneficiaries, including distinct offerings. Reconcile the direct, shared and unexplained balances. Report remaining uncertainty and test material allocation choices. | ghg-product-standard-2011; gsf-sci-1-1-0 |
| a_cases | failed and disputed work | Attribute identifiable cancellation, rejection, rerouting, refund or rework effort to the original order, or to a comparable attempted-order cohort when no single linkage is supported. Keep open or unresolved cases separate and follow through the declared cutoff. Keep their measured work in the resource reconciliation. Do not assert completeness if material open work or unresolved amounts prevent a representative normalized result. | ghg-product-standard-2011 |
| a_money | co-product screening | Physical water and its logistics are supplied by the seller and are outside brokerage co-product allocation. Distinct sensor leasing and sewage services receive their share of common platform resources when applicable. Use measured resource drivers. The buyer's spend, convenience fee, gateway charges and remittances are settlement evidence and provide no default environmental allocation. | unsd-cpc3-intro-2025; bookwater-chennai-aar-2021; ghg-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_shipment | reconcile | reconciled_shipment | Linked buyer, seller, dispatch, receipt and settlement records | De-identified buyer order and shipment keys; buyer terms and assent; supplier, water source and carrier roles; supplier acceptance; tanker dispatch and destination; raw-water grade and intended use; ordered and measured delivered amount; agreed acceptance limits and buyer receipt; seller invoice, brokerage fee and payer, gateway charges, taxes, receipts, remittance, adjustments and final cutoff; exceptions and dates | Join supplier acceptance and tanker dispatch to buyer-signed receipt or authenticated electronic acceptance and reconciled ledger evidence. Check contractual quality and volume against the actual terms and evidence. Resolve conflicting or duplicate records and preserve all original disputes and outcomes. | item | Each attempt and shipment outcome | Order intake to final qualifying closure or declared observation cutoff | Buyer destination, actual seller and carrier interface, platform and settlement provider | per reference flow | Controlled links to order terms, independent party records, accepted delivery and settled amounts, or an explicit open exception |
| cp_office | support | office_electricity | Meter, bill and occupancy records | Site and meter boundary; voltage; period kWh; directly recorded use; activity tags and hours by service function | Reconcile meters and bills in matched periods. Where terminals are within the office meter, retain their observations only as attribution evidence. | kWh | Each metered period and attributed activity interval | Periods covering casework and follow-up | Actual brokerage working locations | per reference flow | Meter or utility bill and evidenced site and service attribution |
| cp_cloud | support | cloud_compute | Hosting invoices, telemetry and provider inventory coverage | Provider, service, workload and region; measured vCPU-hours; instance reservations or unused capacity; case and function tags; covered electricity, equipment, cooling, storage and network layers | Reconcile reported usage and billed capacity. Match the provider service and geography to a compatible inventory, or document missing coverage. Identify included layers and screen the unbundled layers independently. | vCPU-hour | Each job or usage interval and billing period | Platform work and attributable supporting workload through cutoff | Actual provider service and hosting region | per reference flow | Consumption and provider scope records, with a separate gap ledger for unsupported layers |
| cp_gateway | support | gateway_service | Gateway operational logs and service records | Unique provider event and linked order; event type, status, date and provider region; contractual activity unit and invoice; confirmation of included processing layers | Deduplicate events and reconcile to provider service records, including retries and reversals where supplied as events. Compare to supplier settlement separately. | item | Each event and billing period | Payment processing through case or cohort cutoff | Actual payment gateway service | per reference flow | Event logs and contract unit and upstream scope evidence, without relying on charge value |
| cp_hardware | support | laptop_share | Asset and measured use records | Device configuration; useful life and service hours; attributable casework hours; manufacturing dataset boundary and covered lifecycle stages | Reconcile actual use logs and asset records. Verify that the manufacturing exchange matches the observed device and record lifecycle scope and lifetime uncertainty. | item | Each asset and metered or logged use period | Relevant use through cutoff and documented useful life | Eligible brokerage workspace and device inventory | per reference flow | Asset and service-hour records, matched inventory and useful-life sensitivity |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| allocate_resource | office_electricity; cloud_compute; gateway_service; laptop_share | For each matched exchange pool, subtract directly assigned use. Multiply the supported remaining quantity by the evidenced brokerage driver divided by that same driver for all functions using the pool. Add brokerage direct use. Carry unsupported residue as an explicit gap. | cp_shipment; cp_office; cp_cloud; cp_gateway; cp_hardware | Attributable amount for each exchange and cohort | ghg-product-standard-2011; gsf-sci-1-1-0 |
| convert_energy | office_electricity | Multiply attributable kWh by 3.6 MJ/kWh. | cp_office | MJ per reference flow | ghg-product-standard-2011 |
| share_hardware | laptop_share | For each eligible laptop, divide attributable use hours by evidenced useful service hours over the device's life. Sum equivalent manufacturing shares without exceeding one over each device's life. | cp_hardware | Laptop manufacturing item equivalents per reference flow | ghg-product-standard-2011; gsf-sci-1-1-0 |
| normalize_cohort | brokerage foreground | Select comparable orders by intake date with declared follow-up and outcome cutoffs. Sum attributable resources for distinct qualifying shipments and linked unsuccessful or disputed work, retaining identified open work in the reconciliation. Divide each exchange total by the positive count of unique accepted and reconciled shipments from the same cohort. Document selection, open work and any material gaps. A zero count yields no per-shipment dataset. | cp_shipment; cp_office; cp_cloud; cp_gateway; cp_hardware | Attributed quantity in each exchange's native unit per reference flow | bookwater-chennai-aar-2021; ghg-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_transaction | reconciled_shipment | Preserve de-identified traceability to the actual buyer's acceptance criteria and the seller's responsibility, the carrier and physical source, receipt, fees and settlement. Apply controlled access to commercially sensitive details. | cp_shipment |
| dq_inventory | support | Disclose measured activity and matched upstream coverage separately. Verify period and geographic overlap, duplicate layers, service units and allocation denominators. Flag unmeasured material use and unsupported provider inventories as gaps. | cp_office; cp_cloud; cp_gateway; cp_hardware |
| dq_cohort | normalize_cohort | Report distinct accepted, failed, disputed and open counts at cutoff, service geography, route and workload mix, and the matched numerator boundary. Provide a sensitivity check for material shared loads or censoring due to open cases. | cp_shipment; cp_office; cp_cloud; cp_gateway; cp_hardware |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_roles | reconciled_shipment | Verify the separately compensated intermediary, buyer and independent water seller. Identify the real sourcing and physical delivery parties and check title, operational responsibility and non-mains tanker delivery. Reject own-account water distribution, freight-only or mains brokerage and unrelated or inseparable services. | unsd-cpc3-water-2025; unsd-cpc3-intro-2025; bookwater-chennai-aar-2021 |
| v_receipt | reconciled_shipment | Join the actual order terms, supplier acceptance, dispatch, verified delivered volume and grade evidence, and buyer receipt and acceptance. Check declared quantity and quality against the documented acceptance conditions. An invoice, a booking status or a tanker capacity is insufficient evidence of complete delivery. | bookwater-chennai-aar-2021; ghg-product-standard-2011 |
| v_finance | reconciled_shipment | Confirm the separately identifiable brokerage fee and payer, actual payments collected from the buyer, supplier remittance and the applicable charges and adjustment entries. Check ledgers to identify open settlements and disputes. Count qualifying closures only, deduplicate retries and link any financial allocation across independently evidenced split shipments to the source ledger. | bookwater-chennai-aar-2021; ghg-product-standard-2011 |
| v_inventory | support and cohort | Check positive matched output count, inclusion of attributable unsuccessful work, matching allocation denominators, native service units and the energy conversion. Confirm physical tanker and water burdens are external and that the observed electricity, hardware, hosting and payment layers each appear once. Report missing material records, resources or unresolved links as incomplete coverage. | ghg-product-standard-2011; gsf-sci-1-1-0; unsd-cpc3-intro-2025 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground inventory for the brokerage of one qualifying raw-water tanker shipment, with documented resource attribution and upstream links |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Equivalent separately identified intermediation input where an independent seller fulfils off-mains raw-water delivery and the model excludes duplicate brokerage burdens |
| excluded_use | Water withdrawn or delivered, tanker haulage, water-quality compliance or improvement, own-account supply, mains brokerage, standalone sensor lease, sewage operations or a current tax determination |
| required_metadata | Reference qualifiers and evidence keys, study period and follow-up cutoff, distinct case outcomes and financial close, platform resource measurements, allocation drivers, upstream service and geography, and inventory gaps |
| required_quality_disclosure | Case selection and accepted, failed, disputed and open counts, evidence coverage, measured and supplier inventory scope, allocation sensitivity, identity gaps and unsupported activities |
| update_trigger | Material changes in ownership, delivery responsibility, water grade or receipt criteria, platform or payment arrangement, activity units or geography, or representative collection evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| bookwater-chennai-aar-2021 | official_guidance | Tamil Nadu Authority for Advance Ruling, BookWater Tech Private Limited, order TN/42/ARA/2021, 30 November 2021, printed p. 4 §2.1, p. 8 §§3.1–3.3 and pp. 10–11 §6.1, https://gstchennai.gov.in/images/pdf/advance-ruling-under-gst/nov%2021%20BOOK.pdf#page=11 | Historical raw-water tanker model, actual buyer-side documents submitted, supplier agreement and invoice facts examined, independent sourcing and delivery responsibility, seller invoicing by the platform and online payment and fee distinctions. Transaction-level receipt and remittance remain primary study evidence. |
| unsd-cpc3-intro-2025 | official_guidance | UNSD, Central Product Classification Version 3.0 Introduction, paragraphs 33 and 96, https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Introduction.pdf#page=40 | Economic ownership and the distinct compensated non-financial intermediation product |
| unsd-cpc3-water-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 381, 452 and 454, subclasses 69230, 85630, 85684 and 85686, https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=454 | Off-mains water intermediation supplied by another provider, and adjacent own-account water, mains and freight boundaries |
| ghg-product-standard-2011 | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 7–9, https://pdf.wri.org/ghgp_product_life_cycle_standard.pdf | Life-cycle inventory boundaries, primary activity records and attribution hierarchy |
| gsf-sci-1-1-0 | standard | Green Software Foundation, Software Carbon Intensity Specification v1.1.0, boundary, energy and embodied emissions provisions, https://sci.greensoftware.foundation/ | Screening and attribution of software energy and equipment activity. No SCI result or default factor is used. |
