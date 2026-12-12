---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-chemical-engineering
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Research and development services in chemical engineering

## 1. Scope and Applicability

This PCR covers a commissioned chemical-process R&D package that investigates how liquid-solvent post-combustion CO₂ capture responds to variable loading representative of natural-gas power generation. The service combines actual bench-scale absorption and solvent-regeneration experiments with chemical-process modeling checked against the measured results. It applies to an identifiable package for a named external recipient. The principal research question concerns dynamic separation and regeneration, including a documented unresolved question at the start. Require records of the prior baseline, novel objective, creative approach, initial outcome uncertainty, systematic investigation, and transferable or reproducible findings. A recipient can accept a negative or inconclusive finding when the agreed research and its limitations are documented. See `un-cpc3-chemical-engineering` and `oecd-frascati-2015`.

Under DOE/ARPA-E award DE-AR0001307, Research Triangle Institute was the prime award recipient and performed research with partners for DOE/ARPA-E. The signed cover of its final technical report records submission on December 30, 2022, and the DOE archive provides public custody evidence. The final report documents actual solvent-property measurements for natural-gas flue-gas conditions and Phase 1 testing at RTI using conventional and intensified bench configurations. The intensified route used a rotating packed-bed absorber with two-stage flash regeneration. The report describes up to 98% capture in the intensified bench tests and reports that the rotating packed-bed model overpredicted experimental results. The experimental maximum and the NAS capture rate of the same numerical value selected in a separate economic scenario describe different cases. It also records delivery of process diagrams and state-point data. Treat the conventional and intensified trials as separate measured run sets and the dynamic model and computational fluid dynamics as associated analysis with a limited validation domain. Full-plant simulation and economic and grid scenarios describe a proposed system. The project announcement and annual report corroborate award scope and selection. The public documents provide no version-specific recipient acceptance record or complete campaign inventory. See `rti-dynamic-solvent-2022`, `arpa-e-fleccs-selection-2020` and `arpa-e-fy2020-report`.

Exclude software development or desk-only modeling without paired bench evidence, environmental monitoring or policy studies, routine solvent qualification or compliance testing, and separate solvent production or licensing. Exclude commercial plant design for deployment, construction, operation, sale of utilities, and CO₂ capture, transport or storage sold as operational services. Within a wider award, select only the separately defined R&D package for which recipient acceptance and attributable operations can be traced.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-chemical-engineering |
| classification_refs | CPC 3.0 81122 covers chemical engineering R&D including carbon capture engineering. This method covers the narrower commissioned bench-tested solvent capture and paired process-model R&D service. |
| covered_products | Commissioned dynamic liquid-solvent CO₂ capture bench and process-model research with one recipient-accepted evidence package |
| excluded_products | Software-only investigation, standalone environmental research, routine qualification, solvent manufacture or licensing, commercial plant engineering or deployment, and operational capture, transport and storage |
| representative_product | Accepted commissioned dynamic solvent CO₂ capture research package |
| production_route | Defined research question and baseline → solvent characterization and bench trials → model comparison and limitations → package handover and acceptance |
| market_state | One versioned chemical-process R&D package accepted by the named external recipient under a research agreement |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver chemical-process evidence on dynamic CO₂ absorption and solvent regeneration using physical bench trials and an experimentally checked process model |
| How much | One accepted research package |
| How well | Agreed test coverage and comparator, traceable bench data, matched model cases, comparative findings and uncertainty, and recipient acceptance of the versioned result |
| How long or cycle | Actual commissioned research from authorization through acceptance, including later treatment attributable to the research |
| reference_flow_link | accepted_package |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted commissioned dynamic solvent CO₂ capture research package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Agreement and package ID/version; provider and project partners plus recipient; starting baseline and unresolved research question; tested configurations and solvent formulations; feed and transient test conditions; sites and campaign dates; paired datasets with model version and validation domain and residuals; acceptance record and date; boundary and shared loads and disposition |

Record the qualifiers in the foreground dataset metadata. Count one version-specific package after verifying recipient-side sign-off or an equivalent contract-defined acceptance record. Components, interim submissions, rework and versions leading to the same acceptance are evidence for that package.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items | Item(s) | Record 1 item per accepted package using cp_acceptance. |
| package_basis | all inventory rows | Number of items | Item(s) | Normalize to the declared reference flow for this package and preserve each exchange's measured numerator unit. |
| delivered_energy_units | electricity and steam | Energy; mass | MJ; kg | Convert metered electricity at 3.6 MJ per kWh. Keep delivered steam mass distinct and document any enthalpy calculation with measured delivery and return conditions. |
| gas_state_basis | bench gas flows | Mass | kg | For amounts derived from volumetric records, document temperature, absolute pressure, wet or dry basis and measured composition at the same interval. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorized scope naming the sites, providers, supplied materials, existing rigs and models, and comparator conditions |
| starting_condition_role | Start of actual attributable research operations |
| product_classification_scope | CPC 3.0 81122, limited to commissioned bench and model R&D on dynamic liquid-solvent capture |
| recursive_input_rule | Use one scope-matched inventory for subcontracted R&D or expand its records in the foreground and remove overlapping purchases or exchanges. |
| upstream_dataset_requirement | Actual solvent formulation and supply, laboratory consumables, test gas origin, site electricity, delivered steam where used, attributable equipment use and actual waste treatment |
| disclosure | Dates and sites, trials including unsuccessful runs, measured versus modeled evidence, relevant supplier coverage, load allocation and actual gas and residue destinations |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| actual_work | study activities | Include campaign design, rig setup, solvent characterization, all attributable conventional and intensified trials, startup, shutdown, representative upset or failed runs, sampling, paired model execution, documented rework and activities required for acceptance. Include material campaign-caused treatment even if executed after acceptance. | rti-dynamic-solvent-2022; oecd-frascati-2015; ghgp-product-standard-2011 |
| model_limits | modeled work | Tag each run as measured, experimentally reconciled, or scenario-only. Include the actual computing work attributable to the accepted package. Separate simulated full-plant resources and modeled avoided CO₂ from laboratory inventory. Actual later pilot or full-plant operations require their own scope and primary records and are outside this bench method. | rti-dynamic-solvent-2022; ghgp-product-standard-2011 |
| physical_support | rig and facilities | Include actual supplies, delivered utilities and metered or causally allocated support such as extraction, pumps, bed drives, instrumentation and cooling. Cover attributable capital goods or document materiality and omissions. Inventory dedicated equipment production and shared assets separately from their operating electricity. | rti-dynamic-solvent-2022; ghgp-product-standard-2011 |
| gas_and_residue_fate | bench and waste handling | Track feed, depleted exhaust, regenerated gas, stored inventory, samples and leakage separately in the operating balance. Classify actual boundary outputs by receiving system, with separately tracked treatment handoffs and species-specific direct releases. Link actual handling and treatment of campaign residues and check treatment coverage overlaps. | rti-dynamic-solvent-2022; ghgp-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| bench | Solvent characterization and dynamic bench experiments | required | All packages, retaining separate configurations and run IDs | Physical research and sample handling | per declared reference flow |
| modeling | Process modeling and comparison with bench data | required | All packages with paired experimental work | Actual computing and model reconciliation | per declared reference flow |
| delivery | Evidence package delivery and disposition verification | required | All accepted packages | Handover, acceptance and disposition reconciliation | per declared reference flow |

The cards identify specific exchanges for documented routes. Screen each campaign for additional measured exchanges, including actual calibration gases, separately purchased bed packing, fuel, freight, condenser coolant, waste cartridges and different gas formulations. Check actual losses from cylinders, seals and vents, and add each established atmospheric emission by species and compartment, including any solvent vapor or entrained material. Add each confirmed material exchange under its verified identity and destination. Demonstrated absence, non-applicability and unresolved measurements each require their own evidence. The RTI report does not establish which of the conditional purchase, utility or waste routes occurred.

### Process: Solvent characterization and dynamic bench experiments (`bench`)

#### Inputs

##### Product flows

###### RTI non-aqueous CO₂ capture solvent (`bench_nas`)

Applies when a defined NAS formulation is received across the boundary, including client-supplied quantities. Record formulation and actual charge and top-up mass by batch. For solvent prepared inside the boundary, inventory its actual ingredients and preparation instead of a purchased solvent.

- Selected flow: RTI non-aqueous CO₂ capture solvent
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable quantity from cp_solvent, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_solvent`
- Sources: `rti-dynamic-solvent-2022`; `ghgp-product-standard-2011`

###### EEMPA CO₂ capture solvent (`bench_eempa`)

Applies when the EEMPA formulation is received for physical tests. Identify the actual supplied formulation and charge separately. An EEMPA scenario in a model does not establish physical use.

- Selected flow: EEMPA CO₂ capture solvent
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable quantity from cp_solvent, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_solvent`
- Sources: `rti-dynamic-solvent-2022`; `ghgp-product-standard-2011`

###### Premixed carbon dioxide in nitrogen test gas (`bench_premix`)

Applies to a certified premix supplied as one product. Keep the supplier and composition for the batch. Record mass actually withdrawn and separately track the CO₂ fraction in the bench balance.

- Selected flow: Premixed carbon dioxide in nitrogen test gas
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable quantity from cp_feed_gas, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_feed_gas`
- Sources: `rti-dynamic-solvent-2022`; `ghgp-product-standard-2011`

###### Cylinder carbon dioxide (`bench_feed_co2`)

Applies to separately supplied CO₂ used for blending or testing inside the boundary. Assign upstream supply and origin by the actual gas documentation.

- Selected flow: Cylinder carbon dioxide
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable quantity from cp_feed_gas, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_feed_gas`
- Sources: `rti-dynamic-solvent-2022`; `ghgp-product-standard-2011`

###### Cylinder nitrogen (`bench_feed_n2`)

Applies to separately supplied nitrogen for blending or purge. Include attributable purge during setup and shutdown. Components of a purchased premix stay in its upstream inventory.

- Selected flow: Cylinder nitrogen
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable quantity from cp_feed_gas, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_feed_gas`
- Sources: `rti-dynamic-solvent-2022`; `ghgp-product-standard-2011`

###### Deionized water (`bench_water`)

Applies to separately supplied deionized water used for solution preparation, makeup or rinsing. Measure withdrawal and identify water already included in a supplied formulation.

- Selected flow: Deionized water
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable quantity from cp_consumables, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_consumables`
- Sources: `ghgp-product-standard-2011`

###### Glass laboratory sampling vial (`bench_sample_vial`)

When glass vials are separately supplied, record attributable consumption by type and lot. For reused vials, record the evidenced use share and separately record cleaning supplies.

- Selected flow: Glass laboratory sampling vial
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable quantity from cp_vials, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_vials`
- Sources: `ghgp-product-standard-2011`

###### Grid-supplied alternating current (`bench_power`)

Record the attributable delivered electricity for electric process heat and auxiliary loads. Meter heater duty and non-heating loads such as circulation pumps, drives, chillers, instruments and extraction separately where practical. Reconcile submeters to the shared meter without adding the total again.

- Selected flow: Grid-supplied alternating current
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable quantity from cp_bench_power, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_bench_power`
- Sources: `ghgp-product-standard-2011`

###### Delivered process steam (`bench_steam`)

Applies when a separate steam supply crosses the bench process boundary. Identify supply conditions, measured mass and actual condensate return. For an electrically heated rig retain its electricity. For onsite steam include the attributable generation inputs or a scope-matched internal provider inventory once.

- Selected flow: Delivered process steam
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable quantity from cp_steam, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_steam`
- Sources: `ghgp-product-standard-2011`

#### Outputs

##### Product flows

###### Process steam condensate returned to utility provider (`bench_condensate_return`)

Applies when condensate from separately delivered steam actually crosses the bench boundary back to the utility provider. Record the mass and return conditions. Preserve the provider's supply and return boundary and avoid a second credit for a return already reflected in that inventory.

- Selected flow: Returned process steam condensate
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable return from cp_steam, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_steam`
- Sources: `ghgp-product-standard-2011`

###### Separately delivered carbon dioxide recovered in the bench trial (`bench_recovered_co2`)

Applies only when a distinct usable CO₂ output crosses to an identified receiver as a product. Measure its composition and mass at handover. Gas held on site, sampled only to support the research package, vented or sent for treatment is recorded under its verified fate.

- Selected flow: Recovered gaseous carbon dioxide
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable delivered mass from cp_gas_fate, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_gas_fate`
- Sources: `rti-dynamic-solvent-2022`; `ghgp-product-standard-2011`

##### Waste flows

###### CO₂-depleted bench exhaust sent for treatment (`bench_depleted_gas`)

Applies if the depleted exhaust goes to a separately modeled treatment process. Record the gas composition and destination at transfer. Assign only verified atmospheric releases to elementary flows.

- Selected flow: CO₂-depleted bench exhaust sent for treatment
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable quantity from cp_gas_fate, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_gas_fate`
- Sources: `rti-dynamic-solvent-2022`; `ghgp-product-standard-2011`

###### CO₂-rich regeneration gas sent for treatment (`bench_regenerator_gas`)

Applies when the separated gas is transferred for controlled treatment. Track sample draw, on-site hold and any other transfer by actual fate. A gas delivered as a distinct usable product requires separate scope and allocation review.

- Selected flow: CO₂-rich regeneration gas sent for treatment
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable quantity from cp_gas_fate, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_gas_fate`
- Sources: `rti-dynamic-solvent-2022`; `ghgp-product-standard-2011`

###### Spent RTI non-aqueous CO₂ capture solvent (`bench_waste_nas`)

Applies to NAS discarded in a separately identified waste lot. Identify composition, absorbed CO₂, classification and actual treatment. Stock held for reuse or returned solvent is reconciled by its recorded disposition.

- Selected flow: Spent RTI non-aqueous CO₂ capture solvent
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable quantity from cp_residues, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residues`
- Sources: `rti-dynamic-solvent-2022`; `ghgp-product-standard-2011`

###### Spent EEMPA CO₂ capture solvent (`bench_waste_eempa`)

Applies to EEMPA discarded in a separately identified waste lot. Record the actual formulation, absorbed CO₂ and treatment. If it joins a verified mixed waste lot, record that lot once at the treatment boundary.

- Selected flow: Spent EEMPA CO₂ capture solvent
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable quantity from cp_residues, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residues`
- Sources: `rti-dynamic-solvent-2022`; `ghgp-product-standard-2011`

###### Solvent-contaminated aqueous rinse effluent (`bench_rinse_waste`)

Applies to a separately collected aqueous rinse with process-solvent contamination. Measure its mass and record composition, storage and actual wastewater treatment route.

- Selected flow: Solvent-contaminated aqueous rinse effluent
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable quantity from cp_residues, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residues`
- Sources: `ghgp-product-standard-2011`

##### Elementary flows

###### carbon dioxide (fossil) (`bench_co2_fossil`)

Use the unspecified-air identity when it matches the declared compartment and fossil origin is verified. Quantify the attributable CO₂ in actual vents and confirmed leaks, including both depleted exhaust and regeneration gas when vented, from measured stream data or a reviewed balance.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable quantity from cp_gas_fate, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_gas_fate`
- Sources: `rti-dynamic-solvent-2022`; `ghgp-product-standard-2011`

###### carbon dioxide (biogenic) (`bench_co2_biogenic`)

Use the unspecified-air identity when it matches the declared compartment and biogenic origin is verified. Keep this fraction distinct from fossil CO₂. If origin or compartment is unresolved, carry the affected amount as an explicit gap pending identification.

- Selected flow: carbon dioxide (biogenic) `08a91e70-3ddc-11dd-9c15-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable quantity from cp_gas_fate, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_gas_fate`
- Sources: `rti-dynamic-solvent-2022`; `ghgp-product-standard-2011`

### Process: Process modeling and comparison with bench data (`modeling`)

#### Inputs

##### Product flows

###### Grid-supplied alternating current (`model_power`)

Record attributable electricity for actual workstation or compute jobs, including work required to reconcile the process model to experiments. Include a provider electricity estimate only if its boundary is documented and it is not already included in a purchased compute inventory.

- Selected flow: Grid-supplied alternating current
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable quantity from cp_compute, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_compute`
- Sources: `rti-dynamic-solvent-2022`; `ghgp-product-standard-2011`

###### Hosted CPU-node computing service (`model_hosting`)

Applies to purchased CPU-node computing when modeled as a provider service with a verified node-hour basis and attributable inventory. Track other actual provider offerings under their own identifiers and billing units.

- Selected flow: Hosted CPU-node computing service
- Flow property / unit: Computing node time / node-hour
- Amount rule: Attributable quantity from cp_compute, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_compute`
- Sources: `rti-dynamic-solvent-2022`; `ghgp-product-standard-2011`

#### Outputs

Model files and run comparisons feed the package internally. There is no separate externally supplied model output in this process.

### Process: Evidence package delivery and disposition verification (`delivery`)

#### Inputs

##### Product flows

###### Grid-supplied alternating current (`delivery_power`)

Record attributable electricity for evidence compilation, transfer and required review or rework at delivery. Use time windows and load attribution to separate this draw from bench and process-model metering.

- Selected flow: Grid-supplied alternating current
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable quantity from cp_delivery_power, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery_power`
- Sources: `ghgp-product-standard-2011`

#### Outputs

##### Product flows

###### Accepted commissioned dynamic solvent CO₂ capture research package (`accepted_package`)

The output is the identified version of the paired bench and model package accepted under the agreement. The package links evidence, model applicability, residuals, unresolved deviations and the recipient-side acceptance record.

- Selected flow: Accepted commissioned dynamic solvent CO₂ capture research package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: `rti-dynamic-solvent-2022`; `oecd-frascati-2015`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| direct_before_shared | lab, equipment and computing | Assign direct measurements first. Subdivide shared loads by metered circuit or time window where possible. For a residual shared load, assign only the unapportioned remainder using a verified causal share over the same time and equipment population, such as occupied bench-hours at comparable load or metered node-hours weighted by measured energy per node-hour. Declare unassigned balances and test material alternative drivers. | ghgp-product-standard-2011 |
| supplier_overlap | partner, purchased test and computing services | Use a scope-matched service inventory or its disaggregated activities. Reconcile supplied materials, common trials, transfer records, and billed or included electricity once across parties. Grants, royalties and price scenarios are financial records and cannot allocate physical use on their own. | ghgp-product-standard-2011; rti-dynamic-solvent-2022 |
| one_package | research outputs | Attribute the report, conventional and intensified datasets, and checked model to the single accepted package. Treat gases, test samples and spent solvents according to measured fate. If a usable output is actually and separately delivered, subdivide where possible. If unavoidable, justify a causal physical relationship, document the treatment of both outputs, and quantify sensitivity. Keep modeled avoided emissions and projected revenue outside allocation and credit. | ghgp-product-standard-2011; rti-dynamic-solvent-2022 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_solvent | bench | externally supplied solvent | inventory issue and analytical records | formulation and lot; delivered mass; weighed fresh charge and top-ups; uncharged returns; opening and closing charge; sample, waste and physical loss | Match issue slips, balance readings and solvent log to unique lots and runs. Reconcile stock changes and internal transfers separately. Sum attributable external fresh charges and makeup by formulation once. Record uncharged returns separately and do not subtract discarded or emitted solvent from amounts used. | kg | each charge, refill and removal | campaign and closeout | each bench and characterization site | per declared reference flow | supplier composition and batch; calibrated scale; stock and disposition reconciliation |
| cp_consumables | bench | water and other material supplies | meter, issue and return records | exact product, lot and grade; issued or delivered quantity; unused returns; method and destination | Reconcile receiving and material issue to run logs. Measure water at actual draw or weigh by batch. Sum attributable consumption net of unused returns per material. Account for materials already included in a purchased preparation once. | kg | each issue or meter interval | setup through decommission and cleanup | each physical bench site | per declared reference flow | purchase and issue records; calibration; scope proof |
| cp_vials | bench | sampling vials | vial issue and use logs | construction, lot or asset ID; issue and return count; campaign use count and evidenced lifetime use for reusable vials | Count used single-use vials and reconcile leftovers. Establish a documented physical use share for reused vials. Sum exclusive single-use issues and verified shares for reusable units separately by vial type. | Item(s) | each issue and use | collection and sample handling | each bench and assay site | per declared reference flow | issue and return count; reuse log |
| cp_feed_gas | bench | feed and purge supply | cylinder, certificate and flow records | supplier; cylinder or batch; composition and carbon provenance; net withdrawal or volume, temperature, absolute pressure, humidity, duration; line and run ID | Reconcile cylinder change and calibrated flow logs, trace premix composition and separately supplied gas, and tag purge and test streams. Sum net external mass by supplied gas. Retain component masses for the balance without duplicating purchased input. | kg | each run, phase or withdrawal interval | all runs including setup, purges and shutdown | each feed manifold and bench site | per declared reference flow | certificate of analysis; calibrated scales or meters; run timestamps; balance |
| cp_bench_power | bench | process heat and auxiliary power | meter and load logs | meter boundary; interval; kWh; heater circuit and duty; auxiliary submeter and peak load; shared-support drivers; site supply | Match dedicated or submeters to rig event logs. For an unmetered device use measured load and operating time with the metered balance. Sum dedicated electricity and causally assigned residual shared amounts. Preserve the split between electric heat and auxiliaries. | kWh | by run and meter interval | setup through decommission and cleanup | each bench and support area | per declared reference flow | calibration, equipment load profiles, meter hierarchy and residual reconciliation |
| cp_steam | bench | externally delivered steam | utility meter and return log | supply mass, pressure and temperature; return mass and temperature; interval and equipment | Match supply and return measurements to each heating interval. Use documented steam properties if calculating useful heat. Sum attributable delivered steam mass, retain condensate separately and reconcile electric heating over the same intervals. | kg | each heating interval | all actual steam use | each steam delivery and return point | per declared reference flow | metering evidence; utility invoice or provider records; return reconciliation |
| cp_gas_fate | bench | gas transfers and direct releases | outlet meter, analysis and incident logs | feed and outlet IDs; timing; gas composition, origin, kg or volume with state conditions; leaked or vented species; sampling; stock change; receiving system | Pair inlet and outlet sampling through the transient cycle, with startup, shutdown and incident records. Reconcile a measured or independently reviewed mass balance with storage, dissolved CO₂ and samples. Assign direct emissions only at verified environmental release. Sum masses per stream, species, origin and destination. Disclose unclosed balance and uncertainty. Do not assign unexplained loss to air without evidence. | kg | by stream and run interval or incident | all trials and attributable cleanout | each apparatus and release or transfer point | per declared reference flow | calibration files, detection limits, outlet and incident records, receiver documents and audited balance |
| cp_residues | bench | waste and condition of remaining materials | weighing, manifest and inventory closeout | stream, composition and mass; absorbed CO₂ where relevant; classification; storage; manifest and process route; treatment confirmation | Weigh each distinct waste at collection or handover and reconcile stock, reuse, return and any mixed lots to actual treatment records. Sum each unique lot by composition and fate. Include actual treatment once and carry unknown disposition as a gap. | kg | each collection, transfer and closeout | experiment through eventual treatment of campaign waste | each bench and treatment receiver | per declared reference flow | tare and scale records, chain of custody, treatment receipt |
| cp_compute | modeling | process modeling on local or hosted resources | job, electrical and supplier logs | actual run ID, model and input version, paired experimental run or scenario tag, equipment, jobs and node-hours, kWh, facility boundary, purchased service coverage | Link actual executions to the package. Use job-level measurement or causally partition a real meter or provider inventory with documented intensity and coverage. Sum local electricity, then include a verified provider service or disaggregate its actual resources without overlap. | kWh; node-hour | each job or meter interval | all in-scope runs and rework | each workstation, cluster or provider location | per declared reference flow | job trace; meter or supplier records; compute and facility scope |
| cp_delivery_power | delivery | evidence handover energy | office meter and activity records | electricity; attributable equipment and activity times; site; shared-load numerator and denominator | Match measured consumption or validated device loads to actual compilation, transfers and acceptance review. Sum attributable delivered electricity, removing any main meter totals already used for bench or model work. | kWh | by work session and meter interval | final work and acceptance | each reporting or review site inside boundary | per declared reference flow | meter or power readings; activity and allocation reconciliation |
| cp_acceptance | delivery | reference package | agreement, version and recipient acceptance record | research scope; provider and recipient; identifier and version; acceptance authority, date and evidence; linked data, model and limitations | Match recipient-side sign-off or contract-defined equivalent to the exact version and required deliverables. Link physical and model ledgers and associated disposition evidence. Count one accepted package once. Keep components and revisions linked to the same record. | Item(s) | once per package | authorization through acceptance and linked disposition | provider and recipient of record | per declared reference flow | acceptance record or reference, authorized version manifest and scope ledger |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_per_package | all exchanges | Sum attributable amounts collected for the accepted version, then divide by the count of accepted packages represented by that ledger. For the selected single-package ledger the denominator is 1. Subdivide batch records or allocate common activities before normalization. | accepted reference count and attributable records | exchange quantities per declared reference flow | ghgp-product-standard-2011 |
| charge_and_stock | solvent and consumables | Sum new charges and makeup by supplied formulation and actual previously uncounted stock assigned to the package. Reconcile opening and closing charge, uncharged returns, samples, transfers, waste and losses in the physical balance. Exclude internal circulation from new supply. | lot ledger, calibrated masses, transfers and fate | campaign inputs and separate stock and fate ledger | rti-dynamic-solvent-2022; ghgp-product-standard-2011 |
| energy_once | bench, modeling and delivery | Convert electricity using 3.6 MJ per kWh. For each utility pool add direct quantities and the verified fraction of the residual not already assigned. If useful steam heat is reported, compute delivered steam enthalpy less actual returned condensate enthalpy on the same measured reference basis and retain the steam mass. Do not enter useful heat again as a supplied energy item. | meters, energy drivers and steam state and return records | allocated input electricity and steam and optional process duty | ghgp-product-standard-2011 |
| species_balance | bench gas and residue streams | Calculate CO₂ mass as measured stream mass times its CO₂ mass fraction, maintained separately by run and fate. For measured volumes convert using documented state and composition. For each balance period reconcile the CO₂ in feed with CO₂ in depleted gas, recovered gas, samples, dissolved or retained CO₂ and verified leaks, accounting for changes in inventory and any evidenced reaction generation or consumption. Use a compatible wet or dry basis and report unexplained remainder and uncertainty. | matched inlet and outlet observations, fate, origin, stock and composition | separate transfers, releases and unclosed balance per reference flow | rti-dynamic-solvent-2022; ghgp-product-standard-2011 |
| reconcile_variants | measured and modeled claims | Pair configuration, solvent, feed and duration for measured and calculated cases. Report model-minus-measurement residuals, uncertainty and the tested domain. Label extrapolations separately and link actual compute consumption by job. | configuration-controlled bench and model run records | a checkable comparison with causal resource trace | rti-dynamic-solvent-2022 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| accepted_scope | product and campaign boundary | Document the research question and agreed coverage, evidence version and acceptance by the named recipient. Submission, award selection and agency custody alone leave acceptance unresolved. | recipient sign-off or contract-defined equivalent with version trace |
| paired_run_quality | experimental and modeled results | Show comparator and intensified run lineage, consistent conditions or reported differences, uncertainty and validation domain. Preserve adverse results, including overprediction or failed calibration. | instrument and run versions, independent verification or comparison residuals |
| physical_coverage | supplies, utilities, gas and residues | Record measured amount, defensible estimate with method and uncertainty, demonstrated absence, or unresolved gap separately. Include relevant outsourced data, treatment and physical releases. Unknown amounts cannot be assigned zero. | linked records, allocation bases, calibration, detection limits and disposition evidence |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| qualified_single_output | reference product | Require one actual package with matching scope, version, provider, named recipient and verifiable acceptance. A delivery note or archive entry establishes transfer or custody only. Verify inclusion of paired experimental and modeling results, including the model's demonstrated limits. | oecd-frascati-2015; rti-dynamic-solvent-2022 |
| resource_evidence | foreground exchanges | For each material exchange require unit, source, scope, time and package basis. Reconcile actual external solvent makeup, independent utilities and support loads, gas streams, residues, treatment and allocated supplier activities. Investigate duplicates or missing material records and withhold a completeness claim until resolved. | ghgp-product-standard-2011 |
| exclusions_and_comparison | interpretation | Preserve the distinction between measured bench results, experimentally checked models and forecasts. Compare services only within equivalent research function, agreed test and evidence coverage, configuration and acceptance state. Exclude hypothetical plant electricity, capture percentages, avoided CO₂ and projected commercial benefits from the study inventory. | rti-dynamic-solvent-2022; ghgp-product-standard-2011 |
| fate_balance | material closure | Match each transfer to receiving route and each atmospheric release to species and origin evidence. Keep modeled abatement outside the physical balance, review uncertainty and unclosed mass, and prohibit double-counted vent or treatment loads. | rti-dynamic-solvent-2022; ghgp-product-standard-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional inventory for one commission-specific accepted dynamic solvent capture bench and modeling research package |
| downstream_use | Represent purchase or provision of a documented comparable commissioned research service |
| allowed_use | Study-specific service inventory with matching commissioning terms, bench evidence, model scope, operating boundary and acceptance |
| excluded_use | Per-tonne CO₂ capture footprint, a commercial capture system, carbon removal or avoided-emissions accounting, and a generic all-chemical-engineering R&D factor |
| required_metadata | Agreement, parties, package and model versions, sites, period, case configurations and baseline, test and model pairing, acceptance evidence, measured versus modeled labels and resource boundaries |
| required_quality_disclosure | Missing quantities, actual gas and residue destinations, attribution assumptions, measured domain, model residuals and extrapolation uncertainty |
| update_trigger | A materially changed research function or run coverage, a newly accepted package, revised resource and treatment records, or changed model, scope or allocation decisions |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-chemical-engineering | official_guidance | [UN Statistics Division CPC Version 3.0 Explanatory Notes, June 30, 2025, PDF p. 405, 81122](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=405) | Chemical engineering scope, including carbon capture |
| rti-dynamic-solvent-2022 | literature | [RTI International, final technical report DOE-RTI-AR0001307, DE-AR0001307, December 30, 2022](https://www.osti.gov/servlets/purl/2283073), cover and printed pp. 3–8, 9–13, 15 (PDF pp. 4–9, 10–14, 16) | Award roles and submission, Phase 1 bench work, model limits and shared results, distinct scenarios and later award |
| arpa-e-fleccs-selection-2020 | official_guidance | [DOE/ARPA-E FLECCS project descriptions, PDF p. 1, RTI International entry](https://arpa-e.energy.gov/sites/default/files/2025-01/Project%20Descriptions_FLECCS.pdf#page=1) | Planned solvent and intensified equipment work under the selected project |
| arpa-e-fy2020-report | official_guidance | [DOE/ARPA-E FY 2020 Annual Report to Congress, November 2022, printed p. 27, RTI International FLECCS entry](https://arpa-e.energy.gov/sites/default/files/migrated/ARPA-E%20FY%202020%20Annual%20Report%20to%20Congress.pdf#page=35) | Corroborates the project selection and named recipient of the award |
| oecd-frascati-2015 | official_guidance | [OECD Frascati Manual 2015, chapter 2, sections 2.2 and 2.7](https://doi.org/10.1787/9789264239012-en) | Research identification and boundaries with routine or commercial operations |
| ghgp-product-standard-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–11](https://ghgprotocol.org/product-standard) | Boundary, primary data, allocation, inventory accounting and reporting |
