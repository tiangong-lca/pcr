---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.overall-economic-and-social-planning-and-statistical-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Official monthly household labour-force statistics release

## 1. Scope and Applicability

This PCR covers production and first public dissemination of the core monthly household labour-force statistics package by a government statistical office acting under its official mandate. It applies to recontacted sample designs with telephone, electronic and any required field collection. Distinguish the statistical reference week or period from the actual work window used to collect resource data.

The Statistics Canada Labour Force Survey illustrates a rotating household sample, mixed-mode capture and secure processing. Its November 2025 release in The Daily is an observed publication event. Neither source supplies inventory quantities for a data package.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.overall-economic-and-social-planning-and-statistical-services |
| classification_refs | CPC 3.0 91113, narrower correspondence for official monthly household labour-force statistics |
| covered_products | Core electronic official statistics from a recurring household labour-force sample, including first public release of validated employment, unemployment and participation estimates |
| excluded_products | Commissioned market research or opinion polling, labour inspection or employment-program administration, fiscal administration, censuses, registers supplied independently, standalone supplements, printed dissemination and multi-year analytical publications |
| representative_product | One approved package first published on the official digital publication channel for one declared statistical reference period in a monthly program |
| production_route | Prepare the sample wave, collect and securely transfer survey contacts, code and edit, impute, weight, estimate and check, then stage and publish the approved aggregate package |
| market_state | Non-market statistical service made publicly accessible by the releasing authority |

The frozen CPC explanatory notes place statistical-office operations in 91113. Regulation or operation of labour programmes belongs elsewhere, as does commissioned market research. The geographic detail and sectors represented in the estimates describe the statistics. They do not change the service being delivered.

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Produce and first publish the core official household labour-force statistics for the declared jurisdiction and population |
| How much | One complete monthly release package, counting the release key once |
| How well | The authority’s declared quality, confidentiality and publication criteria are met, with required employment, unemployment and participation outputs available at the declared geographic resolution |
| How long or cycle | Actual assigned preparation, fieldwork, processing and release window through first public availability. Declare the separate statistical reference week or period. |
| reference_flow_link | `official_release` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First official monthly household labour-force statistics release |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | authority and statistical program; reference month and week or period; target universe and exclusions; released geographic resolution; sampling and rotation design; contact attempts and usable response counts by mode; weighting and adjustment methods; quality and disclosure criteria and clearance; unique first-release identifier plus timestamp and artifact set; operating sites and collection window; hosting and provider coverage |

Declare all qualifiers in the foreground dataset. One item is the first-release package for a unique authority, survey series, declared statistical period and geographic coverage. Never count attached indicators, separate download formats, delivery channels, translations, corrections or internal drafts as additional items. The official publisher’s aggregation package must meet its declared quality and confidentiality criteria.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| release_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count the first official public release satisfying cp_release once for each eligible release key. The statistic’s reference period differs from the foreground work dates. |
| same_support | all applicable inventory rows | Preserve exchange property | As declared per row | Use total assigned physical activity per reference flow. Standard electricity is collected in kWh. Retain numerator units and convert only to a compatible linked inventory with documented unit factors. A fully delineated release count of one requires no additional scaling. |
| no_response_denominator | all applicable inventory rows | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Contact attempts, completed households, sample weights, indicator counts, published files and recipient views are useful descriptors but do not replace the eligible package count. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Assigned statistical wave with existing survey frame and instrument, repeating or newly designed for the release. Include the release’s attributable design, refresh and maintenance. |
| starting_condition_role | foreground_start |
| product_classification_scope | Government household labour-force statistical release service. Technical suppliers can perform distinct components under the releasing authority’s declared boundary. |
| recursive_input_rule | Treat existing frame, method and prior-estimate production once. Include the current release’s processing, retrieval and updates, then link applicable upstream contributions only where needed and supported. Never pull the entire earlier monthly release into each later month. |
| upstream_dataset_requirement | Link region-specific electricity and water supply, carrier and hosted inventories, actual fuel, durable asset production, treatment and other incurred inputs with matched units and provider coverage. |
| disclosure | Declare field route and geography, work locations and intervals, first-public gate, statistical eligibility, coverage of provider and respondent resources, upstream gaps and exclusions. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_statistical_gate | release scope | Include attributable frame work, contact attempts, interviews, coding, editing, imputation, survey weighting, any release-specific seasonal adjustment, estimation, quality and disclosure controls, and first digital publication. Include retries and pre-gate storage, network availability checks and deployment. Exclude post-gate audience use, routine long-term archives, separately commissioned standalone products and subsequent revision issues. | statcan-lfs-method, statcan-lfs-nov-2025 |
| b_coverage | collection and production | Include provider and remote working activity attributable to the release. Track resource use of respondent devices or survey-induced respondent travel when present and material, as a separate attributable demand with timing and scope evidence. Exclude ordinary residential use, commuting unrelated to fieldwork, labour hours as inventory exchanges, and public uptake after the gate. | statcan-lfs-method, ec-pef-2021 |
| b_modes | contact attempts and materials | Retain all release-attributable attempts, including inconclusive calls, cancelled or unsuccessful field stops with actual travel, repeated contacts and spent invitation stock. Record which mode actually drove resources. Nonresponse adjustment and sample weights concern statistics and do not erase work performed. | statcan-lfs-method |
| b_actual | physical completeness | Screen fuel, grid electricity, district heat, cooling water, sanitation water, consumables, device and facility infrastructure, direct exhaust and refrigerant losses, and actual waste treatment. Add each omitted but present exchange as its own row by actual material or species and destination. Separate fossil from biogenic emissions. Supplier process coverage and direct emissions must reconcile without overlap. Document evidence for absence, justified cut-off or unresolved material coverage. | ec-pef-2021, eu-dc-2024 |

## 6. Process Inventory Structure

Bind inventory rows to the stated release key. Put each market input, treatment stream and species in its own correctly typed row. Do not infer that optional named materials occur. Document any necessary additional elementary flow, including pollutant and receiving compartment, from measured or matched factor evidence. Initial staging is included through first verified public access.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare | Update the sample frame and prepare the collection wave | required | Actual frame selection, instrument updates, testing and interviewer preparation for the release | foreground_production | per reference flow |
| collect | Run telephone and online collection and coordinate field follow-up | required | Declare modes and assign invitation, follow-up and interview work to the release | foreground_production | per reference flow |
| field | Travel for survey field visits | conditional | Survey-induced travel or contracted fieldwork occurred, including unsuccessful visits | foreground_production | per reference flow |
| process | Process, weight and clear the statistical release | required | Edit and impute responses, produce weights and estimates, review quality and confidentiality | foreground_production | per reference flow |
| publish | Stage and first publish the official digital release | required | Stage, verify public access on first publication and close the release ledger | foreground_production | per reference flow |
| support | Provide office and equipment support | required | Identify releasing organisation assets and unassigned shared facility services used by the release | foreground_production | per reference flow |

### Process: Update the sample frame and prepare the collection wave (`prepare`)

#### Inputs

##### Product flows

###### Grid electricity (`frame_electricity`)

Meter or attribute workstation and equipment use for frame refresh, sample draw, instrument testing and rehearsal. Keep production endpoints and hosted jobs separately identified.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from `cp_endpoint`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_endpoint`
- Sources: `statcan-lfs-method`
- Range: Provisional endpoint-mode energy screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: .02
  - Upper: .16
  - Unit: kWh/h
  - Basis: Per active device-hour for one frame-preparation workstation with one display. The screen assumes 20–160 W for workstation and display. Multiply by observed hours of each device and replace with matched plug measurements or calibrated mode readings. Treat room HVAC, charging counted at another meter and standby separately.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


### Process: Run telephone and online collection and coordinate field follow-up (`collect`)

#### Inputs

##### Product flows

###### Grid electricity (`collection_electricity`)

Meter interview and survey-help workstations, home interviewer equipment and field laptop charging where attributable. Separate measured incremental respondent equipment electricity when material to the declared online route. Exclude ordinary household baseload.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from `cp_endpoint`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_endpoint`
- Sources: `statcan-lfs-method`
- Range: Provisional endpoint-mode energy screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: .01
  - Upper: .08
  - Unit: kWh/h
  - Basis: Per active device-hour for one notebook endpoint for active interview or helpdesk use. The screen assumes 10–80 W at the plug with any display and docking outside the screen tracked separately. Multiply by observed hours of each device and replace with matched plug measurements or calibrated mode readings. Treat room HVAC, charging counted at another meter and standby separately.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Telephone voice connection service (`telephone_connection`)

Include survey calls to sampled households and call-related attempts when the network served them. Use the carrier boundary and elapsed connected time to link the network inventory. Record time used by intermediary systems where it drives the supplier inventory.

- Selected flow: Telephone voice connection service
- Flow property / unit: Time / min
- Amount rule: Attributable quantity per reference flow from `cp_access`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_access`
- Sources: `statcan-lfs-method`

###### Internet data transmission service (`survey_data_connection`)

Include attributable transfer through the electronic questionnaire and encrypted submission up to provider receipt. Match the provider region and transmission boundary. Distinguish transmitted volume from server storage and already included telecom operations.

- Selected flow: Internet data transmission service
- Flow property / unit: Data amount / GB
- Amount rule: Attributable quantity per reference flow from `cp_access`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_access`
- Sources: `statcan-lfs-method`

###### Uncoated printing paper (`invitation_paper`)

When sample invitations are mailed, track actual invitation paper issued, including spoiled printing, using weight or verified sheet grammage and sheet area. Add envelope and toner as separate exchanges if used. Use the specified at-plant product for compatible uncoated copy stock and record delivery only for stages outside that product boundary. Identify other stock separately by its grade.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from `cp_mail`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mail`
- Sources: `statcan-lfs-method`

###### Addressed letter delivery service (`invitation_post`)

Where used, count letters actually handed to the postal provider, including repeat invitations. Link to the documented letter class and geography while checking whether materials or returned mail are already covered.

- Selected flow: Addressed letter delivery service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable quantity per reference flow from `cp_mail`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mail`
- Sources: `statcan-lfs-method`

### Process: Travel for survey field visits (`field`)

#### Inputs

##### Product flows

###### Motor gasoline (`vehicle_gasoline`)

For fuel-combusting vehicles with directly modelled petrol use, measure the fuel attributable to allocated tour legs. Identify the actual grade and blend. Use the specified point-of-use product only for verified unleaded motor gasoline and retain the actual grade and blend in the fuel ledger. Match supply and delivery to the point of use, including each transport stage once. Account for tailpipe emissions separately and exclude duplicate combustion from the upstream supply inventory.

- Selected flow: Petrol `1611d42e-3a3f-46ff-b994-466fa33ca65d`
- Flow property / unit: Volume / L
- Amount rule: Use fuel-card and vehicle fuel logs to identify litres of the actual gasoline blend consumed. Reconcile fills to consumption over the tour interval and apply the documented route-leg attribution in `cp_tour`. Divide attributable litres by eligible releases.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_tour`
- Sources:
- Range: Provisional light-duty vehicle intensity screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.045
  - Upper: 0.13
  - Unit: L/vehicle-km
  - Basis: Per actual vehicle-km for the gasoline light-duty car only, using provisional 4.5–13 L per 100 km as a broad operating scenario. Reconcile dedicated use, deadhead and shared legs before attributing the measured amount to eligible releases. Use metered charging or fuel logs for actual topography, payload, temperature, idle use and vehicle characteristics.
  - Basis kind: Transport service (`transport_service`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Road diesel (`vehicle_diesel`)

For fuel-combusting vehicles with directly modelled diesel use, measure the fuel attributable to allocated tour legs. Identify the actual grade and blend.

- Selected flow: Road diesel
- Flow property / unit: Volume / L
- Amount rule: Use fuel-card and vehicle fuel logs to identify litres of the actual diesel blend consumed. Reconcile fills to consumption over the tour interval and apply the documented route-leg attribution in `cp_tour`. Divide attributable litres by eligible releases.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_tour`
- Sources:
- Range: Provisional light-duty vehicle intensity screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.04
  - Upper: 0.11
  - Unit: L/vehicle-km
  - Basis: Per actual vehicle-km for the diesel light-duty car only, using provisional 4–11 L per 100 km as a broad operating scenario. Reconcile dedicated use, deadhead and shared legs before attributing the measured amount to eligible releases. Use metered charging or fuel logs for actual topography, payload, temperature, idle use and vehicle characteristics.
  - Basis kind: Transport service (`transport_service`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Grid electricity for vehicle charging (`vehicle_charging`)

For opportunity or depot charging accounted for directly, meter grid-side electricity including charging losses. Reconcile charged versus used energy over the tour ledger interval with opening and closing charge.

- Selected flow: Grid electricity for vehicle charging
- Flow property / unit: Energy / kWh
- Amount rule: Use charger-side meter readings or metered session statements in `cp_tour`. Reconcile charging sessions to the identified vehicles, allocate shared tour legs and divide attributed grid-side kWh by eligible releases.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_tour`
- Sources:
- Range: Provisional light-duty vehicle intensity screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.12
  - Upper: 0.38
  - Unit: kWh/vehicle-km
  - Basis: Per actual vehicle-km for the battery-electric light-duty car only, using provisional 12–38 charger-side kWh per 100 km as a broad operating scenario. Reconcile dedicated use, deadhead and shared legs before attributing the measured amount to eligible releases. Use metered charging or fuel logs for actual topography, payload, temperature, idle use and vehicle characteristics.
  - Basis kind: Transport service (`transport_service`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Scheduled bus passenger transport (`bus_travel`)

When a survey trip actually uses scheduled bus service, record distance by passenger and link the matching passenger transport inventory. Add each other purchased transport mode separately when used.

- Selected flow: Scheduled bus passenger transport
- Flow property / unit: Transport service / passenger-km
- Amount rule: Join each traveller’s actual boarding and alighting stops to the route distance in `cp_tour`. Sum distances of attributable passenger legs once per traveller and divide by eligible releases.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_tour`
- Sources:

#### Outputs

##### Elementary flows

###### Carbon dioxide, fossil (`gasoline_co2`)

For controlled vehicles accounted through fuel inputs plus separate exhaust, derive fossil tailpipe carbon dioxide from assigned gasoline and the documented fuel-specific factor. Screen the biogenic share and other actual species separately. Use the listed exchange for emissions to air when the inventory supports no finer receiving compartment. Where the actual release environment supports a finer air compartment, use the corresponding verified fossil CO₂ exchange. Reconcile the other material combustion species to the complete combustion inventory.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from `cp_tour`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_tour`
- Sources: `epa-ghg-hub-2024`
- Range: IPCC Tier 1 CO₂ factor uncertainty for motor gasoline
  - Range role: Uncertainty range (`uncertainty_range`)
  - Lower: 67500
  - Upper: 73000
  - Unit: kg/TJ
  - Basis: Per TJ of net calorific fuel input for the matching fossil road fuel category (motor gasoline, IPCC Table 3.2.1). Convert the attributed litres to TJ with the matched blend-specific net calorific value per litre, or both density and net calorific value per kg. The published factor assumes full carbon oxidation. Account separately for any biogenic share.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-2006`


###### Carbon dioxide, fossil (`diesel_co2`)

Apply the same direct exhaust accounting to assigned diesel using its own factor and blend. Retain factor units and applicable jurisdiction or vehicle scope. Use the listed exchange for emissions to air when the inventory supports no finer receiving compartment. Where the actual release environment supports a finer air compartment, use the corresponding verified fossil CO₂ exchange. Reconcile the other material combustion species to the complete combustion inventory.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from `cp_tour`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_tour`
- Sources: `epa-ghg-hub-2024`
- Range: IPCC Tier 1 CO₂ factor uncertainty for gas/diesel oil
  - Range role: Uncertainty range (`uncertainty_range`)
  - Lower: 72600
  - Upper: 74800
  - Unit: kg/TJ
  - Basis: Per TJ of net calorific fuel input for the matching fossil road fuel category (gas/diesel oil, IPCC Table 3.2.1). Convert the attributed litres to TJ with the matched blend-specific net calorific value per litre, or both density and net calorific value per kg. The published factor assumes full carbon oxidation. Account separately for any biogenic share.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-2006`


### Process: Process, weight and clear the statistical release (`process`)

#### Inputs

##### Product flows

###### Grid electricity (`analyst_electricity`)

Attribute analyst endpoint and quality-review workstation electricity, including failed runs handled on endpoints. Jobs run on shared servers are tracked under the hosting boundary.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from `cp_endpoint`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_endpoint`
- Sources: `statcan-lfs-method`
- Range: Provisional endpoint-mode energy screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: .025
  - Upper: .25
  - Unit: kWh/h
  - Basis: Per active device-hour for one analysis workstation with one display running validation or processing. The screen assumes 25–250 W for workstation and display, excluding separately hosted jobs. Multiply by observed hours of each device and replace with matched plug measurements or calibrated mode readings. Treat room HVAC, charging counted at another meter and standby separately.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Grid electricity at the data centre (`compute_electricity`)

For disaggregated hosting, meter the facility grid feed, separate IT from residual electricity and allocate the residual with matched IT-energy data. The same facility electricity must not be multiplied by PUE or added again through a bundled supplier inventory.

- Selected flow: Grid electricity at the data centre
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from `cp_compute`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_compute`
- Sources: `eu-dc-2024`
- Range: Provisional unbundled hosting PUE screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 1.1
  - Upper: 2.2
  - Unit: kWh/kWh
  - Basis: Provisional facility/IT power-use effectiveness screen for individually measured, grid-only, unbundled survey hosting. Assume 0.10–1.20 kWh of metered auxiliary cooling and other load per independent kWh of IT; omit this screen when hosted services are already bundled. Reconcile actual facility and IT readings at the same boundary and never multiply measured site total by this ratio.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Potable cooling make-up water (`compute_water`)

For disaggregated hosting, separately verify water supplied at potable quality to the cooling circuit, where present. Use supplier cooling records or matched metering boundaries. Document actual source and separate nonpotable input if used.

- Selected flow: Potable cooling make-up water
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from `cp_compute`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_compute`
- Sources: `eu-dc-2024`

###### Managed virtual CPU computing service (`managed_compute`)

For a bundled supplier result, use provider-confirmed compute activity and a matching physical inventory; separate distinct purchased storage where uncovered. Apply this only to jobs that use the bundle, which may include survey capture and staging workloads as well as estimation.

- Selected flow: Managed virtual CPU computing service
- Flow property / unit: Time / vCPU-h
- Amount rule: Attributable quantity per reference flow from `cp_compute`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_compute`
- Sources: `eu-dc-2024`

###### Managed data storage service (`managed_storage`)

When billed and modelled separately from compute, integrate occupied capacity through the release gate, including actual pre-release replication and staging. Declared storage hours are not electricity.

- Selected flow: Managed data storage service
- Flow property / unit: Storage capacity-time / GB-h
- Amount rule: Attributable quantity per reference flow from `cp_compute`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_compute`
- Sources: `eu-dc-2024`

#### Outputs

##### Waste flows

###### Cooling-tower blowdown wastewater (`cooling_blowdown`)

When water-cooled hosting produces this discharge, record its attributable mass in kg. Use a measured mass or convert measured volume with a documented density applicable to the same stream and conditions. Track discharge destination and treatment separately from evaporated water.

- Selected flow: Cooling-tower blowdown wastewater
- Flow property / unit: Mass / kg
- Amount rule: Attributable discharge mass in kg per reference flow, based on `cp_compute` records.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_compute`
- Sources: `eu-dc-2024`
- Range: Provisional tower-volume to blowdown-mass screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 140
  - Upper: 505
  - Unit: kg/m³
  - Basis: Per m³ of matched tower makeup in the evaporative route, provisionally at steady state with 2–7 concentration cycles and insignificant drift. Apply B/M ≈ 1/C then screen using blowdown density of approximately 980–1010 kg/m³. Measure actual blowdown density or mass and use actual makeup and conductivity data for the allocated discharge.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


### Process: Stage and first publish the official digital release (`publish`)

#### Inputs

##### Product flows

###### Grid electricity (`staging_electricity`)

Include dedicated operator workstations for scheduling, staging, accessibility checks, release and public-access verification. Allocate any release web-hosting and content delivery up to the gate once, under the documented hosting and network boundary.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from `cp_endpoint`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_endpoint`
- Sources: `statcan-lfs-nov-2025`
- Range: Provisional endpoint-mode energy screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: .015
  - Upper: .14
  - Unit: kWh/h
  - Basis: Per active device-hour for one release operator station with display. The screen assumes 15–140 W across the assumed notebook and office workstation modes. Multiply by observed hours of each device and replace with matched plug measurements or calibrated mode readings. Treat room HVAC, charging counted at another meter and standby separately.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Internet data transmission service (`publication_data_connection`)

Use traffic attributable to staging and first public-access verification when network delivery is outside the hosting package. Exclude subsequent views and downloads.

- Selected flow: Internet data transmission service
- Flow property / unit: Data amount / GB
- Amount rule: Attributable quantity per reference flow from `cp_access`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_access`
- Sources: `statcan-lfs-nov-2025`

#### Outputs

##### Product flows

###### First official monthly household labour-force statistics release (`official_release`)

One cleared public release package for the stated program, population, geography and reference period. Count its accompanying tables, commentary, alternate formats and translations within the same item.

- Selected flow: First official monthly household labour-force statistics release
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `product_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol: `cp_release`
- Sources: `statcan-lfs-method`, `statcan-lfs-nov-2025`

### Process: Provide office and equipment support (`support`)

#### Inputs

##### Product flows

###### Grid electricity (`shared_electricity`)

Allocate only the shared office electricity remaining after direct end-use meters and provider-covered loads have been deducted. Use an occupied area-time ledger for common lighting or ventilation where it explains demand.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from `cp_facility`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `ec-pef-2021`
- Range: Residual meter reconciliation for the assigned electricity share
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Attributed residual kWh for office lighting and ventilation allocated using occupied area-time for the release cohort divided by independently metered parent kWh less all directly assigned kWh on the same meter, boundary and intervals. The divisor must be positive. Preserve unassigned uses and check that every allocation and remainder closes within meter uncertainty before adding separately metered loads.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `ec-pef-2021`


###### Purchased district heating (`office_heat`)

Where purchased, allocate metered delivery from the relevant thermal zone over the release work interval. Record the actual supply and routing. Separate fuel for onsite heating if used.

- Selected flow: Purchased district heating
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per reference flow from `cp_facility`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `ec-pef-2021`

###### Potable tap water (`tap_water`)

Allocate actual office sanitation water using documented staff presence when an end-use meter cannot separate the project. Distinguish office water from data-centre cooling water.

- Selected flow: Potable tap water
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from `cp_facility`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `ec-pef-2021`
- Range: Provisional sanitary fixture water screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.0045
  - Upper: 0.012
  - Unit: m³/visit
  - Basis: Per sanitation visit using one flush and one handwash at conventional plumbed fixtures in the survey programme offices. For screening, assume 4–9 L per flush plus 0.5–3 L of basin draw. Multiply by recorded attributable fixture uses and sum separate cleaning and drinking water. Use measured fixture volumes in preference to this provisional range.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Laptop computer (`laptop_share`)

Assign production and attributable end-of-life share of field, call or office laptops by evidenced lifetime duty hours or reserved hours where reservation drives replacement. Include failed calls and follow-ups in project duty time.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable quantity per reference flow from `cp_assets`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ec-pef-2021`

###### Rack server (`server_share`)

Assign hardware production and end-of-life share only where equipment is disaggregated from hosting. Use consumed or reserved shares of a documented lifetime capacity driver, including idle time when reserved to the program.

- Selected flow: Rack server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable quantity per reference flow from `cp_assets`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ec-pef-2021`

###### Office building (`office_building_share`)

Where building production and end of life are material, attribute supported floor-area stock by zone-level occupied area-time over its remaining and realised lifetime use. Match the area definition of the underlying inventory and use the full service life of the asset rather than its lease term.

- Selected flow: Office building
- Flow property / unit: Floor area / m2
- Amount rule: Attributable quantity per reference flow from `cp_assets`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ec-pef-2021`

###### Passenger car (`field_vehicle_share`)

For a separately modelled field car, allocate its production and end-of-life share over observed or justified lifetime distance. Exclude this row for car travel already represented by a complete transport process.

- Selected flow: Passenger car
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable quantity per reference flow from `cp_assets`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ec-pef-2021`

#### Outputs

##### Waste flows

###### Office sanitary wastewater (`office_wastewater`)

When modelled as a separate treatment stream, record the attributable sanitary discharge in kg and use the actual treatment route. Use a measured mass or convert measured volume with a documented density applicable to the same stream and conditions.

- Selected flow: Office sanitary wastewater
- Flow property / unit: Mass / kg
- Amount rule: Attributable discharge mass in kg per reference flow, based on `cp_facility` records.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `ec-pef-2021`

###### Waste office paper (`disposed_office_paper`)

Include separately collected paper from survey office work routed to the actual handler. The treatment model uses the mass transferred. Do not infer waste from all paper purchased.

- Selected flow: Waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Use net mass from the scale or the handler’s weighed transfer docket in `cp_facility`. For a shared collection batch, attribute mass using the documented waste-pool driver before dividing by eligible releases.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_facility`
- Sources:
- Range: Provisional sheet-mass conversion screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: Per counted dry A4 uncoated office sheet (whole-sheet equivalent for documented offcuts). The provisional grade span is 70–100 g/m² over 0.210 × 0.297 m, yielding 4.36–6.24 g per sheet after outward rounding. Quantify other formats, retained outputs and tare separately and prefer net weighed mass or actual paper specification.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Discarded laptop computer (`retired_laptop`)

Record physical disposition mass and route if the laptops reach treatment within the chosen representation. Use this as a treatment link or asset end-of-life evidence, with one treatment burden per asset.

- Selected flow: Discarded laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from `cp_assets`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `ec-pef-2021`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_one_product | Output and add-on statistics | Directly assign core release work and add-on work where task/job records or meters permit subdivision. The release’s tables, indicators, language versions and formats share one release key. An independently specified supplement with its own deliverable remains a separate service. Keep its work in the denominator of any shared resource pool and retain the residual share outside this release. | statcan-lfs-method, ec-pef-2021 |
| a_shared_contacts | Co-collected core and supplements | Use attributable interview minutes including documented follow-up and mode-specific handling to split shared operator/device runtime across the core and distinct supplements. Use actual job energy for separable estimation. Assign opening contact overhead to the services served by that contact using supported interview-workload shares. Preserve unresolved common overhead in the reconciliation and disclose its allocation basis. Do not allocate by survey person weights, response rates, publication views or revenue. | statcan-lfs-method, ec-pef-2021 |
| a_tours | Shared field tours | Trace solely attributable legs first, including empty return or failed stops. Partition truly shared legs by logged leg distance apportioned among documented survey purposes using the activity that caused the leg. If multi-stop route attribution is ambiguous, record a reproducible routing allocation and test reasonable alternatives. Reconcile the allocated distances and energy to the full tour, including the portion outside this release. | ec-pef-2021 |
| a_hosts | Hosting and supplier coverage | Tag workloads to preparation, collection, estimation or staging, then prefer matched workload energy or measured dedicated resources. For a disaggregated hosting facility, allocate residual facility electricity using workload shares of measured IT electricity within the same pool and interval. Apply a cooling-water share only if the driver reflects the same cooling circuit and water type. Do not turn total facility energy into grid electricity where fuels or other supplies are included. For bundled work, reconcile supplier coverage of upstream inputs, direct operations, hardware and retirement before adding uncovered exchanges. | eu-dc-2024, ec-pef-2021 |
| a_residual | Shared rooms and durable assets | For an undivided pool use a causal numerator and full eligible driver denominator. Attribute shared site utilities separately from project-metered use. For each durable asset, divide release driver use by lifetime driver use over all releases, supplements and other purposes, including independently justified idle or reserved capacity treatment. Retain remaining lifetime shares for those other services, future use or a justified overhead pool. Reconcile realised and remaining shares to the complete asset and disclose retirement, replacement, forecast and sensitivity assumptions. Count the equipment and treatment share once per asset. | ec-pef-2021 |
| a_no_credit | Data and end-of-life disposition | Results may inform policy but carry no avoided policy impacts. Show tangible wastes as treatment flows and identify recipients. Use no speculative credits for reuse of labour data or the resale or recovery of equipment. Any programme-specific treatment convention must be explicitly identified and applied consistently. | ec-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_release | publish | release-gate and output count | release register | program, population and geography, reference period, revision flag, QA and disclosure clearance, artifact identifiers, first-public timestamp | Match signed clearance to the first successful public dissemination and collapse representations of the same month into one key. | item | One closure per release | first-clearance to first-public event | statistical release register and public endpoint | per reference flow | public artifact with clearance and unique key |
| cp_endpoint | prepare | workstation and interviewer electricity | meter and activity logs | timestamp, site, meter and supply, devices, active or standby mode, calibrated readings, stage label, staff or device use window | Submeter or pair observed mode power and device use duration. Split operations by stage, including home interview endpoints where used. Include only attributable standby. Keep device and room loads separate. | kWh | Activity or meter interval | release work intervals, including preparatory work before reference week | all attributable endpoint sites including field and remote staff | per reference flow | calibration and interval reconciliation to invoice or submeter |
| cp_access | collect | voice call and data transfer | telecom and gateway record | provider, date, mode, call duration or bytes, purpose, release and supplement tags, offered boundaries and region | Use billed or metered call minutes and tagged transfer totals. Preserve data-volume convention and distinguish calls, network transfer, storage and compute. Account for provider-covered work only once. | min, GB | Per call or transfer record | first contact through first-release verification | provider region and recorded endpoints | per reference flow | provider service metrics, completeness and boundary |
| cp_mail | collect | addressed invitation inputs | materials issue and postal receipts | issued paper mass or sheet area and grammage, spoiled sheets, letters lodged and returned, dates, class, destination, provider coverage | Reconcile weighed mass or sheet calculation and actual lodged mail. Tie repeat invitations and bundling omissions to postal evidence. | kg, item | Per batch or dispatch | release-linked invitation and follow-up windows | each print and postal provider | per reference flow | issue slip, weighing record and receipt reconciliation |
| cp_tour | field | route, energy and direct exhaust | trip, fleet and carrier records | tour and leg identifiers, all purposes including nonresponse and return, origin/destination zone, distance, vehicle technology, fuel or charging quantities, exhaust factor with units and source, purchased passenger distance | Reconcile vehicle fuel and charging records to tours and allocate mixed-purpose legs by logged distance. Use matching scoped factors for separately modelled exhaust. For purchased travel obtain passenger distance and coverage instead of duplicating vehicle inputs. | L, kWh, passenger-km, kg | Per tour and reconciliation period | survey-specific preparation, attempts, revisits and return before gate | all survey and shared tour areas | per reference flow | odometer or itinerary, energy reconciliation, factor provenance |
| cp_compute | process | dedicated and bundled ICT | job, meter and provider records | job and release identifiers, queue and reruns, site and interval, IT and facility meter readings, water quality/submeter, blowdown mass or volume with documented applicable density and discharge destination, purchased units, active and idle capacity, provider boundaries | Assign observable workload energy by job and stage. Match residual electricity and cooling-water drivers to the same site and intervals. Reconcile bundled compute and storage to supplier inventories and screen embedded energy, equipment and direct releases. | kWh, m3, kg, vCPU-h, GB-h | Per interval, job or bill | sample system setup through release verification | local or provider data centre, and staging services | per reference flow | job-to-meter crosswalk, facility boundaries and provider coverage |
| cp_facility | support | shared room services and waste | utility and treatment records | building and thermal zone, time, utility counters, directly charged loads, occupancy, person-hours or occupied area-time, waste mass, sanitary discharge mass or volume with documented applicable density, handler | Deduct individually metered consumption before distributing residuals. Match occupied area-time to space conditioning and presence to office sanitation. Identify actual treatment from manifests. | kWh, MJ, m3, kg | Meter interval and waste collection | actual release work within matching bill periods | sites and premises serving the release | per reference flow | zone meter records, occupancy and treatment receipts |
| cp_assets | support | owned asset and treatment share | asset register and life estimate | asset and model, manufacture and end-of-life datasets, start and expected retirement, lifetime driver and version, measured uses by service, unused capacity and refresh forecast | Group only functionally equivalent assets with the same basis. Reconcile realised plus forecast capacity over all projects and explicitly handle unassigned capacity. Use supplier or retirement evidence. Reconcile direct treatment once. | item, h, km, m2, kg | Asset register update and release closure | complete lifetime and release-specific usage intersection | owned or disaggregated endpoints, host and transport assets | per reference flow | purchase, utilization, lifetime scenario and disposition evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_one_release | all inventory rows | Divide directly attributed activity plus reconciled shared-pool activity over the completed release ledger by the positive count of eligible first releases in the same scope. For a single release ledger the count is exactly one. When aggregating multiple comparable releases, sum eligible counts and all corresponding assigned inputs before division. | cp_release, cp_endpoint, cp_access, cp_mail, cp_tour, cp_compute, cp_facility, cp_assets | release-normalized quantity | statcan-lfs-nov-2025, ec-pef-2021 |
| c_driver | shared operating pools | Deduct direct assignments from the measured pool first. Multiply the nonnegative remainder by the release’s matching driver divided by the same pool’s positive driver total. Totals must include all programme and outside uses. Reconcile every assignment to the measured parent pool. | cp_endpoint, cp_access, cp_tour, cp_compute, cp_facility | assigned physical quantity | ec-pef-2021 |
| c_host | disaggregated data centre | Attribute grid electricity as metered workload IT grid electricity plus its supported share of residual facility grid electricity. For a compatible all-electric pool the facility meter already includes IT load. Apply a measured PUE only to matching IT energy if the equivalent facility total otherwise has not been counted. Apply a WUE only to its matching IT energy and water definition. Total input WUE cannot yield a potable cooling-only amount without additional disaggregation. | cp_compute | grid electricity and cooling-water input | eu-dc-2024 |
| c_exhaust | gasoline_co2, diesel_co2 | Multiply assigned fuel amount by a traceable source factor matching fuel blend, elementary species, fossil fraction, engine or geographical scope and inventory units. Use required density or energy conversions with documented bases and account for exhaust once. Enforce the source factor’s conditions rather than a generic tailpipe estimate. | cp_tour | direct exhaust mass | epa-ghg-hub-2024 |
| c_wastewater_mass | cooling_blowdown, office_wastewater | Determine the mass of each discharge separately from measured kg or multiply metered volume in m³ by documented stream-specific density in kg/m³. Match stream, conditions, site and period. Use matched data and drivers to attribute the mass to the release before normalization under c_one_release. If a verified treatment inventory requires volume and a compatible mass linkage cannot be established, use a separately declared alternative volume exchange or dataset with a matching treatment interface. Apply the same attribution and release normalization to the alternative and use it once in place of the kg row for that discharge. If neither representation is supported, report the evidence gap. | cp_compute, cp_facility | attributable wastewater mass in kg for the canonical rows |  |
| c_lifetime | laptop_share, server_share, office_building_share, field_vehicle_share | Multiply the scoped quantity of equivalent asset stock by the share of the positive complete lifetime physical driver attributed to the release. Split observed and forecast driver values. Represent unused capacity consistently with the chosen use or reservation denominator, then close all allocation shares to the asset total without expensing it again in the current period. | cp_assets | assigned asset-stock share | ec-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_work | Sampling and scope | Preserve stage and mode identifiers and exposure period along with aggregate sample, attempt, completion and QA counters. Record calendar overlaps and distinguish response and imputation counters from inventory allocation keys. | Wave manifest and aggregate operations log |
| q_measure | Quantities and gaps | Retain meter and supplier geography, dates, units, share drivers, any sampling estimates and their uncertainties. Test material estimates for mode mix, field routes, hosting utilization and asset life. Never substitute study-period totals or financial spend for physical data without a matched, documented inventory model. | Calibration, activity ledger, supplier boundary and sensitivity record |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | Reference and authority | Reject a missing or duplicated core release key, a nonpublic or draft output, independent supplement-only output, a missing target universe or geography, or a package lacking the declared labour-force outputs or authority clearance. Do not use the sample size or number of published series as output. | un-cpc3-2025, statcan-lfs-method, statcan-lfs-nov-2025 |
| v_timing | Temporal boundary and efforts | Reject unmatched activity windows, omitted material follow-up or preparation and unexplained missing routes. A signed-off delayed release can only close on actual public availability. An abandoned wave counts zero items. Preserve its spent effort and carry it forward only when later completion of the same wave is documented. Keep other abandoned effort separately reported without dilution into unrelated releases. | statcan-lfs-method, statcan-lfs-nov-2025 |
| v_pool | Resources and mass, energy or count relationships | Reject nonfinite values, negative physical use, nonpositive or mismatched denominators, allocations above the measured pool, a lifetime ledger that exceeds the complete asset, or unrelated assets grouped without equivalence. Test that release and outside shares reconcile, and that facility, provider and output representations do not duplicate physical flows. Reject volume entered in either kg wastewater row and overlapping mass and volume representations of one discharge. | ec-pef-2021, eu-dc-2024 |
| v_gaps | Verification and confidentiality | Record an evidenced absence for zero, identify material missing evidence as unavailable, and withhold a complete inventory claim where primary quantities or upstream coverage remain unresolved. Publish only aggregated activity evidence or redacted references. Keep respondent identities, confidential addresses and microdata out of the LCA dataset. | statcan-lfs-method, ec-pef-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset for the specified statistical service |
| downstream_use | A compliant release can represent production of official statistics in a study inventory if boundary and functional comparability match. |
| allowed_use | Declared mixed-mode survey release service for comparable scope, mode mix, scale, accessibility and publication gate. |
| excluded_use | Do not represent workforce employment itself, later policy or publication use, an unrelated national census or a vendor polling contract. |
| required_metadata | Report all reference qualifiers, normalized release key count, sites and utilities, provider boundary, modelled omissions and real evidence identifiers. |
| required_quality_disclosure | Disclose coverage and comparability restrictions, basis for actual or estimated resource records, material sensitivity and confidential-data handling. |
| update_trigger | Material changes in sample design, collection mode, travel footprint, processing and hosting, publication practice or allocation evidence require reassessment. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, §§91113, 91138 and 83940](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Classification boundary and neighbouring services |
| statcan-lfs-method | official_guidance | [Statistics Canada, Labour Force Survey (3701), Data sources and methodology and Data accuracy](https://www23.statcan.gc.ca/imdb/p2SV.pl?Function=getSurvey&SDDS=3701&wbdisable=true) | Official remit, monthly panel and collection modes, estimation, quality and confidentiality |
| statcan-lfs-nov-2025 | official_guidance | [Statistics Canada, The Daily, Labour Force Survey, November 2025, release of 5 December 2025, p. 1 and Note to readers](https://www150.statcan.gc.ca/n1/daily-quotidien/251205/dq251205a-eng.pdf) | Observed first-public gate and role of coverage qualifiers |
| ec-pef-2021 | official_guidance | [European Commission Recommendation (EU) 2021/2279, Annex I §§4.4.4 and 4.5, corrected 23 May 2022](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | General physical allocation hierarchy and screening of capital goods and end-of-life relevance |
| eu-dc-2024 | official_guidance | [Commission Delegated Regulation (EU) 2024/1364, Annex II 1(d), (e), (h), (i) and Annex III (a), (b)](https://publications.europa.eu/resource/cellar/fe730afc-13e7-11ef-a251-01aa75ed71a1.0006.01/DOC_1) | Facility and IT energy boundaries, water definitions and facility efficiency metrics. Technical methods only. |
| epa-ghg-hub-2024 | method_factor | [U.S. EPA Emission Factors for Greenhouse Gas Inventories, 5 June 2024](https://www.epa.gov/system/files/documents/2024-02/ghg-emission-factors-hub-2024.pdf) | Table 2 illustrates direct mobile CO₂ per fuel unit, and Tables 3–5 distinguish other combustion gases. Select a factor for the actual jurisdiction, fuel blend, equipment and period. Report fossil CO₂ by mass and retain the underlying source and conversions. |
| `ipcc-energy-2006` | method_factor | IPCC 2006 Guidelines for National Greenhouse Gas Inventories, Volume 2 Energy, Tables 2.4 and 3.2.1. [Preserved full-volume copy](https://beta.ghg.inergy.vn/upload/others/2025/03/27/Vol%202%20-%20IPCC%202006%20-%20Energy%20-%20B%E1%BA%A3n%20%C4%91%E1%BA%A7y%20%C4%91%E1%BB%A7-ed024a64-eec2-4c39-a541-15fe744889cd.pdf) | Published Tier 1 factor uncertainties for applicable fuel classes on a net calorific basis. The factor intervals are per unit of fuel energy. |
