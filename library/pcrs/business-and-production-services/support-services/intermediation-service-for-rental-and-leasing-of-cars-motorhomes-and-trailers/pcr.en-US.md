---
pcr_id: pcr.business-and-production-services.support-services.intermediation-service-for-rental-and-leasing-of-cars-motorhomes-and-trailers
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Commission-bearing online passenger car rental reservation intermediation

## 1. Scope and Applicability

Apply this method to an eligible UK-facing EasyTerra online reservation for one self-drive passenger car from an independent local lessor, backed by Auto Europe under its business agreement with EasyTerra. EasyTerra matches a renter's request with partner offers, creates the reservation in Auto Europe's booking system, and sends the renter the confirmed booking and voucher. Auto Europe provides the upstream broker booking connection and pays EasyTerra a booking-linked commission. The local lessor contracts with the renter and supplies the car. The reference service is EasyTerra's separable intermediation, including attributable purchased services. Apply the actual contract and commission schedule in force for the reservation. Sources `ukipo-easyterra-o002826` and `autoeurope-uk-terms`.

CPC 3.0 subclass 85670 includes fee- or commission-based client matching for car, motorhome and trailer rental or leasing, including car rental reservations. This method covers the narrower single-car, UK-facing, Auto Europe-backed online booking route. Exclude click-through referrals without matching and booking execution, direct lessor bookings, other broker routes, leasing, motorhomes, trailers, vehicles with drivers, multi-vehicle or travel-package sales, and separately sold insurance, excess protection, equipment and other add-ons. Required basic rental coverage remains part of the underlying rental terms. Exclude the local lessor's rental without a driver (CPC 73111), fleet and travel activities from the service inventory. Sources `unsd-cpc3-car-intermediation-2025`, `ukipo-easyterra-o002826` and `autoeurope-uk-terms`.

The UK IPO decision records the Auto Europe booking integration agreement in TK2, paid commission statements for the UK-facing EasyTerra account during parts of 2013–2019 and 2021–2024 in TK4, and confirmation of the partnership and monthly statements in TK5. TK9 contains real UK-consumer EasyTerra booking confirmations from 2010–2023. The public decision supplies no authenticated one-reservation link across TK9, the TK4 paid commission, and the local rental contract and fulfilment records. TK6 documents a different Booking.com route whose invoice rows cannot establish UK versus EU consumer origin. Separate sources describe the local rental agreement and booking-support roles, and the CMA reports booking-to-pickup cases from other channels and suppliers, including a consumer's online intermediary booking for pickup in Canada. Use these as scope evidence and obtain matching case records for a study. Record the consumer market, pickup city and country, and service operations and supplier regions independently. Sources `ukipo-easyterra-o002826`, `autoeurope-uk-terms`, `easyterra-uk-desk-cancel`, `cma-car-intermediaries` and `cma-car-intelligence`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-service-for-rental-and-leasing-of-cars-motorhomes-and-trailers |
| classification_refs | CPC 3.0 85670 (narrower scope) |
| covered_products | EasyTerra UK-facing online matching and execution of a commission-bearing Auto Europe-backed reservation for one self-drive passenger car, fulfilled under the renter's contract with an independent local lessor |
| excluded_products | Click referral, direct lessor sales, other broker routes, leasing, other vehicles, multi-vehicle or travel-package sales, optional insurance, excess cover and equipment, physical rental and travel |
| representative_product | One fulfilled and reconciled commission-bearing passenger car rental reservation intermediation service |
| production_route | Eligible offer selection → EasyTerra booking submission and Auto Europe confirmation → renter confirmation and voucher → authenticated lessor pickup and return → commission reconciliation and booking support closure |
| market_state | One eligible confirmed and fulfilled booking with positive net EasyTerra commission paid and reconciled, and order-specific exceptions closed at a documented cutoff |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the matchmaking, confirmed booking and closing work for one eligible passenger car rental reservation through the EasyTerra UK-facing channel and the Auto Europe partner system. |
| How much | One fulfilled and reconciled commission-bearing reservation. |
| How well | Match one reservation episode across the confirmed offer, partner reservation, customer voucher, independent lessor's actual pickup and closed rental, commission remittance and any refunds, adjustments or support. Verify the applicable terms and a positive net EasyTerra commission. |
| How long or cycle | Follow the episode from its first booking submission to rental fulfilment, commission reconciliation and booking-specific support closure by a justified cutoff. Attribute eligible preparatory and unsuccessful work during matched periods. |
| reference_flow_link | `completed_reservation` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fulfilled commission-bearing passenger car rental reservation intermediation |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | UK-facing channel and verified consumer market; roles of EasyTerra and Auto Europe and the independent lessor and renter; dated agreement and actual rate terms and payer; linked booking episode and partner reservation and voucher; single self-drive car class and pickup and return sites and dates; matched rental fulfilment and commission remittance and exception closure; cohort and cutoff; operating and supplier regions and inventory coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reservation_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use the same per reference flow basis for the inventory. Count each unique eligible episode once after evidenced pickup, closed rental and positive net commission settlement. Retries, amendments, vouchers, commission lines, car-days and mileage do not multiply the output. |
| electricity_unit | office_electricity, lessor_endpoint_electricity, hosting_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Convert measured electricity using 1 kWh = 3.6 MJ. Retain the site, supply voltage, region and meter boundary. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A UK consumer submits a reservation for one eligible self-drive passenger car through the UK-facing EasyTerra booking interface against an identifiable Auto Europe-backed offer. |
| starting_condition_role | Trace the case from first submission. Attribute preparation of partner listings and availability, matching and failed checkout activity from the same route. |
| product_classification_scope | Commission-bearing matching and booking execution through the EasyTerra UK-facing online channel, backed by Auto Europe, with the physical rental supplied by an independent lessor |
| recursive_input_rule | Represent Auto Europe's attributable availability, booking and settlement functions once as a documented upstream service or evidenced disaggregated inventory. Stop same-category recursion at this named service boundary and disclose the verified upstream coverage. |
| upstream_dataset_requirement | Match actual supplier, function, unit, geography and period. Keep Auto Europe booking-system, cloud, network and payment coverage distinct, and identify any embedded energy, hardware and endpoint layers. |
| disclosure | Report consumer market, pickup and return geography, operator and suppliers' operating regions, exact route terms, actual closure evidence, excluded activities, observed non-completions and residual coverage gaps. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_service | EasyTerra and Auto Europe | Include attributable feed onboarding, offer and availability retrieval, comparison, submitted booking, partner confirmation, voucher delivery, amendment, cancellations, payment administration and reconciliation, and booking support. Include failed requests, retries and voucher handling as activity. Exclude separately supplied ads, unrelated marketing and click-only referral products. | ukipo-easyterra-o002826; easyterra-uk-desk-cancel; unsd-cpc3-car-intermediation-2025 |
| b_rental | independent lessor and renter | Use the local rental contract and authenticated pickup and return or equivalent rental closure to establish fulfilment. Include only material order-facing digital confirmation and status relay attributable to the intermediation. Exclude desk rental contracting and physical handoff, vehicle manufacture, depot operations, cleaning, delivery, maintenance, depreciation, fuel or charging, renter travel and end of life from this service. Model the underlying rental separately when the goal requires it. | autoeurope-uk-terms; cma-car-intermediaries; cma-car-intelligence; unsd-cpc3-car-intermediation-2025 |
| b_resources | workplace and suppliers | Include evidenced office and support equipment use, booking compute and storage, message delivery, attributable payment processing and essential material booking-facing endpoint use. Account for attributable hardware manufacture and retirement and material disaggregated facility exchanges such as cooling water, backup diesel and refrigerant leaks. Use actual operating sites and one representation for each supplier layer. | gsf-sci-1-1-0; ghg-product-standard-2011 |
| b_nonduplication | tiered brokerage | Use a coverage ledger connecting EasyTerra's operator logs with Auto Europe's upstream activities and with the lessor's own records. Reconcile any embedded hosting, payment, broker costs and local status endpoint activity. Keep pass-through rental funds, deposits, local fees, protection and both brokers' retained amounts as separate financial fields. No commission, markup or rental price is a physical exchange amount. | ukipo-easyterra-o002826; autoeurope-uk-terms; ghg-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| match | Load partner availability and match a renter's request | required | Include the Auto Europe feed, availability lookups and eligible offer comparison plus attributable failed demand. | foreground | per reference flow |
| reserve | Submit and confirm the reservation and issue the voucher | required | Match partner system submission and response with the one eligible offer and customer booking notice, including amendments and duplicate handling. | foreground | per reference flow |
| close | Verify independent rental fulfilment and close the fee and support records | required | Reconcile actual pickup and rental close, commission remittance and adjustments, and open support with the accepted booking. | foreground | per reference flow |
| resources | Supply attributable operational and upstream resources | required | Measure site operating and equipment activity and purchased service functions by layer and count each once. | supporting | per reference flow |

### Process: Load partner availability and match a renter's request (`match`)

Record channel, partner offer, availability queries, selected terms and attributable unmatched or abandoned sessions using `cp_route`.

### Process: Submit and confirm the reservation and issue the voucher (`reserve`)

Reconcile the EasyTerra booking, Auto Europe reservation, final voucher and partner system changes using `cp_route`. The voucher documents the reservation.

### Process: Verify independent rental fulfilment and close the fee and support records (`close`)

#### Outputs

##### Product flows

###### Fulfilled commission-bearing passenger car rental reservation intermediation (`completed_reservation`)

Count one reconciled episode with an independent lessor's evidenced pickup and rental close, and positive net commission retained after reversals.

- Selected flow: Fulfilled commission-bearing passenger car rental reservation intermediation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ukipo-easyterra-o002826`, `autoeurope-uk-terms`

### Process: Supply attributable operational and upstream resources (`resources`)

Use the individual verified exchanges for applicable material layers. For actual support devices, cooling, waste treatment, refrigerant release, backup fuel and other material activities, verify the site and classify each additional exchange by its direction and flow type. Record an evidence gap when a material layer lacks a verified supplier unit, identity or amount.

#### Inputs

##### Product flows

###### EasyTerra booking support premises electricity (`office_electricity`)

Assign metered workplace load to the offer, booking, voucher, finance and support activities. Use the actual occupied workplace and electricity interface.

- Selected flow: Office electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable MJ per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_facility`
- Sources: `gsf-sci-1-1-0`, `ghg-product-standard-2011`

###### Lessor reservation status endpoint electricity (`lessor_endpoint_electricity`)

When material and derived separately, include the electricity attributable to the lessor terminal's digital confirmation or status reply required by the broker reservation. Exclude rental desk work for executing the rental contract and handing over the car. Reconcile any status workload already represented in the partner service.

- Selected flow: Reservation status terminal electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable terminal MJ per reference flow for the substantiated digital activity.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_facility`
- Sources: `autoeurope-uk-terms`, `gsf-sci-1-1-0`

###### Disaggregated reservation hosting electricity (`hosting_electricity`)

Use when booking-system electricity is quantified as a distinct facility supply. Reconcile ICT and facility meters and supplier coverage.

- Selected flow: Data centre electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable MJ per reference flow for disaggregated hosting.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_facility`
- Sources: `gsf-sci-1-1-0`, `ghg-product-standard-2011`

###### Upstream broker reservation processing (`partner_booking`)

When using a supplied service dataset, verify the delivered reservation processing unit and which Auto Europe functions and facilities it covers. If measured and represented by activity instead, quantify disaggregated exchanges and leave the bundled service exchange out.

- Selected flow: Upstream car reservation processing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual attributable supplier processing units per reference flow where the supplier's verified unit counts reservation processing episodes.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_supply`
- Sources: `ukipo-easyterra-o002826`, `ghg-product-standard-2011`

###### Purchased booking application hosting (`managed_hosting`)

Use when managed hosting is an attributable purchased service. Match the configured instance and region and reconcile coverage of compute, storage, cooling and equipment before adding any disaggregated resources.

- Selected flow: Managed booking application hosting service
- Flow property / unit: Time / h
- Amount rule: Actual attributable instance-hours per reference flow where the delivered hosting unit is verified.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_supply`
- Sources: `gsf-sci-1-1-0`, `ghg-product-standard-2011`

###### Purchased booking data transmission (`network_transmission`)

Include a separately supplied data transmission layer for route and partner requests, confirmations or other booking messages when their measured volume and boundaries are verified. Check for links already represented in broker or hosting services.

- Selected flow: Internet data transmission service
- Flow property / unit: Data volume / GB
- Amount rule: Actual attributable transmitted data volume per reference flow when data volume is the delivered service unit.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_supply`
- Sources: `gsf-sci-1-1-0`, `ghg-product-standard-2011`

###### Purchased electronic payment processing (`payment_processing`)

Apply to a material verified processor service outside the upstream broker or hosting coverage. Use distinct actual event types and deduplicate replicated status postings.

- Selected flow: Electronic reservation payment processing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual attributable processor event units per reference flow where a distinct event is the verified unit.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_supply`
- Sources: `autoeurope-uk-terms`, `ghg-product-standard-2011`

###### Operator laptop manufacturing (`laptop_manufacture`)

Where applicable, allocate the actual configured unit's device manufacturing inventory by supported lifetime use. Screen equipment retirement and other material devices separately.

- Selected flow: Portable laptop computer
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Actual attributable configured device mass per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assets`
- Sources: `gsf-sci-1-1-0`, `ghg-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_resource | shared operating and support capacity | Subdivide identifiable EasyTerra and Auto Europe work and distinguish paid ads, click-only referrals, other partners and add-ons first. Allocate remaining feed and API activity by like request class and measured work, support by active booking case time, compute by tagged use or reserved capacity, storage by GB-hours and network by transmitted bytes. For shared equipment use documented power-weighted device time. Reconcile all beneficiary routes and residual capacity at the same site and period. | gsf-sci-1-1-0; ghg-product-standard-2011 |
| a_cancellations | unsuccessful activity | Keep attributable searches, timeouts, retries, failed payments, amendments, cancelled bookings and no-shows in the numerator. Attach replacements and retries to the original case only when the documented linkage shows one order episode. Exclude duplicate, no-show, cancelled, fully reversed, zero-net-commission and open episodes from the denominator. | ukipo-easyterra-o002826; easyterra-uk-desk-cancel; autoeurope-uk-terms; ghg-product-standard-2011 |
| a_commercial | commissions and related services | Treat the EasyTerra revenue and Auto Europe payment for that same commission as one transfer. Record the broker's own retained margin separately and reconcile fees across both parties by booking key, payer, payee and settlement line. Never sum mirrors, use gross rental price or margin to allocate resources, or credit avoided travel. Segregate add-on underwriting, claims and physical rental activity from shared booking pools. | ukipo-easyterra-o002826; autoeurope-uk-terms; ghg-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_route | reserve | matching, offer and booking execution | EasyTerra front end and partner system offer, API and voucher logs | pseudonymous root and revision keys, consumer market evidence and sales channel, partner and offer IDs, car category and self-drive flag, mandatory base rental terms and any separately sold extras, search/session ID, classified requests and outcomes, creation and confirmation timestamps, lessor entity and pickup and return sites, voucher and revision events | Join tagged channel activity from offer selection and first submission through partner confirmation and customer delivery. Reconcile voucher reissues and partner changes to the root. Preserve failed and unmatched activities and link to an eligible pool by channel and offer class. | counts by event class; timestamps | each request, change and issue | selected first-submission cohort and preparatory and follow-up activity | actual EasyTerra and Auto Europe service sites and relevant endpoints | Count unique requests at their actual workload and unique reservation roots separately. Keep response retries as workload. | Tagged channel and route, archived offer terms, partner confirmation, linked reservation and final voucher |
| cp_closure | close | independent rental, commission and support closure | lessor contract and checkout/return record, partner remittance and intermediary ledger, ticket history | linked reservation, voucher and lessor contract IDs, actual lessor and pickup/return city and country and timestamps, rental closed status, dated agency agreement and rate schedule and variations, fee calculation base and currency, gross and pass-through lines, payer/payee, paid commission posting, payout batch, reversals, reconciliation and unresolved or closed tickets | Obtain authentic local lessor evidence of pickup and completed rental. Match the contract, checkout and close to the voucher and partner reservation. Compare partner remittance and EasyTerra ledger with the actual rate terms, and resolve exceptions through the cutoff. Keep raw guest details out of the study handoff. | Item(s); original settlement currencies recorded separately | each reservation and status or settlement update | first-submission cohort through justified fulfilment and finance and support cutoff | actual lessor rental site and the documented booking and settlement entity boundaries | One verified eligible episode per pseudonymous root. Reconcile statement, payout and ledger mirrors without adding them. Preserve all failure and open categories. | Actual dated contract and fee schedules, lessor pickup and closure record, matched remittance and ledger and support disposition |
| cp_facility | resources | attributable office and hosting electricity and applied drivers | meter, site inventory, occupancy, device duty and hosting usage reports | site IDs and grid and voltage, interval kWh, coverage and meter topology, device-use time and power, support case duration, compute and memory use or reservation, storage and backup GB-hours, transmission bytes, facility versus ICT meter boundary | Match actual use and meters to the workload drivers for each route and activity interval. Verify physical coverage against vendor service boundaries. Identify identifiable idle overhead and report any residual. Direct assignment first then causal allocation for shared draw. Reconcile facility sum and outside-meter records once. | kWh; W; device-h; core-h; GB-h; bytes | interval and workload event | matched service periods, including relevant prep and follow-up | actual office sites, endpoint sites and hosting facilities by region | per reference flow | Meter or bill records and meter topology, site and supply identifiers, tagged workload logs and period match |
| cp_supply | resources | upstream booking connection and contracted services | partner activity export, service terms and supplier inventory coverage | availability request and response type, reservation and voucher operations, network hops and transmitted bytes, storage and hosting use, payment authorizations and reversals by unique event, provider unit, ownership, sites, region, lifecycle and scope exclusions, event outcome and interval | Reconcile partner service logs, contracts and supplier records on pseudonymous case or workload identifiers. Separate Auto Europe-specific ticket handling and settlement from EasyTerra work and local lessor operations. Record matching supplier-declared inventories or measured disaggregated quantities. Allocate bundled quantities only to verified distinct service units. Deduplicate mirrors and separately represented embedded resources. | verified service units; request or event count by class; bytes; usage hours | per event and reporting interval | aligned with the cohort, capacity windows and finance cutoff | actual upstream broker, hosting, network and payment supplier service boundaries | per reference flow | Partner and supplier scope statement, workload exports with request classes and reconciliation to covered layers |
| cp_assets | resources | attributable hardware and retirement activity | asset ledger, device use and retirement records | configured device net mass, workplace and ownership, case or workload use, service life basis, productive and reserved hours, use geography and actual or specified treatment route | Measure configured mass without packaging and match documented use, lifetime and retirement records to actual asset type. Verify manufacture and end-of-life boundaries against suppliers. Use the attributable device-use fraction of total lifetime use. Keep retirement and operating power separate and reconcile embedded assets. | kg; device-h | acquisition, use intervals and retirement | asset service life and matched cohort activity periods | actual use, equipment supply and treatment regions | per reference flow | Asset specification or measurement, workload and lifetime evidence and retirement route |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_count | completed_reservation | Select roots by first eligible booking submission in the declared window. Join the final voucher to actual pickup and rental closure and check net paid EasyTerra commission and support closure. Count distinct eligible roots once and report each excluded outcome. | cp_route, cp_closure | N, closed fee-bearing reservations in Item(s) | ukipo-easyterra-o002826; autoeurope-uk-terms |
| c_fee | settlement evidence | In the actual currency reconcile the eligible contractual commission base and schedule to the paid posting and signed order-linked adjustments. Preserve positive net commission only where the remittance and EasyTerra ledger agree after adjustments. Remove duplicated mirrored lines and keep gross hire, tax, deposits, separately sold add-ons and Auto Europe retained amounts distinct. Disclose and reconcile currency conversion only when required. | cp_route, cp_closure | reconciled commission and separate amounts by counterparty and currency, used as eligibility evidence | ukipo-easyterra-o002826; autoeurope-uk-terms |
| c_share | operating and supplier exchanges | For each site, interval and exchange add the route's direct assignments to the unassigned pool multiplied by its causal driver divided by the same driver for all beneficiaries. Retain attributable failed-case workload and reconcile coverage by supplier function. Convert assigned kWh to MJ with 3.6 MJ/kWh. Apply a matching evidenced facility overhead ratio at most once and only to ICT-only electricity. | cp_route, cp_facility, cp_supply | attributable activity and physical exchanges for the matched cohort | gsf-sci-1-1-0; ghg-product-standard-2011 |
| c_asset | laptop_manufacture | Multiply actual configured device mass by route-attributed use divided by supported total lifetime use for the same device. Keep disaggregated retirement exchanges distinct from manufacture and avoid supplier-embedded duplication. | cp_assets, cp_supply | attributable kg of configured device | gsf-sci-1-1-0; ghg-product-standard-2011 |
| c_normalize | inventory inputs | Divide every attributable exchange for the cohort by the same positive N after matching the operating and closure windows. When N is zero or material evidence or supplier coverage is unresolved, disclose the gap and withhold a complete inventory. | cp_route, cp_closure, cp_facility, cp_supply, cp_assets | actual quantity per reference flow in its verified native unit | ghg-product-standard-2011; gsf-sci-1-1-0 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_join | reservation evidence | Retain a reproducible pseudonymous join from the UK-facing offer and partner response to the final voucher, dated lessor contract and actual rental fulfilment, remittance and booking support closure. Historical documents, standard terms and a planned pickup are contextual evidence. | cp_route, cp_closure |
| dq_cohort | end-to-end population | Report counts by final outcome, eligible and excluded routes, unmatched and censored episodes, material missing resources and cutoff rationale. Record period and provenance of actual operational inputs and matching agreement versions. | cp_route, cp_closure, cp_facility, cp_supply, cp_assets |
| dq_layers | region and service boundary | Keep consumer market, pickup and return locations and actual operating regions separate. Use documented supplier boundary, measurement interval, region and native exchange identity. Disclose coverage of subcontracted workloads, shared allocations and uncertainty. | cp_closure, cp_facility, cp_supply, cp_assets |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_route | applicability | Verify one UK-facing EasyTerra booking by a UK consumer for one self-drive passenger car, using Auto Europe's partner booking system and a separately contracting independent lessor. Require recorded matchmaking and booking execution and check for other broker routes, extra products or packaging with travel. | ukipo-easyterra-o002826; unsd-cpc3-car-intermediation-2025; autoeurope-uk-terms |
| v_close | reference output | Verify actual lessor pickup and completed rental, the actual commission terms and settled positive net payment from Auto Europe to EasyTerra, and booking support closure on one root. A voucher, fee tariff, cancellation charge, booking total or aggregate commission report alone cannot qualify an episode. | ukipo-easyterra-o002826; easyterra-uk-desk-cancel; autoeurope-uk-terms; cma-car-intelligence |
| v_reconciliation | geography, charges and layers | Verify separate consumer-market, pickup and operational geography. Reconcile the payer, recipient, gross customer charge, lessor and pass-through sums, partner retained margin, intermediary commission, deposits, reversals and add-ons. Detect duplicate postings and overlapping firm, hosting and payment inventories. | ukipo-easyterra-o002826; cma-car-intermediaries; autoeurope-uk-terms; ghg-product-standard-2011 |
| v_basis | normalized inventory | Verify one stable denominator and matched periods, closure status, exclusions and physical allocation drivers. Test zero output and material unresolved exchanges explicitly. Check that extra charges do not become physical quantities and that rental fulfilment, fleet and travel stay outside the intermediation inventory. | unsd-cpc3-car-intermediation-2025; gsf-sci-1-1-0; ghg-product-standard-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Separately identifiable online car reservation intermediation per fulfilled and reconciled commission-bearing booking on the declared route. |
| allowed_use | Intermediation input when the downstream system separates the independent physical rental and overlapping broker layers, or comparison of channels with equivalent booking, fulfilment, settlement and resource boundaries. |
| excluded_use | Proxy for the car rental or operation, all CPC 85670 services, another partner or direct channel, optional coverage or a bundled trip, or an avoided mobility credit. |
| required_metadata | Contract roles and terms, confirmed booking and settlement basis, proof of customer and lessor geography, actual operating and supplier sites, fleet exclusion, observation window and outcome count, exchange units and supplier coverage. |
| required_quality_disclosure | Closure and evidence coverage, traceability of finance and booked activities, failed and unresolved episode treatment, shared capacity and hosting and upstream coverage, ranges and other unresolved inventory evidence. |
| update_trigger | Change in partner, commission basis, customer or lessor eligibility, booking workflow, included services, actual geographies, settlement process or material resource coverage. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-car-intermediation-2025 | official_guidance | UNSD CPC 3.0 Explanatory Notes, 30 June 2025, PDF p. 454 (85670) and p. 397 (73111). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=454 | Separates third-party car rental reservations from actual rental and identifies the subclass's wider vehicle and channel scope. |
| ukipo-easyterra-o002826 | official_guidance | UK IPO trade mark decision O/0028/26, paragraphs 21–38 and 56–63, especially pp. 11–17, TK2, TK4, TK5, TK6, TK8 and TK9. https://www.ipo.gov.uk/t-challenge-decision-results/o002826.pdf | Actual EasyTerra matching, partner system booking and confirmation; Auto Europe-paid commission and UK market independent of pickup geography; evidence limits for actual order-level linkage and the distinct Booking.com route. |
| autoeurope-uk-terms | standard | Auto Europe UK General Business Terms, August 2025, sections 2–4, 6, 8–9 and 18–21. https://www.autoeurope.co.uk/general-business-terms/ | Documents broker, independent local lessor and renter roles, reservation and pickup/return, payment, charges, deposits, protection and support. Verify the actual terms in force for the study booking. |
| easyterra-uk-desk-cancel | handbook | EasyTerra UK customer support, “Can I cancel the booking at the rental desk?”, accessed 2 December 2026. https://www.easyterra.co.uk/faq/can-i-cancel-the-booking-at-the-rental-desk | Identifies booking administration and cancellation as intermediary work and explains why applicable offer terms matter. |
| cma-car-intermediaries | official_guidance | UK CMA, Car rental intermediaries, case concluded 29 March 2018, conclusion of enforcement action and linked undertakings. https://www.gov.uk/cma-cases/car-rental-intermediaries | Distinguishes intermediary information and supplier data checks, compulsory charges, excess, deposits and dispute resolution in other documented intermediary cases. |
| cma-car-intelligence | official_guidance | UK CMA intelligence report, Annex A, analysis of Citizens Advice contacts (April 2012–May 2014), pp. 7–10. https://assets.publishing.service.gov.uk/media/55a3cd9fe5274a6fed000003/Annex_A_-_CMA_Intelligence_Report.pdf#page=9 | Historical consumer reports distinguish booking from actual pickup and local lessor terms, and show why planned pickup and multi-intermediary records require reconciliation. These cases have no evidenced link to EasyTerra. |
| ghg-product-standard-2011 | standard | WRI and WBCSD Product Life Cycle Accounting and Reporting Standard, chapters 7–9. https://ghgprotocol.org/product-standard | Life-cycle boundary, foreground data quality and allocation principles. |
| gsf-sci-1-1-0 | standard | Green Software Foundation Software Carbon Intensity Specification v1.1.0, software boundary, energy and embodied emissions. https://sci.greensoftware.foundation/ | Guides attribution of software, hosting, operating energy and equipment use as distinct layers. |
