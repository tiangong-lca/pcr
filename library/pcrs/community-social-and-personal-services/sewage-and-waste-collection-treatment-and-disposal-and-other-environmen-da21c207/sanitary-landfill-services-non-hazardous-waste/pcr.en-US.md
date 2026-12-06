---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.sanitary-landfill-services-non-hazardous-waste
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Flare-only sanitary landfill disposal of non-hazardous municipal residual waste

## 1. Scope and Applicability

Use this PCR for ordinary mixed non-hazardous municipal residual waste accepted for final disposal in one documented engineered sanitary landfill cell. The modelled route has measured leachate collection and transfer to an identified off-site receiver, as well as monitored gas capture and on-site flaring without useful gas, heat or electricity output. Use the sanitary classification, accepted waste categories and acceptance conditions documented for the actual site and jurisdiction.

The UNSD explanatory notes describe CPC 3.0 94331 as disposal of non-hazardous waste in or on a landfill that satisfies applicable sanitary criteria. Restricting the incoming stream, cell and leachate and gas routes makes this PCR narrower. Other non-hazardous landfills fall under 94332. General waste collection is a distinct service in group 942, and non-hazardous transfer or consolidation belongs to 94319. Incineration of non-hazardous waste is 94333. Exclude hazardous waste disposal, clinical and biohazardous waste, specialist waste cells, independent transfer or onward transport, stand-alone leachate treatment, recycling or biological treatment of incoming waste, and landfill with marketed or internally useful gas, heat or electricity. The Environment Agency sources illustrate types of acceptance and monitoring evidence; the site's own documented requirements determine applicability (`unsd-cpc3-notes-2025`, `ea-landfill-waste-acceptance`, `ea-landfill-performance-monitoring`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.sanitary-landfill-services-non-hazardous-waste |
| classification_refs | CPC 3.0 94331, narrower scope |
| covered_products | Sanitary disposal service for eligible non-hazardous municipal residual waste actually placed in one documented cell, with measured leachate transfer and gas flaring without useful energy output |
| excluded_products | Other landfill routes, hazardous or clinical waste, independent collection or transfer, waste incineration, incoming-waste recovery or biological treatment, and third-party leachate treatment as a separate service |
| representative_product | Completed sanitary landfill disposal service for a documented cell and placement cohort |
| production_route | On-site eligibility and intake, verified placement, attributable operation and aftercare, measured leachate handoff, and monitored gas flaring |
| market_state | Completed disposal for the accepted and placed portion, evidenced by an actual disposal receipt linked to the intake and cell placement records |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete sanitary landfill disposal service for eligible ordinary mixed municipal residual waste at the declared cell |
| How much | 1 kg of accepted and placed waste by as-received net mass |
| How well | Site acceptance confirmed and actual placement reconciled with the disposal receipt; attributable leachate and gas management and releases inventoried with declared coverage |
| How long or cycle | Declared placement window and all attributable follow-up from placement through a separately declared inventory horizon, including covered closure and aftercare |
| reference_flow_link | `sanitary_disposal_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Flare-only sanitary landfill disposal of non-hazardous municipal residual waste |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Site and cell ID; local sanitary and waste acceptance evidence; eligible waste category and composition basis; placement window and receipt linkage; as-received net mass basis; custody and title terms; leachate handoff and receiving route; flare-only route including downtime; observed period and post-placement inventory horizon; aftercare and release coverage and their uncertainty |

The positive product output represents completed disposal service. The physical waste is a separate waste input, and its verified as-received net mass measures the extent of the service. Document when the operator takes custody and who retains or acquires legal title under the actual agreement.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_net_mass` | Reference flow and incoming waste | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use paired gross and post-unload weights for the same vehicle configuration or a traceable equivalent. Isolate the actually accepted portion when acceptance is partial. Retain received moisture and material disposed with the waste. Remove vehicle, reusable containers and any outbound retained load from the calculation. Preserve source units and use 1 t = 1,000 kg for recorded metric tonnes. |
| `gas_mass_basis` | Methane and carbon dioxide accounting | Mass | kg | Keep gas volumes and composition on compatible reference conditions and wet or dry bases before converting methane or carbon dioxide to mass. Preserve the reported pressure, temperature, moisture convention, meter coverage and conversion basis. |
| `water_load_basis` | Leachate and actual water releases | Mass | kg | Keep leachate volumes, changes in storage, transferred quantity and concentrations distinct. Convert a metered or weighed transfer to the receiver's quantity basis using evidenced density when conversion is required. For water releases use compatible discharge volume and concentration periods and retain the laboratory species and reporting basis. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Eligible ordinary mixed residual waste arrives at the declared disposal site with a traceable load and waste description. |
| starting_condition_role | Carrier movement to the disposal site is upstream. Include attributable on-site verification, weighing, handling and placement; tie completed service to the disposal receipt and actual cell placement. |
| product_classification_scope | Disposal of accepted ordinary municipal residual waste in one engineered sanitary cell, with measured leachate handoff and monitored gas flaring without useful energy output. |
| recursive_input_rule | Trace held, split or returned portions to the original load and link each attempt. Keep redeposit and waste movement within the site internal. Count each eligible accepted and placed portion once. |
| upstream_dataset_requirement | Use compatible electricity, fuel, cover and other evidenced input datasets. Link attributable infrastructure, final-cover and aftercare burdens with documented coverage. Link off-site transport and treatment of transferred leachate separately when required by the study boundary. |
| disclosure | Declare cell and service boundaries, custody, asset and aftercare coverage, receiving parties, releases, study cut-offs and the end of the inventory horizon. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `disposal_gate` | Match pre-acceptance and gate decisions to the load, weighed portion, actual cell placement and actual disposal receipt. Include on-site inspection, handling and attributable work on refused or rehandled loads without assigning those masses any service output. Preserve evidence of sanitary status and eligibility from the actual site and jurisdiction. | `unsd-cpc3-notes-2025`, `ea-landfill-waste-acceptance` |
| `placement_to_aftercare` | Include attributable placement, cover materials, operation and monitoring, together with closure and aftercare activity within the inventory horizon. Identify separately procured cell construction and closure work and account for attributable burdens as linked inputs without duplicating them. Record observed coverage and estimated future burdens by period. | `ipcc-2019-solid-waste-disposal`, `ea-landfill-performance-monitoring` |
| `leachate_transfer_boundary` | Include on-site leachate collection, storage and measured handoff to the actual receiver. Classify the transfer as a technosphere waste exchange. Track external transport and treatment separately from the site's verified direct releases and assign any attributable downstream burdens once within the study boundary. | `ea-landfill-leachate-monitoring`, `ea-landfill-performance-monitoring` |
| `air_release_boundary` | Track internal capture, methane reaching the flare, methane destroyed, flare slip, bypass or venting, and fugitive releases by pathway and interval. Convert only verified releases to elementary exchanges. Keep capture and combustion records as supporting internal data. | `ipcc-2019-solid-waste-disposal`, `ea-landfill-performance-monitoring`, `ea-landfill-surface-gas-monitoring` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| sanitary_cell_disposal | Sanitary cell disposal and attributable follow-up | required | One eligible municipal residual waste cohort with traced placement and receipts, measured leachate transfer and monitored flare-only gas route | foreground | sanitary_disposal_service |

### Process: Sanitary cell disposal and attributable follow-up (`sanitary_cell_disposal`)

#### Inputs

##### Product flows

###### Metered grid electricity (`cell_grid_electricity`)

Record net grid electricity consumed by attributable cell operations, monitoring, leachate handling and the gas system. Reconcile submeters with facility totals before sharing common loads.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed electricity consumed divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-landfill-performance-monitoring`

###### Diesel consumed by cell machinery (`offroad_diesel`)

Use actual stock, issue and equipment activity records for fuel consumed in the cell. Identify the delivered grade and blend.

- Selected flow: Off-road diesel fuel
- Flow property / unit: Volume / L
- Amount rule: Attributed litres consumed divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ipcc-2006-mobile-combustion`

###### Soil used for operational cover (`operational_cover_soil`)

Record mineral soil actually brought in and placed as operational cover when used. Account for source moisture consistently and retain separately managed closure work and any on-site internal movement in the activity ledger.

- Selected flow: Mineral soil for operational cover
- Flow property / unit: Mass / kg
- Amount rule: Attributed as-placed soil kg from evidenced procurement and placement divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-landfill-performance-monitoring`

##### Waste flows

###### Incoming residual waste in operator custody (`admitted_residual_waste`)

Record the ordinary mixed residual stream taken into operator custody for this service. Trace any held or returned part separately from the mass ultimately accepted and placed.

- Selected flow: Ordinary mixed municipal residual waste
- Flow property / unit: Mass / kg
- Amount rule: Net as-received kg in operator custody reconciled to the cohort divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-landfill-waste-acceptance`

#### Outputs

##### Product flows

###### Completed sanitary disposal service (`sanitary_disposal_service`)

Report one product output at the traced disposal receipt for the mass actually accepted and placed. Retain the accepted kilograms as the measure of service extent.

- Selected flow: Flare-only sanitary landfill disposal of non-hazardous municipal residual waste
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed constant (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-notes-2025`; `ea-landfill-waste-acceptance`

##### Waste flows

###### Raw leachate transferred for off-site treatment (`transferred_raw_leachate`)

Match the handoff meter or weight and receiver's acceptance to the affected cell, storage period and load. Treat collected, retained or internally recirculated liquid as an internal quantity until handoff or a verified release.

- Selected flow: Untreated municipal landfill leachate
- Flow property / unit: Volume / m3
- Amount rule: Attributed leachate m3 accepted by the receiver divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-landfill-leachate-monitoring`; `ea-landfill-performance-monitoring`

###### Residual waste returned after custody (`returned_residual_waste`)

Record this exchange only when the operator returns an ordinary mixed residual portion after taking custody. Require a weighed or otherwise reconciled amount and evidence of the recipient and disposition.

- Selected flow: Returned mixed municipal residual waste
- Flow property / unit: Mass / kg
- Amount rule: Attributed net kg returned divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-landfill-waste-acceptance`

##### Elementary flows

###### Landfill-derived methane released to air (`landfill_methane_to_air`)

Account for evidenced fugitive, vented and flare-slip methane in one air exchange with separately auditable component ledgers. Use individual origin or compartment exchanges when required by the dataset and supported by evidence.

- Selected flow: Landfill-derived methane to air
- Flow property / unit: Mass / kg
- Amount rule: Sum of non-overlapping methane releases in kg divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ipcc-2019-solid-waste-disposal`; `ea-landfill-surface-gas-monitoring`; `ea-landfill-performance-monitoring`

###### Biogenic landfill carbon dioxide released to air (`landfill_biogenic_carbon_dioxide`)

Record evidenced biogenic carbon dioxide emitted from landfill gas and methane oxidation or flaring where within the inventory scope. Identify origin, source component and accounting method, and track unsupported origin as a quality gap.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed kg of biogenic carbon dioxide released divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ipcc-2019-solid-waste-disposal`

###### Fossil carbon dioxide from site diesel use (`diesel_fossil_carbon_dioxide`)

Use the actual in-scope machinery fuel and its fossil fraction to quantify direct combustion carbon dioxide. Check that upstream or bundled equipment data do not count those emissions again.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct fossil carbon dioxide kg divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ipcc-2006-mobile-combustion`

###### Nitrogen oxides as NO2 from the landfill flare to air (`landfill_flare_nox_as_no2`)

Use for the single supported NOx mass reported as NO2 at the operating in-scope flare outlet. Trace the active interval, measurement basis, controls and dated waste cohort. Keep separately reported components of the same NOx aggregate out of that aggregate's modeled coverage.

- Selected flow: Nitrogen oxides as NO2 from the landfill flare to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_flare_pollutants`
- Sources: ea-lftgn05-flare

###### Carbon monoxide from the landfill flare to air (`landfill_flare_co`)

Use for supported carbon monoxide release at the actual in-scope flare outlet. Tie the release to actual combustion and the affected period. Gas collection, vented landfill gas and gas routed to a generator or useful heat system are separate pathways.

- Selected flow: Carbon monoxide from the landfill flare to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_flare_pollutants`
- Sources: ea-lftgn05-flare

###### Ammonium ion in an evidenced direct surface-water release (`ammonium_to_surface_water`)

Use this exchange for a specific evidenced direct surface-water release only where the actual laboratory method or independently supported speciation resolves ammonium ion, NH4+. Preserve the original mass basis. Use the recorded species mass as NH4+ or convert a confirmed NH4+-specific as-N load to NH4+ mass. Off-site treatment transfers and ambient surveillance remain separate.

- Selected flow: Ammonium ion to surface water
- Flow property / unit: Mass / kg
- Amount rule: Attributed kg NH4+ from matched direct discharge divided by accepted cohort kg.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_leachate_species`
- Sources: ea-landfill-leachate-monitoring, ea-landfill-performance-monitoring

###### Total ammoniacal nitrogen as N to surface water (`total_ammoniacal_n_to_surface_water`)

Use only for an analytically defined total ammoniacal nitrogen load measured on the actual attributable direct outlet and report mass as N. Match the aggregate assay definition to the chosen inventory identity. Use only one modeled coverage for the same nitrogen in the same discharge interval. Where compatible aggregate identity or released quantity is unresolved, retain the evidence and flag the gap.

- Selected flow: Total ammoniacal nitrogen as N to surface water
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_leachate_species`
- Sources: ea-landfill-leachate-monitoring, ea-landfill-performance-monitoring

###### Chloride in an evidenced direct surface-water release (`chloride_to_surface_water`)

Use this exchange only when a specific observed, attributable surface-water release has reconciled volume and chloride concentration data. A leachate sample or monitoring-well concentration alone provides no released mass.

- Selected flow: Chloride to surface water
- Flow property / unit: Mass / kg
- Amount rule: Attributed chloride kg from flow-weighted constituent loads divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-landfill-leachate-monitoring`; `ea-landfill-performance-monitoring`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `no_useful_gas_output` | Assign the service's attributable burdens to sanitary disposal. Captured gas, flared gas, retained waste and leachate for treatment provide no co-product or substitution credit under this route. Use a different model when useful gas, heat, electricity or recovered materials are produced. | `unsd-cpc3-notes-2025`; `ea-landfill-performance-monitoring` |
| `direct_then_physical_allocation` | Use direct cell or cohort evidence first. Split genuinely shared meters, machinery and materials using causal physical activity such as metered run time, equipment work or actually placed cover. For shared gas or leachate, use historically and spatially matched contributions from contributing cells and cohorts. Disposal mass alone cannot apportion delayed releases across cohorts with different waste composition, age or exposure. Preserve the shared total, allocation weights, evidence and material uncertainty. | `ipcc-2019-solid-waste-disposal`; `ea-landfill-leachate-monitoring`; `ea-landfill-performance-monitoring` |
| `long_lived_assets` | Account for the declared share of cell-specific closure, aftercare and infrastructure inputs without charging the whole facility to one intake window. Use direct attribution or a justified lifetime throughput or other physical driver for the benefiting cells and disclose asset boundary, remaining life, excluded burdens and sensitivity. | `ea-landfill-performance-monitoring` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use the following site evidence ledgers even when native exchange identity still requires direct verification.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_disposal_register` | sanitary_cell_disposal | Intake, placement and exceptions | Gate, weighbridge, cell and disposal records | Load and portion IDs, arrival, waste category and origin, eligibility and custody status, scale ID, gross and tare, receipt ID, accepted mass, placement time and cell, hold or return and destination | Reconcile calibrated scale evidence with actual disposal receipts and the placement log. Retain terminal status and cross-window exceptions. | kg | Each load or independently weighed portion | Intake through placement or terminal exception | Declared gate, cell and equivalent exit points | Deduplicate by accepted and placed portion, then sum accepted kg | Scale verification, receipt and placement linkage, and documented rejection or return |
| `cp_site_resources` | sanitary_cell_disposal | Attributed operations, shared resources and aftercare | Meters, issue, stock, work and asset records | Meter and equipment IDs, dates and tasks, electricity, fuel grade and quantity, cover material quantity, activity driver, maintenance or closure work and asset coverage | Reconcile meter readings, fuel issues and materials to their physical activity and scope. Distinguish direct use from shared or estimated quantities. | kWh, L, kg | Each meter interval, stock period or work event | Placement operations and attributable follow-up within the inventory horizon | Declared cell and identified shared facilities | Assign direct and justified shared totals separately, then normalize per reference flow | Calibration, stock balance, contractor records and allocation pool reconciliation |
| `cp_leachate_register` | sanitary_cell_disposal | Collected leachate and water releases | Meter, transport, laboratory, storage and receiver records | Cell and meter IDs, segregated water path, storage and transfer dates and quantities, receiver acceptance, discharge route, release volume, constituent concentration, sampling interval, detection limit and units | Reconcile net storage and measured handoff to receiver. Match release volume, sampling coverage, analytical basis and receiving compartment. | m3, kg, mg/L | Each transfer and relevant measured interval or sampling event | Observed period and separately modelled remaining horizon | Cell leachate, documented storage and handoff, and identified receiving compartment | Reconcile storage and transfer; sum verified non-overlapping release loads per reference flow | Meter verification, receiver records, discharge evidence, and laboratory QA |
| `cp_gas_register` | sanitary_cell_disposal | Methane pathways and flare releases | Capture meters, flare records, releases and cohort model inputs | Time and cell or meter coverage, gas volume and methane fraction with common basis, capture, flare feed, outlet evidence, outage and vented periods, surface surveys, deposition history, composition and missing intervals | Check time and spatial alignment. Record destruction or slip using supported evidence for the actual interval. Use separate measurement and modelling lineages and document their overlap. | m3, kg, fraction | Each available meter interval, test, survey or outage | Dated observations and separately modelled intervals through horizon | Declared cell, mapped shared gas system and corresponding release footprint | Reconcile pathways in kg methane by interval and cohort, then normalize per reference flow | Meter and composition QA, representativeness, outage records and model sensitivity |
| cp_leachate_species | sanitary_cell_disposal | Direct water discharge and analytical nitrogen form | Discharge meter and matched laboratory record | Actual discharge point and surface-water compartment, interval or event, volume, laboratory method and method scope, species or analytically defined aggregate, unit as species or element, QA and detection limit | Align actual outlet volume and representative sampling. Record whether the measured analyte resolves NH4+ or reports total ammoniacal nitrogen. Confirm supported identity and original basis before conversion. Document transferred or retained liquid and ambient surveillance separately. | m3, mg/L, kg as species or as N | Each actual release event or representative matched interval | Observed release periods attributed to the declared dated cohort | Actual external water crossing and meter and sampling points | per 1 kg reference flow | Traceable outlet and receiving medium evidence, volume and sampling alignment, laboratory scope and uncertainty |
| cp_flare_pollutants | sanitary_cell_disposal | Actual flare outlet analyte and emission mass | Flare mode, stack measurements and gas system register | Flare and discharge point ID, cohort and gas-feed share, test and interval, active firing and start and stop state, supplementary fuel if used, control condition, analyte and reporting basis, concentration and simultaneous volume or flow and time, temperature, pressure, moisture and O2, detection limit and uncertainty | Verify active flaring, actual outlet and representative operating state. Pair each pollutant concentration with measured gas volume or attributable measured mass. Put readings on a compatible basis before weighting shared activity to the same dated cohort. | kg, mg/m3, m3, h | Each tested or representative operating interval by flare | Matched flare operation serving the declared placement cohort within its horizon | Actual flare outlet and source and control points, excluding collection vents and energy users | per 1 kg reference flow | Calibrated gas and concentration evidence, compatible reference conditions, mode logs, cohort assignment evidence and detection limits |
| `cp_aftercare_register` | sanitary_cell_disposal | Closure, aftercare and capital coverage | Work documentation, asset registers and model records | Service period, placed waste age and composition, covered tasks, measured or estimated quantities, horizon, data coverage, deterioration or change assumptions and attribution weights | Match dated site records to the placement cohort and justify the forecast and uncertainty for unobserved intervals. | years, kg, kWh, m3 | Each change, reporting interval or incurred work event | Through the declared post-placement inventory horizon | Declared cell and identifiable shared assets | Keep observed and forecast contributions distinct before aggregating per reference flow | Traceable scenario, coverage statement, activity confirmation and sensitivity |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_cohort_denominator` | Disposal service and waste balance | A is the positive sum of as-received net kg for unique eligible portions with matched acceptance, actual placement and disposal receipt. For incoming ordinary waste reconcile opening hold plus received net kg to accepted and placed kg, documented exports or returns, evidenced losses and closing hold. Isolate portions that cross the placement window, and carry forward their original IDs and attributable work. Review unexplained residuals against documented scale and reconciliation uncertainty; withhold intensity when A is zero or the accepted mass is unverified. | Intake, placement and exception ledger, calibrated weights and disposal receipts | Accepted cohort kg and reconciled mass difference | `ea-landfill-waste-acceptance` |
| `normalize_cell_exchanges` | All inventory rows | For each applicable exchange sum attributable quantities for the same eligible placement cohort during the declared accounting periods and divide by A. Include attributable zero-acceptance handling work and modelled follow-up within the declared horizon. Keep the service reference at 1 kg. Distinguish observation time from deposition time and project aftercare to the stated horizon for those same accepted kilograms. | Accepted cohort kg, attributed operations, release records and follow-up scenarios | Exchange intensities per reference flow | `ea-landfill-waste-acceptance`; `ipcc-2019-solid-waste-disposal`; `ea-landfill-performance-monitoring` |
| `reconcile_leachate` | Collected leachate and direct water releases | Reconcile opening storage and measured net inflows to closing storage, measured off-site handoff and other evidenced fates in compatible units. Use net values for internal recirculation. For each confirmed direct discharge interval, multiply compatible discharge volume by a representative concentration for each evidenced constituent, convert to kg on the recorded species basis and sum non-overlapping intervals. Track missing data and non-detects using a documented approach and sensitivity. Groundwater and surface-water surveillance concentrations alone cannot supply an attributable discharge load. | Collection meters, storage, receiver records, discharge volumes, laboratory and monitoring evidence | Waste m3 transferred and constituent kg released by compartment before normalization | `ea-landfill-leachate-monitoring`; `ea-landfill-performance-monitoring` |
| `reconcile_methane` | Landfill methane and flare slip | Adapt the IPCC first-order decay framework to the dated placement cohort using waste composition and declared parameter sources, with measured cell or site evidence where representative. For each compatible interval, reconcile generated methane with capture and uncaptured methane, accounting for any evidenced change in stock or other fate. Reconcile captured methane to flare inlet, captured-system leak or vent and any documented stock change. On the uncaptured pathway apply justified cover oxidation only to the corresponding methane. Sum non-overlapping fugitive methane reaching air, captured-system release and flare inlet methane minus evidenced methane destroyed. Use a measured emissions estimate in place of a modelled component only for its evidenced footprint and period. Investigate incompatible or negative balances and exclude duplicated pathways. | Dated cohort mass and composition, model parameters, gas volume and methane fractions, actual flare record, destruction or outlet evidence, bypass and fugitive evidence | Methane kg by pathway and time interval before normalization | `ipcc-2019-solid-waste-disposal`; `ea-landfill-surface-gas-monitoring`; `ea-landfill-performance-monitoring` |
| reconcile_flare_pollutants | Flare NOx as NO2, CO and supported measured analytes | Use measured species mass or sum matched concentration in mg/m3 times discharged volume in m3 and multiply by 10^-6 for kg. Align moisture, temperature, pressure and oxygen bases. Restore concentrations corrected to reference oxygen to the oxygen basis of the measured volume, or use a demonstrably equivalent matched volume. Use representative operating modes, retain tested and untested coverage, and allocate a shared flare load once to the dated cohort on evidenced gas contributions. Keep collection leakage and vents, generator or useful heat exhaust, and the separate methane and carbon dioxide pathway ledgers distinct. Compliance limits do not supply a release mass. | cp_flare_pollutants, cp_gas_register, accepted_cohort_denominator | kg by flare, analyte and matched period before normalization | ea-lftgn05-flare, ipcc-2019-solid-waste-disposal |
| reconcile_ammonium_basis | ammonium_to_surface_water, total_ammoniacal_n_to_surface_water | For the same actual outlet interval multiply the representative concentration in mg/L by the measured compatible volume in m3 and by 10^-3 to obtain kg on the reported analytical basis. Use kg NH4+ for correctly identified species. If the method resolves NH4+ but reports its mass as N, multiply kg as N by the molar mass ratio M(NH4+)/M(N), approximately 18.039/14.007. Retain compatible total ammoniacal nitrogen as kg N without converting it to NH4+. If both assays exist preserve both original measurements, with one modeled coverage of each nitrogen contribution. Normalize attributable quantities by positive A. | cp_leachate_species, cp_leachate_register, accepted_cohort_denominator | kg NH4+ or compatible aggregate kg as N per reference flow | ea-landfill-leachate-monitoring, ea-landfill-performance-monitoring |
| `estimate_combustion_co2` | Diesel-derived fossil carbon dioxide | Use attributable fuel and a compatible fossil carbon basis or documented off-road factor with units matched to the actual fuel. Link direct exhaust once. Keep separately evidenced biogenic carbon dioxide from landfill and flare or other biogenic combustion apart from fossil emissions and document any unknown origin or coverage. | Diesel use, fuel properties and applicable factor or direct inventory evidence | Direct fossil carbon dioxide kg before normalization | `ipcc-2006-mobile-combustion`; `ipcc-2019-solid-waste-disposal` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `receipt_and_cohort_coverage` | Accepted net mass and eligibility | Establish the cell and cohort definition before averaging. Verify each credited portion against eligibility, acceptance and placement. Retain all rejected, held, returned and resubmitted loads and explain allocations and uncertainty across periods. | Site authorization and criteria, scale verification, linked load, placement and disposal records, and reconciled mass ledger |
| `delay_and_uncertainty` | Gas and water releases and aftercare | Distinguish the deposition interval, observations and extrapolation length. Record observed and estimated portions, gaps, composition fit, differences among cells and periods, assumed capture, oxidation and flare-destruction coverage, and uncertainty from the remaining modelled tail. Disclose the inventory horizon separately from any impact-assessment time horizon. | Scenario and factor provenance, time-matched gas and water measurements, aftercare records and sensitivity to material assumptions |
| `exchange_coverage` | Resource and release inventory | Identify the actual site flows not illustrated by the cards. Add material evidenced fuels, reagents, maintenance materials, air pollutants, water constituents and waste streams as separate atomic exchanges with verified identities where available. Document all omitted or unresolved material exchanges. Distinguish evidenced absence from missing observations, ambiguous attribution or non-detects. | Meter and analysis coverage, evidence for individual releases, discharge route, applicable characterization scope and quality statement |

Use measured site quantities and justified, documented estimates for remaining intervals. The cited sources do not establish transferable numeric ranges for those site-specific amounts or a universal flare destruction rate, water discharge load, gas yield or inventory horizon.

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `verify_service_and_basis` | Require one service output for 1 kg, with the ordinary residual waste exchange recorded separately. Verify site sanitary classification, eligibility, scale method and unique receipt-to-placement linkage for all credited mass. Test consistency of time window, cell and denominators; flag closure gaps and custody exceptions. | `unsd-cpc3-notes-2025`; `ea-landfill-waste-acceptance` |
| `verify_route_and_release_fates` | Verify the receiver and transfers, actual direct discharge and its compartment, and the flare-only gas route. Flag claimed energy or other co-product output, credit based on equipment capacity, water releases inferred from transfer or monitoring concentration alone, or methane counted in both a model and a direct observation for the same interval and pathway. | `ipcc-2019-solid-waste-disposal`; `ea-landfill-leachate-monitoring`; `ea-landfill-performance-monitoring` |
| `verify_gas_and_horizon` | Require consistent methane mass bases across generation, capture, oxidation, destruction, bypass and release. Flag flows beyond the observed physical or stated model bounds, unsupported zero values, incompatible coverage, and datasets lacking the observation period, inventory horizon or uncertainty disclosure. | `ipcc-2019-solid-waste-disposal`; `ea-landfill-surface-gas-monitoring`; `ea-landfill-performance-monitoring` |
| verify_flare_and_nitrogen_basis | Require supported flare activity, stack basis, assigned mass and nonoverlapping paths. Separately require actual direct water discharge, measured analyte and compatible native mass basis. A total ammonia result alone cannot establish an NH4+ release, and an air or water monitoring concentration alone cannot supply a mass. Flag missing applicable releases and overlap as incomplete. | ea-lftgn05-flare, ea-landfill-leachate-monitoring |
| `verify_study_use_and_coverage` | Verify attribution, assets and aftercare coverage, transfer links, separate constituent identities and disclose validation limitations. Withhold comparison when essential releases, absent routes, asset or aftercare burdens materially affect the intended comparison and remain unresolved. | `ipcc-2019-solid-waste-disposal`; `ea-landfill-leachate-monitoring`; `ea-landfill-performance-monitoring` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | secondary_dataset |
| allowed_use | Use for an equivalent ordinary non-hazardous municipal residual stream treated by the declared sanitary, measured-leachate and flare-only route when its geography, composition, technology, inventory horizon and coverage are suitable. |
| excluded_use | Waste generation or collection inventory, hazardous or clinical waste, other landfill routes, waste-to-energy claims, regulatory compliance assessment and comparisons that depend on unresolved material coverage or different inventory horizons. |
| required_metadata | Reference qualifiers, site and cell, accepted net mass and placement period, receipts, material composition, routes and custody, observed period and forecast intervals, inventory horizon, aftercare, allocation, release and asset coverage. |
| required_quality_disclosure | Temporal and spatial representativeness, metering and analytical uncertainty, calculation and extrapolation assumptions, treatment of non-detects, actual or estimated exchanges, verified absence, unresolved gaps and sensitivity. |
| update_trigger | Change of accepted waste, cell or legal criteria, gas recovery or flare route, leachate receiver or release, available site evidence, material allocations, or model horizon and important parameter values. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | United Nations Statistics Division, [CPC Version 3.0 Explanatory Notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), 30 June 2025, pp. 513–516 | Classification of sanitary disposal and adjacent services. |
| ea-landfill-waste-acceptance | official_guidance | Environment Agency, [Accept the right waste](https://www.gov.uk/guidance/landfill-operators-environmental-permits/accept-the-right-waste) | Examples of evidence for local eligibility, accepted loads and exceptions. |
| ipcc-2019-solid-waste-disposal | method_factor | IPCC, [2019 Refinement, Volume 5, Chapter 3: Solid Waste Disposal](https://www.ipcc-nggip.iges.or.jp/public/2019rf/pdf/5_Volume5/19R_V5_3_Ch03_SWDS.pdf), §§ 3.2.1–3.2.3 and 3.7 | First-order decay, composition, delayed methane generation, recovery and oxidation, and uncertainty. Adapt the national-inventory framework to dated site cohorts for this foreground study. |
| ea-landfill-performance-monitoring | official_guidance | Environment Agency, [Monitor and report your performance](https://www.gov.uk/guidance/landfill-operators-environmental-permits/monitor-and-report-your-performance) | Site leachate, flare and gas monitoring evidence, and the distinction between surveillance, operations and aftercare. |
| ea-lftgn05-flare | official_guidance | [Environment Agency, LFTGN 05: Guidance for monitoring enclosed landfill gas flares, Table 2.1, §§5.1–5.4 and Annex 1](https://assets.publishing.service.gov.uk/media/5a7e4e21e5274a2e8ab47286/LFTGN05.pdf) | Names measured flare CO and NOx as NO2 and describes compatible concentration and volume bases for emission mass. Use applicable site data. |
| ea-landfill-leachate-monitoring | official_guidance | [Environment Agency, LFTGN 02: Monitoring of landfill leachate, groundwater and surface water, Table 7.4 and Appendix 13](https://assets.publishing.service.gov.uk/media/5a7ece0840f0b62305b8349c/LFTGN02.pdf) | Distinguishes direct-discharge points and surveillance stations and records ammoniacal nitrogen as N. The documented analytical scope determines eligible species or aggregate. |
| ea-landfill-surface-gas-monitoring | official_guidance | Environment Agency, [LFTGN 07: Monitoring landfill gas surface emissions](https://www.gov.uk/government/publications/monitoring-landfill-gas-surface-emissions-lftgn-07) | Evidence for area and time coverage of methane measurements at the landfill surface. |
| ipcc-2006-mobile-combustion | method_factor | IPCC, [2006 Guidelines, Volume 2, Chapter 3: Mobile Combustion](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf), § 3.3 | Fuel consumption and carbon dioxide accounting for off-road machinery, with factor applicability checks. |
