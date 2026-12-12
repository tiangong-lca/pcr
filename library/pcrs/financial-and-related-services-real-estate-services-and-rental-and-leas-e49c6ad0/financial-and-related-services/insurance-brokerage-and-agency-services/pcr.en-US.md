---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.insurance-brokerage-and-agency-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Independent commercial property insurance placement brokerage

## 1. Scope and Applicability

Apply this PCR to an independent broker acting for a commercial or institutional client to place or competitively renew one direct property insurance programme. The broker prepares a submission from client-provided exposure information, seeks documented insurer quotations, compares the terms, obtains the client's authority to proceed and delivers evidence that an authorized insurer has bound the approved programme. A broker selection tender alone, an unsolicited quote and a renewal without market solicitation cannot meet this route. Public brokerage tenders illustrate the work and record types [surrey-brokerage-2024, esd-brokerage-2017]. Their contract terms, time limits and compensation are case-specific.

The broker arranges placement. The insurer underwrites, bears the insured risk and is responsible for coverage and claims payment. Keep direct insurance, reinsurance and reinsurance broking, claims adjustment, separately commissioned risk engineering, ongoing policy servicing after handover and agent-only distribution outside this PCR. Record actual resources used by the brokerage. Premiums, commissions, insured values, limits, deductibles and payments are contractual descriptors where relevant and carry no physical inventory quantity.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.insurance-brokerage-and-agency-services |
| classification_refs | Proposed narrower subset of CPC 3.0 71610, with independent direct placement within sales intermediation. The subclass includes selling insurance and pension products [unsd-cpc3-2025]. |
| covered_products | An accepted market-quoted placement or competitively marketed renewal of one direct commercial property insurance programme by an independent client-side broker. |
| excluded_products | Insurer risk-bearing and underwriting, reinsurance or its placement, claims adjustment and advocacy, non-property lines, insurer agency distribution, standalone consultancy, post-handover servicing and unmarketed automatic renewals. |
| representative_product | The broker's confirmed and accepted placement of one commercial property programme for one client for one declared coverage term. |
| production_route | Client-authorized submission, market solicitation and terms comparison, client bind instruction, authorized insurer confirmation, documented handover. |
| market_state | Accepted placement evidenced at handover. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Independent brokerage for market-quoted placement or competitive renewal of a direct commercial property insurance programme. |
| How much | One accepted placement for one client, one defined programme and one coverage term. Count the programme once across its constituent policies, layers, co-insurers, quotes and iterations. |
| How well | Retain a stable case identifier, actual insurer quotation, client's recorded bind instruction, binding evidence from or traceable to the authorized insurer for the approved terms, and dated client receipt and acceptance of the placement confirmation. Conditional or incomplete binding does not pass until all conditions required for the approved placement to be effective are fulfilled. |
| How long or cycle | From documented brokerage instruction to accepted confirmation handover. Record start and acceptance dates and the separately declared coverage start and end. The policy term describes the placement and does not extend the brokerage work window. |
| reference_flow_link | `accepted_placement` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted independent commercial property insurance placement brokerage service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Study geography and market served; new placement or competitively marketed renewal; coverage start and end; engagement and acceptance dates; property class and site count band; declared perils, limit and deductible basis; programme layers and participating insurers; number of insurers approached, written quotes received and remarketing rounds; office/remote work and service-related site visits; comparable case stratum and accepted/no-placement/open case counts; evidence identifiers for binding authority and acceptance. |

The counted item is one accepted placement as defined above. When constructing a Tiangong foreground data package with the verified count support, export the formal unit Item(s).

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| placement_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one accepted client programme for one declared coverage term using cp_cases. Multiple insurers, policies, binders or corrected confirmations for one engagement never increase the count. A separately commissioned, competitively marketed renewal for a new term may form a new case. |
| energy_units | metered electricity and purchased heat | Energy | kWh or MJ | Retain the supplier unit and energy carrier. Where conversion is required, multiply kWh by 3.6 to obtain MJ. Report electricity and purchased heat as distinct exchanges. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A documented client instruction authorizes an independent broker to market a defined direct commercial property programme, and supplies or identifies the exposure information needed for the submission. |
| starting_condition_role | The instruction and exposure schedule are evidence of foreground entry. The property itself does not enter the broker inventory. |
| product_classification_scope | Independent market-quoted intermediation for one client programme. The scope excludes adjacent insurance risk-bearing and claims adjustment. |
| recursive_input_rule | If a specialist co-broker is paid to perform a defined portion on the broker's behalf, model only that purchased portion. Record its role and activity basis and require non-overlapping supplier process data or a defensible proxy. A completed-placement dataset cannot be recursively substituted for the partial service. |
| upstream_dataset_requirement | Link geographically and temporally representative energy, equipment life cycle, contracted digital services, and evidenced materials, travel or waste treatment. Keep the supplier service boundary and included operations explicit. |
| disclosure | State work locations and providers, engagement and handover window, case-cohort rules, user-device and hosted boundaries, and exclusions or proxies with their expected effect. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_work_window | Broker operations | Include mandate intake, exposure data preparation, quote solicitation and analysis, changes and negotiation, client authorization, binding confirmation review and accepted delivery. Include failed quotation attempts or corrections within the same engagement and broker-commissioned property visits needed to submit it. | surrey-brokerage-2024, esd-brokerage-2017 |
| boundary_resources | All included operations | Include material directly attributable and shared office or work-at-home electricity, space conditioning, devices and purchased ICT services, plus service-related travel, materials, waste and other material activities demonstrated by records. Trace supporting inputs upstream. Keep client property operation and insurer underwriting, claims and risk-bearing outside the broker foreground. Exclude ordinary commuting and unrelated household use. Disclose facility manufacture, outsourced activities, and remaining cut-offs with a materiality check instead of assuming negligible burden. | ec-pef-2021, itu-l1410-2024, unsd-cpc3-2025 |
| boundary_financial | Contract records | Keep prices, fees, premium transfers, claims payments and the amounts insured in contract documentation. Apply neither physical inventory exchanges nor avoided-damage credits to these monetary or contractual values. | unsd-cpc3-2025, esd-brokerage-2017, ec-pef-2021 |
| boundary_hosted | Hosted systems and network | Determine which electricity, cooling, server manufacture and end-of-life, network transfer and any user-device activity the purchased service dataset already covers. Model only evidenced residual components separately. Reconcile with broker office meters and equipment records. | itu-l1410-2024, ec-pef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare_submission | Prepare client submission | required | Documented mandate for the in-scope programme | Verify the statement of values and assemble the market specification | Work assigned to the same case identifier |
| seek_quotes | Seek and compare insurer quotes | required | Market-quoted placement or competitively marketed renewal | Solicit quotes, record declines and revisions, compare terms and document the client's instruction | Work assigned to the same case identifier |
| confirm_placement | Confirm and hand over placement | required | Approved programme and traceable insurer confirmation for accepted output | Verify binding evidence, deliver confirmation and retain client acceptance | 1 accepted placement |
| work_support | Workplace and contracted support | conditional | Include each resource used by the three work stages, with site and provider evidence | Trace common resources once; attribute to cases and stages with recorded drivers | per reference flow |

### Process: Prepare client submission (`prepare_submission`)

The exposure schedule and mandate are case records. Workplace resources used here are traced in `work_support`.

### Process: Seek and compare insurer quotes (`seek_quotes`)

Keep contacts, declines, quote versions and comparison records under the same case identifier. Track purchased digital workload in `work_support`. A quotation or instructed but unbound case contributes work only.

### Process: Confirm and hand over placement (`confirm_placement`)

#### Outputs

##### Product flows

###### Accepted placement (`accepted_placement`)

Count one only when the authorized binding evidence and the client's dated acceptance match the approved programme and term.

- Selected flow: Accepted independent commercial property insurance placement brokerage service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cases`
- Sources: `surrey-brokerage-2024`, `esd-brokerage-2017`

### Process: Workplace and contracted support (`work_support`)

#### Inputs

##### Product flows

###### Office and remote workstation electricity (`office_electricity`)

Use submetered or supplier-billed electricity for actual work sites, with logged occupancy or device operation to distribute shared loads.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Metered electricity attributable to placement work, including attributable shared space and own-device electricity only once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity`
- Sources: `ec-pef-2021`, `itu-l1410-2024`

###### Purchased district heat (`district_heat`)

Include when the workplace purchases heat via a district hot-water network. Exclude electric heating already counted in the electricity row from this exchange.

- Selected flow: District hot-water heat
- Flow property / unit: Energy / MJ
- Amount rule: Purchased metered district heat attributed to the occupied space during the case work windows.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_heat`
- Sources: `ec-pef-2021`, `itu-l1410-2024`

###### Laptop hardware share (`laptop_use`)

Assess manufacture and end-of-life for the observed laptop model or a justified equivalent. Keep electricity already in workplace records outside the linked hardware-only profile.

- Selected flow: Laptop computer
- Flow property / unit: Number of devices / item
- Amount rule: Delivered laptop hardware share calculated from attributable logged use hours divided by evidenced lifetime service hours for each device.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_laptop`
- Sources: `itu-l1410-2024`

###### Hosted quotation portal workload (`quote_portal`)

Use only if an external portal processes quotation requests. Bind provider and region, covered computation, storage and transmission, and workload conditions to the selected service profile.

- Selected flow: Hosted insurer-quotation portal request processing service
- Flow property / unit: Number of processed requests / item
- Amount rule: Provider-recorded processed requests attributable to the case, with workload-matched inventory per processed request.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_portal`
- Sources: `itu-l1410-2024`

###### Booked passenger-car travel to prepare a submission (`site_visit_car`)

Include booked passenger-car journeys commissioned by the broker to prepare or negotiate the placement. Other travel modes need separately identified exchanges using their own units.

- Selected flow: Booked passenger-car transport service
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Documented vehicle distance attributed to case work, counting each booked leg once across linked placements and other work.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `surrey-brokerage-2024`, `esd-brokerage-2017`, `itu-l1410-2024`

###### Printed file paper (`copy_paper`)

Use when broker records show this stock was used for the case. Include misprints and duplicate prints consumed to deliver the service.

- Selected flow: Uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Mass from the actual printed sheet counts and recorded mass per sheet for the stock used.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper`
- Sources: `itu-l1410-2024`, `ec-pef-2021`

#### Outputs

##### Waste flows

###### Discarded file paper (`waste_paper`)

Include separately collected copy paper only when discarded during the work window. Use the documented disposal route and keep retained files outside this waste exchange.

- Selected flow: Source-separated waste office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Mass of case-attributable discarded paper sent to the documented separate collection route.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper_waste`
- Sources: `itu-l1410-2024`, `ec-pef-2021`

Model any additional material, documented exchange with its actual carrier, physical substance, equipment model or contracted service. For example, direct workplace natural gas use and any documented release of a named refrigerant each require their own row and amount evidence. Separate onsite elementary releases from emissions represented in upstream supply or waste-treatment datasets. When a conditional resource is absent, retain evidence for that decision. Missing data for a resource that was used requires an explicit gap and materiality assessment.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocate_direct | Case-specific resources | Assign independently metered, logged or invoiced physical activity directly when tied to one case and service stage. When the same document supports several case links, split the underlying resource once. Quote variants and revised binders are trace records, not co-products. | ec-pef-2021, surrey-brokerage-2024 |
| allocate_shared | Shared office, devices, hosted support and visits | Partition office plug loads using submetering or measured loads and operation logs. Use recorded occupied area-hours for compatible shared space loads where subdivision is unavailable. Where occupancy cannot explain base loads, separately document how shared base demand is assigned across beneficiaries. Allocate hardware with device use, digital workloads with supplier-attributable utilization, and shared visits with documented case use or visit time. Match each numerator and divisor to the same resource, time and place. Include other service lines in the shared-resource divisor to the extent they use the resource. Reconcile the allocated quantities with measured totals. Report proxy criteria and sensitivity when a measured causal driver is unavailable. Do not use premium, payout, commission or insured value to allocate these brokers' activities. | ec-pef-2021, itu-l1410-2024 |
| allocate_unsuccessful | Case cohort | Define the cohort and stratum before selecting outcomes. Use the same broker service boundary and reporting method, geographic market and work mode, placement route and comparable property scope and placement complexity. Include efforts for all closed no-placement cases in the same stratum as accepted cases, with zero output for each unsuccessful case. Keep open cases linked to their work records and carry those quantities to their eventual closure cohort. Never remove unsuccessful case activity from the numerator on the basis of the placement outcome. If comparability cannot be established, disclose the separate unmatched stratum. If a stratum has zero accepted cases, report its work and outcomes without a per-placement result and do not pool it into a different stratum to obtain a denominator. | ec-pef-2021, esd-brokerage-2017, surrey-brokerage-2024 |
| allocate_separate_service | Independently delivered services | Subdivide independently delivered claims, policy servicing, risk consultancy and other product lines. Allocate the shared portion using the resource's evidenced driver, and disclose unresolved joint deliveries. | ec-pef-2021, esd-brokerage-2017 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_cases | confirm_placement | accepted output and non-output case population | engagement and placement register | Pseudonymous case ID, programme/term, geographic and comparable strata, mandate date, distinct contacts and quotes, revisions, client instruction, insurer confirmation, receipt and acceptance or closure date and status | Reconcile mandate, marketplace responses, bind authority and handover. Deduplicate by client-programme-term and keep work logs linked to the original case. | item | Each case and status change | Complete work from intake to closure for all cases closed in the reporting period, with a separate open-case register | All broker work sites and contracted portions for the stratum | per reference flow | Dated acceptance and binding evidence, separate quote/no-placement/open counts, redacted identifiers and documented exceptions |
| cp_electricity | work_support | workplace electricity | Meter, utility bill and time logs | Site, meter and period, billed/submetered kWh, covered devices and locations, attributable operating/occupancy drivers and total driver values | Match meter boundaries and invoices, and reconcile direct and shared allocations. Record attributable work-at-home electricity only. | kWh | Billing or submeter interval | All intervals intersecting the cohort's case work, including work before the closure period | Supplying electrical regions and work sites | per reference flow | Bill or meter trace, reconciliation and uncertainty of shared load estimates |
| cp_heat | work_support | purchased heat | Heat invoice and occupancy log | Site, dates, measured heat and unit, served area and occupancy, separate metering boundaries | Obtain district heat invoice or submeter and allocate the compatible shared load using recorded served space and use. | MJ | Each meter or billing interval | Case work periods during heat supply | Each district heat network and workplace | per reference flow | Heat carrier and measured unit, unit conversion if used, no overlap with electricity |
| cp_laptop | work_support | laptop hardware | Asset register and sampled or recorded device operation | Model, acquisition and retirement dates or evidence of remaining life, lifetime service hours, participating hours and coverage of the linked hardware dataset | Verify device cohort using asset IDs. Measure or sample operation hours and estimate documented lifetime service hours from real asset turnover and usage. Record uncertainty and treat energy coverage separately. | item | Device acquisition/retirement and each usage period | Device use over cohort work and observed or justified service life | Actual broker work locations and devices | per reference flow | Asset-service evidence, lifetime sensitivity and matched hardware life-cycle profile |
| cp_portal | work_support | hosted quotation workload | Supplier telemetry and service specification | Service name, tenant and region, pseudonymous linked workload, processing request count/retries, associated workload characteristics, supplier dataset boundaries and activity period | Reconcile provider request activity to quotation records and allocations, then verify relevant unit-process data or proxy by region, workload and scope. Supplier cloud bills identify scope and do not supply an inventory amount in currency. | item | Each activity export according to supplier resolution | Cohort work periods | Actual supplier regions and broker tenants | per reference flow | Provider data or documented proxy and split of data-centre, transmission and endpoint coverage |
| cp_travel | work_support | booked passenger-car transport | Itinerary, vehicle log and invoice | Booking/leg ID, vehicle class, actual distance, purpose, linked cases and allocation records | Deduplicate return and shared legs, and reconcile vehicle-distance records with the carrier and case log. | vehicle-km | Each booked leg | Case-related travel during the work window | Actual service routes | per reference flow | Trip evidence, measured or documented route distance and carrier dataset basis |
| cp_paper | work_support | office paper input | Printer counter, stock issue or invoice | Work order, the printed sheets used including spoilage, paper specification, actual or supplier sheet mass and observation period | Verify stock against a batch or sample and convert actual sheet count to mass. Separate stocks if different. | kg | Each batch or recorded work period | Cohort work periods | Relevant print locations | per reference flow | Sheet count basis and traceable weight or specification |
| cp_paper_waste | work_support | discarded office paper | Case print-waste record and collection ticket | Case or allocated batch, measured mass and destination, collection date and retained stock if material | Use waste weights and linked case or batch shares. Separate from other waste and reconcile with paper use, dispatch and retention where documented. | kg | Each discard or matched collection interval | Paper discarded in the cohort work windows | Relevant office and collection routes | per reference flow | Collector or measured weight, paper grade and treatment route |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| placement_normalization | all inventory rows | For each non-reference exchange, add its direct and assigned shared quantities for all accepted plus all closed no-placement cases in the same stratum. Divide the total by the strictly positive count of accepted placements for that stratum. The accepted-placement output is one item. Quantities for open cases carry to the cohort in which they close. | cp_cases, attributed activity by exchange across all linked protocols, reporting period and stratum, accepted count | Exchange-specific unit per reference flow | ec-pef-2021, surrey-brokerage-2024, esd-brokerage-2017 |
| shared_resource_quantity | office_electricity, district_heat, site_visit_car | Multiply each compatible shared total by the case or stage driver divided by the total driver for all activities drawing on that shared resource. Add case-dedicated quantities only once. | Subdivided direct quantities, shared resource totals, recorded drivers and matching use population | Activity quantity by case before placement normalization | ec-pef-2021, itu-l1410-2024 |
| hardware_share | laptop_use | For each laptop, divide attributable operation hours by its documented total lifetime service hours. Sum device shares on equivalent hardware profiles before placement normalization. Allocate device electricity separately when that electricity is outside the linked hardware profile. | cp_laptop, operation hours, documented lifetime hours and hardware profile | Laptop share by case before placement normalization | itu-l1410-2024 |
| recorded_sheet_mass | copy_paper | Multiply the number of actual consumed sheets by the verified mass per sheet, summing paper of the same stock type. | cp_paper, sheets used, kg per sheet | Paper mass by case before placement normalization | itu-l1410-2024, ec-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_case_reconciliation | Reference and case cohort | Preserve a full status rollup by stratum, document intake/closure cutoffs, avoid duplicated quotes and handovers, and reconcile open work and unsuccessful case quantities to total in-scope broker activity. | Redacted register plus date and status reconciliation |
| quality_activity_reconciliation | All resources | Obtain primary operator or supplier records for significant activities and separate measured coverage, justified proxies and gaps. Select background data by region, technology, time, unit and equivalent service coverage. Retain uncertainty examples for material gaps, shared allocations and hardware lifetime. No generic kWh, device lifetime, visit distance or requests-per-placement value is prescribed. | Meter or service boundary, dated supplier records, match decision, burden-coverage and sensitivity notes |
| quality_supplier_overlap | Digital service, outsourced task, energy and waste | Check that any outsourced or shared scope is neither duplicated nor lost. A supplier activity or proxy whose boundary or unit is unknown remains an unresolved modelling gap. | Resource ledger, supplier coverage and upstream boundaries |
| quality_contract_metadata | Qualifiers | Keep only permitted redacted evidence identifiers in shared study metadata, and retain full contract evidence with the authorized source holder. | Evidence index and reconciliation without confidential programme details |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| verify_scope | Reference flow | Verify independent direct property placement, a documented market solicitation and actual quote, approved terms, authority to bind, matching insurer binding evidence and client acceptance. Reject completed outputs based only on a lead, quote, renewal invoice, premium receipt or a created policy number. | unsd-cpc3-2025, surrey-brokerage-2024, esd-brokerage-2017 |
| verify_denominator | Case cohort and inventory | Reconcile the numerator of each exchange to the same case set as the denominator. Require a positive unique accepted count, a single item per completed programme term, documented closed failures, tracked open case work and consistent stratum definitions. Do not infer zero burden from missing records or a missing placement. | ec-pef-2021, esd-brokerage-2017 |
| verify_records | Inventory and upstream links | Verify physical activity units, population and scope for allocated quantities, provider boundaries, and no double counting of local electricity, hardware use, hosted footprint and shared travel. Report gaps, materiality and effects before claiming complete inventory. | ec-pef-2021, itu-l1410-2024 |
| verify_exclusions | Inventory | Ensure money and insured-asset values are absent from exchanges, and insurance risk-bearing, claims, reinsurance and post-handover services are outside the broker placement model. | unsd-cpc3-2025, ec-pef-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Independent direct commercial property placement brokerage input per accepted placement for a comparable case stratum. |
| allowed_use | Match geography, broker scope, coverage characteristics, placement route, work mode and quote workload. Retain the case cohort and proxy disclosures. |
| excluded_use | Insurer, insurance policy, claims or reinsurance footprint, financed or insured emissions proxy, implied avoided physical damage or an undifferentiated all-brokerage benchmark. |
| required_metadata | Reference case criteria, acceptance evidence types, coverage and reporting dates, case strata and outcomes, unit-process scope, broker and supplier geography. |
| required_quality_disclosure | Allocations and their factors, cohort exclusions and carry-over, direct and proxy data coverage, upstream boundaries, material gaps and uncertainty tests. |
| update_trigger | A consequential change in placement scope, market or case mix, work pattern, facilities, travel, hosting or hardware provision that affects comparability or inventory. |

## 11. Data Sources

| source_id | type | reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), p. 393 and subclasses 71334 and 71434 | Subclass 71610 includes selling insurance and pension products. Adjacent subjects distinguish claims adjustment and insurance/reinsurance products. The classification does not define an environmental inventory or placement count. |
| surrey-brokerage-2024 | official_guidance | [City of Surrey, RFP 1220-030-2024-004, Insurance Brokerage Services](https://www.surrey.ca/sites/default/files/media/tender_docs/rfp_2024-004-insurance_brokerage_services.pdf), §2.1 and §2.2 | Public buyer evidence for gathering underwriting information, seeking quotations, comparing terms and delivering binders or policy confirmations. The tender includes other services and supplies no operating inventory. |
| esd-brokerage-2017 | official_guidance | [Empire State Development, RFP for Insurance Brokerage Services](https://esd.ny.gov/sites/default/files/rfp/ESD_Insurance_Broker_RFP_102017.pdf), §III.A–C, pp. 5–7 | Public buyer evidence for comparing bids, prior written client authorization, broker delivery of binders and separation of claims work. Transaction deadlines and portfolio specifics are not universal. |
| ec-pef-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, consolidated Annex I](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng), §§3.2.1–3.2.2, 4.5 and 4.6 | General guidance on service functional-unit scope, inventory data, subdivision and physically relevant allocation. Closure-cohort and placement-specific rules are applications of this PCR. |
| itu-l1410-2024 | standard | [Recommendation ITU-T L.1410 (11/2024)](https://www.itu.int/rec/T-REC-L.1410-202411-I/en), §§7.1.1, 7.2.3.5 and 7.3.3.9, Annex K | ICT method context for devices, networks, actual service usage, shared ICT and workplace support. It supplies neither insurance placement statistics nor typical workstation or portal quantities. |
