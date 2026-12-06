---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-industrial-manufacturing-and-service-industry-machinery-and-equipment
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# On-site installation and commissioning of a belt conveyor for packaged food

## 1. Scope and Applicability

This PCR covers contracted on-site installation and commissioning of a customer-owned, self-contained, electrically driven, horizontal end-drive flat-belt conveyor for sealed food packages on an existing line. The conveyor runs without accumulation and is placed on its own stands or a prepared machine support. Its detachable electrical connection uses a prepared, compatible point. The covered route runs from documented staging through machine set-up, unloaded and loaded tests with reusable inert loads, and signed operator handoff. The Dorner AquaGard LP sanitary end-drive flat-belt conveyor illustrates the equipment class, installation work and packaged-food application. Other models qualify when their configuration, interface and site acceptance program fit this route. [Sources: `dorner-aquagard-lp-application`, `dorner-aquagard-lp-installation`, `dorner-conveyor-installation-service`]

UNSD CPC 3.0 group 873 covers non-construction placement, configuration, set-up, calibration and testing of machinery. Subclass 87320 includes installation of machinery used in food manufacturing. The covered service is one narrower application. Split out permanent building wiring and fittings under 54611, later commercial or industrial machinery maintenance and repair under 87156, and contracts whose deliverable is a different installation service. Standalone inspection or training, equipment sale and manufacture, and construction are outside this service. [Source: `unsd-cpc3-87320`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-industrial-manufacturing-and-service-industry-machinery-and-equipment |
| classification_refs | CPC 3.0 87320 (narrower) |
| covered_products | Completed on-site placement, set-up and commissioning of a customer-owned end-drive flat-belt conveyor for sealed packages on an existing food line at prepared interfaces |
| excluded_products | Equipment supply, site construction, permanent building wiring, whole-line integration or qualification, standalone testing or training, later maintenance and repair, and routine production |
| representative_product | One signed installation and commissioning service for an identified Dorner AquaGard LP sanitary end-drive flat-belt conveyor on an existing dry packaged-food line |
| production_route | Staged conveyor → on-site placement and attachment at prepared support → machine setup and connection → unloaded and loaded tests → signed operator handoff |
| market_state | Accepted service on one conveyor with declared equipment configuration, acceptance program and installation site |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Install and commission an identified customer-owned conveyor so it transfers sealed packages across the existing line interface under the agreed acceptance conditions |
| How much | One completed and accepted installation and commissioning service on one identified conveyor |
| How well | Verify unloaded operation and loaded transfer with defined dummy loads. Record the agreed load, belt speed, duration or cycle count, measured test conditions, tracking and transfer results, required guard and stop-interface checks, final pass and operator signature. Use the applicable equipment specification and site test plan. |
| How long or cycle | One on-site job from staging to signed acceptance and operational custody transfer, including pre-acceptance rework and attributable residual custody through first documented transfer. Record start, signed handoff and any later residual-transfer dates. |
| reference_flow_link | `accepted_installation` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted on-site installation and commissioning of a packaged-food belt conveyor |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | site and line identifier; unique original commissioning event and asset serial; model, belt dimensions, drive and support configuration; prepared support, power and transfer interfaces; agreed load and test article type; test program revision, belt speed, duration or cycle count, acceptance limits and results; dates for staging and operator acceptance; operator custody and residual destination; cohort period, accepted and unsuccessful counts, exclusions and shared-resource allocation |

The unit counts a completed service. Keep equipment mass where observed, tested throughput, run duration and work hours as descriptors. Keep the actual customer asset and its return to operator custody in the asset register.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `acceptance_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count the original commissioning event once per accepted conveyor serial. Consolidate repeat visits, failed runs and retests under that event. |
| `meter_energy` | commissioning_electricity | Energy `93a60a56-a3c8-11da-a746-0800200c9a66` | kWh | Use interval meter differences or documented integration of measured input power. Convert kWh to MJ with 1 kWh = 3.6 MJ when the energy provider requires MJ. A motor nameplate gives equipment capacity and cannot establish electricity consumption. |
| `net_residual_mass` | cardboard_waste, fastener_scrap | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Weigh net residuals by physical stream after tare. If a calibrated net unit mass is used for counted pieces, it must represent the actual type and condition of the discarded pieces. Retain scale or sampling records. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer-owned conveyor and identified supplied components are staged within the existing plant. The receiving area, mechanical support, sealed-package transfer geometry and compatible electrical outlet are prepared and available. |
| starting_condition_role | foreground_start |
| product_classification_scope | Separately identifiable on-site installation and commissioning of one self-contained horizontal non-accumulating end-drive belt conveyor on an existing sealed packaged-food line |
| recursive_input_rule | See `subcontract_boundary` for mutually exclusive direct or provider accounting when a subcontractor performs a covered step. |
| upstream_dataset_requirement | Link incremental fitting supplies, actual electricity providers and attributable off-site residual transport and treatment. Keep the installed asset and its supplied kit identifiable in a separate equipment inventory when included by the parent study. |
| disclosure | Declare intake condition and kit contents, prepared interfaces, dedicated and allocated site electricity, planned tests and deviations, custody at handoff, residual routes, included downstream treatment and any data gaps or separate processes. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `service_gates` | conveyor_installation | Include staging inspection after site receipt, moves within the site, unpacking when part of the job, placement, fastening to the prepared support, machine-side setup and configuration, power connection at the prepared outlet, unloaded and loaded tests, adjustments and retests, job cleanup and documented operator handoff. Attribute site resources regardless of which party pays. | unsd-cpc3-87320; dorner-aquagard-lp-installation; dorner-conveyor-installation-service |
| `asset_custody` | conveyor_installation | Record the staged conveyor, customer-supplied kit and as-installed parked equipment by serial, component provenance and condition. Ownership stays with the customer, with controlled custody shared or transferred temporarily as recorded. Track any parts of the original kit installed, unused, returned or discarded. Include only newly sourced incremental installation material upstream in this service. The customer asset manufacture and original equipment kit remain in the equipment model, and physical handoff creates no second sale or service output. | dorner-aquagard-lp-installation; ghg-product-standard |
| `site_separation` | conveyor_installation | Separate off-site delivery and contractor travel, site preparation, permanent wiring, changes to line control or safeguards beyond the prepared interface, independent training, later maintenance, regular production and fixed installation tool and rigging capital. The on-site electricity for job-specific tools and handling remains in this service. A broader study may add the separate processes once. | unsd-cpc3-87320; dorner-conveyor-installation-service; ghg-product-standard |
| `test_gate` | conveyor_installation | Keep unloaded and loaded tests inside the same service job. Use reusable inert articles selected by the site for the agreed load and transfer program. Record issue, return and damage. Only service-attributable consumptions or losses cross the material accounting boundary. If the job needs live food production or whole-line qualification for acceptance, evaluate a separate route before reuse of this PCR. | dorner-aquagard-lp-installation; ghg-product-standard |
| `residual_boundary` | conveyor_installation | Reconcile onsite residual collection and first receipt by the operator, waste contractor or documented return recipient. Link onward transport and fate from the evidenced receiving route, avoiding duplication when an equipment or facility model already includes those same stages. Distinguish returnable stock and test articles from materials discarded at the site. | ghg-product-standard |
| `subcontract_boundary` | conveyor_installation | For a subcontracted covered step, use direct, site-backed activity records when available. A separately linked subcontracted service may represent that same step only if its boundary and handoff match and the matching direct inventory is removed. | ghg-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| conveyor_installation | On-site conveyor installation, commissioning and operator handoff | required | Documented existing line and customer asset at prepared interfaces with qualifying commissioning criteria | foreground_production | per reference flow |

### Process: On-site conveyor installation, commissioning and operator handoff (`conveyor_installation`)

#### Inputs

##### Product flows

###### Low-voltage electricity delivered at the site (`commissioning_electricity`)

Include attributable electricity for on-site handling, tools, start-up, tests, rework and final acceptance, including site-based charging when attributable to the job. Report electricity source and metering point.

- Selected flow: Low-voltage electricity supplied at the site
- Flow property / unit: Energy `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Actual metered or attributable electricity from the matched cohort divided by the accepted service count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard`

###### Incremental M6 carriage bolt (`mounting_bolt`)

Apply to an actual M6 carriage bolt newly supplied for the job, including a consumed replacement during rework. Confirm its material and part number. Supplied factory-kit bolts are tracked in custody rather than charged twice.

- Selected flow: M6 carriage bolt
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Reconcile stock issued, unused returns, intact recovered stock, retained fitment and irreversibly consumed parts.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `dorner-aquagard-lp-installation`

###### Incremental M6 hex nut (`mounting_nut`)

Apply to an actual M6 hex nut newly supplied for attachment, including a consumed replacement during rework. Confirm material and part number and track kit provenance.

- Selected flow: M6 hex nut
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Reconcile stock issued, unused returns, intact recovered stock, retained fitment and irreversibly consumed parts.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `dorner-aquagard-lp-installation`

###### Lubriplate Synxtreme ASAP assembly lubricant (`synxtreme_asap_assembly_lubricant`)

Use when the separately sourced lubricant actually issued to the covered job is Lubriplate Synxtreme ASAP. Confirm the product, supplier batch and actual permitted fit-up for the identified stainless threaded fasteners. Keep original kit and factory-applied lubricant in their custody records. Verify tared net operational issue and account for the supplied formulation once.

- Selected flow: Lubriplate Synxtreme ASAP assembly lubricant
- Flow property / unit: Mass / kg
- Amount rule: Attributable net kg of the separately sourced formulation divided by the accepted service count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `dorner-aquagard-lp-installation`; `lubriplate-synxtreme-asap`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted conveyor installation and commissioning (`accepted_installation`)

Count only a completed service with recorded pass and operator custody of the same conveyor. Keep physical equipment and reusable articles tracked as custody transfers.

- Selected flow: Accepted on-site installation and commissioning of a packaged-food belt conveyor
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-87320`, `dorner-conveyor-installation-service`

##### Waste flows

###### Discarded corrugated cardboard from unpacking (`cardboard_waste`)

Apply when the site job removes and discards corrugated cardboard packaging. Record original packaging provenance, destination and first receipt. Keep returnable packaging separately in custody.

- Selected flow: Discarded corrugated cardboard packaging
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Observed net mass of the actual separately handed-over cardboard stream.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard`

###### Sorted steel scrap from rejected fasteners (`fastener_scrap`)

Apply when rejected steel fasteners enter one separately collected steel scrap stream in the installation job. Keep unused or reusable fasteners, supplier returns and other materials outside this stream.

- Selected flow: Sorted discarded steel fastener scrap
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Observed net mass transferred, reconciled to part disposition and the actual steel waste receipt.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard`

###### Separately collected Lubriplate Synxtreme ASAP residue (`discarded_synxtreme_asap_residue`)

Record the actual separately identified Lubriplate Synxtreme ASAP residue only if weighed and physically transferred as waste for the included work. Match the source issue, tared net amount and recipient. Keep residues in stock, lubricant retained on the fastener and mixed wipes or a contaminated container in their own documented physical fates.

- Selected flow: Separately collected Lubriplate Synxtreme ASAP residue
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable net kg actually transferred as the identified residue divided by the accepted service count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ghg-product-standard`; `lubriplate-synxtreme-asap`

##### Elementary flows

Add separate verified exchanges for other actual in-scope incremental hardware, consumables, lost test articles, material-specific waste or direct releases. Empty headings reflect this route template. Establish absence from the job records before recording zero or marking an exchange inapplicable. The cited sources support route, practices and equipment identification. They establish no transferable ranges for service electricity, hardware use, waste or test duration.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `separate_jobs` | conveyor_installation | Directly assign work, dedicated electricity, parts and waste to each job and step. A bundled contract needs separate work-order or meter evidence for site installation, equipment supply and excluded services before this profile can be reused. | ghg-product-standard |
| `shared_energy` | commissioning_electricity | Submeter or separate intervals before allocating shared electricity. Use integrated measured load and time for participating jobs and other eligible loads over the common interval, then reconcile assigned and remaining shares to the meter. Use labour or machine time alone only if measured evidence supports comparable load. An unexplained remainder or unsupported physical driver leaves allocation unresolved. | ghg-product-standard |
| `single_service` | accepted_installation, cardboard_waste, fastener_scrap | The job has one service product. Returning the conveyor or reusable test articles to the operator and transferring separate waste streams are accounted for through custody and treatment. There is no co-product allocation or recovery credit in this profile. | ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_work_order | conveyor_installation | Job cohort, intake and custody | Work order, intake and handoff | Site; line; original event; asset serial; model and configuration; separate service scope; existing support and outlet; kit condition; signed dates; operator; refused or provisional close | Match installation ticket, photos, interface checklist and acceptance record | Item(s) | Every eligible original commissioning event and linked visit | Staging through documented terminal close, including earlier work on the same job | Same site and matching route, configuration and test-program stratum | Count accepted event/serial pairs once; retain abandoned and open work separately | Work-order export, cutoff reconciliation and signed acceptances |
| cp_test_program | conveyor_installation | Configuration and acceptance evidence | Commissioning test and custody records | Program revision and limits; inert article IDs and mass; agreed load; belt speed; unloaded and loaded run durations or cycles; actual results and failed checks; adjustments; signed outcome | Reconcile original tests, adjustments and retests against applicable manufacturer guidance and site limits; reconcile test-article issue, damage and return Record the actual test-article identity, ownership, condition and issue/return balance separately from approved loaded-check observations. Reconcile any replaced, lost or damaged article to its physical fate. Count only an actual separately attributable incremental consumption or loss and preserve the returned reusable articles as custody. | kg; m/min; duration or cycles | Each initial test and retest | First setup through acceptance or unsuccessful close | Identified conveyor and its prepared interfaces | Preserve all rounds by original event; use the documented final test and signoff to determine acceptance | Site test program, raw readings, applicable equipment specification, and signed result |

### Site Evidence Registers

| Record | Raw fields and method | Coverage and reconciliation |
| --- | --- | --- |
| Electricity and job support | Record meter ID, units, start/end readings or interval profile, timestamps, task, circuit, site supplier and matched shared interval. For charging or shared equipment, measure or document the applicable variable load and duration and identify other competing loads. | Staging through terminal closure, including relevant retries and support activity. Keep calibrated meter records, evidence for baseline or shared consumption and the recorded unassigned balance. |
| Fittings and kit custody | Record actual SKU, material, part count, source and whether from original kit or incremental stock, new issue, unused return, usable recovery, installed count and discarded count. Retain purchase/stock records and itemized handoff or return note. | Reconcile each SKU for every cohort job. Keep machine manufacturer model and serial or measured net mass if available as contextual descriptors. |
| Thread preparation and support consumables | Record supplier item and lot, verified actual on-site fit-up and documented kit, stock and net issue, retained or unused amounts, cleanup capture, material identity and first recipient. | Only attributable incremental amounts through terminal closure. Keep factory-applied material, unopened returned stock, on-thread retained material and actual independently received residue in traceable records. |
| Residual handoff | Record stream, source, job, gross and tare or net mass, timestamp, collector or receiving operator, receipt and route. Record any intact transfers, declared zero streams and unknown destinations distinctly. | Each attributable stream through the first documented transfer, even if waste leaves after acceptance. Tie each receipt back to the original job and retain source records for onward transport and treatment. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_by_accepted_service` | conveyor_installation | For each exchange, divide the sum of attributable quantities for matched terminally closed jobs by the number of unique accepted services. Assign pre-acceptance rework and retests once. Include the service resources and residuals of like-for-like jobs that started in-scope work but were abandoned without acceptance in the same site/route/test stratum, with zero service output. Carry still-open events and their resources to terminal closure. Report counts and segregate cancelled pre-start and unrelated work. A cohort with zero acceptances cannot yield a per-service inventory. | all resource and residual records for qualifying jobs closed within the stated interval, including work from earlier intervals on those jobs and attributable later residual transfers; accepted event/serial count | exchange amount per reference flow | ghg-product-standard |
| `electricity_interval` | commissioning_electricity | Compute electricity from incremental meter readings or integrate measured input kW over hours. For a mixed meter, apportion energy using documented interval-specific measured load and duration, or separate the site baseline with evidence. Reconcile all shares and represent supply emissions once through the appropriate provider. Keep distinct source intervals for actual site handling and tools, staging/adjustment, unloaded and inert-loaded checks and rework. Match each powered activity or charging session to the site's actual meter and separate concurrently covered parent or child meter balances. Use test mass and cycle records to identify the associated measured activity, without deriving energy from a nominal conveyor specification. | interval readings or measured power and time; meter boundary; documented share; supplier/geography | attributable kWh | ghg-product-standard |
| `parts_reconciliation` | mounting_bolt, mounting_nut, fastener_scrap | For each SKU, subtract unused returns and intact recovered stock from issued items and compare the balance with installed plus irreversibly consumed items by provenance. Charge only the incremental items to supply. Use separately measured net scrap kg for treatment with documentation relating rejected pieces to the source job. | SKU counts, source and disposition; net steel scrap at transfer | attributable installation items and steel scrap kg | dorner-aquagard-lp-installation; ghg-product-standard |
| `reconcile_fitup_lubricant` | synxtreme_asap_assembly_lubricant, discarded_synxtreme_asap_residue | Reconcile verified separately sourced lubricant issue, usable opening and closing stock and unused returns on the same event, supply and quantity basis. Trace the amount applied on retained fasteners, captured residue and other evidenced transfers distinctly. For any separately recorded residue use the actual net received mass. Keep mixed wipes or containers with their actual physical material and condition. Disclose unresolved differences and count no independent air or water release without substance-specific measurement or a supported actual receiving path and mass. | actual lubricant receipt and fit-up record; reconciled issue and stock; measured residual and receiver evidence | Attributable kg by actual input and separately received residue before normalization | dorner-aquagard-lp-installation; lubriplate-synxtreme-asap; ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `same_job_cohort` | conveyor_installation | Use one close-period convention for acceptance and activity cohort. Report boundary-crossing resource dates, unsuccessful and still-open work and all scope filters. Flag omissions and avoid success-only sampling. | Work-order export, cutoff reconciliation and signed acceptances |
| `recorded_test_conditions` | accepted_installation | Retain the equipment-specific limits, actual test program and values, documented deviations, pass status and operator acceptance. Record missing values explicitly rather than assigning defaults. | Applicable manual/specification, site test program and signed result |
| `measured_inputs` | commissioning_electricity, mounting_bolt, mounting_nut, cardboard_waste, fastener_scrap, synxtreme_asap_assembly_lubricant, discarded_synxtreme_asap_residue | Identify measurement devices or primary documents and any allocation, mismatch or missing flow and provider. A gap remains distinct from a measured or evidenced zero. | Meter log, supplier record, parts custody, scale or transfer receipt and data coverage notes |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `valid_route` | conveyor_installation | Require customer asset ID, existing line location, prepared support, power and transfer interfaces, and a separately bounded work order. Flag permanent building work, line qualification or later maintenance inside the service inventory. | unsd-cpc3-87320; dorner-aquagard-lp-installation |
| `valid_acceptance` | accepted_installation | Require logged unloaded and loaded checks, actual test load and speed, duration or cycle count, stated limits, relevant guarding and stop-interface results, final pass and signed custody transfer for the matching serial. Count one accepted service for each unique original commissioning event, with repeat visits and rejected trials counted only in resource records. | dorner-aquagard-lp-installation; dorner-conveyor-installation-service |
| `valid_cohort` | conveyor_installation | Require a positive accepted count before normalization. Verify that every numerator entry and denominator event use the same qualifying site, route, test stratum and terminal-close cohort, including attributable unsuccessful and repeat work. Preserve open-work and zero-output disclosures. | ghg-product-standard |
| `valid_incremental_support` | Incremental fitting, test article and support scope | Verify actual site approval, incremental supply and formulation for reported lubricant, plus retained or received residues and supplier coverage. Match metered tool and unloaded or loaded test intervals to the approved program and trace actual test-article custody, reuse, damage or loss. An equipment specification alone establishes no incremental material or electricity. | dorner-aquagard-lp-installation; lubriplate-synxtreme-asap; ghg-product-standard |
| `valid_balance` | conveyor_installation | Reconcile unit and meter totals, allocated and unallocated shares, incremental and supplied-kit parts, returned and discarded articles, waste mass and receipts. Check that the installed asset is neither charged to this service nor exported as a second product. Flag any unmatched or duplicate provider and any missing or unverified material identity. | dorner-aquagard-lp-installation; ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Installation-service sub-process for equipment or line studies when service, equipment manufacture, and use have distinct boundaries |
| allowed_use | One matched on-site installation service for the stated line interface, model and configuration, test program, geography and observation period |
| excluded_use | Generic installation factors, construction, new line integration, equipment manufacture, retail sale, routine food production, other machine categories, maintenance, and generic performance or food safety certification |
| required_metadata | Reference basis, measured acceptance conditions, equipment and interfaces, on-site gates and excluded activities, site and period, cohort counts, materials and meters, allocation and residual destination, and background provider coverage |
| required_quality_disclosure | Document data completeness, unresolved flow and provider identities, excluded work, uncertain energy shares or residual routes, serial and event reconciliation and any supported extensions to the route |
| update_trigger | Change in equipment configuration, site interface, acceptance program, installation route, commissioning energy source, allocation driver, or residual route |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87320 | official_guidance | United Nations Statistics Division, [CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), pp. 293 (54611), 469 (87156) and 471 (873 and 87320) | Classification boundary, construction separation and later repair |
| dorner-aquagard-lp-application | handbook | Dorner, [AquaGard LP Service Manual product page](https://www.dornerconveyors.com/blog/aquagard-lp), product description and application | Representative dry packaged-food application |
| dorner-aquagard-lp-installation | handbook | Dorner, [AquaGard LP Sanitary End Drive Conveyors, Installation, Maintenance & Parts Manual, 851-967 Rev. B](https://www.dornerconveyors.com/wp-content/uploads/2022/05/851-967b.pdf), pp. 6–17, 21 and 42 | Equipment specification with conditional load limits, support and drive installation, belt checks and identified fasteners. Use the actual site test plan for acceptance and measurement. |
| dorner-conveyor-installation-service | handbook | Dorner, [Conveyor Installation Services](https://www.dornerconveyors.com/parts-services/installation), On-site Conveyor System Installation | Evidence of separately provided industrial on-site setup and start-up, and of broader offerings that can be separated |
| ghg-product-standard | standard | WRI/WBCSD, [Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf), chapters 7–10 | General principles for service inventory boundaries, primary activity data, allocation and data quality |
| lubriplate-synxtreme-asap | handbook | [Lubriplate Synxtreme ASAP Anti-Seize Assembly Paste product data, p. 1, Description and Applications](https://www.lubriplate.com/Lubriplate/media/Lubriplate/PDFs/PDS/Lubriplate/SynxtremeASAP.pdf?ext=.pdf#page=1) | Identifies a specific threaded-connection assembly lubricant. Actual fit-up compatibility, approval, receipt and application require matching site evidence. |
