---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.basic-iron-and-steel-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Toll cold rolling of uncoated low-carbon steel coil

## 1. Scope and Applicability

Use this PCR for paid conversion of identifiable hot-rolled low-carbon non-alloy flat steel coil owned by the customer into a specified uncoated cold-rolled coil. The order covers on-site hydrochloric-acid pickling of hot band, tandem cold reduction, continuous annealing, temper rolling (skin pass), recoiling, and inspection. The mill first releases the conforming coil to the owner at the documented acceptance gate before downstream processing or dispatch. Verify the actual fee and that the customer retains title to both the received hot band and finished coil. The reference output is the completed conversion service. The coil is a separately tracked physical transfer in the customer's material account. [unsd-cpc3-2025; unsd-isic4-2410; intek-sec-2020; usitc-intek-1990; jrc-fmp-bref-2022]

CPC 3.0 subclass 88601 refers to the Division 88 rule for outsourced production on another unit's materials with the output owned outside the processor and the service valued by its fee. ISIC Rev. 4 class 2410 includes cold-rolled flat steel. The I/N Tek financial statements record earned toll revenue and AMUSA's supply, title and risk for hot band. USITC describes I/N Tek's linked operations and identifies adjacent I/N Kote galvanizing as a separate operation. Indiana's historical air permit independently documents the cold line's acid descaling and associated hydrogen chloride control, tandem rolling, and gas-fired annealing. The Commission's later account of toll transfers uses cold-rolled steel as the input to downstream operations and distinguishes retained title from merchant sales. It corroborates the transaction distinction, while the actual order documents establish scope and title for each study. [unsd-cpc3-2025; unsd-isic4-2410; intek-sec-2020; usitc-intek-1990; idem-intek-2004; usitc-cold-rolled-2002]

Other basic iron and steel manufacturing services within the subclass fall outside this narrower route. Exclude smelting, steelmaking, casting and hot rolling, cold rolling ending in full-hard coil, supplier-prepickled feed, batch annealing and separately commissioned finishing. Exclude alloy, stainless, electrical and high-speed steel, long products and tubes, coated or plated coil, cut sheet, stand-alone slitting, blanking, forming, repairs, merchant steel sales, and brokerage, warehouse-only or transport-only services. On-line end cropping or edge trimming necessary for the declared coil and charged as part of conversion belongs to the service; downstream fabrication and separately contracted coating have their own boundaries. [unsd-isic4-2410; usitc-intek-1990; jrc-fmp-bref-2022]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.basic-iron-and-steel-manufacturing-services |
| classification_refs | CPC 3.0 Basic iron and steel manufacturing services, narrower. See manifest and unsd-cpc3-2025. |
| covered_products | Toll cold reduction and specified finishing of customer-owned low-carbon non-alloy hot band to an accepted uncoated flat coil. |
| excluded_products | Other steel grades and product forms, several distinct processing routes, merchant steel goods and separately contracted support and downstream services as delimited in section 1. |
| representative_product | One site-line configuration and agreed input and finished coil specification under a documented toll order. |
| production_route | Receive hot band, complete on-site hydrochloric-acid pickling, tandem cold reduction, continuous annealing and temper rolling, then inspect recoiled steel and document first acceptance. |
| market_state | First accepted mill release of uncoated coil before downstream fabrication, coating or dispatch. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the specified toll cold-rolling service to the customer, evidenced by first accepted uncoated coil release. |
| How much | Service for 1 kg of weighed net accepted cold-rolled steel at the gate. Remove actual mandrel, support, restraint and packaging tare and any separately measured free liquid. |
| How well | Meet the contract's declared grade and composition, thickness and width tolerances, flatness, surface cleanliness and finish, edge and coil condition, annealed and temper state, and required mechanical tests. Retain actual results, methods, sampling and disposition against the specification revision. [usitc-intek-1990; jrc-fmp-bref-2022] |
| How long or cycle | From custody receipt of the order's hot band through first signed acceptance and release at the mill, including order-linked trials, rejected processing and any rework before release. |
| reference_flow_link | cold_rolling_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll cold-rolling service for accepted uncoated low-carbon steel coil |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | toll order and fee evidence; retained customer title to hot band and coil; site and line and reporting period; parent and child coil IDs and heat or lot; received grade and geometry and surface condition and prior processing; included pickling and cold reduction and continuous annealing and temper stages; finished grade and dimensions and flatness and surface and edge and mechanical acceptance criteria; signed first release and gate and weighing condition and actual tare; stock and WIP and reject and rework linkage; utility allocation and waste destinations; upstream steel linkage |

Declare the qualifiers in process or dataset metadata or equivalent evidence. A coil count, theoretical geometry mass, invoice weight or fee can corroborate the release record. Use the sum of first accepted weighed net steel mass Q for the matched cohort.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_mass | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | At first signed release use a calibrated scale and actual tare. Weigh after drainage and record the surface condition, subtract separately measured free liquid where present and verify positive net mass. Preserve original measurements and convert metric tonnes at 1 t = 1,000 kg if collected on that basis. |
| iron_basis | material reconciliation | Mass and documented iron mass fraction | kg; kg/kg | Reconcile iron where scale, wet sludge or dissolved iron leave the cohort. Use measured masses and matched composition and solids evidence. Wet sludge and oxide mass have a different basis from net steel. |
| utilities_units | matched meters | Energy and volume | kWh; MJ; m3 | Keep original electricity in kWh and use 1 kWh = 3.6 MJ when needed. Record the reference conditions and the matching heating-value basis for metered fuel quantities. Keep cooling and rinse recirculation distinct from external water make-up. |
| cohort_basis | all inventory rows | Declared row property | Declared row unit | Divide each attributable exchange amount by Q once after assigning its records and opening and closing stocks to the same accepted cohort. Keep the coil transfer and reference service distinct. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Custody receipt at the mill of identified customer-owned non-alloy low-carbon hot-rolled flat coils with declared grade, geometry, surface and prior processing. This route receives hot band before pickling. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Fee-based conversion to annealed and temper-rolled uncoated coil is within the basic iron and steel manufacturing service subclass. The steel coil is a physical product tracked in the owner's account. |
| recursive_input_rule | Hot-band manufacture is upstream. Internal movement between line zones, recirculation, rework and WIP carryover stay in this account once. A separately contracted upstream or downstream stage receives a separate linked boundary. |
| upstream_dataset_requirement | For the service, link compatible upstream supply for attributable utilities and consumables and downstream treatment for the mill's generated wastes as required by the study. Track the client's hot band and its losses as custody quantities, and link its actual upstream production once in the combined coil system. |
| disclosure | Report the title and fee, input condition, site and route, acceptance gate, cohort and stocks, waste and return destinations, meter boundary and shared load, direct releases, and the combination of upstream steel and conversion inventories. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_route | toll_roll_line | Include receiving and attributable internal moves, preparation and pickling, tandem cold reduction, continuous annealing, temper rolling, recoiling, necessary trimming, inspection and signed acceptance. Include documented in-line cleaning and surface conditioning when required for this same finish and accepted within the conversion order. Capture line setup and cleaning, in-service treatment and abatement, trials, rejects and rework attributable to this route. | usitc-intek-1990; jrc-fmp-bref-2022; eu-fmp-bat-2022 |
| b_gate | cold_rolling_service | Close at first signed conforming release to the owner at the mill. Segregate received, in-process, held and previously released coils. Additional inspections, later shipment and movements between mills add no release quantity. | intek-sec-2020; usitc-intek-1990 |
| b_link | custody and external stages | Keep upstream hot-band production, off-site transport and separate coating or fabrication outside the service. Record hot band, acceptable coil, unused and off-grade returns and actual residues. In the linked coil system account for the actual attributable hot band and service once, including steel assigned to losses. | unsd-cpc3-2025; usitc-cold-rolled-2002 |
| b_releases | ancillary supplies, treatment and direct releases | Track actual energy and make-up material crossing the boundary, and identify every material exchange individually. Use separate fates for collected residues, effluent sent to treatment and documented direct releases after any on-site abatement. Include an additional specific exchange when evidenced, with quantity, unit, source and destination. Record inapplicability or a data gap explicitly. | jrc-fmp-bref-2022; eu-fmp-bat-2022 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| toll_roll_line | Integrated cold rolling and first release | required | One site and qualifying route. Maintain stage-linked activity records for receipt, preparation, reduction, continuous annealing, finishing, capture and treatment, and acceptance. | foreground | cold_rolling_service |

### Process: Integrated cold rolling and first release (`toll_roll_line`)

The listed exchanges are specific rows for the declared route. Conditional flows require evidence of actual occurrence and disposition. Add separately identified, evidenced water sources, utilities, chemicals, wastes and elementary releases when the site has them. Keep internal flows and site ledgers within the reporting process; preserve the stage from which each ledger entry arose.

#### Inputs

##### Product flows

###### Customer hot band (`hot_band_receipt`)

Record actually received net coil mass and tie it to customer custody and the order. Use stock movements for matching and use the attributable steel quantity in the linked product model.

- Selected flow: Unpickled low-carbon non-alloy hot-rolled steel coil
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: intek-sec-2020; unsd-cpc3-2025

###### Purchased grid electricity (`grid_electricity`)

Account for measured rolling, cooling, extraction, pumping, treatment, handling and inspection loads serving the order. Reconcile nested meters and assign the shared remainder before normalization.

- Selected flow: Grid electricity at the site supply point
- Flow property / unit: Energy / kWh
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-fmp-bref-2022; eu-fmp-bat-2022

###### Metered annealing fuel (`anneal_natural_gas`)

Where used, record attributable net external natural gas supply on matched meter and reference conditions, including documented in-gate nonburn losses after returns, retransfers and unused stock. Reconcile actual burn separately, and record evidenced other fuel and purchased heat separately.

- Selected flow: Natural gas for on-site annealing
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-fmp-bref-2022; eu-fmp-bat-2022

###### Purchased inlet water (`municipal_water`)

Where supplied, use inlet measurements and stage attribution for make-up water serving rinsing, cooling and on-site treatment. Distinguish internal circulation. Identify a river or other actual supply separately if used.

- Selected flow: Municipal make-up water
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-fmp-bref-2022; eu-fmp-bat-2022

###### Pickling acid make-up (`pickling_hcl`)

Use weighed solution additions or verified stock issues. Record solution mass and concentration for comparison, and distinguish fresh additions from internal regeneration and circulation.

- Selected flow: Supplied aqueous hydrochloric acid
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-fmp-bref-2022; eu-fmp-bat-2022

###### Rolling oil make-up (`rolling_lubricant`)

Use tank or issue records for the actual selected formulation and retain its identity and concentration. Track added water separately and distinguish internal emulsion circulation.

- Selected flow: Cold-rolling lubricant concentrate
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-fmp-bref-2022; eu-fmp-bat-2022

###### Annealing atmosphere supply (`anneal_nitrogen`)

If supplied, record nitrogen at the line with metering reference conditions. If produced from measured on-site inputs, account for those inputs and keep the internal gas transfer in the stage ledger. Add any different actual gas as its own exchange.

- Selected flow: Purchased nitrogen for annealing
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-fmp-bref-2022; eu-fmp-bat-2022

###### Release strapping supply (`steel_strapping_supply`)

If steel strapping is fitted before acceptance, record actual issued mass and sort reuse and discard by disposition. Exclude the strapping from accepted steel mass.

- Selected flow: Steel coil strapping issued before release
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-fmp-bref-2022

#### Outputs

##### Product flows

###### Accepted toll service (`cold_rolling_service`)

Count the service from accepted coil mass, confirmed by retained title, the fee and first signed release. Use this row as the sole quantitative reference.

- Selected flow: Toll cold-rolling service for accepted uncoated low-carbon steel coil
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: intek-sec-2020; unsd-cpc3-2025

###### Accepted coil transfer (`accepted_coil_to_owner`)

Report the material transferred at the same net mass and gate as used to quantify the service, through a separate custody record with coil genealogy and signed handoff.

- Selected flow: Accepted uncoated low-carbon non-alloy cold-rolled steel coil returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; intek-sec-2020

###### Unused hot band return (`unused_hot_band_return`)

Weigh unused coils or traceable segments actually returned, using the same tare basis as intake. Keep them out of normalized accepted output and retain the recorded transfer.

- Selected flow: Unused unpickled low-carbon non-alloy hot band returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: intek-sec-2020; unsd-cpc3-2025

###### Off-grade coil return (`off_grade_coil_return`)

Record physically returned off-grade coil only where the owner keeps it as material. Do not count it in Q or imply a credit for returning it.

- Selected flow: Off-grade uncoated low-carbon cold-rolled steel coil returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: intek-sec-2020; unsd-cpc3-2025

###### Strapping transferred with coil (`steel_strapping_transfer`)

If installed before the gate, record the mass physically transferred with conforming coil and reconcile it to issued strapping. This is separate from net steel in the coil.

- Selected flow: Steel coil strapping accompanying accepted coil
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-fmp-bref-2022

##### Waste flows

###### Clean steel trimmings sent to waste management (`clean_steel_trims`)

Weigh separately collected line trims and cropped ends of the same material and confirm recipient and treatment. Record genuine product sales separately when the co-output criteria are met and assign each mass once.

- Selected flow: Clean low-carbon steel coil trimming scrap
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-fmp-bref-2022; eu-fmp-bat-2022

###### Discarded off-grade steel coil (`discarded_offgrade_coil`)

Use actual net weigh and disposition records for irrecoverable rejects sent to treatment. Segregate these from clean trimmings, retained rework and owner returns.

- Selected flow: Discarded off-grade low-carbon uncoated cold-rolled coil
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-fmp-bref-2022; eu-fmp-bat-2022

###### Collected scale (`pickling_scale`)

Use sorted solids measurements and assay for separately captured scale where present. Do not report iron in spent liquor or wastewater sludge under this row.

- Selected flow: Separated iron oxide scale from hot-band preparation
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-fmp-bref-2022; eu-fmp-bat-2022

###### Spent acid sent off site (`spent_pickling_liquor`)

Use the measured transfer and documented concentration and iron content of spent liquor leaving the gate. Track any on-site recycling internally and report its actual residuals.

- Selected flow: Spent hydrochloric-acid pickling liquor sent to external treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-fmp-bref-2022; eu-fmp-bat-2022

###### Spent rolling emulsion sent off site (`spent_rolling_emulsion`)

Where transferred, weigh the actual waste emulsion separately from make-up concentrate, net external water supply and on-site oily sludge.

- Selected flow: Spent oil-in-water cold-rolling emulsion sent to external treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-fmp-bref-2022; eu-fmp-bat-2022

###### Dewatered pickling treatment sludge (`pickling_treatment_sludge`)

Weigh actual sludge shipments with container tare and document wet basis, dry solids, iron content and treatment. This row covers iron-bearing sludge from pickling wastewater.

- Selected flow: Iron-bearing pickling wastewater treatment sludge
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-fmp-bref-2022; eu-fmp-bat-2022

###### Oily sludge from rolling-water treatment (`rolling_oily_sludge`)

Where physically separated, weigh oily sludge with actual tare and record the wet/dry basis and treatment. If in-site sludges are inseparable, identify the actual combined waste with supporting composition and one disposition instead of counting both component rows.

- Selected flow: Oily cold-rolling wastewater treatment sludge
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-fmp-bref-2022; eu-fmp-bat-2022

###### Effluent routed to external treatment (`effluent_external_treatment`)

Use the sewer transfer meter and representative analyses where this fate applies. Match volume and pollutant mass to the interval. Treat a verified direct outfall as a separate route with waterborne pollutants individually declared.

- Selected flow: Combined pretreated cold-rolling effluent sent to sewer treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-fmp-bref-2022; eu-fmp-bat-2022

##### Elementary flows

###### Direct fossil carbon dioxide (`fossil_co2_air`)

For onsite combustion, use matching measured releases or calculate from verified actual burned fuel and a compatible factor. Keep purchased energy production in its linked dataset.

- Selected flow: Carbon dioxide, fossil, emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-fmp-bref-2022; eu-fmp-bat-2022

###### Fossil methane from the annealing furnace (`anneal_fossil_methane_air`)

Use combustion methane from an evidenced in-gate furnace and separately trace any actual unburned leak or vent against the same source and interval.

- Selected flow: Fossil methane emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort release A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-ap42-natural-gas-combustion-supplement; ipcc-stationary-fuel-2006

###### Nitrous oxide from the annealing furnace (`anneal_nitrous_oxide_air`)

Use a matching discharge measurement or compatible factor only for the actual in-gate firing unit and mode.

- Selected flow: Nitrous oxide emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort release A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-ap42-natural-gas-combustion-supplement; ipcc-stationary-fuel-2006

###### Carbon monoxide from the annealing furnace (`anneal_carbon_monoxide_air`)

Include material CO with evidence matching the actual fuel, equipment, operating mode and controls.

- Selected flow: Carbon monoxide emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort release A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-ap42-natural-gas-combustion-supplement

###### Annealing furnace nitrogen oxides reported as NO₂ (`anneal_nitrogen_oxides_as_no2_air`)

Use an actual material aggregate on the documented NO₂-equivalent basis. Resolve compatibility with the native aggregate and count any separately verified NO and NO₂ inventory flows only for disjoint coverage.

- Selected flow: Nitrogen oxides as nitrogen dioxide equivalent emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort release A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: idem-intek-2004; epa-ap42-natural-gas-combustion-supplement

###### Filterable particulate from the annealing furnace (`anneal_filterable_particulate_air`)

Include material filterable particulate only where the actual outlet measurement or matched factor resolves that fraction. Keep other or unresolved PM conventions in the evidence and reconcile overlapping fractions.

- Selected flow: Filterable particulate matter emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort release A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: idem-intek-2004; epa-ap42-natural-gas-combustion-supplement

###### Direct hydrogen chloride release (`pickling_hcl_air`)

Where present, derive mass from traceable post-abatement concentration and exhaust volume on the same reference conditions, or use verified integrated stack mass. Captured or transferred acid has a different boundary.

- Selected flow: Hydrogen chloride emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-fmp-bref-2022; eu-fmp-bat-2022

###### Iron at a verified direct outfall (`direct_iron_to_water`)

Use only for an actual monitored freshwater outfall, with analytical iron definition, concentration and water volume aligned. Document a different receiving compartment or analytically distinct elementary substance using a distinct row. Sewer transfers are accounted separately.

- Selected flow: Iron emitted to freshwater
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-fmp-bref-2022; eu-fmp-bat-2022

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_subdivide | toll_roll_line | Separate processing by stage and assign measured order loads first. Include attributable startup, cleaning, trial, held or rejected work and all correction runs. Carry incurred burdens with WIP to its later first release. Retain a failed order with no accepted output in the ledger and document a physically justified assignment if it is a common cohort loss. | jrc-fmp-bref-2022; eu-fmp-bat-2022 |
| a_shared | electricity, heat, water and treatment | Assign a shared remainder only after subtracting separate metered uses. Use measured causal quantities for all users within the same interval, or use synchronized loaded time and independently verified loads for energy and measured hydraulic or pollutant load for water or treatment as relevant. Include standby attributable to the cohort. Reconcile assignments and residuals to each shared supply or service, including routes outside this PCR. Disclose material allocation uncertainty and sensitivity. | jrc-fmp-bref-2022; eu-fmp-bat-2022 |
| a_returns | accepted coil and owner returns | Keep accepted coil and returned customer assets as material custody transfers. Attribute conversion burdens to the sole reference service except where independently qualified co-production requires a reviewed rule. Assign each reject, trim, scale, liquor and sludge to one recorded final destination and include attributable handling and actual treatment. | unsd-cpc3-2025; jrc-fmp-bref-2022 |
| a_cooutput | proposed independently useful output | Selling or returning a residue alone does not establish co-product status. Require documented specification and use, independent demand, contractual title and disposition, measured quantity and a consistent study method. Subdivide if feasible. Apply allocation or a substitution credit only under the reviewed method with matching market and functional evidence where relevant. Keep disposal and recovery records separate and prevent double credit between customer and mill. Use no default scrap credit. | unsd-cpc3-2025; jrc-fmp-bref-2022 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use these independent site ledgers to produce the quantities and substantiate applicability. Establish a formal exchange-level protocol link after verifying the native exchange identity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_orders | toll_roll_line | title, custody and steel stocks | contract, fee, intake and coil movement ledger | Customer and toll order, title for input and output, fee evidence, heat and lot and parent and child coil IDs, material grade and surface, gross and actual tare, release state and timestamp, opening and closing stocks and WIP, genealogy of weld or split segments, reversals and returns | Match signed contract and billing evidence with custody and production records; weigh raw and in-process stocks where practicable and reconcile stocktake and identifiable segments | kg | Each movement and stocktake at both period endpoints | Entire matched cohort from receipt or documented carry-in through release or final disposition | Site receiving, line, WIP stores and owner handoff | Reconcile unique physical events by coil and segment with stock and incurred burdens; preserve attributable carry-in and carry-out | Order, scale and stocktake records plus genealogy and custody signatures |
| cp_release | toll_roll_line | released reference cohort | release ledger and inspection record | Unique output coil, linked input, gate and timestamp, specification revision, gauge and width, flatness and surface condition, edge, anneal and temper state, required mechanical results, test method and sampling, scale, gross and actual tare and measured free liquid if any, signer and disposition | Weigh at the acceptance gate on a calibrated scale; link signed first conforming release to the inspection and metrology records; retain failed, repeat and reversed events under original genealogy | kg; mm; property units in the contract | Each release and contract test interval | First accepted releases in the cohort including records of prior attempts | Inspection and first handoff gate | Sum Q once across positive first conforming release masses; segregate holds, rejects, retests and later dispatch | Scale calibration and tare trace, measured and accepted specification, signed release and status history |
| cp_utilities | toll_roll_line | energy and stage utilities | interval metering and equipment-state ledger | Parent and submeter IDs, served zones, timestamps and readings, kWh, fuel, metered volume and reference conditions, heating-value basis, purchased heat, nitrogen and any other gas, water by source and purpose, meter coverage, load and time of all users, standby and treatment loads | Synchronize meters and coil/line events including stop and rework; check served populations against meter maps and supply totals; identify make-up water and internal recirculation separately | kWh; MJ; m3; h | At meter intervals and material changes of equipment state | All intervals supplying the matched release cohort including preparation and carried WIP | Line zones and served shares of utility and treatment equipment | Assign independently measured amounts and physically justified shared remainder; reconcile recipients and residual with supply | Meter map and checks, original readings and interval coverage, causal shares and uncertainty |
| cp_materials | toll_roll_line | chemicals, rejected steel and solid or liquid residues | consumable issue, residual assay and disposition ledger | Acid and oil identity, concentration and net issue, stocks, strapping and other individually evidenced supplies, trims, samples and rejects, separated scale, actual sludge wet mass and solids and iron content, spent acid and emulsion, net weights and tare, container, custody and actual destination | Reconcile measured tank or warehouse issues to stock; weigh segregated residuals and match representative analyses and actual manifests or transfer receipts; assign each quantity to one category and destination | kg; kg/kg; m3 | Each issue or transfer, representative samples by stream, and period close | Cohort movements, opening and closing stocks including held material, and actual residue destinations | Line, relevant treatment and residual holding or handoff | Aggregate by specific stream, stage, wet/dry and composition basis and disposition; keep steel cuts, oxide, solids and liquid fractions distinct | Scale, sampling and assay records, stock ledger, signed destination and custody |
| cp_anneal_firing | toll_roll_line | Annealing furnace fuel and releases | Independent meter, line map, furnace state and monitoring | furnace and outlet ID, gas grade, heating value and reference state, metered supply, ignition and active firing interval, duty and starts/stops, control state, returns, unused stock, bypass, purge, losses and fate, species coverage | Verify firing from dedicated or reconciled branch measurement and furnace state. Match outlet measurements to the same source and interval. Distinguish pickling control, adjacent coating, external heat and in-gate annealing, and reconcile any shared fuel or release coverage | reference m3, MJ and kg per species | Each meter interval and material state change | Matched cohort including attributable starts, stops and rework | Actual in-gate annealing furnace and its outlet | Attribute supply, actual burn and nonburn fate by unit and disjoint measured species | Meter, operating, gas, controls and species measurement evidence |
| cp_releases | toll_roll_line | actual external effluent and direct releases | discharge, stack and fuel evidence ledger | Outfall or stack ID, receiving medium, control boundary, time, volume and conditions, concentration or measured mass by substance, analytical method and detection limit, site combustion factor and provenance when used, data gaps | Match monitored post-control concentrations and relevant measured flows in a common interval and basis, or use validated integrated records; separate sewer transfer and direct discharge and capture | m3; mg/L; mg/m3; kg | Meter interval and representative monitoring or justified factor coverage | All attributable release intervals including treatment and documented stock carryover | Actual stack, sewer transfer or outfall serving the reported line | Attribute compatible loads to the cohort and sum each release and compartment once; document representativeness and unmeasured coverage | Sampling plan, laboratory report, meter or validated factor, actual receiving medium and completeness |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| first_release_mass | cold_rolling_service | Q = sum of gross scale reading less actual non-coil tare and separately measured free liquid for each uniquely first accepted coil or identifiable segment. Exclude rejected or reversed events and resolve duplicated genealogy, holds and later shipping entries. Stop a per-kg result when Q is zero or negative. | cp_orders; cp_release | Positive Q in kg of net coil at first release | |
| iron_reconcile | all steel and iron-bearing material | Opening stock and WIP iron plus incoming iron equal closing stock and WIP iron plus accepted coil, returned steel, separately treated residuals and direct releases expressed as iron, within documented measurement uncertainty. Use net mass times matched iron fraction for dry solids, wet mass times dry-solids fraction times dry-solids iron fraction for wet solids, and measured liquid volume times matching iron concentration with unit conversion for liquid. Include other confirmed iron inputs if material. Compute the residual rather than forcing closure. Keep stages, including waste transfer to external treatment, counted once. | cp_orders; cp_release; cp_materials; cp_releases | Iron reconciliation in kg, unresolved residual and closure uncertainty | jrc-fmp-bref-2022; eu-fmp-bat-2022 |
| coil_yield | matched steel cohort | Report accepted net coil Q divided by matched net hot-band feed released to the processing cohort. Derive feed from attributable net receipts plus opening raw stock and input-basis WIP minus closing raw stock and input-basis WIP and unused returns, all in kg on the recorded net hot-band input basis. Trace WIP back to its input-equivalent mass with coil genealogy and measured splits. Report grade or oxide effects on comparability; leave yield unresolved if matching fails. | cp_orders; cp_release; cp_materials | Accepted net coil yield in kg/kg and accountable reject and return mass | |
| utility_assignment | attributed utility, treatment and shared loads | For each interval, add independently metered draws and a share of the reconciled remainder. Compute that share using the cohort's measured causal driver divided by the sum of that driver for all served users. A nonpositive or missing driver denominator requires review. Carry incurred burdens with traced WIP and check balances against site supply. | cp_orders; cp_utilities; cp_materials; cp_releases | Attributable exchange numerator A_i by stage and original unit, plus reconciliation | jrc-fmp-bref-2022; eu-fmp-bat-2022 |
| anneal_combustion | Actual in-gate fuel-fired annealing | Reconcile dedicated or independently supported branch metering by furnace and interval. Use furnace readings for actual gas burned only during evidenced active firing after resolving meter-downstream bypass, unburned purge, returns and other nonburn paths. Use matched measured release or multiply actual fuel burned by a factor compatible with the gas, furnace technology, start or load mode, control and units. Match reference conditions and gross or net heating-value basis. Permit conditions identify equipment and controls. Treat any verified unburned leak or vent according to its final fate and compatible species evidence. Link purchased annealing heat upstream once. | cp_anneal_firing; cp_utilities; cp_releases; utility_assignment | Attributable net supply, actual fuel burned and measured or calculated releases by furnace | idem-intek-2004; epa-ap42-natural-gas-combustion-supplement; ipcc-stationary-fuel-2006 |
| release_load | evidenced foreground releases | Calculate pollutant mass from the verified matched concentration and volume intervals or use verified integrated mass. For mg/m3 times m3 divide by 1,000,000 for kg. For mg/L times m3 divide by 1,000 for kg. Reconcile joint measurement and separate components by species, source, outlet and interval. Keep annealing exhaust distinct from pickling HCl, other evidenced process releases and water outfalls. Use joint measurements once for covered releases. Report below-detection treatment, method coverage and discharge destination. | cp_utilities; cp_releases; anneal_combustion | Attributable pollutant mass in kg by substance and receiving medium | eu-fmp-bat-2022 |
| normalize | all inventory rows | After assigning each actual exchange to the matched cohort, divide its attributable numerator A_i by Q once. Retain each exchange direction, numerator and original unit. The separately reported accepted steel transfer is Q / Q, or 1 kg per 1 kg reference flow, with custody recorded independently of the service. | cp_orders; cp_release; cp_utilities; cp_materials; cp_releases | Inventory quantities per 1 kg reference flow | |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_order | title, route and gate | Verify that actual payment is for the specified completed conversion and that title to both input and accepted output remains with the customer. Distinguish separate charges and downstream operations. | Executed order and fee evidence, custody chain, line routing and approved release |
| dq_cohort | first release and WIP | Link receipt, scale, laboratory, route and first release records under unique coil genealogy. Trace splits and joins. Retain original disposition history and reconcile with opening and closing stock and the reporting interval. | Scale and tare evidence, signed inspection and first release, production, stock and correction ledger |
| dq_variability | supplies, residuals and releases | Quantify measurement and allocation uncertainty with actual site evidence. Disclose sampling, meter coverage, unassigned loads, moisture or solids evidence, and documented reasons for an absent or immaterial exchange. Unmeasured material exchanges remain gaps. | Meter diagrams and reconciliation, measurements, detection limits, stock and destination evidence |
| dq_ranges | all amounts | Obtain site values and disclose unavailable quantities. The public documents establish route, transaction and monitoring context. Their sector ranges, economic data and operating examples provide no transferable default for this cohort or full service boundary. | Raw numerators, accepted Q, representativeness statement and data gap register |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | dataset | Verify executed fee and retained title, hot-band grade and prior surface state, integrated line route, and specified first accepted uncoated coil release. Require evidence that separate service or goods transactions and out-of-scope stages are outside this contribution. | unsd-cpc3-2025; unsd-isic4-2410; intek-sec-2020; usitc-intek-1990 |
| v_reference | cold_rolling_service | Require one reference product output at 1 kg and a finite positive Q derived from unique signed conforming releases. Check weighing, actual tare, contract quality methods and results, and agreement of the service and physical coil custody basis. Billing weight, gross weight, coil count and dispatch totals are insufficient. | |
| v_balance | material and utility records | Reproduce each numerator and the cohort's iron, stock, utilities and destination reconciliation. Trace rejected and reworked coils, capture and external treatment, signed returns and any co-output claim. Hold completeness when a material mismatch, unjustified assignment, unknown fate or missing evidence prevents closure within documented uncertainty. | jrc-fmp-bref-2022; eu-fmp-bat-2022 |
| v_link | combined coil model | Check that upstream hot band, on-site conversion, external treatment and downstream service stages each enter the owner's model once and that any substitution or allocation is documented and applied consistently at both boundaries. | unsd-cpc3-2025; jrc-fmp-bref-2022 |
| v_native | native dataset linkage | Verify each exact native exchange identity, property and unit before linking. Keep evidence gaps and validation completeness visible. Verification of cohort arithmetic and acceptance does not establish scientific approval or native format conformance. | |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use an independently qualified service contribution within a linked model for customer-owned uncoated low-carbon cold-rolled coil. Add actual attributable upstream hot band and separately scoped later operations when relevant. |
| allowed_use | Same site and route, compatible grade and prior processing, integrated pickling through temper rolling, and matching first-release specification, measurement basis and period. |
| excluded_use | Complete steel production or life-cycle model on its own, default process result, merchant goods, other materials and routes, separate trimming or coating services, or direct numerical transfer to a different mill or line without independent representativeness evidence. |
| required_metadata | Reference qualifiers, order and custody mechanism, source provenance and period, staged activities and operational boundary, acceptance evidence, cohort and stock reconciliation, utility sharing, residual and release treatment, allocation, and linkage to upstream material. |
| required_quality_disclosure | Actual quantitative coverage, uncertainty and estimated shares, scale and meter and sampling coverage, disposition evidence, unresolved native identities, and results of validation including skipped or inconclusive checks. |
| update_trigger | Change in ownership or purchased service scope, hot-band or coil specification, site or line route, gate or weighing method, utility sourcing or allocation, waste fate or data quality. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=480), pp. 473 and 480 | Division 88 ownership and fee test and subclass 88601. |
| unsd-isic4-2410 | official_guidance | [UNSD, ISIC Rev. 4 class 2410](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2410) | Activity inclusion of cold-rolled flat steel and distinction of the chosen route within basic steel production. |
| intek-sec-2020 | literature | [I/N Tek, SEC-filed financial statements at September 30, 2020](https://www.sec.gov/Archives/edgar/data/764065/000076406521000045/ex996-intek2020930.htm), Notes 1 and 4 | Actual hot-band toll processing arrangement, supply, retained input title and risk, earned fees, and separate adjacent galvanizing operation. |
| usitc-intek-1990 | official_guidance | [USITC Publication 2316, Joint Venture Developments](https://www.usitc.gov/publications/332/pub2316.pdf), pp. G-14–G-15 | I/N Tek's linked pickling, tandem reduction, continuous annealing, temper rolling and inspection, and the separate downstream galvanizing at I/N Kote. |
| epa-ap42-natural-gas-combustion-supplement | official_guidance | [US EPA AP-42 §1.4 Natural Gas Combustion](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf), §§1.4.2–1.4.4 and Tables 1.4-1 and 1.4-2 | Species, control and particulate basis for applicable natural gas firing only. |
| ipcc-stationary-fuel-2006 | official_guidance | [IPCC 2006 Guidelines, Volume 2 Chapter 2 Stationary Combustion](https://archive.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf), §2.3.1 and Eq. 2.3 | Actual burned fuel and technology-specific greenhouse gas attribution. |
| idem-intek-2004 | official_guidance | [Indiana Department of Environmental Management, I/N Tek and I/N Kote Part 70 permit T141-7316-00159](https://permits.air.idem.in.gov/7316f.pdf), PDF pp. 9 and 33–35 (EU7-1 and EU22), and Response 37 | Distinguishes cold rolling from adjacent coating; corroborates acid pickling with hydrogen chloride control, rolling, and gas-fired annealing boundaries. |
| usitc-cold-rolled-2002 | official_guidance | [USITC Publication 3536, Certain Cold-Rolled Steel Products](https://www.usitc.gov/publications/701_731/pub3536_1.pdf#page=36), pp. 22–23 | Actual downstream tolling example with retained title to the cold-rolled feed and distinction from merchant transfers. |
| jrc-fmp-bref-2022 | official_guidance | [European Commission JRC, Ferrous Metals Processing Industry BREF](https://eippcb.jrc.ec.europa.eu/reference/ferrous-metals-processing-industry), 2022, cold rolling | Carbon steel cold-rolling operations and relevant energy, water, consumables, waste and emission boundaries. |
| eu-fmp-bat-2022 | standard | [Commission Implementing Decision (EU) 2022/2110](https://eur-lex.europa.eu/eli/dec_impl/2022/2110/oj/eng), Annex sections 1.1 and 1.3 | Separate monitoring of water, energy, materials, residues and releases, including hydrochloric-acid pickling, cold rolling and treatment. |
