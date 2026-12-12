---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-the-distribution-of-gas-through-mains
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Brokerage of commercial mains gas supply contracts

## 1. Scope and Applicability

Apply to a distinct broker or agent acting under a commercial end user's mandate to arrange one contract for natural gas supplied by a separate seller through a local distribution network operated by others. The contract or separately authorized renewal or prospective variation must identify one existing, directly distribution-connected commercial metering point. The broker checks the site and mandate, obtains or negotiates supplier terms, supports authorized acceptance and verifies the contractual start or the effective date of changed terms. Record the applicable remuneration basis. Link any attributable fee to the case and distinguish it from the gas bill, retrospective credits and other services.

CPC 3.0 subclass 85683 includes agency for sales of gaseous fuels via gas distribution systems operated by others and brokers or agents for gaseous-fuel commodity and distribution-capacity exchanges. This method covers the narrower direct, single-meter end-use route. Exclude wholesale exchanges, hedging or capacity trading, portfolio awards without independently verifiable meter-level placements, direct seller acquisition, bulk or bottled supply, electricity or other utilities, and standalone audits, advice or historical bill disputes. Gas sales, physical transmission and distribution, metering operations and combustion belong to the gas supply or end-use system. Sources `unsd-cpc3-gas-intermediation-2025`, `ofgem-gas-tpi` and `ofgem-energy-roles`.

Utilityfair and the named Lakeside Hotel & Leisure Centre document a tender for one commercial FVT gas meter, separate from two electricity meters. The hotel chose a 24-month fixed-price gas contract. Utilityfair reports handling contracting and supplier registration through the completed transition. Gas Networks Ireland uses the Fuel Variation Tariff (FVT) category for registered natural gas points and assigns a unique network connection ID to each gas point. The public case does not disclose that ID, the seller, dates or fee. In a separate public award, Liverpool City Council names West Mercia Energy as the broker and TotalEnergies Gas & Power as the mains gas supplier. Its portfolio award gives a conclusion date of 12 September 2025, without proving each meter-level start or fee. Kingston First and Beyond Procurement describe a successful negotiation of Al Forno's ongoing rate with its incumbent gas supplier and separate retrospective relief. The two-year case does not disclose the signed variation, effective date, mains connection record or fee. Use actual transaction records for admission. Sources `utilityfair-lakeside-contract`, `gni-fvt-customer-profile`, `gni-gas-point-register`, `liverpool-dn808165-award` and `kingston-al-forno-case`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-the-distribution-of-gas-through-mains |
| classification_refs | CPC 3.0 85683 (narrower scope) |
| covered_products | Authorized brokerage of one effective contract, renewal or prospective variation for directly distribution-connected commercial mains natural gas at one existing metering point |
| excluded_products | Wholesale gas and capacity exchange, volume purchases or hedges under an existing contract, inseparable portfolio services, direct sales, gas production and delivery, installation or physical operation of distribution or metering assets, gas use, other utilities and standalone advisory or billing disputes |
| representative_product | Completed brokerage of a commercial mains natural gas contract for one metering point |
| production_route | Case-specific client mandate and site check → supplier terms and authorized acceptance → verification of contractual start or effective change, fee evidence and handover |
| market_state | Accepted arrangement in effect at the identified gas metering point, with traceable agency authority and applicable remuneration basis |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the authorized brokerage needed to secure and verify an effective mains natural gas contract, separately authorized renewal or prospective variation for one existing commercial metering point. |
| How much | One completed brokerage case for one identified commercial gas metering point. |
| How well | Match the client mandate, roles, site and gas point ID, accepted terms, actual effective start, handover and applicable remuneration basis. Keep records of the fee, payer and any known fee adjustment if attributable, and mark any undisclosed monetary detail as missing. |
| How long or cycle | Follow each case from documented intake through actual effective start and its handover or associated exception resolution by a justified observation cutoff. Include attributable preparations and unsuccessful work from the matched cohort. The gas supply term is a qualifier. |
| reference_flow_link | `completed_mains_gas_brokerage` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed commercial mains natural gas contract brokerage |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Roles of client and independent intermediary and seller and network operator; commercial site and gas metering point identifier and evidence of direct distribution connection; gas type and contract route; case and mandate identifiers and authority scope; accepted terms and document revision and acceptance date; actual effective date and term and handover evidence; remuneration basis and payer and attributable separate fee and currency and adjustments and gaps; cohort and observation cutoff and operating and supplier regions |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| gas_placement_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use per reference flow for all inventory. Count once per distinct eligible case after verified acceptance and effective start. A quote, price fix within a flexible term, reissued document, rejected transfer or passive rollover yields no separate item. |

Gas kWh or volume, tariff, contract duration, and broker fee can qualify or reconcile the case. They do not set the reference or allocation denominator and do not enter as physical exchanges for the client's gas.

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A commercial end user has a documented mandate for an independently arranged supply contract or prospective terms change at one verified existing mains gas metering point. |
| starting_condition_role | Start at recorded intake for the defined site and include attributable preparation and unsuccessful placement work in the same cohort. |
| product_classification_scope | Independent brokerage of a commercial end-use natural gas sale through mains operated by a separate network undertaking. |
| recursive_input_rule | Account for attributable hosting, data transmission, travel and other contracted inputs once, using the verified purchased service or the separately evidenced inventory it covers. |
| upstream_dataset_requirement | Use scope-, geography-, period-, technology- and unit-matched upstream data. Disclose each supplier boundary and how its physical coverage is represented. |
| disclosure | Declare route, case population and cutoff, roles, start evidence, fee basis and data gaps, direct and shared resource coverage, supplier overlap and exclusions. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_placement | Agency activity | Include verification of authorization and the gas point, tariff and term comparison or incumbent negotiation, routing acceptance to the seller, and verification of effective start and handover. Include attributable exception handling needed to achieve that effective start. | utilityfair-lakeside-contract; kingston-al-forno-case; ukgas-broker-terms |
| b_physical_boundary | Underlying mains gas supply | Use gas point evidence and effective terms or registration to confirm completion. Keep extraction, processing, fuel sales, pipes and network losses, physical metering, and customer-side gas use outside the brokerage boundary. Exclude separately identifiable portfolio, electricity, standalone advisory and retrospective dispute work. | unsd-cpc3-gas-intermediation-2025; ofgem-energy-roles; gni-gas-point-register |
| b_broker_resources | Intermediary operations | Include attributable broker workplace and communications resources, outsourced hosting, equipment lifecycle, and paper, travel and other material exchanges where applicable. Use actual resource boundaries and split additional material exchanges individually. Include documented input production, use and applicable end-of-life stages once. | ghg-product-standard-2011 |
| b_fee_boundary | Remuneration | Record the client-paid or supplier-paid basis from applicable terms, and tie any verified fee, commission or reversal to the case. For a bundled charge, report the isolated amount only where a contract line, broker or supplier statement or equivalent record establishes it. Do not infer a fee from tariff savings, total billed gas or the presence of a broker. | ofgem-gas-tpi; ukgas-broker-terms; liverpool-dn808165-award; kingston-al-forno-case |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| remit | Establish authority and identify the gas point | required | For each contract case establish authorized actions, commercial end use and direct mains connection. | foreground | per reference flow |
| terms | Seek and arrange the accepted terms | required | Record the terms considered, authorizations, separate contracting parties and accepted version. | foreground | per reference flow |
| effective | Verify effective start and hand over | required | Reconcile site, gas point, accepted terms and start evidence, and link the fee basis and any attributable adjustments. | foreground | per reference flow |
| resources | Supply attributable broker resources | required | Attribute actual operating and upstream support exchanges to the case cohort. | supporting | per reference flow |

### Process: Establish authority and identify the gas point (`remit`)

Match the written mandate or equivalent retained authorization to the commercial site, gas point and permissions. Preserve separate roles for client, broker, seller and network operator.

### Process: Seek and arrange the accepted terms (`terms`)

Record the chosen supplier offer or the incumbent's prospective change and the client's or delegated representative's authorization to accept it. Link superseded quotes and failed attempts to the original case.

### Process: Verify effective start and hand over (`effective`)

#### Outputs

##### Product flows

###### Completed commercial mains natural gas contract brokerage (`completed_mains_gas_brokerage`)

Trace actual application of the accepted terms at the same gas point. Count one eligible finalized case using `cp_case` and `c_count`.

- Selected flow: Completed commercial mains natural gas contract brokerage
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-gas-intermediation-2025`; `utilityfair-lakeside-contract`; `ukgas-broker-terms`

### Process: Supply attributable broker resources (`resources`)

Use documented quantities for the brokerage workload, including attributable unsuccessful work. Screen workplace heat, applicable site fuel and direct emissions, business travel, facility utilities and equipment disposal. Represent additional material exchanges individually using the actual supply, location and waste treatment route. Quantify physical flows or distinct attributable upstream technical services. Use applicable row-specific protocols and `c_per_case`.

#### Inputs

##### Product flows

###### Broker office electricity (`broker_office_electricity`)

Record electricity for the broker's office and case devices at the matched supply meter. Separate building common loads and hosting already covered by a vendor.

- Selected flow: Purchased electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered kWh per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity`
- Sources: `ghg-product-standard-2011`

###### Purchased contract-application hosting (`contract_application_hosting`)

Include attributable operation of the externally hosted quotation and contract-record application if used. Confirm the vendor's delivered service boundary and compute usage unit. Treat uncovered storage or backup separately when material.

- Selected flow: Hosted contract-application service
- Flow property / unit: Service activity / verified supplier unit
- Amount rule: Attributable delivered hosting units per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `ghg-product-standard-2011`

###### Purchased data transfer (`data_transfer`)

Include attributable case communications and contract or evidence transfer when purchased and separable. Reconcile supplier coverage with hosting before recording.

- Selected flow: Data transmission service
- Flow property / unit: Data transferred / GB
- Amount rule: Attributable transferred GB per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `ghg-product-standard-2011`

###### Broker laptop manufacture (`laptop_manufacture`)

For laptops used to provide the brokerage service, use the actual configuration and attributable share of useful life. Keep use electricity and end-of-life separate where the upstream device record omits them.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable lifetime share of complete laptop items per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ghg-product-standard-2011`

###### Purchased car travel for documented site visit (`broker_car_travel`)

Use where purchased car transport is required for an attributable visit. Record the actual trip and avoid duplicating travel represented by its foreground fuel and vehicle operation.

- Selected flow: Passenger transport by passenger car
- Flow property / unit: Passenger distance / pkm
- Amount rule: Attributable passenger-kilometres per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `ghg-product-standard-2011`

###### Paper for signed documents (`contract_paper`)

Use measured or calculated mass of copy paper consumed for the eligible brokerage work where paper records are retained. A digital workflow can mark this row absent with evidence.

- Selected flow: Office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable paper mass in kg per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper`
- Sources: `ghg-product-standard-2011`

#### Outputs

##### Waste flows

###### Discarded contract copy paper (`waste_contract_paper`)

Record attributable waste copy paper if paper contracts or copies are discarded. Confirm which actual waste route receives the material and avoid counting the same treatment as part of purchased paper provision.

- Selected flow: Waste office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable waste paper mass in kg per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper`
- Sources: `ghg-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_resources | Shared inputs | Assign metered or logged quantities directly where separable. Allocate residual loads to all work using a matching causal driver. Use power-weighted device time or measured subsystem loads for electricity, staff occupied time for shared office loads where justified, tagged hosted compute units and transmitted GB for vendor resources, and lifetime device time for manufacture. Reconcile directly assigned and shared quantities to the measured totals. | ghg-product-standard-2011 |
| a_unsuccessful | Failed and pending work | Keep unsuccessful placements and retries in the original cohort and attributable resource totals. Give them no completed output. Disclose pending cases, cutoff coverage and material unmatched activities. | ghg-product-standard-2011; utilityfair-lakeside-contract |
| a_no_fee_allocation | Other brokerage and financial records | Separate gas placement work from electricity, unrelated advice, regular aftercare and retrospective disputes with task records. Tariff savings, commission, fuel volumes and total contract value do not allocate physical burdens or create co-products or avoided burden credits. | ofgem-gas-tpi; kingston-al-forno-case; ghg-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | effective | Eligible completed cases | Mandate, quotations, signed or authenticated terms, supplier records and fee statements | Pseudonymous case, site and gas point keys, fuel, mains evidence, client and broker and seller and operator roles, authority dates and scope, offer versions, acceptance date, actual effective evidence and original term, handover, exception status, fee basis and payer and currency and attributable adjustments | Match signed or authenticated acceptance to a supplier start or registration confirmation, or to the first statement or supplier confirmation applying an incumbent's new terms at the same gas point. Match the actual applicable fee terms and report separately traceable fees when available. | Item(s) | Each case and status change | Intake cohort to documented cutoff after the effective start and handover | One existing distribution-connected commercial gas point for each case, associated seller and intermediary | Keep one admitted output per distinct authorized and effective case. Preserve repeated offers, revisions and ineligible cases in the cohort record. | Dated linked authority, site evidence, assent and actual implementation, handover evidence, applicable remuneration terms and any attributable fee record |
| cp_electricity | resources | Broker office electricity | Workplace or subsystem meter and activity records | Meter, load, kWh, voltage and supply characteristics, time interval, case-tagged equipment or occupancy time and applicable total | Reconcile bills, metered or submetered activity and matching work periods. Identify any overlapping supplier coverage. Direct assignment first, then compatible physical drivers for residual loads. Normalize using c_per_case. | kWh | Each meter period and activity interval | Matched to case cohort and support period | Actual broker workplace or documented remote work equipment | per reference flow | Meter coverage, records of activity, allocation reconciliation |
| cp_digital | resources | Hosting and data transmission | Provider usage exports, vendor specifications and workload logs | Provider, region, delivered hosting unit and quantity, compute or storage coverage, transmitted GB and time, tagged and total workload, overlapping energy or hardware coverage | Link provider records to case activity and distinguish bundled hosting from independent network provision. Allocate individually by compatible driver with one accounted boundary per exchange. Normalize using c_per_case. | Supplier hosting unit or GB by row | Each supplier reporting period | Matched to operational work and record storage needed for handover | Actual hosting and network service boundaries | per reference flow | Documented units and workload ratios, supplier coverage |
| cp_assets | resources | Laptop manufacture | Asset and use records | Device configuration, count, use time attributable to cohort, lifetime usage basis, disposal and upstream coverage | Link tagged case work to actual device and supported expected or observed lifetime use. Multiply each unit by its cohort lifetime-use share. Normalize using c_per_case. | Item(s) and device-hours | Asset deployment and activity period | Device life and matched case period | Broker device fleet and verified upstream equipment dataset | per reference flow | Asset provenance, use logs and substantiated lifetime basis |
| cp_travel | resources | Brokerage visit transport | Trip and purchased travel records | Trip purpose and date, distance, mode, people and case reference | Match attributable visits to the case and verify travelled passenger distance. Sum distinct attributable distance by mode. Normalize using c_per_case. | pkm | Each applicable visit | Cohort intake through handover | Actual journeys for the brokerage remit | per reference flow | Trip evidence and supplier scope reconciliation |
| cp_paper | resources | Copy paper and waste office paper | Supply and waste records | Paper type, mass or sheet count and measured unit mass, case-specific usage, waste mass or supporting record, actual disposal route and timing | Match procurement, tracing or measured usage and discards to the case cohort. Keep virgin and recycled paper sourcing distinctions when known. Sum attributable input and waste separately, reconcile material still retained. Normalize using c_per_case. | kg | Each applicable usage or disposal period | Cohort work and attributable lifecycle of records | Broker workplaces and waste route | per reference flow | Purchase or use evidence, waste tracking and accounted treatment boundary |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_count | completed_mains_gas_brokerage | Count one completed case per distinct eligible mandate event at the gas point with the accepted terms in effect and verified handover. Deduplicate amendments before the same start, migrated case keys and resubmissions. Give failed and pending cases zero completed output. A new prospective variation may count only with its own authority, substantive changed terms and effective start. | cp_case | Positive completed case count in Item(s) when supported by the cohort | utilityfair-lakeside-contract; ukgas-broker-terms; kingston-al-forno-case |
| c_resource_share | Shared operating and asset exchanges | Assign direct quantities. Multiply each residual resource total by the cohort driver divided by the corresponding driver total for all work drawing the resource. For equipment manufacture, the relevant denominator is lifetime use. Retain both successful and failed attributable work. | cp_electricity; cp_digital; cp_assets; cp_travel; cp_paper | Attributable physical quantities by exchange | ghg-product-standard-2011 |
| c_per_case | Quantified inventory rows | Divide each attributable cohort exchange amount by the eligible completed case count for the same cohort. Declare quantified and unquantified amounts separately. Zero completions or material unresolved resource coverage prevents a complete per-reference inventory. | cp_case; cp_electricity; cp_digital; cp_assets; cp_travel; cp_paper | Exchange quantities in their native units per reference flow | ghg-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_route | completed_mains_gas_brokerage | Match evidence to one commercial gas point, the applicable authority, accepted document revision and actual start or changed terms. An announced award or public case cannot replace site-specific evidence. Retain traceable pseudonymous links and date provenance. | cp_case |
| dq_fee | Commercial evidence | Report the observed payer, fee basis, currency and separate amount and changes where attributable. Record unknown values explicitly and document the relationship to underlying gas billing or bundled charges. | cp_case |
| dq_coverage | All resources and cases | Record cohort start and cutoff, direct coverage, shared drivers, failed and pending cases, facility and vendor geography, upstream coverage and material omissions. Use actual units and represent supplier or asset burdens once. | cp_case; cp_electricity; cp_digital; cp_assets; cp_travel; cp_paper |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_service | Applicability | Confirm independent brokerage under the end user's mandate for natural gas supplied by a separate seller through a distribution network operated by others to one existing commercial gas point. Reject direct sale, portfolio-only proof, wholesale and capacity trades, private submeter-only proof and non-gas routes. | unsd-cpc3-gas-intermediation-2025; ofgem-energy-roles; gni-gas-point-register |
| v_start | completed_mains_gas_brokerage | Compare gas point identifiers, authority and accepted terms with actual registration or supplier evidence that the accepted terms took effect, and verify handover. Reject a quote, a bare award or an intended date as the sole proof. Resolve material meter conflicts, reversal of acceptance and unclear effective status before counting. | utilityfair-lakeside-contract; liverpool-dn808165-award; ukgas-broker-terms |
| v_fee | Commercial evidence | Trace stated remuneration to the governing terms and any stated amounts to an attributable case record. Do not present bundled supply cost, credits or advertised savings as brokerage compensation. An unknown amount is disclosed as missing. | ofgem-gas-tpi; ukgas-broker-terms; kingston-al-forno-case |
| v_inventory | Normalized inventory | Check that positive output count, matched resource periods and denominators refer to the same case cohort. Check for duplicated resources, shared workload assignment gaps and client gas volumes or network operations appearing as brokerage exchanges. Disclose material omissions. | ghg-product-standard-2011; unsd-cpc3-gas-intermediation-2025 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Attributable commercial mains gas contract brokerage for one accepted and effective case at one metering point. |
| allowed_use | A separable brokerage input or comparison of like placements using compatible contract route, cohort, system boundary and region. |
| excluded_use | A substitute for natural gas supply, distribution or use, metering, capacity trading, portfolio intermediation or all subclass 85683 services. |
| required_metadata | Service qualification and parties, site/meter scope, contract route and verified dates, fee basis and known compensation details, matched cohort, process and resource areas, supplier coverage and allocation drivers. |
| required_quality_disclosure | Missing documentary and physical data and related uncertainty, actual source records and temporal coverage, exclusions, overlaps and treatment of failed or pending cases. |
| update_trigger | Changes in mandate, effective-start evidence, broker or seller functions, fuel or site scope, fee applicability, resource sourcing or allocation. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-gas-intermediation-2025 | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF p. 454, subclasses 85681–85686 including 85683. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=454 | Category boundary for agency in retail mains delivery alongside brokered capacity or commodity exchange and other utilities. |
| utilityfair-lakeside-contract | literature | Utilityfair, The Lakeside Hotel & Leisure Centre, sections Case Study Overview, Customer Testimonial, How Lakeside Hotel & Leisure Centre Worked with Utilityfair to Save on Commercial Energy Costs, and Results. https://www.utilityfair.ie/case-studies/hotels-and-accomodation/lakeside-hotel-energy-cost-reduction | Named commercial client and intermediary, distinct single gas meter, concluded 24-month contract and completed supplier transition reported by participants. No public gas point ID, seller, start date or case fee. |
| gni-gas-point-register | official_guidance | Gas Networks Ireland, Gas Point Registration Operator, Gas Point Registration Number section. https://www.gasnetworks.ie/about/regulation/retail-market/gpro | Unique network gas point identifier and role of connection evidence. Does not identify the hotel's connection. |
| gni-fvt-customer-profile | official_guidance | Gas Networks Ireland, NDM Allocation Profiles 2025, section 3, PDF p. 5. https://www.gasnetworks.ie/sites/default/files/2025-09/NDM-Allocation-Profiles.pdf#page=5 | Corroborates FVT as a network gas point category. Does not identify the specific hotel meter or fee. |
| liverpool-dn808165-award | dataset | Liverpool City Council, DN808165 contract award notice, sections II.1.4, II.2.2, II.2.4, V.2.1, V.2.3 and VI.3, published 16 April 2026. https://www.sell2wales.gov.wales/search/show/search_view.aspx?ID=APR608663 | Completed portfolio-level award via a named broker, named mains gas supplier and separate electricity supplier. No meter-level activation or gas brokerage fee breakdown. |
| kingston-al-forno-case | literature | Kingston First and Beyond Procurement, Al Forno case study, p. 1, The Solution & Outcomes and restaurant statement. https://www.kingstonfirst.co.uk/wp-content/uploads/2024/04/Al-Forno-Beyond-Procurement-Case-Study-2023-Final.pdf#page=1 | Ongoing incumbent rate renegotiation distinguishable from retrospective relief. Published aggregate savings are neither commission nor physical quantities. |
| ofgem-gas-tpi | official_guidance | Ofgem, Third Party Intermediaries: what your microbusiness needs to know, broker role and payment and transparency sections. https://www.ofgem.gov.uk/guidance/third-party-intermediaries-what-your-microbusiness-needs-know | Explains broker versus supplier and possible direct or supplier-billed fee arrangements. Use actual contract terms for a case. |
| ofgem-energy-roles | official_guidance | Ofgem, Where your energy comes from, sections on energy supply and local distribution networks. https://www.ofgem.gov.uk/your-energy-supply/sustainable-energy/where-your-energy-comes | Distinguishes gas distribution pipes and the energy supplier. |
| ukgas-broker-terms | standard | UK Gas Supply Limited, Broker Agreement, public form, pp. 2–3, clauses 1.1, 1.4, 1.6 and 1.8–1.11. https://ukgassupply.com/wp-content/uploads/2025/04/Broker-Agreement-2025.pdf#page=2 | Example of quotation, independent agency and commission terms separated from supply. It is a form and proves no individual fee or award. |
| ghg-product-standard-2011 | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 7–9. https://ghgprotocol.org/product-standard | Boundary setting, activity data and allocation for applicable physical exchanges. |
