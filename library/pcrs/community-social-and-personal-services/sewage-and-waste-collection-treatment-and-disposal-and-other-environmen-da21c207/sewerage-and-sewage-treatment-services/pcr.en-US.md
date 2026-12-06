---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.sewerage-and-sewage-treatment-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Municipal sewage treatment by activated sludge

## 1. Scope and Applicability

This PCR covers plant operation for centralized, predominantly domestic municipal sewage treated by activated sludge with secondary clarification, direct discharge at a permitted surface-water outfall, and on-site mechanical sludge dewatering before waste handoff. Include primary settling, nutrient removal within the activated sludge train, chemical phosphorus removal, disinfection and associated dechlorination where operated as part of this route. Exclude standalone sewer collection and pumping, industrial-only treatment, septic tank and chemical toilet servicing, dedicated reclamation, on-site sludge digestion or thermal processing, and treatment of wastes after handoff. Separately operated treatment trains qualify only if their flows, emissions and burdens can be distinguished. `unsd-cpc3-2025`, `epa-npdes-inspection-2017`

CPC 3.0 subclass 94110 includes removal via sewers as well as treatment and therefore extends beyond this method. Subclass 94120 covers septic tank emptying and cleaning, including chemical toilet servicing. The 94110 note also excludes water collection or purification, sewer construction and repair, own-account water-main distribution and intermediation for water-main distribution. `unsd-cpc3-2025`

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.sewerage-and-sewage-treatment-services |
| classification_refs | CPC 3.0:94110 (narrower) |
| covered_products | Municipal sewage treatment service with activated sludge, permitted surface-water discharge and dewatered sludge handoff |
| excluded_products | Sewer network service; septic servicing; industrial-only treatment; water production, reclamation and distribution; standalone residual treatment |
| representative_product | Volumetric municipal activated sludge treatment service measured as inlet-equivalent sewage volume treated through the required train |
| production_route | Inlet metering and preliminary treatment; activated sludge and secondary clarification; discharge control; mechanical sludge dewatering and handoff |
| market_state | Completed plant treatment service with a declared permit, hydraulic basis and measured performance |

## 3. Reference Flow

### Functional Unit

| Field | Value |
| --- | --- |
| What | Treatment of municipal sewage through the declared activated sludge train with controlled surface-water discharge and sludge handoff |
| How much | 1 m3 |
| How well | Plant, reporting period and catchment mix; route and outfall permit limits/averaging bases; measured inlet and outlet BOD5, COD and TSS with concentrations and loads; applicable nitrogen, phosphorus and disinfection targets and results; wet-weather, bypass and compliance status; sludge handoff |
| How long or cycle | One complete treatment pass represented by a matched reporting period that captures seasonal and wet-weather operation |
| reference_flow_link | `treatment_service` |

### Reference Flow Definition

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Municipal sewage treatment by activated sludge |
| Reference flow property | Volume `93a60a56-a3c8-22da-a746-0800200c9a66` |
| Reference unit group | Units of volume `93a60a57-a3c8-12da-a746-0800200c9a66` |
| Reference unit | m3 |
| Required qualifiers | plant, reporting period and catchment mix including industrial contributions; treatment train and completion gate; receiving water and site permit limits, averaging periods and measured compliance; inlet and outlet BOD5, COD and TSS concentrations and loads; applicable nitrogen, phosphorus and disinfection targets and results; wet-weather, bypass and unqualified volume; sludge wet mass, dry solids and handoff destination |

Compare services only where influent source mix and load, effluent requirements and achieved quality, wet-weather representation, and sludge boundary are aligned. Report permit compliance according to the actual permit's monitoring location, sample type, units, statistic and period. A cubic metre treated is an activity measure, and creates no presumption that the local permit was met. `epa-npdes-inspection-2017`, `ea-wwtw-monitoring`

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_volume | treatment_service | Volume | m3 | Define D as positive inlet-equivalent external sewage volume completing all required stages in the reporting period. Remove bypassed or partly treated volume and adjust for measured change in the stock of sewage awaiting completion. Count each volume once. Use inlet-equivalent volume, with a separate final discharge reconciliation. |
| analyte_mass | aqueous emissions | Mass | kg | Match each concentration to the volume, outlet and interval it represents. Multiply concentration in mg/L by volume in m3 and by 0.001 to obtain kg. Retain the measured analyte and chemical basis. |
| sludge_basis | sludge handoff | Mass | kg | Use measured net wet shipment mass and a representative contemporaneous total-solids mass fraction. Keep wet mass and dry mass separate, with moisture, stock change and centrate returns documented. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Municipal sewage arrives at the first plant inlet meter upstream of internal returns, with external inlet streams identified |
| starting_condition_role | Waste requiring treatment |
| product_classification_scope | Centralized municipal activated sludge treatment with permitted surface-water discharge and dewatered sludge handoff |
| recursive_input_rule | Record received sewage as a waste input with its volume and load. The activities generating sewage and upstream collection carry their own burdens. Returned activated sludge and centrate stay within the plant balance. |
| upstream_dataset_requirement | Link actual purchased electricity, fuels, water and each reagent to representative supply datasets. Disclose infrastructure and capital maintenance coverage separately for this operational profile. |
| disclosure | State the inlet meter position, plant and outfall, reporting period, completion basis, operating route, geographic permit, residual handoff and excluded activities |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| wastewater_start | plant and sewage input | Open the foreground at the plant inlet. Exclude prior sewer pumping, external pretreatment and the life cycle burdens of activities that generated the sewage. Preserve incoming mass loads and record releases occurring within the plant boundary. | `unsd-cpc3-2025`, `epa-npdes-inspection-2017` |
| treatment_exit | water line and sludge line | Include actual operations through compliant or noncompliant discharges at the declared outfall and segregated bypass points, and through on-site handling and handoff of sludge, screenings and grit. Keep off-site storage, transport after handoff, disposal, use and downstream emissions outside this service. | `epa-npdes-inspection-2017`, `ipcc-wastewater-2019` |
| event_boundary | site and reporting period | Keep plant-caused bypass and off-spec releases as separately characterized site emissions and retain their operating burdens in plant-period totals. Route bypassed volume outside the denominator. Include off-spec flow that completes the required train in the measured activity total and disclose it separately. Only independently measured strata with matched resources, volumes and emissions can support a separate quality-qualified profile. | `epa-npdes-inspection-2017`, `ea-wwtw-monitoring` |
| internal_returns | recirculation and temporary storage | Reconcile return activated sludge, internal mixed liquor recycle and centrate in process balances; cancel paired internal transfers from total external exchanges. Include energy and materials consumed to circulate them. | `epa-npdes-inspection-2017` |
| infrastructure_scope | plant infrastructure | This operational profile excludes original plant construction and decommissioning. Include operational consumables and replacements within the reporting window. Disclose that exclusion and match infrastructure treatment when comparing operational datasets. | `ec-environmental-footprint-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| headworks | Inlet metering and preliminary treatment | required | Covered plant | External sewage receipt, screening and grit removal | per 1 m3 reference flow |
| primary | Primary clarification | conditional | Primary clarifier operated | Separate primary solids and send them to the sludge line | per 1 m3 reference flow |
| biology | Activated sludge and secondary clarification | required | Covered plant | Aeration, biological treatment and solids separation | per 1 m3 reference flow |
| discharge | Final effluent and release control | required | Covered plant | Disinfection and dechlorination where used, effluent and bypass release accounting | per 1 m3 reference flow |
| sludge | Sludge dewatering and handoff | required | Covered plant | Dewater and transfer sludge to documented receiver | per 1 m3 reference flow |
| support | Shared plant utilities and support | conditional | Utilities measured at plant or shared circuit | Count reconciled external purchases once | per 1 m3 reference flow |

The cards specify candidate exchanges for the covered route. Add each applicable site-specific chemical, fuel, waste and elementary substance separately and record the affected process and release compartment. Plant source records can establish quantities before database identities are resolved. A dataset binds exchanges only after it confirms the selected flow, property, unit, direction and compartment where applicable.

### Process: Inlet metering and preliminary treatment (`headworks`)

#### Inputs

##### Waste flows

###### Municipal sewage at plant inlet (`sewage_inlet`)

This waste crosses the inlet boundary before internal recirculation.

- Selected flow: Municipal sewage at plant inlet
- Flow property / unit: Volume / m3
- Amount rule: Use the full metered external influent with source mix and load, including the portion later bypassed. Normalize the reporting-period total by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-npdes-inspection-2017`

#### Outputs

##### Waste flows

###### Screenings from municipal sewage (`screenings`)

Record the screened solid waste dispatched from the site.

- Selected flow: Screenings from municipal sewage
- Flow property / unit: Mass / kg
- Amount rule: Use net wet mass from shipment or disposal records. Record storage change and receiver, and divide the period total by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-npdes-inspection-2017`

###### Grit from municipal sewage (`grit`)

Track grit separately from screenings and dewatered sludge.

- Selected flow: Grit from municipal sewage
- Flow property / unit: Mass / kg
- Amount rule: Use net wet mass at handoff from weighbridge records. Record storage change and receiver, and divide the period total by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-npdes-inspection-2017`

### Process: Primary clarification (`primary`)

Where operated, retain primary sludge and settled sewage as plant-internal ledger streams paired to the receiving process; include incremental utilities. They cancel from the plant-wide external inventory.

### Process: Activated sludge and secondary clarification (`biology`)

#### Inputs

##### Product flows

###### Ferric chloride solution (`ferric_chloride`)

A purchased phosphorus-removal reagent entering the covered water line.

- Selected flow: Ferric chloride solution
- Flow property / unit: Mass / kg
- Amount rule: Include only where dosed for phosphorus removal. Use metered solution consumption reconciled to tank stocks; record active fraction and divide by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-npdes-inspection-2017`

#### Outputs

##### Elementary flows

###### Nitrous oxide to air (`air_nitrous_oxide`)

This is an elementary release to air from plant operations.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Use representative on-site observations across the operating modes of the biological train and any other contributing source area. Report kg of nitrous oxide and divide by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `ahn-activated-sludge-n2o-2010`, `ipcc-wastewater-2019`

###### Methane to air (`air_methane`)

Count methane emitted within the plant, including any incoming dissolved methane that is released on site.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Assess inlet stripping, aeration and on-site solids handling separately and sum actual disjoint source areas. Divide period methane mass by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `daelman-municipal-methane-2012`, `ipcc-wastewater-2019`

### Process: Final effluent and release control (`discharge`)

#### Inputs

##### Product flows

###### Sodium hypochlorite solution (`sodium_hypochlorite`)

Purchased disinfectant enters the discharge control step.

- Selected flow: Sodium hypochlorite solution
- Flow property / unit: Mass / kg
- Amount rule: Include only if used for disinfection. Use actual solution feed after stock reconciliation, record active concentration and divide by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-npdes-inspection-2017`

###### Sodium bisulfite solution (`sodium_bisulfite_solution`)

Include purchased sodium bisulfite solution only when the covered train uses that product for dechlorination. Give other reagents their own exchange identified by actual purchased form.

- Selected flow: Sodium bisulfite solution
- Flow property / unit: Mass / kg
- Amount rule: Use the stock-reconciled mass of purchased solution consumed by the covered train and record its active mass fraction. Exclude on-site dilution water from this reagent quantity and divide by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-dechlorination-2000`

#### Outputs

##### Product flows

###### Municipal sewage treatment by activated sludge (`treatment_service`)

The output represents completed treatment on the inlet-equivalent basis D. Track final outfall volume as a separate measurement.

- Selected flow: Municipal sewage treatment by activated sludge
- Flow property / unit: Volume / m3
- Amount rule: 1 m3
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-npdes-inspection-2017`, `ea-wwtw-monitoring`

##### Elementary flows

###### Ammonium to surface water (`water_ammonium`)

Record actual ammonium releases by receiving water and pathway, including separately monitored bypasses.

- Selected flow: Ammonium to surface water
- Flow property / unit: Mass / kg
- Amount rule: Pair discharge volumes with measured ammonium concentrations. Convert from ammonium as N only with documented species equivalence; sum interval masses and divide by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-npdes-inspection-2017`, `ea-wwtw-monitoring`

###### Nitrate to surface water (`water_nitrate`)

Record nitrate at release, before transformations in the receiving water.

- Selected flow: Nitrate to surface water
- Flow property / unit: Mass / kg
- Amount rule: Pair discharge volumes with measured nitrate concentrations. Convert from nitrate as N only with documented species equivalence; sum interval masses and divide by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-npdes-inspection-2017`, `ea-wwtw-monitoring`

###### Nitrite to surface water (`water_nitrite`)

Record actual nitrite at the final outfall or a separately monitored bypass. Identify the receiving compartment for each release.

- Selected flow: Nitrite to surface water
- Flow property / unit: Mass / kg
- Amount rule: Pair a nitrite-specific concentration with the matching discharge volume. Convert measured nitrite as N to nitrite ion using the molar mass ratio of NO2 to N. Sum the interval nitrite masses and divide by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-anions-300-0`, `epa-npdes-inspection-2017`

###### Orthophosphate to surface water (`water_orthophosphate`)

Use orthophosphate results that match the declared inventory species and identify the outfall or bypass.

- Selected flow: Orthophosphate to surface water
- Flow property / unit: Mass / kg
- Amount rule: Pair discharge volumes with measured orthophosphate concentrations. Convert a P basis only if it refers to orthophosphate; sum interval masses and divide by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-npdes-inspection-2017`, `ea-wwtw-monitoring`

###### Hypochlorous acid to surface water (`water_hypochlorous_acid`)

Apply only when the actual outfall or bypass sample supports hypochlorous acid (HOCl) as a discharged species.

- Selected flow: Hypochlorous acid to surface water
- Flow property / unit: Mass / kg
- Amount rule: Use a species-specific concentration from the discharge sample or a wastewater-validated speciation result tied to that sample. Convert the supported basis to kg HOCl with the matching discharge volume and divide by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-dechlorination-2000`, `epa-residual-chlorine-2015`

###### Hypochlorite ion to surface water (`water_hypochlorite`)

Apply only when the actual outfall or bypass sample supports hypochlorite ion (OCl−) as a discharged species.

- Selected flow: Hypochlorite ion to surface water
- Flow property / unit: Mass / kg
- Amount rule: Use a species-specific concentration from the discharge sample or a wastewater-validated speciation result tied to that sample. Convert the supported basis to kg OCl− with the matching discharge volume and divide by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-dechlorination-2000`, `epa-residual-chlorine-2015`

###### Monochloramine to surface water (`water_monochloramine`)

Apply only when the actual outfall or bypass sample supports monochloramine (NH2Cl) as a discharged species.

- Selected flow: Monochloramine to surface water
- Flow property / unit: Mass / kg
- Amount rule: Use a species-specific concentration from the discharge sample or a wastewater-validated speciation result tied to that sample. Convert the supported basis to kg NH2Cl with the matching discharge volume and divide by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-dechlorination-2000`, `epa-chlorination-1999`, `epa-residual-chlorine-2015`

### Process: Sludge dewatering and handoff (`sludge`)

#### Inputs

##### Product flows

###### Cationic polyacrylamide (`polyacrylamide`)

A purchased flocculant dosed before mechanical dewatering.

- Selected flow: Cationic polyacrylamide
- Flow property / unit: Mass / kg
- Amount rule: Include only where this polymer is used. Reconcile purchased grade and stock; record active polymer mass, distinct from dilution water, and divide by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-npdes-inspection-2017`

#### Outputs

##### Waste flows

###### Dewatered municipal sewage sludge (`dewatered_sludge`)

Dewatered sludge crosses the plant boundary as a waste at documented handoff.

- Selected flow: Dewatered municipal sewage sludge
- Flow property / unit: Mass / kg
- Amount rule: Use net wet mass at handoff divided by D. Report the matching dry solids and solids fraction as basis metadata, without creating a duplicate waste exchange.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-npdes-inspection-2017`

### Process: Shared plant utilities and support (`support`)

#### Inputs

##### Product flows

###### Grid electricity (`purchased_electricity`)

This external supply includes metered use across the covered plant processes.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use purchased electricity reconciled to invoices and covered submeter loads for the period, including aeration and sludge handling; divide by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-npdes-inspection-2017`, `ec-environmental-footprint-2021`

###### Purchased potable water (`purchased_water`)

Purchased utility water enters the plant water balance separately from external sewage.

- Selected flow: Purchased potable water
- Flow property / unit: Volume / m3
- Amount rule: Include when purchased for plant operation, using attributable metered consumption divided by D; record where water enters the balance.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-npdes-inspection-2017`

###### Diesel fuel (`diesel`)

Record purchases attributable to the plant. Record applicable direct fuel combustion emissions as separate flows.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Reconcile deliveries, transfers and stock by engine and fuel grade. Count fuel burned in covered operations plus documented attributable unburned losses once as the supply quantity. Exclude unused returns and remaining stock. Use only fuel actually burned for exhaust estimates. Record the actual fate of unburned losses separately. Convert volumes using documented fuel density and divide the supply mass by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-npdes-inspection-2017`, `ec-environmental-footprint-2021`

#### Outputs

##### Elementary flows

###### Fossil carbon dioxide to air (`diesel_co2_fossil`)

Account for carbon dioxide from the fossil fraction of diesel actually burned.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Use stack measurements by operating mode, or a validated balance from fuel carbon content and oxidation with documented fossil share. Divide by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-ghg-stationary-combustion`

###### Biogenic carbon dioxide to air (`diesel_co2_biogenic`)

Apply when the burned diesel contains a documented biogenic blend fraction.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Determine biogenic carbon from blend and fuel certificates, and quantify its release separately from fossil carbon dioxide. Divide by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-ghg-stationary-combustion`

###### Methane to air from diesel combustion (`diesel_ch4`)

Record exhaust methane separately from methane generated or released in the sewage train.

- Selected flow: Methane to air from diesel combustion
- Flow property / unit: Mass / kg
- Amount rule: Use species-specific measurements or an independently reviewed matching source model. Sum attributable operating modes and divide by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-ghg-stationary-combustion`

###### Nitrous oxide to air from diesel combustion (`diesel_n2o`)

Record exhaust nitrous oxide separately from biological treatment emissions.

- Selected flow: Nitrous oxide to air from diesel combustion
- Flow property / unit: Mass / kg
- Amount rule: Use species-specific measurements or an independently reviewed matching source model, with documented aftertreatment. Divide by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-ghg-stationary-combustion`

###### Carbon monoxide to air (`diesel_co`)

This is the carbon monoxide released from the attributable engine exhaust.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Use carbon monoxide measurements with matching exhaust flow and duration, or an independently reviewed matching source model. Divide by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-ap42-diesel-2025`

###### Nitric oxide to air (`diesel_no`)

Model this species only when separate nitric oxide evidence supports the mass.

- Selected flow: Nitric oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Use measured or separately verified speciated mass and divide by D. A total NOx-as-NO2 result alone establishes no nitric oxide mass.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-ap42-diesel-2025`

###### Nitrogen dioxide to air (`diesel_no2`)

Distinguish true nitrogen dioxide mass from total NOx reported as nitrogen dioxide equivalents.

- Selected flow: Nitrogen dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Use measured or separately verified speciated mass and divide by D. Where speciation cannot be established, retain the aggregate in the monitoring ledger with its reporting basis and disclose the inventory gap.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-ap42-diesel-2025`

###### Sulfur dioxide to air (`diesel_so2`)

This is the sulfur dioxide released from attributable engine operation.

- Selected flow: Sulfur dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Use matched stack data or an independently reviewed balance using measured diesel sulfur and documented release and retention. Divide by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-ap42-diesel-2025`

###### Particulates below 2.5 micrometres to air (`diesel_pm25`)

Record the measured exhaust particle fraction on its sampling and condensable basis.

- Selected flow: Particulates below 2.5 micrometres to air
- Flow property / unit: Mass / kg
- Amount rule: Use matched particle mass measurements or an independently reviewed compatible source estimate and divide by D. Avoid overlap with another particle fraction or total.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-ap42-diesel-2025`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| single_service | covered plant or separable train | Assign all attributable operating inputs and direct releases to the one treatment service. Effluent discharged to the environment and dewatered sludge transferred as waste do not provide co-product allocation bases. | `epa-npdes-inspection-2017`, `ec-environmental-footprint-2021` |
| shared_burdens | shared meters and common equipment | Subdivide using direct meter, batch or work-order records first. For unavoidable shared use, document a physical driver for each burden, such as pump duty at measured flow and head or aeration energy based on measured blower duty or oxygen demand. Reconcile partitions to the site total and test material uncertainty. Use a simple volume share only for demonstrated volume-driven burdens. Exclude sites with a material distinct product or service whose burdens and releases cannot be separated with these rules. | `ec-environmental-footprint-2021`, `epa-npdes-inspection-2017` |
| no_substitution | effluent, sludge, screenings and grit | Report destination and quantities at handoff. Keep any claimed recovery, substituted water, fertilizer, energy or avoided disposal outside the service inventory. | `ec-environmental-footprint-2021`, `ipcc-wastewater-2019` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collect records for a full operating year where available. For a shorter window, specify dates, explain coverage of seasonal and wet-weather load, and limit use to the demonstrated operating conditions. This section specifies monitoring ledgers for plant data. Establish individual exchange-linked collection protocols when the corresponding Tiangong identities and units are confirmed.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_water_ledger | headworks | Hydraulic monitoring ledger | Calibrated totalizers, tank level and event logs | meter ID and location; cumulative readings and timestamp; operating route; external inflow and bypass path; final discharge; imported water; liquid stock change; timestamped meter faults | Validate meter placement and exclusion of internal returns. Use coincident totalizer differences with reset handling. Where an inlet meter includes returns, quantify and subtract the metered return volume for the same intervals. Distinguish bypass points upstream of each downstream meter to prevent duplicate counting. | m3 | Continuous metering and event logs, with daily reconciliation | Full declared period | Inlet, connecting treatment lines, bypass points, storage and discharge | Sum contemporaneous external volumes by path and reconcile to completed service and discharge separately | Meter calibration and uncertainty, time alignment, gap and bypass event logs, stock reconciliation |
| cp_water_quality | discharge | Paired influent, effluent and bypass quality | Laboratory analysis, process sampling and permit monitoring | point, time and sampled interval; representative volume; method, parameter and chemical basis; concentration; reporting limit; permit averaging basis; compliance result | Use validated methods and flow-proportional composites where compatible with the analyte and permit. Record representative instantaneous samples separately when required. For reactive chlorine residuals, sample the actual release after any on-site dechlorination, or at the actual bypass. Record the method, sample-to-analysis time, and conditions needed for speciation, such as pH and temperature when the method requires them. Use validated short holding times and pair each result only with the volume it represents. For bypasses use event-specific monitoring or a documented site-specific estimate with uncertainty and known basis. | mg/L and m3, permit-specific units | Permit frequency and representative event coverage | Align to metered volumes and disclose unsampled intervals | Inlet before internal returns, final outlet and each actual bypass release | Derive matched load totals and separately reproduce the permit statistic. Report the sampling coverage and uncertainty | Chain of custody, controls and detection limits, flow and sampling alignment, monitored/estimated distinction |
| cp_sludge_ledger | sludge | Residual delivery and solids ledger | Scale tickets, receiver receipts, solids tests and storage logs | shipment identifier and date; gross and tare; residual type; receiving party; representative total-solids fraction; opening and closing wet mass and solids; centrate | Match dispatch and receipt; pair each shipment or justified group with representative solids samples. Check weighing controls and establish period stock changes separately. | kg wet, kg dry solids, kg solids/kg wet | Every handoff, with representative solids testing and stock checks | Full declared period | Plant handoff and in-plant stocks | Sum net wet transfers and corresponding dry solids by residual, keeping units and bulk returned liquid separate | Scale calibration, shipment closure, samples, report moisture and stock change |
| cp_site_inputs | support | Utility and chemical activity ledger | Invoices, calibrated meters, operating hours, dosing and stores records | meter and circuit; material or fuel grade; readings and timestamps; shipments and stock; solution density and active fraction; operating logs and meter uncertainty | Reconcile total purchases to submetered process demands and actual inventory change. Record which chemicals enter which train; document solution versus active basis. | kWh, kg, m3 | Continuous or shift use logs, plus reconciliation each billing or stock period | Full declared period | Covered train and attributed site services | Sum actual consumption by material or utility, subtract separately measured out-of-scope use, and normalize by D | Calibration, invoice and meter closure, active-strength certificate, process subdivision records |
| cp_air_campaign | biology | Direct process release monitoring | Gas concentration and extraction flow records or surface flux campaigns | source area; timestamp and operating mode; species and chemical basis; concentration and exhaust flow or flux and representative area; background; operating duration; data coverage | Cover significant treatment and handling sources across representative conditions, including wet weather and upset modes where material. Pair concentration with gas flow, or flux with area, and account for background and coverage. Use independently reviewed, route- and site-specific estimates only when direct coverage is inadequate. | kg per species | Continuous or repeated mode-specific campaigns | Report represented period and uncovered modes | Inlet, activated sludge tanks, clarification and sludge handling where applicable | Integrate source measurements over matched durations, transparently extend supported strata, and sum without overlap | Instrument calibration and blanks, area/mode coverage, uncertainty and documented model provenance |
| cp_diesel_ledger | support | Stationary engine operation and exhaust monitoring | Fuel meters, duty logs, fuel certificates and source tests | engine, rating and exhaust controls; duty and runtime by event; consumed fuel, carbon origin and sulfur; exhaust volume and pollutant mass or concentration; reporting basis | Reconcile fuel burned by covered engines with deliveries, transfers, returns, stock changes and documented noncombustion losses. Use only the burned fuel as exhaust activity. Include routine runs, tests and outages. Prefer pollutant-specific source tests or compatible continuous measurements. Any estimate needs independent review for matching engine, fuel, load, controls, species and units. | kg fuel and kg per pollutant | Each run or event with representative source tests | Full declared period | Attributable stationary generators and pumps | Reconcile engine-level fuel totals. Sum exhaust loads by source, species and operating mode. Normalize attributable mass by D. | Engine and fuel records, measured or estimated coverage, applicability evidence and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| completed_volume | treatment service | D = external sewage inlet volume less externally released or transferred unfinished sewage and less the increase in stored unfinished sewage, all on an inlet-equivalent basis. Trace separately metered diversions so any volume re-treated and completed in the period contributes only once. Exclude utility water and internal recycle from D. | Inlet and side-stream meter totals, route logs and unfinished influent-equivalent stock change | Positive completed external sewage volume D (m3) | `epa-npdes-inspection-2017` |
| hydraulic_closure | water ledger | Reconcile external sewage and imported water plus other documented water inputs such as precipitation against final outfall discharge, bypass to environment, other external liquid transfers, water leaving in wet residuals, evaporation and the increase in total in-plant liquid stock. Cancel internal returns and document the closure residual and limits supported by meter and estimation uncertainties. | Matched interval meter volumes, stock, water in residuals, any estimated rain and evaporation volumes | Water closure residual (m3), with uncertainty | `epa-npdes-inspection-2017` |
| discharge_load | each measured analyte | Add interval loads, each equal to 0.001 times concentration (mg/L) times representative volume (m3). For summary concentration divide total load by corresponding volume and convert units. Derive inlet minus outlet load only over matching representative periods, accounting for bypass and storage when material. Report removal as a diagnostic rather than an elementary emission or credit. Convert analyte basis with documented stoichiometry and analytical equivalence only. Keep units as reported until the method supports a conversion. Use the actual receiving compartment, including freshwater when documented. | Paired sample and volume, chemical basis, reporting limit, outlet and bypass labels | Mass of measured analyte by disjoint release to water (kg), with measured/estimated share | `epa-npdes-inspection-2017`, `ea-wwtw-monitoring`, `epa-anions-300-0`, `epa-residual-chlorine-2015` |
| sludge_dry_solids | each sludge shipment | Net wet mass equals gross less tare. Dry solids mass equals net wet mass multiplied by the matching dry-solids mass fraction. Calculated water mass equals wet mass less dry solids mass. Reconcile opening stock, produced solids and closing stock against handoff quantities by residual type. Convert residual water mass to volume only with a documented appropriate density. | Weighing record, total-solids measurements and stock records | Wet and dry masses (kg), moisture basis and reconciliation for the same shipments | `epa-npdes-inspection-2017` |
| service_normalization | external exchanges | Divide each attributable reporting-period exchange amount in its declared unit by D for the same period and boundary. Sum row and event contributions before normalizing. Retain signed balance adjustments in the ledger and the actual exchange directions in the inventory. | Reporting-period values, overhead splits, volume D | Exchange amount per 1 m3 reference flow | `epa-npdes-inspection-2017`, `ec-environmental-footprint-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| completeness_window | all exchanges | Reconcile date ranges, flow path and plant scope. Record missing observations, substitutions, uncertainty and limits on representative operation. Revisit balances that exceed tolerance based on meter and measurement uncertainty, before comparison. | Meter checks and balance ledger, uncertainty rationale, coverage table |
| actual_releases | air and water | Include actual direct releases during normal operation and site events. Distinguish true zero, below reporting limit, estimated value and unknown. An unobserved emission is a data gap. Record direct plant releases separately from greenhouse gases formed after discharge in receiving waters. A measured dissolved constituent at the outfall and greenhouse gas formation downstream represent distinct quantities. Keep any downstream calculation in its own ledger with its own measured load and model scope. National or other plant default factors cannot establish site emissions. | Validated tests, calibration, route-specific evidence and uncertainty or explicit gap |
| chemical_identity | effluent and bypass | Preserve the original method and basis, including nitrite as N and residual chlorine as chlorine equivalents where reported. For each release, interval and receiving compartment, assign each measured mass once. Combined nitrate plus nitrite, total nitrogen, total phosphorus and total/free/combined residual chlorine are method-defined aggregates. Use a compatible aggregate inventory exchange only when its definition and unit match the assay and the selected inventory method. With constituent exchanges, omit the covering aggregate except for a verified disjoint remainder supported by that method. Keep unsupported aggregates as monitoring results. Do not estimate residual from dosing. A total, free or combined residual result alone or an assumed composition cannot determine the mass of an individual chlorine species. BOD5, COD and TSS remain performance indicators unless the inventory method provides a compatible nonoverlapping exchange. | Original assay and units, site-specific species evidence, compartment, supported conversion and aggregate coverage check |
| gross_burdens | purchased inputs and outputs | Record direct fossil and biogenic carbon dioxide separately where applicable, with evidence of origin. Preserve direct combustion emissions separately from fuel supply; report actual other material elementary emissions individually. Keep off-site disposal, recovery scenarios and their results separate. Screen stationary engine tests and emergency operation from dated logs, and disclose pollutant coverage gaps. Use no unverified generic combustion factor. | Consumption reconciliation, engine logs, source tests and waste handoff records |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| service_identity | reference and metadata | Require one service product output of 1 m3, exact treatment route, identified inlet and outfall, positive D, permit conditions and actual status, reporting period, and all required qualifiers. | `unsd-cpc3-2025`, `epa-npdes-inspection-2017`, `ea-wwtw-monitoring` |
| volume_and_load | water ledger and discharges | Reject mismatched interval or site numerators and denominators. Reconcile bypass, stock changes and final outfall separately and flag unresolved residuals or dilution treated as pollutant removal. Require paired volumes and concentrations, with compatible chemical basis and stated treatment of censored data. | `epa-npdes-inspection-2017`, `ea-wwtw-monitoring` |
| handoff_basis | screenings, grit and sludge | Verify accepted quantities, wet/dry distinction and traceable receiver. Where available, dry solids and water must sum to wet sludge mass for the same handoff. Reject duplicate wet and dry waste exchanges. | `epa-npdes-inspection-2017` |
| emission_evidence | air, water and bypass releases | Flag missing or nonrepresentative monitoring and unsupported estimates. Confirm compartment and chemical basis, and prevent duplicate coverage between permit analytics or separate release points. Verify that each chlorine species has sample-specific evidence from the actual discharge and that any chlorine-equivalent conversion matches the reported species and method. Mark the affected coverage as incomplete when evidence remains unresolved. | `epa-npdes-inspection-2017`, `ipcc-wastewater-2019`, `ahn-activated-sludge-n2o-2010`, `daelman-municipal-methane-2012`, `epa-residual-chlorine-2015` |
| transfer_and_allocation | wastewater, shared services and waste outputs | Reject inherited sewage-generation burdens, unexplained sharing, upstream sewer operation within this plant inventory, and downstream avoided-burden credits. Verify treatment utilities and plant emissions are attributed once. | `epa-npdes-inspection-2017`, `ec-environmental-footprint-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Plant-operation inventory for one qualified municipal sewage treatment service, with background links for purchased inputs |
| downstream_use | Associate the service with documented waste delivery at the same boundary and compatible sewage load and treatment requirement |
| allowed_use | Operational treatment modelling for comparable routes, loads, quality, discharge and sludge management boundaries |
| excluded_use | Sewer network and septic services, full collection-to-disposal systems, reclaimed water product accounting, permit certification or unspecified generic sewage treatment |
| required_metadata | Reference qualifiers, service and waste handoff definitions, collection period, closed volume and solids evidence, allocation and background links |
| required_quality_disclosure | Compliance and bypass events, completeness of monitoring, treatment of detection limits and missing data, uncertainty, and omitted infrastructure or emissions coverage |
| update_trigger | Change to influent mix, outfall or permit, treatment or sludge route, significant direct emissions evidence, or representative operating conditions |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UN Statistics Division, CPC Ver. 3.0 Explanatory Notes, 30 June 2025, p. 513](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Inclusion/exclusion of 94110 and neighboring 94120; basis for narrower classification reference |
| epa-npdes-inspection-2017 | official_guidance | [U.S. EPA, NPDES Compliance Inspection Manual (2017), chapters 4–7 and 10](https://www.epa.gov/compliance/compliance-inspection-manual-national-pollutant-discharge-elimination-system) | Treatment and sludge process boundaries, calibrated flow measurement, sampling and records. Use the actual site permit for requirements. |
| ea-wwtw-monitoring | official_guidance | [Environment Agency, Waste water treatment works: treatment, monitoring and compliance limits](https://www.gov.uk/government/publications/waste-water-treatment-works-treatment-monitoring-and-compliance-limits/waste-water-treatment-works-treatment-monitoring-and-compliance-limits) | Report both concentration and load basis and actual jurisdictional compliance; do not transfer England-specific limits |
| epa-anions-300-0 | official_guidance | [U.S. EPA, Method 300.0, revision 2.1, §§1 and 8 and Table 1A](https://www.epa.gov/sites/default/files/2015-08/documents/method_300-0_rev_2-1_1993.pdf) | Distinguish nitrite as N, nitrate as N and combined results, and establish wastewater test basis and sample handling. |
| epa-chlorination-1999 | official_guidance | [U.S. EPA, Wastewater Technology Fact Sheet: Chlorine Disinfection, EPA 832-F-99-062, Design Criteria](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100EKRQ.TXT) | Identify possible chloramine species in chlorinated wastewater. Site speciation still depends on discharge evidence. |
| epa-dechlorination-2000 | official_guidance | [U.S. EPA, Wastewater Technology Fact Sheet: Dechlorination, EPA 832-F-00-022, Applicability and Chemistry of Dechlorination by Sulfonation](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1001L40.TXT) | Identify conditional reagent inputs and possible residual species in wastewater. Use actual release measurements after on-site controls. |
| epa-residual-chlorine-2015 | official_guidance | [U.S. EPA Region 4, Field Screening of Total Residual Chlorine, SESDPROC-112-R4, §§3.1 and 3.3](https://www.epa.gov/sites/default/files/2015-10/documents/field_screening_of_total_resid_chlorine112_af.r4.pdf) | Distinguish aggregate free, combined and total residual chlorine results and document the collection-to-analysis time. Screening aggregates alone cannot identify individual species. |
| ipcc-wastewater-2019 | official_guidance | [IPCC, 2019 Refinement, Volume 5, Chapter 6: Wastewater Treatment and Discharge](https://efdb.ipcc-nggip.iges.or.jp/public/2019rf/pdf/5_Volume5/19R_V5_6_Ch06_Wastewater.pdf) | Identify direct methane and nitrous oxide pathways and distinguish plant from discharge-related processes. National factors are not prescribed for plant inventories. |
| ahn-activated-sludge-n2o-2010 | literature | [Ahn et al. (2010), U.S. activated sludge nitrous oxide monitoring survey](https://doi.org/10.1021/es903845y) | Full-scale activated sludge evidence of variable nitrous oxide release; assess operation-specific emissions |
| daelman-municipal-methane-2012 | literature | [Daelman et al. (2012), Methane emission during municipal wastewater treatment](https://doi.org/10.1016/j.watres.2012.04.024) | Full-scale evidence of dissolved methane release in treatment; the study included digestion and gives no transferable plant intensity to this route |
| ec-environmental-footprint-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I, section 4.5](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32021H2279R%2801%29) | Subdivision and causal physical allocation principles; this PCR defines its own operational gate and waste handoff treatment |
| epa-ghg-stationary-combustion | official_guidance | [U.S. EPA, Greenhouse Gas Inventory Guidance: Direct Emissions from Stationary Combustion Sources](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P101AWWT.TXT) | Direct fuel-combustion greenhouse gas accounting, including carbon origin and fuel- or measurement-based quantification; no default factor is prescribed |
| epa-ap42-diesel-2025 | official_guidance | [U.S. EPA, AP-42, sections 3.3 and 3.4, April 2025](https://www.epa.gov/air-emissions-factors-and-quantification/ap-42-fifth-edition-volume-i-chapter-3-stationary-0) | Identify stationary diesel exhaust species, particulate fractions and effects of engine class, controls and fuel. Aggregate pollutant measurements do not infer chemical species. |
