---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-the-distribution-of-water-through-mains
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Third-party brokerage of business mains-water supply contracts

## 1. Scope and Applicability

This method covers a third-party broker acting on a business customer's documented instruction to arrange a new, switched or renewed mains-water supply contract. The customer and a separate water retailer are the supply contract parties. The broker facilitates procurement for an identifiable client fee or supplier commission, without taking economic ownership of the water, purchasing it as principal or operating the mains. The wholesaler or network operator physically supplies water. The retailer contracts for supply and holds the related retail account obligations. In England's business retail market, Ofwat documents this division of responsibilities, and published Utility Helpline customer terms and UK Utility water-procurement terms document the broker's distinct scope and compensation. Use these as market examples and verify roles against the actual contract.

CPC 3.0 subclass 85684 covers brokers or agents for mains distribution supplied by another party. This PCR covers the narrower service of arranging an accepted contract for an eligible business customer. Exclude own-account supply or resale, direct retail supply, network operation, off-mains supply, sewerage and wastewater services, standalone lead referrals, price or consumption advice without contract arrangement, and post-handoff billing, monitoring or advisory work. Where water and wastewater procurement are bundled, an evidenced water scope and attribution of broker activity are required. An inseparable mixed service is outside this method. Sources `unsd-cpc3-water-2025`, `unsd-cpc3-intro`, `ofwat-tpi-2022`, `ofwat-retail-roles-2020`, `utility-helpline-terms-2026` and `uk-utility-water-terms`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-the-distribution-of-water-through-mains |
| classification_refs | CPC 3.0 85684, Intermediation services for the distribution of water through mains (narrower scope) |
| covered_products | Fee- or commission-based procurement brokerage of one accepted eligible business mains-water supply contract |
| excluded_products | Water resale or retail supply, mains operation, off-mains water, sewerage or wastewater, generic advice, leads alone and ongoing account services |
| representative_product | Accepted business mains-water supply contract brokerage service |
| production_route | Authorized intake → supplier quotations and comparison → documented customer decision → retailer acceptance and handoff |
| market_state | Brokered contract accepted by the business customer and independent retailer, with recorded mains scope and broker compensation basis |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Arrange a mains-water supply contract for a business customer with a retailer separate from the broker and with the physical supplier identified |
| How much | One accepted arranged contract for the recorded customer, retailer, water supply points and supply term |
| How well | Reconcile the broker's authority, customer instruction or assent, retailer confirmation, eligible mains-water scope and separately identifiable broker remuneration. Verify a unique contract and handoff record. |
| How long or cycle | From the authorized procurement case opening through confirmed handoff to customer and retailer. Declare the handoff and pre-handoff correction cutoff. Record the supply term as a qualifier. |
| reference_flow_link | `accepted_contract` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted business mains-water supply contract brokerage service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Jurisdiction and market; customer eligibility; broker authority and role; contracting retailer and physical supplier responsibilities; supply point count and mains service scope; standalone or separately attributable package scope; contract route (new or switched or renewed); term and effective date; identifiable remuneration basis and payer; dates of case opening and acceptance and handoff; delivery channel; observation window and resource boundaries |

The count unit `item` denotes the factor-one `Item(s)` entry. It counts one accepted contract arrangement. A contract covering several listed supply points still counts once. Quote, signature, supply point, water-volume and fee figures describe the case and do not change the count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items | item | Count a unique accepted contract once after reconciling cp_case. Keep the same per reference flow basis in every inventory row. |
| electricity_units | office_electricity; computing_electricity | Energy | MJ | Retain measured kWh before converting at 3.6 MJ per kWh. Match supply region, meter boundary and period. |
| passenger_distance | passenger_rail | Passenger transport performance | passenger-km | Use the actual distance for each passenger's applicable rail leg, preserving mode and geography. Keep vehicle distance and passenger distance distinct. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The broker accepts an eligible business mains-water procurement case with documented authority, identified premises and a declared service scope |
| starting_condition_role | Starts the brokerage foreground with intake and scope screening; pre-existing customer billing and meter records provide information |
| product_classification_scope | Third-party procurement of accepted eligible business mains-water supply contracts, a subset of CPC 3.0 85684 |
| recursive_input_rule | Record a separately contracted deliverable such as outsourced comparison or contract preparation as one verified input, or inventory its attributable activities in place of that input. Reconcile delegated tasks and prohibit duplicate inclusion of the brokerage service. |
| upstream_dataset_requirement | Match electricity supply, transport and equipment or hosting datasets to the actual region, period, activity unit and included layers. Identify unmatched or unavailable links as gaps. |
| disclosure | Declare parties and authority, case window, handoff, bundled exclusions, observed offices and hosting regions, third-party responsibility, shared-resource drivers, coverage and missing inventory. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_broker_work | brokerage case | Include eligibility and scope verification, authorization and input checks, supplier solicitation and comparison, communication or negotiation, contract arrangement, confirmation and handoff. Include repeat quotations, rejected submissions and corrections attributable before handoff. Renewals require a separate mandate and separately accepted contract. | ofwat-tpi-2022; utility-helpline-terms-2026 |
| b_party_boundary | scope and contract parties | Exclude the retailer's supply and ongoing retail account work and the wholesaler's abstraction, treatment, distribution, losses and network assets. Exclude sewage collection and treatment and off-mains water. Water volume and any tariff or commission linked to it are evidence of the contract or its remuneration and do not represent physical foreground exchanges. | unsd-cpc3-water-2025; unsd-cpc3-intro; ofwat-retail-roles-2020; uk-utility-water-terms |
| b_resource_scope | support resources | Include attributable office electricity and equipment, actual case travel, employer-operated computing and purchased hosting, as used. Match service included layers before adding supplier electricity, cooling, equipment, storage or network loads. Screen material office heating, office water, refrigerant releases, device retirement, paper and waste. Add each applicable exchange with its own identity and record, or disclose the gap. | ghg-product-standard-2011; gsf-sci-1-1-0 |
| b_cutoff | handoff | End at evidenced acceptance and handoff of the brokerage output. Include the broker's correction of rejected or superseded documents before this cutoff and separate later billing, routine account management, consumption audits and supply-period monitoring. | utility-helpline-terms-2026; ghg-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| intake | Authorize and screen the business case | required | Verify broker mandate, supply point scope and eligibility | Brokerage activity | per reference flow |
| compare | Solicit and compare retail offers | required | Process the applicable quotations and evidence the client's selection | Brokerage activity | per reference flow |
| handoff | Arrange, verify and hand off the accepted contract | required | Reconcile acceptance and handoff for the water scope | Brokerage activity and reference output | per reference flow |
| support | Provision office, computing and travel resources | required | Record resource use where observed and attribute it to case work or a matched group | Foreground support | per reference flow |

Retain authorization, offers, communications, revisions and signed or equivalent contract evidence as linked case records. Assign environmental exchanges to `support` once using the relevant activity tags. Internal records passing between processes are audit evidence.

### Process: Authorize and screen the business case (`intake`)

#### Inputs

##### Product flows

Verify the procurement mandate, mains connection and eligible water supply points. Reconcile the client's source records with the actual water and sewerage scope in `cp_case`. This intake evidence is part of the starting condition.

### Process: Solicit and compare retail offers (`compare`)

#### Outputs

##### Product flows

Retain the eligible offers, negotiation and the customer's selection or refusal in `cp_case` before arrangement. Carry the offer and version linkage through handoff and allocate attributable comparison or rework resources in `support`.

### Process: Arrange, verify and hand off the accepted contract (`handoff`)

#### Outputs

##### Product flows

###### Accepted business mains-water supply contract brokerage service (`accepted_contract`)

Reconcile the party roles, authorized scope, supply points, term, remuneration basis, acceptance and handoff on one contract key. Superseded drafts, incomplete offers and cancelled attempts produce zero accepted contracts.

- Selected flow: Accepted business mains-water supply contract brokerage service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_case`
- Sources: `unsd-cpc3-water-2025`; `utility-helpline-terms-2026`; `uk-utility-water-terms`

### Process: Provision office, computing and travel resources (`support`)

#### Inputs

##### Product flows

###### Brokerage office electricity (`office_electricity`)

Use the attributable metered supply used by the broker's office, including workstations and directly associated premises load. Record region, voltage and reporting interval. Count electricity present in a whole-office meter only once.

- Selected flow: Grid electricity supplied to the brokerage office
- Flow property / unit: Energy / MJ
- Amount rule: Attributable metered office electricity converted from kWh to MJ per reference flow. See cp_office.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office`
- Sources: `ghg-product-standard-2011`

###### Separately metered broker-operated computing electricity (`computing_electricity`)

Use only for actual employer-operated compute recorded outside the office meter. Include attributable facility overhead once from matched metered or evidenced records. Utilization logs distribute measured energy across cases.

- Selected flow: Grid electricity supplied to the broker-operated computing facility
- Flow property / unit: Energy / MJ
- Amount rule: Attributable metered computing electricity converted from kWh to MJ per reference flow. See cp_compute.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_compute`
- Sources: `gsf-sci-1-1-0`; `ghg-product-standard-2011`

###### Purchased virtual compute service (`purchased_compute`)

Use where virtual CPU capacity is sold in vCPU-hours and is substantiated by contracted usage and a matched supplier inventory. Preserve the instance class and region. When the actual supply uses another verifiable unit or bundles storage, network or other services, use the matched supplier service with its native unit and reconcile any overlapping exchange. Record unsupported layers as gaps.

- Selected flow: Virtual CPU compute service
- Flow property / unit: Provisioned virtual compute capacity over time / vCPU-hour
- Amount rule: Attributable supplier vCPU-hours per reference flow. See cp_cloud.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cloud`
- Sources: `gsf-sci-1-1-0`; `ghg-product-standard-2011`

###### Brokerage work laptop production share (`laptop_share`)

Include the attributable manufacturing share of the operated laptop where used. Use its actual configuration and measured or documented net mass. Separately screen other equipment and calculate each material contribution from its own records.

- Selected flow: Laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Attributable net laptop mass per reference flow. See cp_asset.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `gsf-sci-1-1-0`

###### Brokerage passenger rail service (`passenger_rail`)

Include actual rail trips undertaken for the case using matched passenger distance evidence. Use distinct mode-specific exchanges for additional transport and link only the evidenced brokerage share of mixed-purpose trips.

- Selected flow: Passenger railway transport service
- Flow property / unit: Passenger transport performance / passenger-km
- Amount rule: Attributable passenger-km per reference flow. See cp_rail.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_rail`
- Sources: `ghg-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct_then_shared | pooled foreground support | Subdivide and assign measured case use first. Allocate each residual resource pool by a measured driver related to consumption, such as power-weighted workstation hours, hardware- and load-matched compute hours or evidenced passenger distance. Align pool scope, recording interval and drivers across all beneficiaries. Identify idle capacity, reconcile residuals and disclose unresolved burdens. | ghg-product-standard-2011; gsf-sci-1-1-0 |
| a_attempts | rejected, cancelled or reworked cases | Attribute failed and reworked actions for a completed case to that case through handoff. Assign unsuccessful cases with no accepted output to the matching case group only with evidence of a shared brokerage operation and representative observation period, and retain zero output for each unsuccessful case. Reconcile and report remaining unmatched work without assigning it arbitrarily to survivors. | utility-helpline-terms-2026; ghg-product-standard-2011 |
| a_separate_services | mixed procurement | Subdivide water brokerage from wastewater, other utilities and separately delivered services using actual task logs and matched resource records. Identify the standalone water service or document the defensible water scope before applying the reference count. Keep commission, fee and water bill figures as scope evidence. Do not use them, or contracted water volumes, as physical allocation drivers. | unsd-cpc3-intro; uk-utility-water-terms; ghg-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | handoff | accepted_contract | Contract and case register | Pseudonymous case and contract keys; attempt/version IDs; party roles and authorization; premises and water supply point identifiers; distinct water and sewerage scope; customer instruction/acceptance; retailer confirmation; handoff; term; compensation basis and payer; dispositions and service stratum | Match signed or equivalent confirmed terms and authority to customer and retailer communications. Reconcile all attempts to case outcome and deduplicate confirmations and multisite contract records. | item | Each case, attempt and handoff | Case opening to declared handoff or failed closure | Broker, included delegates and retailer/customer interfaces | Count one accepted output per reference flow on a unique contract key. | Redacted authority, fee disclosure, acceptance and handoff cross-check |
| cp_office | support | office_electricity | Meter and activity records | Site, meter boundary, voltage and interval; kWh; directly measured loads; workstation power and use duration; beneficiary and case time | Reconcile submeter and office totals. Attribute residual office load using documented usage or occupancy evidence related to each load pool. | kWh | Each meter interval and case activity | Intervals intersecting observed case work through cutoff | Broker offices and evidenced remote work locations | per reference flow | Meter or bill, interval matching, attribution and residual reconciliation |
| cp_compute | support | computing_electricity | Site meter and workload records | Facility, region, voltage and interval; IT and facility kWh; service, job, hardware and utilization; storage time and volume; included overhead | Identify office-meter overlap. Allocate separately metered facility pools using matched logs and test IT and facility boundary reconciliation. Apply same-site same-period verified overhead only where the measurement excludes it. | kWh | Each meter interval and workload | IT activity and attributable storage through cutoff | Separately metered broker-operated facility | per reference flow | Meter, workload record, verified overhead boundary and reconciliation |
| cp_cloud | support | purchased_compute | Supplier delivery and resource-use record | Workload and instance class; region; metered service vCPU-hours; idle/reserved usage; inventory boundary, storage, network and equipment coverage | Link provider delivery and usage records to case tags. Use the actual delivered product boundary and document matched upstream coverage. Reconcile billed resources with attributed and residual usage. | vCPU-hour | Each resource interval and billed service period | Case work and attributable hosting through cutoff | Actual supplier service and serving regions | per reference flow | Consumption register and matched supplier inventory or explicit gap |
| cp_asset | support | laptop_share | Asset configuration and usage record | Asset and configuration; net mass; retirement or evidenced useful service hours; workloads, beneficiaries and attributable hours | Use measured net mass or configured product specification. Divide attributable service hours by total evidenced useful service hours on the same basis and reconcile manufacturing shares across beneficiaries. | kg | At inventory setup, configuration changes and allocation intervals | Reported use and actual or evidenced anticipated service life | Broker-operated laptops | per reference flow | Asset record, net mass, life basis, use log and sensitivity record |
| cp_rail | support | passenger_rail | Travel evidence | Traveller count; purpose; case tags; leg dates, origins and destinations; rail route distances; mixed-purpose attribution | Reconcile tickets and itinerary with case activity. Use route distance and the actual number of passengers. Record other modes separately and attribute mixed trips against evidenced purposes. | passenger-km | Each applicable journey leg | Trips serving case work through cutoff | Actual journey routes | per reference flow | Itinerary, distance basis and trip-to-case record |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| allocate_pool | shared exchanges | For each exchange and matched period, subtract directly attributed use from measured pool total. Multiply the supported residual by matching case driver divided by total driver for all beneficiaries. Add direct use. With a missing denominator, keep the residual as an explicit gap. | cp_case; cp_office; cp_compute; cp_cloud; cp_asset; cp_rail | Attributed amount per exchange and case | ghg-product-standard-2011; gsf-sci-1-1-0 |
| convert_energy | office_electricity; computing_electricity | Multiply attributable electricity kWh by 3.6 MJ/kWh. For an IT-only measurement, apply a documented matching overhead factor once if applicable. | cp_office; cp_compute | MJ per reference flow | ghg-product-standard-2011; gsf-sci-1-1-0 |
| asset_share | laptop_share | Multiply measured net mass by the case-attributable share of useful service hours. Reconcile the cumulative manufacturing share over the documented life. | cp_asset | kg per reference flow | gsf-sci-1-1-0 |
| rail_distance | passenger_rail | Multiply actual passenger count on each rail leg by its route distance and attribute the documented brokerage share before summing. | cp_rail | passenger-km per reference flow | ghg-product-standard-2011 |
| matched_cohort | aggregated dataset | Select comparable cases by opening date in a declared observation window, with complete outcomes followed to handoff or failure cutoff. Sum matched case and failed-work quantities by atomic exchange, then divide by the positive count of distinct accepted contract outputs from that same set. Keep an unmatched case and gap ledger. | cp_case; cp_office; cp_compute; cp_cloud; cp_asset; cp_rail | Attributable amount in each exchange's native unit per reference flow | utility-helpline-terms-2026; ghg-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | accepted_contract | Retain auditable links to role, compensation and acceptance records under controlled access. Publish de-identified counts, dates and coverage. | cp_case |
| dq_inventory | support | Reconcile direct, shared and unattributed quantities, confirm the actual resource denominator and identify missing scope. Report coverage of activity and upstream inventories separately. Test sensitivity to materially uncertain allocations. | cp_office; cp_compute; cp_cloud; cp_asset; cp_rail |
| dq_comparability | matched_cohort | Declare case selection, cutoff, geography and scope, supply point profile, renewal mix, channel, data gaps and accepted and unsuccessful counts. Use comparable cohorts and record incomplete cases separately until outcomes are known. | cp_case; cp_office; cp_compute; cp_cloud; cp_asset; cp_rail |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_eligible_output | accepted_contract | Verify the broker's mandate, distinct contracting retailer and physical mains supplier roles, identifiable brokerage compensation, customer and retailer acceptance and handoff. Reject unresolved party or water scope, generic advice, direct supply and inseparable mixed procurement. | unsd-cpc3-water-2025; unsd-cpc3-intro; ofwat-retail-roles-2020; utility-helpline-terms-2026; uk-utility-water-terms |
| v_count | accepted_contract; matched_cohort | Check unique accepted contract keys and term, including all associated supply points under one contract. Exclude duplicates and zero-output attempts from the accepted count. Reconcile attempted and failed work to the original case or matched group. Require a positive accepted count before normalization. | utility-helpline-terms-2026; ghg-product-standard-2011 |
| v_resources | support | Check actual meter boundaries and kWh conversion, purchased service units and upstream scope, useful-life shares, mode-specific passenger distance and no duplicated supplier or office load. Record an incomplete inventory when applicable amounts, data links or attribution evidence remain unresolved. | ghg-product-standard-2011; gsf-sci-1-1-0 |
| v_exclusions | service scope | Verify that water supply bills, volume and commission remain contract evidence, and screen for separately attributable wastewater, physical supply, retail supply and unrelated services. Reject interpretation of brokerage results as water supply impacts or reductions. | unsd-cpc3-intro; ofwat-retail-roles-2020; uk-utility-water-terms |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground inventory of one accepted contract brokerage service with actual resource attribution and disclosed upstream links |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | A business mains-water procurement brokerage input with equivalent responsibilities, market and observable service profile |
| excluded_use | Physical water supply, retail water billing and account operation, wastewater, off-mains supply, generic utility advice, or a claimed change in water volume or quality |
| required_metadata | Reference qualifiers, redacted audit linkage, case dates and outcomes, meter and supplier scope, actual activity and allocation drivers, gaps and characterized data coverage |
| required_quality_disclosure | Sampling frame, accepted and unsuccessful counts, activity records, resource and supplier representativeness, any excluded or unmeasured layer, identity gaps and allocation uncertainty |
| update_trigger | Material changes to contract responsibility, procurement scope or channels, supply point mix, portfolio procedure, office or computing footprint, or representative acceptance and activity records |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-water-2025 | official_guidance | UNSD, CPC Version 3.0 explanatory notes, 30 June 2025, p.454, class 8568 and subclasses 85684 and 85686; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=454 | Broker or agent for mains water delivered by another supplier and exclusion of off-mains brokerage |
| unsd-cpc3-intro | official_guidance | UNSD, CPC Version 3.0 introduction, paragraphs 33 and 96; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Introduction.pdf | Transaction facilitation for compensation with economic ownership and underlying supply outside the broker's output |
| ofwat-tpi-2022 | official_guidance | Ofwat, Interaction with Third Party Intermediaries in the Business Retail Market, 14 December 2022; https://www.ofwat.gov.uk/wp-content/uploads/2022/12/Open_Letter_TPI_retailer_interaction_14_Dec_2022.pdf | Business customers' use of brokers for retailer selection and contracting, and evidence of authority |
| ofwat-retail-roles-2020 | official_guidance | Ofwat, Review of incumbent company support for effective markets, 2020, section 3; https://www.ofwat.gov.uk/wp-content/uploads/2020/08/Review-of-incumbent-company-support-for-effective-markets.pdf#page=12 | Physical delivery and mains assets with the wholesaler, and customer and billing activities with the retailer |
| utility-helpline-terms-2026 | handbook | Sidney Phillips Ltd trading as Utility Helpline, customer Terms and Conditions, effective September 2026, sections 1–2, 5–7, 9–10, 13–15 and 18; https://www.utilityhelpline.co.uk/terms-conditions | Published brokerage agreement defines distinct water supply counterparties, authority, quoted fees or commissions, and contract arrangement and handoff process |
| uk-utility-water-terms | handbook | UK Utility Terms and Conditions, clauses 3 and 13; https://s3.eu-west-1.amazonaws.com/cdn.webfactore.co.uk/15209-15209-terms_and_conditions.pdf#page=4 | Independent published water-specific supplier commission terms, including an example of commission based on volume, used only as role and remuneration evidence |
| ghg-product-standard-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 7–9; https://ghgprotocol.org/product-standard | Inventory boundary, primary data and physical attribution principles |
| gsf-sci-1-1-0 | standard | Green Software Foundation, Software Carbon Intensity specification v1.1.0; https://sci.greensoftware.foundation/ | Measured energy, supporting ICT infrastructure and equipment attribution concepts without a default factor |
