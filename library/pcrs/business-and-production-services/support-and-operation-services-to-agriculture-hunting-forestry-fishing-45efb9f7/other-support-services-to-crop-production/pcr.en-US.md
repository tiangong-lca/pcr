---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.other-support-services-to-crop-production
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract combine harvesting of grain maize

## 1. Scope and Applicability

This PCR covers a contractor using a self-propelled diesel combine with a maize header and operator to harvest a grower's standing conventional grain maize. The service begins with attributable equipment mobilization and acceptance of the identified field and crop condition. It includes picking, shelling, separating, in-machine grain cleaning, carrying grain in the combine and unloading it into the grower's or designated receiver's equipment at the agreed field-edge point. The grower retains ownership of the crop and grain. The actual unload and custody acknowledgment complete the service. Record the accepted field coverage, grower load acknowledgment, grain form and any contracted foreign-material or damage limit, along with the applicable sampling and acceptance method. The receiver's subsequent loads and journeys belong to the logistics system.

CPC 3.0 subclass 86119 covers harvesting and the provision of agricultural machinery with operators. This route is a narrower subset. It excludes whole crop-unit operation (86113), post-harvest preparation for primary markets such as separately performed drying or cleaning (86111), equipment hire without an operator, other field support work such as tilling and soil treatment, upstream crop production, separately contracted grain carting or transport, storage, stover collection for sale or use, silage, ear maize, seed maize and other crops. The Iowa survey distinguishes corn combining from packages including a grain cart and haul to farm storage. Its fee and billing area establish commercial scope only (`un-cpc-3-0-86119`, `isu-custom-rates-2026`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.other-support-services-to-crop-production |
| classification_refs | CPC 3.0 86119, narrower route within Other support services to crop production |
| covered_products | Operator-included diesel combine harvesting service for a grower's standing conventional grain maize through accepted field-edge unload |
| excluded_products | Full crop-unit operation, upstream crop production, tillage and soil treatment, post-harvest conditioning, hire without operator, contracted carting or haul, storage, stover production, silage, ear maize, seed maize and other crops |
| representative_product | Contract service for diesel combine harvesting and field-edge release of shelled grain maize |
| production_route | Mobilize and accept the field, pick ears, shell, separate and clean in the combine, move grain in the combine, unload at the agreed field edge, verify and accept the transfer |
| market_state | Completed service at accepted physical field-edge unload, with the grain in grower or designated receiver custody |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Contract harvesting of a grower's standing grain maize by diesel combine with operator through accepted field-edge unload |
| How much | Service associated with 1 kg of net accepted grain expressed at 15.5% wet-basis moisture |
| How well | Accepted under the declared field coverage, crop identity, grain condition and custody specifications, supported by unload and moisture records |
| How long or cycle | One completed mobilization-to-field-edge service cycle within a closed harvest cohort, including attributable starts, idle time and repeat passes |
| reference_flow_link | maize_combine_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract combine harvesting service for grain maize |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Contract scope and retained crop ownership, field and harvest period, actual receiver and field-edge gate, combine and header configuration, engine and fuel, field and crop condition, deduplicated harvested area, accepted wet mass, wet-basis moisture evidence, 15.5% comparison basis, acceptance specification and result, grain loss and residue disposition |

Carry these qualifiers in dataset metadata or linked field and unload records. The moisture adjustment defines the mass of grain served for normalization. The service exchange and the measured material handoff have distinct functions, and field-edge grain retains its actual moisture.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_grain_basis | service reference and all inventory amounts | Net accepted grain mass at 15.5% wet-basis moisture | kg | Normalize same-cohort exchanges per 1 kg reference flow. Use accepted physical unloads only and derive the comparison mass from each unload's measured net grain mass and moisture. Area and wet mass are separately reported checks. |
| wet_basis_fraction | unloads, losses and stock | Water mass per wet sample mass | kg/kg | Divide wet-basis percentages by 100 and preserve raw readings, sampling point and timing. Require samples representative of the weighed grain fraction or separately quantify corrections for non-grain material. A moisture adjustment reconciles dry matter and does not describe a drying step or determine acceptance. |
| field_area_basis | unique crop area physically harvested | Area | ha | Deduplicate overlapping paths and repeat passes using mapped effective header coverage and field records. Exclude noncrop travel, headland turns without cutting, and unharvested area. Record contracted and incomplete areas separately. |
| diesel_measurement_basis | diesel consumed during in-scope operation and dispatch | Fuel mass | kg | Preserve measured mass or measured volume and documented fuel density at a matching temperature. Where a factor uses fuel energy, preserve fuel-specific lower heating value and convert to its stated unit. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Attributable equipment mobilization and documented acceptance of a grower's field with standing grain maize and pre-harvest crop and ground conditions |
| starting_condition_role | The standing crop belongs to the grower. Track the grain fraction and field-retained biomass in the grower's field ledger, separate from the harvest-service reference exchange. |
| product_classification_scope | CPC 3.0 86119, diesel combine harvesting of conventional grain maize with operator and direct field-edge unload |
| recursive_input_rule | Link fuel and other attributable supplies to appropriate supply-only datasets. Record customer custody transfers physically and connect crop production only in the integrated maize product system. |
| upstream_dataset_requirement | In an integrated grain study link the standing crop inventory once and include losses and actual delivered wet grain on matching bases. Include attributable equipment supply and maintenance through compatible background links where material. Disclose cut-offs. |
| disclosure | Record contracted tasks, mobilization, field and gate identifiers, machinery and fuel, area and load accounting, actual moisture and crop condition, residues, other exchanges, and evidence and geographic limits. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| harvest_gate | eligible contractor activity | Include attributable combine and header dispatch, field setup and calibration, starting, cutting and shelling, in-machine separation, threshing and cleaning, turns, idle and repeat passes, residue spread from the combine, on-board grain movement, and field-edge unload. Document the mobilization leg and shared moves once. The last gate is the actual accepted unload, before receiver operation or outbound haul. Subdivide a bundled contract using job activity or hold it outside the route if material activities cannot be separated. | `un-cpc-3-0-86119`, `isu-custom-rates-2026`, `isu-combine-loss-2019` |
| custody_boundary | crop and grain | Retain separate crop-entry and grain-release custody records tied to the field and load. A service-only dataset includes attributable provider operations and supplies, with the material balance in linked records if a crop input exchange would import the crop production inventory. Include crop production once in the integrated grain chain. | `un-cpc-3-0-86119`, `ec-pef-method-2021` |
| field_residues | field biomass and grain losses | Record retained stalk and leaf biomass, cobs, and uncollected grain separately, using observed disposition and documented measurements or defensible sampling estimates. Keep standing or redistributed residues on the grower's field ledger without coproduct credits or a disposal transfer. Move downstream decomposition and soil effects to the field model with a single consistent inventory treatment. | `isu-combine-loss-2019`, `ec-pef-method-2021` |
| operating_energy | diesel, utilities and emissions | Record supply of diesel and actual direct exhaust separately. The combine's alternator is powered by its engine and is covered by recorded diesel use. Record any material externally supplied electricity as its own attributable supply exchange with meter evidence. Keep receiver-owned equipment and downstream fuel and electricity outside the service gate. Distinguish exhaust from soil or crop-derived fugitive particles and disclose material coverage gaps. | `epa-moves-nonroad-2021`, `ipcc-mobile-combustion-2006`, `ec-pef-method-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| maize_combine_harvest | Contract maize combine harvest | required | Eligible diesel combine with operator, from attributable dispatch to direct accepted field-edge unload | Track dispatch, harvest, repeat passes and unload separately within one service process and match them to field, machine and load records | `maize_combine_service`, 1 kg of accepted grain served at the reference moisture |

### Process: Contract maize combine harvest (`maize_combine_harvest`)

#### Inputs

##### Product flows

###### Customer crop entering the operation (`standing_maize_crop`)

Standing grain maize of the grower enters the physical service boundary in the documented field. The standing crop is a custody record. Where the field is not physically weighed, estimate the standing grain fraction with documented representative cut or ear sampling, moisture and measured area, and disclose uncertainty. Record above-ground residue fractions separately.

- Selected flow: Standing conventional grain maize crop
- Flow property / unit: Mass / kg
- Amount rule: Record the field-matched physical crop inventory on the stated moisture and biomass-component basis. Identify any unmeasured components and do not infer a whole-crop mass from the unloaded grain.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `un-cpc-3-0-86119`, `isu-combine-loss-2019`

###### Combine diesel fuel (`combine_diesel`)

Account for attributable diesel actually burned by the combine and documented attributable unburned handling loss, once in the fuel-supply input. Trace separately identifiable idle, pre-gate dispatch and field operations against the actual cohort. Fuel remaining available for later jobs or returned unused is stock or custody.

- Selected flow: Diesel fuel `9d258d75-6792-4f1c-9856-81602ed8f816`
- Flow property / unit: Mass / kg
- Amount rule: Reconciled attributable fuel burned plus evidenced attributable unburned handling loss, excluding unused returns, carryover and use outside the service. Only actual engine fuel use supports a fuel-based exhaust estimate.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_machine_activity`
- Sources: `ipcc-mobile-combustion-2006`

###### Diesel exhaust fluid for aftertreatment (`combine_def`)

Use only where the declared combine operates SCR using actual documented aqueous urea solution. Keep the dosing ledger distinct from the supplier quantity and verified stock losses.

- Selected flow: Aqueous urea solution for diesel exhaust aftertreatment
- Flow property / unit: Mass / kg
- Amount rule: Reconcile actual attributable solution issue, stock, dosing and documented handling losses. Report actual physical reagent consumed by SCR separately from unused stock and undosed losses within the reagent account.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-moves-nonroad-2021`

#### Outputs

##### Product flows

###### Completed contract service (`maize_combine_service`)

The grower accepts the service at the documented field-edge grain unload. This amount measures the service associated with net accepted grain at 15.5% wet-basis moisture.

- Selected flow: Contract combine harvesting service for grain maize
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Generic (`generic`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `un-cpc-3-0-86119`, `sdsu-yield-monitor-2019`

###### Customer-owned grain at transfer (`maize_grain_handoff`)

Shelled grain passes into receiver custody at its measured actual field moisture. Its weight is measured separately from the service amount on the reference-moisture basis.

- Selected flow: Customer-owned freshly combined shelled maize
- Flow property / unit: Mass / kg
- Amount rule: Sum distinct accepted net wet masses at handoff. Retain actual moisture and separately track nonconforming, diverted and returned loads in the field and custody ledger.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `nelson-onfarm-corn-2015`, `isu-combine-calibration-2025`

##### Elementary flows

###### Fossil carbon dioxide from the combine (`combine_fossil_co2`)

Use for carbon dioxide emitted by combustion of the verified fossil share of the combine fuel.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Use representative source-resolved exhaust data or actual matched fuel burned on a supported fossil carbon content and oxidation basis. Reconcile biogenic fuel and SCR reagent contributions to any measured tailpipe total without adding that total again.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: External source (`external_source`)
- Collection protocol: `cp_air_accounting`
- Sources: `ipcc-mobile-combustion-2006`

###### Fossil methane from the combine (`combine_fossil_ch4`)

Record the substantiated fossil methane fraction of direct engine exhaust by its actual emission basis.

- Selected flow: methane (fossil) `08a91e70-3ddc-11dd-9610-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Use representative exhaust data or an applicable nonroad factor for the actual engine and duty. Confirm the fossil fraction where a blend is used, and do not assign total measured methane to fossil by default. Preserve other supported origins and any unresolved split separately.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: External source (`external_source`)
- Collection protocol: `cp_air_accounting`
- Sources: `ipcc-mobile-combustion-2006`

###### Nitrous oxide from the combine (`combine_n2o`)

Record engine and applicable aftertreatment nitrous oxide separately from field emissions.

- Selected flow: nitrous oxide `08a91e70-3ddc-11dd-94c3-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Use representative exhaust data or a documented nonroad factor consistent with the engine and aftertreatment. Keep upstream soil emissions in the crop system.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: External source (`external_source`)
- Collection protocol: `cp_air_accounting`
- Sources: `ipcc-mobile-combustion-2006`

###### Nitrogen oxides from the combine (`combine_nox`)

Record the nitrogen oxides exhaust exchange on a documented nitrogen dioxide equivalent basis.

- Selected flow: Nitrogen oxides as nitrogen dioxide equivalent to air
- Flow property / unit: Mass / kg
- Amount rule: Use measured exhaust or a nonroad engine factor matched to control, age, rated power and duty. Reconcile any separately reported nitrogen oxide species to avoid overlap.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: External source (`external_source`)
- Sources: `epa-moves-nonroad-2021`

###### Fine diesel exhaust particles (`combine_exhaust_pm25`)

Record the exhaust particulate fraction with aerodynamic diameter at most 2.5 µm separately from soil or crop-derived dust.

- Selected flow: Diesel exhaust particulate matter at most 2.5 µm to air
- Flow property / unit: Mass / kg
- Amount rule: Use measured or modelled exhaust data with a verified size basis. A total particulate factor requires a documented compatible size fraction. Treat overlapping particle classes once.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: External source (`external_source`)
- Sources: `epa-moves-nonroad-2021`

###### Carbon monoxide from combine exhaust to air (`combine_co`)

Use only for attributable carbon monoxide from the actual nonroad compression-ignition combine. Match the engine, aftertreatment, operating mode and duration to measurement or a documented applicable factor. Keep road-transport exhaust and soil or crop dust on separate source records.

- Selected flow: Carbon monoxide from combine exhaust to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_air_accounting`
- Sources: epa-moves-nonroad-2021

###### Sulfur dioxide from combine fuel combustion to air (`combine_so2`)

Use actual quantified sulfur dioxide from attributable engine exhaust, or calculate using the actual burned fuel, lot-specific sulfur mass fraction and a supported nonroad method for sulfur partition. Avoid adding sulfate already represented in exhaust particles, or treating a sulfur specification limit as an observed concentration.

- Selected flow: Sulfur dioxide from combine fuel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_air_accounting`
- Sources: epa-moves-nonroad-2021

###### Biogenic carbon dioxide from combine fuel combustion to air (`combine_biogenic_co2`)

Use only for the substantiated biogenic carbon in an actually combusted blend. Determine carbon origin from the actual supplier specification or valid carbon accounting, and reconcile with separately stated fossil fuel CO2 and any reagent-derived CO2. A blend's volume share alone does not establish its carbon mass share.

- Selected flow: Biogenic carbon dioxide from combine fuel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_air_accounting`
- Sources: ipcc-mobile-combustion-2006

###### Carbon dioxide from combine SCR urea to air (`combine_scr_urea_co2`)

Use only where verified urea solution is actually consumed in operating SCR aftertreatment and supports a distinct quantity of reagent-derived CO2. Identify the reagent grade, urea mass fraction and carbon origin where supported. Reconcile any full tailpipe CO2 measurement or model that already covers this release.

- Selected flow: Carbon dioxide from combine SCR urea to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_air_accounting`
- Sources: ipcc-mobile-combustion-2006

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| direct_assignment | dispatch, starts, operating inputs and failed attempts | Assign measured activity to each eligible job first. Keep in-scope idle time, repeat passes, recovery, rejected loads and failed attempts within the closed cohort's numerators. Count accepted grain once at its final actual handoff. | `ec-pef-method-2021`, `isu-custom-rates-2026` |
| shared_dispatch | unsegregated equipment activity | Reconcile shared mobilization and consumption to machine totals using attributable measured segments and a documented physical driver for residual shared loads, such as engine time within similar duty states. Use area only for comparable field work with evidence of similar intensity. Hold a material unresolved attribution for review. | `ec-pef-method-2021` |
| single_service | accepted handoff and field-retained matter | Assign attributable service burdens to the single reference service. Retain the customer grain transfer and field-retained biomass in linked physical ledgers with no coproduct credit. A separate stover service or marketed residue requires a different boundary and a new assessment of shared activity. | `un-cpc-3-0-86119`, `isu-custom-rates-2026`, `ec-pef-method-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

These protocols collect site evidence. Binding a protocol to a native inventory exchange requires confirmation of that exchange's flow identity and quantity support.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_field_cohort` | `maize_combine_harvest` | job scope and harvested area | contract, job, machine and GNSS logs | job and field identifiers, grower, crop, start and close, field polygon, effective header width, engaged segments, turns, repeat passes, failed or uncut area, machine and header, receiver and gate | Match combine tracks with field boundaries and job logs. Take the spatial union of eligible cut swaths and separately reconcile skipped area and job completion. | ha, h | Each job and pass | Entire declared harvest cohort | Identified fields and in-scope equipment | Sum unique area after removing overlap. Preserve area as context and reconcile field and activity identifiers. | Job order, field polygon, GNSS and width calibration or surveyed pass evidence |
| `cp_grain_release` | `maize_combine_harvest` | physical handoff and reference denominator | weigh tickets, monitor exports, moisture samples and custody record | field, job, load and receiver identifiers, unload time and location, gross, tare and net wet weight, sample mass basis, raw moisture, moisture-test method and calibration, foreign material correction where needed, rejection or acceptance, stock at opening and close | Use matched gross and tare on a calibrated receiving cart or wagon scale at handoff. A calibrated on-board grain-tank scale or mass-flow monitor may provide net wet mass if matched to actual unloads, independently checked against scale loads under representative flow and moisture, and reconciled to carryover. Take representative wet-basis samples at the unload, or validate the on-board moisture signal against calibrated sample measurements. | kg, kg/kg | Each unload and representative calibration interval | Same completed cohort as equipment records | Agreed field-edge gate and its supporting field records | Sum unique accepted net wet loads and calculate their reference-moisture mass from individual matched samples. Reconcile internal movements, pending loads and bin carryover. | Scale and sensor checks, original tickets or unadjusted exports, paired calibration loads, sampling and acceptance records |
| `cp_machine_activity` | `maize_combine_harvest` | Fuel supply and burn, aftertreatment and separate mobilization activity | Telemetry, refill and stock records, machine and vehicle logs | Machine and engine ID and vintage, grade, batch, actual blend, fuel sulfur and carbon origin, density and temperature basis, receipts, opening and closing stock, unused returns and transfers, attributed handling losses, metered engine use, engine work and time by duty, dispatched leg, aftertreatment and verified DEF dose and urea fraction | Reconcile measured fuel and stock for the actual combine, separating fuel fed and burned, unused quantities and attributable losses. Use independently checked telemetry or tared quantity and stock records. Retain actual load, idle and dispatch intervals and any relevant active control or regeneration. If a low-loader is used in mobilization, record its own applicable road activity, supply and emissions basis for each leg. | kg, L, h, kW, km | Each field job, refill, event, co-measured duty and stock cutoff | Same field and harvest cohort linked to actual operation and attributed mobilization | Combine, its fuel and reagent stores, and individually evidenced in-scope mobilization legs | per 1 kg reference flow | Meter and stock evidence, lot and sulfur and carbon documentation, working state and aftertreatment trace |
| `cp_field_disposition` | `maize_combine_harvest` | field losses and residues | paired plots, harvest logs, spill and lot-disposition records | sample areas, positions, baseline surface ears and kernels, post-pass ears and kernels, residue fractions, measured grain and residue mass and moisture, spillage, reworked or diverted grain, disposition | Use representative matched baseline and post-pass checks. Separate pre-existing losses from header loss and separator discharge. Distinguish buried or standing biomass and on-site retention from a documented removal. Include field-edge spill checks separately. | kg, ha, kg/kg | Representative field and condition strata and each abnormal event | Before and after the same harvesting window | Cut swaths, relevant uncut areas and field-edge gate | Extrapolate sample strata using their measured areas and uncertainty. Remove overlaps between post-pass and spill records. | Paired plot observations, area, sample masses and moisture, receiver and disposition records |
| `cp_air_accounting` | `maize_combine_harvest` | Matched combine tailpipe source and applicable substances | Source test, validated nonroad estimate and source reconciliation | Engine family, tier, power and age, duty and idle intervals, measured fuel burned or work, fuel lot and sulfur or carbon content, control and regeneration, exhaust scope and reported species and fraction, factor basis and version, treatment dose, supplier coverage and uncertainty | Use representative actual tailpipe evidence or a source- and duty-matched nonroad factor with checked activity and units. Reconcile fuel, sulfur partition and reagent attribution and verify the actual relevance of the recorded controls. Keep combine exhaust, third-party road activity and observed fugitive field dust distinct. | kg and factor-compatible fuel or engine-work units | Each source test, condition and matched interval | Same closed field cohort and selected mobilization scope | Identified combine tailpipe, separate vehicle paths and separately evidenced fugitive sources | per 1 kg reference flow | Test or factor provenance, controls and activity, source coverage and specific fuel, species and reagent data |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| accepted_reference_mass | accepted loads | For accepted unload i, let W_i be net wet grain mass and w_i its representative wet-basis water mass fraction. Compute D = Σ[W_i × (1 − w_i) / (1 − 0.155)]. Preserve Σ W_i separately and require 0 ≤ w_i < 1, W_i > 0 and D > 0. Use a mass-weighted moisture fraction when combining subsamples from separately weighed parts. | Unadjusted net wet load quantities and matched moisture, custody acceptance and load genealogy | D in kg at 15.5% wet-basis moisture | `sdsu-yield-monitor-2019`, `nelson-onfarm-corn-2015` |
| service_normalization | all inventory rows | Divide each attributed cohort exchange total by D to express its quantity per 1 kg reference flow. Use the ratio of cohort totals. Keep D divided by unique harvested hectares and measured diesel per hectare as contextual checks. Never multiply an acreage invoice by a regional yield to construct D. | D, unique harvested area and attributable exchange totals from the same declared cohort | Exchange per reference kg, contextual grain yield and fuel intensity | `sdsu-yield-monitor-2019`, `isu-custom-rates-2026`, `ec-pef-method-2021` |
| custody_and_loss_balance | field, combine and unload | Reconcile grain received into the combine with accepted grain, identified rejects or diversions, separation losses, spill and removed grain, and opening and closing grain stock using measured wet mass and separate dry matter when moisture differs. Use paired plot samples to estimate change in field grain loss from the pre-pass baseline and distinguish header losses before intake from separation losses after intake. Use measured kernel mass and sample moisture to scale loss observations. Keep remaining stalks, leaves and cob residue outside the shelled-grain balance. Record the uncertainty and any material unclosed difference. | Job, bin and load records, field and spill samples, dry-matter basis, disposition | Grain and stock closure, pre-existing and incremental field losses, separate residue inventory | `isu-combine-loss-2019`, `nelson-onfarm-corn-2015` |
| fuel_and_exhaust | Combine supply, actual engine consumption and mobile exhaust | Reconcile attributable receipt and opening stock with closing stock, unused returns or other transfers, actual engine burn and documented handling loss. Include actual engine use and attributable documented losses of unburned fuel from handling or stock once in supply. Keep handling loss in its actual fate ledger, separate from fuel burned. For exhaust use matched tailpipe measurements or multiply a source-appropriate factor by actual engine fuel or engine work on its basis. Apply measured or documented LHV for energy factors and the matched power, duty and aftertreatment coverage for work factors. Distinguish justified actual zero from non-detection and incomplete coverage. Use upstream-only fuel supply with separate direct exhaust or verify exact included gas and activities in any full-use background and avoid duplicate direct exhaust. Preserve the separately evidenced on-road mobilization legs under their own activity and coverage. | cp_machine_activity, cp_air_accounting, accepted_reference_mass | Assigned supply and fuel burned and kg of each independently evidenced release | ipcc-mobile-combustion-2006, epa-moves-nonroad-2021 |
| fuel_sulfur_and_carbon | combine_co, combine_so2, combine_fossil_co2, combine_biogenic_co2, combine_scr_urea_co2 | Use matched measurements or an applicable nonroad engine factor for CO. For SO2 verify sulfur by actual fuel lot and reconcile sulfur partition to gas, particulate and other supported fates before converting sulfur in the SO2 fraction by M(SO2)/M(S). A matched nonroad method may instead supply a compatible emitted SO2 result. Do not import a default sulfur value. Split fuel-derived CO2 by verified fossil and biogenic carbon and supported oxidation, without assuming the blend volume ratio is a carbon share. For SCR use measured reagent CO2 or actual solution consumed by SCR times the verified urea mass fraction and M(CO2)/M(urea) for a justified IPCC conversion. Undosed stock or spills do not contribute. Reconcile each estimate with any measured or modeled tailpipe total for the same coverage. Divide attributable masses by D. | cp_machine_activity, cp_air_accounting, fuel_and_exhaust, accepted_reference_mass | kg of pollutant by separate gas, source and confirmed carbon origin per reference flow | ipcc-mobile-combustion-2006, epa-moves-nonroad-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| instrument_trace | acceptance and denominator | Verify calibration of mass and moisture instruments over the accepted load conditions. Validate monitor totals, wet-mass setting, flow range and unload correspondence against independently weighed checks. Disclose drift, missing loads, stock and sampling uncertainty. | Calibration, paired raw instrument measurements, sample record and unload reconciliation |
| same_cohort | fields, fuel, output and losses | Use the same route, field and harvest-period identifiers for material, fuel, accepted mass, affected jobs and losses. Treat material reconciliation or coverage gaps as incomplete. Separate material differences in crop or field conditions and equipment. | Cohort register with activity, load IDs, field polygon and exception ledger |
| evidence_limits | quantities and representativeness | Document equipment, field slope, condition, crop moisture, time and geographic context, share attribution, factor applicability and material exclusions. Published agronomic trials support the measurement method. Fees, regional averages and trial yields supply no site consumption or acceptance defaults. | Field and equipment records, factor sources, calibration and coverage disclosure |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| check_scope_and_gate | applicability | Verify operator and diesel combine, customer-owned standing grain maize, actual gate and acceptance, and subdivision of any bundled post-gate or upstream work. Reject unmatched combinations and confirm retained crop ownership. | `un-cpc-3-0-86119`, `isu-custom-rates-2026` |
| check_reference_basis | moisture, accepted loads and area | Require a positive D and recalculate from accepted net wet masses and matched wet-basis moisture. Verify calibration, grain-only mass, unique load and field coverage and separately reported area. Flag billed acreage, predicted yield, discounted ticket weights or repeated monitor and scale counts used for the denominator. | `sdsu-yield-monitor-2019`, `nelson-onfarm-corn-2015`, `isu-combine-calibration-2025` |
| check_closure_and_loss | release, stock and field losses | Require measured or defensibly estimated grain losses and separate non-grain residue dispositions. Check baseline subtraction, duplicate spill records, bin carryover, rejected and recovered grain, and uncertainty. Resolve material discrepancies and missing coverage before using a complete reference record. | `isu-combine-loss-2019`, `nelson-onfarm-corn-2015` |
| check_supply_and_exhaust | Energy, equipment and emission evidence | Verify matched physical fuel supply and the independent engine-burn basis against stock and loss fates. Reconcile included road end points and actual provider coverage separately. Check CO, sulfur and SO2, engine tier, actual aftertreatment and exhaust fraction, and the fossil, biogenic and SCR carbon assignments. Require compatible flow and factor basis and preserve unknown amounts or material gaps and unsupported zeros as incomplete evidence. | epa-moves-nonroad-2021, ipcc-mobile-combustion-2006, ec-pef-method-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` after methodology and data review |
| downstream_use | Link a qualified harvest service to the matched grain maize chain using measured accepted grain and field-loss data, with cultivation and post-handoff logistics represented separately. |
| allowed_use | Comparable contract scope, crop and field limits, diesel combine and header, field-edge gate, technology and reference-moisture basis, with compatible seasonal and geographic evidence. |
| excluded_use | Whole maize life cycle, own-crop production, full crop-unit operation, separately contracted haul or drying, other crops, other harvest machinery or useful stover production. |
| required_metadata | The reference qualifiers, service contract and gate records, raw load acceptance and moisture, unique area, operating and fuel evidence, measured wet and adjusted mass, field loss and residue disposition, allocation and emissions coverage. |
| required_quality_disclosure | Instrument and sampling uncertainty, unclosed material residuals, incomplete source categories, excluded activities, material cut-offs, factor transfer rationale and site representativeness. |
| update_trigger | Change in contracted gate, crop or field conditions, harvest or unload configuration, reference basis, engine fuel or controls, shared-resource attribution or residue destination. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc-3-0-86119 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 462–463](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Harvesting and machinery with operators under 86119, distinguished from complete crop-unit operation and primary-market preparation |
| isu-custom-rates-2026 | dataset | [Iowa State University Extension and Outreach, 2026 Iowa Farm Custom Rate Survey, p. 3](https://www.extension.iastate.edu/agdm/crops/pdf/a3-10.pdf) | Commercial packaging of corn combining, full harvest, carting, hauling and drying |
| nelson-onfarm-corn-2015 | literature | [Nelson, Elmore and Lenssen, Comparing Yield Monitors with Weigh Wagons for On-farm Corn Hybrid Evaluation, 2015](https://digitalcommons.unl.edu/agronomyfacpub/841/) | On-farm strip observations comparing combine grain weights and moisture with wagon weights and handheld moisture tests |
| isu-combine-calibration-2025 | extension_guidance | [Iowa State University Extension and Outreach, The Power of Accurate Yield Data, 2025](https://crops.extension.iastate.edu/post/power-accurate-yield-data-why-combine-calibration-matters-2025) | Mass-flow and moisture calibration across operating ranges, cart-scale checks against certified weights |
| sdsu-yield-monitor-2019 | extension_guidance | [South Dakota State University Extension, Calibrating Yield Monitors, 2019, ch. 50](https://extension.sdstate.edu/sites/default/files/2019-09/S-0003-50-Corn.pdf) | 15.5% moisture comparison basis, sample moisture, net load measurements and monitor calibration |
| isu-combine-loss-2019 | extension_guidance | [Iowa State University Extension and Outreach, Verifying Combine Adjustments During Crop Harvest, 2019](https://crops.extension.iastate.edu/cropnews/2019/09/verifying-combine-adjustments-during-crop-harvest) | Pre-harvest, header and separation grain-loss sampling and interpretation |
| epa-moves-nonroad-2021 | method_factor | [US EPA, Exhaust and Crankcase Emission Factors for Nonroad Compression-Ignition Engines in MOVES3.0.2, 2021, §§ 3–9 and 11](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | Applicable nonroad technology, rated power, engine duty and controls, CO estimation, fuel sulfur and SO2 partition, and size-resolved exhaust particulate evidence. |
| ipcc-mobile-combustion-2006 | method_factor | [IPCC 2006 Guidelines, Vol. 2, Ch. 3, § 3.2.1.1, § 3.3.1 and Equation 3.3.4](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | Supports reporting combustible fuel carbon by origin, matching actual nonroad activities and separately calculating aftertreatment urea carbon where SCR is verified. |
| ec-pef-method-2021 | method_factor | [Commission Recommendation (EU) 2021/2279, Annex I, §4.5](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Process subdivision, physical attribution and treatment of multiple functions |
