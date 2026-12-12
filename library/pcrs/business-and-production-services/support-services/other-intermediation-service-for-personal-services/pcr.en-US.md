---
pcr_id: pcr.business-and-production-services.support-services.other-intermediation-service-for-personal-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Online marketplace booking for independent household wash-and-fold laundry

## 1. Scope and Applicability

Apply to one booking made through a web or app marketplace in the United States when a household contracts directly with an independent provider for ordinary residential wash, dry and fold laundry. The provider accepts the order, fulfills it and returns the finished laundry. The household receives it, the platform earns a separately identifiable intermediation fee, and the household charge and provider payout are reconciled. Verify the applicable agreement and actual roles. The platform supplies matching and transaction support, and the provider owes the household the laundry service. A business that sells laundering as principal and assigns its own subcontractor is outside this PCR.

Poplin's marketplace terms describe that direct agreement and allocate fulfillment responsibility to the independent provider. The terms call the weight-based customer laundry charge a Platform Service Fee. This label alone does not establish intermediary remuneration. The terms and fee guide identify a separate customer Trust and Safety Fee for marketplace operation. The customer receipt guide identifies itemized laundry charges and additional fees, and the provider payout guide identifies Stripe transfer states. A named provider profile reports orders and laundry returned. A first-person Reviewed purchase documents a provider's pickup and return messages and receipt of the customer's own washed and folded household laundry. These public sources establish a performed route and document the current fee and payout structures. The 2024 purchase account does not show that the later fee and payout terms applied to that order. Qualify a foreground order from matched receipt, fee, completion and payout records under the terms applicable at the time.

CPC 3.0 subclass 85790 includes compensated intermediation between clients and independent personal service providers, including laundry and dry-cleaning agents. This PCR covers only the defined online household wash-and-fold route. Laundry supplied by the provider falls under CPC 971, including household textile washing under 97130. Exclude dry cleaning, self-service laundering, commercial or institutional laundry, standalone pressing, inseparable bundles, other personal services and advertising as outputs. Account for attributable failed and corrective marketplace work under Section 7.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.other-intermediation-service-for-personal-services |
| classification_refs | CPC 3.0 85790 Other intermediation service for personal services, narrower scope |
| covered_products | Fee-bearing online intermediation for one completed and financially reconciled ordinary household wash-and-fold booking with a separate independently contracting provider in the United States |
| excluded_products | Principal-sold or direct laundry supply, physical laundering and transport, dry cleaning, self-service laundering, commercial laundry, other personal services and inseparable bundles |
| representative_product | One completed and reconciled app booking for a household whose independently contracted provider returns its ordinary washed, dried and folded laundry |
| production_route | Verify provider eligibility → receive household request → match and record provider acceptance → confirm return and household receipt → reconcile customer charge, platform fee, provider payout and any linked adjustments |
| market_state | Provider fulfilled the accepted booking, household receipt is documented and the separately earned platform fee and provider payout are reconciled |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Arrange and settle one independent household wash-and-fold marketplace booking with receipt of the completed underlying service |
| How much | 1 completed fee-bearing marketplace booking |
| How well | Match the household's request and an independent provider's acceptance to fulfillment, household receipt, the separately earned intermediary fee and the reconciled charge and payout |
| How long or cycle | From attributable account verification and booking activity through fulfillment confirmation and financial closeout, including applicable adjustments and disputes through the declared observation cutoff |
| reference_flow_link | completed_booking |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed and settled independent household wash-and-fold booking intermediation service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Platform legal entity with web or app channel and US market; Household recipient and independently contracting provider roles with dated terms; Masked original order key with receipt evidence; Ordinary household wash-and-fold scope with acceptance date and return and receipt dates; Separately earned intermediary fee with payer and currency plus adjustments; Reconciled independent provider payout with final booking state; Reporting cohort with observation cutoff and open-case disclosure; Resource sites with supplier coverage plus allocation drivers and evidence gaps |

The native reference unit Item(s) has a conversion factor of 1. Each qualifying original booking yields one item regardless of wash load, garment count, weight, messages, retry count or number of transfers. Record the required qualifiers in dataset metadata, process notes or reference-flow documentation with masked or aggregated evidence.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| measure_booking | completed_booking | Number of items | Item(s) | Count one qualifying original booking under cp_orders. Reconcile the total eligible count N for the reporting cohort and use it as the common reference-flow denominator. |
| preserve_numerator | Inventory rows | Exchange-specific property | Exchange-specific unit | Retain the purchased service event, vCPU-hour or metered kWh in its own numerator unit. Divide the attributable total of each exchange by N. Record any conversions and exclude currency and laundry mass from exchange measurements. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Operating digital marketplace and attributable activity to verify eligible providers or receive a household request in the declared market and reporting cohort |
| starting_condition_role | Start of attributable platform foreground work, including a share of reusable verification and shared resources |
| product_classification_scope | CPC 3.0 85790 personal-service intermediation narrowed to online booking of ordinary independent residential wash-and-fold |
| recursive_input_rule | Recursively model attributable energy, infrastructure, equipment, external digital services and waste with independently verified, non-overlapping bounds |
| upstream_dataset_requirement | Match the actual exchange, supplier service definition, region, period, technology, unit and infrastructure coverage. Disclose proxy and allocation uncertainty. |
| disclosure | Declare the platform and provider roles, channel, fee payer, cohort dates and cutoff, failed work, supplier scopes and material exclusions, missing exchange identities and any unresolved quantities. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| include_mediation | Marketplace operation | Include attributable provider account verification, booking and matching, delivery/receipt status handling, payment capture, payout coordination, support and dispute work. Include the upstream supplies attributed to these activities. | poplin-marketplace-terms, poplin-payouts, ghg-product-standard |
| separate_laundry | Underlying provider and household | Keep the independent provider's wash, dry, fold, detergent, water, machines, laundry waste, packaging and collection or shared-route delivery in the underlying laundry supply. A provider's bundled delivery charge or payout establishes neither an exchange nor an allocation driver for platform impacts. Include a role's actual platform-specific activity only when independently evidenced and free of overlap. | unsd-cpc-3, poplin-marketplace-terms, poplin-provider-operations, ghg-product-standard |
| separate_supplier_scope | Resource and service boundaries | Identify whether supplier records already cover hosting electricity and cooling, equipment, network or payment functions. Screen for material storage, network traffic, electronic messaging, operator and attributable user devices, office utilities, equipment production and end of life, waste and direct emissions. Add distinct exchanges when material and document justified exclusions or open data gaps. | poplin-marketplace-terms, ghg-product-standard |
| close_cohort | Market, time and support | Define the reporting period by fulfillment date and the observation cutoff by evidenced settlement and adjustment timing. Link onboarding, retries and follow-up from outside the reporting dates to the originating orders or resource pool. Assign stand-alone unsuccessful in-scope attempts to the period of the first recorded request on the same service and channel, or use an evidenced causal allocation to a later cohort. Reconcile those attempts against workload totals once. Reattribute or revise later material corrections once, against the same cohort. | poplin-receipt, poplin-payouts, ghg-product-standard |

## 6. Process Inventory Structure

The cards cover likely foreground exchanges. Verify their actual purchase or operation and supplier scope before applying them. Quantify any additional material exchange screened under separate_supplier_scope as its own inventory row. Record missing information as an evidence gap.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| verify_provider | Verify provider eligibility | conditional | Applicable verification is documented and attributable to the cohort | Determine provider eligibility | Verification activity allocated per reference flow |
| arrange_booking | Match, record and settle the booking | required | A marketplace accepts requests and arranges bookings through an independent provider | Operate and deliver intermediation | 1 completed and settled booking |
| support_booking | Handle marketplace support and corrections | conditional | Attributable support or corrective work occurs in the reporting or closeout period | Resolve and evidence order and payment states | Support workload allocated per reference flow |

### Process: Verify provider eligibility (`verify_provider`)

#### Inputs

##### Product flows

###### Provider identity verification (`identity_verification`)

Include a separately purchased completed identity check used to qualify a provider. Use the supplier's actual verification-event definition and map the check to the eligible account period.

- Selected flow: Provider identity verification service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable completed verification events divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_identity`
- Sources: `poplin-marketplace-terms`, `ghg-product-standard`

### Process: Match, record and settle the booking (`arrange_booking`)

#### Inputs

##### Product flows

###### Hosted compute (`hosted_compute`)

Include externally hosted compute used for the marketplace's booking workflow when purchased on a verified vCPU-hour basis. Use the supplier's actual activity basis and map the workload to the booking cohort. If the purchased compute uses a different metering basis, document and model that basis with a matching supplier exchange.

- Selected flow: Hosted virtual compute service
- Flow property / unit: Virtual processor time / vCPU-hour
- Amount rule: Attributable hosted compute vCPU-hours divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_compute`
- Sources: `ghg-product-standard`

###### Card payment capture (`card_capture`)

Include the actual purchased service that captures household card payments for these bookings. Distinguish successfully processed captures from retries and record other material processor steps according to their contracted coverage.

- Selected flow: Card payment capture processing service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable card capture processing events divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capture`
- Sources: `poplin-marketplace-terms`, `poplin-receipt`, `ghg-product-standard`

###### Provider payout transfer (`payout_processing`)

Include a purchased transfer to the independent provider only to the extent outside the separately modeled card capture service's verified scope. Reconcile each actual batch transfer to the eligible provider balances it settles.

- Selected flow: Provider payout transfer processing service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable payout transfer events divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_payout`
- Sources: `poplin-payouts`, `ghg-product-standard`

#### Outputs

##### Product flows

###### Completed intermediation booking (`completed_booking`)

Record one booking from the matched order, provider acceptance, fulfillment and household receipt, itemized fee, closed adjustments and settled payout.

- Selected flow: Completed and settled independent household wash-and-fold booking intermediation service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_orders`
- Sources: `poplin-marketplace-terms`, `poplin-receipt`, `poplin-payouts`, `reviewed-poplin-household-order`

### Process: Handle marketplace support and corrections (`support_booking`)

#### Inputs

##### Product flows

###### Support office electricity (`support_electricity`)

Include metered electricity consumed by attributable support office equipment. Use recorded equipment use and reconcile the apportioned load against the site meter. Check separately purchased support for overlapping electricity coverage.

- Selected flow: Purchased grid electricity at the platform support office supply point
- Flow property / unit: Energy / kWh
- Amount rule: Attributable support office electricity kWh divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support_power`
- Sources: `ghg-product-standard`

###### Refund processing (`refund_processing`)

Include any separately recorded and contracted purchased service for refunds related to the booking cohort. Reconcile duplicate or partial refunds and verify which steps are already bundled with other payment processing.

- Selected flow: Card refund processing service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable refund processing events divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refund`
- Sources: `poplin-marketplace-terms`, `poplin-receipt`, `ghg-product-standard`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| assign_resources | Dedicated and shared resources | Subdivide directly traceable use by task, site, supplier or workload. Allocate shared compute using machine counters on the provider's billed activity basis and support electricity using recorded device time and measured draw. Where one verification serves multiple orders or services, allocate it across the evidenced active coverage period using comparable supported order activity or verified account-active days with observed use by scope. Document the driver and balance dedicated, shared, unrelated and unassigned use against each pool total. | ghg-product-standard, poplin-marketplace-terms |
| assign_exceptions | Retries, cancellations, disputes and batch payout | Link retries, disputes, corrections and refunds to the original booking. Add attributable work for failed in-scope attempts and verified later adjustments to the originating cohort using audited work or workload records. Separate work for other services or markets. For a pooled provider transfer, allocate a single event across its reconciled orders by verified comparable processing activity or separate measured processing steps. Use the supplier's scope and actual batch key to avoid counting it once for each order. | poplin-marketplace-terms, poplin-receipt, poplin-payouts, ghg-product-standard |
| retain_eligible | One order, one output | Count the original booking once only after independent provider acceptance, completed fulfillment, household receipt and reconciled charges, earned fee and provider payout. Declined, abandoned, cancelled, unreceived or still unsettled orders yield zero items. Keep a fulfilled order after a partial correction only if documented service receipt and reconciled earned fee and payout remain. A fully reversed intermediation fee disqualifies the order. A penalty, tip or administrative charge alone never qualifies a booking. Link replacements and reversals to the original. | poplin-marketplace-terms, poplin-receipt, poplin-payouts |
| reject_price_allocation | Charges, payouts and load | Treat fees, payout, taxes, tip, adjustments and laundry weight as order and reconciliation evidence where applicable. Use a measured resource or causal activity driver for impact assignment. Disclose material unassigned use and hold quantitative use if a causal driver is missing or N is zero. | poplin-marketplace-terms, poplin-receipt, ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_orders | arrange_booking | Eligible reference output | Terms, order state, recipient evidence, itemized receipt and settlement | Masked original and replacement keys, counterpart roles, market and governing terms, service type, acceptance and delivery/receipt evidence, settlement dates, fee payer, separately earned platform fee and currency, payout and adjustment status | Link provider acceptance, fulfillment and household receipt with itemized customer charges, actual fee retained and traced provider payout. Reconcile the captured amount across laundry charge, actual intermediary fee, tax, tip, applicable credits and adjustments, and separately trace cleared provider earnings to the payout. Verify dispute closure under the applicable agreement. | Item(s) | Each booking and adjustment | Fulfillment reporting period and declared settlement cutoff | Eligible US platform channel and matched account and processor records | per reference flow | Redacted join keys, recorded dates and status, reconciled ledger totals and applicable terms |
| cp_identity | verify_provider | Purchased identity verification | Supplier event export and provider account history | Masked account and check keys, event type, completion, boundary, market, eligible activity and coverage dates | Match purchased completed checks to provider eligibility logs and scope. Partition reused checks with comparable observed order activity or account-active days over the applicable coverage. | Item(s) | Each check and reporting cohort | Applicable account verification period and eligible cohort | Purchased service and verified provider accounts | per reference flow | Supplier service and event definition, de-duplicated checks, allocation reconciliation |
| cp_compute | arrange_booking | Purchased compute | Provider usage and workload export | Workload, supplier account, region, instance class, time, vCPU-hour definition and allocation key | Match provider-measured or provisioned vCPU-hours, on one consistent recorded basis, to marketplace workflow. Reconcile channel workload and supplier totals. | vCPU-hour | Each usage interval | Reporting cohort with linked retries and adjustments | Actual hosting region and account | per reference flow | Matched usage records, scope and provisioned or metered basis |
| cp_capture | arrange_booking | Customer payment processing | Processor and platform event records | Masked order and event keys, event type and state, time, supplier scope and bundled steps | Reconcile attributable card capture events to processor records and original orders. Identify separately modeled authorizations and retries where material. | Item(s) | Each capture | Reporting and linked closeout activity | Customer processor and eligible platform account | per reference flow | Event-count reconciliation, duplicate controls and supplier boundary |
| cp_payout | arrange_booking | Provider transfer processing | Processor transfer and provider settlement records | Masked provider, originating order and transfer keys, batch membership, status, date, order balance, purchase scope | Reconcile settled provider balances to actual transfers. Attribute each transfer once across its eligible and other supported activity and check any overlap with capture service. | Item(s) | Each transfer and closeout | Reporting cohort through its declared cutoff | Eligible provider accounts and payout processor | per reference flow | Linked order-to-payout evidence, batch balancing and contracted coverage |
| cp_support_power | support_booking | Support office electricity | Site and device meter logs, time records | Meter, voltage, electricity kWh, device operating draw and time, site and activity scope | Use the site meter and equipment measurements to allocate loads with cp_work. Account for paid support already covered by another supplier service. | kWh | Each covered period | Attributable reporting and later corrective work within cutoff | Actual support sites | per reference flow | Meter totals, observed duty cycles and coverage reconciliation |
| cp_refund | support_booking | Purchased refund processing | Processor and order adjustment records | Masked event, order and dispute keys, refund status, supplier service, date and overlapping product scope | Count distinct attributable purchased refund events, reconcile with the original booking and exclude events already covered by modeled capture or payout service. | Item(s) | Each processed refund | Reporting and closeout periods | Actual processor and matching platform account | per reference flow | Matched refund records, deduplication and verified purchased service boundary |
| cp_work | support_booking | Shared and corrective workload driver | Activity logs, support case history and time records | Site or system, service scope, masked order or cohort key, case state, device draw or workload counter, period and actual time | Separate dedicated, shared and unassigned workload by process and link failed or corrective work to the original cohort. Reconcile workload and resource pool totals. | min | Each recorded task or documented representative sample | Reporting period and declared cohort follow-up | Applicable platform, office and purchased support scope | per reference flow | Sampling and logging coverage, evidenced matching and reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_orders | completed_booking | Count unique original bookings satisfying retain_eligible after reconciliation through the declared cutoff. Divide pooled quantities only by a positive count. | cp_orders, cp_payout | Eligible count N | poplin-marketplace-terms, poplin-receipt, poplin-payouts |
| calc_identity | identity_verification | Sum directly attributable and allocated completed verification events and divide by N. | cp_identity, cp_orders, N | Verification events per completed booking | ghg-product-standard |
| calc_compute | hosted_compute | Sum eligible direct and apportioned shared vCPU-hours on one recorded supplier basis and divide by N. | cp_compute, N | vCPU-hour per completed booking | ghg-product-standard |
| calc_capture | card_capture | Sum reconciled and de-duplicated attributable capture events and divide by N. | cp_capture, cp_orders, N | Capture events per completed booking | poplin-marketplace-terms, ghg-product-standard |
| calc_payout | payout_processing | Sum separately covered attributable payout events using the verified batch attribution and divide by N. | cp_payout, cp_orders, N | Payout events per completed booking | poplin-payouts, ghg-product-standard |
| calc_power | support_electricity | Sum direct and causally apportioned support-site kWh and divide by N. | cp_support_power, cp_work, N | kWh per completed booking | ghg-product-standard |
| calc_refund | refund_processing | Sum separately covered, deduplicated attributable refund events and divide by N. | cp_refund, cp_orders, N | Refund events per completed booking | poplin-receipt, ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_order | Booking and legal scope | Verify independent provision, receipt of actual fulfilled service and final financial eligibility on a per-order basis. Keep recipient and provider identities, addresses, payment details and original identifiers in protected records. | Masked join keys, versioned terms, evidenced role, receipt, order, fee and payout states, and cutoff dates |
| quality_resource | Attributable material resources | Reconcile period and scope coverage across all included activities and screen additional material exchanges. Record data source, exchange identity, region, unit, measured or estimated status, any uncertainty and assumptions. Leave unknown activity unquantified. | Supplier exports, meter or task records, allocation balance and matching background inventory |
| quality_cutoff | Adjustment periods | Track unresolved cases, failed attempts and later corrections, showing which numerator and denominator cohort each affects. | Order-linked event history, closeout log and revision ledger |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_roles | Applicability | Confirm the household directly contracted the independent laundry provider, verify that it received completed ordinary household wash-and-fold, and confirm the platform's limited intermediation role. Exclude mixed bundles with inseparable principal-supplied services. | unsd-cpc-3, poplin-marketplace-terms, reviewed-poplin-household-order |
| validate_closeout | Output count | Require one unique original order and matched receipt, attributable earned platform fee, actual settled provider payout and closure evidence for each booking counted. Reconcile any bulk payout and adjusted fee with the original order. Keep failed or unresolved cases out of the denominator while logging attributable workload. | poplin-fees, poplin-receipt, poplin-payouts |
| validate_quantities | Inventory | Require N greater than zero, one verified denominator and a separate activity unit for each numerator. Verify measured or supplier activity, allocation reconciliation and supplier nonoverlap, including any provider/platform activity split. Missing material use or exchange identity blocks quantitative use. | ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | background_dataset |
| allowed_use | After scientific review and verification of an actual foreground inventory, use as one independently supplied marketplace booking exchange in a compatible study with matched geography, time, channel and service scope. Apply together with a separate underlying service inventory only after resolving shared activities. |
| excluded_use | Whole-laundry service footprint, comparison per load or kilogram of textiles, other personal services, bundled principal provision or default use of unverified quantities |
| required_metadata | Reference qualifiers, reporting and adjustment windows, provider and platform roles, allocation and supplier boundaries, inventory identity and version |
| required_quality_disclosure | Receipt, fee and payout completeness, numerator evidence, nonoverlap, excluded activities, proxy uncertainty and unresolved gaps |
| update_trigger | Change to applicable contract or remuneration, fulfillment responsibility, technology, supplier scope, geography, observation period or a material resource or settlement correction |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 455–456 and 530–531](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=455) | Fee-based personal-service intermediation and separation from household laundering under 97130 |
| poplin-marketplace-terms | standard | [Poplin Terms of Service, §§2(a–c), 4(d), 5(c–f), 6(a,c–d,g,i,k), 8(a,c,i–k) and 9(a–e)](https://poplin.co/terms-of-service) | Published marketplace roles and direct agreement, identity verification, distinct fees, collection and provider payment, disputed transactions |
| poplin-provider-operations | handbook | [Poplin, Who Does My Laundry — And Where Is It Done?, sections on provider responsibility, location and eligibility](https://poplin.zendesk.com/hc/en-us/articles/23107384510363-Who-Does-My-Laundry-And-Where-Is-It-Done) | Division of independent provider labor, laundry equipment and platform verification or support |
| poplin-provider-profile | literature | [Poplin, Stacee Parker provider profile, order count and returned-laundry summary below the introduction](https://poplin.co/laundry-pro-profiles/stacee-parker) | Operator-reported completed household supply, without order-level or inventory measurements |
| reviewed-poplin-household-order | literature | [Samantha Mangino, Reviewed, Poplin Laundry Review, 6 March 2024, sections on customizability, communications and returned laundry](https://www.reviewed.com/laundry/content/poplin-laundry-service-review) | Recipient's first-person documented household order and received laundry, with no matched monetary records |
| poplin-fees | handbook | [Poplin, Potential Fees, Trust and Safety Fee and Operational Fee sections](https://poplin.zendesk.com/hc/en-us/articles/24436347827995-Potential-Fees) | Distinguish actual marketplace fee evidence from supplier earnings or pricing labels |
| poplin-receipt | handbook | [Poplin, Where can I see my order charges and receipt?, sections on viewing and contents of receipts](https://poplin.zendesk.com/hc/en-us/articles/53724187081883-Where-can-I-see-my-order-charges-and-receipt) | Final receipt after delivery and separate customer line items for reconciliation |
| poplin-payouts | handbook | [Poplin Laundry Pro, How Payouts Work, updated 13 July 2026, fund states and completed payout history](https://poplin-laundry-pro.zendesk.com/hc/en-us/articles/52878739544347-How-Payouts-Work) | Completed delivery earnings, separation of pending transfers from actual payout and payout history |
| ghg-product-standard | standard | [WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Attributable processes, primary collection, subdivision and causal resource allocation |
