---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-environmental-biotechnology
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Research and development services in environmental biotechnology

## 1. Scope and Applicability

This PCR covers commissioned, original pilot research on the biological contribution of naturally occurring algal-bacterial treatment to municipal wastewater bioremediation. The project must address an unresolved question about oxygen availability and the ammonia-nitrogen response of the living treatment system, using a documented comparison of a photosynthesis-assisted pilot with and without supplemental mechanical aeration. Use parallel or otherwise demonstrably comparable observed pilot arms on municipal primary clarifier effluent. Require a named recipient, agreed test scope, identifiable observations with their provenance and uncertainty, and a versioned research deliverable with recipient acceptance. Establish novelty, creativity, uncertainty, systematic investigation and transferability or reproducibility. An inconclusive result or no observed improvement can qualify when the agreed evidence and limitations are delivered and accepted.

In the historical CEC agreement EPC-18-008, MicroBio Engineering Inc. was the prime contractor, California Polytechnic State University, San Luis Obispo contributed research, and the California Energy Commission sponsored the work and managed the agreement. At the SURE! Field Station within the San Luis Obispo Water Resource Recovery Facility, Task 7 compared actual algae-based pilot raceways receiving primary clarifier effluent drawn from the host facility's equalization basin. Measured dissolved oxygen increased with supplemental aeration, while the report found no improvement in total ammonia nitrogen (TAN) removal relative to the actual control without supplemental aeration. The authors identify paddlewheel oxygenation as a possible explanation, with limited transferability to larger facilities. The comparison therefore does not isolate photosynthetic oxygen from all other oxygen sources or establish a separate nitrification rate. CEC lists a distinct Test Set 2 operational optimization report for Task 7 on printed p. 43. The public final project report documents the commission, comparison and named technical deliverable. Acceptance for a specific delivered version requires a separate recipient record. See `cec-wastewater-rd-2026`.

The narrower scope within CPC 3.0 subclass 81131 is the biological pilot comparison and its evidence package. Exclude chiefly chemical or process-equipment research (81122), regional wastewater infrastructure and environmental engineering comparisons (81125), and industrial biotechnology aimed at producing or valorizing biomass (81132). Standalone instrument design, routine monitoring or treatment, full-scale operation, and production of commercial recycled water fall outside this boundary. Equipment and instrument use belongs within the inventory when it supports the in-scope research. See `unsd-cpc3-81131` and `oecd-frascati-2015`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-environmental-biotechnology |
| classification_refs | CPC 3.0 81131, narrower |
| covered_products | Commissioned and accepted original pilot comparison package for the oxygen and ammonia-nitrogen response of algal-bacterial treatment on municipal primary clarifier effluent |
| excluded_products | Routine wastewater treatment, nonbiological equipment R&D, regional wastewater planning, stand-alone instrumentation, industrial bioproduction and commercial recycled water |
| representative_product | Accepted biological pilot comparison evidence package |
| production_route | Commission and specify the unresolved biological question, run and observe the pilot comparison, verify data lineage and analysis, deliver the research package and close the inventory |
| market_state | Research service delivered to a named commissioning or designated recipient |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One research service delivering an original observed comparison of oxygen availability and ammonia-nitrogen response in an algal-bacterial municipal wastewater pilot |
| How much | One accepted biological pilot comparison evidence package |
| How well | Meets the agreed question, observed pilot and comparator coverage, data and analysis traceability, uncertainty and limitations, and documented acceptance |
| How long or cycle | One authorized commission from attributable setup through accepted handoff and inventory closeout |
| reference_flow_link | accepted_pilot_trial_package |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted biological pilot comparison evidence package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Commission and supplier; named recipient; project ID and accepted package version; unresolved biological question; pilot site and primary effluent takeoff; actual trial and comparator identities; periods and comparability; oxygen and ammonia-nitrogen observation basis; data lineage and limitations; host facility and laboratory boundaries and inventory scope; recipient acceptance evidence |

Declare these qualifiers in dataset metadata or equivalent. The unit item denotes the native Item(s) reference unit with factor 1. Count the accepted package once. Its individual reports, pilot arms, samples, recorded hours, cubic meters of wastewater and corrections within the same commission do not determine output count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items | item | Link the commission ID and accepted package version to cp_acceptance and record 1 item for the covered package. |
| inventory_basis | all inventory rows | Service package count | item | Record each exchange per reference flow using its physical numerator unit or its evidenced purchased service unit. |
| electricity_energy | pilot_grid_electricity | Net calorific value | MJ | Preserve meter coverage, supply interface and interval. Convert delivered electricity using 1 kWh = 3.6 MJ. |
| trial_observations | Trial observations and transfers | Oxygen concentration, nitrogen species concentration or stated rate, water volume and wet mass | Declared and traceable units | Preserve the chemical species, sampled stream, mass or concentration basis, observation window and any rate denominator. Keep volume and wet mass on their respective measured bases. Require matched measured flow and samples before deriving any constituent mass. Do not infer total nitrogen removal or separately attributed biological rates from TAN differences. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorized original pilot research with named recipient, question, real comparator and defined host-to-pilot wastewater transfer point |
| starting_condition_role | Start of attributable research activity with linked upstream resources and attributable end-of-campaign handling |
| product_classification_scope | CPC 3.0 81131 limited to the commissioned municipal primary-effluent algal-bacterial pilot comparison described here |
| recursive_input_rule | For purchased same-category work use a scoped supplier inventory or expand its primary activities. Reconcile host, laboratory and supplier boundaries and account for each activity once. |
| upstream_dataset_requirement | Match actual electricity supply and purchased analytical service, applicable asset use, and evidenced incoming and outgoing waste interfaces and routes |
| disclosure | Declare arm and period coverage, trial and host boundaries, equipment and supplier allocation, analytical results and uncertainty, waste custody, service handoff and inventory cutoff |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_research_trial | Commission through inventory closeout | Include attributable planning, pilot setup, actual trial and comparator work, sampling, analytical work, data review, accepted handoff and closeout. Retain failed or repeated measurements and runs within scope. Include host services and site resources to the extent attributable to the trial. | cec-wastewater-rd-2026; ghgp-product-standard-2011 |
| boundary_host_transfers | Primary clarifier effluent, pilot return effluent and removed biomass | Declare the physical host-to-pilot takeoff, the pilot outlet or receiving point and waste custody. Keep routine upstream host treatment outside the research foreground. Account for attributable diversion, transfer and receiving treatment once. Separate internal liquid and solids recirculation from cross-boundary exchanges. Record separately removed wet biomass only at an actual waste handoff, and do not recount solids carried in the measured liquid return. | cec-wastewater-rd-2026; ghgp-product-standard-2011 |
| boundary_observed_and_projected | Trial evidence and future or adjacent operations | Keep trial dissolved oxygen and TAN observations and comparator results in the evidence ledger. Do not use them as purchases, elementary releases or avoided inventory. Exclude modeled electricity or climate benefits, prospective limits, full-scale Delhi results, separately scoped pilot filtration and routine host operation. Retain actual research-related direct releases only with an evidenced route, species, quantity and attribution. | cec-wastewater-rd-2026; ghgp-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| trial_execution | Execute and observe the biological pilot comparison | required | All qualifying commissions, including actual comparator and relevant repeat work | Maintain the trial evidence and account for attributable field and laboratory resources and physical transfers | per reference flow |
| evidence_handoff | Verify, deliver and close the research evidence package | required | All qualifying commissions | Reconcile the comparison and its inventory, record versioned receipt and acceptance, and close attributable inventory | per reference flow |

Screen both processes for additional material exchanges from actual purchasing, asset, transport, sampling and disposition records. Use separate flow rows for each applicable material product, waste and direct elementary release, including separately evidenced purchased potable water where used. Document each exclusion and cutoff. Distinguish confirmed absence, measured zero and an unknown value. Assign an attributable share of actual durable assets, including pilot equipment and meters, when material. Reconcile laboratory and other supplier coverage with the site inventory.

### Process: Execute and observe the biological pilot comparison (`trial_execution`)

#### Inputs

##### Product flows

###### Supplied grid alternating-current electricity (`pilot_grid_electricity`)

Record actual delivered grid electricity attributable to the package, including metered pilot support, comparator operation, sampling, data analysis and closeout where covered. Reconcile host and research meters. Use `calc_pilot_electricity` to count electricity from actual meters or supportable activity records and convert units.

- Selected flow: Grid alternating-current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Report attributable delivered electricity using cp_electricity, converted from kWh to MJ per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity`
- Sources: `cec-wastewater-rd-2026`; `ghgp-product-standard-2011`; `nist-si-energy`

###### Purchased total ammonia nitrogen analysis (`pilot_analytical_service`)

Use this row when a laboratory separately supplies TAN determinations and a scoped supplier service represents them. Count actual attributable determinations including evidenced repeats. Reconcile duplicate invoices and results. If the analytical activity is represented by primary physical records, do not also enter the purchased service row.

- Selected flow: Total ammonia nitrogen analytical determination
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Count attributable determinations from cp_lab per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_lab`
- Sources: `cec-wastewater-rd-2026`; `ghgp-product-standard-2011`

##### Waste flows

###### Municipal primary clarifier effluent diverted to the pilot (`pilot_primary_effluent`)

Apply as a waste input when host records establish that municipal primary clarifier effluent is transferred to the research pilot as a wastewater stream. Use the quantity actually delivered across the pilot takeoff. Exclude bypass and return upstream of that point. If custody or status differs, document the actual interface and resolve the appropriate exchange before use.

- Selected flow: Municipal primary clarifier effluent
- Flow property / unit: Volume / m3
- Amount rule: Record measured delivered volume with cp_pilot_feed per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pilot_feed`
- Sources: `cec-wastewater-rd-2026`; `ghgp-product-standard-2011`

#### Outputs

##### Waste flows

###### Pilot liquid effluent returned for wastewater treatment (`pilot_return_effluent`)

Record only an evidenced transfer of experimental liquid effluent from the pilot to a receiving wastewater treatment operation. Retain actual volume, receiving point and custody. Internal circulation, feed overflow upstream of the pilot, and samples retained inside the research boundary are not part of this transfer. Resolve separate disposal or direct discharge by the actual route and exchange.

- Selected flow: Algal-bacterial pilot treatment effluent for wastewater treatment
- Flow property / unit: Volume / m3
- Amount rule: Record delivered liquid return volume with cp_pilot_return per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pilot_return`
- Sources: `ghgp-product-standard-2011`

###### Separately discarded wet algal-bacterial solids (`pilot_wet_biomass_residue`)

Record separately removed solids at the actual waste transfer point. Use net wet mass under documented moisture condition and receiving route. In-pond suspended solids observations and internal solids transfers are research evidence or internal transfers. A prospective use as feedstock alone establishes neither a co-product nor an avoided burden.

- Selected flow: Discarded wet algal-bacterial pilot solids
- Flow property / unit: Mass / kg
- Amount rule: Record attributable net wet mass with cp_biomass_residue per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_biomass_residue`
- Sources: `ghgp-product-standard-2011`

### Process: Verify, deliver and close the research evidence package (`evidence_handoff`)

#### Outputs

##### Product flows

###### Accepted biological pilot comparison evidence package (`accepted_pilot_trial_package`)

Match the documented technical scope to one accepted package version, with traceable trial and comparator data and analysis or agreed access sufficient to verify the material comparisons.

- Selected flow: Accepted biological pilot comparison evidence package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: `cec-wastewater-rd-2026`; `oecd-frascati-2015`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocate_trial | Direct and shared pilot and host resources | Subdivide by actual meter, custody point, asset and commissioned work. Include both trial and comparator resources. For residual shared loads use a measured causal driver on the same facility and period, such as measured power and logged use, or same-basis project and lifetime use for shared assets. Document the denominator, reconcile overlaps and test material uncertain shares. | ghgp-product-standard-2011 |
| allocate_suppliers | Laboratory, host and other supporting suppliers | Represent each supplier scope once as a matched purchased service inventory or attributable physical activity. Reconcile on-site electricity and equipment included by suppliers. Award amounts, host payments and laboratory fees document procurement or funding. Derive physical exchanges and attribution from activity and custody records. | ghgp-product-standard-2011 |
| allocate_outputs | Evidence package, returned water and removed biomass | Count the accepted evidence package once. Where mixed work generates a separately supplied product of material value, first subdivide and document its actual recipient, quantity and function. If needed, use a justified physical relationship, with another documented relationship only when physical attribution is infeasible. Treat unmarketed effluent and waste solids according to actual custody and destination. Do not allocate by nutrient removal or credit hypothetical energy savings, biomass uses or other prospective substitution. | cec-wastewater-rd-2026; ghgp-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_trial_evidence | trial_execution | Research design and observed biological response | Commission, pilot log, sample ledger and instrument records | Question and comparator; site and source stream; arm and run IDs, periods and deviations; time-stamped dissolved oxygen; TAN basis and sample location; replication, relevant ambient and feed variation, missing observations and measurement uncertainty | Link the recorded trial and actual control to the same declared comparison. Preserve instrument and laboratory lineage, observation windows, acceptance criteria for data quality, and failed or excluded records. Keep observed, derived and projected values distinct. | record | Each trial interval or sample and each protocol deviation | Comparison periods and documented repeats | Actual pilot and associated sampling locations | per reference flow | Arm and sample crosswalk, calibrations, validated time series and deviations |
| cp_electricity | trial_execution | Attributable delivered electricity | Site meters and reconciled activity records | Site and delivery voltage; meter hierarchy; arm, device and interval; active energy; measured power and logged use where needed; host and supplier coverage | Prefer dedicated meters and reconcile shared meters with direct loads, attributable residual use and supplier coverage. Retain observed readings and supported estimates separately. | kWh | Each attributable interval | Attributable setup through inventory closeout | Actual pilot, host meters and research sites | per reference flow | Meter records, calibration or reconciliation, allocation driver and supply scope |
| cp_lab | trial_execution | Separately supplied TAN determinations | Laboratory chain of custody and results | Project and sample IDs; analyte, determination ID, laboratory, repeat status, accepted supplier scope and any overlapping inventory | Reconcile the sample manifest, results and supplier activity records. Distinguish actual determinations from aliquots, duplicate invoice lines or planned tests. | item | Each actual determination | In-scope pilot, comparison and any attributable repeats | Actual laboratory and pilot sampling points | per reference flow | Test records, supplier coverage and chain of custody |
| cp_pilot_feed | trial_execution | Municipal primary effluent received as wastewater | Transfer readings and host records | Takeoff, custody, stream origin, time window, delivered volume and bypass mapping | Reconcile the delivered volume at the pilot boundary from metering or traceable transfer records. Separate host recirculation, overflow and bypass. | m3 | Each transfer or documented meter interval | Actual trial, comparator and attributable repeats | Host delivery interface and pilot inlet | per reference flow | Transfer record, flow measurement, source and boundary reconciliation |
| cp_pilot_return | trial_execution | Pilot liquid effluent sent for treatment | Outlet readings and receiving records | Outlet, stream state, volume, period, recipient and route | Confirm receiving treatment and match the quantity and custody at the liquid waste handoff. Distinguish recirculation, other disposal and direct discharge. | m3 | Each transfer or documented meter interval | Pilot operation through attributable closeout | Pilot outlet and actual treatment recipient | per reference flow | Outlet readings, custody and receiving treatment evidence |
| cp_biomass_residue | trial_execution | Discarded wet algal-bacterial solids | Weighing and waste custody records | Batch and origin; gross and tare or net wet mass, moisture condition, date, recipient and treatment route | Measure net wet waste mass at transfer, align moisture condition and reconcile quantities against the receiving record. Exclude solids still inside the system or counted with effluent. | kg | Each actual waste handoff | Campaign operation through attributable disposition or stated cutoff | Pilot and receiving waste facility | per reference flow | Traceable weighing and waste custody records |
| cp_acceptance | evidence_handoff | Accepted evidence package | Commission, versioned delivery and recipient acceptance | Commission and parties; approved scope; accepted release ID, file or hash index, observed comparison and access to observations and analysis; limitations and dated acceptance record | Match the accepted version to the report, arm and run evidence, comparable observations, calculation trail and deviations. Verify a material comparison from the package and retain the signed or traceable recipient acceptance tied to that version. | item | Once for each accepted package | From authorization through acceptance | Research supplier and named recipient | per reference flow | Scope and version index, reproduction check and recipient acceptance |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_pilot_electricity | pilot_grid_electricity | Sum directly assigned delivered energy and non-overlapping attributable shares of the residual shared load by site and interval. Where necessary estimate from measured power and documented duration. Convert kWh to MJ using 3.6 MJ per kWh. Do not deduct comparative or modeled savings. | cp_electricity | MJ of delivered electricity per reference flow | ghgp-product-standard-2011; nist-si-energy |
| calc_trial_comparison | Technical comparison evidence | Compare actual arm observations for aligned time windows, comparable influent and documented observation conditions. Preserve raw series, replicate-level variations, sample basis, detection limits and missing data. Distinguish TAN concentration differences or explicitly supported TAN rates from nitrification mechanism and total nitrogen removal. Use measured stream flows and paired nitrogen observations where a mass comparison is claimed. | cp_trial_evidence; cp_lab; cp_pilot_feed; cp_pilot_return | Traceable observed comparison and limitations outside the service exchange ledger | cec-wastewater-rd-2026 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_trial_trace | Biological question, actual test and comparator | Trace a material comparison to trial arm, timing, sampling, analytical method, observations and reported uncertainty. Retain discrepancies, missing periods, potential physical oxygen contributions and limits on mechanistic and full-scale interpretation. | Run and sample crosswalk, instrument records, source data and verification record |
| dq_physical_coverage | Attributable physical exchanges and supplier scope | Reconcile electricity, actual transfers, externally supplied work and disposition to the commission. Disclose data coverage for both arms, cutoffs, allocation and uncertainty. Keep unmatched identities, unknown material amounts and unverified receiving routes unresolved. | Host and provider statements, meters, analytical records, transfer records and allocation reconciliation |
| dq_handoff | Reference output | Verify the specific release and agreed evidence coverage against the recipient acceptance. Keep incomplete or negative experimental findings with their limitations and avoid counting drafts or corrections as independent outputs. | Commission scope, release index, access or replay record and recipient acceptance |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_scope | Commission and product | Confirm original research on the biological question, comparative observations at pilot scale, the named supplier and recipient, and the accepted package version. Separate routine treatment, facility planning, equipment design and industrial production. A public summary or publication listing is historical evidence, with recipient acceptance independently verified. | unsd-cpc3-81131; oecd-frascati-2015; cec-wastewater-rd-2026 |
| validate_trial | Actual comparison and result | Check test and comparator scope, comparable periods and streams, source and sample lineage, limitations and the reproduced material comparison. Treat dissolved oxygen, TAN and possible mechanisms as distinct evidence. Reject any unsupported inference of quantified photosynthetic oxygen share, total nitrogen removal, permit compliance or equivalent full-scale performance. | cec-wastewater-rd-2026 |
| validate_inventory | Actual foreground amounts and custody | Reconcile electricity and supplier or shared coverage, both arms and failed in-scope work, host transfer, experimental liquid and any actual separate biomass disposal. Keep internal circulation and estimates of avoided energy or future plant operation out of actual exchanges. Resolve or explicitly flag material unknown quantities, routes or flow identities. | cec-wastewater-rd-2026; ghgp-product-standard-2011; nist-si-energy |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Life-cycle inventory of performing one accepted biological pilot comparison for municipal wastewater bioremediation |
| downstream_use | Background input when an LCA calls for a comparable commissioned pilot research service |
| allowed_use | Reuse subject to fit of the biological question, wastewater treatment stage, actual comparator, research intensity, supplier and receiving boundaries, and accepted coverage |
| excluded_use | Inventory of full-scale wastewater treatment, permit or water quality certification, generic wastewater or environmental biotechnology factors, industrial biomass production and modeled avoided effects |
| required_metadata | Commission and recipient, pilot site and primary effluent takeoff, run and comparator periods, reference package version and acceptance, inventory cutoff, supply, wastewater transfer and disposition boundaries |
| required_quality_disclosure | Observed and inferred result distinction, experimental and allocation uncertainty, missing periods, material stream and supplier coverage, and limits on extrapolation |
| update_trigger | Reassess for changed biological question or feed treatment stage, comparator design or period, host and supplier boundaries, waste destination, or accepted package coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-81131 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=406), printed pp. 405–406, subclasses 81122, 81125, 81131 and 81132 | Classification scope and adjacent engineering and biotechnology distinctions. Subclass 81131 includes bioremediation R&D. |
| oecd-frascati-2015 | handbook | [OECD Frascati Manual 2015](https://doi.org/10.1787/9789264239012-en), chapter 2, paragraphs 2.5–2.20 | Criteria for original qualifying research and for transferability or reproducibility of outcomes. |
| cec-wastewater-rd-2026 | literature | [Lesne et al., Improving Energy Efficiency and Performance of Wastewater Recycling, CEC-500-2026-007, January 2026](https://www.energy.ca.gov/sites/default/files/2026-01/CEC-500-2026-007.pdf), title verso and preface; printed pp. 7–8 and Fig. 2, pp. 12 and 24–27, Table 3 and Figs. 18–20, and p. 43, Task 7 entry | EPC-18-008 parties and field site, actual effluent provenance and measured pilot comparison, limitations on assigning the biological response, and distinct listed Task 7 deliverable. Printed pp. 27–35 distinguish other work and modeled results. The report leaves accepted-version evidence, full foreground exchange amounts and actual residue disposition to project records. |
| ghgp-product-standard-2011 | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/product-standard), chapters 6–9 and 11 | Service inventory scope, boundary, data collection, subdivision, allocation and uncertainty. |
| nist-si-energy | official_guidance | [NIST Guide for the Use of the International System of Units, SP 811, Appendix B.9](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9), energy section | Conversion from kWh to MJ. |
