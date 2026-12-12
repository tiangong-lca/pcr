---
pcr_id: pcr.business-and-production-services.support-services.mailing-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Bulk physical mailing preparation and postal handoff for municipal utility bills

## 1. Scope and Applicability

Apply this PCR to a municipality contracting an external mail preparation provider to make one segregated cohort of domestic, letter-format utility bills ready for bulk mailing and hand it into the postal operator's custody. The municipality supplies already printed bills. Depending on the agreed route, the provider checks physical job integrity, folds, encloses, seals, addresses or adds postal markings, sorts or trays, and presents the letters. Verify which of these steps occurred using the job and postal records. The City of Garden Grove's 22 March 2016 council memorandum, item 4.c, Background, documents that before July 2014 Roper Mailing Services picked up, inserted and mailed bills printed by the City. This is an observed supplier-to-client service boundary. The same memorandum describes a later courier-to-InfoSend interim arrangement and a proposed integrated processing, printing and mailing contract. Neither supplies historical Roper batch counts, resource measurements, or evidence of a specific postal class or acceptance record. [Sources: `garden-grove-roper-2016`]

CPC 3.0 subclass 85934 covers physical mailing preparation for other types of materials including advertising or information, and expressly excludes courier services 68021 and 68022. This PCR covers a narrower municipal utility-letter service. Exclude utility provision, meter reading, calculation and creation of billed content, electronic billing, standalone document processing, separately performed printing, and independently supplied courier services. Separate an integrated print, mail or electronic billing contract into actual service stages using delivery and resource records. Corona's FY2025 staff report documents InfoSend's combined print and mailing service since 2004, and Santa Ana's 2008 amendment distinguishes physical print and mail from electronic bill presentment and payment. These records corroborate activity separation. They supply no standalone inventory or accepted cohort. [Sources: `unsd-cpc3-mailing-notes`, `corona-infosend-2024`, `santa-ana-infosend-2008`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.mailing-services |
| classification_refs | CPC 3.0 85934, narrower association |
| covered_products | External physical preparation and verified postal handoff for one identifiable bulk cohort of preprinted municipal utility letters |
| excluded_products | Utility supply and billed data, document creation and processing, printing, non-letter formats, digital statements, independent courier work, monetary postage and postal network operations after handoff |
| representative_product | A completed bulk municipal water or sewer bill mailing cohort prepared from city-printed bills by an external provider |
| production_route | Receipt of preprinted bill sets, actual preparation and quality checks, reconciliation, and verified postal handoff |
| market_state | Completed mailing preparation service with one accepted and traceable commercial letter-mail cohort |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Prepare a segregated physical municipal utility-letter cohort and hand it into the postal operator's custody |
| How much | One verified accepted cohort with an exact positive count N of accepted physical pieces |
| How well | Meet declared client and postal preparation criteria, reconcile piece counts and documented exceptions, and verify transfer and acceptance at the identified postal entry point |
| How long or cycle | From receipt of already printed bill sets at the provider's preparation boundary to the recorded postal acceptance and physical handoff closing that cohort |
| reference_flow_link | `accepted_mailing_cohort` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted bulk municipal utility-letter preparation and handoff cohort |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Supplying municipality and preparation provider; preparation site and production window; anonymous linked job and postal acceptance keys; exact N and accepted composition; physical format and weight band; sheets and authorized insert specification; envelope specification; postal class and preparation route; entry point and acceptance time; submission and release records plus handoff evidence; exception and rework disposition |

One cohort represents the accepted subset of a single client's job with one declared physical composition, postal class and preparation route, closed at one entry event. Split different compositions, classes, preparation routes or acceptance events. Count accepted envelopes as physical pieces. If one envelope contains several bills, declare that composition and count the envelope once. A co-mingled entry is eligible only when segregated job records assign accepted piece counts unambiguously and reconcile co-mingled totals to the operator record. Keep held, suppressed, damaged, rerouted, duplicate and unresolved pieces out of N. Charge preparation losses and rework to the job that caused them. For a corrected resubmission, count each physical correspondence obligation once at actual qualifying acceptance. Keep distinct replacements required after postal handoff outside this cohort. [Sources: `usps-dmm203`, `usps-dmm236`, `indio-infosend-2025`]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_accepted_cohort` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one completed service output per verified cohort. Record N separately as accepted physical pieces and retain the exact composition. |
| `match_resource_basis` | inventory exchanges | Property of each measured exchange | Declared row unit | Use one accepted cohort as the denominator for every attributable exchange. Preserve counts, measured masses, electricity and fuel in their physical units and link each quantity to the same cohort. |
| `verify_count_and_mass` | material records | Mass and declared material count | kg and Item(s) | Determine net material mass by weighing or by multiplying each verified material count by a representative measured unit mass of the same stock and configuration. Record scales, sampling and tare. |
| `exclude_monetary_basis` | postage, invoices and inventory | Financial control fields | Currency where applicable | Use postage statements and invoices for reconciliation. Record actual physical flows, separately from tariffs, pass-through postage and billing values. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Received, already printed municipal utility bill sets with a reconciled job manifest and the client's letter preparation specifications |
| starting_condition_role | foreground_start |
| product_classification_scope | A defined bulk municipal utility-letter preparation and handoff service within CPC 3.0 85934 |
| recursive_input_rule | Treat any purchased preparation supporting the same cohort as a verified input stage once. Subdivide its foreground exchanges or link the provider inventory, with exclusive coverage for each stage. |
| upstream_dataset_requirement | Link preparation materials, actual energy, waste handling, equipment use and attributable provider handoff transport to datasets of matching technology, geography, period and scope. Record customer-supplied printed stocks as a separate starting-condition interface. |
| disclosure | Declare ownership of printed material and other stocks, participating sites, postal entry and custody cutoff, equipment and carrier responsibilities, allocation pools, rejected pieces and exclusions |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_received_material` | incoming bill sets and inserts | Begin at documented receipt by the preparation provider. Record physical intake of preprinted bills and any inserts for reconciliation. Hold upstream creation and printing of these stocks outside the standalone preparation inventory. Link their upstream supply separately when assembling a wider mail system and count it once. Include material production for envelopes, tags, straps and other consumables used in preparation, irrespective of who supplies them. | garden-grove-roper-2016, unsd-cpc3-mailing-notes |
| `boundary_preparation` | preparation provider | Include actual receiving, staging, setup, folding, insertion, sealing, addressing or marking, presorting or traying, inspection, spoilage, secure waste handling and correction. Include operational electricity, material supplies, applicable facility loads and attributable use of machines and reusable handling assets. Include preparation-related address and presort work serving the physical letter job. Keep separate digital statement processing and separately supplied utility content outside the boundary. | garden-grove-roper-2016, unsd-cpc3-mailing-notes, usps-dmm203 |
| `boundary_postal_entry` | provider handoff | Include handling and any in-scope movement operated by the preparation provider up to verified physical transfer and acceptance at the declared entry point. A postal acceptance unit at the provider site qualifies with evidence of the actual custody transfer. Exclude standalone courier legs and subsequent postal sorting, transport, delivery, undeliverable return and recipient disposal. Where the route relies on a separately procured movement for entry, record it as an excluded interface and document the custody chain to acceptance. | unsd-cpc3-mailing-notes, garden-grove-roper-2016, usps-dmm236 |
| `boundary_resource_screen` | equipment, logistics and facilities | Screen actual energy sources, address-label stock and adhesive, meter or address-marking ink, machinery and trays, maintenance parts, water, HVAC and refrigerant, provider vehicle fuels and emissions, and waste treatment for material exchanges. Add an atomic row for each material exchange used. Assign reusable equipment burdens by their measured service shares and record loss treatment once. Disclose missing coverage and support any claimed absence. Keep paper recycling credits subject to the selected study method and defensible material data. | jrc-ilcd-allocation |

## 6. Process Inventory Structure

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `mail_preparation` | Municipal utility-letter preparation and postal handoff | required | One independently attributable accepted bulk cohort | Receipt, preparation and quality control, corrections, provider-operated staging and handoff through postal acceptance | `accepted_mailing_cohort` |

### Process: Municipal utility-letter preparation and postal handoff (`mail_preparation`)

#### Inputs

##### Product flows

###### Received bill paper (`preprinted_bill_stock`)

Record net mass physically received for the job, including subsequent rejects. Track unused returned stock by disposition. This is a starting-condition record with separate upstream ownership.

- Selected flow: Preprinted utility bill sheet
- Flow property / unit: Mass / kg
- Amount rule: Verified net received bill sheet kg from cp_client_stock.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_client_stock`
- Sources: `garden-grove-roper-2016`

###### Received bill insert (`authorized_bill_insert`)

Record net mass of the authorized client-supplied paper insert when used. Keep its supply boundary and count separate from the bill sheets.

- Selected flow: Preprinted paper billing insert
- Flow property / unit: Mass / kg
- Amount rule: Verified net received insert kg from cp_client_stock where applicable.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_client_stock`
- Sources: `garden-grove-roper-2016`, `indio-infosend-2025`

###### Envelope stock consumed (`mail_envelope`)

Record net stock issued less intact returns. Include envelopes spoiled or consumed in rework. Specify the actual construction and measured unit mass.

- Selected flow: Paper mailing envelope
- Flow property / unit: Mass / kg
- Amount rule: Net issued envelope kg from cp_preparation_material.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_preparation_material`
- Sources: `usps-dmm203`

###### Tray tag stock consumed (`tray_tag`)

Where paper tray tags are used, count consumed tags, including replacements, and weigh matching stock.

- Selected flow: Paper postal tray tag
- Flow property / unit: Mass / kg
- Amount rule: Measured consumed paper tag kg from cp_preparation_material where applicable.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_preparation_material`
- Sources: `usps-dmm203`

###### Tray strap stock consumed (`tray_strapping`)

Where this polymer is confirmed and used, weigh consumed material or determine it from measured length and mass per unit length. Record a different actual strap material as its own exchange.

- Selected flow: Polypropylene tray strapping
- Flow property / unit: Mass / kg
- Amount rule: Measured consumed strap kg from cp_preparation_material where applicable.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_preparation_material`
- Sources: `usps-dmm203`

###### Electricity used in preparation (`preparation_electricity`)

Capture the applicable supply and meter interval. Include the cohort's traced shares of preparation, setup, standby, rework and facility loads. Preserve the supply geography and voltage.

- Selected flow: Electricity delivered to preparation facility
- Flow property / unit: Energy / kWh
- Amount rule: Measured attributable kWh from cp_electricity.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_electricity`
- Sources: `jrc-ilcd-allocation`

###### Inserter use (`inserter_machine_use`)

When an inserter is used, record attributed machine hours for equipment production and maintenance allocation. Keep its operating electricity in the electricity row and prevent overlap with any supplier equipment inventory.

- Selected flow: Envelope inserting machine operation
- Flow property / unit: Operating time / h
- Amount rule: Verified attributable operating hours from cp_equipment where applicable.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_equipment`
- Sources: `jrc-ilcd-allocation`

###### Diesel for provider handoff (`handoff_diesel`)

Record actual fuel attributable to provider-operated transfer before postal acceptance when a diesel vehicle was used. Add combustion emissions using the measured fuel and a documented in-scope factor or verified vehicle inventory. Record other fuels or electric charging separately where applicable.

- Selected flow: Road diesel fuel
- Flow property / unit: Volume / L
- Amount rule: Attributable litres of actual diesel use from cp_handoff_vehicle where applicable.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_handoff_vehicle`
- Sources: `usps-dmm236`

#### Outputs

##### Product flows

###### Accepted preparation and handoff service (`accepted_mailing_cohort`)

Record 1 Item(s) for one accepted cohort and preserve its exact accepted physical piece count N and composition.

- Selected flow: Accepted bulk municipal utility-letter preparation and handoff cohort
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_accepted_cohort`
- Sources: `usps-dmm203`, `usps-dmm236`, `indio-infosend-2025`

##### Waste flows

###### Bill paper rejected in preparation (`rejected_bill_paper`)

Weigh the segregated rejected bill paper and retain evidence of confidential destruction or other treatment. Count each waste consignment once. Where necessary, represent the actual separately identified mixed waste instead of duplicating its components.

- Selected flow: Discarded utility bill sheet paper
- Flow property / unit: Mass / kg
- Amount rule: Verified net kg of segregated bill paper via cp_preparation_waste.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_preparation_waste`
- Sources: `indio-infosend-2025`

###### Envelope stock rejected in preparation (`rejected_envelope_stock`)

Weigh the segregated rejected envelope stock and record its actual treatment. For an inseparable mixed reject, account for the actual mixed stream once rather than retaining both component masses as waste outputs.

- Selected flow: Discarded paper envelope stock
- Flow property / unit: Mass / kg
- Amount rule: Verified net kg of segregated envelope stock via cp_preparation_waste.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_preparation_waste`
- Sources: `indio-infosend-2025`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_meter_first` | mixed lines, modes and jobs | Separate resources directly by job, machine, stage and site where possible. For a measured shared pool, use contemporaneous, causal activity across every served job, including out-of-scope jobs. For machine electricity, use metered line cycles or operating and idle minutes weighted by measured power state. Use documented served area and occupied time for facility loads only where they represent actual use. Allocate provider handoff movement using trip records and occupied tray capacity and route segments where they explain fuel sharing. | jrc-ilcd-allocation |
| `allocation_rework_and_assets` | losses, rework and shared equipment | Assign setups, misfeeds, damaged rejects and rework to the job that caused them. If one job splits into eligible cohorts, assign traced resources to each and allocate residuals using measured causal activity. Cover startup and idle resources in the pool and keep the allocated shares consistent with the measured total. Allocate owned equipment production and maintenance over documented service life and attributable operating hours, and reusable trays over verified uses. Preserve an unresolved state if records cannot separate unrelated routes or if a material shared pool lacks a defensible driver. | jrc-ilcd-allocation, usps-dmm236 |
| `allocation_waste_and_failed_jobs` | non-output material and zero-acceptance jobs | Record reject treatment using actual disposition and the study's documented recycling approach. Finished letters are the physical carrier of the service and generate one service output for the accepted cohort. Where a comparable job fails completely, retain its loads in the same route-period pool if that pool represents routine failures across the assessed population and explicitly disclose the attribution. Otherwise retain its loads as an unassigned failure with no reference output and report the consequential coverage gap. | jrc-ilcd-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_accepted_cohort` | `mail_preparation` | `accepted_mailing_cohort` | job, client acceptance and postal entry | anonymous job and entry keys, format, weight band, bill sheets, insert and envelope specification, accepted sublot assignment, postal class, route, first submission, corrected release, provider release counts, acceptance count and time, entry point, custody evidence, exception statuses | Join production and quality logs to the applicable postal acceptance statement, receipt or electronic entry record and actual custody evidence. Validate the accepted configuration with job instructions. Retain only redacted audit evidence. | Item(s) | every cohort | from receipt through final acceptance or recorded exception | preparation site and postal entry point | per reference flow, count one verified accepted cohort and separately preserve N | redacted signed or auditable client/job close-out, operator acceptance evidence and custody transfer linked to the same job |
| `cp_client_stock` | `mail_preparation` | preprinted bill sheet and insert interfaces | client receipt and intake | separate sheet and insert stock identifiers, quantities, configuration, weights, takebacks, rejects | Reconcile client packing lists with issue, rework and disposition logs. Weigh net stock directly or record a sample mass using calibrated equipment. | kg | every issue, return and reject event | same job from intake through final dispositions | preparation receiving and work area | per reference flow | redacted receipt reconciled to stock, sampling and weight records |
| `cp_preparation_material` | `mail_preparation` | envelope, paper tray tag and polypropylene tray strap | stock issue and returns | material identity, lot, issued and returned count or length, matching unit mass, tare, loss and rework | Match inventory moves and machine consumption to the job. Weigh each material separately or measure count or length with a representative measured unit mass. | kg | each stock event | setup through last rework and closure | preparation lines and handoff staging | per reference flow | stock ledger, scale check, technical material specification and disposition reconciliation |
| `cp_electricity` | `mail_preparation` | `preparation_electricity` | submeters, cycle and facility logs | metered gross and attributable loads, readings, timestamps, kWh, supply, machine states, observed load, pool members and drivers | Read lines and site meters over the same resource interval. Reconcile shared quantities to metered totals after basis-consistent allocation. Use measured power with recorded duration only for matching equipment states. | kWh | each job or resource interval | setup through last rework, including attributable standby | serving site, lines and facilities | per reference flow | time-stamped meter data, process-state records, supply and reconciliation evidence |
| `cp_equipment` | `mail_preparation` | `inserter_machine_use` | asset and operation records | equipment type, active hours, service life, cumulative comparable hours, maintenance parts and provider dataset coverage | Check asset register and service records against job runtime. Establish verified service life and review equipment and maintenance scope of linked dataset. | h | each job, with asset records reviewed per reporting period | job plus documented asset lifetime for allocation | equipment and its actual serving lines | per reference flow | current asset records, runtime log and ownership and scope check |
| `cp_handoff_vehicle` | `mail_preparation` | `handoff_diesel` | provider trip and fuel records | vehicle and fuel, start and stop custody points, route segments, distance, actual fuel, loading and tray occupancy, empty running | Read matched fuel/vehicle and dispatch records up to handoff. Allocate shared loads using actual route and occupancy. Screen outsourced courier and postal operations separately. | L | each in-scope trip | provider-operated movement through custody transfer | participating vehicle and route | per reference flow | provider custody assignment, linked fuel/trip records and entry evidence |
| `cp_preparation_waste` | `mail_preparation` | rejected bill paper and envelope waste | reject, segregation and treatment records | cause, distinct waste stream, job key, net mass, mixed status, disposition, treatment and receiving confirmation | Weigh each distinct stream and reconcile with reject logs and treatment evidence. Protect document confidentiality; record treatment scope and any shared waste allocation. | kg | each scrap event or verified treatment consignment | preparation, rework and assigned treatment | preparation provider and actual treatment operator | per reference flow | scale and collection records plus redacted destruction certificate or treatment confirmation |

Indio's 4 June 2025 agenda packet, item 11.4, p. 124, sections D.4–5 and E.1–2, describes prospective handling of several bills in one envelope, acknowledgment, daily production and release reports, and postage receipts. It provides evidence of what an audit trail can contain. Require the producing job's actual records and link provider release to operator acceptance and physical transfer. Verify current postal requirements for the route and effective date using the applicable DMM. [Sources: `indio-infosend-2025`, `usps-dmm203`, `usps-dmm236`]

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `reconcile_accepted_pieces` | physical letters and reference cohort | Establish N from the accepted, uniquely assigned piece records. Reconcile each processing attempt to accepted pieces, pending or held pieces, rejects, alternate routes and duplicates as disjoint final attempt statuses. Link corrections to original attempts and reconcile valid accepted allocations summed across jobs to the actual handoff total. Count 1 qualifying cohort only when N is positive and actual acceptance and custody transfer are verified. | `cp_accepted_cohort`; `cp_client_stock`; `cp_preparation_waste` | exact N, composition and one service output | usps-dmm203, usps-dmm236, indio-infosend-2025 |
| `net_material_inventory` | materials and rejects | For each material retain measured net mass or multiply reconciled count or length by representative measured mass per unit. Reconcile received or issued material to finished piece contents, waste, residuals and intact returns. Separate measured spreads and reconcile significant discrepancies. | `cp_client_stock`; `cp_preparation_material`; `cp_preparation_waste` | net material and reject kg per reference flow | |
| `shared_inventory` | shared electricity, equipment and transport pools | Multiply each measured shared exchange total by the job's observed driver divided by the sum of drivers over all outputs served by that pool. Add separately metered quantities once. Document zero or unavailable pool drivers and withhold any materially incomplete result. | `cp_electricity`; `cp_equipment`; `cp_handoff_vehicle` | attributed exchange amount in its original unit per reference flow | jrc-ilcd-allocation |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_handoff` | accepted output | Reconcile a single homogeneous cohort against both provider job release and actual postal operator acceptance and custody transfer. A pending statement, rate estimate, digital acknowledgment or invoice alone is insufficient. | matched redacted client or production, postal acceptance and physical entry records |
| `dq_resource_trace` | energy, materials, assets and transport | Verify units, measurement periods, materials and applicable records for the declared route. Trace material losses, shared equipment, standby, rework and in-scope provider transport. | meter and calibration records, stock movements, asset and trip ledgers, measured allocation drivers and supplier scope |
| `dq_privacy` | all data and evidence | Expose only aggregate piece counts and pseudonymous job and reconciliation keys. Keep customer names, addresses, account and meter identifiers, bill images and unredacted postal files outside the dataset. | redacted sample and evidence access controls |
| `dq_no_defaults` | quantities and data gaps | Disclose actual data coverage, uncertainty, unresolved flows and significant deviations. Collect foreground resource quantities and derive any proposed ranges from scope-matched measurements. No generic volume or postage figure establishes a physical quantity, coefficient or range for this method. | measurement notes, coverage and applicability review |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_cohort` | reference flow | Require exact positive integer N, actual uniform composition and a single attributable acceptance event. Match client assignment, postal route and custody evidence. Require a reportable reconciliation and reason for every exception, with rejected and repeated attempts excluded from the output count. | usps-dmm203, usps-dmm236, indio-infosend-2025 |
| `validate_boundary` | foreground and linked inventory | Trace preprinted client stock as a starting interface. Verify the boundary from receipt to actual postal handoff, the use of real physical flows, and the coverage of losses and rework. Screen duplicate coverage across input materials, printing, energy, equipment, waste and carrier legs. Confirm that standalone courier and postal distribution and monetary charges are outside the preparation inventory. | garden-grove-roper-2016, unsd-cpc3-mailing-notes, usps-dmm236 |
| `validate_allocations` | shared pools | Require nonoverlapping measured pools and causal drivers covering all served activity. Reconcile assigned totals to the measured resources. Flag unresolved route separation, zero drivers, unassigned material losses and missing resource evidence before claiming a complete route-specific inventory. | jrc-ilcd-allocation |
| `validate_disclosure` | foreground package | Retain exact N, unit, period, material composition and identity status, supporting records, limitations and documented non-applicability. Release anonymized evidence only and require verified exchange identities before using the inventory as a linked dataset. | |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Background-linked unit process for the external physical preparation and handoff of one accepted bulk municipal utility-letter cohort |
| downstream_use | Component of a broader postal or municipal communication study, with distinct upstream bill printing and downstream postal service inventories |
| allowed_use | Route-specific modelling of matched client/provider preparation conditions, exact cohort composition and documented postal entry |
| excluded_use | All CPC 85934 work, postal delivery or courier estimates, printing and electronic billing footprints, and comparison of unequivalent cohort compositions |
| required_metadata | Preparation provider and site, anonymous job and entry references, exact N, composition and applicable postal class, process and acceptance period, entry method and scope, ownership interfaces and asset allocation |
| required_quality_disclosure | Reconciliation completeness, measurement coverage, waste treatment, shared pool drivers, technology/geography/period, uncertainties, gaps and confidential evidence handling |
| update_trigger | A change in material configuration, process route, ownership or custody boundary, postal preparation requirements, resource data quality, or material allocation conditions |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-mailing-notes | official_guidance | [UNSD CPC 3.0 explanatory notes, 30 June 2025, p. 458, subclass 85934](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=458) | Definition and courier exclusion; no evidence of individual jobs or inventories |
| garden-grove-roper-2016 | official_guidance | [City of Garden Grove, 22 March 2016, agenda item 4.c, Background and Discussion](https://gardengrove.novusagenda.com/AgendaPublic/CoverSheet.aspx?ItemID=311&MeetingID=36) | Client retrospective on prep and mailing from locally preprinted bills before July 2014; distinguish subsequent emergency and proposed integrated routes |
| corona-infosend-2024 | official_guidance | [City of Corona, Report 24-0381, FY2025 renewals, printed 30 May 2024, p. 9, action g(ii)](https://pub-corona.escribemeetings.com/filestream.ashx?documentid=17723#page=9) | Corroboration of actual combined printing and mailing service since 2004; no separated foreground activity or accepted batch |
| santa-ana-infosend-2008 | official_guidance | [City of Santa Ana and InfoSend, First Amendment to Agreement A-2007-050, 27 March 2008, recital A](https://publicdocs.santa-ana.org/WebLink/DocView.aspx?dbid=1&id=47477&repo=Clerk) | Contract distinction between physical print-mail and electronic bill presentment and payment; no standalone preparation inventory |
| indio-infosend-2025 | official_guidance | [City of Indio and Indio Water Authority, 4 June 2025 agenda packet, item 11.4, p. 124, sections D.4–5 and E.1–2](https://indio.civicweb.net/document/184084/City%20Council%20_%20Indio%20Water%20Authority%20-%2004%20Jun%202.pdf?handle=3ECA4A7D30C34A1C87D22AD4A0071856#page=124) | Prospective multiple bills per envelope, receipt, production, suppressions, inserts and USPS release evidence; no observed Roper cohort or actual inventory |
| usps-dmm203 | standard | [USPS Domestic Mail Manual 203, sections 1.0 to 3.0 and 5.0](https://pe.usps.com/text/dmm300/203.htm) | Commercial-mail documentation, identity links, applicable counts and tray preparation; verify applicable edition and route |
| usps-dmm236 | standard | [USPS Domestic Mail Manual 236, sections 1.0 to 2.0](https://pe.usps.com/text/dmm300/236.htm) | First-Class letter-mail entry, verification and correction on applicable routes; no claim about the historical Roper class |
| jrc-ilcd-allocation | handbook | [European Commission JRC, ILCD Handbook General Guide to LCA, 2010, §§7.9.2 and 7.9.3.2](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | Principles for subdivision and physical-causality allocation; the actual drivers and coefficients require foreground records |
