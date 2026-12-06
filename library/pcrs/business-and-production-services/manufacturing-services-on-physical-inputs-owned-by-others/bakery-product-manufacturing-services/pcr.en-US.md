---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.bakery-product-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll manufacture of sliced packaged white wheat pan bread

## 1. Scope and Applicability

Use this PCR for one fixed style of fully baked, sliced white wheat pan bread made for a fee on a single industrial line. The customer owns the refined wheat flour, baker's yeast, salt, formula water, primary bags and the finished bread. Document title and custody at intake, including the separately metered formula-water transfer. The route uses straight dough, mechanical mixing and panning, yeast fermentation and electrically heated final proof, one indirectly natural-gas-fired oven without dough-contact steam injection, ambient-air cooling, slicing and heat-sealing in an LDPE bag. The service includes acceptance at the bakery's finished-goods release point. The process sequence and oven assessment draw on `jrc-emas-bakery-2018`. Indirect firing with separate combustion and baking exhausts and the sequence of cooling, slicing and bagging are described in `epa-ap42-bread-baking-1992`. Verify actual equipment and operating records on the site.

Classify the paid conversion as a narrower case of bakery product manufacturing services under `unsd-cpc3-manufacturing-services-2025`. Exclude separately supplied flour milling (CPC `88161`), standalone ingredient preparation and packaging-only contracts (CPC `85400`), operator-owned merchant bread (CPC `23490`), and manufacture of other bread styles, par-baked or frozen products. Wheat farming, ingredient and bag manufacture, off-site inbound transport, post-release warehousing, distribution, retail, consumption and post-release returns belong outside this foreground service.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.bakery-product-manufacturing-services |
| classification_refs | CPC 3.0 `88163`, narrower scope within bakery product manufacturing services (`unsd-cpc3-manufacturing-services-2025`) |
| covered_products | Completed toll manufacturing service through first accepted release of the specified customer's sliced, bagged white wheat pan bread |
| excluded_products | Separately contracted milling, ingredient preparation or packaging, bread made on the operator's own account, other styles and preservation routes, and post-release activities |
| representative_product | One documented fixed-recipe, straight-dough white wheat pan loaf, fully baked, sliced, heat-sealed in an LDPE bag and released at ambient conditions |
| production_route | Accepted customer input custody → straight-dough mixing and fermentation → dividing and panning → final proof → indirect natural-gas baking → ambient-air cooling → slicing and bag sealing → accepted release |
| market_state | Completed fee-based conversion at bakery release, with package integrity and product acceptance documented and the finished bread owned by the customer |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed toll manufacture of the specified sliced packaged white wheat pan bread |
| How much | Service corresponding to 1 kg of net bread accepted at first release, on its actual as-released moisture basis |
| How well | Bread matches the agreed fixed recipe and loaf/slice specifications, is fully baked and cooled within the release specification, and passes net-content, moisture and sealed-bag checks |
| How long or cycle | From accepted input custody through first documented finished-goods release, including attributable holding, start-up, stoppage, rework and sanitation |
| reference_flow_link | `toll_baking_service_out` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll manufacturing service for sliced packaged white wheat pan bread |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Fee-based contract and customer title to formula inputs and primary bags and finished bread, fixed recipe version and style, line and oven, lot cohort and reporting period, fully baked cooled release criteria and measurements, bag and tare basis, acceptance point, reject and residual dispositions, utility and treatment responsibility |

The unit measures completed service against the physical release quantity. The customer's bread and its attached bag are separately reconciled custody quantities. Store the qualifiers in the dataset metadata, process notes or reference-flow comment.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_net_bread` | Completed service reference and inventory | Mass | kg | Use 1 kg reference flow per 1 kg net bread accepted at first release. Weigh eligible sealed loaves at the declared cooled release state, deduct verified bag tare by packaging lot, and exclude held, rejected, duplicate and unreleased units. Use actual net weights and documented measurement coverage for the cohort. |
| `moisture_and_yield` | Ingredient, dough, bread and organic residue records | Mass | kg and wet-basis mass fraction | Record dough and accepted bread moisture and sample time on the same identified batches. Compute water mass as wet mass times wet-basis moisture fraction and dry matter as their difference. Convert metered formula-water volume using density at the measured temperature when needed for mass balance. Preserve the as-released net mass denominator. Keep baking and cooling losses separate from slicing losses and from differences in stock. |
| `energy_basis` | Metered electricity, gas and delivered thermal energy | Energy | kWh or MJ | Keep electricity meter readings in kWh or apply 1 kWh = 3.6 MJ. Calculate gas energy from corrected gas volume and the supplier's matching lower heating value, or convert an invoice on a documented higher-heating-value basis. Identify the heat-delivery point and measurement basis before reporting useful heat. |
| `packaging_tare` | Bag inputs, attached bags, and bag rejects | Mass | kg | Reconcile issue, returns, stock, accepted bags and rejects by packaging lot. Where counted, calculate mass using measured representative unit tare for that lot. Use the matching measured tare for accepted gross weights and retain measurement uncertainty. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Accepted transfer into bakery custody of the specified customer-owned ingredients and LDPE bags at site intake, with metered formula water assigned to the same lots |
| starting_condition_role | Customer material custody input with upstream material supplies and off-site transport accounted for separately by the customer |
| product_classification_scope | Fee-based outsourced straight-dough baking, slicing and bagging with title to finished bread retained by the customer, through accepted release |
| recursive_input_rule | Link the service once in the customer's model. Reconcile approved same-cohort internal rework within the bakery ledger before consolidation. |
| upstream_dataset_requirement | Assign upstream production of customer ingredients and bags to the customer material chain. Include attributable operator utilities, sanitation inputs and treatment according to the documented handover of responsibility. |
| disclosure | Declare actual intake and release points, product and package criteria, cohort and stocks, ownership and disposition, meter and emissions coverage, uncertainty and any omitted operations or material data gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_eligibility` | Contract, custody and release | Match the service fee, terms of title and job order to the lot ledger. Start with documented accepted site intake. End at the customer's first acceptance recorded at the bakery release station once cooling, bag sealing and product checks pass, before post-release storage or loading for onward transport. Include pre-release holds, repeat checks and handling attributable to the lot. | `unsd-cpc3-manufacturing-services-2025`; `jrc-emas-bakery-2018` |
| `boundary_operations` | Operating line and supporting activities | Include in-plant holding and weighing, mixing, fermentation, dividing, panning, proofing, baking, ambient cooling, slicing, bag sealing, testing and release. Include attributable oven heat-up, idle and run-out, pre-release rework, line sanitation, process emissions and residual handling. Use a separate route assessment for steam-assisted, direct-fired, frozen or part-baked lines. | `jrc-emas-bakery-2018`; `jrc-fdm-bref-2019` |
| `boundary_client_interface` | Customer's ingredient, packaging and bread ledgers | Track physical issues, returns, finished goods and any separately released fraction. Use separate balance records if the modelling format would automatically attach upstream production to custody flows or treat goods handovers as additional service references. Reconcile upstream material quantities losses included, the single service link, and every treatment link when assembling the goods model. | `unsd-cpc3-manufacturing-services-2025`; `eu-pef-method-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `intake_mixing` | Intake and straight-dough mixing | required | Every covered cohort | Custody, recipe issue, mixing and bulk fermentation | kg net ingredients and dough |
| `proof_bake_cool` | Forming, proofing, baking and cooling | required | Every covered cohort | Thermally convert and cool the bread | kg cooled bread and measured energy |
| `slice_pack_release` | Slicing, bagging and release | required | Every covered cohort | Reconcile accepted bread and packaging to service completion | 1 kg reference flow |
| `site_utilities_cleaning` | Line electricity, sanitation and residual handling | required | Every covered cohort | Attribute common utilities, cleaning and treatment | Per 1 kg reference flow |

Preserve tagged internal lots through dough, panned pieces, baked loaves, cooling and release. Retain these transfers in the stage ledger and cancel them when consolidating the service. For measured site-specific substances or streams beyond the route cards, add one physical exchange per specific flow and source or receiving compartment. Keep discharge via a wastewater treatment provider distinct from a direct elementary release. Identify the actual provider, destination or compartment before linking any exchange.

### Process: Intake and straight-dough mixing (`intake_mixing`)

#### Inputs

##### Product flows

###### Customer flour issued (`customer_flour`)

Record weighed issues and unused returns by flour lot. Capture flour moisture and account for any loss before dough mixing.

- Selected flow: Refined white wheat flour
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-emas-bakery-2018`

###### Customer yeast issued (`customer_yeast`)

Weigh yeast issued to the declared dough recipe and reconcile lot and initial moisture information.

- Selected flow: Compressed baker's yeast
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-emas-bakery-2018`

###### Customer salt issued (`customer_salt`)

Reconcile weighed salt from the issue ledger to dough batch records.

- Selected flow: Food-grade sodium chloride
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-emas-bakery-2018`

###### Customer formula water (`customer_formula_water`)

Use the formula water meter at the declared custody point and reconcile the doses to batch records. Keep it separate from line cleaning water.

- Selected flow: Potable formula water
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

#### Outputs

##### Waste flows

###### Captured flour dust (`captured_flour_dust`)

Weigh flour dust collected and discarded at dosing or extraction. Report separate actual treatment and avoid also assigning it to an air release.

- Selected flow: Captured wheat flour dust waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Discarded raw dough (`discarded_wheat_dough`)

Weigh discarded unbaked dough by batch with its moisture, and record the destination. Approved rework remaining within the cohort stays in the internal ledger.

- Selected flow: Waste unbaked wheat dough
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-emas-bakery-2018`

##### Elementary flows

###### Uncaptured flour particulate (`flour_particulate_to_air`)

Use source-specific evidence of uncaptured flour particulate and state measured size class and compartment. Separate it from collected dust.

- Selected flow: Wheat flour particulate matter to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable calculated amount per 1 kg reference flow.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

### Process: Forming, proofing, baking and cooling (`proof_bake_cool`)

#### Inputs

##### Product flows

###### Fuel to the baking oven (`oven_natural_gas`)

Reconcile corrected meter volume to the same interval and supplier heating value. Enter the gas once as fuel input and keep oven thermal delivery as a documented internal measurement. Verify background gas end-use coverage under oven_gas_dataset_coverage.

- Selected flow: Piped natural gas
- Flow property / unit: Energy / MJ
- Amount rule: Attributable calculated amount per 1 kg reference flow.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-emas-bakery-2018`

#### Outputs

##### Elementary flows

###### Dough water released in proofing, baking and cooling (`baking_water_vapour`)

Record water lost from the product from matched moisture and mass measurements or a compatible measurement of the actual release. Keep combustion water outside this product-water balance.

- Selected flow: Water vapour to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable calculated amount per 1 kg reference flow.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-emas-bakery-2018`

###### Carbon dioxide from dough (`fermentation_biogenic_co2`)

Use evidence for net yeast-fermentation carbon dioxide released across fermentation, proof and baking. Keep it separately identified from fuel carbon dioxide.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable calculated amount per 1 kg reference flow.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-bread-baking-1992`

###### Ethanol from baking (`baking_ethanol_to_air`)

Prefer measurements. An estimate requires compatible straight-dough formulation, yeast activity time, exhaust and controls. Retain measured compound coverage and do not duplicate ethanol within an aggregate VOC flow.

- Selected flow: Ethanol to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable calculated amount per 1 kg reference flow.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-bread-baking-1992`

###### Combustion carbon dioxide (`gas_fossil_co2`)

Use measured stack data or a fuel-carbon calculation using compatible gas data, including documented adjustment for unoxidized carbon if material.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable calculated amount per 1 kg reference flow.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-gas-combustion-2026`

###### Combustion nitrogen oxides (`gas_nitrogen_oxides`)

Match stack measurements and reporting convention to the selected NOx flow. Confirm burner applicability and controls before using a factor.

- Selected flow: Nitrogen oxides to air as nitrogen dioxide
- Flow property / unit: Mass / kg
- Amount rule: Attributable calculated amount per 1 kg reference flow.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-gas-combustion-2026`

###### Combustion carbon monoxide (`gas_carbon_monoxide`)

Use representative stack tests or compatible source-specific estimates covering actual burner operation and start-up if material.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable calculated amount per 1 kg reference flow.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-gas-combustion-2026`

###### Unburned methane in burner exhaust (`gas_methane_to_air`)

Record a material burner-exhaust methane release separately from upstream gas losses.

- Selected flow: Fossil methane to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable calculated amount per 1 kg reference flow.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-gas-combustion-2026`

###### Combustion nitrous oxide (`gas_nitrous_oxide`)

Use evidence specific to the installed burner and exhaust for material nitrous oxide emissions. Review gaps in factor applicability.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable calculated amount per 1 kg reference flow.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-gas-combustion-2026`

### Process: Slicing, bagging and release (`slice_pack_release`)

#### Inputs

##### Product flows

###### Customer primary bag issued (`customer_ldpe_bag`)

Record bag issues, verified lot tare and return to stock independently from bread. Heat-sealed bags use no distinct closure in this route.

- Selected flow: Food-contact low-density polyethylene bag
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-emas-bakery-2018`

#### Outputs

##### Product flows

###### Completed toll manufacture (`toll_baking_service_out`)

Record one accepted service output after the matched bread release and reconcile the customer's material handover separately.

- Selected flow: Toll manufacturing service for sliced packaged white wheat pan bread
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-manufacturing-services-2025`

###### Released customer bread (`accepted_sliced_bread`)

Link the same accepted lot and net bread weight in the physical custody ledger, with the bag reconciled separately.

- Selected flow: Sliced white wheat pan bread at net release mass
- Flow property / unit: Mass / kg
- Amount rule: Attributable calculated amount per 1 kg reference flow.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-emas-bakery-2018`

###### Released bag on customer bread (`released_ldpe_bag`)

Retain the attached bag mass as a custody quantity using the accepted package count and corresponding measured tare.

- Selected flow: Heat-sealed low-density polyethylene bag
- Flow property / unit: Mass / kg
- Amount rule: Attributable calculated amount per 1 kg reference flow.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-emas-bakery-2018`

###### Separately accepted bread crumbs (`released_bread_crumbs`)

Record this conditional transfer only with separate weighing, grade, customer title, named receiver and evidence of an actual approved use. The quantity stays outside the service denominator.

- Selected flow: Recovered white wheat bread crumbs
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

##### Waste flows

###### Discarded baked loaves (`discarded_baked_bread`)

Record rejected baked loaves sent to treatment, including those rejected before slicing. Remove and separately account for any discarded bag.

- Selected flow: Waste baked white wheat bread
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-emas-bakery-2018`

###### Discarded slicing crumbs (`discarded_slice_crumbs`)

Separate collected slice crumbs sent to treatment from usable crumbs released with records. Preserve measured mass and destination.

- Selected flow: Waste white wheat bread slicing crumbs
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-emas-bakery-2018`

###### Discarded bags (`discarded_ldpe_bag`)

Track setup and seal-failure bags and bags removed from rejected loaves. Measure mass by bag lot and actual treatment destination.

- Selected flow: Low-density polyethylene bag waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

### Process: Line electricity, sanitation and residual handling (`site_utilities_cleaning`)

#### Inputs

##### Product flows

###### Line electricity (`grid_electricity`)

Measure all covered operation and auxiliary electricity, including oven drives, electrically heated proofing, packing and cleaning. Attribute shared load to the matching interval.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Potable sanitation water (`potable_cleaning_water`)

Use cleaning water meter or event measurements matched to cleaning records. Track cleaning water separately from formula water.

- Selected flow: Potable cleaning water
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Alkaline cleaner when applied (`sodium_hydroxide_solution`)

Record the issued mass and sodium hydroxide fraction of the actual supplied solution if selected by the site. Keep other cleaning agents separately identified.

- Selected flow: Aqueous sodium hydroxide cleaning solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

#### Outputs

##### Waste flows

###### Sanitation wastewater to treatment (`cleaning_wastewater`)

Use flow measurements or a supported drain balance for the treatment-provider handoff. Retain location, treatment responsibility, measured or estimated load and agreement of applicable quality parameters.

- Selected flow: Bakery sanitation wastewater to treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable calculated amount per 1 kg reference flow.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `assign_metered_load` | Shared line and oven utilities | Attribute dedicated meters and isolated production intervals first. Allocate only the shared remainder. For simultaneous oven loads, use occupied pan-slot time weighted by measured heat demand for the relevant oven zones and recipe loads, with corresponding meter readings. For shared electrical loads, use measured power times attributable duty time. Use the job/event record to assign warm-up, stoppage, run-out, cooling and cleaning, including associated rejected runs. Show allocation factors, meter closure and sensitivity. A material shared load without a supported driver remains a data gap. | `jrc-emas-bakery-2018`; `jrc-fdm-bref-2019`; `eu-pef-method-2021` |
| `assign_rework_and_residues` | Failed runs, rejects, rework and disposal | Assign all covered inputs and utilities of failed passes and attributable residues to the completed cohort's inventory. Tag approved same-cohort rework by origin and destination. Count the accepted output once after it passes release. Move unfinished stock with its assigned activity to the receiving cohort. Reconcile cancelled jobs separately and carry attributable starts and losses for the completed work order. Require destination and responsibility evidence for each external residue stream. | `jrc-emas-bakery-2018`; `jrc-fdm-bref-2019` |
| `retain_one_service` | Customer-owned material transfers and any usable crumbs | Assign the covered conversion burden to the single measured service. Keep title, quantity, grade, receiver and actual use evidence for any separately recovered and accepted crumbs, and account for discarded crumbs on their actual treatment route. Keep both outside accepted bread mass. If the customer's goods model includes joint useful outputs, trace separable burdens first and justify allocation of the remaining joint burdens using a supported physical relationship or the applicable method's fallback. Document shares and reconcile the unallocated balance before applying them. Apply no displacement credit to the toll service. | `unsd-cpc3-manufacturing-services-2025`; `eu-pef-method-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use these records as standalone site evidence for traceable collection. Attach a formal exchange-level protocol only after its Tiangong flow identity and compatible support have been verified. Retain original measurements, treated quantities and any estimated shares for the same completed cohorts. The sources explain relevant operations, methods and emission mechanisms. They supply no default energy, yield, moisture, loss, wastewater or emissions quantities on this service basis.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `record_custody_recipe` | `intake_mixing` | Customer custody, ingredient and dough balance | Contract, batch ledger, scale and moisture records | Customer and plant, title, fee, work order, lot and recipe version, amounts issued and returned, formula-water meter, dough net weight and moisture, opening and closing work-in-process | Match accepted intake and lot issues to calibrated weighing and dosing meters. Take representative samples with a documented wet-basis moisture method at the dough weighing point. Reconcile stock and returns by material. | kg, m3, mass fraction | Each receipt, dose, lot and stock cut | Intake and production dates for covered cohort | Identified intake, water meter and mixer | Per 1 kg reference flow | Signed contract, calibrated scale/meter records, moisture and stock checks |
| `record_oven_moisture` | `proof_bake_cool` | Thermal stages and product loss | Oven and cooling logs, stage weighing and moisture tests | Batch and pan loading, recipe, measured proof, time and temperatures of baking and cooling, net mass and moisture at defined stages, ventilation/controls | Track the same representative batches before proof/bake, at a defined point after baking and after ambient cooling. Preserve test timing and sample coverage and retain the validated site process and release criteria. | kg, mass fraction, °C, time, pan slots | By lot or production interval | Proof through cooled condition, including starts, holds and repeats | Specified proofer, oven and cooling line | Per 1 kg reference flow | Verified sensors, sampling protocol and batch linkage |
| `record_release` | `slice_pack_release` | First accepted service release and package balance | Release, checkweigher and packaging records | Job and lot, recipe and line, release timestamps and status, package-lot tare, weighed gross mass, unique accepted units, moisture and cooled state, bag integrity, bag issues, returned, attached and waste quantities | Reconcile first accepted lots to signed acceptance and calibrated checkweigher or calibrated scale weights. Weigh representative empty bags from each applicable lot and reconcile package counts to weighed issues and returns. | kg, package count, mass fraction, °C | Each released lot and packaging lot | First release with earlier holds and rejects reconciled | Identified release station | Per 1 kg reference flow | Net-weight checks, scale checks, bag tare sample, specification and traceable acceptance |
| `record_energy` | `site_utilities_cleaning` | Electricity, gas and delivered heat | Submeters, thermal balance records, fuel bills and duty logs | Meter hierarchy and start/end readings, kWh, gas volume and corrections, supplier calorific value and its basis, oven zones, loading, measured power and heat demand, productive and nonproductive time, delivered heat measurement boundary, gas dataset identity and version, delivery point, whether it includes use and which emissions it covers | Align meters and duty evidence to matched intervals. Reconcile subprocesses to supply and keep the gas energy input distinct from actual heat at oven delivery. Use metered or calibrated thermal balance evidence for reported useful heat. | kWh, corrected m3, MJ, MJ/m3, time and pan slots | By batch or time interval | Full covered operating windows, including start-up, run-out, idle and rework | Line utilities, oven zones and applicable shared equipment | Per 1 kg reference flow | Meter checks, supplier calorific evidence, load logs and allocation reconciliation |
| `record_residue_rework` | `slice_pack_release` | Rework, held stock, packaging and bakery residues | Rework tickets, holds, weights and manifests | Lot, stage, stream, net mass, moisture or dry mass, hold or rework link, opening and closing mass, grade, destination, receiver, purpose and treatment party | Track rework between origin and destination, measure rejects before transfer and separate the bread, dough, crumbs, captured flour dust and bags. Match useful transfer or treatment to receiver evidence. | kg, mass fraction | Each event or transfer | Same cohort through disposition | All covered process and waste handoff points | Per 1 kg reference flow | Weigh tickets, sample reports, documented use and treatment receipts |
| `record_sanitation` | `site_utilities_cleaning` | Cleaning inputs and wastewater | Event log, water and drain readings, inventory and effluent records | Cleaning event and line, water readings, chemical identity and concentration, issued amount, effluent quantity, sample time, reported load and treatment connection | Use cleaning-event meters or supported drain balance with representative quality measurements. Reconcile externally treated effluent to the receiving system and clear responsibility. | m3, kg, concentration | Each event with representative effluent sampling | Complete sanitation events attributable to the cohort | Applicable wash zones and discharge point | Per 1 kg reference flow | Discharge documentation, meter records, safety data sheets and sample records |
| `record_air` | `proof_bake_cool` | Furnace exhaust, dough emissions and flour handling source contributions | Stack and process measurements or documented source-specific calculations | Source and compartment, substance and basis, measured concentration and flow conditions or compatible activity and factor, runtime, control and measurement coverage | Separate burner exhaust from dough releases and flour dust. Measure representative conditions or document why a factor matches the route, recipe, burner, source and controls. Separate bakery exhaust water from fuel-derived water. | kg of each substance, concentration, flow and time | Representative condition and following material changes | Matched campaign or representative operating periods | Actual stacks and fugitive points | Per 1 kg reference flow | Test or factor report, exhaust and control records and applicability assessment |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_net_mass` | `toll_baking_service_out` | For each uniquely accepted lot, subtract the verified mass of attached primary bags from measured accepted gross mass. Sum eligible net masses as D in kg, recording accepted release moisture and temperature state. Require positive D. Deduplicate release or repeat check records. Exclude rejects, pre-release holds and bags from D. | `record_release`; `record_custody_recipe` | D, as-released net bread in kg | `jrc-emas-bakery-2018`; `eu-pef-method-2021` |
| `scale_to_reference` | all inventory rows | Divide each attributable exchange total by D in kg to express the exchange per 1 kg reference flow. Across lots divide the sum of attributable exchanges by the sum of accepted net masses. Account for failed runs attributable to completed work, and reconcile activities for excluded or pending lots with the stock and energy ledgers. | D; matched exchange totals | Each exchange per 1 kg reference flow | `eu-pef-method-2021` |
| `stage_mass_balance` | Recipe, dough, cooled bread, packaging, handover and residues | Reconcile net ingredients and opening stock against independently weighed outputs, closing stock, documented process losses and releases. Pair net mass with wet-basis moisture and track water and dry-matter residuals separately. Compare raw dough, baked and cooled stages before comparing slicing output. For the same batch cohort, report each stage’s net output relative to its corresponding input mass, with the measured moisture of both. Record separately the mass of rejected bread, crumbs and known process losses. Attribute an oven or cooling residual to evaporated water only with supporting moisture measurements and after correcting for stock, waste, fermentation gases and other releases. Keep sanitation water separately reconciled, with any dough/product solids in the effluent recorded once in the material balance. Reconcile bag mass separately. Quantify residuals and justify tolerances from scale, tare, sampling and meter uncertainties before accepting closure. | `record_custody_recipe`; `record_oven_moisture`; `record_release`; `record_residue_rework`; `record_sanitation`; `record_air` | Recorded wet and dry matter, product water and packaging balances with residuals and uncertainty | `jrc-emas-bakery-2018`; `jrc-fdm-bref-2019` |
| `utility_carrier_balance` | Electricity, fuel and useful oven heat | Multiply corrected gas volume by the matching supplied lower calorific value. Preserve actual metered electricity in kWh and use 3.6 MJ per kWh if conversion is needed. When reporting useful oven heat in MJ at the declared delivery point, require a measured thermal transfer or calibrated oven energy balance with actual load, exhaust and other documented losses. Retain the resulting value and expanded uncertainty as an internal result. Leave delivered heat unquantified when the measurement and calibrated balance are both unavailable. Link grid electricity and fuel once and reconcile each carrier's apportioned total to the meter. | `record_energy`; `record_oven_moisture` | Attributable electricity, fuel energy, and separately documented internal thermal delivery | `jrc-emas-bakery-2018`; `jrc-fdm-bref-2019` |
| `oven_gas_dataset_coverage` | oven_natural_gas and burner exhaust | For separately modelled burner exhaust, link gas supplied to the declared oven inlet using a background dataset verified to exclude this use phase. If an integrated activity is used, verify that it represents the same fuel, duty, indirect oven and end-use boundary. Record the species and native bases it covers and omit duplicate foreground loads. Use representative measured stack loads or source-matched factors for separately modelled quantities only. Keep fermentation and baking process releases separate and apply the original accepted_net_mass denominator once. | `record_energy`; `record_air`; fuel dataset scope and elementary flows | A documented supply and direct emission boundary with one contribution per covered species | `epa-ap42-gas-combustion-2026`; `epa-ap42-bread-baking-1992` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_cohort` | Title, route and reference | Match customer title, fee, installed route, recipe, unique accepted lots, release measurements, packaging tare and reporting period. Preserve opening and closing inventory, rejects, incomplete lots and their utility attribution. | Contract, work order, route and release records, batch and stock ledger |
| `quality_meter` | Energy, material balances and emissions | Report calibrated-measurement coverage, residuals, estimated share and uncertainty. Investigate material excess residuals or unsupported allocation, missing source coverage or nonrepresentative measurements before accepting the model. | Meter records, weigh and lab evidence, air test records and signed reconciliation |
| `quality_handover` | Client material and treatment links | Record every material return, accepted handover and actual residue or wastewater destination once. Cross-check the agreed service and treatment responsibilities against the customer's model and mark unresolved database identities. | Custody ledger, named treatment and use records, model link check |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_contract_gate` | Applicability and reference completeness | Confirm service-only fee and title, fixed white wheat recipe, single indirect-gas oven route, cooled, fully baked release state and sealed-bag integrity. Confirm actual first accepted release and positive net bread quantity for the same cohort. Verify one service reference output and separate customer material quantities. | `unsd-cpc3-manufacturing-services-2025`; `jrc-emas-bakery-2018` |
| `validate_balance` | Cohort, stage yields and tare | Recompute D and the ratio of sums. Check accepted state, net mass, measured moisture, matching tare, unique releases, stock cut and allocation of failed attempts, and retain wet, dry and water residuals. Review unexplained material discrepancies outside documented measurement uncertainty. | `jrc-emas-bakery-2018`; `eu-pef-method-2021` |
| `validate_utilities_air` | Metering, source coverage and site evidence | Reconcile electricity, gas energy and useful heat calculations and allocations to attributable intervals. Check heating value and meter condition bases, distinct combustion and dough sources, air pollutant applicability and documented sanitation and effluent treatment. Treat unsupported estimates, gaps or skipped checks as incomplete coverage, and declare when a stream is demonstrated absent. | `jrc-emas-bakery-2018`; `jrc-fdm-bref-2019`; `epa-ap42-bread-baking-1992`; `epa-ap42-gas-combustion-2026` |
| `validate_links` | Downstream model assembly | Verify one conversion link, count customer raw-material supplies and onsite service resources once, reconcile applicable waste-treatment links, and check actual use or treatment documentation for each crumb stream. Keep unconfirmed database identities visible and require resolution before linking the exchange. | `unsd-cpc3-manufacturing-services-2025`; `eu-pef-method-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` or `background_dataset` for evidence-matched toll conversion of the specified bread |
| downstream_use | Link completed conversion to the customer's bread model once by the matched net mass at first accepted release. Account separately for upstream customer ingredients and packaging and the treatment assigned to the customer. |
| allowed_use | Comparable style, line, oven fuel and configuration, release state, geography and contract boundary with disclosed data quality |
| excluded_use | Bakery goods footprint on its own, cradle-to-gate bread supply, other bakery routes, flour milling, standalone bagging or off-site distribution and use |
| required_metadata | Reference qualifiers, customer-material scope, measured net accepted mass, bag basis and specification, site and dates, quantities and provider or treatment links |
| required_quality_disclosure | Release sampling, moisture and mass balances, utility allocation, thermal and emissions evidence, residues, uncertainties and unverified or omitted data |
| update_trigger | Recipe/style, title, process, oven or energy source, packaging, release gate or condition, site, residue handling, treatment allocation or evidence changes |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-manufacturing-services-2025 | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 473–475 (division 88 general note p. 473, subclasses 88161 and 88163 p. 474), subclass 85400 and class 2349](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Fee-based service and ownership rule, subclass scope, separation from flour milling, packaging services and bread goods |
| jrc-emas-bakery-2018 | official_guidance | [European Commission JRC, Best Environmental Management Practice for the Food and Beverage Manufacturing Sector, JRC113418, 2018, Chapter 11 §§11.2–11.3 and 11.4.2 including Fig. 11.1 and Tables 11.5–11.7](https://publications.jrc.ec.europa.eu/repository/handle/JRC113418) | Bread operations, oven technology and assessment of operating loads, factors affecting heat demand, and food waste context |
| jrc-fdm-bref-2019 | official_guidance | [European Commission JRC, Food, Drink and Milk Industries BREF, JRC118627, §§2.1.3.2 and 17.1, adopted 2019](https://publications.jrc.ec.europa.eu/repository/handle/JRC118627) | Cleaning methods, utility and wastewater inventory, and source monitoring context |
| epa-ap42-bread-baking-1992 | official_guidance | [US EPA, Alternative Control Technology Document for Bakery Oven Emissions, EPA-453/R-92-017, 1992, §§2.2.2.5–2.2.3 and 2.3](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100AUBP.TXT) | Indirect-fired oven and separate exhausts, cooling and slicing stages, fermentation emissions and ethanol estimation applicability |
| epa-ap42-gas-combustion-2026 | official_guidance | [US EPA, AP-42, Volume I, §1.4 Natural Gas Combustion, Section 1.4 corrected October 2026](https://www.epa.gov/air-emissions-factors-and-quantification/ap-42-fifth-edition-volume-i-chapter-1-external-0) | Screening combustion species and evidence compatibility, including the source's equipment and operating boundaries |
| eu-pef-method-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I §§3.2.1–3.2.2, 4.4.2 and 4.5–4.6](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Reference flow, primary activity data and allocation principles as methodology support without a PEF conformity claim |
