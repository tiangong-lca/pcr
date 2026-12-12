---
pcr_id: pcr.business-and-production-services.support-services.visitor-information-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# In-person visitor information at staffed destination centres

## 1. Scope and Applicability

Use this PCR for two-way, in-person assistance from an identifiable operator of a fixed, staffed tourist information centre to a visitor or prospective visitor. The operator handles a distinct question about the destination, such as how to reach a site, applicable opening information or a route option, and delivers a substantive answer or an actionable handoff that the recipient acknowledges. The service can be free at the point of use and delivered by volunteers. A counter within shared premises qualifies if the service and its material resources can be separated or attributed.

Tavistock Town Council's 2022 commissioned evaluation documents the Tavistock Heritage Trust visitor information centre at Court Gate, Bedford Square, its staffed assistance with local destinations and activities, and visitor feedback describing actual answers accompanied by relevant leaflets. Its 2019 table reports 14,883 in-person enquiries, 309 by email and 385 by telephone, with over 15,000 answered across the three channels in the accompanying narrative. The evaluation describes separate merchandise and ticket sales and records the centre's later move to the Guildhall. The City of Greater Geraldton's 2021–22 annual report records about 30,800 face-to-face enquiries at the Geraldton Visitor Centre, separately from telephone or email enquiries and reservations. These observations establish actual operation and delivery at identifiable centres. Their counts lack the request-level eligibility, completion and deduplication records required for the reference denominator. Neither report measures the physical inventory per request.

CPC 3.0 subclass 85972 covers supplying destination information to visitors or potential visitors, including broader routes such as preparing brochures. This PCR covers the staffed in-person route. Exclude greetings and ordinary reception, unrelated municipal help, passive brochure distribution, websites and remote enquiries, temporary pop-ups, tourism promotion campaigns, independent brochure production, booking, payment and retail transactions, live guided tours, bundled destination management with inseparable resources, and provision of accommodation or passenger transport. Information about these services may be part of a qualifying answer. Their transactions and subsequent use are outside the service inventory.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.visitor-information-services |
| classification_refs | CPC 3.0 85972 Visitor information services, narrower scope |
| covered_products | Substantively answered in-person destination information requests delivered by a fixed, staffed tourist information centre, including actionable handoffs acknowledged by the recipient |
| excluded_products | Ordinary reception, promotion alone, stand-alone brochures, remote channels, temporary pop-ups, ticketing and sales, guiding, inseparable bundled destination management, and downstream travel or other service use |
| representative_product | One completed request for local destination directions or access information, answered at a staffed information counter |
| production_route | Keep the information counter and relevant content available → clarify a visitor's request → consult relevant sources as needed → give the answer or actionable handoff → record disposition |
| market_state | In-person information given to the visitor or prospective visitor and eligible completion recorded |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver a substantive answer to one destination information request or an actionable in-person handoff at the staffed counter |
| How much | 1 distinct qualifying completed request |
| How well | Record that the answer addresses the in-scope question, or that a referral gives a named next point and practical next step and the visitor acknowledges receipt. Retain a contemporaneous disposition record or equivalent observed completion evidence. A repeat or correction for the same need remains part of one request. |
| How long or cycle | From intake at the staffed counter to the answer, acknowledged handoff or documented unsuccessful closure. Record the cohort dates and opening periods for resources supporting the counter. |
| reference_flow_link | answered_request |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed in-person destination information request |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Operator and service site; destination information remit; in-person staffed delivery channel; non-identifying request category and completion criterion; recorded delivery or handoff disposition; observation and opening periods; individual case or cohort basis; provider and supplier boundaries; coverage and material resource gaps |

The reference unit item corresponds to native Tiangong `Item(s)`. Use one item when a distinct request is completed. Several people receiving the same answer, several parts of the same question, staff transfers, and printed or spoken copies of the answer do not add items. Count jointly presented questions separately only when operational records demonstrate distinct needs and independently documented dispositions. Receipt of an answer does not establish visitor satisfaction or a successful downstream booking or journey.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_request` | answered_request | Number of items | item | Count distinct qualifying completions using cp_request. Exclude duplicate records, greeting-only contacts, abandoned requests and referrals with no documented actionable handoff. |
| `measure_power` | centre_electricity | Energy | kWh | Use metered kWh or integrate measured power over logged operating time and reconcile the relevant supply boundary. Convert using 1 kWh = 3.6 MJ only when the linked dataset requires MJ. |
| `measure_print` | information_leaflet | Mass | kg | Use measured item mass or a verified supplier unit mass for the actual print specification when converting issue and discard counts to mass. Reconcile stock and preserve the supplier boundary. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An identifiable operator makes a fixed destination information counter available for a defined opening interval and receives an in-person request within its remit |
| starting_condition_role | The visitor's question triggers the service. The attributable work of maintaining the information and keeping the service ready may occur before intake and enters the matched site and period inventory. |
| product_classification_scope | Site and counter readiness, information upkeep attributable to the route, two-way assistance and evidenced answer or handoff. The service ends at completion or unsuccessful closure. |
| recursive_input_rule | Link each consumed resource and attributable external input once. Where delivered printing or a purchased service already includes paper, production energy, transport or premises, account for that included resource within the linked dataset only. |
| upstream_dataset_requirement | Link energy to actual supply and period, printed stock to its specified supply and transport where material, water to the actual supply network, and centre waste and wastewater to actual collection and treatment. Match supplier units and coverage to the exchange. |
| disclosure | Report site, opening and metering periods, service and supplier splits, substantive and unsuccessful dispositions, downstream leaflet treatment boundary, treatment of premises and equipment, exclusions and material evidence gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_readiness` | centre_readiness | Include material counter equipment and premises service, electricity for lighting, equipment and space conditioning, content upkeep, water and waste handling as evidenced and attributable to eligible in-person service. Include allocable effects of maintaining readiness during covered opening hours, including idle time. Use the site and metering boundary to separate other activities and non-overlapping periods. | `tavistock-vic-2022`, `ghg-product-standard-2011` |
| `sb_delivery` | answer_request | Include the clarification, information lookup, answer or actionable handoff and any printed information actually consumed in providing the response. Include attempts and follow-up work through disposition in the defined cohort where they serve the in-scope route. | `tavistock-vic-2022`, `geraldton-vic-2022`, `ghg-product-standard-2011` |
| `sb_exclusion` | all stages | Separate promotion, non-destination reception, phone or digital help, tickets and retail, live guiding and downstream purchases or trips. The delivered leaflet is part of the information service. Its manufacture is upstream, centre discard goes to actual treatment, and disposal after the visitor takes it is outside this cradle-to-handoff dataset. Account for that downstream stage separately if a study requires it. | `unsd-cpc3-85972`, `tavistock-vic-2022`, `geraldton-vic-2022` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| centre_readiness | Centre and counter readiness | required | Defined opening and support periods with independently attributable space, supplies and equipment | Maintain the premises, equipment and information needed by the in-person counter | Attribution to the same completed request or cohort as answer_request |
| answer_request | In-person assistance and delivery | required | A visitor or prospective visitor presents an in-scope request at the staffed counter | Clarify, look up information, answer or make an actionable handoff, and record the disposition | answered_request |

### Process: Centre and counter readiness (`centre_readiness`)

#### Inputs

##### Product flows

###### Low-voltage counter electricity (`centre_electricity`)

Include actual low-voltage electricity at the site boundary for attributable lighting, equipment and electric space conditioning. Reconcile measured counter device totals with the premises supply so they count once.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Divide reconciled attributable site electricity by the positive matching completion count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity`
- Sources: `ghg-product-standard-2011`

###### Piped potable water (`centre_tap_water`)

Include material and attributable piped potable water supported by actual supply records, for instance water used to clean the part of the site used for the service.

- Selected flow: Piped potable water
- Flow property / unit: Volume / m³
- Amount rule: Divide evidenced attributable water volume by the positive matching completion count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water`
- Sources: `ghg-product-standard-2011`

#### Outputs

##### Waste flows

###### Wastewater to sewer (`centre_wastewater`)

Include material centre wastewater discharged to sewer when records substantiate the in-scope volume and destination. Account for materially different wastewater routes as separate exchanges when they occur.

- Selected flow: Sanitary wastewater to sewer
- Flow property / unit: Volume / m³
- Amount rule: Divide evidenced attributable discharged volume by the positive matching completion count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_wastewater`
- Sources: `ghg-product-standard-2011`

### Process: In-person assistance and delivery (`answer_request`)

#### Inputs

##### Product flows

###### Printed information leaflet (`information_leaflet`)

Include purchased paper visitor information leaflets actually issued with eligible assistance or discarded as stock attributable to that service. Reconcile issues, withdrawals, returns and remaining stock and differentiate free counter information from retail stock or general promotional distribution.

- Selected flow: Printed paper visitor information leaflet
- Flow property / unit: Mass / kg
- Amount rule: Divide the measured or supplier-mass-based leaflet consumption by the positive matching completion count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_leaflet`
- Sources: `tavistock-vic-2022`, `ghg-product-standard-2011`

#### Outputs

##### Waste flows

###### Separately collected wastepaper (`centre_paper_waste`)

Include attributable paper actually discarded at the centre and separately collected for treatment. Track paper taken by visitors outside the centre waste quantity.

- Selected flow: Separately collected wastepaper
- Flow property / unit: Mass / kg
- Amount rule: Divide the evidenced discarded and collected paper mass by the positive matching completion count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper_waste`
- Sources: `ghg-product-standard-2011`

##### Product flows

###### Completed visitor information request (`answered_request`)

Count one distinct two-way destination information request completed in person with a substantive answer received or an actionable handoff the recipient acknowledged.

- Selected flow: Completed in-person destination information request
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_request`
- Sources: `unsd-cpc3-85972`, `tavistock-vic-2022`, `geraldton-vic-2022`

Record additional material exchanges separately by actual physical identity, applicable unit, resource-driving activity and treatment. Screen for each non-electric source of space conditioning, directly used fuel and associated emissions, equipment and premises life-cycle shares, staff travel required for the service beyond ordinary commuting, attributable procured hosting or connectivity, site-printed paper and consumables, and residual waste. Include material applicable exchanges once with evidence, using separate rows for each actual exchange. For equipment and premises manufacture and maintenance, use an evidence-based usage share over the actual or documented service life and disclose material exclusions. Direct emissions belong to the site only where the site actually emits them. Electricity generation and outsourced production emissions belong in the relevant upstream datasets. The published operating cases support no default physical inventory quantities or numerical ranges.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_meter` | dedicated and shared premises and equipment | Subdivide using observed direct resource use first. For measured shared pools, allocate the remainder with a resource-specific physical driver. Use metered zone loads where available, measured device power and time for shared devices, and conditioned area-time for a shared space load only where comparable load intensity is evidenced. Reconcile attributed shares and the unallocated balance to each measured pool. Staff time alone is acceptable only if measurements demonstrate that it represents the particular resource use. | `ghg-product-standard-2011` |
| `alloc_separate` | mixed delivery channels and other centre activities | Separate information, bookings, merchandise, promotion, remote service and other operations by distinct records or supported causal allocation, including shared standby. Record the physical driver, denominator, fractions, period, and unresolved remainder. Require sensitivity analysis where a material result depends on a shared driver. Door traffic, booking value, revenue or time open alone provide no basis for attributing a resource across services. Hold a complete result if a material share is unresolved. | `tavistock-vic-2022`, `geraldton-vic-2022`, `ghg-product-standard-2011` |
| `alloc_request` | reference output and support work | The single output is the answered request. Fold each eligible request's supporting notes, interpretation, provided leaflet, and follow-ups into the same scope. Include attributable failed attempts and readiness in the cohort numerator. Assign no output item to an unsuccessful or unrelated contact. Keep any subsequent independently supplied activity outside this inventory. | `unsd-cpc3-85972`, `tavistock-vic-2022`, `ghg-product-standard-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

For one observation, reconcile direct and supporting activities to that request and report the result as a case observation. For a cohort, fix the site, opening periods and counter service definition before assigning outcomes. Keep a contemporaneous, non-identifying tally of eligible intake, successful answer or handoff, failed or abandoned attempts, and open or unresolved records. Assign qualifying requests once using temporary non-personal request keys or equivalent deduplicated observations. Reconcile eligible intake and dispositions, with retry links only within that service episode. Reconcile numerator resources to the same site, service and window and follow included attempts through disposition. Record outside-scope contacts separately. Hold normalization if the denominator is zero or materially incomplete or if material inventory coverage cannot be established. Disclose seasonality, opening-pattern differences and limits on comparability.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_request | answer_request | completion and disposition | anonymized shift tally or observed disposition record | site and shift, non-personal request key or deduplication method, channel, scope tag, disposition category, delivery evidence | At closure record whether a relevant answer was received or an actionable handoff was acknowledged. Reconcile repeat questions and same-episode transfers. Keep names, contact details, itineraries and free-text visitor records out of the inventory. | item | each disposition and shift reconciliation | declared shifts and follow-through of eligible attempts | actual counter at the named centre | per reference flow | reconciled counts by disposition and documented completion criteria |
| cp_electricity | centre_readiness | purchased electricity | site or submeter record and equipment observations | meter scope, supply region and voltage, interval, kWh or measured power and run-time, shared loads and physical driver | Reconcile counter and building loads to the actual site meter. Remove overlaps and attribute the remaining shared supply by a supported driver. Preserve supply details for the upstream link. | kWh | each covered meter interval | matched operation and readiness interval | actual centre premises and meter boundary | per reference flow | meter records, equipment measurements and partition balance |
| cp_water | centre_readiness | piped potable water | water supply and site observations | connection, covered interval, metered volume, end-use observations and attribution driver | Reconcile supply meter or measured fixture use within the actual water boundary. Document supply location and causal use share. | m³ | each covered meter interval | matched operation and readiness interval | actual centre water supply | per reference flow | supply and measurement evidence, attribution and scope reconciliation |
| cp_wastewater | centre_readiness | sanitary wastewater to sewer | sewer records or evidenced water balance | collection boundary and interval, discharged volume, measured losses or transfers, receiving treatment, attributable share | Use discharge records or an evidenced water balance accounting for material losses and transfers. Verify the receiving system and exclude sewage from outside the covered service share. | m³ | each covered discharge interval | site wastewater generated by attributable covered operations | actual centre and sewer service boundary | per reference flow | discharge or balance records and verified treatment route |
| cp_leaflet | answer_request | printed leaflets | supplier specification and stock records | print specification, verified unit mass, stock, issue, return and attributable discard counts, supplier coverage | Match the consumed units and actual specification against inventory and delivery records. Keep unsold or unused stock, passive distribution and other sales separate. Verify upstream printing coverage. | kg | each stock reconciliation period | issues and discards linked to the covered service and period | actual counter and supplying print facility | per reference flow | reconciliation of stock and actual use, measured or supplier-verified unit mass |
| cp_paper_waste | answer_request | separately collected wastepaper | weighed waste and actual treatment records | stream, measured mass, collection period, treatment route, attributable fraction | Reconcile measured mass and the actual treatment path to purpose and period. Keep paper supplied to visitors and other activities' waste out of this stream. | kg | each applicable collection period | discards from covered support and delivery activity | actual centre and receiving treatment | per reference flow | collection weight, disaggregation and treatment evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| reconcile_shares | all inventory rows | For each shared exchange measured over a consistent boundary, deduct verified direct assignments and attribute the remaining amount by each activity's documented driver share of the same measured pool. Reconcile all attributed quantities and any unresolved remainder to the measured pool. | cp_electricity, cp_water, cp_wastewater, cp_leaflet, cp_paper_waste, direct assignments and physical driver records | attributed quantity and reconciliation by exchange, scope and period | `ghg-product-standard-2011` |
| normalize_requests | all inventory rows | Sum attributable amounts for each distinct non-reference exchange over the same observed request or eligible cohort defined by site, period and channel. Divide each sum once by the matching positive count of distinct qualifying completions from cp_request. Include attributable failed attempts and support activity in the numerator. The normalized reference output is one item. | cp_request, reconciled measured or attributed exchange quantities | exchange amount per reference flow | `tavistock-vic-2022`, `geraldton-vic-2022`, `ghg-product-standard-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_completion | answered_request | Establish the actual service, location, in-person channel, eligibility, disposition and count uniqueness without publishing personal information. Treat provider annual reports as historical scope evidence unless contemporaneous records independently substantiate eligible completions and matched resources. | reviewed non-identifying disposition summary and period reconciliation |
| dq_physical | all inventory rows | Distinguish measured, causally allocated, demonstrably absent, and unresolved exchanges. Record supply or treatment geography, source period, materiality and cut-offs. Document assumptions, overlap controls, supplier inclusion and allocation sensitivity. | primary records, supplier scope statement, treatment or supply linkage and allocation reconciliation |
| dq_comparable | dataset and cohorts | Disclose site and duration, opening and seasonal conditions, request types and weighting if used, co-located activities, and limits on representing another site or time. Explain numerator coverage and unresolved shares. | period and service scope statement, cohort coverage and attribution review |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `vr_scope` | answered_request | Verify a real destination question, an identifiable fixed staffed visitor centre, a substantive in-person answer or actionable acknowledged handoff, and independently attributable operating resources. Exclude routine reception, promotion, remote channels, booking and retail, guiding, and downstream services. | `unsd-cpc3-85972`, `tavistock-vic-2022`, `geraldton-vic-2022` |
| `vr_count` | reference output and normalization | Verify unique eligible completed requests, a positive denominator, recorded unsuccessful and unresolved dispositions, and matching numerator and denominator scope. Reject footfall, printed pieces, booking count, or an unscreened public enquiry total as the denominator. | `tavistock-vic-2022`, `geraldton-vic-2022`, `ghg-product-standard-2011` |
| `vr_exchanges` | all inventory rows | Check physical units, documented supply and treatment boundaries, separate atomic exchanges and non-overlapping allocations. Flag a material unverified identity, missing resource coverage or unsupported zero or default. Verify material upstream resources are counted once. | `ghg-product-standard-2011` |
| `vr_information` | dataset evidence | Verify the stated time, site and service conditions, aggregate dispositions, and disclosure of uncertainty and seasonal representativeness. Reject disclosed names, contacts, individual itineraries or personally identifying case material. | `tavistock-vic-2022`, `geraldton-vic-2022`, `ghg-product-standard-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground cradle-to-handoff service inventory per completed in-person destination information request |
| downstream_use | secondary_dataset, background_dataset |
| allowed_use | Use for an independently attributable counter at a matching site and period or as a disclosed proxy for a comparable staffed centre, operating pattern, supply geography and coverage |
| excluded_use | Whole tourism programmes, online information channels, general reception, independent brochure production, booking and retail transactions, guided visits and visitor travel footprints |
| required_metadata | Reference qualifiers, recorded eligible completion count and coverage, site remit and operator, opening and metering windows, downstream and supplier boundaries, shared activity drivers and physical resource coverage |
| required_quality_disclosure | Case or cohort, observed disposition completeness, material exclusions, customer leaflet disposal boundary, attribution sensitivity, unresolved flow identities and limits to temporal and geographical transfer |
| update_trigger | Change of location, channel, opening pattern, service remit, major resource demand, shared-use configuration or upstream supply and treatment |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85972 | official_guidance | United Nations Statistics Division, Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025, printed and PDF p. 461, subclasses 85971 and 85972. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=461 | Destination information and brochure preparation under 85972, distinction from tourism promotion |
| tavistock-vic-2022 | literature | Tavistock Town Council, commissioned Tavistock Guildhall Gateway Centre Project Evaluation Report 2022, §7.2.1, printed pp. 29–30 (PDF pp. 30–31), including the 2019 VIC Visitor Enquiries table. https://www.tavistock.gov.uk/sites/default/files/inline-content/TGG%20Evaluation%20Report_Updated_July2022%20%281%29_0.pdf#page=30 | Actual Court Gate operation by Tavistock Heritage Trust, delivered assistance with relevant leaflets, channel-specific counts and distinct ticket sales and retail. No screened completion denominator or physical amounts. |
| geraldton-vic-2022 | official_guidance | City of Greater Geraldton Annual Report 2021–2022, Our Economy, printed p. 24 (PDF p. 26), Geraldton Visitor Centre description and service performance. https://www.cgg.wa.gov.au/documents/1295/city-of-greater-geraldton-annual-report-2021-2022#page=26 | Actual destination assistance at a named centre, distinct face-to-face, remote and booking measures and separate tourism development. No physical amounts or request disposition records. |
| ghg-product-standard-2011 | standard | WRI and WBCSD, Greenhouse Gas Protocol Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9, especially chapter 9, tables 9.1–9.2 and figure 9.2. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf#page=65 | Boundary and primary data principles, process subdivision and reconciliation of physical allocation. No centre-specific factors. |
