---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.farm-animal-husbandry-services-on-inputs-owned-by-others
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract rearing of customer-owned dairy replacement heifers before breeding

## 1. Scope and Applicability

Use this PCR for paid operation of the full daily rearing stage for individually identifiable, customer-owned post-weaning dairy replacement heifers at one declared rearing unit. The rearer provides daily feeding, watering, housing and stock management, including contract grazing management where the actual site uses it. The dairy customer retains title throughout. The stage starts when the rearer takes custody at the named intake gate and ends when the same animal is handed back and accepted by the customer or authorized delegate at the agreed pre-breeding gate. Use the contract and site records to establish actual age, elapsed rearing time, entry and exit live weights, and evidence of the agreed development condition.

The UNSD includes paid or contracted operation of a farm animal production unit in this subclass. This PCR covers only the specified heifer stage and is narrower than the subclass. Separately offered herd care, cleaning, milking or artificial insemination support and independently supplied veterinary work sit outside the service boundary. Animal purchase, resale or sell/buy-back, birth through weaning, breeding and gestation services, calving, milk production and post-handback operations are also outside scope. This PCR governs environmental inventory accounting.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.farm-animal-husbandry-services-on-inputs-owned-by-others |
| classification_refs | See the corresponding manifest entry and canonical classification mapping. |
| covered_products | Contract rearing of customer-owned dairy replacement heifers before breeding |
| excluded_products | Standalone support or veterinary services, animal trade, birth and weaning, breeding and subsequent rearing, milk production, separately supplied animal transport. |
| representative_product | Accepted post-weaning dairy replacement heifer rearing stage |
| production_route | Receive the identified animal, operate the rearing unit and account for daily inputs and excreta, verify the agreed development condition, secure acceptance of same-animal handback and close out attributable residuals. |
| market_state | Service completed and accepted at the declared pre-breeding handback gate. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Accepted post-weaning dairy replacement heifer rearing stage |
| How much | One completed rearing stage with accepted handback of the same eligible heifer. |
| How well | Verified animal identity and title, documented agreed pre-breeding development condition and live weights, and acceptance by the authorized receiver. |
| How long or cycle | One complete contract stage using the actual verified dates and days from post-weaning intake to pre-breeding handback. Residual closeout records may follow handback. |
| reference_flow_link | `accepted_rearing_stage` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted post-weaning dairy replacement heifer rearing stage |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Rearing unit and included housing or parcels, contract ID and fee arrangement, continuous customer title and party responsibilities, animal and cohort IDs, post-weaning and pre-breeding status, intake and handback locations and dates, animal-days by interval, entry and exit live weights and weighing method, measured evidence of the agreed development condition, authorized acceptance and outcome ledger, production route and transport and residual-treatment coverage. |

Record the required qualifiers in dataset metadata, process notes, reference flow comments or equivalent fields when constructing a foreground data package.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_stage_count | accepted_rearing_stage | Number of items | Item(s) | Count one authorized, accepted handback per unique contract, animal ID and stage. Retain billed head-days and live mass as cross-checks and descriptors. |
| animal_exposure | Animal custody intervals | Time and animal activity | d; animal-day | Sum actual custody time in days by animal, splitting by housing or parcel and relevant interval. Prorate partial days using traceable timestamps and a consistent cutoff convention. |
| mass_and_water | Animal and material mass, supplied-water volume | Mass and volume | kg; m3 | Record entry and exit live weights and weighing conditions. Keep as-fed and dry-matter masses separate and convert using a measured or traceable fraction for the same feed lot. Subtract tare from weighed residuals and record moisture state. Measure water by meter or verified volume, with 1000 L = 1 m3. |
| energy_units | Electricity and diesel | Energy and volume | kWh; MJ; L | Retain attributed electricity consumption, with 1 kWh = 3.6 MJ. Collect actual diesel use in L. If a selected dataset uses energy, document the applicable heating value for the actual fuel and book the exchange once. |
| reported_gases | Methane and nitrous oxide emissions | Mass | kg | Record each gas as mass of the emitted substance. Convert N2O-N to N2O mass by 44/28 where the method reports N2O-N. Retain the gas and pathway detail and characterize climate impact separately. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer-owned, identified, post-weaning and unbred heifers are received at the declared rearer's unit under the service contract. |
| starting_condition_role | The custody record fixes animal identity, entry state, title and responsibility period. Earlier animal production remains in the customer's product system. |
| product_classification_scope | The fee-based, full daily operation of a rearing stage for animals owned by another party at one production unit. |
| recursive_input_rule | Use the linked inventory once where a compatible input or treatment dataset covers the same activity. Remove overlapping resources or emissions based on actual coverage. |
| upstream_dataset_requirement | Match feed, bedding, power, fuel and each water source to actual supply state, geography, period and quantity property. Link treatment with receiver evidence and check transport, material and emission coverage. |
| disclosure | Report title, party responsibilities, actual housing and grazing coverage, and inclusion or separate accounting of external transport, site and equipment capital, residual stages, excluded services and material gaps. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| contract_and_gates | heifer_rearing | Fix the animal service boundary with contractual intake and authorized pre-breeding handback. Include attributable on-site animal movement, feeding and watering, housing or grazing management, daily observation, cleanup and closeout. Keep inbound and outbound off-site animal transport, independent veterinary work, discrete support and breeding separate. Disclose inseparable loads from shared equipment or staff. | `unsd-cpc-3-0-explanatory-notes-2025`; `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020` |
| owner_supplied_inputs | heifer_rearing | Include in-gate consumption attributable to the stage even if the customer furnishes it. Count a feed lot and its upstream supply once. Track receipt and return of customer animals in the custody ledger. | `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020` |
| residual_cutoff | heifer_rearing | Follow excreta into the actual housing collection, storage and treatment stages, or record direct deposition on the actual grazed parcels. Attribute housing, storage and treatment to the responsible cohort even if residuals leave after handback. Distinguish closing stock, actual transfers and emissions. Link evidenced receiving treatment, define its gate, and exclude from site emissions any stage already covered in treatment. Define a separate boundary for independent crop production. | `ipcc-2019-livestock-manure`; `ipcc-2019-managed-soils` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| heifer_rearing | Contract rearing of customer-owned dairy replacement heifers before breeding | required | One rearing unit, one defined post-weaning to pre-breeding contract stage and verifiable same-animal handback. | One service unit process with separate custody, daily operation, acceptance and residual subledgers. | `accepted_rearing_stage` |

Use actual activity, measurements and fate evidence to select the exchanges below. For other material exchanges observed at the site, record each actual material or emitted species, physical state, quantity property and destination or compartment separately. Link farm-grown forage once as a supporting supply activity. Connect internal storage movements through the residual ledger. Record intake, return, early live transfers and repeat handbacks of customer animals in the custody ledger.

Account for other material site exchanges, including evidenced nitrogen releases, other combustion species and actual releases to water. Record each actual substance and receiving compartment separately. Book amounts already covered in linked supply, combustion or treatment inventories once. Where manure is demonstrably supplied as a marketable product to a separate operator, record that actual product exchange with contract, weight and use evidence.

### Process: Contract rearing of customer-owned dairy replacement heifers before breeding (`heifer_rearing`)

#### Inputs

##### Product flows

###### Grass silage (`grass_silage`)

Include the actual silo or delivered grass silage used in the rearing stage.

- Selected flow: Grass silage
- Flow property / unit: Mass / kg
- Amount rule: kg as-fed drawn into this cohort, net of unused returns. Track internal feed losses separately from animal intake and record lot dry matter.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure`

###### Dairy heifer compound feed (`heifer_compound_feed`)

Use this flow for a sourced finished compound feed. Separate its purchased ingredients only when the farm mixes them itself.

- Selected flow: Dairy heifer compound feed
- Flow property / unit: Mass / kg
- Amount rule: As-fed kg consumed or lost within the declared system for each identified purchased formulation. Split distinct supplied products and account for mixing only once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure`

###### Grazed perennial ryegrass (`grazed_ryegrass`)

Model this pasture forage only for parcels and periods with evidenced consumption of the specified grass. Book forage production as a supporting input if its inventory sits outside the rearing unit.

- Selected flow: Grazed perennial ryegrass
- Flow property / unit: Mass / kg DM
- Amount rule: Use only for the actual ryegrass feed source. Estimate attributable consumed dry matter from traceable paddock and forage records with a documented method. Keep unconsumed standing forage and any separately inventoried silage out of this amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure`

###### Mains-supplied water (`piped_water`)

Include the actual public-supply intake attributable to the contract stage.

- Selected flow: Mains-supplied water
- Flow property / unit: Volume / m3
- Amount rule: Attributable delivered m3 for drinking and cleaning from this supply. Keep end uses in the ledger and one nonoverlapping quantity for the supply. Count self-abstracted water separately.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `cafre-contract-heifer-rearing-2020`

###### Wheat straw bedding (`wheat_straw_bedding`)

Record wheat straw bedding issued for the contracted herd independently of forage.

- Selected flow: Wheat straw bedding
- Flow property / unit: Mass / kg
- Amount rule: Measured as-used kg of actual wheat straw placed as bedding during the included stage. Reconcile opening stock, receipts and unused stock.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `cafre-contract-heifer-rearing-2020`

###### Purchased grid electricity (`grid_electricity`)

Cover service-related purchased electricity at the declared rearing unit.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Meter attributable kWh for actual lighting, ventilation, water pumping and feed or manure handling. Reconcile shared sets with the whole interval meter.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `cafre-contract-heifer-rearing-2020`

###### Diesel fuel (`diesel_fuel`)

Record diesel supplied for actual eligible on-site equipment duty. Use measured burned fuel and documented attributable pre-use handling loss on the supply side once. Keep idle periods, cleaning, feeding, bedding and manure work tied to the matched cohort where actual.

- Selected flow: Diesel fuel
- Flow property / unit: Volume / L
- Amount rule: Record attributable litres from actual equipment use and evidenced unburned loss once. Exclude unused returns, carryover, forage production already in a linked supply process, and off-site animal transport.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `cafre-contract-heifer-rearing-2020`

##### Elementary flows

###### Fresh groundwater withdrawn from an on-site well (`well_groundwater`)

Where the operator abstracts water from its own well, record the resource withdrawal at the source.

- Selected flow: Fresh groundwater withdrawn from an on-site well
- Flow property / unit: Volume / m3
- Amount rule: Meter actual m3 abstracted for the stage at the well, separately from mains supply. Declare aquifer provenance and attribute pumping energy separately.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `cafre-contract-heifer-rearing-2020`

#### Outputs

##### Product flows

###### Accepted post-weaning dairy replacement heifer rearing stage (`accepted_rearing_stage`)

Count each uniquely identified heifer once after accepted return under the same contract and stage.

- Selected flow: Accepted post-weaning dairy replacement heifer rearing stage
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `unsd-cpc-3-0-explanatory-notes-2025`; `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020`

##### Waste flows

###### Cattle slurry sent to treatment (`cattle_slurry_to_treatment`)

Apply this waste route only to documented transfer of collected slurry for treatment.

- Selected flow: Cattle slurry sent to treatment
- Flow property / unit: Mass / kg
- Amount rule: Record actual transferred net kg of slurry in its documented state and actual destination. Exclude retained slurry and stocks assigned to other cohorts. For volume readings, document the applicable density before converting.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `ipcc-2019-livestock-manure`

###### Spent straw bedding pack with cattle manure sent to treatment (`spent_straw_manure_to_treatment`)

Account for the removed physically mixed bedding and manure as a single stream.

- Selected flow: Spent straw bedding pack with cattle manure sent to treatment
- Flow property / unit: Mass / kg
- Amount rule: Actual net kg of the removed mixed bedding pack accepted for treatment, identified as one stream. Attribute it once and keep it separate from the liquid slurry stream.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure`

###### Housing washwater sent to wastewater treatment (`washwater_to_treatment`)

Include only a separately collected and evidenced washwater route.

- Selected flow: Housing washwater sent to wastewater treatment
- Flow property / unit: Volume / m3
- Amount rule: Actual m3 collected into a separately verified wastewater route. Washwater entering the measured slurry stream stays within that stream.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure`

###### Separately discarded grass silage feed refusals (`grass_silage_refusal_to_treatment`)

Use only for weighed, identifiable grass silage refusals actually segregated and sent to a documented receiver as waste. Keep as-fed mass and representative dry matter by actual lot. Return or reuse remains a stock or custody event. Refusals mixed into slurry, bedding or a managed solid stream follow that actual stream once. Distinguish refused feed from animal intake and excreted manure nitrogen.

- Selected flow: Separately discarded grass silage feed refusals
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_manure_n_and_refusals`
- Sources: heifer-grass-silage-intake-study, cafre-contract-heifer-rearing-2020

###### Heifer carcass sent to treatment (`carcass_to_treatment`)

Assign the documented treatment route for an in-scope loss of an animal.

- Selected flow: Heifer carcass sent to treatment
- Flow property / unit: Mass / kg
- Amount rule: Report evidenced treated carcass net kg and receiver for any death in scope. Keep the death count and unweighed fates in the event ledger, and declare missing weights.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020`

##### Elementary flows

###### Biogenic methane from enteric fermentation to air (`enteric_methane_air`)

Separate methane generated by animal digestion from manure emissions.

- Selected flow: Biogenic methane from enteric fermentation to air
- Flow property / unit: Mass / kg CH4
- Amount rule: Attribute measured or method-calculated CH4 mass to actual in-scope animal intervals for the matching heifer category. Keep the activity and factor basis.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `ipcc-2019-livestock-manure`

###### Biogenic methane from cattle manure to air (`manure_methane_air`)

Distinguish methane from each observed manure handling or deposition path from enteric methane in the method ledger.

- Selected flow: Biogenic methane from cattle manure to air
- Flow property / unit: Mass / kg CH4
- Amount rule: Use observed or calculated CH4 mass from actual in-scope manure pathways and periods. Keep storage, pasture deposition and receiver-treatment attribution distinct.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `ipcc-2019-livestock-manure`

###### Nitrous oxide from cattle manure to air (`manure_nitrous_oxide_air`)

Record management and pasture N2O in the activity ledger before aggregation by native substance and compartment.

- Selected flow: Nitrous oxide from cattle manure to air
- Flow property / unit: Mass / kg N2O
- Amount rule: Record attributable N2O mass. Document nitrogen fate, separate managed systems from actual pasture deposition and locate direct and attributable indirect components in the correct emitting process and compartment.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `ipcc-2019-livestock-manure`; `ipcc-2019-managed-soils`

###### Fossil carbon dioxide from on-site diesel combustion to air (`diesel_carbon_dioxide_air`)

Attribute combustion emissions to the actual equipment duty in the service boundary.

- Selected flow: Fossil carbon dioxide from on-site diesel combustion to air
- Flow property / unit: Mass / kg CO2
- Amount rule: Use source-separated CO2 for the verified fossil portion of actual burned fuel. Track any biogenic fuel or evidenced reagent carbon separately, and reconcile coverage before using a complete fuel-use supply activity or tailpipe measurement.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`

###### Ammonia from heifer manure and pasture deposition to air (`manure_ammonia_air`)

Use for independently supported NH3 emitted from the actual eligible housing, storage or documented pasture deposition stage. Identify each stage and exposure or control, and count its released mass once. Where modeled, use an applicable species-specific nitrogen-flow method. Joint volatilized NH3 plus NOx as N is retained for indirect N2O evidence and does not determine NH3 by itself.

- Selected flow: Ammonia from heifer manure and pasture deposition to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_manure_n_and_refusals`
- Sources: eea-2023-manure-nh3, ipcc-2019-livestock-manure, ipcc-2019-managed-soils

###### Measured manure-derived nitrate discharged to freshwater (`manure_nitrate_to_freshwater`)

Use only when a specific nitrate result and quantity establish an attributable direct crossing to freshwater from the declared rearing service. Match the outlet or documented runoff event to actual volume and source contribution. A transfer for wastewater treatment or aggregate leached nitrogen does not establish this species release.

- Selected flow: Measured manure-derived nitrate discharged to freshwater
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_manure_n_and_refusals`
- Sources: ipcc-2019-livestock-manure, ipcc-2019-managed-soils

###### Methane from on-site diesel equipment to air (`rearing_diesel_ch4_air`)

Use for independently supported exhaust methane from actual in-scope equipment duty. Record actual fuel, engine and control coverage and the verified carbon origin when resolved. Keep enteric and manure methane separate.

- Selected flow: Methane from on-site diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rearing_diesel`
- Sources: ipcc-nonroad-diesel-2006

###### Nitrous oxide from on-site diesel equipment to air (`rearing_diesel_n2o_air`)

Use for verified engine and applicable aftertreatment N2O with a representative test or documented source-specific nonroad method. Keep animal and soil pathway records separate.

- Selected flow: Nitrous oxide from on-site diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rearing_diesel`
- Sources: ipcc-nonroad-diesel-2006

###### Carbon monoxide from on-site diesel equipment to air (`rearing_diesel_co_air`)

Use only for matched measured or justified source-specific nonroad CO from eligible on-site equipment and actual work and control state.

- Selected flow: Carbon monoxide from on-site diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rearing_diesel`
- Sources: epa-nonroad-diesel-rearing

###### Nitrogen oxides as NO2 from on-site diesel equipment to air (`rearing_diesel_nox_air`)

Use a compatible source-specific NOx result for actual on-site equipment on the documented NO2 mass basis. Keep manure-volatilized nitrogen separately identified for its own pathways.

- Selected flow: Nitrogen oxides as NO2 from on-site diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rearing_diesel`
- Sources: epa-nonroad-diesel-rearing

###### Diesel equipment exhaust PM2.5 to air (`rearing_diesel_exhaust_pm25_air`)

Use only for the supported exhaust fraction with aerodynamic diameter at most 2.5 micrometres from actual equipment. Match controls and active duty. Keep fodder, bedding, yard and field dust separate.

- Selected flow: Diesel equipment exhaust PM2.5 to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rearing_diesel`
- Sources: epa-nonroad-diesel-rearing

###### Sulfur dioxide from on-site diesel combustion to air (`rearing_diesel_so2_air`)

Use actual measured exhaust SO2 or an applicable source method with verified burned fuel sulfur and partition. Keep unburned storage or handling loss and particle-bound sulfur separate.

- Selected flow: Sulfur dioxide from on-site diesel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rearing_diesel`
- Sources: epa-nonroad-diesel-rearing

###### Biogenic carbon dioxide from on-site diesel fuel combustion to air (`rearing_diesel_biogenic_co2_air`)

Use where documented combusted fuel contains demonstrable biogenic carbon. Determine the biogenic carbon mass basis and oxidation from relevant evidence. Reconcile separately reported origins with the actual fuel-origin total.

- Selected flow: Biogenic carbon dioxide from on-site diesel fuel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rearing_diesel`
- Sources: ipcc-nonroad-diesel-2006

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| direct_and_shared | heifer_rearing | Directly assign submetered utilities, feed and bedding issues, equipment use and residual routes. Split shared tasks only after feasible subdivision. For electricity, use measured load and contemporaneous equipment time. For a measured common basal pen load, animal-days may be a driver in comparable pens. Stratify differing load intensities and retain the pool, each user's share and any unattributed remainder. Incomplete driver evidence leaves incomplete coverage. | `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure` |
| retain_failed_work | heifer_rearing | Retain the closed cohort's in-gate burdens and residues from animals that fail acceptance, leave early or die, up to actual custody end. Keep repeat care and handback attempts under the original stage ID. Carry open cases forward with matching burdens for closure. Defer normalization if common loads cannot be bridged consistently. | `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure` |
| allocate_service_output | accepted_rearing_stage | Assign attributable operating burdens to the service. Book retained-title animal return in the custody ledger with no co-product share. Account for actual treatment and releases without avoided product credits. If evidence establishes a distinct saleable manure output, subdivide its actual activity first and disclose any residual joint allocation, causal evidence and sensitivity for separate methodology review. | `unsd-cpc-3-0-explanatory-notes-2025`; `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Link site ledgers by contract, cohort, animal and interval. Formally link individual exchanges after verifying exchange identities.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | heifer_rearing | Contract, animal identity, custody and acceptance | Contract and animal event ledger | contract_id; owner_id; rearer_id; cohort_id; animal_id; age; weaning_record; entry_gate; entry_time; pen_or_parcel; body_weight_kg; scale_id; weight_time; development_method; development_result; exit_gate; exit_time; exit_status; disposition_id; receiver_id; acceptance_id; linked_attempt | Reconcile owner, rearer and every animal ID. Verify custody intervals and applicable contract criteria against the matched entry and exit live weights and measured development evidence. Record authorized acceptance or the actual exception fate and link repeat attempts. | Item(s); kg; d | Each intake, movement, weighing, exception and handback | Intake through accepted handback or other actual closure | Declared rearing unit and matching handback gate | Reconcile grouped outcomes and distinct animal-days within cohort | Signed contract, tag record, scale verification and acceptance or disposition evidence |
| cp_feed_bedding | heifer_rearing | Feed and bedding supply and use | Materials and stock ledger | cohort_id; interval; pen_or_parcel; supplier; provider_party; product; lot_id; mass_as_fed; dm_fraction; refusal; loss; opening_stock; received; returns; closing_stock; bedding_used; forage_method | Use scale, supplier and inventory records for each actual product. Separate intake and losses from issued feed. Record a traceable same-lot dry-matter fraction. For grazing record forage supply and product-specific intake estimates with calculation evidence. | kg as-fed; kg DM | Each material movement, measurement and grazing interval | Matched in-gate cohort and attributable supply periods | Included pens, parcels and linked forage supply activities | Balance each lot. Summarize by attributable cohort and type of use. | Weigh tickets, supplier records, dry-matter evidence, inventories and parcel records |
| cp_site_utilities | heifer_rearing | Water, electricity, fuel and shared loads | Meter and equipment records | cohort_id; site_id; source; meter_id; reading_start; reading_end; time_start; time_end; multiplier; fuel_grade; litres; task; measured_pool; causal_driver; other_share | Read matched meters or checked equipment records. Document measured duty power and time for common electricity loads. Reconcile fuel issues with equipment use and record each water supply separately. | m3; kWh; L | Each matched interval and fuel issue | Actual custody, setup and attributable closeout | Included equipment and documented common source pools | Sum dedicated use and nonoverlapping shares of common loads | Meter map and readings, fuel records, task logs and pool reconciliation |
| cp_manure_n_and_refusals | heifer_rearing | Feed refusals and site N pathways by actual fate | Feed weighings and dry-matter samples, manure stock and transfer ledger, site and laboratory records | Cohort, housing or pasture intervals, feed lot and offered and refused mass and dry matter, reuse or waste receiver, manure route ID, stage deposits, volatile solids and excreted N and TAN basis, additional N entering residue streams, stock and transfers, assigned mass, pathway, actual destination or release, identified substance, volume or outlet flow, test basis and uncertainty | Trace refusals by physical state and disposal. Follow measured or defensibly estimated excretion N by distinctly housed and grazed periods. Track housing and store N after losses, internal transfers and terminal destination. For environmental release collect compound-resolved measurements or an applicable species-specific nitrogen flow estimate with actual system and receiving basis. | kg as-fed, kg DM, kg N, kg substance, m3 | Each relevant feed issue and collection, source interval, stock cutoff and residual handoff | Actual matched cohort, with attributable closeout and separately evidenced treatment boundary | Included housing, actual pasture and stores, first transfer and documented direct receiving points | per reference flow | Weigh and dry-matter evidence, nitrogen balance and field assignment, receiving records, analyte and method and uncertainty |
| cp_rearing_diesel | heifer_rearing | Equipment fuel supply and actual combustion | Engine, supplier, refill, meter, stock and operation evidence | Equipment ID, engine class, age and power, actual work and idle by task, fuel batch and grade or blend, density and lower heating value, sulfur and carbon origin, opening and closing stock, receipts or transfers, measured actual fuel use and handling loss, controls and active aftertreatment, supplier coverage, emission method | Reconcile actual engine burn and evidenced unburned loss against stock, refunds and shared tasks. Verify a representative source test or match factor to actual engine and operating and control state. Separate any independently modeled forage work or animal transport and match each eligible equipment load to the same cohort. | L, kg, MJ, kWh of work, h | Each refill, task and matched operating state or measurement interval | Same custody and eligible closeout period as the qualified cohort | Only actual included on-site machines and fuel handling points | per reference flow | Verified meters, stock and tasks, supplier specifications, actual engine and emission evidence and boundary overlap checks |
| cp_fates_emissions | heifer_rearing | Residual destination and measured or estimated emissions | Route, stock and emissions ledger | cohort_id; interval; housing_or_pasture; stream_id; state; opening_stock; generation; closing_stock; gross; tare; volume; density; animal_days; volatile_solids; nitrogen_basis; receiving_stage; receipt_id; gas; compartment; method_version; factor_scope; uncertainty | Record and reconcile custody dispositions, residual generation, internal movement, storage, measured transfer and receiver. Characterize actual manure routes and collect evidence for gas measurement or an applicable calculation, including site conditions, period, nitrogen and volatile solids where required. | kg; m3; animal-days; kg by emitted gas | Each transfer, inventory cutoff and emission interval | Custody and evidenced later attributable treatment or releases | Actual housing, parcels, stores, treatment stages and receiver gates | Reconcile by stream, route, substance and compartment, with transfers documented once | Stock and receiver records, direct measurements or evidenced activity and applicable factors |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| reconcile_animals | accepted_rearing_stage | For T unique admitted animal-stages, reconcile T = N + U + D + P, where N is accepted same-animal handback, U is other closed live dispositions, D is deaths in custody, and P is open cases. Log refusals before admission separately. Repeat care or handback updates the same event. Normalize a closed cohort only where N > 0. Bridge liabilities and activity of open cases across cutoffs until closure. | cp_custody | Matched accepted count N and cohort disposition balance | `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020` |
| animal_days_by_stratum | heifer_rearing | Sum nonoverlapping actual custody intervals as animal-days by housing or parcel and period, converting partial days using traceable start and end times. Include elapsed in-gate intervals of animals that later die, are removed or fail acceptance. Keep open cases identifiable for the cutoff bridge. | cp_custody | Animal-days by animal group, route and interval | `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure` |
| derive_resource_quantities | heifer_rearing | Reconcile each actual input and stock state. For feed, multiply as-fed mass by the matching dry-matter fraction for dry mass and separate losses from intake. A meter interval is end minus start times its verified multiplier. The attributable common share is measured interval use times cohort driver divided by total driver over that interval. Reconcile attributed, excluded and unassigned shares against the meter. | cp_feed_bedding; cp_site_utilities; cp_custody | Actual attributable cohort quantities by exchange | `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure` |
| derive_emission_pathways | heifer_rearing | Use measured enteric CH4 or sum category- and interval-specific animal-days times a compatible documented daily factor. Convert an annual factor using the number of days in its reference year. Measure or calculate manure CH4 and N2O with an appropriate method and actual route-specific activity, including volatile solids and nitrogen evidence as applicable. Apply managed-soils accounting to N2O from actual pasture deposition. Trace emitting stages and any indirect pathways to the relevant receiving process once, with no overlap with linked treatment inventories. | cp_custody; cp_feed_bedding; cp_fates_emissions | Cohort gas quantities by pathway and compartment | `ipcc-2019-livestock-manure`; `ipcc-2019-managed-soils` |
| reconcile_residuals | heifer_rearing | Check opening and closing stock, generation, internal movements, actual external transfers and in-scope treatment by stream and state. Net weighed mass is gross minus tare. Document density for any mass calculated from measured volume. Keep unresolved fates and unweighed streams visible. Measure exports independently of animal headcount, weight gain and total estimated excretion. | cp_custody; cp_fates_emissions | Verified residual transfers, stock and route coverage | `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure`; `ipcc-2019-managed-soils` |
| reconcile_feed_refusal_and_manure_n | Actual feeding and manure nitrogen fates | Reconcile weighed feed and refusal on matching as-fed and dry-matter bases against actual intake, closing stock, usable return, reuse, separate discard and any documented inclusion in a combined stream. Allocate measured or method-supported excreted N by actual housing and pasture intervals. Treat pasture deposition under managed soils and route housing N through actual collection, storage, treatment or transfer. For each stage reconcile incoming N and opening stock to closing and transferred stock and independently supported lost N, preserving TAN separately when the method requires it. Keep aggregate volatilized and leached N as inputs to the applicable indirect N2O method, without reporting aggregate N as a specific emitted compound. Keep the same source and interval out of any linked downstream treatment inventory that already accounts for it. | cp_manure_n_and_refusals, cp_custody, cp_feed_bedding, cp_fates_emissions, derive_emission_pathways | Verified feed destinations and stage-resolved manure N balance | heifer-grass-silage-intake-study, eea-2023-manure-nh3, ipcc-2019-livestock-manure, ipcc-2019-managed-soils |
| manure_species_release_basis | manure_ammonia_air, manure_nitrate_to_freshwater | Use measured NH3 mass or a matching NH3-specific manure or pasture N-flow method. Convert only confirmed NH3-N to NH3 using M(NH3)/M(N). For verified nitrate reaching freshwater use actual measured mass or multiply matched concentration in mg/L by discharged m3 and 10^-3 for kg. If the assay confirms nitrate as N, convert the nitrate-specific result by M(NO3)/M(N). Keep unassigned analyte and missing volume separate from actual zero. Use only the documented actual release and attributable share. Divide each supported exchange by positive N through normalize_service. | cp_manure_n_and_refusals, reconcile_feed_refusal_and_manure_n, cp_fates_emissions | kg of each confirmed released species in its actual receiving medium | eea-2023-manure-nh3, ipcc-2019-livestock-manure, ipcc-2019-managed-soils |
| reconcile_rearing_diesel_and_exhaust | On-site diesel supply and actual engine exhaust | Reconcile receipts and opening stock to actual burn, closing stock, usable returns or custody transfers and documented losses. Include attributable actual engine use plus documented attributable unburned losses once in the fuel input. Keep unused or held volumes and documented handling loss out of exhaust activity, tracing cause and fate. Use measured exhaust or factors matched to actual equipment class, engine and load, fuel, work units and controls. For SO2 use actual sulfur and justified source-method partition before converting sulfur to compound mass, or use actual measured SO2. Separate supported fossil and biogenic carbon and any evidenced aftertreatment source. If linked fuel use or equipment datasets already include the same direct emissions, account for each source once. Exclude separately linked feed production and off-site transport from the actual engine ledger. | cp_rearing_diesel, cp_site_utilities, normalize_service | Attributable supplied L, actual burned fuel and each exhaust species mass before normalization | ipcc-nonroad-diesel-2006, epa-nonroad-diesel-rearing |
| normalize_service | accepted_rearing_stage | Divide each single attributable exchange total by N once. Use the matched closed cohort, including applicable operations, failed outcomes and residual closeout. For compatible cohorts divide summed exchange totals by the sum of nonoverlapping accepted counts. Retain the unnormalized totals and interval evidence. | cp_custody; cp_feed_bedding; cp_site_utilities; cp_fates_emissions | Inventory per accepted rearing stage | `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_same_animal | Contract and animal | Verify continuous title, same-animal handback, matched weights and agreed development evidence. Preserve authorization, failures, early closures and repeated attempts. | Contract, animal movement history, contemporaneous observations and acceptance or other disposition evidence |
| dq_cohort_attribution | Foreground sources and loads | Match the site's observation periods and collection coverage to the cohort. Record feed, housing, grazing, water, stock and route distinctions and uncertainty in the causal drivers. Describe missing observations and their effect on coverage. | Scale and meter checks, lot and event ledgers, reconciled shared pools and inventory boundaries |
| dq_fate_and_emissions | Residuals and emissions | Distinguish measured gas from site-calculated and factor-based estimates. Verify actual temporal coverage, compartments, receiver and treatment path. Distinguish an evidenced zero from a missing observation or unverified fate. | Receiver and inventory records, monitoring, compatible method and factors, and coverage notes |
| dq_quantity_evidence | All stages and exchanges | Use actual stage and site evidence for quantities and rates. The listed sources provide no transferable range per accepted stage, default growth or feed target, or default mortality limit. | Actual duration, measured weights and site quantities, observed loss dispositions, emission methods and uncertainty |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| check_contract_scope | heifer_rearing | Verify paid full operation of the relevant rearing unit, retained customer ownership and the post-weaning and pre-breeding gates. Check separate veterinary, trading, transport and support activities for boundary overlap. | `unsd-cpc-3-0-explanatory-notes-2025`; `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020` |
| check_gate_count | accepted_rearing_stage | Require 1 Item(s) per reference with unique same-animal handbacks, authorized acceptance and a reconciled positive N. Check body weights, stage dates, observed development, loss, other closures and custody duration against actual records. An invoice is cross-check evidence. | `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020` |
| check_cohort_totals | heifer_rearing | Check that each exchange numerator matches the cohort and the in-scope activities and residuals of its accepted and other closed cases. Verify shared pools, inputs and one normalization. Flag unknown coverage or an unmatched open-case bridge. | `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure` |
| check_fate_emissions | heifer_rearing | Require actual transfer or retained-stock evidence and separate compatible enteric and manure pathway accounting. Recheck each receiving treatment gate, gas mass unit and coverage of direct, indirect and linked-stage emissions. Treat missing or overlapping material routes as an inventory gap. | `ipcc-2019-livestock-manure`; `ipcc-2019-managed-soils` |
| check_manure_and_diesel_sources | Manure nitrogen, refused feed and actual diesel coverage | Verify intake and separate refused-feed disposition, excreted and additional residual N and distinct actual pasture, housing, storage and transfer paths. Require independently supported species identity and receiving medium for each accounted direct release, and maintain an explicit coverage gap for unmeasured applicable forms. Check actual on-site fuel burn, stock, duty and controls, carbon and sulfur basis and compatible supplier coverage without repeated tailpipe or downstream treatment loads. | eea-2023-manure-nh3, ipcc-2019-livestock-manure, ipcc-2019-managed-soils, ipcc-nonroad-diesel-2006, epa-nonroad-diesel-rearing |
| check_native_identity | accepted_rearing_stage | Verify the selected service product flow, count property compatibility and every native exchange's actual identity, unit and relevant compartment before releasing native data for this service. The evidence applies within the environmental inventory boundary. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific foreground unit process per accepted contract rearing stage before breeding |
| downstream_use | One linked service input in a customer's larger herd or milk study |
| allowed_use | Matched stage, cohort, scope and actual rearing and treatment route. Comparisons require equivalent gates, resource data coverage and data quality. |
| excluded_use | Whole-animal or milk footprint, other stages or sites, and feeding, veterinary, welfare, breeding or regulatory assessment |
| required_metadata | Reference qualifiers, actual physical resource and treatment evidence, observed period and responsible parties, case disposition and linked dataset coverage |
| required_quality_disclosure | Site and cohort completeness, losses and open cases, shared-load attribution, transport and capital, emission and treatment coverage, exchange and fate gaps |
| update_trigger | New stage or gate, material changes in site or manure management, or verified activity, treatment or exchange evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-0-explanatory-notes-2025 | official_guidance | [UNSD Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025, p. 463](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=463) | Fee operation of a farm animal production unit and separate husbandry support and veterinary scope. |
| penn-state-heifer-contracting-2025 | extension_guidance | [Penn State Extension, Dairy Heifer Contracting Fundamentals, 2025 update, Types of Contracts and Contract Contents](https://extension.psu.edu/dairy-heifer-contracting-fundamentals) | Full fee contract versus sell/buy-back, animal identity, gate, body and duration evidence, animal losses and other exceptions. |
| cafre-contract-heifer-rearing-2020 | extension_guidance | [College of Agriculture, Food and Rural Enterprise, Contract Dairy Heifer Rearing, 19 May 2020, contract roles and return dates](https://www.cafre.ac.uk/2020/05/19/contract-dairy-heifer-rearing/) | Daily stock management, feed, water, housing and electricity, contracted handback and evidence of development. |
| heifer-grass-silage-intake-study | literature | [Zanton and Heinrichs (2008), Rumen Digestion and Nutritional Efficiency of Dairy Heifers Limit-Fed a High Forage Ration, Abstract and Materials and Methods](https://www.journalofdairyscience.org/article/S0022-0302%2808%2971072-5/fulltext) | Primary heifer study confirms grass silage ration use and observable feed refusals. Collection and receiver quantities require actual rearing evidence. |
| eea-2023-manure-nh3 | method_factor | [EMEP/EEA 2023 Guidebook, 3.B Manure Management, §§2.1.1 and 3.4.1](https://www.eea.europa.eu/en/analysis/publications/emep-eea-guidebook-2023/part-b-sectoral-guidance-chapters/3-agriculture/3-b-manure-management-2023/@@download/file) | Actual manure-system and stage-specific ammonia evidence, using analytical or method-matched nitrogen flows and reporting NH3 separately. |
| epa-nonroad-diesel-rearing | method_factor | [US EPA MOVES3.0.2, Exhaust and Crankcase Emission Factors for Nonroad Compression-Ignition Engines, §§2–9 and 11](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | Applicable equipment classes, controls, duty adjustment, actual sulfur assumptions and exhaust size fractions. No factor is transferred to an unidentified engine. |
| ipcc-nonroad-diesel-2006 | method_factor | [IPCC 2006 Guidelines, Vol. 2, Ch. 3, §§3.2.1.1 and 3.3.1](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | Matching observed engine activity and actual fuel type, GHG coverage and fossil versus biogenic carbon origin. |
| ipcc-2019-livestock-manure | method_factor | [IPCC 2019 Refinement, Volume 4 Chapter 10, Emissions from Livestock and Manure Management, sections 10.2–10.5](https://efdb.ipcc-nggip.iges.or.jp/public/2019rf/pdf/4_Volume4/19R_V4_Ch10_Livestock.pdf) | Growing dairy replacement heifer category, actual animal activity, enteric and manure methane, manure nitrous oxide and coordination with managed soils. |
| ipcc-2019-managed-soils | method_factor | [IPCC 2019 Refinement, Volume 4 Chapter 11, managed soils emissions, section 11.2](https://efdb.ipcc-nggip.iges.or.jp/public/2019rf/pdf/4_Volume4/19R_V4_Ch11_Soils_N2O_CO2.pdf) | Grazing deposition nitrous oxide pathways distinct from housing collection and managed manure processes. |
