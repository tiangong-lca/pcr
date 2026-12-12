---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-electronic-engineering
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Research and development services in electronic engineering

## 1. Scope and Applicability

This PCR covers an externally commissioned bench research campaign to characterize prototype silicon-carbide UV photodiode-array readout electronics for scientific optical instrumentation. The service answers a documented electronic measurement question, such as whether the coupled readout can distinguish detector dark current from measurement-chain noise under declared bench conditions. The NASA SBIR award 80NSSC23CA084 documents commissioned experimental sensor/readout variants and experimental validation. A related study supported by this and other awards shows an initial detector-current result limited by measurement-chain noise and describes further coupled-readout characterization. The award and study establish the research route. A particular campaign's acceptance and environmental inventory require project records. See `nasa-sbir-uv-readout-2023`, `saxena-sic-uv-instrumentation-2025` and `un-cpc3-electronic-engineering`.

Require contemporaneous evidence of the original baseline, a novel knowledge objective in electronic readout, a creative investigation, an uncertain result at inception, systematic experimental records, and transferable or reproducible findings. An accepted negative or inconclusive result qualifies when the agreed work, evidence and limitations are delivered and accepted. Routine calibration, conformance, acceptance or qualification tests on a settled design and assembly or standard integration of commercial parts for their known purpose fall outside this scope. See `oecd-frascati-2015`.

Exclude R&D whose principal question concerns power generation, storage, transmission, power conversion or drives, telecommunications networks or radio links, and semiconductor material or wafer-process development as the research service itself. Exclude deployment, volume fabrication or sale of electronic devices, field sensing as a service, and own-account creation of an original for sale without a contracted or known buyer at inception. Qualify a separately identifiable bench package within a larger contract only with its own research scope, acceptance and attributable resource records.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-electronic-engineering |
| classification_refs | CPC 3.0 81124, narrower coverage |
| covered_products | Commissioned laboratory experimental development and bench characterization of prototype SiC UV photodiode-array readout electronics, with an accepted research evidence package |
| excluded_products | Electrical power engineering R&D, telecom networks or radio-link work, materials and wafer-process development as the research service, routine testing, standard integration, electronics manufacture or supply, field monitoring and own-account R&D originals |
| representative_product | Accepted commissioned UV sensor readout research campaign package |
| production_route | Commissioned question and baseline → bench setup and electronics trials → evidence interpretation and acceptance → prototype disposition and inventory closeout |
| market_state | One versioned research evidence package accepted under a commission for a named recipient |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the documented findings of a commissioned prototype UV photodiode-array readout bench campaign |
| How much | One accepted campaign package |
| How well | Agreed configurations and test coverage, baseline, traceable run records and calibration references, findings with uncertainty and limitations, plus client acceptance of the evidence package |
| How long or cycle | One actual campaign from authorized start through acceptance, with campaign-caused prototype disposition recorded at inventory closeout |
| reference_flow_link | accepted_campaign |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted commissioned UV sensor readout research campaign package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Commission and package ID/version; commissioning party; original baseline and unresolved electronics question; optical sensing purpose and prototype variants; agreed test coverage and conditions; actual sites and dates; result and uncertainty; acceptance record; supplier and shared-load boundary; prototype disposition and inventory cutoff |

Record qualifiers in dataset metadata or an equivalent field. Count the accepted campaign once. Reports, revisions, data files, tests, prototype units and staff hours are evidence or drivers for that campaign.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items | item | Record 1 item per accepted campaign using cp_delivery. Use one campaign ID for scope, activity and acceptance. |
| same_campaign_basis | all inventory rows | Campaign package count | item | Use per declared reference flow for each exchange and collection result. Preserve raw numerator units. |
| energy_conversion | electricity rows | Net calorific value | MJ | Preserve the actual delivered electricity interface and convert its metered 1 kWh to 3.6 MJ using the same measurement interval and boundary. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorized commission with starting prototype status, supplied items, prior data, bench sites and equipment identified |
| starting_condition_role | Foreground campaign collection boundary with attributable upstream supply and treatment inventories |
| product_classification_scope | CPC 3.0 81124 limited to commissioned UV sensor readout laboratory campaigns |
| recursive_input_rule | For purchased R&D used by the campaign, link one scope-matched upstream inventory or expand its primary records in the model. Reconcile shared steps once across provider and internal ledgers. |
| upstream_dataset_requirement | Actual electricity market and delivery interface, supplied hardware build and sourcing, attributable equipment embodied inventories, supplier activity scope and waste treatment route |
| disclosure | Report scope, site and period, failed and repeated trials, project and service boundaries, comparability limits, prototype disposition and unresolved upstream layers |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_research_campaign | all campaign processes | Include question planning, bench setup, exploratory trials and reruns, evidence analysis, acceptance and attributable prototype disposition. Charge aborted variants and troubleshooting to the campaign if used to investigate its question. Subdivide and exclude later routine compliance, manufacturing and field deployment. | un-cpc3-electronic-engineering; oecd-frascati-2015; nasa-sbir-uv-readout-2023 |
| boundary_facilities | bench and reporting | Include directly metered instruments, workstations and any actual facility support such as ventilation or cooling allocated to campaign occupancy and equipment load. Screen separately metered heat, water, refrigerant loss and campaign-specific freight and instantiate each actual exchange separately. Identify instrument manufacture, operating energy and building services at their own metering and dataset boundaries. | ghgp-product-standard-2011 |
| boundary_prototype_supply | prototype and supplier records | Record actual received prototype hardware and its attributable upstream build, including separable wafer work where embodied in received devices, or use one documented supplier inventory that covers the same scope. Keep inventory for dedicated builds, including prototypes later discarded. A customer-supplied device still needs a documented burden and disposition basis. Separate a fabrication campaign sold as its own service. | nasa-sbir-uv-readout-2023; saxena-sic-uv-instrumentation-2025; ghgp-product-standard-2011 |
| boundary_disposition | prototype closeout | Reconcile each prototype as retained, returned, transferred, or discarded. Route campaign-caused discards through documented collection and treatment. Report a pending or unknown destination as a gap. Exclude the recipient's later operation, deployment, use of the findings and end-of-life occurring in a separate product life cycle. | oecd-frascati-2015; epa-warm-electronics-2023; ghgp-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| bench | Bench setup, prototype integration and experimental characterization | required | All eligible campaigns, including failed and repeated runs | Foreground laboratory work and attributable facility support | per declared reference flow |
| closeout | Analyze evidence, deliver the package and reconcile prototypes | required | All eligible campaigns, with disposition rows conditional on actual movements | Documentation, waste routing and reference output | per declared reference flow |

Separate purchased subassemblies only where they cross the declared boundary as distinct inputs. Screen each site and period for material actual exchanges omitted by the conditional cards. Confirm genuine absence from records, and flag unknowns before any completeness claim. For purchased specialized characterization, link the measured supplier inventory once or expand its disaggregated records into the relevant stage.

### Process: Bench setup, prototype integration and experimental characterization (`bench`)

#### Inputs

##### Product flows

###### Grid alternating-current electricity (`bench_electricity`)

Record delivered grid electricity to the bench for actual instruments, powered fixtures, optical test equipment and workstations, plus the share of electrically supplied room support. Retain the actual region and delivery interface. Enter separately any distinct supply interface or nonelectric support that applies.

- Selected flow: Grid alternating-current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable delivered amount from cp_lab_energy, per declared reference flow. Convert to MJ using energy_conversion.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_lab_energy`
- Sources: `ghgp-product-standard-2011`

###### Populated prototype readout printed circuit board (`bench_pcb`)

Conditional on receipt as a single populated readout board from an external source. Record its actual assembly configuration and supplied inventory. For in-house board assembly, expand the actual bare board and introduced components and attributable assembly activity instead of entering this purchased assembly.

- Selected flow: Populated prototype readout printed circuit board
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Actual attributable boards received and assigned by serial or lot in cp_prototype, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_prototype`
- Sources: `saxena-sic-uv-instrumentation-2025`

###### Packaged SiC ultraviolet photodiode array (`bench_detector`)

Conditional on a packaged array crossing the boundary as a distinct test specimen, including customer supply. Record assembly state and actual upstream build. Count an array installed on a received populated board inside the board inventory only.

- Selected flow: Packaged SiC ultraviolet photodiode array
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Actual attributable distinct packaged arrays received and assigned in cp_prototype, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_prototype`
- Sources: `nasa-sbir-uv-readout-2023`; `saxena-sic-uv-instrumentation-2025`

###### Digital oscilloscope (`bench_oscilloscope`)

Conditional on an actual digital oscilloscope whose embodied production inventory is not included in a supplier service. Attribute use by verified instrument booking and lifetime records. Screen other instruments, including optical and data acquisition equipment, as separate assets if applicable.

- Selected flow: Digital oscilloscope
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable instrument fraction derived from cp_instrument, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_instrument`
- Sources: `ghgp-product-standard-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Analyze evidence, deliver the package and reconcile prototypes (`closeout`)

#### Inputs

##### Product flows

###### Grid alternating-current electricity (`closeout_electricity`)

Record delivered grid electricity for attributable workstation analysis, data consolidation and documentation. Account for campaign-specific electrically powered site support where material and disjoint from the bench ledger.

- Selected flow: Grid alternating-current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable delivered amount from cp_closeout_energy, per declared reference flow. Convert to MJ using energy_conversion.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_closeout_energy`
- Sources: `ghgp-product-standard-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted commissioned UV sensor readout research campaign package (`accepted_campaign`)

The reference product is one uniquely identified version accepted against the contracted research scope. Verify delivery using cp_delivery and preserve linked evidence even if the experiment fails to distinguish detector current from readout noise.

- Selected flow: Accepted commissioned UV sensor readout research campaign package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery`
- Sources: `nasa-sbir-uv-readout-2023`; `oecd-frascati-2015`

##### Waste flows

###### Discarded populated prototype readout printed circuit board (`discarded_pcb`)

Conditional on actual discard. Record populated board mass and receiving route, including mounted items remaining on the board. Reconcile retained or returned boards outside the discarded mass.

- Selected flow: Discarded populated prototype readout printed circuit board
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Traceable net mass from cp_disposition, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_disposition`
- Sources: `epa-warm-electronics-2023`

###### Discarded packaged SiC ultraviolet photodiode array (`discarded_detector`)

Conditional on a separate discard of the packaged array, identified and weighed apart from any board. Identify actual destination and handling documentation.

- Selected flow: Discarded packaged SiC ultraviolet photodiode array
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Traceable net mass from cp_disposition, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_disposition`
- Sources: `epa-warm-electronics-2023`

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_subdivide | dedicated and shared campaign inputs | Assign dedicated equipment runs, prototype purchases, and campaign-specific supplier activity directly. Subdivide shared processes with meters, bookings and supplier line items before allocating a common pool. Keep failed iterations with the beneficiary campaign. | ghgp-product-standard-2011 |
| allocation_shared | room loads and reusable equipment | Allocate only the non-overlapping share of room or shared equipment operating inventory. Use measured equipment contribution to load where possible; use load-weighted occupied time for unmetered variable load, or conditioned bench-area time for a demonstrably stable room baseload. Reconcile other users and idle capacity. For reusable equipment embodied inventory use campaign booked operating and setup hours divided by supported lifetime hours on the same basis. Document evidence and vary uncertain drivers; an unsupported material share leaves completeness open. | ghgp-product-standard-2011 |
| allocation_outputs | delivered evidence and physical artifacts | Treat the inseparable report, data, and interpretation as one service output. Document rights and the disposition of incidental prototypes. If hardware is independently delivered as a valuable product, subdivide its production and justify any residual causal allocation; flag cases whose shares cannot be reconciled. Keep discarded boards on actual treatment routes and exclude avoided device manufacture, hypothetical future savings, and recovered-material substitution credits. | oecd-frascati-2015; ghgp-product-standard-2011; epa-warm-electronics-2023 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_lab_energy | bench | Bench electricity and room support | Meter and facility ledger | Meter ID and boundary; paired readings; timestamps; equipment state; campaign and room bookings; unrelated and idle loads; supply geography and interface | Collect plug or circuit interval data for bench loads, including setup and failed trials. Reconcile facility readings on matching intervals and separate the plug loads already counted. | kWh | Each run and coincident meter interval | Authorized campaign start to last bench activity | Each lab and separately metered facility zone | per declared reference flow | Meter calibration, time alignment, facility totals and documented causal shares |
| cp_prototype | bench | Purchased or customer-supplied specimens | Procurement, build and stock ledger | Item ID; version; serial or lot; quantity; supplied configuration; supplier scope and location; assigned project; retained stock or transfer | Join receipts and build records to specimen IDs and project use. Reconcile discrete builds, incoming populated boards and separately purchased devices with supplier inventory. | item | Each receipt, build or transfer | Campaign procurement through bench close | Each lab and in-scope supplier | per declared reference flow | Item-level reconciliation, supplier bill of materials or documented supply inventory |
| cp_instrument | bench | Reusable digital oscilloscope | Asset and booking records | Instrument asset ID and configuration; setup and use hours; supported lifetime hours on same basis; equipment production inventory; other project use | Join calibrated instrument booking and run logs and verify lifetime basis using maintenance and utilization records. Collect operating energy separately at its actual interface. | item | Each booked setup or run; lifetime basis at closeout | Campaign bench work and documented service life | Each laboratory asset used | per declared reference flow | Asset register, run records, service-life evidence and share sensitivity |
| cp_closeout_energy | closeout | Analysis and report electricity | Meter and workload ledger | Workstation ID; metering boundary; paired readings; timestamps; assigned analysis and reporting workload; shared-load drivers | Collect dedicated meter intervals or group device and campaign workload records with supported measured power and utilization. Screen related facility support through the same ledger and reconcile overlap with bench electricity. | kWh | Each attributable workload interval | Evidence analysis through acceptance and disposition closeout | Each reporting site | per declared reference flow | Meter records, workload mapping, provenance and overlap check |
| cp_delivery | closeout | Accepted campaign package | Commission and acceptance record | Campaign ID; commissioned scope; baseline; version; agreed runs and deviations; data and findings; uncertainty; admissible exclusions; recipient and dated acceptance | Join the commission to the run manifest and one accepted final package. Keep formally accepted null or inconclusive findings with their limitations. | item | Once at acceptance | One authorized campaign | Commissioned performer and recipient | per declared reference flow | Versioned package checklist and client acceptance record |
| cp_disposition | closeout | Discarded prototypes | Stock and disposal ledger | Specimen ID; final disposition; separately weighed waste stream; net mass and date; recipient and destination; transport and actual treatment evidence | Match discarded items to inventory and waste receipts and track retained or returned items separately. Use measured net mass by stream and preserve the routing record. | kg | Each movement and final reconciliation | Campaign closeout and evidenced route for its discards | Each lab and receiving treatment chain | per declared reference flow | Calibrated scale or lot-matched weight record, outbound manifest and receiving evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calculate_campaign_energy | bench_electricity, closeout_electricity | Sum attributable metered kWh and non-overlapping allocated kWh for the covered periods. Multiply by 3.6 MJ/kWh. Charge direct intervals and facility shares once across the stages. | cp_lab_energy; cp_closeout_energy | MJ per declared reference flow | ghgp-product-standard-2011 |
| calculate_room_share | bench_electricity, closeout_electricity | Separate directly metered loads already counted. Multiply the relevant measured common pool by the campaign's supported load-weighted occupied time share for variable load or stable room baseload by conditioned bench-area time share. Use matching intervals and disclose idle and unresolved shares. | cp_lab_energy; cp_closeout_energy; facility and booking records | Attributable facility electricity per declared reference flow | ghgp-product-standard-2011 |
| calculate_instrument_share | bench_oscilloscope | Divide eligible campaign setup and booked use hours by supported total lifetime hours on the same basis and apply that share to the instrument production inventory. Reconcile shared use records and disclose uncertainty in the lifetime estimate. | cp_instrument | Instrument item fraction per declared reference flow | ghgp-product-standard-2011 |
| calculate_waste_stream | discarded_pcb, discarded_detector | Sum net mass of matched discarded items by waste stream and actual route; include a mounted detector in the board waste mass unless the detector is removed and weighed as a distinct discard. Link collection and treatment once for each measured stream. | cp_disposition; cp_prototype | kg per declared reference flow by stream | epa-warm-electronics-2023; ghgp-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_research_evidence | all campaigns | Establish commissioned scope and the five R&D criteria at inception. Reconcile test conditions, baseline, repeat or failed runs, performance results and uncertainties to the version accepted by the recipient. | Commission, test plan, run logs, calibration record, data and acceptance |
| dq_inventory_reconciliation | facility, equipment, purchased activity and waste | Reconcile site, period and item/routing boundaries before declaring completeness. A missing supplier layer, facility share, equipment lifetime or treatment route is unknown until supported. Use only a documented geographically and technologically representative supply or treatment dataset. | Bounded meter and purchase ledger, equipment utilization, supplier scope, receiving evidence, gap and sensitivity record |
| dq_no_defaults | all exchanges | Use actual records or a documented supported estimate and label the distinction. Research award amount, claimed electronics performance and research hours alone supply no inventory factor. | Data provenance, applicability and estimate register |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_eligibility | reference product | Require a named commissioning party, original performance uncertainty, evidence for the five R&D criteria, defined bench work and one accepted versioned evidence package. Reject routine tests without a research question and hold when acceptance cannot be evidenced. | un-cpc3-electronic-engineering; oecd-frascati-2015 |
| validate_denominator | reference and all exchanges | Reconcile the package ID and amount of 1 item against the commissioned campaign and its acceptance. The inventory denominator is the same one accepted campaign, with recorded setup, failed work, successful work and closeout. | ghgp-product-standard-2011 |
| validate_shared_and_discard | facility, equipment and prototype records | Check meter and supplier allocation for overlap, compatible equipment time units and substantiated lifetime, and a disposition for each specimen. Confirm the waste exchange matches physical stream, net mass and actual route with no assumed avoided impacts. Report missing bases as inconclusive for the affected inventory. | ghgp-product-standard-2011; epa-warm-electronics-2023 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Service inventory per accepted commissioned UV sensor readout bench campaign package |
| downstream_use | Research supply and project inventories for comparable commissioned laboratory work |
| allowed_use | Compare only campaigns with equivalent question, scope, test coverage, prototype responsibility, acceptance conditions and inventory boundary |
| excluded_use | Standalone electronics products, routine testing, field monitoring, device performance certification, forecasts of downstream savings |
| required_metadata | Commission, version and acceptance, site and dates, baseline and research uncertainty, configurations, run coverage, material and facility attribution, supplier coverage, disposition and treatment route |
| required_quality_disclosure | Measured versus estimated activities, unmeasured or excluded processes, evidence quality, uncertainty, allocation sensitivity and limits on coverage and comparability |
| update_trigger | Material change to experiment route, facilities, scope and acceptance, purchased prototype responsibility or disposal route |

## 11. Data Sources

| source_id | type | reference | Use |
| --- | --- | --- | --- |
| un-cpc3-electronic-engineering | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), printed p. 405 (81123 and 81124), and subclass 81400 | Distinguishes electronics instrumentation and electro-optical R&D from adjacent electrical engineering and own-account originals. |
| oecd-frascati-2015 | handbook | [OECD Frascati Manual 2015](https://doi.org/10.1787/9789264239012-en), §§2.5–2.20, 2.47–2.50, 2.112–2.113 | R&D criteria, prototyping and research reports, separation of routine testing and follow-on production. |
| nasa-sbir-uv-readout-2023 | official_guidance | [NASA SBIR Phase II: Integrated SiC Photodiode Arrays for UV-Spectroscopic Applications, contract 80NSSC23CA084](https://www.sbir.gov/awards/204321) | Primary award record and proposed work for a commissioned experimental readout evaluation. No campaign acceptance or inventory quantities. |
| saxena-sic-uv-instrumentation-2025 | literature | [Saxena et al. Innovative SiC ultraviolet instrumentation development with potential applications for the Habitable Worlds Observatory](https://doi.org/10.1117/1.JATIS.11.4.042225), section 5, figures 6–7 and acknowledgments | Primary technical evidence of PCB-related integration, preliminary measurement limits and planned coupled-readout experiments in related work funded by multiple projects including the cited award. No contract acceptance or LCI. |
| ghgp-product-standard-2011 | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/product-standard), chapters 6–9 and 11 | Unit of analysis, boundary, primary data, subdivision, physical allocation and omission of avoided impacts from the attributional inventory. |
| epa-warm-electronics-2023 | official_guidance | [US EPA WARM Version 16, Electronics](https://www.epa.gov/system/files/documents/2023-12/warm_electronics_v16_dec.pdf), chapter 1 | Discernible circuit-board waste and treatment pathway evidence. WARM scenario factors and credits are outside this inventory. |
