---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.post-harvest-crop-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract drying and cleaning of shelled maize

## 1. Scope and Applicability

This PCR covers contract drying and mechanical cleaning of traceable lots of customer-owned, already-shelled maize for the primary food or feed market. The representative route uses a stationary direct-fired pipeline natural-gas dryer, grid-powered handling and screening, cooling, and bulk return at a single service site. Crop ownership stays with the customer. The provider delivers one service and transfers discarded residues to documented treatment. Use separate datasets for food and feed acceptance specifications and for materially different dryer, cleaning, or dust-control configurations.

Standalone drying, standalone cleaning, commercial storage, cotton ginning, other crops, and other fuels or dryer configurations are outside this route. Preparation for propagation belongs to CPC 86112. Harvesting, shelling before receipt, purchase and resale of grain, milling, and manufacture of food or feed remain outside this PCR. These limits define a specific route within the wider CPC subclass (`un-cpc-3-0-86111`, `codex-cxc-51-cereals`, `epa-ap42-grain-elevators`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.post-harvest-crop-services |
| classification_refs | CPC 3.0 86111, narrower service route within Post-harvest crop services |
| covered_products | Contract drying and mechanical cleaning service for customer-owned shelled maize for food or feed |
| excluded_products | Propagation seed conditioning, cotton ginning, other crops, other fuel or dryer configurations, standalone drying or cleaning, storage, growing and harvesting, shelling, grain resale, milling, manufactured food or feed |
| representative_product | Bulk maize drying and cleaning service at the provider's dispatch gate |
| production_route | Receive and weigh shelled wet maize, dry in a direct-fired pipeline natural-gas dryer, cool, mechanically screen, inspect and release in bulk |
| market_state | Contract service completed upon acceptance of conforming bulk grain for return to the customer or its designated recipient |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Contract drying and mechanical cleaning service for a customer's shelled maize for food or feed |
| How much | Treatment associated with 1 kg net accepted conditioned maize as dispatched, at measured dispatch moisture |
| How well | Meets the declared customer acceptance specification for intended use, wet-basis moisture, broken corn and foreign material, and any applicable lot release criteria |
| How long or cycle | One completed intake-to-dispatch service cycle, including any rework necessary for acceptance |
| reference_flow_link | maize_conditioning_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract drying and mechanical cleaning service for shelled maize |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Customer ownership and service contract; maize form and food or feed end use; facility, season and reporting interval; intake and dispatch gates; lot traceability; measured intake and dispatch wet-basis moisture; contracted moisture and broken corn and foreign material limits and test methods; lot acceptance decision and any additional release criteria; natural-gas dryer and dust-control configuration; handling of rejected maize and residues |

Record the qualifiers in foreground dataset metadata or linked lot records. The mass counts the quantity of accepted maize serviced. The reference flow identifies the service, while the maize remains a customer material transfer.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_dispatch_basis | service reference and all inventory amounts | Net mass of accepted conditioned maize served | kg | Normalize completed campaign totals to measured conforming dispatch net mass at actual dispatch moisture. Exclude tare, rejects, captured residues, and invoiced or moisture-standardized mass from the denominator. |
| wet_basis_fraction | lot and side-stream balances | Water per mass of sampled material | kg/kg | Use wet-basis water mass fraction, with a wet-basis percentage divided by 100. The sample basis must represent the weighed stream, including material measured as part of that stream. Use separate masses and moisture measurements when grain and foreign material are tested separately. |
| fuel_energy_basis | pipeline natural gas | Fuel energy on a lower heating value basis | MJ | Preserve metered quantity, reference temperature and pressure for measured volume, and the supplier heating-value basis. Convert with documented supplier data and record any conversion from higher to lower heating value. |
| electricity_basis | grid electricity | Metered electrical energy | kWh | Record purchased electricity in kWh and gas in MJ as separate exchanges. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer-owned shelled maize accepted at the provider's receiving gate, with lot and ownership records, net weigh-in and representative wet-basis moisture |
| starting_condition_role | Customer material transfer recorded for physical reconciliation and linked to the customer's grain inventory |
| product_classification_scope | CPC 3.0 86111, contract primary-market conditioning of shelled maize using the specified route |
| recursive_input_rule | Link grid electricity, gas supply and applicable waste treatment to suitable datasets. Link upstream crop and third-party grain transport in the customer product system. |
| upstream_dataset_requirement | In an integrated grain study retain upstream crop and transport burdens once at the quantity physically fed to conditioning, including grain lost during service. Use utility supply datasets ending before on-site use. |
| disclosure | Disclose service-only gate, custody and handoff records, matched quality and moisture basis, utility supply, direct emissions, treatment destinations, study cut-offs and coverage. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| gate_to_gate | contracted service | Include lot receipt and sampling, on-site unloading, wet buffer and any short-term aeration needed for conditioning, dryer warm-up and operation, cooling, screening and dust control, rework, lot release and bulk load-out. End at the provider's accepted dispatch gate. Exclude separate commercial storage, road transport on either side of the gate, and downstream transformation. | `codex-cxc-51-cereals`, `epa-ap42-grain-elevators` |
| customer_custody | intake and dispatch grain | Keep measured intake and conditioned return as two custody transfers of the same customer lot. The standalone service includes provider operations and their supporting inputs. Where native inventory links would import crop burdens through custody rows, retain the transfers in the lot balance and link upstream grain only in the customer's integrated study. | `un-cpc-3-0-86111`, `ec-pef-method-2021` |
| operational_emissions | dryer, screens and handling | Include on-site combustion, grain-derived evaporated moisture, and escaped dust. Track captured dust as transferred waste. Reconcile grain particulate by release point and size definition to avoid overlap between dust-control records and air releases. Include any additionally applicable material exchange as its own flow and justify any capital or minor operating cut-off. | `epa-ap42-grain-elevators`, `epa-ap42-natural-gas`, `ec-pef-method-2021` |
| quality_release | accepted service output | Document lot identity and acceptance against the contracted food or feed specification and applicable release requirements. Record the sampling and test methods at intake and dispatch. Use the recorded limits for each market and lot to establish accepted mass. | `codex-cxc-51-cereals`, `usda-fgis-corn-grading` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| maize_conditioning | Contract maize conditioning | required | Combined drying and mechanical screening at the declared site | Receipt, warm-up, drying, cooling, screening, dust control and bulk dispatch recorded separately when assigning activity, with one service output | `maize_conditioning_service` per 1 kg accepted conditioned maize served |

### Process: Contract maize conditioning (`maize_conditioning`)

#### Inputs

##### Product flows

###### Intake moisture and customer material (`maize_wet_intake`)

Accepted wet grain enters the provider's custody for treatment and remains the customer's property.

- Selected flow: Customer-owned wet shelled maize
- Flow property / unit: Mass / kg
- Amount rule: Net mass weighed at receiving for the accepted service cohort. Retain the intake moisture and lot custody record.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `un-cpc-3-0-86111`, `usda-fgis-corn-grading`

###### Purchased electricity (`grid_electricity`)

Electricity supplies the site's motors, fans and controls.

- Selected flow: Grid electricity at the service site
- Flow property / unit: Energy / kWh
- Amount rule: Metered and attributable electricity from handling, drying fans, cooling, screening, dust collection and load-out, including closure of shared meters.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-grain-elevators`, `ec-pef-method-2021`

###### Dryer fuel (`pipeline_natural_gas`)

Pipeline gas feeds the dryer burner inside the service boundary.

- Selected flow: Pipeline natural gas at the dryer
- Flow property / unit: Energy / MJ
- Amount rule: Dryer gas consumption on a lower heating value basis, including attributed preheat and service-related restarts.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-natural-gas`, `ec-pef-method-2021`

#### Outputs

##### Product flows

###### Completed contract service (`maize_conditioning_service`)

The provider delivers a completed service when the lot passes release and leaves the dispatch gate.

- Selected flow: Contract drying and mechanical cleaning service for shelled maize
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Generic (`generic`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `un-cpc-3-0-86111`, `usda-fgis-corn-grading`

###### Conforming customer material returned (`maize_conditioned_return`)

Custody of the conditioned grain returns to the client or its nominated receiver at bulk dispatch.

- Selected flow: Customer-owned dried and mechanically cleaned shelled maize
- Flow property / unit: Mass / kg
- Amount rule: Record actual custody transfer at the accepted bulk dispatch weight and measured moisture. This physical mass also measures the amount of service delivered.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `un-cpc-3-0-86111`, `codex-cxc-51-cereals`, `usda-fgis-corn-grading`

##### Waste flows

###### Discarded screening fraction (`maize_screenings`)

Screening separates a physically distinct fraction for disposal in this route.

- Selected flow: Discarded maize screenings
- Flow property / unit: Mass / kg
- Amount rule: Net weight of the screening fraction transferred to documented waste treatment. Retain moisture evidence for the balance.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `codex-cxc-51-cereals`, `epa-ap42-grain-elevators`

###### Collected grain dust (`maize_collected_dust`)

Dust retained by filtration or collection exits the process through a waste transfer.

- Selected flow: Captured maize grain dust for treatment
- Flow property / unit: Mass / kg
- Amount rule: Net mass collected by dust control and sent to treatment. Account for dust merged into screenings at disposition only once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-grain-elevators`, `ec-pef-method-2021`

###### Discarded off-spec grain (`maize_rejected_grain`)

Grain that fails the acceptance criteria and is discarded exits through the waste gate.

- Selected flow: Rejected shelled maize for treatment
- Flow property / unit: Mass / kg
- Amount rule: When an in-process lot is rejected and discarded, retain net mass, moisture and treatment transfer. Reworked grain only crosses the gate when dispatched.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `codex-cxc-51-cereals`, `usda-fgis-corn-grading`, `ec-pef-method-2021`

##### Elementary flows

###### Grain water removed (`maize_evaporated_water`)

Water removed from grain leaves the dryer as vapour in the exhaust stream.

- Selected flow: Water vapour from maize drying, to air
- Flow property / unit: Mass / kg
- Amount rule: Estimate grain water transferred to exhaust from the lot water balance. Exclude incoming air humidity and combustion-generated water from this exchange.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `nch-61-maize-shrink`

###### Escaped grain particulate (`maize_fugitive_particulate`)

Use for evidenced fugitive grain particles that reach outdoor air during the in-scope handling, cleaning, cooling, drying or bulk dispatch. Map actual escape points. Count ducted grain particulate through its separate measured route and leave captured material on its actual stock or waste account.

- Selected flow: Fugitive maize grain particulate matter to air
- Flow property / unit: Mass / kg
- Amount rule: Use the attributable fraction that escapes at independently identified outdoor fugitive points. If using size fractions, model only mutually exclusive fractions.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: External source (`external_source`)
- Sources: `epa-ap42-grain-elevators`

###### Fossil carbon dioxide (`dryer_fossil_carbon_dioxide`)

The dryer burner releases fossil carbon dioxide from fuel combustion.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg (Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66`)
- Amount rule: Use direct burner emissions or derive the released mass using attributable fuel on the matching basis and documented combustion carbon data.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: External source (`external_source`)
- Collection protocol: `cp_air_release`
- Sources: `epa-ap42-natural-gas`

###### Fossil methane (`dryer_fossil_methane`)

Unoxidized methane released at the burner forms a separate air exchange.

- Selected flow: methane (fossil) `08a91e70-3ddc-11dd-9610-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg (Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66`)
- Amount rule: Use a compatible direct measurement or a documented burner and fuel-specific factor.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: External source (`external_source`)
- Collection protocol: `cp_air_release`
- Sources: `epa-ap42-natural-gas`

###### Nitrous oxide (`dryer_nitrous_oxide`)

Nitrous oxide released by the burner forms a separate greenhouse-gas exchange.

- Selected flow: nitrous oxide `08a91e70-3ddc-11dd-94c3-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg (Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66`)
- Amount rule: Use a compatible direct measurement or a documented factor matched to burner operation and control configuration.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: External source (`external_source`)
- Collection protocol: `cp_air_release`
- Sources: `epa-ap42-natural-gas`

###### Nitrogen oxides (`dryer_nitrogen_oxides`)

Record burner nitrogen oxides in the same equivalent basis as the selected elementary flow.

- Selected flow: Nitrogen oxides as nitrogen dioxide equivalent, to air
- Flow property / unit: Mass / kg
- Amount rule: Use direct burner results or a justified factor for the burner and its controls, retaining the nitrogen dioxide equivalent basis.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: External source (`external_source`)
- Sources: `epa-ap42-natural-gas`

###### Carbon monoxide (`dryer_carbon_monoxide`)

Carbon monoxide is a separate burner exhaust species.

- Selected flow: carbon monoxide (fossil) `08a91e70-3ddc-11dd-924e-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg (Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66`)
- Amount rule: Use direct burner results or a justified factor for fossil fuel combustion under representative conditions. Exclude carbon monoxide from other sources from this fossil exchange.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: External source (`external_source`)
- Collection protocol: `cp_air_release`
- Sources: `epa-ap42-natural-gas`

###### Sulfur dioxide (`dryer_sulfur_dioxide`)

Sulfur in the burner fuel can give rise to sulfur dioxide in the exhaust.

- Selected flow: sulfur dioxide `fe0acd60-3ddc-11dd-ac48-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg (Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66`)
- Amount rule: Use direct results or a justified factor consistent with the measured or specified sulfur content of supplied gas.
- Value mode: Modelled estimate (`modelled_estimate`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: External source (`external_source`)
- Collection protocol: `cp_air_release`
- Sources: `epa-ap42-natural-gas`

###### Ducted maize grain particulate to air (`maize_ducted_particulate`)

Use only for the filterable grain-origin fraction attributable to an actual external duct or dryer outlet after any installed capture and control. Identify the source and tested fraction. Where mixed with combustion particulate, use a supported source-resolved grain fraction. Captured solids stay on their recorded stock or waste fate.

- Selected flow: Ducted maize grain particulate to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_air_release`
- Sources: epa-ap42-grain-elevators, us-epa-method-5

###### Filterable particulate from dryer fuel combustion to air (`dryer_burner_filterable_pm`)

Use only for a supported, separately identifiable filterable combustion particulate fraction actually released by the direct-fired dryer. Quantify the attributed burner fraction at the atmospheric crossing. Exclude grain solids, condensable particulate and captured mass from this row.

- Selected flow: Filterable particulate from dryer fuel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_air_release`
- Sources: epa-ap42-natural-gas, us-epa-method-5

###### Condensable particulate from dryer fuel combustion to air (`dryer_burner_condensable_pm`)

Use only where the condensable particulate release has been determined for the actual source under a compatible method and is separably attributable to fuel combustion. Keep it distinct from filterable particles, condensed moisture and any separately quantified organic species with overlapping coverage.

- Selected flow: Condensable particulate from dryer fuel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_air_release`
- Sources: epa-ap42-natural-gas, us-epa-method-202

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| direct_assignment | utilities, operation and rework | Subdivide and assign lot or line records first. Include attributable warm-up, downtime needed to complete service, and rework. Include consumed resources and discarded outputs from failed in-scope runs in the campaign total even when those runs contribute no accepted mass. | `ec-pef-method-2021` |
| shared_meter | unresolved shared utility totals | Use a physically supported driver for each load within its meter interval. For the same dryer configuration under comparable conditions, use documented effective drying duty based on grain water removed for operating heat. Assign warm-up or idle energy by recorded dryer time and load. Use motor power times working time for shared electric loads, or handled mass only with evidence of comparable load and operating intensity. Reconcile all assigned and excluded loads to each meter total. Hold the result for review if a material shared load has no defensible driver. | `ec-pef-method-2021`, `nch-61-maize-shrink` |
| single_service | customer grain and waste destinations | Assign the included burdens to the service and retain custody and waste balances. Customer grain return retains the customer's material function. Document actual treatment burdens with no avoided-product credits in this service dataset. If the provider or customer intentionally supplies a marketable residue or uses it as a useful feed output, stop applying this single-output route to that campaign and establish the multifunctionality treatment separately. | `un-cpc-3-0-86111`, `ec-pef-method-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

These protocols collect physical events and operational evidence. Assignment to native flow datasets requires verified flow identities and compatible quantity bases.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_lot_custody` | `maize_conditioning` | process cohort and release data | scale tickets, custody log, sampling and lab records | lot_id, job_id, owner, intended use, timestamp, gross and tare, test method, intake and dispatch moisture, broken corn and foreign material results and thresholds, acceptance, rerun identifiers, inventory reconciliation | Match receipt and bulk load-out to a single customer lot, using calibrated net weighing and representative wet-basis moisture sampling. Record moisture and impurity sample definitions and release acceptance. Link rework to the first receipt. | kg, kg/kg | Each delivery and dispatch or disposal, with any rework linked | Ongoing over the whole declared service season or complete declared campaign | Same site and equipment route | Sum unique accepted dispatch net weights from closed jobs to obtain the reference denominator. Reconcile corresponding intake and all dispositions. | Signed job and acceptance record, scale and moisture calibration, sample and test documentation |
| `cp_utility_reconciliation` | `maize_conditioning` | operational and meter evidence | meter exports, supplier records, dryer log and equipment load record | meter identifier, interval, readings, fuel basis, heating value and conditions, voltage and grid region, dryer and motor operating periods and loads, starts, downtime, work order, other users | Submeter when possible and align meter intervals with work orders. Reconcile shared loads and meter totals with supplier bills and disclose residuals and exclusions. | kWh, MJ, volume at stated conditions, h, kW | Meter intervals and each service run; reconcile each billing interval | Same interval as the closed job cohort, with justified reconciliation for crossing intervals | Eligible equipment and all users of shared meters | Sum and attribute same-cohort quantities, then normalize per 1 kg reference flow. | Meter calibration, supplier bills and factors, driver justification and reconciliation |
| `cp_material_disposition` | `maize_conditioning` | material balance evidence | waste transfer notes, collector and screening records, reject log | lot and disposition identifier, separate quantity, moisture or justified estimate, weighed residues, collector assignment, stock status, event date, treatment destination | Weigh separate residue streams, trace any merged streams to one final transfer, document spills and rejects, and resolve rework or hold inventory before closing the cohort. | kg, kg/kg | Each physical transfer and stock close | Same full campaign | Receipt, drying, screening, dust collection and load-out areas | Sum net losses and dispositions by distinct pathway over the same closed cohort and normalize per 1 kg reference flow. | Scale records, moisture basis, transfer receipts, stock reconciliation |
| `cp_air_release` | `maize_conditioning` | Actual grain, burner and combined release paths | Equipment and gas-path diagram, firing and grain-handling logs, source tests and control records | Facility and lot, direct-fired configuration and equipment ID, fuel grade and actual firing activity and basis, dry and wet gas conditions, duct or fugitive location, control and bypass state, compound identity, filterable or condensable fraction and size basis, measured concentration and discharge volume or mass, test interval, detection limit, factor revision and captured quantity | Verify the burner heats drying air directly and map grain, combustion and combined ducts or fugitive paths to their actual exterior exit. Use suitable source measurements and keep capture records. Use only a documented representative equipment and control factor where justified. Logs distinguish startup, restart, failed runs and ordinary load for the matched campaign. | kg, MJ, m3 of gas and h as recorded | Per source, matched operating interval and test | Same declared campaign with applicable startup, normal, rework and failure intervals | Actual dryer, grain handling, control and environmental crossing points | per 1 kg reference flow | Source test, method fraction and species, representative equipment and operating state, calibrated basis and control evidence, coverage and non-detects |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| dispatch_denominator | maize_conditioning_service | D = sum of net accepted dispatch weights for unique, closed lots on the declared route. D must be positive. Keep failed in-scope runs in the matched numerators and count an accepted quantity only at final dispatch. Treat a wholly failed campaign with no accepted dispatch as ineligible for normalization. | Weigh-out and release records, tare, lot genealogy | D in kg | `usda-fgis-corn-grading`, `ec-pef-method-2021` |
| grain_components | intake, return and solids leaving the site | For each matched stream s, dry matter = m_s × (1 − w_s) and water = m_s × w_s, where m_s is net as-weighed mass and w_s is its wet-basis water mass fraction. Use the sum of each stream's component masses for composites. | Same-stream masses, water mass fractions, lot membership | kg dry matter and kg water by stream | `nch-61-maize-shrink`, `usda-fgis-corn-grading` |
| dry_and_water_closure | completed lot and campaign | From the input dry matter subtract dry matter in accepted dispatch, discarded grain, screenings, collected dust and other documented grain-derived solid outputs, including verified nonoverlapping ducted and fugitive grain particles. Exclude combustion particulate and any unattributed fraction of combined exhaust. Compare this residual to the declared uncertainty of weighing, moisture and dust estimates. Estimate grain water removed as input water minus water in all corresponding material outputs and corroborate against drying-stage measurements or operational drying evidence. Use completed jobs with no unmatched grain stock, or resolve stock and its water and dry matter before including the jobs. Keep combustion water and inlet air humidity outside grain water removal. | Receipt, release, waste and dust records, stock and dryer evidence | Grain dry-matter residual, grain-derived water to air, water-balance uncertainty in kg | `nch-61-maize-shrink`, `epa-ap42-grain-elevators` |
| emission_basis | Grain and direct-fired burner releases | Use actual emitted mass or, for a matched interval, multiply measured concentration in mg/m3 by the actual discharged volume in m3 at the same conditions and multiply by 10^-6 for kg. For a justified matched factor use actual grain handling or fired-fuel activity for its own basis and apply control only when not already represented. Preserve fuel volume and calorific bases. Quantify each separately identified organic compound only with suitable actual outlet or fugitive measurement. Retain a measured mixed dryer total as evidence where grain and combustion shares are unresolved. Keep filterable and condensable fractions distinct and retain overlapping total or constituent observations without adding them twice. Use only attributable grain-origin particles in dry-matter closure. Use one representative electricity supply for the metered coverage. Link upstream fuel and attributable combustion once and reconcile any gas-use background already representing that combustion. | cp_air_release, cp_utility_reconciliation, cp_material_disposition, dispatch_denominator | Assigned dryer gas and particulate masses by species and fraction before normalization | epa-ap42-grain-elevators, epa-ap42-natural-gas, us-epa-method-5, us-epa-method-202, us-epa-method-18 |
| service_normalization | all inventory rows | Divide each applicable, attributed campaign total by D. Calculate a ratio of totals across matched lots. Preserve split cohorts with different quality specifications or material site configurations. Report kg of water removed per reference kg as supplementary context with intake and dispatch moisture and appropriate uncertainty. | D and inventory totals from the same closed cohort | Exchanges per 1 kg reference flow and contextual moisture duty | `nch-61-maize-shrink`, `ec-pef-method-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| custody_and_release | receipt, lot and dispatch | Demonstrate retained customer ownership and an unbroken lot chain. Track incompatible or mixed lots separately and apply a documented subdivision before including any shared batch. | Contract or job order, scale tickets, lot or split log, acceptance |
| balance_uncertainty | moisture and mass | Carry calibrated instrument accuracy and sampling uncertainty through wet mass, dry matter and lost water. Document particle estimates and assumptions for small side-stream moisture. Investigate negative water removed, outlying dry-matter residuals, and unexplained unclosed stocks before using the dataset. | Calibration, sample methods, residue records, balance with uncertainty and corrective evidence |
| campaign_coverage | site and declared reporting window | Cover a complete campaign for the declared route and show whether inlet moisture, weather, throughput, rework and capture controls represent the intended reuse. Document the effects of partial meter and release coverage. | Cohort and source coverage, utility and operating logs, emission data quality and uncertainty |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| check_service_identity | applicability and flow | Confirm the reference is the contracted primary-market maize conditioning service measured by net accepted dispatch mass, and demonstrate equivalent custody transfers with the same lot records at both gates. Mark studies for other crops, seed propagation, different dryer routes, or useful residue production outside this route. | `un-cpc-3-0-86111`, `codex-cxc-51-cereals` |
| check_acceptance | release and denominator | Require representative moisture and cleanliness tests and recorded approval under the declared specification. Verify that only conforming net dispatch mass contributes to the denominator and that internal rework never contributes a second time. | `codex-cxc-51-cereals`, `usda-fgis-corn-grading` |
| check_balance | grain material and outputs | Require matching intake, dispatch, waste and emitted grain material, and declared uncertainty for wet and dry balance evidence. Hold the record for review if material residuals exceed the justified tolerance, water removal is unexplained, or an affected lot remains open. Posted shrink coefficients and invoice discounts cannot close the balance. | `nch-61-maize-shrink`, `epa-ap42-grain-elevators` |
| check_utility_coverage | gas and electricity | Verify activity periods, physical attribution, site and energy units. Confirm the recorded heating-value and volume bases match any gas conversion or factor. Resolve unexplained material gaps before release. | `epa-ap42-natural-gas`, `ec-pef-method-2021` |
| check_emissions_and_treatment | Elementary and waste outputs | Verify actual direct firing, source and operating coverage, grain versus combustion contribution, ducted and fugitive paths, control and destination. Require a test or applicable basis for each measured particulate fraction and independent chemistry and mass evidence for each reported organic species. Boiler, grain processing or other configuration factors cannot transfer without evidence. Mark unresolved mixed release, unknown material species and any incomplete after-control or captured fate evidence explicitly. Require compatible native identity before linking a measured quantity. | epa-ap42-grain-elevators, epa-ap42-natural-gas, us-epa-method-5, us-epa-method-202, us-epa-method-18 |
| check_external_links | composition with customer crop study | Confirm upstream crop and off-site logistics are linked once in the customer model on the measured intake basis. Include the direct burner emission and the upstream gas supply only at their respective boundaries. | `un-cpc-3-0-86111`, `ec-pef-method-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` after methodology and data review |
| downstream_use | Attach the qualified single-site service process to an equivalent customer maize conditioning step and retain measured custody and yield information when constructing the grain product system. |
| allowed_use | Same crop, contract function, quality and declared moisture duty, dryer fuel and technology, utility geography, campaign coverage and residue disposition. |
| excluded_use | Whole maize life cycle or grain product dataset, propagation seed, crop production, commercial storage, other conditioning routes, or campaigns generating a marketable co-product. |
| required_metadata | Service contract and ownership, acceptance limits and methods, measured intake and dispatch moisture and lot quantities, dryer controls, utility and emission bases, treatment destinations, site, reference campaign and allocation. |
| required_quality_disclosure | Custody coverage, accepted quantity and mass-balance residuals, sample and meter uncertainty, shared-load drivers, material exclusions, proxy and factor applicability, representativeness, and unresolved identity and quantity gaps. |
| update_trigger | Change in service contract boundary, crop grade or acceptance specification, heating technology or gas basis, electricity geography, emission control, shared-resource attribution or residue disposition. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `un-cpc-3-0-86111` | Official guidance (`official_guidance`) | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, subclasses 86111 and 86112, https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Primary-market preparation and adjacent propagation-seed scope |
| `codex-cxc-51-cereals` | Standard (`standard`) | Codex Alimentarius Commission, Code of Practice for the Prevention and Reduction of Mycotoxin Contamination in Cereals, CXC 51-2003, revised 2016 and amended 2017, paragraphs 28–37, https://www.fao.org/fao-who-codexalimentarius/sh-proxy/en/?lnk=1&url=https%3A%2F%2Fworkspace.fao.org%2Fsites%2Fcodex%2FStandards%2FCXC+51-2003%2FCXC_051e.pdf | Drying, cleaning, moisture and handling context, with no default contractual thresholds |
| `usda-fgis-corn-grading` | Official guidance (`official_guidance`) | USDA Agricultural Marketing Service, Grain Inspection Handbook, Book II, Chapter 4, Corn, 1 October 2020, https://www.ams.usda.gov/sites/default/files/media/Book2.pdf | Documenting sample basis, moisture, broken corn and foreign material, and lot quality, using a named method suited to the study |
| `nch-61-maize-shrink` | Extension guidance (`extension_guidance`) | National Corn Handbook NCH-61, Calculating Grain Weight Shrinkage in Corn Due to Mechanical Drying, Purdue University Cooperative Extension, https://www.extension.purdue.edu/extmedia/nch/nch-61.html | Distinction between grain water and solids, and between physical measurement and commercial shrink |
| `epa-ap42-grain-elevators` | Official guidance (`official_guidance`) | US EPA, AP-42 §9.9.1 Grain Elevators and Processes, May 2003, sections 9.9.1.1–9.9.1.3 and Table 9.9.1-1, https://www.epa.gov/sites/default/files/2020-10/documents/c9s0909-1.pdf | Grain receiving, handling, drying, cleaning and particulate source and control context |
| `epa-ap42-natural-gas` | Official guidance (`official_guidance`) | US EPA, AP-42 §1.4 Natural Gas Combustion, 1998 with October 2026 corrections, https://gaftp.epa.gov/ap42/ch01/s04/final/c1s4_10_2026.pdf | Combustion species and factor applicability checks, with no general boiler factor assigned to this dryer route |
| us-epa-method-5 | official_guidance | [US EPA, Method 5, §§1–2, filterable PM](https://www.epa.gov/sites/default/files/2021-05/documents/method_5_-_2020_12_07_0.pdf) | Example of filterable particulate measurement for an appropriate stationary outlet. Source assignment and size-class identity require separate evidence. |
| us-epa-method-202 | official_guidance | [US EPA, Method 202, §§1–2, condensable PM](https://www.epa.gov/sites/default/files/2017-08/documents/method_202.pdf) | Distinguishes condensable from filterable material and requires an applicable sampling basis. Document actual dryer moisture conditions and method suitability. |
| us-epa-method-18 | official_guidance | [US EPA, Method 18, §§1–2, gaseous organic compounds](https://www.epa.gov/system/files/documents/2025-04/m-18-04012025_0.pdf) | Example of compound-specific stationary outlet testing where the analyte, matrix and method limits are compatible. |
| `ec-pef-method-2021` | Official guidance (`official_guidance`) | European Commission, Recommendation (EU) 2021/2279, Annex I §4.5, https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng | Background overlap, process subdivision, physical allocation and data-quality principles |
