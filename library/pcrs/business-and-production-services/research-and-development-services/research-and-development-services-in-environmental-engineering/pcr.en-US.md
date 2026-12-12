---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-environmental-engineering
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Research and development services in environmental engineering

## 1. Scope and Applicability

This PCR covers commissioned, original comparative environmental engineering research into how replacing part of a region's potable supply with direct potable reuse would change system-scale operating energy and electricity-related greenhouse gas emissions. Require a named recipient, an unresolved comparative question, a documented baseline and alternatives, and delivery of the reproducible analysis for an agreed geographic and technical scope. Establish novelty, creativity, uncertainty, systematic investigation and transferability or reproducibility at the project level. Use an accepted result with material limitations or an inconclusive result if it meets the agreed research coverage and its uncertainty is documented. See `unsd-cpc3-81125` and `oecd-frascati-2015`.

In the historical Los Angeles County case, the UCLA Luskin Center for Innovation prepared CEC-500-2023-026 for the California Energy Commission under contract 300-15-006-03, undertaken by the Regents of the University of California on behalf of the Los Angeles campus. The researchers assembled treatment, flow and energy evidence from regional facilities, evaluated four modeled treatment trains and compared water-supply alternatives for equivalent modeled volume. Table 5 uses an estimated maximum of approximately 718,104 acre-feet of advanced treated water per year as the comparison volume. The two import routes require approximately 2,040 and 2,623 GWh/year in the model, and desalination approximately 2,808 GWh/year for the same volume. The analysis documented assumptions about wastewater availability and interfacility flows, and distinguished historical electricity mixes from projections. The report demonstrates a delivered comparative method. Its publication does not establish formal recipient acceptance, a transferable model-file bundle or the resources used to perform the research. See `cec-regional-water-2023`.

The principal question concerns environmental performance across alternative regional supply configurations. Treatment and conveyance appear as components of the compared systems. Work whose main deliverable is development of a water-treatment unit process falls under chemical engineering R&D; primary design of water infrastructure or research on its design falls outside this PCR. Exclude standalone facility design, routine assessment with a prescribed method and no research uncertainty, permitting and conformity testing, pilot or full-scale treatment operations, and own-account creation of research originals for sale without a contract or known buyer. Mixed commissions qualify only for the separately evidenced comparative research scope. See `unsd-cpc3-81125` and `oecd-frascati-2015`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-environmental-engineering |
| classification_refs | CPC 3.0 81125, narrower coverage |
| covered_products | Commissioned original environmental engineering research into regional direct potable reuse as a substitute for other potable supply options, comparing system operating energy and electricity-related greenhouse gases |
| excluded_products | Routine assessments, standalone water-process or water-infrastructure R&D, engineering design and permitting, water supply and wastewater treatment, construction, and own-account research originals |
| representative_product | Accepted regional potable water supply comparison research package |
| production_route | Establish the research baseline and scope → collect and reconcile water-system evidence → compare and test modeled alternatives → reproduce material results and hand over versioned evidence |
| market_state | Final research package with documented acceptance by the named recipient |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver original comparative evidence on the effects of direct potable reuse and alternative supplies on regional operating energy and electricity-related greenhouse gas emissions |
| How much | One accepted research package for one defined regional commission |
| How well | Agreed supply scenarios, equivalent modeled delivery conditions, traceable inputs, reproducible material results, sensitivity and limitations, and documented recipient acceptance |
| How long or cycle | One authorized commission through acceptance, with attributable inventory closeout |
| reference_flow_link | accepted_water_supply_package |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted regional potable water supply comparison research package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Commission, supplier and named recipient; project ID and accepted version; original question and baseline; region, systems and data periods; modeled water volume, quality, service point and time horizon; scenarios and indicators; reproducibility, uncertainty and deviations; actual sites, suppliers and inventory cutoff; acceptance evidence |

Declare these qualifiers in the dataset metadata or equivalent. The unit item denotes the native Item(s) reference unit with factor 1. Count one accepted package once, including its constituent files, scenario variants and in-scope corrections. An acre-foot of modeled water, a job-hour and an individual document are distinct measures and do not determine the service output count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items | item | Link the commission ID and accepted package version to cp_acceptance and record 1 item for the covered package. |
| inventory_basis | all inventory rows | Service package count | item | Record each exchange per reference flow using the physical numerator unit for that exchange. |
| electricity_energy | research_grid_electricity | Net calorific value | MJ | Preserve site, grid interface and interval. Convert each applicable electrical energy amount using 1 kWh = 3.6 MJ. |
| scenario_measure | modeled supply alternatives | Water volume and operating energy intensity | Declared volume and intensity units | Compare alternatives after harmonizing delivered volume, water quality, service point and period. Disclose losses and distinguish energy or emissions intensity from totals. Keep these indicators in the research record. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorized commission with a named recipient, baseline, unresolved comparative question, study scope and supplier responsibilities |
| starting_condition_role | Start of attributable project activity, with linked upstream supply and treatment inventories |
| product_classification_scope | CPC 3.0 81125 limited to externally commissioned original regional potable supply comparison research |
| recursive_input_rule | For same-category purchased work, link a scope-matched supplier inventory or expand its primary activities. Reconcile supplier and on-site records at the purchasing boundary and use one representation per activity. |
| upstream_dataset_requirement | Match site electricity interface, transport vehicle and basis, laptop configuration, supplier compute region and capacity, and any actual waste route |
| disclosure | Declare technical and inventory boundaries, exclusions and cutoff, supplier and resource coverage, observed and modeled scenario inputs, acceptance and remaining uncertainty |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_research_work | Commissioning to closeout | Include attributable scoping, data requests and interviews, project travel, data cleaning, model development, runs and reruns, quality review, documented handoff and attributable inventory closeout. Retain effort for failed runs and revised assumptions within the accepted commission. | cec-regional-water-2023; ghgp-product-standard-2011 |
| boundary_separate_systems | Actual research activity and scenario evidence | Record the energy and material resources of performing the research. Keep historical plant metering and modeled treatment, conveyance, imported water, desalination, construction, residual management and future electricity mixes in the scenario evidence where applicable. Do not enter them as interactions of the research service or deduct projected energy savings, water displacement or emissions effects from its inventory. Screen scope changes involving physical trials or installation separately. | cec-regional-water-2023; ghgp-product-standard-2011 |
| boundary_supply_and_end | Research inputs, outputs and downstream use | Include attributable upstream provision of electricity, equipment and purchased services and actual campaign-caused waste logistics and treatment. Stop the service at accepted handoff, retaining attributable closeout records. Separate recipient operation of the research model after handoff, infrastructure implementation, facility operation and forecast impacts. | ghgp-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| compare_supply | Collect evidence and develop comparative scenarios | required | All qualifying commissions | Establish baseline, provenance, comparable outcomes and technical uncertainty | per reference flow |
| handoff_closeout | Verify results, deliver and close inventory | required | All qualifying commissions, with physical disposition conditional on actual activity | Reproduction and review, acceptance and inventory reconciliation | per reference flow |

Screen both processes for other material physical activities, including site heat, purchased storage and other travel modes or waste streams when evidenced. Use one scoped exchange per actual flow and a corresponding collection basis. Record confirmed absence, documented exclusions and unknown values separately. Reconcile supplier coverage against the project meters and trips.

### Process: Collect evidence and develop comparative scenarios (`compare_supply`)

#### Inputs

##### Product flows

###### Grid alternating-current electricity (`research_grid_electricity`)

Track attributable grid electricity used in research and handoff, including modelling, rewrites, storage and facility support covered by the site's meters. Assign it once to this inventory row and retain stage records. Exclude electricity already represented by an external computing supplier's boundary. Use `calc_site_electricity` to aggregate attribution and convert energy.

- Selected flow: Grid alternating-current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable delivered electricity from cp_site_electricity, converted from kWh to MJ per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site_electricity`
- Sources: `ghgp-product-standard-2011`; `nist-si-energy`

###### Laptop computer (`research_laptop`)

Include the attributable upstream provision of laptops used by the research team across the project. Keep actual ownership, configuration and dedication or reuse evidence. Apply the campaign share under `calc_laptop` to the production inventory and avoid adding components already covered.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Sum attributable laptop equivalents using cp_laptop usage and lifetime records, per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_laptop`
- Sources: `ghgp-product-standard-2011`

###### Gasoline passenger car transport (`gasoline_car_travel`)

Use this input only for evidenced gasoline passenger-car trips attributable to research, including site visits or interviews. Use vehicle distance with a vehicle-distance dataset, so multiple researchers sharing the vehicle do not multiply the distance. Use `calc_trip` to aggregate actual legs. Record other vehicle and transport modes individually when material.

- Selected flow: Gasoline passenger car transport
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Aggregate unique attributable vehicle legs from cp_trip, per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_trip`
- Sources: `cec-regional-water-2023`; `ghgp-product-standard-2011`

###### Hosted virtual machine computing (`supplier_virtual_machine`)

Include separately purchased virtual machine computing when traceable workload hours accrue to the project. Distinguish provider, region and instance configuration. Keep failed and repeated workloads, and use the matching supplier service or its evidenced physical inventory once.

- Selected flow: Hosted virtual machine computing
- Flow property / unit: Instance runtime / instance-hour
- Amount rule: Sum attributable recorded instance-hours by region and instance configuration from cp_supplier_compute, per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_supplier_compute`
- Sources: `ghgp-product-standard-2011`

### Process: Verify results, deliver and close inventory (`handoff_closeout`)

#### Outputs

##### Product flows

###### Accepted regional potable water supply comparison research package (`accepted_water_supply_package`)

Control the handoff by unique project ID, version and an acceptance record linked to the delivered files, with access or rights provisions sufficient to reproduce the material results.

- Selected flow: Accepted regional potable water supply comparison research package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: `oecd-frascati-2015`; `cec-regional-water-2023`

##### Waste flows

###### Discarded laptop computer (`end_of_life_laptop`)

Record this output only when an actual laptop discard is attributable to the project. Track separate component streams separately. Asset retention, continued use and return to an owner require reconciliation and do not establish waste generation.

- Selected flow: Discarded laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Use attributable net mass from cp_discard and match the actual receiving route, per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_discard`
- Sources: `ghgp-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocate_direct | Project and supplier boundaries | Subdivide by attribution to project, stage, meter, trip or workload. Reconcile overlapping meter, asset and supplier scopes. Include failed and repeated work where attributable to the accepted research package. | ghgp-product-standard-2011 |
| allocate_shared | Shared sites, computers and commissioned support | Use a justified causal physical driver with project and total use on the same boundary and interval. Assess sensitivity for material shared loads and residual facility use. Use labor records only as evidenced activity drivers. Contracts, remuneration and processing charges are financial records and do not specify a physical exchange quantity. | ghgp-product-standard-2011 |
| allocate_package | Multiple files, mixed contracts and downstream effects | Count the accepted deliverable once. Subdivide a mixed commission and document any independently supplied material product under the same allocation priority. Treat papers, tables and model files that support the package as constituent evidence. Retain any consequences of alternative water supply choices in the scenario comparison only. | cec-regional-water-2023; ghgp-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_scenarios | compare_supply | Research design and technical evidence | Commission, source register and execution ledger | Question and baseline; scenario IDs; sources, dates, geography, quality, volume and delivery point; data vintage and status; versions, parameters, runs, exceptions and limitations | Store traceable source extracts with authorized access. Keep observed facility data, published estimates and projections marked individually. Freeze assumptions and hashes for accepted inputs, data transformations and outputs. Log failed and repeated analyses. | record | Each scenario and material change | Authorization through accepted model version | Supplier research sites and modeled geography recorded separately | per reference flow | Research plan, source lineage, run index, dated assumption and sensitivity registers |
| cp_site_electricity | compare_supply | Actual site electricity attributable to all stages | Meter and physical workload records | Site, grid interface, time window, meter hierarchy, active electricity, dedicated loads, shared interval and denominator, measured device power and duration | Collect attributable meter readings. For shared metering, remove directly assigned loads and split the material residual by documented physical use. Estimate where necessary from measured power and matching use duration. Reconcile site totals and keep supplier workloads distinct. | kWh | Each attributable interval | From project setup through handoff and attributable closeout | Each actual occupied site and relevant meter | per reference flow | Meter hierarchy and reconciliation, power observations, intervals and allocation basis |
| cp_laptop | compare_supply | Laptop production share | Asset and usage register | Unique asset, model, included parts, ownership, use hours, actual or evidenced lifetime use, disposition | Join project usage to the asset ledger. Separate dedicated and reusable devices. Establish lifetime use on the same usage basis for reusable devices, and reconcile purchased items and equipment already accounted for in supplier coverage. | item | Each use period and closeout | Commission period with evidenced useful-life basis | Actual research devices and their owners | per reference flow | Purchase or loan record, usage log, lifetime assumption and disposition |
| cp_trip | compare_supply | Passenger-car travel | Trip records | Project and trip ID, mode, vehicle fuel, project distance, occupants, purpose and overlap with supplier coverage | Read mileage logs or documented routes for actual attributable vehicle trips. Reconcile shared trips and use a consistent vehicle-km basis. | vehicle-km | Each actual trip | Research inception through attributable project closeout | Actual trip legs | per reference flow | Mileage or routing evidence; reason for attribution |
| cp_supplier_compute | compare_supply | Purchased VM work | Provider workload and service-boundary records | Provider, region, instance type and size, job/tenant ID, interval, duration, retransmissions or repeats, service and supplier-inventory coverage | Export provider runtime records mapped to project workloads. Reconcile virtual machine time and file versions, including failed and repeated runs, and account for supplier resources once. | instance-hour | Each project workload | Initiation through project-caused use at closeout | Actual contracted compute regions | per reference flow | Usage export and provider scope, region and configuration |
| cp_acceptance | handoff_closeout | Accepted deliverable | Commission, handoff and acceptance evidence | Commission ID, supplier and recipient, approved scope and changes, release ID, file or hash index, verification result, limitations, delivery and acceptance references and dates | Match the delivered report, inputs or access route, executable model or equivalent calculation record and scenario outputs to the accepted scope. Reproduce material results within declared tolerance and document accepted deviations. Confirm acceptance against a recipient record. | item | Once for each accepted package | From authorization through documented acceptance | Service supplier and named recipient | per reference flow | Linked release manifest, replay results, and recipient acceptance |
| cp_discard | handoff_closeout | Project-caused laptop waste | Asset disposition and treatment records | Asset ID, condition, net mass, ownership, transfer date, cause, receiving carrier and treatment route | Reconcile asset status against weighing and waste handoff records. Confirm actual discard, separate detached components and distinguish reuse or return. | kg | Each actual disposition | Through documented campaign-caused disposition or stated cutoff | Service sites and waste receivers | per reference flow | Weighing, custody and treatment records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_site_electricity | research_grid_electricity | Sum directly attributable delivered electricity by site and interval and add non-overlapping shares of residual shared electricity for the same site and interval. For estimates based on workload, use measured average power times logged duration within the allocated boundary. Multiply kWh by 3.6 to report MJ. | cp_site_electricity | MJ of site electricity per reference flow | ghgp-product-standard-2011; nist-si-energy |
| calc_laptop | research_laptop | Count evidenced dedicated assets with no further use in full. For reusable assets, divide attributable use time by independently supported lifetime use time on the same basis and apply the share to each corresponding production inventory. Reconcile overlaps before summing asset equivalents. | cp_laptop | Laptop equivalents per reference flow | ghgp-product-standard-2011 |
| calc_trip | gasoline_car_travel | Sum attributable distance for each unique vehicle leg. For mixed-purpose legs, use a supported share of the actual activity and document the driver. Account for each shared vehicle leg once and match a scoped transport dataset. | cp_trip | Vehicle-km per reference flow by matched vehicle scope | ghgp-product-standard-2011 |
| calc_scenario_comparison | Technical results only | For each scenario, reconcile water losses to a common delivered volume and declared delivery point. Express operating electricity and related emissions as intensities for the same equivalent service, using time- and supplier-matched scenario factors. Report totals on that same volume and period. Test uncertain supply availability, interfacility dependencies, non-treatment energy and electricity trajectories for material shifts or reversals of the comparison. | cp_scenarios | Versioned result and sensitivity tables outside the research service inventory | cec-regional-water-2023 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scenario_trace | Scenario input and output evidence | Trace one representative result from each scenario through the declared model version and inputs. Distinguish observed, estimated, extrapolated and prospective values; label assumptions affecting comparability and any site-specific processes handled through break-even analysis. | Source and version register, verification record and sensitivity analysis |
| dq_inventory_coverage | Actual service resources | Test metered and estimated activities for geographic, technical and temporal fit with the commissioned project. Reconcile site meter hierarchies, supplier boundaries and shared-resource allocations. Document material omissions and unresolved values or routes before closing the inventory. | Resource and supplier records, stated cutoff, documented exclusions and reasoned estimates |
| dq_acceptance_scope | Reference output | Tie acceptance to the qualifying research scope, version, material scenarios, committed quality and agreed deviations. Preserve inconclusive research results and version history without inflating output count. | Signed or traceable recipient signoff matched to scope, version and coverage |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_scope | Commission and package | Confirm that the commissioned result addresses unresolved environmental system-level comparisons and meets the five R&D criteria. Verify the named recipient and acceptance of the covered package. A public final report is evidence of work and does not replace the acceptance record. | unsd-cpc3-81125; oecd-frascati-2015; cec-regional-water-2023 |
| validate_comparability | Research model | Check declared equivalent flow, quality, service point and period, evidence provenance, versioned reproduction and uncertain alternatives. Verify that the sensitivity results identify conditions affecting the comparison and disclose unmodeled processes and the limits of extrapolation. | cec-regional-water-2023 |
| validate_inventory | Foreground amounts, allocation and environmental effects | Verify that actual research resources link to the accepted package, including in-scope failed and repeated work. Check conversion, source and supplier boundaries, shared-asset shares and confirmed waste treatment. Exclude modeled supply-system flows and avoided burdens from the service ledger. Treat material unknown amounts, unmatched flow identities and unverified routes as unresolved for dataset use. | cec-regional-water-2023; ghgp-product-standard-2011; nist-si-energy |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Life-cycle inventory of performing one accepted regional potable water supply comparison research project |
| downstream_use | Secondary dataset or background input for a study requiring a comparable commissioned research service |
| allowed_use | Reuse where research question, regional and scenario coverage, input and output quality, acceptance, supplier scope and resource attribution are comparable |
| excluded_use | Potable water provision, pilot or full-scale treatment, engineering design, environmental benefits of implementation and generic factors for all environmental engineering R&D |
| required_metadata | Commission, final version and acceptance; research region, studied time horizons, equivalent delivery assumptions and uncertainty; project sites, activity periods, supply and allocation scope, and inventory cutoff |
| required_quality_disclosure | Measured, estimated and missing resource loads; primary coverage, supplier and asset limitations; material scenario assumptions, reproducibility and excluded effects |
| update_trigger | Reassess on a material change in research question, region or comparison scope, accepted deliverable, supplier arrangement, execution resources or end boundary |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-81125 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=405), printed p. 405, subclasses 81121, 81122 and 81125; [printed p. 410, subclass 81400](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=410) | Classification scope for environmentally sustainable engineering, life cycle assessment, industrial ecology and recycling R&D, distinction from water-treatment process or civil engineering R&D, and own-account originals. |
| oecd-frascati-2015 | handbook | [OECD Frascati Manual 2015](https://doi.org/10.1787/9789264239012-en), chapter 2, paragraphs 2.5–2.20 | Criteria for original qualifying research and transferable or reproducible outcomes. |
| cec-regional-water-2023 | literature | [Chow, DeShazo and Moghaddam, The Energy Implications of Greater Reliance on Direct Potable Reuse Water Recycling in Import-Reliant Regions, CEC-500-2023-026, May 2023](https://www.energy.ca.gov/sites/default/files/2023-05/CEC-500-2023-026.pdf), cover, title verso and preface, contract 300-15-006-03; §§2.1–2.5, Tables 1–6; §3.4, Table 8; §§3.5.1–3.5.2, Table 9 and Figure 11 | First-party evidence of the supplier, recipient, delivered comparative method, equivalent modeled volumes and time-varying electricity and emissions assumptions. Table 8 tests wastewater availability and interfacility independence; §2.5.1 uses break-even treatment of variable downstream distribution and residual management. These are engineering analysis records, with no physical inventory for the research service or recipient acceptance record. |
| ghgp-product-standard-2011 | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/product-standard), chapters 6–9 and 11 | Service inventory scope, boundary, data collection, subdivision, allocation and uncertainty. |
| nist-si-energy | official_guidance | [NIST Guide for the Use of the International System of Units, SP 811, Appendix B.9](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9), energy section | Conversion from kWh to MJ. |
