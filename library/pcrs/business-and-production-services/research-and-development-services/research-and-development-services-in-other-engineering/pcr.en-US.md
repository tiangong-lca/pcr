---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-other-engineering
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Research and development services in other engineering

## 1. Scope and Applicability

This PCR covers an authorized agricultural engineering R&D service to integrate crop and soil sensing, irrigation scheduling, and zone-specific control of a variable-rate center pivot, and to test that integration in an actual experimental field. The principal uncertainty must concern how the integrated irrigation system works in the declared field conditions, such as whether canopy and soil signals can reliably drive zone prescriptions under irregular rainfall. The service includes one versioned evidence package delivered to and accepted by a named recipient. It covers a narrower application within CPC 3.0 subclass 81129, whose scope includes agricultural engineering and other engineering disciplines. See `un-cpc3-other-engineering` and `oecd-frascati-2015`.

USDA ARS records that engineers in Bushland, Texas, developed the Irrigation Scheduling Supervisory Control and Data Acquisition (ISSCADA) system under a Cooperative Research and Development Agreement (CRADA) with Valmont Industries. Under USDA ARS's Florence, South Carolina, project, staff installed sensors, scanned corn plots and used the resulting prescriptions in actual irrigation. The investigators identify Valmont-fabricated steel thermometer brackets at the Florence 2017 beta trial. They report the completed Florence 2016–2019 trial in a paper published 14 October 2020. Its methods distinguish non-irrigating pivot passes for canopy scans from irrigation passes and identify the actual sensor and logger types. The FY 2017 progress report distinguishes actual scans and irrigation from the proposed investigation of changes for humid regions. See `usda-ars-florence-2017`, `oshaughnessy-isscada-beta-2018` and `stone-florence-vri-2020`.

USDA's National Program 211 records an ISSCADA license in 2018, and USDA ARS Texas identifies Valmont Industries as the 2018 licensee in its WERA 1022 accomplishments report. The Federal Laboratory Consortium's 2020 award account identifies Valmont as recipient of the integrated technology through three CRADAs and a patent license and identifies field testing as the focus of the third Valmont CRADA. These establish a real partner and transfer for the integrated research program. The Florence paper documents the actual field work and public reporting. The public records do not identify an agreement line item and signed acceptance for a particular Florence configuration and package version, or its metered inventory. Obtain those records or equivalent signed version-specific scope and acceptance evidence for each modeled package. Keep other trial sites and subsystem partners distinct. See `usda-ars-np211-2019`, `flc-isscada-transfer-2020` and `usda-ars-wera1022-2021`.

Verify novelty relative to the starting practice, creative design of the investigation, genuine uncertainty at inception, systematic execution, and transferable or reproducible findings. Include a technically negative or inconclusive outcome when the recipient accepts delivery of the agreed evidence and limitations. Exclude generic algorithm or mathematical research, generic electronics or power engineering, standalone device development, ordinary crop and variety research, routine irrigation or maintenance, commercial manufacturing and rollout, routine equipment commissioning and demonstrations of a settled design, standalone license transactions, and own-account R&D originals without an identified purchaser or research partner at inception. Accept a separately supplied package inside a broader project only when its test scope, responsible provider and recipient, closed delivery and resource records can be identified independently.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-other-engineering |
| classification_refs | CPC 3.0 81129, narrower agricultural irrigation engineering R&D scope |
| covered_products | Authorized applied engineering R&D for sensor-based scheduling and zone control of variable-rate center-pivot irrigation, with a field-validated evidence package accepted by a named recipient |
| excluded_products | Generic electronics, power engineering or mathematical R&D, ordinary crop research and farming, settled-design commissioning, commercial deployment, equipment manufacture or supply, a patent license alone and own-account R&D originals |
| representative_product | Accepted variable-rate center-pivot irrigation engineering R&D evidence package |
| production_route | Authorized experiment and baseline → integration and instrumented dry and wet field trials → analysis and acceptance → project equipment and inventory closeout |
| market_state | Identifiable agricultural engineering R&D service supplied under a commission or documented research partnership, with one versioned package accepted by the identified recipient |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the evidence of developing and field-testing integrated sensing, scheduling and zone control of variable-rate center-pivot irrigation for a defined agricultural engineering question |
| How much | One accepted versioned R&D evidence package |
| How well | Meet the agreed baseline, configuration, field and comparison coverage, traceable test and calibration records, and reporting of findings, uncertainties and deviations; document recipient acceptance of the version |
| How long or cycle | One authorized work package from baseline and design through the agreed trial period and acceptance, with campaign-caused closeout recorded at the inventory cutoff |
| reference_flow_link | accepted_irrigation_rd |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted variable-rate center-pivot irrigation engineering R&D evidence package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Authorized agreement and package ID/version; provider and named recipient; starting practice and unresolved engineering question; sensor and pivot configuration; locations and plot identifiers with trial dates; comparison and run coverage; result and uncertainty; signed version-specific acceptance; supplier and host boundary; disposition and inventory cutoff |

Record the qualifiers in the foreground dataset metadata or equivalent traceable fields. Count the agreed package once. Trial seasons, plots, scans, prescriptions, prototypes, reports, corrections, software releases, hectares and the patent license are evidence or drivers for that package.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | accepted_irrigation_rd | Number of items | Item(s) | Record 1 Item(s) per accepted package using cp_acceptance. Bind provider, recipient, configuration, completed trial and signed acceptance to the same package ID and version. |
| same_package_basis | all inventory rows | Package count | Item(s) | Use per declared reference flow for every inventory quantity and collection result. Preserve numerator units and original metering boundaries. |
| field_energy_units | field_pivot_electricity, field_pump_electricity, field_controls_electricity, closeout_electricity | Net calorific value | MJ | For metered delivered electricity convert 1 kWh to 3.6 MJ after resolving channel overlap and assigning the attributable share at the same interface and interval. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorized package with named parties, baseline scheduling practice, identified field and comparison plots, prior systems and data, and planned controls and test coverage |
| starting_condition_role | Foreground research boundary from approved design to accepted deliverable and campaign-caused closeout with attributable upstream inventories |
| product_classification_scope | CPC 3.0 81129 limited to integrated agricultural engineering R&D for sensor-controlled variable-rate center pivots tested in the field |
| recursive_input_rule | Link a scope-matched upstream inventory once or expand its underlying activities. Reconcile the interface between the engineering provider, field host, equipment suppliers and partner labs before combining rows. |
| upstream_dataset_requirement | Actual electricity region and delivery interface, verified water source and supply boundary, trial equipment configuration and manufacture, purchased testing boundary, and treatment routes |
| disclosure | State project share and site and season coverage, dry and wet runs, failed and repeated work, research and farm boundaries, acceptance basis, supplier inclusions, crop and equipment disposition, and unresolved inventory |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_experiment | all stages | Include design, sensor integration and calibration, experimental crop setup where needed to create the test conditions, baseline and comparison runs, failed or repeated tests, analysis, verification, delivery and caused closeout. Subdivide unrelated agronomic experiments and routine farm production. Include contemporaneous conventional or rainfed controls only to the extent the experiment caused their preparation, monitoring or operation. | usda-ars-florence-2017; stone-florence-vri-2020; oecd-frascati-2015 |
| boundary_field_operation | field trial | Tag each span or zone and time interval by dry sensing pass, wet application, setup, test comparison, other research or routine farm operation. Meter pivot travel, field electronics and pump operation at separable branches, or reconcile the main meter and included branches. Reconcile prescribed versus applied volume, source withdrawal, and measured or defensibly estimated return to the relevant source separately. Record actual experiment-specific activities even when the tested control strategy applies less water. | oshaughnessy-isscada-beta-2018; stone-florence-vri-2020; ghgp-product-standard-2011 |
| boundary_supplier | bought hardware, partner work and site hosting | Establish whether the supplier provides a fabricated bracket or assembled instrument, a reusable asset, or an experimental service. Represent the supply at its actual handoff with matched geography, configuration and included activities. A component already inside a supplied assembly, or metering and water already inside a provider inventory, must be counted once. A site host or equipment partner may also be the research recipient; use the actual transaction and work records to distinguish these roles. | oshaughnessy-isscada-beta-2018; flc-isscada-transfer-2020; ghgp-product-standard-2011 |
| boundary_end | accepted package and closeout | End at separately evidenced acceptance and attributable installation removal, returns, retention or treatment. Exclude recipient production deployment and future operation and farm yield or water-saving credits. Keep payments, cost sharing, licensing and royalties in financial records. Count only physical flows and eligible supplied activities in the inventory. | usda-ars-np211-2019; flc-isscada-transfer-2020; ghgp-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| field | Design, integration and field validation | required | Every modeled work package; trial resources apply where their actual exchanges are evidenced | Study design and baseline, instrument and zone setup, experimental controls, actual dry and wet tests, and documented failed runs | per declared reference flow |
| closeout | Analysis, delivery and research closeout | required | Every modeled work package; transfer and disposal apply when supported by the package records | Analysis, research acceptance and reconciliation of equipment, farm co-products and waste | per declared reference flow |

Screen each site, trial interval and treatment for other material physical exchanges. Instantiate separate rows for the actual purchased water, self-abstracted surface water, fuel, seed, applied nutrients, field consumables, separate weather instruments, transport, supplier trial work, crop co-products, waste and relevant direct releases where applicable. Document the applicability of each stream, the measurement method and exchange identity. Missing data are gaps. A design specification, scheduled depth, or report table does not independently establish a metered exchange, its source compartment or an amount range.

### Process: Design, integration and field validation (`field`)

#### Inputs

##### Product flows

###### Grid alternating-current electricity for pivot drive (`field_pivot_electricity`)

Field drive demand is attributable for trial traversals, including dry sensing tests. Use the drive channel or a documented split from a common electrical feed.

- Selected flow: Grid alternating-current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Drive-channel delivered energy for actual trial intervals after reconciling common meters, converted to MJ, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_field_energy`
- Sources: `stone-florence-vri-2020`; `ghgp-product-standard-2011`

###### Grid alternating-current electricity for irrigation pump (`field_pump_electricity`)

Conditional on a grid-fed pump serving experimental wet applications. Identify concurrent production use and keep any different energy carrier separate.

- Selected flow: Grid alternating-current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Package share of measured pump-branch delivered energy for wet trial intervals, converted to MJ, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_field_energy`
- Sources: `stone-florence-vri-2020`; `ghgp-product-standard-2011`

###### Grid alternating-current electricity for field controls (`field_controls_electricity`)

Conditional on a grid supply serving the controller, logger or other field electronics. Include attributable idle and charging demand only once. Identify a separate battery, solar or other power supply if used.

- Selected flow: Grid alternating-current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Metered or reconciled field-control branch amount converted to MJ, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_field_energy`
- Sources: `ghgp-product-standard-2011`

###### Wireless infrared canopy thermometer (`field_canopy_irt`)

Count a separately supplied or allocated pivot-mounted infrared thermometer used for canopy scans. The Florence trial used units from Dynamax. Keep a thermometer inside a supplied monitoring assembly within its assembly inventory.

- Selected flow: Wireless infrared canopy thermometer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributed units by serial or lot and actual procurement or asset-use record, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_trial_equipment`
- Sources: `stone-florence-vri-2020`; `oshaughnessy-isscada-beta-2018`

###### Time-domain reflectometry soil-water probe (`field_tdr_sensor`)

Count a discretely supplied or allocated probe used to determine soil water status. The Florence trial documents Acclima TDR-315 probes. A probe embodied in a separately modeled system has no second product entry.

- Selected flow: Time-domain reflectometry soil-water probe
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributed probe units by serial or lot with deployment and use logs, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_trial_equipment`
- Sources: `stone-florence-vri-2020`

###### Field electronic data logger (`field_logger`)

Count the separately supplied or allocated logger collecting field readings and identify its configuration and supply scope. The Florence methods report a Campbell Scientific CR206X coupled to the probes.

- Selected flow: Field electronic data logger
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributed logger units recorded against the metered and supplier boundaries, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_trial_equipment`
- Sources: `stone-florence-vri-2020`

###### Fabricated steel thermometer mount (`field_irt_mount`)

Use for the actual stand-alone fabricated mount supplied for testing. The investigators report Valmont-fabricated mounts at Florence. Include the actual material and fabrication in the matched upstream inventory. If fabricated in the provider's own shop, expand its actual stock and fabrication work.

- Selected flow: Fabricated steel thermometer mount
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributed mount units verified by purchase or partner transfer and issue records, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_trial_equipment`
- Sources: `oshaughnessy-isscada-beta-2018`

###### Center-pivot variable-rate zone controller (`field_zone_controller`)

Use when the control unit for actuating or coordinating irrigation zones is supplied or allocated distinctly from the pivot assembly. Keep components and their preparation already covered by a supplier build within that build.

- Selected flow: Center-pivot variable-rate zone controller
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributed controller units matched to tested configuration and duty records, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_trial_equipment`
- Sources: `usda-ars-florence-2017`; `stone-florence-vri-2020`

###### Center-pivot irrigation machine (`field_pivot`)

Record the load attributable to use of an actual dedicated or shared center pivot for the experimental runs. Establish the assembly boundary before representing the controller, mounted equipment or pump separately.

- Selected flow: Center-pivot irrigation machine
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Dedicated attributable pivot or proven share of a reusable pivot based on compatible lifetime and trial duty records, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_trial_equipment`
- Sources: `stone-florence-vri-2020`; `ghgp-product-standard-2011`

###### Irrigation water pump (`field_pump`)

Use where a dedicated or shared pump is a separate attributable asset and its embodied inventory is outside the pivot assembly and any purchased water supply already linked.

- Selected flow: Irrigation water pump
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Dedicated attributable pump or supported share of a reusable pump based on compatible lifetime and trial operating records, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_trial_equipment`
- Sources: `ghgp-product-standard-2011`

##### Elementary flows

###### Groundwater withdrawal for test irrigation (`field_groundwater`)

Conditional on documented self-abstraction from groundwater for wet tests. Match the environmental source compartment and watershed or aquifer and keep bought water and surface water on separate rows. Establish withdrawal, application and return separately.

- Selected flow: Groundwater
- Flow property / unit: Volume `93a60a56-a3c8-22da-a746-0800200c9a66` / m³
- Amount rule: Actual attributable source withdrawal by compatible meter and interval, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_test_water`
- Sources: `ghgp-product-standard-2011`

### Process: Analysis, delivery and research closeout (`closeout`)

#### Inputs

##### Product flows

###### Grid alternating-current electricity for analysis (`closeout_electricity`)

Record office, computing and storage energy attributable to analysis and accepted handoff where supplied at a distinct load. Use the actual supplier or metered boundary and include each facility and cloud support burden once.

- Selected flow: Grid alternating-current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable metered or evidenced electricity for campaign analysis, reporting and accepted handoff converted to MJ, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_closeout_energy`
- Sources: `ghgp-product-standard-2011`

#### Outputs

##### Product flows

###### Accepted variable-rate center-pivot irrigation engineering R&D evidence package (`accepted_irrigation_rd`)

Record only the accepted version tied to the authorized package, executed configuration, completed field trials and signed recipient receipt.

- Selected flow: Accepted variable-rate center-pivot irrigation engineering R&D evidence package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: `usda-ars-florence-2017`; `stone-florence-vri-2020`; `flc-isscada-transfer-2020`

##### Waste flows

###### Discarded electronic field sensor (`discarded_sensor`)

Use for a separately handled electronic field sensor only when campaign use caused its discard. A retained, transferred or returned unit is recorded with its documented disposition and no waste claim. Separate unlike materials or treatment streams.

- Selected flow: Discarded electronic field sensor
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net weighed amount sent on the evidenced treatment route, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_disposition`
- Sources: `ghgp-product-standard-2011`

###### Discarded fabricated steel thermometer mount (`discarded_mount`)

Use for the separately sorted steel mount stream actually discarded by the campaign, with measured mass and actual treatment route.

- Selected flow: Discarded fabricated steel thermometer mount
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net weighed mount scrap handed off on the evidenced treatment route, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_disposition`
- Sources: `oshaughnessy-isscada-beta-2018`; `ghgp-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_subdivision | trial and production operations | Directly assign dedicated trials, experimental comparison work and dedicated components. Split research and commercial operations by verified electricity and water meters, test intervals, equipment duty and zone events before allocating shared loads. Keep failed and aborted runs used to investigate the engineering question in the research package. | stone-florence-vri-2020; ghgp-product-standard-2011 |
| allocation_shared | nonseparable facility loads, field assets and supplier activity | Where subdivision cannot resolve overlap, use a documented physical driver reflecting the source of the shared load. Prefer metered load contribution, then calibrated load-weighted operating minutes for variable power or tested flow multiplied by wet duration for a common water feed. For reusable embodied equipment use attributable test utilization divided by evidenced lifetime utilization on the same duty basis. Reconcile all uses and explain uncertainties in allocation. Unknown load, withdrawal or lifetime shares remain incomplete where material. | ghgp-product-standard-2011 |
| allocation_outputs | evidence package, crops and equipment | Treat the report, software configuration and experimental data as one deliverable under a single acceptance. Record the actual crop and equipment destinations. If harvested crop or hardware is a separately useful co-product, first subdivide its attributable activities, then document any remaining physical causal allocation, or justify another basis where a physical relationship cannot be established. Where no co-product leaves, still include the documented attributable treatment of research material. Report comparative yield and water outcomes as technical findings outside the inventory; apply no avoided product or avoided use credit. | oecd-frascati-2015; stone-florence-vri-2020; ghgp-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_field_energy | field | Pivot travel, test irrigation pump and field controls | Trial log, submeter and load ledger | Package and run ID; zone and timestamps; dry or wet; meter and branch; readings; drive and pump status; voltage and market; concurrent loads; trial comparison or production | Join controller history and zone logs to calibrated submeter readings for drive, pump and electronics. For the same interval reconcile upstream meter totals and remove duplicate channels. Retain credible measured load-driver evidence for any split. | kWh | Each run and meter interval including setup and failed passes | Installation and field work through last attributable run | Each actual test site and common pump or electrical feed | per declared reference flow | Calibration, interval alignment, controller state, branch map and total reconciliation |
| cp_trial_equipment | field | Instruments, brackets, controller, pivot and pump | Receiving, configuration, asset and use records | Asset ID or lot; operating version and build; received unit status; recipient and provider; supplier inventory inclusions; test and other duty; lifetime basis; final custody | Match received, provided or fabricated items to the actual installation and run logs. Compare vendor assembly breakdown with the asset boundary before splitting off any component. Establish matched asset-use and lifetime records for durable items. | Item(s) | At procurement, integration, replacement or reuse; on each asset-use booking | Procurement and integration through trial completion and closeout | Each field, integration shop and relevant supplier or host | per declared reference flow | Serial or lot linkage, actual configuration, supplier boundary ledger and duty/lifetime support |
| cp_test_water | field | Test water | Meter, source, zone and return records | Water source type and site; pump or purchase boundary; meter ID; run and zone; valve and pump status; abstraction and application readings; rainfall; production and experimental loads; return quantity and destination | Trace source and supply, timestamp withdrawal and wet application volumes, and reconcile with run, zone and source records. Evaluate qualifying returns separately by destination and period. If the feed is shared, document nonresearch volume and any calibrated allocation driver. For dry passes verify valve and pump state and separately meter any unrelated pumping. | m³ | Each relevant run or compatible meter interval | Actual trial draw and applicable return period | Each intake, test site and return receiving compartment | per declared reference flow | Source documentation, meter calibration, period and zone linkage, water balance |
| cp_closeout_energy | closeout | Analysis and handoff power | Workload evidence and electricity meter | Meter and reporting site; load and time; workloads; matching provider inventory; included services and overlap | Tie metered circuits or evidenced metered power and duration to analysis, reporting and handoff. Reconcile with field and supplier loads in the same facility. Include the service provider or cloud boundary only once. | kWh | Each evidenced workload or billing interval | Analysis through accepted handoff and attributable closeout | Each reporting site or contracted computing facility | per declared reference flow | Measured power boundary, workload linkage and provider coverage evidence |
| cp_acceptance | closeout | Accepted research evidence package | Authorization, test and recipient records | Agreement and scope identifier; parties and roles; baseline; tested configuration and deviations; versioned report, run evidence and uncertainties; acceptance signatory and date; territory and dates | Join the signed scope, actual trial records and versioned delivery manifest to signed acceptance by the named recipient. Recognize one accepted complete deliverable version for the agreed package. Preserve its included configurations and signed deviations. | Item(s) | Once per accepted package | Authorized start through acceptance | Responsible provider, recipient and named test sites | per declared reference flow | Signed agreement or equivalent authorization, version-linked manifest and acceptance, traceable field evidence |
| cp_disposition | closeout | Test equipment and crop disposition | Inventory and destination ledger | Item ID; custody; stream and net mass where material; recipient; date; treatment or use; crop fate; supplier overlap | Match every trial item to continued use, return, transfer, or independently weighed discard. Link segregated waste to manifests or equivalent source and destination receipts. Document harvested crop destination and any useful output. | kg for each weighed discard | Each movement and at package reconciliation | Installation through package-caused closeout | Test grounds, custody holders and treatment sites | per declared reference flow | Item reconciliation, calibrated mass, transfer and disposition receipts |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_energy | field_pivot_electricity, field_pump_electricity, field_controls_electricity, closeout_electricity | Within each metering interval add nonoverlapping attributable readings by interface and multiply delivered kWh by 3.6 to calculate MJ. Allocate only the residual shared load after removing separately counted channels. | cp_field_energy; cp_closeout_energy | MJ per declared reference flow by interface and load | ghgp-product-standard-2011 |
| calc_assets | separately supplied or reused equipment | Full dedicated procurement follows the evidenced scope and disposition, and excludes components already in an assembly. For a shared reusable asset multiply one asset's matched embodied inventory by package duty divided by its evidenced total lifetime duty on the same basis. Separate its operating inputs and waste. | cp_trial_equipment; cp_disposition | Attributable Item(s) per declared reference flow by asset | ghgp-product-standard-2011 |
| calc_water | field_groundwater and other documented source routes | Sum attributable metered source withdrawals for actual trial draws, separating sources. Reconcile measured application, storage changes and eligible returns within the declared boundaries; a prescription, rainfall, yield or percentage saving supplies no withdrawal or return value. | cp_test_water; cp_field_energy | m³ per declared reference flow by source, application and return boundary | stone-florence-vri-2020; ghgp-product-standard-2011 |
| calc_delivery | accepted_irrigation_rd | Count the uniquely accepted in-scope package once across all trials, versions, payments and participating organizations. | cp_acceptance | 1 Item(s) per declared reference flow | oecd-frascati-2015; ghgp-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_eligibility | reference product | Show documented engineering uncertainty, experimental comparisons, characterized field and control conditions, finished work and acceptance linked to the exact work package. Separate the research contribution from equipment sales, license and deployment. | Authorization, baseline, test and run records, versioned deliverable and signed acceptance |
| dq_traceability | trial activity | Reconcile test and control plot operation, dry versus wet passes and applicable runs with the site, time, equipment and checked meter boundaries. Preserve unresolved quantity, boundary or exchange identity as an explicit gap without a default. | Configuration and run logs, calibration, market or source records and evidence of coverage |
| dq_overlap | bought supply, site services and effects | Reconcile duplicated assembly components, primary supplier methods, shared assets, water and electrical meters, treatment volumes and crop disposition. Distinguish measured and estimated quantities. Capture needed agronomic trial inputs separately, with suitable route and release evidence. | Procurement and host records, utilization and supplier inventories, custody, source and time reconciliation |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_package | reference product and denominator | Require signed authorization or equivalent approved scope, named parties and roles, an unresolved engineering question, actual agricultural engineering experiments and one signed accepted version. Use 1 Item(s) per declared reference flow for the package. Hold incomplete foreground eligibility if the public report or license is all that is available. | un-cpc3-other-engineering; oecd-frascati-2015; flc-isscada-transfer-2020 |
| validate_utilities | electricity and water | Match the trial interval and continuity across dry and wet runs, controls and routine operation. Check electricity channel sums, volume units, water source and return compartment. Investigate apparent test withdrawals on dry passes, missing or overlapping boundaries, and unsupported estimates. An unknown amount or identity is inconclusive for the applicable inventory. | stone-florence-vri-2020; ghgp-product-standard-2011 |
| validate_materials | trial equipment, supplies and outputs | Verify actual interface and compatible lifetime allocation, project-caused input, distinctly measured discard and crop disposition. Reject double counting between a booked supplier scope and expanded components and between provider and host inventories. Do not treat the research result as a physical saving or an avoided product. | oshaughnessy-isscada-beta-2018; ghgp-product-standard-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Service inventory per accepted variable-rate center-pivot irrigation engineering R&D evidence package |
| downstream_use | Attributable research procurement or project inventories |
| allowed_use | Compare only packages with equivalent engineering objective, field and control coverage, responsibility for hardware and site work, quality threshold and system boundary |
| excluded_use | Crop or irrigation service inventories, generic electronics and software development, field equipment manufacture, water-saving credits and forecasts, licenses or routine deployment |
| required_metadata | Agreement, named parties, package version and signed acceptance, technical baseline and question, configuration, test period, site, treatments and runs, supplier and shared-load boundaries, source water, applied volume and returns, equipment and crop disposition |
| required_quality_disclosure | Test and production split, meter and allocation lineage, measured and estimated amounts, comparability, uncertainties, unresolved identities or gaps and their effects on completeness |
| update_trigger | Change in technical objective, test configuration and coverage, service responsibility, water and energy supply, acceptance scope, inventory or disposition boundary |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-other-engineering | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=406), subclass 81129, PDF p. 406 | Agricultural engineering is within this broader engineering R&D subclass. |
| oecd-frascati-2015 | handbook | [OECD Frascati Manual 2015](https://doi.org/10.1787/9789264239012-en), §§2.5–2.20 and 2.47–2.50 | R&D criteria and distinction between experimental prototypes and routine implementation or testing. |
| usda-ars-florence-2017 | official_guidance | [USDA ARS project 6082-13000-010-00D, FY 2017](https://www.ars.usda.gov/research/project?accnNo=432460&fy=2017), Progress Report, sub-objective 1a | Names the Bushland development CRADA with Valmont and records actual Florence installation, scans and use of prescriptions. Later proposed work and unrelated experiments are separate. |
| oshaughnessy-isscada-beta-2018 | literature | [O'Shaughnessy et al., Adapting a VRI Irrigation Scheduling System for Different Climates, 2018](https://www.irrigation.org/IA/FileUploads/IA/Resources/TechnicalPapers/2018/Adapting_Site-Specific_Irrigation_OSHAUGHNESSY.pdf#page=4), Figure 2(a) and instrumentation paragraph | Investigators document Florence 2017 beta layout and Valmont-fabricated mounts installed there. Site configurations and later subsystem modifications are location-specific. |
| stone-florence-vri-2020 | literature | [Stone et al., A Variable-Rate Irrigation Decision Support System for Corn in the U.S. Eastern Coastal Plain](https://www.ars.usda.gov/ARSUserFiles/60820500/Manuscripts/2020/Man1097.pdf#page=2), doi:10.13031/trans.13965, pp. 1296–1297, Materials and Methods, and pp. 1302–1303, conclusions; [USDA publication date record](https://www.ars.usda.gov/research/publications/publication/?seqNo115=372341) | Documents the completed Florence 2016–2019 trial, instruments, treatments and dry traversals in the report published 14 October 2020. It provides technical findings and experimental quantities without an attributable service LCI or recipient acceptance. |
| usda-ars-np211-2019 | official_guidance | [USDA ARS National Program 211 FY 2019 annual report](https://www.ars.usda.gov/ARSUserFiles/np211/NP211%20draft%20Annual%20Report%20FY19%20Final.pdf#page=5), p. 5, 2019 awards paragraph | Records a 2018 ISSCADA license to a center-pivot manufacturer and distinguishes the participating research units. It does not disclose accepted package versions. |
| flc-isscada-transfer-2020 | official_guidance | [Federal Laboratory Consortium, Sensor Based Variable Rate Irrigation Control Increases Crop Water Productivity](https://federallabs.org/flc-highlights/awards/sensor-based-variable-rate-irrigation-control-increases-crop-water-productivity-e5e3acd80aaa61181e17c9b9f0c44656), 2020 National Technology Focus award, transfer paragraphs | Identifies Valmont as transferee of integrated ISSCADA through three CRADAs and a patent license, identifies the field-testing role of the third Valmont agreement and distinguishes Dynamax and Acclima subsystem partnerships. No agreement exhibit or signed acceptance for a Florence version is published here. |
| usda-ars-wera1022-2021 | official_guidance | [WERA 1022 Multistate Research Activity Accomplishments Report](https://nimss.org/seas/52024), USDA-ARS Texas paragraph on ISSCADA | The participating USDA ARS team identifies Valmont Industries as the 2018 licensee and distinguishes the multistate research trials from other development projects. |
| ghgp-product-standard-2011 | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/product-standard), chapters 6–9 and 11 | Service unit, attributable inventory boundary, site-specific evidence, physical allocation, and accounting separated from avoided-impact claims. |
