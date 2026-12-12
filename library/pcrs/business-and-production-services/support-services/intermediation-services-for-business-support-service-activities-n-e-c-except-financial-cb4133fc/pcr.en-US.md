---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-business-support-service-activities-n-e-c-except-financial-cb4133fc
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Fee-bearing primary mobile ticket intermediation for third-party live events

## 1. Scope and Applicability

Use this PCR when a separate ticketing agent offers and sells first-issue mobile admission on behalf of an independent organizer for a single U.S. live entertainment event. The organizer authorizes the agent to sell from its primary inventory and retains responsibility for delivering the event. The agent performs the sale, makes the issued admission credential available in the designated purchaser account, and earns and collects a documented intermediation fee from the purchaser or organizer. The method starts with the agent receiving authorized inventory for sale and ends at the recorded completion of the ticketing service. Apply it to an organizer, agent, event and sales channel connected by the governing agreement and operational records.

The frozen CPC 3.0 explanatory notes expressly include ticket reservation and sales for theatre, sports, amusement and entertainment in subclass 85890, alongside other non-financial business support intermediation. This PCR covers the fee-bearing, primary mobile route only. The ticketing provider's 2024 Form 10-K reports performed agency sales for third-party clients and distinguishes primary third-party sales from sales for its own promoter-controlled events. Its approximately 331 million fee-bearing and 307 million non-fee tickets are global ticketing aggregates spanning channels and categories. The City of San Antonio reports actual charges and royalties under its standalone ticketing agreement for 2002–03, separately from the 2004–05 projections. Anaheim's January 2011 memo likewise records continued separately supplied service to public events while proposing a new agreement. The Alamodome's Box Office information distinguishes the primary inventory and digital ticket access from the reseller channel, and the provider's prior purchase policy and mobile delivery instructions document the agent relationship, fee structure and electronic release. For a named offering, SoFi Stadium identified Taylor Swift Touring as producer, Messina Touring Group as promoter and Ticketmaster as the presale channel. Ticketmaster reported more than two million tickets sold across its Eras Tour dates on 15 November 2022. This records performed online primary selling under separately identified production and promotion. The tour-wide total crosses events and ticket types. The municipal accounts are historical and channel-mixed. Study-level links between individual orders, collected agent fees and mobile issue events, and measured physical resource amounts, require operator records.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-business-support-service-activities-n-e-c-except-financial-cb4133fc |
| classification_refs | CPC 3.0 85890 Intermediation services for business support service activities n.e.c., except financial intermediation, narrower scope |
| covered_products | Sale intermediation and operative mobile issue for one first-sale, fee-bearing admission to one U.S. live entertainment event on behalf of an independent organizer |
| excluded_products | Organizer's own admissions operation, agent-owned ticket inventory, resale or transfer, reservations without issue, free or no-fee distribution, standalone software or hardware supply, paper or print-at-home tickets, season or multi-event packages, bundled hospitality, transport reservations, event promotion or production, and separately supplied financial intermediation |
| representative_product | Completed agency sale and mobile issue of one fee-bearing primary admission ticket |
| production_route | Accept authorized primary inventory and publish its offer → handle availability, checkout and confirmation → issue and make the mobile credential available → reconcile the collected agent fee |
| market_state | Completed ticket intermediation at the first recorded point when an operative mobile admission credential is available and fee collection is confirmed |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete primary mobile ticket sale intermediation for an independent organizer |
| How much | 1 completed intermediation for one individual ticket |
| How well | Organizer authorization and first-sale provenance, completed sale, availability of the operative mobile admission credential in the designated account, and actual collection of the agent fee are documented |
| How long or cycle | From receipt of the authorized inventory through completion, or pre-completion terminal closure for an unsuccessful attempt. Record actual activity dates and the matched offering cohort defined in section 8. |
| reference_flow_link | completed_ticket_intermediation |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed primary mobile ticket intermediation service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Agent and independent organizer with allocation of obligations; U.S. event and type; single-event first-sale inventory and mobile pathway; fee payer and evidence of fee collection; issue and access-availability evidence; any scheduled release delay and outcome; declared offering and reconciliation periods; eligible ticket count and attempt outcomes; service sites and digital supply boundary; coverage and gaps |

Here one item uses the Tiangong native count unit `Item(s)`. The output represents the agency service for one ticket. An order may contain several eligible tickets.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_ticket` | completed_ticket_intermediation | Number of items | Item(s) | Count a distinct eligible issued ticket once with cp_ticket. Deduplicate reissues, notifications and payment retries linked to that same admission. Orders, seats offered, page views and venue scans cannot substitute for issued-ticket records. |
| `measure_electricity` | ticketing_site_electricity | Energy | kWh | Use meter readings or integrate measured power by recorded equipment state and duration, reconciled to source meter coverage. Convert to MJ using 1 kWh = 3.6 MJ when the linked supply requires it. |
| `measure_hosting` | ticketing_platform_hosting | Allocated instance operation time | h | Use recorded occupied instance-hours by comparable configuration, region and operating period only where the upstream service uses the same basis. Partition unlike configurations and require provider attribution for shared or bundled resources. Use evidence of activity beyond the provisioned capacity. |
| `measure_payment` | payment_processing | Number of items | Item(s) | Count documented provider operations by comparable operation type consistent with the supplier inventory. Distinguish captures and pre-completion reversals and retain qualifying unsuccessful activity where the supplier evidence measures it. Currency amounts cannot measure resource use. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The independent organizer gives the agent authority and first-sale inventory for an identified event and the declared mobile route. |
| starting_condition_role | Admission inventory, seat or general-admission capacity, event details and purchaser order information are inputs to the service's work. Include the agent's attributable handling and the physical resources it consumes. |
| product_classification_scope | Authorized, independent primary mobile sale intermediation for one admission with actual payment of the agent fee and an operative credential made available. |
| recursive_input_rule | Follow one ticket or attempt through all internal handoffs once. For contracted work use the component supplier inventory on its demonstrated boundary. Use records to eliminate overlaps before linking a service dataset. |
| upstream_dataset_requirement | Match electricity by site, supply and period. Match hosting and other purchased components by observed activity, provider boundary, region and period. Include attributable equipment, premises and other material life cycle contributions with supported backgrounds and document exclusions. |
| disclosure | State the organizer and agent roles, ticket type and channel, the completion point, cohort and disposition counts, operating geography, hosting and network coverage, equipment treatment, exclusions and missing exchanges. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_ticket_activity` | ticket_intermediation | Include attributable offer setup and availability handling, transaction and confirmation processing, electronic issuance and delivery verification, associated customer support and fee reconciliation up to completion or terminal closure. Include retries and pre-completion void and reversal work. | `lyv-2024-10k`, `tm-purchase-2021`, `tm-mobile-release` |
| `sb_digital_resources` | ticket_intermediation | Include the agent's equipment and premises use, attributable hosting and network activity, and each material purchased component used to perform the covered service. Reconcile whether the supplier inventory includes electricity, data transfer, equipment manufacture or support. Count each contribution once. | `ec-pef-2021` |
| `sb_other_functions` | event, customer and separate services | Exclude event promotion and performance, venue entry and scanning, purchaser device use and travel, parking, merchandise, hospitality and insurance. Include only payment operations needed for the covered checkout and its pre-completion reversal. Exclude independent financial intermediation and subsequent custody or disposition of funds. Face value, proceeds remitted to the organizer, taxes, commissions and refunds are monetary records for tracing, outside the physical inventory. | `unsd-cpc3-85890`, `lyv-2024-10k`, `tm-purchase-2021`, `alamodome-box-office` |

## 6. Process Inventory Structure

Track separately measured agent office and self-hosted workloads, or use documented attribution of shared meters. Review actual supplies, premises and equipment life cycles, leased or hosted capacity, network transfers and support, and treatment routes for any service-side waste. For each additional material exchange, supply one physically or operationally specific flow with its own basis, amount and connection. Examples include a separately acquired network data transfer service, consumed uncoated office paper and collected waste electronic equipment. Record direct elementary emissions only where the foreground causes them and evidence supports the quantity. Document evidenced absence and leave unmeasured material activity open. The public sales and fee records provide no physical ranges or default amounts.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| ticket_intermediation | Primary mobile sale and issue intermediation | required | Agent has authority and accepts primary inventory for the covered channel | Offer setup, order handling, mobile issue and fee reconciliation | completed_ticket_intermediation |

### Process: Primary mobile sale and issue intermediation (`ticket_intermediation`)

#### Inputs

##### Product flows

###### Agent site electricity (`ticketing_site_electricity`)

Include electricity metered or attributed to covered work at the agent's actual operating sites, including any self-hosted equipment within the same measured boundary.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Divide the reconciled cohort electricity by the positive eligible ticket count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity`
- Sources: `ec-pef-2021`

###### Managed application hosting (`ticketing_platform_hosting`)

Include externally supplied hosting when used and separately identified. Resolve its covered components with the provider and avoid a second electricity or network input for the same hosted activity.

- Selected flow: Managed ticketing application hosting service
- Flow property / unit: Allocated instance operation time / h
- Amount rule: Divide attributable instance-hours in each matched configuration and region by the positive eligible ticket count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosting`
- Sources: `ec-pef-2021`

###### Outsourced card processing (`payment_processing`)

Include the card transaction processing service where material and acquired to fulfill covered checkout. Restrict the exchange to its verified operation scope and exclude monetary settlement values.

- Selected flow: Electronic card transaction processing service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Divide observed attributable operations for each supplier-confirmed type by the positive eligible ticket count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_payment`
- Sources: `tm-purchase-2021`, `ec-pef-2021`

#### Outputs

##### Product flows

###### Completed primary mobile ticket intermediation (`completed_ticket_intermediation`)

Count the service once when the receipt and issue records establish paid fee collection and the operative mobile admission credential is available to the designated purchaser.

- Selected flow: Completed primary mobile ticket intermediation service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_ticket`
- Sources: `unsd-cpc3-85890`, `lyv-2024-10k`, `tm-purchase-2021`, `tm-mobile-release`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_shared` | shared equipment, sites, suppliers and orders | Directly measure or subdivide the route and substages first. Assign shared meter or platform loads with demonstrated physical drivers, such as measured device power by logged state and duration or equivalent-configured metered instance use. For shared checkout work, use traced order activity and eligible and ineligible ticket lines. Allocate within an order by line count only when evidence supports comparable resource use across those lines. Reconcile apportioned totals, report the driver and test sensitivity. Fee or face-value shares cannot substitute for physical attribution. | `ec-pef-2021` |
| `alloc_ticket_outcomes` | eligible-route attempts | Retain attributable pre-completion activity for failed, voided or abandoned attempts in the matched cohort. Assign them zero completed output. A completed agency service remains counted once if the event is subsequently canceled or the fee is later refunded. Record those statuses and exclude later handling from this declared completion boundary. Organizer admission performance and separate services have their own inventory. | `tm-purchase-2021`, `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Declare the agent, organizer, event and offer window before counting results. Reconcile all activities attributable to the authorized primary mobile offering, including work before launch, documented abandonment and completion or closure after the offer window. Classify open items explicitly and withhold a representative result for incomplete material cohorts. When release is delayed, keep the item open until the operative credential is available or the attempt closes. An authorization-only payment, confirmation email, temporary hold or account entry without an operative credential yields zero completed output. Voids or full fee reversals before completion yield zero, as does a refund before completion that makes the admission inoperative. An adjustment by itself does not create another service. Count qualifying tickets separately in a partly completed order. Where the agent collects its fee at order level, use the contract and settlement to identify the ticket lines covered by that fee. Use linked records to avoid double-counting replacements or duplicate status events.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_ticket | ticket_intermediation | Attempt disposition and reference outputs | Controlled agreement, pseudonymized order, issuance and fee records | Organizer and delegated role, event, channel, offering window, ticket and order link keys, original issue, access and version events, fee payer and collection event, void, refund and closure statuses | Reconcile authorized inventory and offering activity against distinct first-sale ticket and fee-settlement records, verify operative credential availability and reconcile unsuccessful or open outcomes. | Item(s) | Each ticket event and cohort closure | Setup through respective completion or closure, with subsequent cancellations and refunds separately flagged | Declared agent and organizer, event and delivery channel | per reference flow | Agency agreement, checkout and issue event reconciliation, matched settlement, deduplication and disposition totals |
| cp_electricity | ticket_intermediation | Agent electricity | Meter and equipment activity record | Site and meter, interval and kWh, submeter and device state, measured power and hours if attributed, load and allocation coverage | Reconcile site readings and supported attribution, remove supplier-covered and out-of-scope loads. | kWh | Meter interval and cohort reconciliation | Matching service activity window | Actual agent premises or assigned self-hosted location | per reference flow | Meter records, attributable workload evidence and reconciliation |
| cp_hosting | ticket_intermediation | Contracted hosting use | Provider activity, service boundary and usage record | Region, provider and service, configuration, occupied instance interval, eligible workload share, supplier inventory and represented components | Match workload logs to supplier activity and modeled basis, separating noncomparable configurations and deduplicating covered components. | h | Provider usage interval and cohort reconciliation | Matching service activity window | Actual hosting region and tenant boundary | per reference flow | Provider metering, contract and upstream coverage evidence |
| cp_payment | ticket_intermediation | Purchased card processing use | Pseudonymized provider operation and coverage records | Operation type and stable event key, eligible order link, date, state and supplier coverage | Trace provider operations to checkout and pre-completion reversals, deduplicate same events, separate operation types and apportion supported mixed orders. | Item(s) | Each applicable operation and cohort reconciliation | Matching attempt activity through completion or closure | Contracted provider scope and agent operations | per reference flow | Provider activity record, upstream operation coverage and order reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_ticket_cohort | all inventory rows | Sum each attributed exchange separately for the reconciled cohort and divide by the positive number of distinct tickets meeting the completion criteria. Include documented same-route unsuccessful activity in each relevant numerator. Reject a zero denominator. | Reconciled exchange totals, cp_ticket, positive eligible completion count | Exchange amount per reference flow | `lyv-2024-10k`, `tm-mobile-release`, `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_ticket_trace | Eligibility, completion and cohort | Preserve an auditable, access-controlled link from organizer authority to original ticket issue and collected agent fee. Publish only de-identified or aggregated evidence and report outcome totals and cohort completeness. | Agreement, documented fee and issue links, channel-specific disposition register |
| dq_inventory_cover | All applicable exchanges | Reconcile sites, suppliers, physical attribution and upstream boundaries. Record actual time and geography, missing values, excluded components and justification for absence. | Meters, operating and supplier coverage records, allocation reconciliation and gap disclosure |
| dq_representative_use | Dataset representativeness | Disclose whether a result is an individual offering or a defensible multi-offering average, including supported channel, event mix, demand and outcome variation and data limitations. | Cohort definitions and counts, observed workload distributions, data sources and sensitivity |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `vr_agency` | completed_ticket_intermediation | Verify organizer independence, agency authority, first-sale inventory provenance, U.S. single-event channel and actual fee collection. Identify the recipient account's operative credential availability from issue records. Reject an own-event or reseller route, standalone software or a fee-only record. | `unsd-cpc3-85890`, `lyv-2024-10k`, `tm-purchase-2021`, `tm-mobile-release` |
| `vr_cohort` | Ticket counts and matched inputs | Reconcile distinct ticket outcomes, including failed, voided, open, completed and subsequent cancellation or refund states. Verify the division uses eligible individual tickets, includes allowable unsuccessful work once and uses a positive complete cohort denominator. | `tm-purchase-2021`, `tm-mobile-release`, `ec-pef-2021` |
| `vr_amounts` | Inventory and linked suppliers | Check per-exchange units, period and geography, matched upstream profiles, supplier overlap, and evidence for allocation and omitted exchanges. Flag material gaps for review and reject amounts derived from gross ticket value or unmatched public aggregates. | `lyv-2024-10k`, `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground inventory of the agency service for one completed fee-bearing primary mobile admission ticket |
| downstream_use | secondary_dataset, background_dataset |
| allowed_use | A documented equivalent agency and single-event primary mobile route with matched organizational responsibilities, technology, geography and time coverage |
| excluded_use | Admission performance, attendance, event or venue operation, travel, resale, paper channels, separate software or financial services, or a proxy for the complete CPC subclass |
| required_metadata | Organizer and agent, event and route, cohort period and outcome criteria, primary and mobile release evidence, fee payer and collection evidence, attributed supply geography, supplier boundaries and reference basis |
| required_quality_disclosure | Disclose unmatched records and excluded activity, scope limitations, gaps in quantities and flow identities, allocation and upstream coverage, and observed variability and representativeness. |
| update_trigger | Material change in agent or organizer responsibilities, route or release conditions, supplier infrastructure, measured activity or allocation, or availability of better flow identity and foreground evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85890 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF p. 457, subclass 85890](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=457) | General non-financial support intermediation scope and express inclusion of entertainment ticket reservation and sales. |
| lyv-2024-10k | literature | [Live Nation Entertainment, FY 2024 Form 10-K](https://www.sec.gov/Archives/edgar/data/1335258/000133525825000028/lyv-20241231.htm), Part I Item 1 Ticketing and Part II Item 8, Note 1 Revenue Recognition and Note 12, Ticketing | Performed agency ticketing, own-event and third-party distinction, and mixed segment-wide fee and non-fee totals. These totals and recognition policy provide neither the eligible issue count nor physical performance for an individual channel. |
| san-antonio-tm-2003 | official_guidance | [City of San Antonio, Ticketmaster, L.L.C. Agreement Amendment and Extension, 18 December 2003, pp. 1–2, Background, Policy Analysis and Financial Impact](https://webapp1.sanantonio.gov/archivedagendas/docsguest/4ty5801%21.PDF#page=2) | Independent recipient's records of a supplied venue service, actual 2002 and 2003 charges and royalties across channels, and historical distinctions from projected 2004 and 2005 and venue counter sales. |
| anaheim-tm-2011 | official_guidance | [City of Anaheim Council Agenda Report, Licensed User Agreement, 25 January 2011, pp. 1–2, Discussion](https://local.anaheim.net/docs_agend/questys_pub/MG33247/AS33286/AS33289/AI34029/DO34030/DO_34030.PDF) | Retrospective evidence of actual separately supplied public-event ticketing at Anaheim Convention Center. The later proposed agreement terms are prospective. |
| alamodome-box-office | official_guidance | [Alamodome Box Office Services](https://www.alamodome.com/events/box-office-services), FAQs on online inventory, digital ticket access and refunds | Recipient-side description of primary inventory, electronic credential access and refund handling. No matched order or life cycle inventory. |
| sofi-eras-2022 | literature | [SoFi Stadium, Taylor Swift, The Eras Tour, event release dated 4 November 2022 in the text](https://www.sofistadium.com/news/detail/taylor-swift-the-eras-tour-1), announcement of the added August 2023 show and ticket presale | Names the distinct producer and promoter and identifies the authorized Ticketmaster channel for the SoFi dates. Announcement of a sales route, without individual issue or payment records. |
| tm-eras-2022 | literature | [Ticketmaster Business, Taylor Swift, The Eras Tour Onsale Explained, 19 November 2022](https://business.ticketmaster.com/press-release/taylor-swift-the-eras-tour-onsale-explained/), sales-record subsection and ticket totals | Reports completed primary presale transactions on 15 November 2022. The aggregate across Ticketmaster dates supplies no mobile-issue, per-ticket fee reconciliation, or physical resource evidence. |
| tm-purchase-2021 | standard | [Ticketmaster, prior Standard Purchase Policy applicable from 1 January 2021](https://legal.ticketmaster.com/purchase-policy/prior-version-purchase-policy/), sections 3–6, 10–11 and 14 | Historical U.S. agency terms with exceptions, order processing, fees, cancellation and electronic delivery distinctions. Check the actual contract and contemporaneous route before applying those distinctions. |
| tm-mobile-release | handbook | [Ticketmaster Help, Why can't I access my mobile tickets yet?](https://help.ticketmaster.com/hc/en-us/articles/9715716761233-What-is-a-delivery-delay?language=en_US), delivery delay and verification | Timing of credential release and distinction between verification in progress and an operative credential available to the buyer. The support page supplies no ticket cohort or physical metrics. |
| ec-pef-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32021H2279), sections 3.2, 4.4, 4.5 and 4.6 | Generic LCI boundary, data quality and allocation principles supporting the method. No ticket-specific rule or quantity is adopted from it. |
