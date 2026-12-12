---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-physical-sciences
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Ground-based astronomical photometric reference-data R&D services

## 1. Scope and Applicability

This PCR covers an externally authorized research work package delivered by a research provider to a commissioning or funding organization. The work develops or substantively revises ground-based optical photometric reference data for a defined set of stellar fields or targets and a declared photometric system. The service includes scientific design, new observations or traceable reduction of archived observations, calibration or standardization, verification, and delivery of one accepted, versioned data package. Research must resolve a stated scientific uncertainty about the reference data, such as the transfer of a standard across instruments or the reproducibility of magnitudes and colors for a proposed set of standards. CPC 3.0 81116 includes astronomical sciences and other physical sciences. This PCR covers a narrower astronomical research service. [Sources: `unsd-cpc3-physical-sciences`, `nasa-nagw2911`, `landolt-equatorial-1992`]

NASA Grant NAGW-2911 supported Arlo U. Landolt's research at Louisiana State University. The grant report identifies completed analysis of equatorial photoelectric observations from Cerro Tololo Inter-American Observatory (CTIO) and the resulting publication and distribution of the tabular data. The article identifies the CTIO 1.5 m observing program from September 1977 to February 1991 and the LSU computing center where the data were reduced. It reports 526 equatorial stars studied, including a 298-star standard subset. Table 2 gives magnitudes, color indices, observation counts and errors for the studied stars. The completed equatorial data product is the evidence case for this PCR. These historical observations, star counts and photometric results establish provenance and workload context. Each actual inventory requires its own authorized activity window, resource records and separate acceptance evidence for the delivered version. [Sources: `nasa-nagw2911`, `landolt-equatorial-1992`]

The same grant report distinguishes the separately published Baldwin–Stone results from ongoing faint CCD work at CTIO and Las Campanas Observatory and from Kitt Peak work. The separate Baldwin–Stone paper documents broadband measurements of southern hemisphere spectrophotometric standards at the CTIO 1.5 m telescope. The Kitt Peak Hubble Space Telescope (HST) standards manuscript remained unfinished even though HST staff had received nearly final magnitudes and color indices. Observations for the +45° declination program had begun. The grant supplied 10% of the requested funds. Do not use that funding share, the full observing history, or parallel workstreams to assign environmental burdens to the equatorial package. Exclude routine application of established calibration procedures, routine observatory operation for other programs, standalone telescope or detector manufacture, purely archival dissemination, and spacecraft operations. [Sources: `unsd-cpc3-physical-sciences`, `nasa-nagw2911`, `landolt-equatorial-1992`, `landolt-baldwin-stone-1992`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-physical-sciences |
| classification_refs | CPC 3.0 81116, narrower |
| covered_products | Externally authorized ground-based optical astronomical photometric reference-data research that delivers one separately accepted calibration or standardization package |
| excluded_products | Other physical-science R&D, routine calibration, unprocessed observation supply, standalone archives, unrelated observatory operation, astronomical hardware manufacture and spacecraft operations |
| representative_product | Accepted versioned stellar photometric reference data with its calibration, provenance and verification documentation |
| production_route | Authorize research scope → acquire or retrieve observations → reduce and standardize → verify results and uncertainty → deliver the package and record acceptance |
| market_state | Completed research service with an identifiable package version and recorded acceptance by the recipient |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete one ground-based optical photometric reference-data research work package and deliver the data with its calibration, provenance and verification documentation |
| How much | One accepted package for one authorized scope, stellar target or field set, photometric system and declared delivery milestone |
| How well | The delivered version meets the agreed field and passband coverage and verification criteria. Identifiable data and method records document the reference system, calibration results, uncertainty and limitations. |
| How long or cycle | From the recorded start of attributable design, acquisition or archive retrieval through verification, delivery and documented acceptance of the version. Record prior observation vintages separately from actual project activity dates. |
| reference_flow_link | `accepted_reference_data` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted ground-based astronomical photometric reference-data R&D service package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | authorization and package identifiers; provider and recipient roles; stellar fields or targets; photometric system and passbands; instrument configurations and sites; new observation or archival reprocessing route; data lineage and observation dates; declared coverage and verification criteria; actual outcome and uncertainty; activity window and delivery milestone; accepted version and acceptance evidence; upstream and shared resource coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `package_count` | accepted_reference_data | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count the eligible scope and milestone once using cp_acceptance. A table, file, star, passband, publication, viewing request, data copy, or correction before acceptance does not produce another package. |
| `resource_basis` | telescope_grid_electricity, reduction_grid_electricity, purchased_observing_time, hosted_reduction_compute | Energy or service duration by exchange | kWh or h by exchange | Preserve measured site electricity and supplier service duration as separate quantities. Derive electricity from logged duration only with measured power for the same equipment, state and time boundary. Exposure time, nights booked, CPU time and service hours are distinct records and must not substitute for one another. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented commissioning or grant authorization for a defined research question, study targets and photometric system, with criteria for acceptance of the work package |
| starting_condition_role | foreground_start |
| product_classification_scope | Research to develop or substantively revise ground-based optical photometric reference data through documented delivery and acceptance |
| recursive_input_rule | Record archive versions, prior standards and their source dates as inputs to scientific provenance. Quantify current retrieval and reprocessing. Carry a prior research inventory only where an attributable observation campaign or separately supplied research input is evidenced, the allocation basis is supported and the same inventory is absent elsewhere. Disclose and review unquantified material upstream burdens. Do not restart the full historical research or duplicate the archived campaign in the current foreground. |
| upstream_dataset_requirement | Match electricity supply, observatory and computing service inventories, equipment and travel to the actual physical boundary, location, technology, interval and reference basis. Reconcile supplier and directly modelled components before combining them. |
| disclosure | Declare the research purpose, recipient, project dates, prior observation vintages, included sites and processing routes, accepted version, resource coverage, omissions, unresolved quantities and allocation uncertainty. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_acquisition` | photometric_research | Include authorized design, instrument setup and target and calibration observations attributable to this package. Retain observing logs by site, instrument, configuration and actual operating state. Include attributable setup, monitoring and failed or weather-limited blocks when they consumed resources for the work. For archive reuse, capture the source version and dates and record actual retrieval and processing separately from historical acquisition. | `nasa-nagw2911` `landolt-equatorial-1992` `ghgp-product-standard` |
| `boundary_reduction` | photometric_research | Include attributable reduction and transformation, reference-standard selection or cross-check, repeat analysis, uncertainty review, integration, and initial delivery and verification of the accepted version. Trace results to the observed or retrieved records and corresponding calibration computation. Exclude downstream use by other researchers, general archive operation after the gate and separately authorized follow-on packages. | `nasa-nagw2911` `landolt-equatorial-1992` `itu-ict-lca-2024` |
| `boundary_screen` | photometric_research | Screen the actual observatory, computing, storage, data movement and field logistics, including directly attributable recipient work needed for the handoff. Screen shared telescope, detector and computing hardware and other facility infrastructure for material attributable production and maintenance contributions. Record each additional material exchange separately, such as diesel for a backup generator or fossil carbon dioxide from its onsite combustion, using the correct flow type and compartment. Reconcile all covered components against supplier inventories. Record and justify any omission. | `ghgp-product-standard` `itu-ict-lca-2024` |

## 6. Process Inventory Structure

Capture design, new observation or archive retrieval, reduction, verification and delivery through the activity ledger for one service. Record resources at the actual site and stage. The observations, working tables and draft calibration files are intermediate records of this process. Screen the selected route for other material product, waste and elementary exchanges before completing its inventory.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| photometric_research | Produce, verify and deliver photometric reference data | required | One authorized and accepted research package with new ground-based observations or traceable reduction of archive observations | foreground_service | accepted_reference_data |

### Process: Produce, verify and deliver photometric reference data (`photometric_research`)

#### Inputs

##### Product flows

###### Observatory grid electricity (`telescope_grid_electricity`)

Use for grid electricity serving the telescope, detector and materially attributable observatory loads when modelled with site records. Remove any loads already covered by a purchased observing inventory.

- Selected flow: Grid electricity delivered to the observatory
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered electricity from cp_observatory_power.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_observatory_power`
- Sources: `ghgp-product-standard` `landolt-equatorial-1992`

###### Purchased observatory observing time (`purchased_observing_time`)

Use for an externally supplied ground-based optical observing service when the upstream inventory documents one delivered instrument-hour and what it covers. Include setup or unsuccessful blocks only as covered and evidenced. Reconcile any uncovered material resources separately.

- Selected flow: Ground-based optical telescope observing service
- Flow property / unit: Service duration / h
- Amount rule: Attributable delivered instrument hours from cp_supplier_observing.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier_observing`
- Sources: `landolt-equatorial-1992` `ghgp-product-standard`

###### Local computing grid electricity (`reduction_grid_electricity`)

Use for electricity delivered to the local computing used for acquisition support, reduction, checking and initial handoff when separately modelled. Assign the appropriate share of metered common loads when evidence supports it.

- Selected flow: Grid electricity delivered to the local computing site
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured or power-derived electricity from cp_local_compute.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_local_compute`
- Sources: `landolt-equatorial-1992` `itu-ict-lca-2024`

###### Hosted reduction compute (`hosted_reduction_compute`)

Use when an external supplier runs reduction workloads and documents the inventory per hour for the actual compute instance type. Add distinct supplier exchanges for other material services such as temporary storage when separate from that coverage.

- Selected flow: Hosted computing instance service for photometric data reduction
- Flow property / unit: Instance service duration / h
- Amount rule: Attributable instance hours matched to supplier coverage from cp_hosted_compute.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hosted_compute`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Local workstation manufacturing share (`workstation_share`)

Use for a local workstation when its manufacturing contribution is material under the declared boundary and is outside the covered supplier inventory. Assess other relevant hardware, including any server and detector, as separately identified exchanges. Count workstation use electricity separately.

- Selected flow: Scientific data processing workstation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable share of the workstation manufacturing inventory from cp_workstation.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_workstation`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Air travel for on-site work (`observatory_air_travel`)

Use for actual passenger flight legs attributable to on-site research when the upstream dataset supports the route class and passenger-distance basis. Record other material transport modes as their own exchanges.

- Selected flow: Passenger air transport service
- Flow property / unit: Passenger transport performance / passenger-km
- Amount rule: Attributable passenger distance from cp_travel.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_travel`
- Sources: `ghgp-product-standard`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted photometric reference-data research package (`accepted_reference_data`)

Link the approved authorization and agreed acceptance milestone to the delivered dataset version, its calibration and uncertainty documentation and the recipient's recorded acceptance.

- Selected flow: Accepted ground-based astronomical photometric reference-data R&D service package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_acceptance`
- Sources: `nasa-nagw2911` `landolt-equatorial-1992`

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `separate_research_work` | photometric_research | Subdivide observations, projects, computing jobs and trips using actual work IDs and records. Assign direct activity once. Separate historical acquisition, currently authorized activity and work for other users or research outputs. Assign shared loads only to documented users and reconcile their shares and any excluded activity to the measured resource total. A grant's share of proposed funding is not an allocation driver. | `nasa-nagw2911` `ghgp-product-standard` |
| `physical_drivers` | telescope_grid_electricity, reduction_grid_electricity, purchased_observing_time, hosted_reduction_compute, workstation_share, observatory_air_travel | Use a physical driver for the same resource, operating state and interval, such as metered energy or documented instrument block duration for a reasonably uniform observed load. Use metered power by state where loads differ. For computing, match the actual node or device metric and cover common loads once. For hardware production use attributable service use divided by evidenced total lifetime use for that asset. Treat unknown material shares as unresolved. | `ghgp-product-standard` `itu-ict-lca-2024` |
| `single_package` | accepted_reference_data | Treat the calibration report, documentation, catalog tables and mirrors of one accepted version as parts or copies of one package. Separate other independently authorized and accepted packages, then subdivide their work or document the physical driver for any shared processes. Reconcile revisions and corrections against the original package key and count a distinct output only for an independently authorized scope and milestone. | `nasa-nagw2911` `landolt-equatorial-1992` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_acceptance | photometric_research | accepted_reference_data | Scope authorization, activity ledger, calibration and acceptance records | project and milestone key, roles, scientific objective, fields, passbands and standards, instrument/site, observation and processing dates, source versions, planned criteria, actual verification and uncertainties, delivered version and checksum, acceptance authority and date, cutoff | Reconcile the authorized scope and milestone to the work logs, source provenance, verification and versioned delivery. Verify acceptance by the designated recipient or formally delegated authority. | Item(s) | each milestone and delivery version | actual work from authorization through acceptance | all attributable research and handoff sites | per declared reference flow | traceable scope and release ledger, acceptance evidence and version locator |
| cp_observatory_power | photometric_research | telescope_grid_electricity | Instrument and observatory logs and meter/utility records | site, source and voltage, instrument ID, operating state, start/end, delivered kWh or measured power by state, project use and total use in interval, meter boundaries | Match measured loads or measured power by state and logged duration to actual observing and setup blocks. Reconcile metered overhead, outage, shared use and supplier coverage. | kWh | each block and meter interval | actual attributed observatory service dates | each covered observatory and supply boundary | per declared reference flow | time and meter agreement, supply evidence and non-overlapping inventory |
| cp_supplier_observing | photometric_research | purchased_observing_time | Provider operation log and unit inventory | site, instrument, configuration, scheduled and actual time, actual project time, activity status, declared supplier inventory unit and included resources | Match recorded actual instrument-hours to the supplier boundary. Identify covered unsuccessful blocks and any additional uncovered flows. | h | each supplied block | actual service intervals | supplier observatory and instrument | per declared reference flow | log and supplier unit reconciliation, coverage statement |
| cp_local_compute | photometric_research | reduction_grid_electricity | Meter and scientific computing job or device-use logs | site, node or device, power/states, measured kWh or power and runtime, task ID, shared load and total-driver records, meter boundary | Match attributable jobs and measured energy or measured operating power and runtime. Separate hardware loads from overhead or storage where metered separately. Reconcile all metering boundaries and overlap. | kWh | each job or session and meter interval | retrieval, reduction, verification and handoff work | each local computing site | per declared reference flow | meter and job reconciliation, supply match, measured power and uncertainty |
| cp_hosted_compute | photometric_research | hosted_reduction_compute | Hosted jobs, usage export and supplier inventory | region, instance type, task key, actual service duration, covered resources, common-load base, separate storage and transfer coverage | Reconcile actual instance usage with the supplier inventory for the same technology, region and period. Count covered supplier components once. | h | each job and supplier interval | retrieved, reduced and verified product through initial delivery | actual provider region and resource type | per declared reference flow | supplier boundary, hours and segregated component records |
| cp_workstation | photometric_research | workstation_share | Asset register, use log and manufacturing inventory | asset model, project use, actual or justified expected lifetime use, manufacture inventory boundary, uncertainty | Match the actual workstation and measure its project use on the same basis as total lifetime use. Reconcile asset and supplier inventory boundaries. | Item(s) | each asset and use interval | actual attributable project use | local user and equipment sites | per declared reference flow | asset and activity records, documented lifetime denominator and manufacture-only coverage |
| cp_travel | photometric_research | observatory_air_travel | Itinerary, actually flown legs and field activity ledger | leg and route, actual distance and travel class, included travelers, attributable purpose and shared itinerary record | Match legs taken to the work package, document any shared journeys, and reconcile actual travel and mode-specific coverage. | passenger-km | each flown leg | activity window for attributable field work | actual flight routes | per declared reference flow | travel and work records with matching unit and itinerary allocation |

### Calculation Rules

| rule_id | applies_to | formula_or_rule | inputs | output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_accepted_packages` | accepted_reference_data | Count one package when a unique authorized scope and milestone has one version accepted by the designated authority. Reconcile resubmissions, mirrors and corrections to their original key. | cp_acceptance | positive count of eligible accepted packages | `nasa-nagw2911` `landolt-equatorial-1992` |
| `attribute_energy` | telescope_grid_electricity, reduction_grid_electricity | Sum attributable metered energy. Where needed multiply matched measured state power in kW by logged state duration in h. For common metered loads, add only the share attributable to the package based on the reconciled total physical driver for that load and interval. | cp_observatory_power, cp_local_compute, measured electricity, state power and duration, shared driver totals | attributable kWh by supply, site and non-overlapping component | `ghgp-product-standard` `itu-ict-lca-2024` |
| `attribute_supplied_hours` | purchased_observing_time, hosted_reduction_compute | Sum actual eligible instrument-hours or instance-hours separately. Subdivide by supplier, resource type and covered interval. Apply a documented share for any shared service interval. | cp_supplier_observing, cp_hosted_compute, logged hours and supplier unit | attributable service quantity in the matched supplier unit | `ghgp-product-standard` `itu-ict-lca-2024` |
| `attribute_equipment_travel` | workstation_share, observatory_air_travel | Use the project's workstation use divided by evidenced lifetime use on the same basis. For each flight, multiply leg distance by included passengers and the documented project share, then sum by matching transport supply. | cp_workstation, cp_travel, asset and travel records | equivalent workstation items for manufacture and passenger-km by transport supply | `ghgp-product-standard` `itu-ict-lca-2024` |
| `normalize_packages` | all inventory rows | Use the attributed resource total for one eligible accepted package. For a declared cohort, group comparable scopes and routes first. Divide each matching exchange total by the positive count of distinct accepted packages in that cohort. | cp_acceptance, attributable exchange totals by route and matched unit | quantity per declared reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_science` | accepted_reference_data | Trace the accepted version to the source time windows, calibration references, actual fields and passbands, acceptance criteria, checks and unresolved scientific limitations. State observation and usable-data counts where known. Report historical data separately from the period of the included processing. | cp_acceptance, registered source versions, observation and verification records |
| `quality_resources` | all inventory rows | Reconcile observing blocks, instrument states, computation intervals, system boundaries and each material supplier or physical exchange with the work ledger. Separate verified absence from unknown flows. Record evidence, material omissions and uncertainty. Public case evidence provides no representative project-level exchange quantities. | cp_observatory_power, cp_supplier_observing, cp_local_compute, cp_hosted_compute, cp_workstation, cp_travel and documented scope review |
| `quality_comparability` | photometric_research | Only group equivalent scope and gate conditions. Keep archive-only reprocessing, new-observation-only and mixed acquisition packages in distinct groups. Compare field and passband coverage, detector configuration, uncertainty requirements, labor and resource intensity, included infrastructure and supplier coverage. | authorized scope, observation and work logs, actual acceptance and inventory coverage |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | photometric_research | Require a documented external authorization, an astronomical reference-data research objective, a ground-based optical acquisition or archive source, and a delivered calibration or standardization result. Reject work for unrelated programs, routine calibration, preliminary unpublished manuscript drafts without the declared accepted package, and standalone hardware or archive services. | `unsd-cpc3-physical-sciences` `nasa-nagw2911` `landolt-equatorial-1992` |
| `validate_release` | accepted_reference_data | Require 1 Item(s) at accepted_reference_data with the scope and milestone, traceable observation vintages and processing window, accepted version, documented acceptance, data provenance and calibration verification. Public availability, a grant report or receipt of preliminary measurements alone does not establish acceptance. | `nasa-nagw2911` `landolt-equatorial-1992` |
| `validate_inventory` | all inventory rows | Require actual traceable resource data, positive denominators where used, valid allocation coverage and matching source units. Check metered overlap, historical inventory reuse, coverage of failed runs, other works and supplied services. Unresolved material quantities, boundaries or shared activity block a complete inventory claim. | `ghgp-product-standard` `itu-ict-lca-2024` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Ground-based astronomical photometric reference-data R&D service inventory |
| downstream_use | background_dataset |
| allowed_use | Model one externally authorized and accepted service with matching science scope, observing or archive route, resource coverage, sites and verification criteria |
| excluded_use | Scientific certification of the data, comparison of unlike scopes, substitution for a total observatory or spacecraft inventory, routine calibration and standalone hardware or archive services |
| required_metadata | Reference qualifiers, scope and recipient, site and instrument types, observation and processing windows, accepted version, material activity and supplier boundaries, and method and uncertainty evidence |
| required_quality_disclosure | Verified and unresolved activity, archived acquisition treatment, allocation and capital boundary, supplier coverage, upstream identity and amount gaps, data quality and comparability limits |
| update_trigger | Changes in scientific scope, instrument or passbands, archive vintage or acquisition route, verification acceptance, infrastructure, supplier coverage or physical allocation basis |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-physical-sciences | official_guidance | UNSD, CPC Ver. 3.0 Explanatory Notes, 30 June 2025, PDF p. 405, subclass 81116 ([PDF](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=405)), accessed 2026-12-03 | Astronomical sciences included in the broader physical-science R&D subclass |
| nasa-nagw2911 | literature | Landolt, Louisiana State University, final report to NASA, NASA-CR-192831, grant NAGW-2911, pp. 1–3, especially §§II–III ([NASA NTRS PDF](https://ntrs.nasa.gov/api/citations/19930014313/downloads/19930014313.pdf?attachment=true)), accessed 2026-12-03 | Sponsor and research provider, completed equatorial analysis and data distribution, separate sites and projects, unfinished work and funding limitation |
| landolt-equatorial-1992 | literature | Landolt (1992), Astronomical Journal 104, 340–371, especially §§2–3 and Table 2 ([DOI](https://doi.org/10.1086/116242), [NASA ADS full text](https://articles.adsabs.harvard.edu/pdf/1992AJ....104..340L)), accessed 2026-12-03 | Observation history, instrument, computing and calibration process, source and contents of the released equatorial data |
| landolt-baldwin-stone-1992 | literature | Landolt (1992), Astronomical Journal 104, 372–376, especially §§1–2 ([DOI](https://doi.org/10.1086/116243), [NASA ADS full text](https://adsabs.harvard.edu/pdf/1992AJ....104..372L#page=1)), accessed 2026-12-03 | Separately completed southern hemisphere standard-star workstream |
| ghgp-product-standard | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), chapters 7–9 ([PDF](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf)), accessed 2026-12-03 | Partial life-cycle boundaries, activity data and physical allocation |
| itu-ict-lca-2024 | standard | ITU-T Recommendation L.1410 (11/2024), Part I on environmental life-cycle assessment of ICT goods, networks and services ([ITU](https://www.itu.int/rec/T-REC-L.1410-202411-I/en)), accessed 2026-12-03 | Computing and hosted system boundaries, attribution and data requirements |
