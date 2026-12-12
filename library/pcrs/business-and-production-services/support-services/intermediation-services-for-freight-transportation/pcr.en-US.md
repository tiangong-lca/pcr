---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-freight-transportation
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Brokerage of domestic road freight for one vehicle

## 1. Scope and Applicability

Use this PCR for a separately compensated broker that arranges one point-to-point road shipment of one operable passenger vehicle carried as cargo within the contiguous United States. The shipper requests the arrangement and an independently contracting motor carrier accepts the individual order. The broker supplies intake, carrier matching and tender, and booking confirmation. The carrier supplies transport under its own authority and transport terms.

Montway LLC's customer terms provide an example of this role. They distinguish the broker's earned compensation at carrier acceptance from the carrier's transportation charge, which the shipper may pay separately. The carrier's own transport terms and transport document govern its shipment role under the eligible route. Montway's business terms corroborate separate responsibilities and compensation, including cases where a broker's invoice covers both components. Retain evidence of the actual split even if the parties use one invoice. The terms and regulator records establish a real service model and identify evidence to collect. Quantities and the status of individual orders require operator records.

CPC 3.0 85630 covers paid freight intermediation through multiple channels and modes. This route excludes carriage by the broker, arranging a carrier's own legally accepted traffic under its direction, lead-only advertising, passenger transport, drive-away, shipments with multiple cargo vehicles, multimodal and cross-border arrangements, standalone logistics consulting, and separately supplied customs brokerage or forwarding. Packing, cargo custody, loading, warehousing and physical movement belong to their actual providers. The case excludes brokerage integrated into an inseparable transport service.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-freight-transportation |
| classification_refs | CPC 3.0 85630 Intermediation services for freight transportation, narrower scope |
| covered_products | Independent paid placement of one domestic road shipment of one operable passenger vehicle as cargo with a separate motor carrier |
| excluded_products | Physical carriage and drive-away, carrier's own dispatch, lead-only listings, multi-vehicle or multimodal brokerage, cargo custody, packing, warehousing, customs and separately supplied forwarding or consulting |
| representative_product | Broker's confirmed and separately compensated placement of one operable passenger vehicle road shipment |
| production_route | Receive a complete shipper order → vet and tender to an independent carrier → obtain that carrier's acceptance → confirm the arrangement to the shipper |
| market_state | Documented carrier acceptance and shipper confirmation with a separately identifiable brokerage remuneration and an independently contracted carriage obligation |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Match a shipper's order for one operable passenger vehicle carried as cargo to a separate authorized motor carrier and issue a dispatch confirmation |
| How much | 1 accepted brokerage arrangement |
| How well | The carrier accepted the single-order tender, the shipper was notified of the confirmed arrangement, the origin and destination and pickup window agree with the order, and brokerage compensation is separately identifiable |
| How long or cycle | One order from complete request intake to communicated carrier acceptance. Assign correction and cancellation administration by the status rules below. |
| reference_flow_link | confirmed_brokerage |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Confirmed road freight brokerage service for one vehicle |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Broker and resource sites, reporting period and eligible order cohort, masked order key, shipper and independent carrier roles and carrier authority at placement, contiguous US origin and destination and pickup window, road-only single operable passenger vehicle carried as cargo, booking channel, evidenced carrier acceptance and shipper confirmation, brokerage fee or commission payer and reconciliation basis, changes and cancellations, shared-resource allocation and missing data |

The item represents the brokerage arrangement and corresponds to the native count reference unit Item(s) at factor 1. Carrier delivery, cargo mass, distance, price and tonne-kilometres describe other attributes or outputs.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_confirmed | confirmed_brokerage | Number of items | item | Reconcile one unique brokerage order with an accepted carrier tender, transmitted booking confirmation and its settled status in cp_orders. Normalize to qualifying accepted brokerage arrangements from the same cohort. Cargo mass, vehicle count in a carrier's load, road distance and tonne-kilometres cannot serve as the denominator. |
| physical_resources | all inventory rows | Exchange-specific | Recorded exchange unit | Preserve the reporting periods and units for each resource. Convert measured electricity to kWh with a documented unit conversion when needed. Keep billed communications duration, hosting activity and money in their own units. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Broker receives a complete customer order for one eligible shipment with pickup and delivery details and a separable arrangement mandate. |
| starting_condition_role | Foreground intake gate. Record quote and intake work in the eligible service pool even if a request fails to reach this gate. |
| product_classification_scope | Separately remunerated placement of this road freight order with an independent carrier, within the general CPC 85630 brokerage concept. |
| recursive_input_rule | Treat any same-category purchased brokerage as a separately identified input only when a real distinct task and boundary are verified. Refer overlapping or opaque chains to scope review. |
| upstream_dataset_requirement | Match contributed utilities and external communication and hosting services to verified scope, geography, period and units. Reconcile overlap with any provider inventory. |
| disclosure | State the broker's mandate, the independent carrier's carriage obligation, applicable resource sites and suppliers, the placement endpoint, the fee split, and which other services belong to separate providers. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| brokerage_role | contractual scope | Confirm the broker controls brokerage work, the shipper controls the order and an authorized independent carrier accepts the transport obligation. Verify the entity, authority, shipper acceptance of the brokerage terms, the carrier's undertaking for this order and the broker's compensation and payer. Exclude traffic dispatched exclusively under a carrier's direction as its bona fide agent and arrangements under which the broker assumes carriage or through-transport responsibility. | unsd-cpc-introduction, unsd-cpc-85630, usdot-broker-records, usdot-dispatch-guidance, fmcsa-montway-authority, montway-customer-terms |
| service_endpoint | order and dispatch | Include intake, quoting, carrier search and qualification, tender acceptance, and communicated dispatch confirmation. Include the broker's administrative work to correct, cancel and reconcile the same placement where incurred. Carrier dispatch control, driving, vehicle fuel, cargo custody and delivery are outside this service inventory. A transport document may establish the carrier's role or link records. | montway-customer-terms, montway-business-terms |
| separate_services | neighbouring services | Keep cargo packing and handling, vehicle loading, custody, physical transport, storage, customs work, forwarding and standalone waybill or logistics consulting outputs outside this scope. Include an order confirmation as evidence of arranging the shipment. Standalone documents and multimodal organisation can fall within CPC 67910, whose note excludes freight intermediation. | unsd-cpc-85630, unsd-cpc-67910, montway-customer-terms |
| fee_separation | financial records | Tie separate brokerage compensation, its payer and carrier charges to the same order. Use itemized or independently reconcilable contract, invoice and remittance records, including refunds and credits. Pass-through carrier freight, detention and other carrier charges establish no broker product flow or environmental inventory quantity. | usdot-broker-records, montway-customer-terms, montway-business-terms |
| resource_boundary | provider activity | Include the brokerage share of metered operating electricity, business voice calling and hosted booking workload when incurred. Review other actual exchanges for materiality under the study boundary and document their identity and collection method separately. Assign service supply and infrastructure upstream where the matched dataset covers them, and reconcile any independently collected contribution to avoid double counting. | ec-pef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| place_order | Arrange independent road carriage | required | An eligible shipper order is tendered to an independent carrier and its acceptance is communicated | Brokerage receipt, carrier matching and confirmation, including attributable quote and exception workload | 1 item |

### Process: Arrange independent road carriage (`place_order`)

#### Inputs

##### Product flows

###### Brokerage office electricity (`office_electricity`)

Include low-voltage electricity attributable to the broker's office and equipment within the declared meter boundary. Use the actual supply and interval records. Allocate shared power with physically supported data.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Reconciled brokerage electricity divided by the eligible accepted arrangement count
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `ec-pef-2021`

###### Purchased voice calling (`voice_calling`)

Include the purchased voice calling exchange where the brokerage uses it for intake, carrier contacts, confirmation or exception administration. Match work line activity and billed usage to the cohort.

- Selected flow: Business voice telephony service
- Flow property / unit: Time / min
- Amount rule: Reconciled brokerage calling minutes divided by the eligible accepted arrangement count
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_voice`
- Sources: `montway-customer-terms`, `ec-pef-2021`

###### Hosted booking compute (`booking_compute`)

Include purchased virtual processor time where the brokerage's hosted booking system exposes verified workload data. Confirm whether usage is metered execution or provisioned capacity and match the upstream service to that basis.

- Selected flow: Hosted virtual processor service
- Flow property / unit: Virtual processor time / vCPU-hour
- Amount rule: Reconciled booking virtual processor hours divided by the eligible accepted arrangement count
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_compute`
- Sources: `ec-pef-2021`

#### Outputs

##### Product flows

###### Confirmed brokerage arrangement (`confirmed_brokerage`)

Count the eligible arrangement through its order and carrier acceptance, dispatch confirmation and remuneration evidence. Carrier delivery has a separate service output.

- Selected flow: Confirmed road freight brokerage service for one vehicle
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_orders`
- Sources: `montway-customer-terms`, `usdot-broker-records`

Review purchased storage, locally used office assets, separately collected equipment waste and other actual exchanges if material. Add separate exchanges using case records and a scope-matched supply or treatment dataset. Document evidenced absence and missing data separately. Avoid imputing fleet combustion or electricity supply emissions as direct brokerage releases.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocate_direct | electricity, voice and compute | Assign task-linked records and dedicated meters or workloads first. For shared pools, attribute active equipment electricity using measured operating-state draw and linked duty intervals. Use recorded work minutes to partition a demonstrated comparable shared office load. Allocate billed calling with call minutes and shared hosted processor service with matched tenant or measured workload time, tested against the corresponding total. Document and reconcile attributable idle service and all service groups. | ec-pef-2021 |
| allocate_failure | unbooked quotes and order changes | Charge the resources of repeated tenders and same-order amendments to that order. Pool abandoned, declined and pre-acceptance-cancelled requests with comparable in-scope order work by channel and site under the demonstrated resource driver. Keep them in the numerator, with zero items for these attempts. Disclose their status and counts. | ec-pef-2021, montway-customer-terms |
| allocate_completion | accepted orders, replacement and cancellation | Count at most one confirmed accepted arrangement for an underlying order when dispatch confirmation and earned brokerage remuneration remain evidenced. A later cancellation without carriage can qualify when the contract treats brokerage as performed and records retain the separate brokerage compensation. Disclose this cohort separately and exclude pure penalties, reversals and unconfirmed orders from the output count. Same-order replacement, corrections, credits and rebooking do not create another item. A new item requires a distinct shipper order for a distinct placement with its own confirmed acceptance and separately evidenced remuneration. | montway-customer-terms, usdot-broker-records |
| allocation_limit | other services and unresolved data | Allocate only the broker's work to this output. Report material shared pools with no justified work or resource driver as gaps. The fee and carrier rate document the transaction. They are not proxies for material, energy or activity. Publish no normalized result for a cohort with zero eligible accepted arrangements. | ec-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_orders | place_order | accepted output and service eligibility | brokerage agreement, order and dispatch ledger, carrier contract, financial records | order key, role and related ownership, authority, origin, destination, vehicle count and condition, pickup window, quote/tender/acceptance/notification times, decision status, changes, replacement links, commission/payer, carrier charges and adjustments | Match broker order, carrier undertaking, dispatch notice and fee records. Deduplicate status changes and retain the event history. | item | each order and change | entire matched cohort with an explicit opening and closing rule | all contributing brokerage channels | per reference flow | reconciled keys, authority evidence, redacted records of acceptance, notice and separate remuneration |
| cp_work | place_order | shared-office allocation and unsuccessful requests | task and time records | job or service group, task, channel, site, start and stop or duration, idle state, worker or device key, order status | Join time sheets or activity records by task and timestamp, remove overlaps and reconcile the broker team's total allocated and idle time. | min | each task or representative documented observation period | matched to resource periods and order cohort | all contributing office or remote teams | per reference flow | logged activity coverage, time-account reconciliation and documented contribution of abandoned work |
| cp_power | place_order | low-voltage electricity input | supply bills, meter logs, observed equipment duty | location, meter period and boundary, readings, kWh, supply geography, equipment and draw by state, logged duty, shared/idle use | Prefer dedicated meters. Match shared consumption to equipment measurements, duty and cp_work as justified. Reconcile allocated and unallocated kWh with the meter. | kWh | each meter interval and reporting period | matched to cp_orders and work logs | offices and other controlled sites contributing to the study cohort | per reference flow | reconciled bills, meter definitions and measured load or observed duty |
| cp_voice | place_order | purchased voice calling input | voice carrier records and brokerage call logs | supplier and service, period, channel, duration, masked line and task/order keys, allocation pool | Link actual calling records directly where possible. Reconcile total assigned and unassigned minutes with metered use on the applicable billing basis. | min | each call, reconciled by invoice period | matched to cp_orders and work logs | lines used by the broker for the eligible work | per reference flow | supplier usage statement and de-identified task-linked call log |
| cp_compute | place_order | purchased hosted booking compute input | cloud service inventory and workload records | service and region, tenant, job keys, usage unit, processor capacity and time or measured CPU usage, idle, reporting interval | Join purchased usage to booking workload by tenant and activity trace. Apply a documented resource driver to shared usage and reconcile to supplier records on the same metering basis. | vCPU-hour | each billing or metering interval | matched to cp_orders and work logs | relevant hosted regions, accounts and workload | per reference flow | provider usage export and traceable service and workload scope with coverage disclosed |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_orders | confirmed_brokerage | Count distinct eligible accepted order keys after status reconciliation. Include disclosed completed brokerage cancelled after acceptance only under allocate_completion. | cp_orders | Eligible accepted arrangement count N | montway-customer-terms, usdot-broker-records |
| calc_power | office_electricity | Sum directly attributed and reconciled shared kWh for the cohort, including eligible unsuccessful work, and divide by N. | cp_power, cp_work, cp_orders, N | kWh per accepted arrangement | ec-pef-2021 |
| calc_voice | voice_calling | Sum eligible directly linked and allocated calling minutes including eligible unsuccessful work, and divide by N. | cp_voice, cp_orders, N | min per accepted arrangement | ec-pef-2021 |
| calc_compute | booking_compute | Sum directly attributed and allocated virtual processor hours for the cohort, using a consistent supplier basis and including eligible failed work, and divide by N. | cp_compute, cp_orders, N | vCPU-hour per accepted arrangement | ec-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_order_join | service boundary | Join orders, matched carriers, acceptance and notifications, and brokerage remuneration to carrier charges. Record split, credited, replaced and cancelled status. Keep personal information out of published inventories. | Linked redacted contract, event and ledger records |
| dq_resource_match | foreground activity | Use periods, sites and workloads compatible with the orders counted. Document the treatment of work crossing cohort cutoffs, allocation coverage, proxy uncertainty, and sensitivity to pooled idle time and failed attempts. | Bills, meters or usage logs, work records and reconciliation |
| dq_missing | foreground gaps | Distinguish recorded zero and evidenced non-use from missing data. Absence of supplier records does not establish zero. Report material unresolved quantities or unsuitable background matches as limitations. | Coverage statement and matched or missing supplier data |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| check_eligibility | order and reference | Require one operable passenger vehicle tendered as cargo in a contiguous US road-only arrangement, identified distinct parties and their roles, accepted tender, documented shipper notice and reconciled remuneration. Verify separately supplied carriage using the transport undertaking. | montway-customer-terms, usdot-broker-records |
| check_count | count and cancellation | Reconcile the positive count to one item per eligible underlying order, with no canceled-before-acceptance output. Audit duplicates, replacement, reversal and post-acceptance cancellation, including late accounting adjustments. | montway-customer-terms, usdot-broker-records |
| check_exchange | inventory consistency | Verify a common eligible denominator, period and allocation scope. Require a valid collection method and documented driver per applicable row, an upstream data match or disclosed gap, and independent treatment of carrier transport. | ec-pef-2021 |
| check_fee_split | brokerage only | Treat a bundled undifferentiated charge or unresolved contract role as inconclusive for applicability. Confirm that passing through a freight payment does not add carriage to the brokerage output. | usdot-broker-records, montway-customer-terms, montway-business-terms |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset when provider-granular collection and the required review support that use |
| downstream_use | Model the separate arrangement service for one matched domestic road shipment using an independent carrier |
| allowed_use | Technologically and geographically comparable separately compensated placements, with the same unit and cancellation treatment |
| excluded_use | Carrier fuel, route performance, transport intensity or tonne-kilometres, a freight quotation, an undifferentiated bundled logistics service, or a full CPC 85630 average |
| required_metadata | Resource country and sites, period, brokerage route and booking channel, carrier arrangement role, acceptance and fee accounting, cohort rules, inventory coverage and background sources |
| required_quality_disclosure | Count, share of failed attempts and accepted-then-cancelled orders, period alignment, electricity and provider service data coverage, allocation sensitivity and material unresolved exchanges |
| update_trigger | Change in brokerage or carrier role, confirmation rule, cancellation and fee structure, site or booking system, supplier scope or observed shared-work allocation |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-introduction | official_guidance | [UNSD CPC 3.0 Introduction, para. 33](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Introduction.pdf) | Non-financial intermediation as a distinct product in division 85 |
| unsd-cpc-85630 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, pp. 452–453](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=452) | Paid matching without provision of the freight transport service, broader than the road-only case |
| unsd-cpc-67910 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, p. 377](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=377) | Other freight transport services and explicit exclusion for 85630 intermediation |
| usdot-broker-records | standard | [49 CFR Part 371, §§ 371.2–371.3](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-371/subpart-A) | Broker, carrier-agent and brokerage definitions, and transaction records separating compensation, non-brokerage and passed-through carrier charges |
| usdot-dispatch-guidance | official_guidance | [FMCSA Definitions of Broker and Bona Fide Agents, final regulatory guidance, 88 FR 39368, parts IV.A, IV.B and IV.D](https://www.federalregister.gov/d/2023-13080) | Distinguishes compensated arrangement from carrier-agent dispatch and lead listings by the facts of the service |
| fmcsa-montway-authority | official_guidance | [FMCSA SAFER Company Snapshot, Montway LLC, USDOT 2239816, MC-611862](https://safer.fmcsa.dot.gov/query.asp?query_param=MC_MX&query_string=611862&query_type=queryCarrierSnapshot&searchtype=ANY) | Corroborates the example company's property broker operating authority |
| montway-customer-terms | standard | [Montway Auto Transport Terms and Conditions, §§ 1, 3, 6–9](https://www.montway.com/terms-and-conditions) | Public broker-only agreement, acceptance endpoint, carrier's own undertaking, broker remuneration and separate carrier balance, cancellation and changed quotes. No activity or quantity data. |
| montway-business-terms | standard | [Montway LLC Terms and Conditions for Freight Broker Services, §§ 1–4, 6 and 15](https://www.montway.com/terms-conditions-b2b) | Corroborates separate carrier dispatch agreement and shipment role, and the broker's commission and carrier charges as distinct components, including within one invoice |
| ec-pef-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I, §§ 4.2 and 4.5](https://eur-lex.europa.eu/eli/reco/2021/2279/oj/eng) | Activity data collection, subdivision and physical allocation principles. Brokerage-specific drivers require provider evidence. |
