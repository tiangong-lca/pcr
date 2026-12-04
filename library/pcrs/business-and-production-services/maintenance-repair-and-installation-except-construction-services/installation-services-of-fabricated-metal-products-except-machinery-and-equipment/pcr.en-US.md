---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-fabricated-metal-products-except-machinery-and-equipment
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract installation of a prefabricated stainless steel liquid storage tank

## 1. Scope and Applicability

Apply this PCR to the independently evidenced, fee-based physical placement and specified mechanical attachment of one empty, fully fabricated, above-ground atmospheric stainless steel tank for passive liquid storage at a prepared bay of an existing industrial site. The customer holds title to the identified tank before, during and after the installation. The installer takes temporary custody at the agreed on-site staging point, provides the contracted work and hands back the same tank at its designated installed position. A distinct fee item or accepted priced work order must match the actual tank-only work and the first signed placement acceptance. A job covering several tanks can support separate items if each satisfies these conditions and the shared work can be attributed.

The UNSD notes explicitly include installation of fabricated tanks under installation of fabricated metal products, except machinery and equipment. The note covers a wider class of services than this tank-only route. Keep civil construction, alteration of the prepared bay or support, field manufacture or welding of the tank, and tank supply or title transfer outside this gate. Separately account for machinery and process-control installation, including active fermentation, agitation, heating or cooling, pumps, fixed piping, controls and process commissioning. Keep stand-alone freight, unloading or lifting without accepted final placement, bare equipment hire, removal of a prior tank, operation, and later maintenance or relocation outside this gate. On-site handling after custody intake belongs to the service when it is integral to the placement.

Kinsley documents completed rigging and setting of assembled tanks that store liquid before bottling. Stainless Fabrication distinguishes buying a shop-built tank from arranging installation. Dow's filed certification illustrates signed placement and condition evidence for identified storage tanks. Davis's commissioned fermentation tank placement and AMS's completed galvanizing process-tank rigging and quotation route illustrate the contracting and activity records only. Bay County's awarded project includes stainless chemical storage tank installation in a broader system upgrade. These public cases establish physical or commercial activity and documentary patterns. Apply the tank-only fee, custody, initial condition and acceptance tests to the actual job records.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-fabricated-metal-products-except-machinery-and-equipment |
| classification_refs | See the manifest classification entry and the canonical mapping for the linked classification decision. |
| covered_products | Separately priced and accepted first physical installation of a customer-owned, fully fabricated, passive stainless steel liquid storage tank in a prepared existing industrial bay |
| excluded_products | Tank sale, on-site fabrication, civil construction, active machinery installation, piping and controls, commissioning, independent freight or handling, tank replacement removal, operation and maintenance |
| representative_product | Accepted placement of an empty atmospheric stainless steel storage tank on its existing prepared support, with the contract-specified mechanical interface documented |
| production_route | Staging custody and condition check, installation-specific setup, internal handling and rigging, final placement and any specified mechanical attachment, placement inspection, tank-only acceptance and attributable closeout |
| market_state | Accepted contracted installation at the specified bay before process connection and operation, with customer title continuous across the handoff |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed contract installation of one eligible customer-owned tank in its designated bay |
| How much | One accepted tank installation event |
| How well | Initial and final records identify the same tank and bay. First authorized tank-only signature confirms specified final position, condition and agreed mechanical interface based on the placement checklist. |
| How long or cycle | One work-order cycle from custody intake at the prepared site staging point to first signed tank-only placement acceptance. Attribute job-specific setup, rework and closeout to that cycle. |
| reference_flow_link | `accepted_tank_installation` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted installation service for a prefabricated stainless steel liquid storage tank |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | provider and customer roles; title and tank-only fee evidence; work order and unique tank identifier and bay; empty fully fabricated above-ground atmospheric passive stainless tank; documented dimensions and empty mass if available; support and specified attachment state; staging intake and first signed tank-only placement acceptance; signatory role and gate dates; placement equipment and energy route; exceptions and rework; shared-work and waste coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_item_count | `accepted_tank_installation` | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one first accepted tank installation for each unique work-order, tank and bay combination in the declared qualifying cohort. Repeated placements and signatures for the same event add zero items. Cross-reference superseding orders and duplicate invoices to the original installation event before counting. Tank mass, capacity, lift count, hours and fees provide context or attribution evidence. |
| resource_units | `rigging_diesel`, `site_electricity` | Volume or energy, as measured for each exchange | L or kWh | Retain dated diesel litres and cumulative electricity meter readings or equivalent actual energy logs with attribution evidence. Record one final exchange quantity per energy carrier. For an energy conversion, 1 kWh = 3.6 MJ. Any fuel density, net calorific value or volume conversion used must match the fuel record and stated unit basis. |
| solid_quantity | Fasteners, protective film and waste | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Record net as-handled mass by material and fate using a traceable weighing record or a counted lot with verified unit mass. Preserve gross and tare when weighed. Use tank empty mass only as a contextual qualifier when supported by a tag-matched record. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One already fabricated, empty, passive atmospheric stainless steel liquid storage tank offered at the on-site staging point under a priced installation work order. Its final bay and receiving support already exist and are ready. |
| starting_condition_role | Tank tag, title, configuration and intake condition establish the installed asset and service eligibility. Record the asset in the custody ledger. Its manufacture and upstream transport belong to the customer's separate tank product system. |
| product_classification_scope | Fee-based physical installation of a fabricated metal storage tank in a prepared industrial bay, within the wider subclass for non-machinery fabricated metal product installation. |
| recursive_input_rule | If a subcontracted installation dataset supplies part of the same placement event, bind the subcontract gate and supplied processes. Use either its compatible inventory or its disaggregated foreground loads for each covered activity. |
| upstream_dataset_requirement | Match fuel supply without in-scope combustion, grid electricity by geography, voltage and period, supplies by delivered material state, and waste treatment by verified receiving route. Declare which supply, mobilization, capital and treatment processes are linked and which are outside the stated coverage. |
| disclosure | Declare physical gates, custody and responsibility, priced scope, existing bay and support, equipment and energy route, split of shared or subcontracted resources, capital and reusable gear accounting, separately linked activities, and unresolved quantities or destinations. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| qualify_separable_scope | tank_placement | Match the priced work order or invoice item to the identified tank and independent purchaser or delegate acceptance. Confirm customer title and tank-only duty. When invoices combine placement and other work, require a priced identifiable item plus operational separation of the loads. | `unsd-cpc3-notes-2025`; `sfi-shop-tank-installation`; `bay-county-21-60-award` |
| set_placement_gates | tank_placement | Begin at documented custody of the completed tank at staging. Include attributable setup, internal handling, rigging operation, specified mechanical attachment to existing interfaces, placement checks, repeats before first signed acceptance and incidental clean-up and gear recovery. Any job-specific closeout after the signature remains assigned to the same event. | `kinsley-aseptic-tank-setting`; `egle-dow-tank-certification`; `ams-kvk-tank-placement` |
| segregate_other_work | tank_placement | Separate external freight and personnel or gear travel to and from the site, existing building and support provision, tank manufacture or modification, civil works, process connections, commissioning, operation and later maintenance. Disclose separately modelled mobilization or waste transport. If an excluded activity shares a record or supplier with placement, require auditable separation. | `unsd-cpc3-notes-2025`; `bay-county-21-60-award`; `davis-tank-placement` |
| distinguish_material_custody | tank_placement | Track the unchanged customer tank as an intake and handback on the custody ledger. Treat newly added service-supplied permanent hardware as installation input and pass its burden to the installed system once. Identify pre-supplied hardware, returned reusable gear and protective packing by source and fate. Charge service waste handling according to the actual responsibility and receiving point. | `egle-dow-tank-certification`; `ghgp-product-standard-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| tank_placement | On-site passive stainless storage tank placement, acceptance and closeout | required | Priced tank-only service, empty finished tank at staging, prepared bay and first signed placement acceptance | Gate-to-gate service with job-level records for intake, setup, placement, attachment, rework, acceptance and residual fates | `accepted_tank_installation` |

The following rows cover named exchanges on eligible jobs. Add other evidenced material or fuel types, discarded materials and individual releases as atomic exchanges when they occur. Preserve tank and reusable gear custody, machine deployment and invoice data as distinct records. For bought or hired equipment, identify asset, use interval, useful-life or supplier allocation evidence and existing capital coverage. Apply any attributable capital share once under the study's declared capital treatment and disclose coverage or omission. The examples supply no transferable usage ranges or machine-duty defaults. Collect actual quantities and document gaps. A missing record is unknown. Use zero or `not_applicable` only with evidence that the exchange was absent.

### Process: On-site passive stainless storage tank placement, acceptance and closeout (`tank_placement`)

#### Inputs

##### Product flows

###### Non-road rigging diesel (`rigging_diesel`)

Include the net supply used for the identified non-road rigging duty. Reconcile actual grade and blend, burned fuel in covered duty including idle and repeats, and independently documented attributable net non-combustion loss. Exclude unused stock, returns and other jobs or external movement from this quantity. Trace actual losses separately from exhaust.

- Selected flow: Non-road diesel fuel
- Flow property / unit: Volume / L
- Amount rule: Attributable litres of covered fuel burned plus independently reconciled net non-combustion losses supplied for that cohort, divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_rigging_fuel_balance`
- Sources: `ams-kvk-tank-placement`; `epa-mobile-combustion-2023`


###### Aqueous urea exhaust fluid used by actual non-road rigging equipment (`rigging_scr_urea_solution_in`)

Use only where the identified asset performing covered lifting or placement has an operating selective catalytic reduction system and records substantiate separate exhaust-fluid supply for that duty. Verify actual product composition, condition and measured demand. Keep retained stock, returned liquid, lost fluid and any independently evidenced releases on their observed fates. Reconcile supplier datasets before adding an exchange.

- Selected flow: Aqueous urea solution for non-road exhaust aftertreatment
- Flow property / unit: Mass / kg
- Amount rule: Actual separately supplied amount attributable to eligible operation measured as net kg, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_rigging_fuel_balance`
- Sources: `manitowoc-carrydeck-def`; `ghgp-product-standard-2011`

###### Purchased site electricity (`site_electricity`)

Record actual electricity drawn by placement equipment, dedicated work lighting or powered hand tools when supplied by the site grid. Keep unrelated plant loads and electricity generated from already counted on-site fuel out of this row.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable grid kWh from matched meters or traceable charging logs divided by accepted items.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol:
- Sources: `kinsley-aseptic-tank-setting`


###### Permanent stainless steel mechanical anchor (`stainless_anchor`)

Record evidenced stainless mechanical anchors issued for the tank interface. Use installation stock reconciliation for anchors left with the installed unit and attributable losses. The existing support and pre-supplied hardware retain their original product accounting.

- Selected flow: Stainless steel mechanical anchor
- Flow property / unit: Mass / kg
- Amount rule: Net service-supplied anchor mass consumed in the matched cohort divided by accepted items.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol:
- Sources: `egle-dow-tank-certification`


###### Job-issued polyethylene protective film (`polyethylene_protection`)

Record the actual service-issued polyethylene film consumed for temporary protection when its material is verified. On-arrival shipping film belongs to its documented upstream packaging issue.

- Selected flow: Polyethylene protective film
- Flow property / unit: Mass / kg
- Amount rule: Net film issued to the activity after unused returns, divided by accepted items.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol:
- Sources: `ghgp-product-standard-2011`


##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows


###### Accepted tank installation service (`accepted_tank_installation`)

First signed acceptance after documented physical placement is the service output. Match the signed record to the tank and bay, and resolve any pre-acceptance exceptions.

- Selected flow: Accepted installation service for a prefabricated stainless steel liquid storage tank
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol:
- Sources: `kinsley-aseptic-tank-setting`; `egle-dow-tank-certification`


##### Waste flows


###### Discarded polyethylene protective film (`waste_polyethylene_film`)

Distinguish discarded on-arrival film handled by the work order from discarded service-issued film. Preserve origin, net mass, any carry-over and treatment destination for each lot.

- Selected flow: Waste polyethylene protective film
- Flow property / unit: Mass / kg
- Amount rule: Evidenced net mass transferred to the specified waste receiver per accepted item. Track any retained quantity separately until its fate is verified.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol:
- Sources: `ghgp-product-standard-2011`


###### Discarded stainless steel anchor (`waste_stainless_anchor`)

If installation rework creates a discarded stainless steel anchor, identify it separately from unused stock, recoverable hardware and any avoided or redesigned interface.

- Selected flow: Waste stainless steel anchor
- Flow property / unit: Mass / kg
- Amount rule: Measured or documented net mass transferred to the evidenced receiving route per accepted item.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol:
- Sources: `ghgp-product-standard-2011`


##### Elementary flows


###### Fossil carbon dioxide from on-site diesel combustion (`diesel_fossil_co2`)

Report the site's fossil carbon dioxide to air only for the diesel actually combusted. Match the fuel composition and use one direct-emission method.

- Selected flow: Carbon dioxide, fossil
- Flow property / unit: Mass / kg
- Amount rule: Mass from verified fossil components of fuel actually burned on site using compatible component factors or independently measured and supported fossil attribution, divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol:
- Sources: `epa-ghg-hub-2025`


###### Biogenic carbon dioxide from actual rigging fuel combustion (`diesel_biogenic_co2`)

Use only for verified biogenic carbon in fuel actually burned by covered non-road equipment. Resolve fuel blend and provenance with delivery records and a compatible carbon calculation or verified partition of measured CO₂. Preserve distinct fossil and biogenic quantities with a common combustion total.

- Selected flow: Carbon dioxide, biogenic
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable biogenic combustion CO₂ mass divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_direct_releases`
- Sources: `epa-mobile-combustion-2023`; `epa-ghg-hub-2025`

###### Methane from on-site diesel combustion (`diesel_ch4`)

Report diesel combustion methane to air using a matched non-road engine and fuel factor or attributable measured emissions.

- Selected flow: Methane
- Flow property / unit: Mass / kg
- Amount rule: Compatible activity for actual covered combustion times the matched methane factor, or measured attributable mass, divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol:
- Sources: `epa-ghg-hub-2025`


###### Nitrous oxide from on-site diesel combustion (`diesel_n2o`)

Report diesel combustion nitrous oxide to air separately, using a matched non-road engine and fuel factor or attributable measured emissions.

- Selected flow: Nitrous oxide
- Flow property / unit: Mass / kg
- Amount rule: Compatible activity for actual covered combustion times the matched nitrous oxide factor, or measured attributable mass, divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol:
- Sources: `epa-ghg-hub-2025`

###### Carbon monoxide from actual rigging combustion (`rigging_exhaust_co`)

Use when actual non-road exhaust CO is evidenced for the measured or matched engine and operating duty. Apply a covering factor only if its fuel, technology and loading basis is compatible with the observed operation.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable exhaust CO mass divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_direct_releases`
- Sources: `epa-moves-nonroad-reports`

###### Nitric oxide from actual rigging combustion (`rigging_exhaust_no`)

Use only for the measured or independently evidenced exhaust NO fraction for the actual non-road engine, control and duty state. An aggregate NOx measurement or factor alone cannot establish NO mass.

- Selected flow: Nitric oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable exhaust NO mass divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_direct_releases`
- Sources: `epa-moves-nonroad-reports`

###### Nitrogen dioxide from actual rigging combustion (`rigging_exhaust_no2`)

Use only for the measured or independently evidenced exhaust NO₂ fraction for the actual non-road engine, control and duty state. Aggregate NOx expressed as NO₂ equivalent still requires actual species evidence.

- Selected flow: Nitrogen dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable exhaust NO₂ mass divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_direct_releases`
- Sources: `epa-moves-nonroad-reports`

###### Sulfur dioxide from actual rigging combustion (`rigging_exhaust_so2`)

Use for measured attributable exhaust SO₂ or a compatible sulfur calculation or model matching sulfur in the burned fuel and the actual engine and control state. Reconcile separately retained sulfur or sulfur already counted in primary exhaust particles when the factor distinguishes these paths.

- Selected flow: Sulfur dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable exhaust SO₂ mass divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_direct_releases`
- Sources: `epa-moves-nonroad-reports`

###### Primary PM2.5 from actual rigging exhaust (`rigging_exhaust_pm25`)

Use only for confirmed size-specific primary exhaust PM2.5 under the actual engine and control state. Match the documented aerosol and filterable or condensable coverage. Keep this exhaust fraction distinct from site dust and any overlapping particulate total.

- Selected flow: Primary exhaust particulate matter, PM2.5, to air
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable exhaust PM2.5 mass divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_direct_releases`
- Sources: `epa-moves-nonroad-reports`

Use these exhaust exchanges only for actual combustion within the accepted installation gate. Identify any independently verified nonfuel carbon or other release from aftertreatment on its own source and reporting basis before adding it to the inventory. Keep purely electric periods and excluded work outside the exhaust quantity.

## 7. Allocation and Co-product Handling

### Allocation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| assign_directly | tank_placement | Attribute meter intervals, equipment fuel, material issues, subcontract services and documented idle or repeat work directly by work order and tank where possible. Include pre-acceptance repeat work for the accepted event, including corrected placement without a second service count. | `ghgp-product-standard-2011` |
| share_residual_load | tank_placement | First subdivide shared setup or equipment loads by actual work. If separation is unavailable, use a resource-relevant measured driver, such as matched power and runtime for the same electrical load or matched fuel use by duty state for the same equipment. Subdivide equipment and duty classes before applying a time share. Reconcile the drivers and shares for all benefiting activities, including out-of-scope jobs. Where the necessary driver cannot be evidenced, declare the unresolved share and withhold a complete result. | `ghgp-product-standard-2011` |
| retain_failed_work | tank_placement | For a matched period cohort, attribute irrecoverable efforts on unaccepted, aborted or failed jobs from the same eligible delivery route to that cohort, using the same separation rules. These have zero accepted items. Disclose the numerator contribution and exception count. A standalone aborted job or a cohort with zero accepted items yields no normalized result. | `ghgp-product-standard-2011` |
| reconcile_ownership_and_fates | tank_placement | The only service output is the accepted installation. The customer's tank, reusable gear returned to stock or to the lessor, and waste delivered to a treatment receiver yield no extra service item or automatic credit. Record a single verified fate per physical issue or per reconciled portion, and disclose any separate recovery modelling required by the study. | `ghgp-product-standard-2011`; `sfi-shop-tank-installation` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_acceptance | tank_placement | Job eligibility, asset custody and accepted count | Work order, intake check and acceptance register | Provider, customer, scope and fee reference, documented title, tank serial or unique tag, configuration, dimensions, empty mass if known, bay and existing support, staging time and condition, attempt and exception IDs, acceptance date, signatory basis and result | Reconcile the priced order or invoice with the custody record, tag-matched placement checklist and first signed tank-only acceptance. Retain contemporaneous status of every job in the cohort. | item | Each event and attempt | From intake through first acceptance and attributable closeout, with open jobs and carry-over tagged at cut-off | Work order and named existing industrial site, bay and staging point | Count each eligible accepted work-order, tank and bay combination once, and retain counts of attempted, rejected, open and aborted events separately. | Linked fee record, title or custody evidence, site checklist, first signed acceptance and exception log |
| cp_equipment_energy | tank_placement | On-site equipment deployment, fuel and electricity evidence | Meter, fuel and subcontractor activity records | Asset and duty class, supplier, power source, dated opening and closing readings, fuel issue, return and stock records, attributable idle time, separate loads, location and coverage of any supplier dataset | Reconcile actual metering or traceable fuel logs with equipment and work-order time records. Isolate matching attributable charging and any supplier-covered consumption. | L, kWh, h | Each relevant shift or meter interval | Complete matched operating intervals including in-scope setup, repeats and closeout | Staging and placement areas and associated on-site equipment | For each carrier, allocate shared interval readings by documented drivers, then sum attributable quantities for the exact count cohort before normalization. | Calibration or documented meter accuracy, fuel or charge records, supplier coverage declaration, interval reconciliation |
| cp_rigging_fuel_balance | tank_placement | Attributable rigging fuel supply, burned fuel, measured losses and exhaust-fluid supply | Asset and duty, observed source and waste records | Work order, tank and asset ID, engine/powertrain, fuel grade, density, sulfur, blend and carbon origin, matched tank stocks and issues, metered burn, returns and recovered usable fuel, nonburn loss by fate, on-site duty and idle or repeat work, control state and DEF issues, supplier boundary | Reconcile net attributable supply, actual burn and loss while excluding outside or other jobs, tank inventory and reusable stock. Allocate shared measured supply only with a verified physical driver and scope; identify electrical duty and shared/supplier coverage. | recorded L or kg, kWh and observed duty | Each source, stock cut and matched duty interval | Scope-matched start, active, idle, repeat and closeout phases | Accepted installation staging and prepared bay, actual equipment and receiving points | per reference flow | Work and asset records, fuel batch and meter evidence, reconciled stocks and observed loss disposition, supplier coverage |
| cp_material_and_gear | tank_placement | Permanent hardware, temporary protection and reusable gear | Job stock, equipment deployment and return ledger | Item and material, tank or job tag, ownership, source, stock issue and return, gross and tare or unit mass, quantity left attached, gear ID, deployment interval, rental return and capital basis | Check inventory issues and physical state against the placement and closeout records. Separate permanent additions, one-use protection, reusable gear and returned stock before adding material quantities. | kg for solids, item and h for gear evidence | Each issue, return, deployment or attachment | All issues across matched work including pre-acceptance repeats and closeout | Identified job stock and gear serving the placement site | Calculate net service-supplied use by material and reconcile each issue to installed, returned, remaining and discarded quantities. An equipment rental service and the equipment's separate operating or allocated capital inputs must have distinct coverage. | Stock tickets, scale or unit mass record, receiving and rental records, supplier coverage and asset-use logs |
| cp_residual_fates | tank_placement | Origin and receiving route of each residual | Waste log, weigh ticket and receiver record | Work order, material, origin, ownership, generation and transfer dates, net mass, carry-over, route and receiver, custody transfer evidence | Reconcile site waste and material issue ledgers with receiver tickets. Record generation and transfer separately if material remains on hand. | kg | Each waste lot or transfer | Matched work through closeout, track transfer dates and retained quantities through verified fate | Actual installation waste custody and documented receiving point | Sum distinct verified transfers by material and route. Reconcile opening stock and generation to transfer and closing stock and identify upstream-origin material. | Tare or mass ticket, receiving receipt or manifest, storage reconciliation and unresolved destination flags |
| cp_direct_releases | tank_placement | On-site combustion and other releases | Measurement record or scoped factor ledger | Engine type, power, model year and controls, asset activity and attributable burn, fuel grade and blend, pollutant phase and species, observed mass or matching source and factor revision, units, coverage, operating states and actual compartment | Prefer representative measured masses, otherwise verify the carrier and duty basis of a compatible local factor or model. Gather separate substance amounts and determine whether the linked provider inventory already includes them. | kg by substance | Each release or matched equipment interval | Matched operating and idle intervals including repeats and closeout | Attributable on-site sources and receiving compartments | per reference flow | Measurement and calibration records or source-specific factor citation, basis conversion and duplicate check |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_first_accepted | accepted_tank_installation | Set N to the number of distinct eligible work-order, tank and bay combinations with a first tank-only sign-off in the declared completed cohort. Count corrections, duplicate records and unaccepted attempts as zero additional items. | cp_order_acceptance and eligibility and exception records | N as the accepted service count in item | `egle-dow-tank-certification`; `kinsley-aseptic-tank-setting` |
| attribute_shared_load | Shared attributable resources | For each shared measured load multiply the total by the qualifying physical driver for the cohort divided by the positive sum of that driver over all served jobs. Reconcile allocated shares to the measured total. | cp_equipment_energy, cp_material_and_gear, disaggregated duties and shared-load drivers | Attributed L, kWh or kg by exchange and coverage | `ghgp-product-standard-2011` |
| reconcile_material_fates | Hardware and protective material | Reconcile issued net mass to installed or consumed mass, usable returns, elapsed-period stocks and recorded waste, separating upstream-origin material from job-issued material. Track waste generation, transfer and stock without summing transfers and generation as separate waste burdens. | cp_material_and_gear and cp_residual_fates stock, attachment and receiver records | Attributable material consumption and waste mass by origin, material and route | `ghgp-product-standard-2011` |
| reconcile_rigging_fuel | rigging_diesel and rigging_scr_urea_solution_in | For each identified carrier ledger reconcile opening stock plus actual receipts against closing stock, reusable returns, separate unrelated transfers and measured net non-combustion loss. If separately recorded burns are supported, match them to the ledger. A physically reconciled balance may derive burned fuel after subtracting all documented nonburn branches and uncertain differences remain gaps. Include only actual attributable burned fuel plus attributable documented net non-combustion loss as the fuel supply burden; link the actual spill/recovery/disposal or other fate of those losses separately. Determine DEF net ready-for-use mass on the matching stock/issue basis with actual consumption and documented attributable net loss, excluding unused stock. Account only once across equipment service or separate material inputs. | cp_rigging_fuel_balance, cp_equipment_energy, cp_order_acceptance and cp_residual_fates | Burned litres separated from attributable net supply and losses, actual DEF mass, unresolved amounts | `epa-mobile-combustion-2023`; `manitowoc-carrydeck-def`; `ghgp-product-standard-2011` |
| derive_direct_releases | Observed or calculated direct emissions | For each actual source, substance and nonoverlapping phase use attributable measured exhaust mass or matching burned fuel, duty time or engine work times a compatible factor. Use duty-specific load, start, idle, placement and repeat coverage and convert matching units once without inferring work from rated power alone. Resolve fossil and biogenic CO₂ by measured carbon partition or actual blend components and compatible separate component factors, with compatible carbon content/density and stated unit checks as applicable. Resolve NO and NO₂ only on observed species bases or by a verified molar split and a matching equivalent-mass basis using appropriate molar masses. Preserve any other independently identified nitrogen oxide fraction without forcing a two-species split. Reconcile sulfur and particulate fractions and keep aggregate NOx and total PM from repeating a constituent mass. Separate direct exhaust from upstream fuel supply and provider inventories already covering that source and phase. Preserve missing speciation or periods as gaps. | reconcile_rigging_fuel, cp_equipment_energy and cp_direct_releases, actual fuel, engine and duty, measured release or compatible factor and geography | kg of each substance by receiving compartment | `epa-ghg-hub-2025`; `epa-mobile-combustion-2023`; `epa-moves-nonroad-reports`; `epa-nonroad-nox-speciation` |
| normalize_accepted_service | Entire qualifying cohort | Divide each attributable exchange total, including assigned repeat and failed-work loads, by N for the same matched cohort. Use no result where N is zero. Close resource and output records for the same work-order cohort, carry open work into the future cohort whose acceptance will be counted. Keep definitively failed work in the matched cohort according to `retain_failed_work` and avoid any second attribution. | N, reconcile_rigging_fuel, derive_direct_releases, matched direct quantities and shared-load shares, carry-over, repeats, exceptions and disclosures | One exchange quantity in its own numerator unit per 1 item of accepted service | `ghgp-product-standard-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_verified_scope | Job and acceptance | Confirm the passive fully fabricated state, existing prepared bay, same tank and uninterrupted customer title. Require a separately identifiable priced placement scope and tank-specific signed acceptance distinct from process startup. | Tag and fabrication records, order or invoice line, documented work split, custody intake and signed acceptance |
| dq_matched_attribution | Energy, materials and denominator | Use one defensible cohort with complete attributable operating time and resources through closeout. Calibrated meters, volume logs and stock issues must reconcile to the same job and unit basis. Disclose extrapolation, unresolved activity and incompatible supplier coverage. | Site and period list, timestamps, meter and fuel records, material tickets, supplier coverage and allocation workbook |
| dq_exceptions_and_fates | Repeat or failed work, waste and reusable equipment | Record status and quantity for each exception, waste transfer and reusable or permanent item. No positive output follows from an attempted or rejected placement. Missing quantity or destination remains an explicit gap. | Attempt history, acceptance and return manifests, job mass balance and treatment receipts |
| dq_release_coverage | Non-road equipment operation | Demonstrate fuel type, duty, units and separate direct release coverage against matched evidence. Report incomplete coverage by substance and compartment. A factor reported as a group requires a compatible aggregate flow and may not be relabelled as a named chemical. | Measurement records or documented factor applicability, conversion and matched equipment log |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_service_boundary | Work order and gate | Reject the profile if an eligible tank-only contract and first signed placement record cannot be evidenced, title changes as part of a tank sale, or construction, installation of active equipment, external logistics or commissioning remains inseparable. Record the excluded activity and the shared-data gap. | `unsd-cpc3-notes-2025`; `sfi-shop-tank-installation`; `egle-dow-tank-certification` |
| validate_accepted_count | Reference amount and cohort | Require one service item per first accepted unique tank and bay under its work order. Reconcile intake, repeats, acceptance and failed or carried-over work to the denominator and to included resources. Reject a zero count, a duplicate accepted event or use of tank mass, capacity, hours or fee as the service denominator. | `egle-dow-tank-certification`; `ghgp-product-standard-2011` |
| validate_atomic_exchanges | Inventory and supporting evidence | Check each material, carrier, waste and release for an independent quantity, compatible unit and documented source or route. Reject a merged energy or waste exchange, duplicate linked supplier emissions, unsupported conversions, and missing or conflated ownership and treatment evidence. Identify open coverage separately from a measured zero or evidenced absence. | `ghgp-product-standard-2011`; `epa-ghg-hub-2025`; `epa-moves-nonroad-reports` |
| validate_links_and_limits | Background linkage and suitability | Verify native flow, property and unit compatibility before database representation. Keep a reference flow with an unresolved service UUID or incompatible support incomplete for native linkage even when the measured item count is valid. Declare separate upstream tank, capital, mobilization and downstream operation coverage. | `ghgp-product-standard-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Attribute installation-only burdens once to an eligible installed tank in an industrial asset or liquid-storage product system. Link tank manufacture, transport, infrastructure and subsequent system processes separately where required by that study. |
| allowed_use | Gate-matched assessment for a fully fabricated, passive stainless atmospheric liquid storage tank in a prepared existing industrial bay, with comparable tank configuration, access, installed interface, equipment mix, event scope and geography |
| excluded_use | Product purchase or manufacture, broad construction, whole tank farm or system upgrade, active plant, pressure vessel, underground or field-built tank, pipe and controls installation, subsequent operation or maintenance, lifting design or regulatory qualification |
| required_metadata | Provider and customer roles, site, bay and interval, accepted event count and eligibility, initial and accepted tank configuration, ownership and fee references, physical gates, measured energy basis, included hardware and service, allocated and failed-work burdens and treatment route |
| required_quality_disclosure | Acceptance records and matched cohort coverage, source of each significant quantity, direct release and treatment completeness, missing exchanges and UUID links, geography and equipment representativeness, shared or subcontract attribution and coverage of capital, equipment transport and existing site infrastructure |
| update_trigger | Change in tank function or supply state, acceptance gate, site interface or access class, installation equipment, energy geography, contractor division, allocation, waste routing or verified flow and emission evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, p. 471](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=471) | Includes fabricated tank installation in the subclass and identifies the adjacent machinery and process-control installation class. |
| kinsley-aseptic-tank-setting | literature | [Kinsley Construction, Aseptic Tank Rigging and Setting](https://kinsleyconstruction.com/portfolio/aseptic-tank-rigging-and-setting/) | Completed industrial physical placement of already assembled tanks for passive liquid storage at a bottling facility. No transferable quantities per service item or public fee evidence. |
| sfi-shop-tank-installation | literature | [Stainless Fabrication, FAQ on above-ground tanks and installation of shop-built tanks](https://www.stainlessfab.com/faq.html) | Primary manufacturer distinction between fabricated tank supply and installation by the customer or its contractor, including possible separately scoped piping. |
| egle-dow-tank-certification | official_guidance | [Michigan EGLE, Dow Silicones Midland Plant, Module C2 Tanks, signed installation record, folio A-8](https://www.michigan.gov/egle/-/media/Project/Websites/egle/Documents/Programs/MMD/Dow/Dow-Silicones/Module-C2-Tanks.pdf) | Owner's signed primary record shows asset IDs, placement on foundations and a condition statement. Used for the evidence structure, without generalizing its tank materials, scope or regulatory criteria. |
| davis-tank-placement | literature | [Davis Welding & Fabrication, Stainless Steel Tank Installation](https://www.davisweldandfab.com.au/portfolio-item/stainless-steel-tank-installation/) | Named customer's completed commissioned physical placement in an existing brewery. Fermentation tanks are outside this profile. The analogy concerns contracting, internal handling and placement only. |
| ams-kvk-tank-placement | literature | [Advantage Machinery Services, KVK Koerner Tank Installation](https://www.amsrigging.com/kvk-tank-case-study) | Completed industrial placement at a galvanizing facility and quotation route for a separately scoped installation. Process-tank case supports equipment/activity evidence only. |
| bay-county-21-60-award | official_guidance | [Bay County, ITB 21-60 Ferric Sulfate Stainless Steel Tank Re-Bid, award of 21 September 2021](https://www.baycountyfl.gov/bids.aspx?bidID=265) | Owner's award for installation within a larger supplied-tank and system upgrade contract, used to delimit commercial evidence and excluded bundled work. |
| ghgp-product-standard-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Boundary, attributable foreground data, completeness, separation of shared processes and physical attribution. |
| epa-ghg-hub-2025 | method_factor | [US EPA, 2025 Emission Factors for Greenhouse Gas Inventories, tables 2 and 5](https://www.epa.gov/system/files/documents/2025-01/ghg-emission-factors-hub-2025.pdf) | Example of mobile fuel carbon dioxide and non-road methane and nitrous oxide factor scope and unit bases. Applicability must be demonstrated. |
| epa-mobile-combustion-2023 | official_guidance | [US EPA, Direct Emissions from Mobile Combustion Sources](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf#page=5) | §§1.3, 2–4 distinguish origin-specific CO₂, non-road fuel activity and differences between actual burn and purchases, including losses. |
| manitowoc-carrydeck-def | handbook | [Manitowoc Shuttlelift SCD25 carrydeck crane product guide, pp. 14–15](https://www.manitowoc.com/sites/default/files/media/divers/file/2020-09/SCD25_ProductGuide_Imperial.pdf#page=14) | Primary example of a carrydeck configuration with SCR and separate diesel exhaust fluid. No equipment choice, grade, capacity or consumption is inferred. |
| epa-nonroad-nox-speciation | official_guidance | [US EPA, 2022v2 North American Emissions Modeling Platform Technical Support Document](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P101HVNO.txt) | §3.2.3 distinguishes NO₂-equivalent inventory reporting from physical NO, NO₂ and other species. Regional profiles supply no default asset split. |
| epa-moves-nonroad-reports | method_factor | [US EPA, Exhaust and Crankcase Emission Factors for Nonroad Compression-Ignition Engines, EPA-420-R-21-021](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | §§4–9 and 11 describe technology, duty, fuel sulfur and particulate-size bases. The aggregate NOx output supplies no default NO or NO₂ split. |
