---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-electrical-engineering
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Research and development services in electrical engineering

## 1. Scope and Applicability

This PCR covers commissioned laboratory research into how autonomous voltage–reactive power (Volt/VAR) control on multiple residential photovoltaic (PV) inverters affects local distribution-system stability. The campaign tests an unresolved interaction question when the inverters share a represented distribution connection under agreed voltage or load disturbances. The California Energy Commission (CEC) report for contract EPC-14-079 identifies the Electric Power Research Institute (EPRI) as the project performer and CEC as the named recipient. The report documents side-by-side tests at utility laboratories, including changes in voltage and load, and reports responses for tested configurations. Its field work and separate work on consumer load management do not define this PCR's scope. The report establishes a public contract and a technical precedent. Its publication does not establish formal acceptance of a separately scoped laboratory package or its environmental inventory. See `cec-epc-14-079`.

Require evidence at the outset of novelty, creative work, an uncertain outcome, planned systematic investigation, and a result that can be transferred or reproduced. Require an original technical baseline and an explicit, unresolved system-level question. A protocol may use a grid code to define test conditions. A campaign limited to confirming a known requirement or issuing conformity certificates is excluded. A null or inconclusive result is eligible if the recipient accepts the documented work, uncertainty and deviations against the agreed research scope. See `oecd-frascati-2015`.

The principal research question must concern electrical power-system interactions. Work centered on electronic instrumentation, sensors or readout circuitry falls outside this scope, including where those devices are used to observe the system. Exclude routine implementation and certificates, utility dispatch and grid operation, field deployment, commercial manufacture and sale of inverters, and own-account creation of an original for sale without a contract or known buyer. Isolate eligible laboratory work within a mixed commission only when its scope, accepted evidence and attributable activity can be established. See `unsd-cpc3-81123`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-electrical-engineering |
| classification_refs | CPC 3.0 81123, narrower coverage |
| covered_products | Commissioned laboratory research on the interaction and stability of multiple residential PV inverters with autonomous Volt/VAR control, delivered as an accepted evidence package |
| excluded_products | Sensor and electronic readout R&D, routine conformity testing, standard engineering implementation, field deployment, grid operation, manufacture or sale of the inverter, and own-account R&D originals |
| representative_product | Accepted laboratory PV inverter stability research package |
| production_route | Document the commissioned research question and baseline → prepare and run comparative laboratory trials → analyse power-system responses and deliver evidence → reconcile equipment and treatments |
| market_state | One versioned evidence package accepted by the named commissioning recipient |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver laboratory evidence and analysis on an unresolved Volt/VAR interaction and stability question for multiple PV inverters at a represented distribution connection |
| How much | One accepted research package |
| How well | Agreed baseline, scenarios and coverage, verified configuration and measurement traceability, findings with uncertainty and limitations, and documented recipient acceptance of the package |
| How long or cycle | One authorized campaign through acceptance, including associated experimental equipment disposition recorded at inventory closeout |
| reference_flow_link | accepted_stability_package |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted laboratory PV inverter stability research package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Commission and named recipient; campaign ID and accepted package version; original baseline and unresolved interaction question; inverter and control versions plus represented distribution conditions; agreed trials and coverage, including deviations; measurement indicators, sites and dates; findings and uncertainty; acceptance evidence; asset responsibility, supplier scope and inventory cutoff |

Use dataset metadata or an equivalent field for these qualifiers. Count the package once. Log reports, software versions, test runs, traces and staff hours as supporting evidence or attribution drivers. A revised file within the same acceptance does not create another output.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items | item | Record 1 item per accepted campaign using cp_acceptance. Use the same campaign identifier for run, resource and acceptance records. |
| campaign_basis | all inventory rows | Campaign package count | item | Use per declared reference flow for each exchange and collection result. Keep the numerator in its own physical unit. |
| electrical_energy | electricity inputs and external export | Net calorific value | MJ | Preserve the measured direction, interval and physical supply interface. Convert 1 kWh to 3.6 MJ. Keep instantaneous power and reactive power as performance evidence. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorized commission with named recipient, unresolved system question, starting inverter and control versions, available specimens and laboratory responsibilities recorded |
| starting_condition_role | Start of attributable foreground campaign records, with documented upstream supply and treatment inventory |
| product_classification_scope | CPC 3.0 81123 limited to commissioned laboratory research on side-by-side PV inverter Volt/VAR interaction and stability |
| recursive_input_rule | For purchased research of the same category, link one scope-matched supplier inventory or expand its primary activity in the purchasing campaign. Reconcile any shared resources at the service boundary once. |
| upstream_dataset_requirement | Match delivered electricity region and interface, physical test articles and asset configurations, relevant supplier coverage and actual waste treatment routes |
| disclosure | State campaign and supplier boundaries, site and period, failed and repeated work, technical coverage and uncertainty, equipment disposition, cutoff and inventory gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_experiment | commissioning through closeout | Include attributable scoping, setup, baseline and experimental runs, failed or aborted runs, repeats, troubleshooting, analytical work, handoff and campaign-caused disposition. Record negative and inconclusive results separately from invalid runs. Separate and exclude work on field operation, stand-alone compliance and subsequent manufacture or deployment. | unsd-cpc3-81123; oecd-frascati-2015; cec-epc-14-079 |
| boundary_lab_resources | equipment, electricity and facilities | Record actual site import and material ancillary support for the campaign. Track simulator setpoints, internal power transfers and energy recirculation in test records. Enter electricity output only where a directional record shows physical export across the defined foreground boundary. Scope purchased lab work and supplier stocks to prevent overlap with internal meters and asset records. | cec-epc-14-079; ghgp-product-standard-2011 |
| boundary_assets_and_treatment | test articles and equipment | Record dedicated equipment production or an evidenced reuse share, including recipient-supplied items where used. Reconcile retained, returned, transferred and discarded articles. Include actual transport and treatment caused by campaign discard. Disclose unknown destinations and exclude later deployment, normal service life and hypothetical downstream effects. | ghgp-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| power_lab | Plan, prepare and run comparative power laboratory trials | required | All eligible campaigns, including failed, repeated and aborted trials | Experiment and attributable lab support | per declared reference flow |
| evidence_closeout | Analyse findings, hand over evidence and reconcile assets | required | All eligible campaigns, with physical disposition conditional on actual movements | Evidence package and inventory closeout | per declared reference flow |

Screen actual campaign activities for additional material exchanges, such as facility heat, freight and stand-alone supplier services. Add one card per distinct exchange with its own actual applicability, unit and data basis. Deduplicate site meters against purchased test-bench services before estimating any residual. Record demonstrated absence separately from missing data.

### Process: Plan, prepare and run comparative power laboratory trials (`power_lab`)

#### Inputs

##### Product flows

###### Grid alternating-current electricity (`lab_grid_electricity`)

Record grid import at the actual lab boundary attributable to bench equipment and relevant facility support. Use integrated active electricity readings for the campaign, including setup and unsuccessful trials.

- Selected flow: Grid alternating-current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable measured import and non-overlapping shared import from cp_lab_electricity, per declared reference flow. Apply electrical_energy.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_lab_electricity`
- Sources: `ghgp-product-standard-2011`; `nist-si-energy`

###### Residential photovoltaic inverter (`pv_inverter`)

Record the physical test inverter by serial number, model and control version. For a dedicated article without further use, account for its attributable build or supply. For a loaned or reusable article, document ownership, expected or observed reuse and the supported campaign share. Keep components already included in the unit's build within that same inventory.

- Selected flow: Residential photovoltaic inverter
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Traceable dedicated count or supported equipment-use share from cp_asset, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `cec-epc-14-079`; `ghgp-product-standard-2011`

###### Alternating-current grid simulator (`ac_grid_simulator`)

Record the embodied share of a distinct laboratory grid simulator where used, with its configuration and screened upstream inventory. Use booking and asset records for this share. Meter operating electricity separately.

- Selected flow: Alternating-current grid simulator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Supported attributable equipment-use share from cp_asset, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `cec-epc-14-079`; `ghgp-product-standard-2011`

###### Direct-current photovoltaic array simulator (`dc_pv_simulator`)

Record the embodied share of a distinct laboratory PV array simulator where used. If the grid and PV simulation functions are part of one indivisible purchased equipment unit, use the one matching assembly inventory and avoid a second equipment charge.

- Selected flow: Direct-current photovoltaic array simulator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Supported attributable equipment-use share from cp_asset, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `cec-epc-14-079`; `ghgp-product-standard-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Exported grid alternating-current electricity (`lab_grid_export`)

Conditional on measured physical delivery beyond the foreground system. Do not net export against import or infer export from internal regeneration or simulated PV generation. Disclose the receiving interface and apply allocation_outputs if export is an independently valuable output.

- Selected flow: Exported grid alternating-current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Separately measured attributable export from cp_lab_electricity, per declared reference flow. Apply electrical_energy.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_lab_electricity`
- Sources: `ghgp-product-standard-2011`; `nist-si-energy`

##### Waste flows

##### Elementary flows

### Process: Analyse findings, hand over evidence and reconcile assets (`evidence_closeout`)

#### Inputs

##### Product flows

###### Grid alternating-current electricity (`analysis_grid_electricity`)

Record attributable grid electricity for analysis, reporting and handoff. Keep any workload-based estimate traceable to measured draw and actual workload intervals. Reconcile lab and office periods to prevent overlaps even when the research team uses the same workstation or site.

- Selected flow: Grid alternating-current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable import measured or calculated from measurements in cp_analysis_electricity, per declared reference flow. Apply electrical_energy.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_analysis_electricity`
- Sources: `ghgp-product-standard-2011`; `nist-si-energy`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted laboratory PV inverter stability research package (`accepted_stability_package`)

Verify one accepted version against the commissioning record. The evidence package combines the baseline, agreed scenarios, run index and measurement records or controlled-access locators, results, uncertainties and limitations for the same campaign.

- Selected flow: Accepted laboratory PV inverter stability research package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: `cec-epc-14-079`; `oecd-frascati-2015`

##### Waste flows

###### Discarded residential photovoltaic inverter (`discarded_pv_inverter`)

Conditional on actual campaign-caused discard. Identify the remaining assembly and its receiving route. Reconcile any separately removed components with the waste receipt and the inventory for the rest of the unit.

- Selected flow: Discarded residential photovoltaic inverter
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Traceable net mass by actual treatment route from cp_disposition, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_disposition`
- Sources: `ghgp-product-standard-2011`

###### Discarded populated inverter control printed circuit board (`discarded_control_board`)

Conditional on an inverter control board actually removed, weighed and sent to treatment as a separate waste stream. If retained on the discarded inverter, its mass is part of the inverter waste. Document boards reused as spares as retained stock or transfer.

- Selected flow: Discarded populated inverter control printed circuit board
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Traceable net mass by actual treatment route from cp_disposition, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_disposition`
- Sources: `ghgp-product-standard-2011`

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_dedicated | dedicated work and purchased services | Directly assign campaign-specific resources and failed, aborted or repeated work on its question. Identify distinct out-of-scope work orders before allocating shared lab or analysis loads. Preserve the ledger of a campaign without an accepted package. Reassign any activity only if project evidence links it to the accepted package's research work. | oecd-frascati-2015; ghgp-product-standard-2011 |
| allocation_shared | shared circuits, room support and assets | Prefer metered subdivision. Allocate variable residual energy using a supported causal load contribution over matched intervals, and use conditioned bench area-time for a demonstrably stable room base load. Reconcile other users and idle load. For embodied equipment use matched campaign and service-life equipment-use hours, or the same evidenced physical driver in the campaign and service-life totals where use hours are inappropriate. Document basis and sensitivity. | ghgp-product-standard-2011 |
| allocation_outputs | evidence, transferred equipment and actual export | Treat data, findings and their supporting documentation as one service output. Record equipment returned or reused as asset disposition. If equipment is independently supplied as a valuable product or export is an independently valuable output, subdivide its activities and justify any residual physical allocation before reporting a service-only dataset. Keep measured discard and treatment, and exclude credits for future grid improvements, avoided inverter manufacture and hypothetical recycling substitution. | oecd-frascati-2015; ghgp-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_trial | power_lab | Research question, test coverage and run attribution | Commission, approved plan and run log | Campaign and run ID, prior baseline, configuration and control version, represented grid conditions, measured indicator and time, calibration reference, outcome category, repeat or deviation reason | Join each run and meter interval to the campaign. Preserve baseline comparison, measured response and each attempted condition, and record data loss or invalid runs separately from technically negative findings. | record | At each planned and attempted run | Technical baseline through experimental freeze | Laboratory and relevant supplier test sites | per declared reference flow | Approved plan, reproducible run index, raw traces, calibration and deviation ledger |
| cp_lab_electricity | power_lab | Lab site electricity import and any actual external export | Directional meter and facility ledger | Meter and boundary ID, directional cumulative or interval readings, timestamps and scale, interface and grid region, occupied intervals, bench and facility state, overlapping or idle loads | Obtain matched active-energy readings at the supply interface and available bench submeters, including setup, idle attributable to the campaign and all attempted runs. Separate the facility residual and match export to an external receiving interface. | kWh | Each run and corresponding meter interval | Authorized setup through final lab activity | Each supply boundary and associated lab meter | per declared reference flow | Meter calibration, direction checks, interval reconciliation, bookings and supplier boundary |
| cp_asset | power_lab | Dedicated and reusable electrical hardware | Asset, procurement and use ledger | Asset or serial ID, configuration and embedded parts, ownership and supplier scope, dedicated count, campaign-use hours, service-life use and evidence, disposition state | Link purchases and loans to run and booking records. Reconcile integrated assets with separately supplied units, and document observed or supported lifetime use for equipment shared across campaigns. | item | At receipt, each use interval and closeout | Campaign preparation through asset reconciliation, with service-life evidence | Actual lab assets and in-scope supplier assets | per declared reference flow | Serial and asset reconciliation, supplier coverage, supported utilization and lifespan |
| cp_analysis_electricity | evidence_closeout | Analysis, compilation and handoff electricity | Meter and workload record | Site, meter and time boundary, workstation or job ID, load and active time, actual electricity readings, overlaps with lab and supplier work | Use dedicated measurements or documented measured power and matching workload times to estimate separable consumption. Reconcile with shared meter records and disclose measured and estimated portions. | kWh | Each attributable analysis and handoff interval | Analysis start through handoff and inventory closeout | Actual analysis and documentation sites | per declared reference flow | Meter data, workload evidence and overlap reconciliation |
| cp_acceptance | evidence_closeout | Accepted research package | Commission, project and acceptance record | Commission and campaign ID, recipient, agreed scope and coverage, package version and contents, accepted deviations, result and uncertainty, acceptance date and evidence ID | Match the delivered package and trace index to the recipient's recorded acceptance against the agreed scope. Keep null or inconclusive findings with accepted limitations and preserve version history for deduplication. | item | Once per accepted package | Original commission through acceptance | Provider and named recipient | per declared reference flow | Recorded acceptance and matching versioned deliverable with run index |
| cp_disposition | evidence_closeout | Test articles reused or discarded | Asset closeout and waste transfer record | Asset or serial ID, retained or returned status, component removals and separate stream identity, net mass, recipient and site, actual shipment and treatment route | Reconcile receipt and asset records with returns, stock transfers and actual waste weigh tickets. Trace waste handlers and disclose any route still unverified. | kg | Each movement and final reconciliation | Through attributable reuse transfer or waste-route evidence and declared cutoff | Each lab and actual receiving organization or treatment site | per declared reference flow | Weigh records, receipt identifiers, transport and treatment records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_energy | lab_grid_electricity, analysis_grid_electricity, lab_grid_export | Sum qualifying direct readings and separately supported, non-overlapping allocated or workload-derived amounts by stage, interface and direction. Multiply each electrical-energy total by 3.6 MJ/kWh. Reconcile facility totals and do not offset exports. | cp_lab_electricity; cp_analysis_electricity; cp_trial | MJ per declared reference flow, by exchange | nist-si-energy; ghgp-product-standard-2011 |
| calc_assets | pv_inverter, ac_grid_simulator, dc_pv_simulator | For a dedicated item assign its documented attributable count. For a reusable item divide qualified campaign-use hours by supported lifetime-use hours on the same basis. If hours are unsuitable, use the same justified causal physical measure for both numerator and denominator. Apply the resulting share to the item's production inventory. Sum compatible shares by asset type after removing duplicate assembled components. | cp_asset; cp_trial; cp_disposition | Attributable item-equivalents per declared reference flow | ghgp-product-standard-2011 |
| calc_discard | discarded_pv_inverter, discarded_control_board | Sum traceable net masses by physical stream and actual route. Include an installed board in the inverter mass and count a separately routed board only in its separate stream. Match collection, transport and treatment once to each actual stream. | cp_asset; cp_disposition | kg per declared reference flow, by waste stream | ghgp-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_trial_integrity | research work and delivery | Establish the original technical uncertainty and five R&D criteria. Retain measured voltage and reactive-power responses, scenario and version metadata, calibration, repeated and failed runs, invalid data and explanatory limits. Disclose what conditions remain untested. | Commission, research plan, run logs and traces, acceptance and version record |
| dq_resource_closure | resource inventory | Reconcile raw readings across identical site, interface, direction and time boundaries. Trace supplier overlaps, shared loads, asset lifetimes and final disposition. Document estimates and coverage limits and assess sensitivity of material allocations. Keep material unknowns open pending evidence. | Meter, bookings, supplier, asset, transfer and treatment records |
| dq_performance_vs_inventory | performance indicators and activity records | Treat rated power, voltage response, reactive power and simulated generation as technical evidence. Use actual physical activity with documented measurement or justified estimation for inventory. Contract value and potential future hosting capacity give no environmental inventory factors. | Engineering evidence, physical resource records and assumption register |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_service_scope | commission and delivery | Confirm an external commissioned, non-routine power-system interaction question and a named recipient with acceptance of one uniquely versioned and scoped package. A public work report or a conforming test alone leaves acceptance or research qualification unverified. | unsd-cpc3-81123; oecd-frascati-2015; cec-epc-14-079 |
| validate_campaign_basis | reference flow and all exchanges | Require 1 item with a unique accepted package ID. Link each resource ledger to that package and retain failed, aborted and repeated trial consumption. A campaign without acceptance has no eligible normalization basis under this PCR. | oecd-frascati-2015; ghgp-product-standard-2011 |
| validate_energy_and_coverage | lab and analysis | Reconcile import, internal transfers and any actual export to their own meter boundaries. Verify conversion and ensure supplier coverage, metered values and shared shares do not overlap. Identify unmeasured material resources as gaps. | cec-epc-14-079; ghgp-product-standard-2011; nist-si-energy |
| validate_assets_and_treatment | equipment and waste | Trace dedicated and reusable items, allocation denominators, transfers and measured waste to actual records. Check no installed board is counted twice and no future performance benefit is used as an inventory credit. Mark material unresolved quantities or routes as inconclusive. | ghgp-product-standard-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Service life-cycle inventory per accepted laboratory PV inverter stability research package |
| downstream_use | Secondary dataset or background input for comparable commissioned laboratory power-system research |
| allowed_use | Compare campaigns only with equivalent objectives, represented grid conditions, agreed coverage, acceptance criteria and inventory boundary |
| excluded_use | Product certification, sale or manufacture of inverters, power generation, grid operations or projected benefits of implementing research findings |
| required_metadata | Commission and package acceptance, research baseline and uncertainty, sites and times, inverter control versions and represented grid conditions, planned and actual trial coverage, supplier scope, asset treatment and cutoff |
| required_quality_disclosure | Measured and estimated quantities, missing or excluded activities, allocation and sensitivity, data representativeness, evidence quality and technical comparability limits |
| update_trigger | Change in research question, trial or facility route, acceptance boundary, equipment responsibility, energy interface or waste treatment route |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-81123 | official_guidance | [UNSD, Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=405), printed page 405 and [subclass 81400, printed page 410](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=410) | 81123 includes photovoltaic power systems and electrical systems R&D. The adjacent 81124 note covers electronic devices, instrumentation and sensors. Subclass 81400 distinguishes own-account originals intended for sale without a contract or known buyer. |
| oecd-frascati-2015 | handbook | [OECD Frascati Manual 2015](https://doi.org/10.1787/9789264239012-en), paragraphs 2.5–2.20, 2.47–2.50 and 2.112–2.113 | Five R&D criteria, treatment of prototyping and distinction from routine testing. |
| cec-epc-14-079 | literature | [Ghatikar et al., Assessing Communications and Control of Smart Inverters and Consumer Devices to Enable More Residential Solar Energy](https://www.energy.ca.gov/sites/default/files/2023-05/CEC-500-2023-032.pdf), CEC-500-2023-032, May 2023, contract EPC-14-079, title page, preface, chapters 1 and 3, and Table 11 | Primary contract-report evidence for EPRI-led work prepared for CEC and actual side-by-side inverter laboratory evaluations of a system interaction question. The report supplies test conditions and findings, with no standalone laboratory acceptance or environmental activity dataset. |
| ghgp-product-standard-2011 | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/product-standard), chapters 6–9 and 11 | Boundary, primary activity records, process subdivision, physical allocation, and disclosure of uncertainties and exclusions for attributional modelling. |
| nist-si-energy | official_guidance | [NIST Guide to the SI, SP 811, appendix B.9](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9), Energy section | Exact kilowatt-hour to megajoule conversion. |
