---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-telecommunication
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Commissioned online intermediation for new mobile voice subscriptions

## 1. Scope and Applicability

Apply to an independent online intermediary arranging a single new single-line postpaid mobile voice subscription for a consumer with a separate wireless carrier in the United States. An eligible plan may include data in the same agreement. The dealer presents authorized plans on its own website, takes the order and submits it to the carrier. The consumer contracts with the carrier for mobile service. The carrier accepts and activates the subscription and pays the dealer a commission traceable to that activation. A positive net payment must remain after the applicable reversal period. Verify the authority, plan eligibility, channel, acceptance, activation and actual net payment under the terms effective for the case. Source `tmobile-inphonic-exhibit-2004`.

CPC 3.0 subclass 85820 includes agent activities for wired, wireless and satellite telecommunications carriers and mobile virtual network operators (MVNOs). This method covers the narrower independently commissioned online route for new mobile voice plans. Own-account resale of telecommunications belongs to CPC 84190. Assess an MVNO selling wholesale airtime under its own customer contract as a separate telecommunications route. Exclude carrier-direct acquisition, wholesale sub-dealer recruitment, standalone lead sales and advertising, data-only or prepaid plans, pooled or shared lines, upgrades and renewals. Model retail handset or SIM supply, equipment shipment and returns separately, even when the same dealer performs them and eligible distribution or dispatch evidence helps verify the particular activation. Source `unsd-cpc3-telecom-intermediation-2025`.

The public SEC exhibit is the T-Mobile–InPhonic Premier I-Dealer agreement with a stated effective date of 1 July 2003. Its body separates carrier subscription acceptance and billing from the dealer's solicitation and equipment sale. The filed compensation schedule shows reconciliation and single-payment rules for new activations subject to chargeback. InPhonic's November 2004 prospectus describes actual carrier commissions and identifies T-Mobile among its carrier relationships. It distinguishes device sales and its Liberty Wireless MVNO, which purchased wholesale airtime from Sprint. Its operations description identifies order processing and customer support in Largo, Maryland, and primary and backup hosting in Virginia. These are historical locations and shared activities, with site- and route-level quantities to be established separately. New York's Division of Tax Appeals records InPhonic managing branded online portals including for T-Mobile and arranging actual access activations under major-carrier contracts. The prospectus and determination describe historical operations at aggregate level. Redacted terms and aggregate disclosures leave individual eligible activations and settled commissions to be verified from the applicable agreement and transaction records. Sources `tmobile-inphonic-exhibit-2004`, `inphonic-prospectus-2004` and `ny-inphonic-dta-2010`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-telecommunication |
| classification_refs | CPC 3.0 85820 (narrower scope) |
| covered_products | Independent online intermediation of one new consumer single-line postpaid mobile voice subscription under a direct carrier-to-consumer contract with a net activation commission paid by the carrier |
| excluded_products | Underlying mobile plan service and own-account airtime resale, carrier-direct enrollment, sub-dealer recruitment, standalone lead sales and advertising, prepaid and data-only plans, shared lines, renewals, upgrades, handset and SIM retail and physical fulfilment |
| representative_product | Completed net-paid online intermediation of a new mobile voice subscription activation |
| production_route | Authorized offer and dealer website application → carrier decision and service activation → dealer follow-up, commission settlement and chargeback reconciliation |
| market_state | One distinct carrier-confirmed eligible activation with positive net carrier commission paid and case-specific settlement and reversal exceptions closed |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Arrange one new mobile voice subscription through an independent authorized online dealer under a direct carrier-to-consumer service agreement. |
| How much | One distinct eligible activation with verified positive net carrier-paid commission. |
| How well | Match one originating dealer engagement to the consumer's agreement and acceptance, carrier activation and actual net commission settlement. Resolve duplicates, reversals and open discrepancies under the applicable terms. |
| How long or cycle | Follow the engagement from first dealer submission through payment and chargeback reconciliation, after the applicable adjustment window and closure of pending case exceptions. Include attributable preparatory work and unsuccessful activity for the same acquisition cohort. |
| reference_flow_link | `settled_activation` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed net-paid online intermediation of a new mobile voice subscription activation |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | dealer; carrier; US market; authorized online channel; effective agreement and plan; effective commission schedule; pseudonymous linkage from original engagement to agreement and activation and settlement; new single-line postpaid voice eligibility; cohort dates; chargeback expiry and closure cutoff; resource geography and supplier coverage; physical fulfilment split |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| activation_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one reference output per distinct eligible new carrier activation with verified positive net payment as defined by `c_eligible_count`. Use the same per reference flow basis for inventory. A registration, carrier approval before activation, retry, upgrade, equipment dispatch, fee line or subscription month alone yields zero reference output. |
| electricity_unit | office_electricity; hosting_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Convert electricity measurements using 1 kWh = 3.6 MJ. Preserve meter and supply boundaries. |

Subscription prices, settlement amounts, invoice events, airtime, shipped devices and carrier customer counts do not scale the functional unit.

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An independent dealer is authorized to present an eligible US carrier offer on its website, and a consumer first submits an application for a new single-line postpaid voice subscription through that channel. |
| starting_condition_role | First eligible-route application submission starts case tracking. Include the attributable share of offer maintenance and discovery, application attempts, support, settlement and record retention. |
| product_classification_scope | The carrier-commissioned online intermediation service through verified activation and paid settlement of one new consumer voice subscription. |
| recursive_input_rule | Record purchased application hosting and data transmission once each at the evidenced supplier boundary or represent their disaggregated physical inventory. Reconcile platform, supplier and shared-site overlaps. |
| upstream_dataset_requirement | Match electricity supply, equipment and attributable purchased services to actual unit, time, technology, geography and coverage. Obtain evidence for material exchanges and disclose remaining gaps. |
| disclosure | Identify the dealer site and provider functions, role split and exclusions, applicable eligibility and chargeback terms, population and timing, measured resources, allocation drivers and known gaps. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_engagement | intermediary delivery | Include attributable eligible offer maintenance, online application intake and submission, dealer follow-up and corrections, activation-status reconciliation, commission settlement and required case retention. Include retries, rejections and withdrawals incurred in providing the route. Include documented case-specific carrier-facing interface work only if it is separable from carrier service and attributable to the arrangement. | tmobile-inphonic-exhibit-2004; inphonic-prospectus-2004 |
| b_service_and_goods | carrier and equipment activities | Use the carrier's completion record and, where applicable, the device's order or dispatch record to evidence the transaction. Assign carrier plan delivery, network operation for usage and ordinary subscriber billing to the carrier service. Assign customer equipment and SIM production, wholesale supply, purchase, logistics, returns and device use to their respective equipment or telecom systems. Split shared order intake and support based on the work attributable to each activity. | unsd-cpc3-telecom-intermediation-2025; tmobile-inphonic-exhibit-2004; inphonic-prospectus-2004; ny-inphonic-dta-2010 |
| b_resources | physical inventory | Include attributable workplace electricity, intermediation endpoints, application hosting and storage, order-data transmission, and manufacture and retirement of equipment used to deliver the intermediation. Screen shared building heat, facility cooling water, backup generator fuel, refrigerant loss, outsourced case checks and end-user or carrier endpoints used for this arrangement when material. For any applicable additional exchange identify each actual fuel, refrigerant, waste or service individually under its own boundary. | ghg-product-standard-2011; gsf-sci-1-1-0 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| activation | Arrange and reconcile a new mobile voice activation | required | Authorized separate dealer submits an eligible online application to the contracting carrier and substantiates the activation and net payment | service output | `settled_activation` |
| resources | Operate attributable intermediation resources | required | Account for dealer work, attributable external services and allocable shared and capital resources | supporting inventory | Per reference flow after cohort attribution |

### Process: Arrange and reconcile a new mobile voice activation (`activation`)

#### Outputs

##### Product flows

###### Settled activation intermediation (`settled_activation`)

Confirm one eligible activation and its commission with `cp_activation` and `c_eligible_count`.

- Selected flow: Completed net-paid online intermediation of a new mobile voice subscription activation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `tmobile-inphonic-exhibit-2004`; `inphonic-prospectus-2004`

### Process: Operate attributable intermediation resources (`resources`)

Use the scoped protocols and cohort calculations for each exchange. Site and supplier records determine whether the conditional exchanges occur.

#### Inputs

##### Product flows

###### Workplace electricity (`office_electricity`)

Account for dealer case handling and attributable shared workspace loads. Separate electricity supply interfaces where they differ materially.

- Selected flow: Workplace electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable actual MJ per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_energy`
- Sources: `ghg-product-standard-2011`; `gsf-sci-1-1-0`

###### Disaggregated hosting electricity (`hosting_electricity`)

Record measured or otherwise evidenced data-centre electricity when representing the hosting inventory by disaggregated exchanges. Facility overhead belongs in the same boundary once, if applicable.

- Selected flow: Data-centre electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable actual MJ per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_energy`
- Sources: `ghg-product-standard-2011`; `gsf-sci-1-1-0`

###### Purchased application hosting (`purchased_hosting`)

Apply when the supplier provides an evidenced application hosting exchange for the intermediation workload. Check for embedded compute, storage, facility and hardware layers.

- Selected flow: Managed application hosting service
- Flow property / unit: Time / h for a verified hosting instance-hour
- Amount rule: Attributable delivered hosting instance-hours per reference flow where that unit is verified. For a different contracted basis, verify and use the matching native unit.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_workload`
- Sources: `ghg-product-standard-2011`; `gsf-sci-1-1-0`

###### Purchased application data transmission (`data_transmission`)

Apply to order, status and reconciliation data transmission that crosses a separately evidenced supplier boundary. Distinguish measured traffic from purchased capacity and separate this workload from the subscriber's use of mobile service.

- Selected flow: Application data transmission service
- Flow property / unit: Amount of data / GB for a verified transfer-based service
- Amount rule: Attributable delivered GB per reference flow where the service unit is verified. For a different contracted basis, verify and use the matching native unit.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_workload`
- Sources: `ghg-product-standard-2011`; `gsf-sci-1-1-0`

###### Dealer laptop manufacture (`laptop_equipment`)

Apply if dealer work uses a laptop. Attribute its actual configured equipment over its supported service life, separate from operational electricity. Model retirements and other material equipment as individual evidenced exchanges when present.

- Selected flow: Laptop computer
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable kg of evidenced configured equipment per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_equipment`
- Sources: `ghg-product-standard-2011`; `gsf-sci-1-1-0`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_subdivide | shared dealer and carrier interfaces | Directly assign channel and case workloads where records distinguish them. Subdivide shared intake, support and other work with handset retail, upgrades or other routes before allocating. Check that a billed hosting exchange and site electricity do not represent the same resource. | ghg-product-standard-2011; tmobile-inphonic-exhibit-2004 |
| a_causal | shared resource pools | Use comparable measured causal drivers for all beneficiaries and each resource, such as active staff or endpoint time, metered use, compute time, storage time-volume or transmitted data. Document the relevant population, any residual allocation and its sensitivity. Keep attributable unsuccessful workload in that route's resource pool. | ghg-product-standard-2011; gsf-sci-1-1-0 |
| a_money | nonphysical records | Use commission net of adjustments as case eligibility evidence. Keep commissions, subscription charges, handset receipts, discounts, deposits, bonuses and other financial lines distinct from physical exchanges and from the resource attribution driver. | tmobile-inphonic-exhibit-2004; inphonic-prospectus-2004; ghg-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_activation | activation | accepted and net-paid engagement | dealer application, carrier activation, remittance and adjustments | pseudonymous engagement and linked application and carrier activation references, channel and dealer authority, market and plan, consumer acceptance, status and timestamps, effective fee schedule, payment and reversals, disputes and closure | Match the dealer submission and consumer acceptance to the carrier's eligible new activation and applicable agreement. Reconcile the carrier's commission line and payment, reversals and corrections to that same case. | Item(s) for qualifying cases; settlement currency as evidence | Every case and settlement or adjustment event | First submissions in declared cohort followed through actual chargeback expiry and case closure | Actual US market, dealer channel and applicable carrier settlement boundary | Per reference flow basis counts each distinct qualifying engagement once and excludes open or fully reversed cases from output. Retain attributable closed unsuccessful activity. | Authorized offer and applicable terms, customer agreement acceptance evidence, carrier activation and adjustments reports, matched cash settlement |
| cp_energy | resources | separate electricity supply exchanges | meter, site and instrumented workload records | meter identifier, interval kWh, site, voltage and supplier, device power and runtime, facility burden and meter overlaps, route and interval | Reconcile offices and hosting meter intervals, load records and supplier coverage. Use verified equipment measurement or supplier data for uncovered material loads and document the estimate method if used. | kWh; MJ | Each meter interval and supplier period | Matched resource intervals for the acquisition cohort and follow-up | Actual sites and energy supply regions | per reference flow | Meter evidence, attributable use logs and supplier scope. Apply `c_resource` separately by supply, retaining MJ and reconciling workload to site totals. |
| cp_workload | resources | hosting and data transmission | usage telemetry and supplier service records | host configuration and region, instance-hours, compute activity, storage and backup GB-hours, delivered or reserved network unit, direction, traffic, scope, interface, supplier layers and all beneficiaries | Match workload tags and reporting intervals to operator and supplier records. Subdivide independent traffic and service layers before tracing quantities. | instance-h; GB-h; GB; verified delivered unit | Each event or resource interval and supplier period | Cohort activities and follow-up within covered capacity windows | Dealer, hosting and transmission supplier locations or evidenced service regions | per reference flow | Telemetry, service invoices and supplier coverage documentation. Apply `c_resource` to each verified exchange and reconcile measured and bundled layers. |
| cp_equipment | resources | equipment manufacture, use and retirement | asset ledger and usage records | configuration, site, net mass, device use by route, supportable lifetime use, deployment and retirement route, supplier boundary | Link actual configured device records and use time to the cohort and verified life-cycle boundary. Trace retirement or replacement and separate electricity. | kg; device-h | Each acquisition, use interval and retirement | Equipment lifetime and attributed cohort activity | Actual sites and upstream equipment and end-of-life regions | per reference flow | Asset and use records, lifetime basis and retirement evidence. Apply device-use apportionment and `c_resource`, counting embedded equipment once. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_eligible_count | settled_activation | Group dealer and carrier events by original qualifying engagement and match one distinct eligible new activation. Deduplicate across engagements by the carrier's activation key and assign it once to the verified originating dealer case. Reconcile net cash commission as case-linked paid commission minus case-specific reversals, plus or minus verified corrections. Count one only where net paid remains positive, applicable reversal time has expired and case disputes and adjustments are closed. Count zero for duplicates, cancelled or rejected orders, reversals giving zero or negative net payment, or unresolved cases. | cp_activation | Count of qualifying activations in Item(s) | tmobile-inphonic-exhibit-2004; inphonic-prospectus-2004 |
| c_resource | attributable exchanges | For each exchange, add case- or route-specific measured quantities to the attributable remainder of the shared pool after removing direct assignments. Allocate that remainder by the contribution to the relevant driver over all beneficiaries of that pool in the same interval. For equipment use actual configured device mass multiplied by the attributed fraction of justified lifetime device use. Convert electricity from kWh to MJ. Divide each resulting attributable quantity by the positive count from `c_eligible_count` for the same cohort, including attributable unsuccessful activity in the numerator. A zero count or unresolved material coverage leaves the result incomplete. | cp_activation; cp_energy; cp_workload; cp_equipment | Each native exchange quantity per reference flow | ghg-product-standard-2011; gsf-sci-1-1-0 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_case_proof | settled_activation | Retain a verifiable linkage between the online channel, direct service contract, eligible activation and paid commission with reversal closure. Use pseudonymous case references and document dates and terms without disclosing subscriber identity. | cp_activation |
| dq_cohort | outcome and resource timing | Report the included application cohort, follow-up cutoff, positive outputs, closed failures, duplicates and open cases. Reconcile resource and outcome records to the same cohort. Withhold complete status when unresolved cases or resource gaps could materially bias the result. | cp_activation; cp_energy; cp_workload; cp_equipment |
| dq_inventory_provenance | inventory exchanges | State unit, time, site or service region, primary evidence, any sampling and uncertainty, pooled resource coverage and omissions. Retain a supplier coverage check that distinguishes hosting, transmission, use and hardware. | cp_energy; cp_workload; cp_equipment |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_route | applicability | Verify the dealer's actual online authorization, consumer's new single-line eligible postpaid voice plan and independent carrier's direct service agreement. Exclude prepaid, data-only, own-account resale, equipment-only or upgrade-only cases and dealer recruitment. | unsd-cpc3-telecom-intermediation-2025; tmobile-inphonic-exhibit-2004 |
| v_output | reference output | Verify the carrier's distinct accepted activation and attributable positive net cash commission after chargeback expiry. Verify case closure and exclude repeated records, other dealers' activations and open cases. Fee schedules, public reports, activation intent and booked but unpaid commissions are insufficient. | tmobile-inphonic-exhibit-2004; inphonic-prospectus-2004 |
| v_resources | life-cycle and allocation | Confirm compatible cohort dates, positive denominator, complete material exchange inventory and evidenced allocation. Separate underlying voice service and physical goods, reconcile any shared interfaces, and account for each site and supplier layer once. Report material gaps without a complete-result claim. | ghg-product-standard-2011; gsf-sci-1-1-0 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Unit process inventory for one completed, positively net-paid new voice subscription activation arranged by the independent online dealer. |
| downstream_use | An intermediation process added where the study includes third-party acquisition and reconciles the boundary with carrier and equipment inventories. |
| allowed_use | A comparable US authorized dealer route with matching direct contracting, eligibility, cohort and physical resource boundaries. |
| excluded_use | A general voice or data service footprint, value per dollar of commission, carrier-direct acquisition, own-account MVNO or equipment life cycle. |
| required_metadata | Route and contracting roles, plan eligibility, observation and settlement cutoff, output count, operator and supplier geographies, native or unresolved exchanges, allocation and interface boundaries. |
| required_quality_disclosure | Outcome reconciliation, amounts and evidence coverage, missing supplier or native flow data, measured or estimated layers, residual allocation and uncertainty. |
| update_trigger | Material changes in channel, authority, plan population, settlement terms, site, hosting, transmission, equipment or co-delivery. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-telecom-intermediation-2025 | official_guidance | [UN Statistics Division, CPC 3.0 explanatory notes, 30 June 2025, PDF page 456, subclass 85820](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=456) | Separate carrier and MVNO agency from own-account resale under 84190. |
| tmobile-inphonic-exhibit-2004 | standard | [T-Mobile USA and InPhonic, Premier I-Dealer Agreement, effective 1 July 2003, SEC Exhibit 10.17](https://www.sec.gov/Archives/edgar/data/1133324/000119312504141670/dex1017.htm), recitals, §§ 1.3–1.4, 2.1–2.5, 2.8 and 3.4, filed Compensation Schedule pp. 25–29 and Definitions pp. 48–49 | Historical dealer authorization, direct carrier agreement and acceptance, activation and commission controls, distinct equipment sale, and settlement evidence requirements. The [Form S-1/A Amendment No. 2 exhibit table](https://www.sec.gov/Archives/edgar/data/1133324/000119312504141670/ds1a.htm) gives the earlier agreement date, and filed exhibit headings differ from some cross-references. Use the cited provisions and actual terms for a given engagement. |
| inphonic-prospectus-2004 | literature | [InPhonic, SEC Form 424B4, prospectus dated 16 November 2004](https://www.sec.gov/Archives/edgar/data/1133324/000119312504198462/d424b4.htm), Risk Factors pp. 7–8, 2003 operating results p. 40 and Business, Wireless Carrier Relationships and Operations pp. 62–64 | Actual historical carrier-paid commissions and separate retail handset and wholesale Liberty Wireless routes. Company-level revenue gives no case-level paid amount or reversal cutoff. |
| ny-inphonic-dta-2010 | official_guidance | [New York Division of Tax Appeals, Matter of David Steinberg, DTA 822971, p. 2, Finding 2 and footnote 1](https://www.dta.ny.gov/pdf/archive/determinations/822971.det.pdf#page=2) | Independent record of historical online portals, wireless activations under major-carrier contracts, handset sales and shipping charges. The tax determination supplies no individual carrier settlement. |
| ghg-product-standard-2011 | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/product-standard), chapters 7–9 | Attributional boundary, data collection and allocation; supplies no site quantities. |
| gsf-sci-1-1-0 | standard | [Green Software Foundation Software Carbon Intensity Specification v1.1.0](https://sci.greensoftware.foundation/), Procedure, Software boundary, Quantification method and Embodied emissions | ICT workload, facility and hardware coverage and allocation guidance; supplies no service quantities. |
