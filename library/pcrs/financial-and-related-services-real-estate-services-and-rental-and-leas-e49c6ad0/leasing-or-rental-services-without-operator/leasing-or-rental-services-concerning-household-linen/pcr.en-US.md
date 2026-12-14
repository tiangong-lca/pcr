---
status: candidate
content_maturity: authored_methodology
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-household-linen
language: en-US
sync_with: pcr.zh-CN.md
---

# Leasing or rental services concerning household linen

## 1. Scope and Applicability

This method covers operational household linen rental across brands and materials, stratified by bed, table, bath and other actual linen functions. The provider retains the textile asset while a user receives qualified functional availability for an agreed interval. Laundry-only contracts for customer-owned linen do not become rental merely because collection is included. UN CPC establishes classification; the historical JRC textile-service discussion supports distinguishing ownership, cleaning, repair and take-back, not a universal rental inventory. [un-cpc-3-2025; jrc-textile-services-2017]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-household-linen |
| classification_refs | CPC 3.0 73250; classification context only |
| covered_products | Household bed linen, table linen, bath linen and other demonstrated household linen functions; all brands, fibres, mixtures, coatings, dimensions and service formats with separate strata |
| excluded_products | Financial leasing; sale of linen; standalone customer-owned laundry; clothing/footwear rental; furniture and mattresses; ambiguous articles pending category review |
| representative_product | One precisely specified cotton flat-sheet rental obligation is an illustrative stratum only; tablecloths, napkins, towels and other linen require their actual compositions and functions |
| production_route | Asset acquisition and pool management → actual preparation/cleaning/repair → qualified issue and availability → collection/reuse or retirement; responsibilities contract-specific |
| market_state | Operational rental with item return/availability obligations; cleaning may be provider, subcontractor or customer duty |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Functional availability of one household linen article in a declared stratum |
| How much | One accepted rental obligation, quantified as 1 Item(s); Q is count of compatible accepted obligations in the study interval |
| How well | Declared function, dimensions/coverage, composition, condition, cleanliness/hygiene specification and actual acceptance; unlike functions are not interchangeable |
| How long or cycle | Exact contractual start/end and T hours; disclose interruptions and required replenishment/cleaning duties. T has no universal default |
| reference_flow_link | service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Household linen rental service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | function; article dimensions; fibre/component composition; dry mass method; cleanliness and hygiene acceptance; start/end and T; cleaning/repair/delivery responsibilities; interruption rule; Q and IDs; pool history and capacity; provider/geography; treatment status |

Required qualifiers must be declared in the foreground package metadata or linked process/reference-flow notes. Count property/unit support does not verify the unresolved rental service flow identity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `m_service` | Reference service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count distinct accepted obligation IDs; one stratum and T. Q is not kg washed, issued pieces or item-hours. |
| `m_conversion` | Batch to service bridge | Mass | kg | Measure dry mass per actual article/lot and batch-pass IDs; allocate actual kg-based operations to obligations before one division by Q. No fixed kg-to-item conversion. |
| `m_energy` | AC electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Measured kWh × 3.6 = MJ; retain original meter interval and unit-group conversion. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified new and existing linen/capital stock with original native inventories, past postings and carried residuals; no burden-free opening pool |
| starting_condition_role | Accounting checkpoint, not exclusion of manufacture |
| product_classification_scope | CPC 3.0 73250 |
| recursive_input_rule | Same-category subcontract rental uses one qualified supplier inventory and explicit disjoint boundary; do not recursively count its physical pool or cleaning again |
| upstream_dataset_requirement | Pin actual textile, chemical, energy, machinery and service supplier scope, native reference basis and data quality; unresolved upstream boundary remains a gap |
| disclosure | Ownership and duty map; new/existing stock; all beneficiary history; actual batch routes; gaps, scenarios, losses and treatment completion |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `b_category` | All household linen rental | Include bed, table, bath and other household-linen functions across brands and natural, synthetic and mixed compositions. Resolve ambiguous interior textiles by actual function and UN boundary; do not treat every interior textile as household linen. The cotton sheet cards are illustrative instantiations, not category limits. Separate clothing/footwear, mattresses/furniture, financial leasing, textile sale and standalone customer-owned laundry. | `un-cpc-3-2025`; `jrc-textile-services-2017` |
| `b_lifecycle` | Contract-specific service | Include textile manufacture, upstream materials, pool/capital assets, actual preparation, laundry/drying/ironing, repair, issue/collection transport, packaging, use duties, losses and retirement/treatment. Declare provider, subcontractor and customer responsibilities separately. A customer-duty activity causally required to realize the chosen function remains in the complete system with a linked inventory or explicit incomplete coverage; billing alone cannot remove it. | `jrc-textile-services-2017` |
| `b_chemistry` | Actual process route | Do not infer a wet recipe, dry-cleaning solvent, bleach, disinfection condition, wastewater technology, recycling or incineration from the category. Verify composition, dose, technology, hygiene performance and operator; add every actual atomic material, solvent, coating, waste and species. Unknown routes remain unresolved. JRC2017 is historical voluntary procurement context, not current law or universal thresholds/lifetime. | `jrc-textile-services-2017` |
| `b_representation` | Every linked supplier and internal operation | Choose native product/service inventory, supplier linked dataset or expanded elementary/resource vector for each disjoint boundary. Allocate the remaining native inventory/vector before upstream expansion, preserve vector components and supplier boundary, and normalize once to Q. Never add full supplier service and its expanded energy/materials/emissions, internal transfers, or already posted manufacture a second time. | `jrc-textile-services-2017` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `pool` | Textile pool and capital assets | required | Every service; exemplar assets conditional on actual configuration | Manufacture, stock, repair and unposted capacity ledger | Allocated native inventory; final output 1 Item(s) via Q |
| `laundry` | Actual cleaning, drying and finishing | conditional | Actual duty assigned to provider, subcontractor or customer during defined service scope | Actual batch operations; not rental denominator | Allocated native inventory; final output 1 Item(s) via Q |
| `delivery` | Issue, collection and service acceptance | required | Every service, including customer collection when it occurs | Reference output and associated logistics | Allocated native inventory; final output 1 Item(s) via Q |
| `retirement` | Retirement and treatment obligation | conditional | Generation, carried waste or independently evidenced lifetime obligation exists | Responsibility-preserving disposition and treatment | Allocated native inventory; final output 1 Item(s) via Q |

The following chemically/physically specific cards initialize actual routes only. They are not a recipe, default material mix or completeness assertion. Instantiate each other actual linen, component, utility, packaging, chemical, capital asset, waste and emission as its own atomic row with an owned collection protocol; unknown composition or service boundary blocks complete coverage. All card amounts below are native allocated interval totals divided once by accepted compatible Q, except the reference output of 1 Item(s).

### Process: Textile pool and capital assets (`pool`)

#### Inputs

##### Product flows

###### Cotton woven flat sheet (`sheet`)

Exemplar only when this exact article occurs. Record N0 new articles and lot mass M; allocate the remaining native manufacture inventory by asset ledger, never one new sheet per rental. Other actual linen articles require their own atomic cards.

- Selected flow: Cotton woven flat sheet
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: As defined above; allocated native quantity / Q once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_pool`
- Sources: `jrc-textile-services-2017`

###### Cotton terry bath towel (`towel`)

Bath-function stratum only when actual specification is cotton terry towel; measure dimensions, dry mass, absorbency/cleanliness acceptance, N0 and carried ledger. No equivalence to a sheet.

- Selected flow: Cotton terry bath towel
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: As defined above; allocated native quantity / Q once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_pool`
- Sources: `jrc-textile-services-2017`

###### Polyester woven tablecloth (`tablecloth`)

Table-function stratum only when actual specification is polyester woven tablecloth; measure table coverage, dimensions, finish, dry mass, N0 and ledger. Other compositions require separate concrete cards.

- Selected flow: Polyester woven tablecloth
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: As defined above; allocated native quantity / Q once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_pool`
- Sources: `jrc-textile-services-2017`

###### Cotton woven repair patch (`patch`)

Conditional on cotton repair. Weigh each patch lot consumed and retain composition. Each repair event owns its original native inventory/vector I0_repair, representation and boundary, immutable prior postings H_repair, carried R_repair and all beneficiary/phase records under cp_repair and c_asset. Post only the current phase share of R_repair, then divide once by its compatible Q; never repeat acquisition or H_repair. Missing repair history remains a gap. The repaired article retains its separate manufacture ledger.

- Selected flow: Cotton woven repair patch
- Flow property / unit: Mass / kg
- Amount rule: As defined above; allocated native quantity / Q once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_repair`
- Sources: `jrc-textile-services-2017`

###### Industrial washing machine (`washer`)

Conditional in-house capital asset. Record N0 machines in exact configuration and their supplier inventory or expanded vector, full usage history and remaining capacity. Allocate only the unposted balance; add dryers, ironers, buildings and containers as distinct actual assets.

- Selected flow: Industrial washing machine
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: As defined above; allocated native quantity / Q once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `jrc-textile-services-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_washer)
  - Upper: max(H_washer)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for washer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Actual cleaning, drying and finishing (`laundry`)

#### Inputs

##### Product flows

###### Alternating current (`wash_electricity`)

Use separate washing, drying and ironing line/batch meter differences; subtract documented export, not standby. Convert measured kWh × 3.6 to MJ; identify provider, region, voltage and losses independently.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: As defined above; allocated native quantity / Q once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `jrc-textile-services-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wash_electricity)
  - Upper: max(H_wash_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for wash_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mains water (`water`)

Meter actual makeup water; recycled internal water is a separate internal balance, not a second purchase. Convert volume with measured density and temperature.

- Selected flow: Mains water
- Flow property / unit: Mass / kg
- Amount rule: As defined above; allocated native quantity / Q once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water`
- Sources: `jrc-textile-services-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water)
  - Upper: max(H_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased saturated steam (`steam`)

Only if purchased steam crosses boundary. Record metered mass, pressure, temperature and return condensate enthalpy; net MJ from measured state tables. Do not also include its supplier boiler fuel.

- Selected flow: Purchased saturated steam
- Flow property / unit: Energy / MJ
- Amount rule: As defined above; allocated native quantity / Q once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_steam`
- Sources: `jrc-textile-services-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_steam)
  - Upper: max(H_steam)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for steam
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Natural gas (`gas`)

Only actual on-site combustion. Meter fuel volume corrected for stated conditions and measured/supplier net calorific value; purchased steam and the same boiler fuel are exclusive representations.

- Selected flow: Natural gas
- Flow property / unit: Energy / MJ
- Amount rule: As defined above; allocated native quantity / Q once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `jrc-textile-services-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_gas)
  - Upper: max(H_gas)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for gas
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sodium carbonate, anhydrous (`carbonate`)

Conditional actual laundry alkali. Weigh consumed formulation and verified sodium carbonate mass fraction; represent other constituents separately and do not count both full mixture and ingredients. No universal dose.

- Selected flow: Sodium carbonate, anhydrous
- Flow property / unit: Mass / kg
- Amount rule: As defined above; allocated native quantity / Q once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_chemical`
- Sources: `jrc-textile-services-2017`

###### Hydrogen peroxide (`peroxide`)

Conditional actual bleaching. Record consumed solution, concentration and solvent water; active mass only on this card. Hygiene efficacy and compatibility require actual specification, not this PCR.

- Selected flow: Hydrogen peroxide
- Flow property / unit: Mass / kg
- Amount rule: As defined above; allocated native quantity / Q once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_chemical`
- Sources: `jrc-textile-services-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_peroxide)
  - Upper: max(H_peroxide)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for peroxide
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sodium linear alkylbenzene sulfonate (`surfactant`)

Conditional verified formulation constituent. Record actual active fraction and balance to mixture consumption; an undisclosed commercial detergent is a chemistry gap, not evidence this molecule occurs.

- Selected flow: Sodium linear alkylbenzene sulfonate
- Flow property / unit: Mass / kg
- Amount rule: As defined above; allocated native quantity / Q once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_chemical`
- Sources: `jrc-textile-services-2017`

#### Outputs

##### Waste flows

###### Laundry wastewater (`effluent`)

Measure discharged effluent, composition and retained moisture separately; link generating batches and original Q to storage, dispatch, receipt and completed treatment. Treatment route and operator remain evidence-specific.

- Selected flow: Laundry wastewater
- Flow property / unit: Mass / kg
- Amount rule: As defined above; allocated native quantity / Q once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_effluent`
- Sources: `jrc-textile-services-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_effluent)
  - Upper: max(H_effluent)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for effluent
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cotton lint waste (`lint`)

Only cotton lint actually captured. Weigh dry lint and moisture with source-lot link; mixed-fibre lint requires its own concrete composition card. Retain uncollected fibre release as a gap until measured/modelled.

- Selected flow: Cotton lint waste
- Flow property / unit: Mass / kg
- Amount rule: As defined above; allocated native quantity / Q once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_lint`
- Sources: `jrc-textile-services-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_lint)
  - Upper: max(H_lint)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for lint
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Carbon dioxide, fossil, to air (`co2`)

Conditional on direct combustion. Use fuel-specific measured carbon balance including oxidation and carbon in other outputs, or species-specific stack measurement; no default factor is prescribed.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: As defined above; allocated native quantity / Q once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_emission`
- Sources: `jrc-textile-services-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_co2)
  - Upper: max(H_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Methane, fossil, to air (`ch4`)

Only verified unburnt methane or leakage. Use methane-specific concentration and gas-flow/time measurement or a technology-specific model with documented factors. Never copy the CO2 carbon-oxidation formula.

- Selected flow: Methane, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: As defined above; allocated native quantity / Q once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_emission`
- Sources: `jrc-textile-services-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ch4)
  - Upper: max(H_ch4)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ch4
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Water vapour, to air (`water_vapour`)

Actual evaporation during washing/drying/ironing, from a measured moisture/water balance with uncertainty; do not infer it as all purchased water minus effluent without retained moisture, leaks and other outputs.

- Selected flow: Water vapour, to air
- Flow property / unit: Mass / kg
- Amount rule: As defined above; allocated native quantity / Q once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_evaporation`
- Sources: `jrc-textile-services-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_vapour)
  - Upper: max(H_water_vapour)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_vapour
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Issue, collection and service acceptance (`delivery`)

#### Inputs

##### Product flows

###### Road freight transport by truck (`truck`)

Supplier t.km representation only for loaded freight. For each leg use one verified boundary mode: S includes the evidenced empty-return/repositioning burden in the supplier t.km dataset, so no separate empty-leg exchange or expansion is added for the same coverage; V excludes those actual empty legs and links them to empty_truck as measured vehicle.km, or to its disjoint actual expanded inventory. Verify supplier load, empty-distance assumptions and coverage against the represented route. Unknown/partly specified inclusion is a boundary gap, not zero and not permission to add the full empty route. Measure every outbound, dirty-return and repositioning leg and all causing jobs. Fully expanded in-house representation replaces both overlapping supplier services once with individual fuel, vehicle/assets, maintenance and species-specific emissions. Never invent payload to turn empty travel into t.km.

- Selected flow: Road freight transport by truck
- Flow property / unit: Goods transport / t.km
- Amount rule: As defined above; allocated native quantity / Q once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_route`
- Sources: `jrc-textile-services-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_truck)
  - Upper: max(H_truck)
  - Unit: t.km
  - Basis: Per reference flow, independently screened by qa_matched_records for truck
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Empty road freight truck repositioning service (`empty_truck`)

Conditional mode V only: actual empty truck legs excluded from the selected supplier loaded-freight boundary. Collect native vehicle.km for every identified empty leg, allocate its complete distance/burden to all causing jobs by documented weights summing to one, then map each job to its original compatible service Q. Use one compatible vehicle.km supplier inventory, or expand that boundary once into actual fuel/assets/maintenance/species emissions; do not add both. With mode S this overlapping row is not applicable. Missing supplier boundary or causal weights remains unresolved; zero payload does not make vehicle travel zero.

- Selected flow: Empty road freight truck repositioning service
- Flow property / unit: Vehicle distance / vehicle.km
- Amount rule: allocated actual empty vehicle.km / Q once; no fictitious payload or t.km
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_route`
- Sources: `jrc-textile-services-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_empty_truck)
  - Upper: max(H_empty_truck)
  - Unit: vehicle.km
  - Basis: Per reference flow, independently screened by qa_matched_records for empty_truck
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Low-density polyethylene film (`film`)

Conditional single-use wrapping. Weigh film issued less verified unused returns, include torn and failed wrapping; reusable bags use an independent asset ledger.

- Selected flow: Low-density polyethylene film
- Flow property / unit: Mass / kg
- Amount rule: As defined above; allocated native quantity / Q once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_film`
- Sources: `jrc-textile-services-2017`

#### Outputs

##### Product flows

###### Household linen rental service (`service`)

Output Q distinct accepted qualified linen availability obligations. Issue counts, replacements and laundry passes do not increase Q; all burdens of failed delivery, rework and substitutes remain assigned to their causing service or disclosed failed-service pool.

- Selected flow: Household linen rental service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_service`
- Sources: `jrc-textile-services-2017`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Retirement and treatment obligation (`retirement`)

#### Inputs

##### Product flows

###### Mechanical recycling treatment of discarded cotton woven flat sheet (`cotton_recycle`)

Only independently evidenced completed mechanical recycling of this material at identified operator. Use supplier-native kg treated, or expand once into actual route exchanges; no route default or avoided virgin credit. Stored/sent/accepted-only loads stay pending.

- Selected flow: Mechanical recycling treatment of discarded cotton woven flat sheet
- Flow property / unit: Mass / kg
- Amount rule: As defined above; allocated native quantity / Q once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treatment`
- Sources: `jrc-textile-services-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cotton_recycle)
  - Upper: max(H_cotton_recycle)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cotton_recycle
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Discarded cotton woven flat sheet (`retired_cotton`)

Exemplar only for actual retired cotton sheets. Weigh dry discarded mass, residual moisture and disposition; reconcile opening stock plus additions minus transfer/use losses and closing stock. Waste generation is not completed recovery.

- Selected flow: Discarded cotton woven flat sheet
- Flow property / unit: Mass / kg
- Amount rule: As defined above; allocated native quantity / Q once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `jrc-textile-services-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_cotton)
  - Upper: max(H_retired_cotton)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_cotton
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `a_pool` | Reusable linen and shared capital | For each acquisition component keep native N0, immutable past postings H, remaining unposted inventory/vector R, all previous beneficiaries and prospective eligible capacity C. Assign phase share R × d/C with compatible measured driver d, sum drivers over every user/contract and residual capacity; include standby, failed cleaning/delivery, reserve and idle stock in the causal pool. Revise C prospectively with R conserved; never rewrite H or recreate N0. At retirement distribute any irreversible unused R to all causal beneficiaries with versioned adjustment; no negative credit for unused capacity. Missing history is a quantified gap, not zero. | `jrc-textile-services-2017` |
| `a_operations` | Laundry, logistics and repair | Subdivide by measured line/batch/job first. Allocate common actual batch energy/water/chemical and idle/rework burdens over all benefiting jobs using documented causal driver, e.g. measured dry mass only within compatible cleaning-route/finish strata; fractions sum to one including other customers. Link every job through obligation IDs to Q. Kg washed includes repeated passes and is never equated to rental items or duration. Repair and added asset improvements have their own original native inventory/vector, representation boundary, immutable H, carried R and all-beneficiary phase/capacity/version ledger. Apply c_asset to the repair component before one division by its phase Q; never repost historical repair H. At retirement/loss adjust the unused repair R to all causal beneficiaries, separately from the article manufacture ledger; missing history blocks complete coverage. | `jrc-textile-services-2017` |
| `a_treatment` | Waste responsibility and lifetime obligations | Keep generation, storage, dispatch, receipt, actual completed treatment and pending/scenario distinct by waste ID. Operating treatment belongs to original generating jobs/Q, even if older waste is treated now; it must not inherit textile/equipment lifetime shares. Replace the matched scenario with actual once, or post a versioned actual-minus-scenario delta once, retaining past Q and avoiding duplicate physical flows. Only an independently documented durable lifetime obligation may use its own native L0, H, R and matched beneficiary capacity; it cannot borrow manufacture fractions. Distinguish supplier treatment inventory from expanded exchanges. No automatic reuse/recycling or avoided-production credit. | `jrc-textile-services-2017` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_pool` | `pool` | Each actual linen article and existing-stock ledger | Primary log and linked calculation | asset_id; supplier_lot; N0; dry_mass; composition; receipt; historic_postings; R; capacity; beneficiary_ids; retirement | Count/barcode each article; calibrated dry weighing; reconcile acquisition and transfers against upstream boundary | Item(s); kg | Each receipt/use/phase/retirement | Whole study interval plus matched historical and completion intervals | Named site, supplier and all causal beneficiaries | per reference flow | Calibration, invoices/specifications, signed logs, reconciliations and versioned responsibility ledger |
| `cp_repair` | `pool` | Cotton repair patch and own repair-event ledger | Primary log and linked calculation | repair_event_id; patch_lot; composition; gross/tare; unused_return; article_id; event_date; original native I0_repair/vector and units; representation; supplier_boundary; prior H_repair and posting_versions; carried R_repair; all historical/current/future beneficiary_ids; compatible driver; phase d; phase/current/remaining capacity C; prospective_revision_version; phase_postings; retirement/loss residual and adjustment beneficiaries | Weigh physical issue/return once and verify composition; reconcile supplier/native or expanded repair inventory without duplication. Recover retained original event and signed versioned historical postings; I0_repair = H_repair + R_repair componentwise. Meter compatible use drivers for all beneficiaries including failed/idle; calculate current phase remaining-only share using c_asset before one Q normalization. Preserve H and reconcile prospective capacity changes and terminal residual. Missing history or driver is unresolved, never reconstructed as zero | kg; each other native vector component in its own unit | Each repair, phase posting, capacity revision and retirement/loss | Original repair event through complete beneficiary history and all posting/terminal intervals | Named site, supplier and all historical/current/future causal beneficiaries | per reference flow | Calibrated issue/return, composition/specification, original I0 and representation boundary, signed versioned H/R and beneficiary/capacity ledgers, terminal reconciliation |
| `cp_capital` | `pool` | Washing-machine capital ledger | Primary log and linked calculation | machine_id; configuration; N0; supplier_inventory; expanded_vector_flag; H; R; remaining_capacity; all_beneficiaries | Nameplate/configuration and primary supplier inventory; machine hour/cycle logs plus prospective capacity review | Item(s); machine.h | Each acquisition and capacity revision | Whole study interval plus matched historical and completion intervals | Named site, supplier and all causal beneficiaries | per reference flow | Calibration, invoices/specifications, signed logs, reconciliations and versioned responsibility ledger |
| `cp_evaporation` | `laundry` | Evaporated water | Primary log and linked calculation | makeup; article_moisture_in/out; effluent; leaks; condensate; evaporation; uncertainty; batch | Measure every water/moisture input/output and solve closed batch balance, validate exhaust humidity/flow where available | kg | Every batch | Whole study interval plus matched historical and completion intervals | Named site, supplier and all causal beneficiaries | per reference flow | Calibration, invoices/specifications, signed logs, reconciliations and versioned responsibility ledger |
| `cp_energy` | `laundry` | AC electricity | Primary log and linked calculation | line_id; meter_id; begin/end; kWh; batch_ids; standby; export; provider; voltage | Calibrated submeter washing/drying/ironing separately; reconcile facility total and other beneficiaries | kWh to MJ | Every batch and interval | Whole study interval plus matched historical and completion intervals | Named site, supplier and all causal beneficiaries | per reference flow | Calibration, invoices/specifications, signed logs, reconciliations and versioned responsibility ledger |
| `cp_water` | `laundry` | Makeup water | Primary log and linked calculation | meter; volume; density; temperature; makeup; recirculation; batch | Meter makeup and balance internal recirculation; kg = m3 × measured kg/m3 | m3 to kg | Every batch | Whole study interval plus matched historical and completion intervals | Named site, supplier and all causal beneficiaries | per reference flow | Calibration, invoices/specifications, signed logs, reconciliations and versioned responsibility ledger |
| `cp_steam` | `laundry` | Purchased saturated steam | Primary log and linked calculation | mass; pressure; temperature; enthalpy; condensate_return; supplier; line | Calibrated meter and state-property record; net enthalpy difference, independently retain source table | kg; MJ | Every batch/interval | Whole study interval plus matched historical and completion intervals | Named site, supplier and all causal beneficiaries | per reference flow | Calibration, invoices/specifications, signed logs, reconciliations and versioned responsibility ledger |
| `cp_fuel` | `laundry` | Natural gas | Primary log and linked calculation | volume; reference_state; density; NCV; meter; boiler; batch | Meter actual consumption, documented condition correction and fuel certificate | m3 to MJ | Each fuel interval | Whole study interval plus matched historical and completion intervals | Named site, supplier and all causal beneficiaries | per reference flow | Calibration, invoices/specifications, signed logs, reconciliations and versioned responsibility ledger |
| `cp_chemical` | `laundry` | Each chemical separately | Primary log and linked calculation | chemical_id; formulation_lot; SDS; component_fraction; issue; return; opening/closing; solvent; batch | Calibrated dosing/weighing and lot-specific verified composition; balance all constituents and formulation | kg | Every dose/lot | Whole study interval plus matched historical and completion intervals | Named site, supplier and all causal beneficiaries | per reference flow | Calibration, invoices/specifications, signed logs, reconciliations and versioned responsibility ledger |
| `cp_effluent` | `laundry` | Laundry wastewater | Primary log and linked calculation | batch; mass/volume; density; composition; retained_moisture; generating_Q; waste_id; stage_dates | Discharge meter/sampling; weigh stored mass; trace manifests and completion certificate separately | kg | Each batch and waste movement | Whole study interval plus matched historical and completion intervals | Named site, supplier and all causal beneficiaries | per reference flow | Calibration, invoices/specifications, signed logs, reconciliations and versioned responsibility ledger |
| `cp_lint` | `laundry` | Captured cotton lint | Primary log and linked calculation | filter; dry_mass; moisture; source_lot; composition; waste_id; disposition | Calibrated filter weighing and fibre/composition test; no inferred uncollected emission | kg | Each filter removal | Whole study interval plus matched historical and completion intervals | Named site, supplier and all causal beneficiaries | per reference flow | Calibration, invoices/specifications, signed logs, reconciliations and versioned responsibility ledger |
| `cp_emission` | `laundry` | Each gas species separately | Primary log and linked calculation | species; stack; concentration; gas_flow; duration; temperature; fuel_carbon; model_factor; uncertainty Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. | Species-specific monitored integration or documented technology-specific model; carbon closure for CO2 only For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. Reconcile source-specific releases with the net total on the same boundary. | kg | Each represented combustion/leak interval | Whole study interval plus matched historical and completion intervals | Named site, supplier and all causal beneficiaries | per reference flow | Calibration, invoices/specifications, signed logs, reconciliations and versioned responsibility ledger |
| `cp_route` | `delivery` | Loaded freight and separately covered empty truck travel | Primary leg log and linked calculation | leg_id; loaded/empty_state; km; payload_kg; linen_kg; vehicle_id; route_dates; supplier_dataset/native_unit; boundary_mode S/V/expanded; included_empty_leg_ids and assumptions; excluded_empty_leg_ids; supplier_boundary_evidence; all_causing_job_ids; causal_weights and denominator; original_job_obligation_ids and Q; native vehicle.km or expanded vector; representation; allocation_version; receipt | GPS/route log plus weighbill for every loaded and empty leg. Independently verify supplier t.km empty-return/load coverage. Record actual empty vehicle.km only when excluded (mode V), or one disjoint actual expanded fuel/assets/emissions inventory; mode S has no overlapping extra empty exchange. Reconcile all leg distances and all-job weights summing to one; map allocated native quantities to original obligations before one Q normalization. Unknown coverage/weights is a gap; no zero-payload t.km substitute | kg; km; t.km; vehicle.km; expanded native component units | Every leg, supplier-boundary change and allocation version | Whole study interval and original causing-job intervals including empty return/repositioning | Named vehicle, supplier, all causing jobs and beneficiaries | per reference flow | GPS/route/weight records, supplier boundary and empty-load assumption evidence, complete causal weight/Q bridge, disjoint representation audit |
| `cp_film` | `delivery` | LDPE wrapping film | Primary log and linked calculation | lot; polymer; gross/tare; issue; unused_return; failures; waste | Weigh each film lot and reconcile stock including damaged film; waste destination retained | kg | Each packing campaign | Whole study interval plus matched historical and completion intervals | Named site, supplier and all causal beneficiaries | per reference flow | Calibration, invoices/specifications, signed logs, reconciliations and versioned responsibility ledger |
| `cp_service` | `delivery` | Qualified linen availability obligation | Primary log and linked calculation | obligation_id; function; article_ids; size; composition; quality; cleaning_duties; start/end; downtime; accepted; Q | Signed order plus issue/return/availability and acceptance logs; substitutes retain same obligation ID | Item(s); h | Every obligation and interruption | Whole study interval plus matched historical and completion intervals | Named site, supplier and all causal beneficiaries | per reference flow | Calibration, invoices/specifications, signed logs, reconciliations and versioned responsibility ledger |
| `cp_retirement` | `retirement` | Discarded cotton sheet | Primary log and linked calculation | article_id; dry_mass; moisture; loss; transfer; opening/closing; waste_id; generating_Q; date | Calibrated scale; stock retirement record and full material balance; lost items remain unreconciled fate | kg | Every retirement/loss | Whole study interval plus matched historical and completion intervals | Named site, supplier and all causal beneficiaries | per reference flow | Calibration, invoices/specifications, signed logs, reconciliations and versioned responsibility ledger |
| `cp_treatment` | `retirement` | Actual cotton mechanical recycling | Primary log and linked calculation | waste_id; source_Q; stored; dispatched; received; completed; operator; technology; dates; scenario_version; native_L0; H; R; capacity | Weigh tickets, receiving and completion certificates plus supplier native inventory/expansion audit; missing completion remains pending | kg | Each movement/completion and obligation revision | Whole study interval plus matched historical and completion intervals | Named site, supplier and all causal beneficiaries | per reference flow | Calibration, invoices/specifications, signed logs, reconciliations and versioned responsibility ledger |

All protocol aggregation cells declare the same reference basis; c_q, c_asset, c_batch, c_units and c_waste govern the explicit native-total allocation, conversions, ID bridge and single Q normalization for each linked row. Raw field and unit columns remain native observations.

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `c_q` | Reference output | Q = count(distinct accepted obligation_id) within one declared function/size/composition/quality/duration/duty stratum. Q > 0. For input x, x_ref = allocated native x / Q once; service output = 1 Item(s). | Accepted service logs; linked article and batch IDs | Inventory per reference service | `jrc-textile-services-2017` |
| `c_asset` | Pool, capital and each independent repair-event component | For acquisition N0 or repair original I0_repair, original = H + R componentwise in the same native units. Current phase posting = R_before × d/C_before; R_after = R_before - posting; divide the allocated current posting by that phase compatible Q once. Preserve historical H and posting versions, and conserve R across prospective capacity changes, transfers and terminal residual adjustment to all causal beneficiaries. Repair uses its own history/driver/capacity, not the textile manufacture share. An already expanded vector is carried componentwise and never expanded again | Original N0 or I0_repair; representation and units; H; R; phase C/d; all beneficiary IDs; original Q; version and boundary; terminal adjustment | Conserved native phase inventory, then once-normalized reference inventory | `jrc-textile-services-2017` |
| `c_batch` | Actual laundry operations | For batch b, x_job = x_b × w_job/sum(w_all beneficiaries); sum shares = 1. Map jobs to obligations, retain all repeat passes, failures and idle. Total allocated x includes all relevant batches; do not divide by batch kg and then divide that intensity by Q without restoring job kg. | Batch totals; dry mass or supported route driver; job IDs | Allocated native batch inventory | `jrc-textile-services-2017` |
| `c_units` | Electricity, water, chemical and mutually exclusive transport modes | MJ = kWh × 3.6; kg_water = m3 × measured kg/m3; active_kg = consumed formulation kg × verified mass fraction. Loaded tonne-km = linen kg/1000 × loaded leg km. Mode S uses supplier t.km only where verified boundary includes the represented empty-return/repositioning legs; no overlapping extra vehicle.km or expansion. Mode V uses loaded t.km with those empty legs excluded, plus empty_job_vehicle.km = actual_empty_leg_km × causal_job_weight; sum weights over all causing jobs = 1. Link each allocated native service/vector to original job obligations and divide by that compatible Q once. Alternative complete in-house expansion replaces overlapping service exchanges, never adds them. Empty payload never creates fictitious t.km and never erases actual vehicle.km. Unknown inclusion/driver is unresolved. Validate other enthalpy/calorific conversions against actual condition records | Actual meters/specifications; all leg distances/states; supplier S/V/expanded boundary evidence; complete causal weights and original Q bridge | Disjoint compatible native quantities before one Q normalization | `jrc-textile-services-2017` |
| `c_waste` | Waste lots and existing stock | Opening + generated + received transfers = closing stored + dispatched + on-site treated + measured irreversible losses, with dispatch/receipt/completion subledgers preventing duplicate stage summation. Trace each downstream completion back to generating_Q. Existing stock consumption/loss posts only its carried R/vector plus new operation, not N0 again; irreversible unused R is reconciled. | Waste/item IDs; moisture; mass; stage dates; original Q; posted scenarios | Closed material and responsibility ledger | `jrc-textile-services-2017` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

The conservation and allocation equations are authored accounting requirements operationalized by the protocols, not empirical equations or thresholds copied from JRC. JRC supports the limited service decomposition, item tracking and line/batch record roles stated in Data Sources.

### Synthetic closed accounting example

All values in this example are synthetic, not typical performance or lifetime. Current Q = 2 accepted same-stratum obligations, each with T = 72 h (first interval [0,72), second [72,144)); no downtime. Three sheet assets A/B/C serve the pool, C is idle reserve. One replacement during the second obligation gives 3 issues but still Q = 2. Four actual laundry passes have dry masses M, M, M, M kg from lot weighing; total 4M kg, not 2 items or 144 h. A dedicated lot uses 8 kWh and 10 kg makeup water, discharges 8 kg wastewater and emits 2 kg water vapour, including the replacement/rework pass, no other beneficiaries. Opening/closing water and article moisture are equal, no leaks or other water outputs: 10 = 8 + 2 kg. Dry fibre mass is unchanged across all four passes. These synthetic service logs posit acceptance solely for illustrating bookkeeping; they specify no real cleaning recipe or hygiene efficacy. Allocated electricity = 8 × 3.6 / 2 = 14.4 MJ/service; makeup water = 10/2 = 5 kg/service, wastewater generation = 8/2 = 4 kg/service, evaporation = 2/2 = 1 kg/service; water closes 5 = 4 + 1. All additional actual materials and water balance must be measured before this illustrative subset can represent a complete physical dataset.

The pool acquisition native N0 = 3 Item(s) (A/B/C), with immutable historical H = 1 Item(s) already posted to two earlier compatible obligations; current carried R = 2 Item(s) and prospective C = 4 obligations. Current two obligations receive 2 × 2/4 = 1 Item(s), leaving R = 1. Early retirement now revises future capacity from 2 to 0 without changing H; allocate the unused 1 Item(s) across all four historical/current causal obligations: 0.5 to earlier and 0.5 to current obligations. Final historical = 1.5, current = 1.5; sum = 3, R = 0. Current total manufacture intensity = 1.5/2 = 0.75 Item(s)/service including reserve/loss, not three newly manufactured sheets again. If original upstream expansion was vector E0, apply fractions componentwise (historical E0/2, current E0/2), with no new expansion of a carried vector. If each original sheet had measured dry mass M and no physical fibre loss in this asset-only example, retired waste is 3M kg and closing pool zero; actual laundry fibre loss, if present, reduces the retired mass and must appear in lint/emission balances.

For the separate current operating wastewater lot (original Q = 2), 8 kg generated = 2 kg still stored + 6 kg dispatched. Of 6 kg dispatched, 6 kg is received, 4 kg treatment completed and 2 kg received but pending; thus total pending = 4 kg, completed = 4 kg. Received/completed are substages, not additional mass outputs. At the generating interval record 8 kg generation and a separately labelled 8 kg treatment scenario; on verified 4 kg completion replace only the matched 4 kg scenario once, leaving a 4 kg pending scenario. Per original service: generation 4 kg, actual completed treatment 2 kg, pending treatment 2 kg. If remaining treatment occurs in a later period, its original denominator stays Q = 2. Actual treatment energy 6 kWh for the completed 4 kg, if verified, contributes 6 × 3.6/2 = 10.8 MJ/service in place of the matched scenario energy; it is not multiplied by the pool manufacture share 0.5. Do not combine this operational wastewater example with a durable L0 lifetime treatment obligation or the separate 3M kg retired-sheet lot.

### Synthetic repair and empty-route reconciliation

These are synthetic accounting component examples, not measured performance, cleaning recipes or complete physical datasets. For transport, a 10 km loaded leg carries 100 kg of linen: job A 60 kg, job B 40 kg. Loaded inventory is 1 t.km = 0.6 A + 0.4 B. The actual return is 10 empty vehicle.km; documented causing-job weights are A 0.6 and B 0.4, summing to 1. In mode V the verified loaded supplier boundary excludes that empty leg: post 6 A + 4 B = 10 vehicle.km to the separate empty-leg service, with no fabricated payload. For original Q_A = 2 and Q_B = 1, A receives 0.3 t.km and 3 vehicle.km per service, B receives 0.4 t.km and 4 vehicle.km per service. Re-multiplying by Q closes 0.3×2 + 0.4×1 = 1 t.km and 3×2 + 4×1 = 10 empty vehicle.km; physical route distance is 10 loaded + 10 empty = 20 vehicle.km. In alternative mode S, only if the supplier inventory explicitly covers the represented 10 km empty return per this 1 t.km loaded movement, post the 1 t.km supplier service allocated 0.6/0.4 and no extra empty service/expanded inventory. Its supplied vector already contains that return; it does not turn the physical 10 km into zero. These alternative supplier boundaries/factors cannot be mixed or assumed equivalent from unit names alone; absent boundary evidence remains a gap.

For one separate repair event, consider only its cotton-patch native component I0_repair = 0.12 kg already physically consumed once at the event. Historical H_repair = 0.04 kg is posted to two earlier compatible beneficiary obligations; carried R_repair = 0.08 kg and prospective C = 4 obligations are retained with the original event, units, representation and posting version. The current phase has d = Q = 2 compatible obligations: post 0.08×2/4 = 0.04 kg, or 0.02 kg/service, leaving R_repair = 0.04 kg. Do not buy/consume the patch again and do not repost historical 0.04 kg. If early retirement cancels the two remaining prospective obligations, preserve old H and allocate the unused 0.04 kg by a new terminal adjustment to all four actual historical/current causal obligations: 0.02 kg to historical and 0.02 kg to current. Final historical posting = 0.06 kg, current = 0.06 kg, R = 0, total = original 0.12 kg; current corrected intensity = 0.06/2 = 0.03 kg/service. No ledger posting emits another physical waste stream; the patch remains in the repaired article and actual retirement material/treatment accounting is separate. Any original repair vector follows these fractions componentwise without re-expansion; other actual repair inputs need their own recorded components. Missing original/historical records cannot be replaced with this example.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_identity` | Every flow and support | Verify exact official object, property/unit compatibility and Chinese display; leave unsupported UUID absent | Direct object/receipt integrity and specification |
| `dq_coverage` | Full category and actual system | Expand beyond sheet exemplar; disclose unmeasured chemistry, losses, route, assets and customer duties | Strata register, route audit, supplier scope and missing fields |
| `dq_history` | Existing stock and treatment | Retain original Q, all beneficiaries, posting versions and finite conserved R; missing history is unresolved | Stock/phase ledgers, material balances, treatment completion evidence |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `v_basis` | Reference and dimensions | Reject Q ≤ 0, missing duty/duration/functional strata, untraceable acceptance or automatic kg-piece-duration equivalence. Separate issue counts, replacements and laundry passes from Q. No default lifetime, mass, recipe or hygiene threshold may fill a gap. | `jrc-textile-services-2017` |
| `v_conservation` | Inventory and allocation | Require native/expanded/supplier boundary disjointness; one Q normalization; N0=H+R; all-beneficiary shares including failed/idle; prospective revisions conserve R; retirement residual and old-stock irreversible loss close. Incomplete historic data or unknown driver is manual review, never a passing zero. | `jrc-textile-services-2017` |
| `v_routes` | Chemistry, waste and emissions | Require constituent mass closure, actual route/operator evidence and species-specific non-CO2 basis. Reject completed-treatment claims from dispatch/receipt alone, current-Q reassignment of old waste, lifetime manufacture shares applied to operating treatment, double scenario/actual postings, automatic recycling credits and unresolved category expansion claimed complete. | `jrc-textile-services-2017` |
| `v_identity` | Dataset readiness | Reference service UUID, all actual atomic flows, property/unit links and supplier boundary compatibility must be verified before a dataset claims complete validation. Count support is not service identity. Unknown IDs, unread standards or unmeasured quantities remain explicit limitations and block complete claims. | `jrc-textile-services-2017` |
| verify_fossil_origin | co2 | Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. | `jrc-textile-services-2017` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Qualified rental service inventory per declared Item(s) reference; methodology does not itself constitute a measured dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Only matching functional stratum, T, quality and duty scope with verified boundary |
| excluded_use | Universal kg-laundry conversion; unqualified cross-function comparisons; automatic rental superiority or recycling credit |
| required_metadata | Reference qualifiers; Q; all IDs; native/expanded map; new/existing stock; H/R/capacity; beneficiary allocation; waste stage and original generating Q |
| required_quality_disclosure | Unresolved IDs, unmeasured quantities, historical gaps, pending treatment, scenario replacement, current law/hygiene evidence and actual full-category expansion |
| update_trigger | Changed function/dimension/material/cleanliness/duties/T; supplier/technology; capacity/history; loss; actual treatment replacing scenario |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `un-cpc-3-2025` | official_guidance | UNSD, CPC Version 3.0 explanatory notes, 30 June 2025, PDF pp.396–403; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification-only: parent 73/732 and household linen 73250, duration irrelevant to classification, adjacent categories. Not numerical LCA evidence. |
| `jrc-textile-services-2017` | official_guidance | Dodd N, De Oliveira Gama Caldas M. Revision of the EU Green Public Procurement (GPP) Criteria for Textile Products and Services: Technical Report with final criteria. EUR28666EN, JRC107241, June2017. DOI:10.2760/906174; PDF pp.1–10,68–80; https://publications.jrc.ec.europa.eu/repository/bitstream/JRC107241/jrc107241_textiles_gpp_technical_report_final.pdf | Historical voluntary procurement: ownership versus renting/laundry/repair/take-back distinction, inventory/condition/failure tracking, actual line/batch energy and detergent records. Authored allocation/conservation protocols extend these record roles; this source supplies no universal rental recipe, lifespan, factor, GPP threshold, hygiene rule or route-specific treatment performance. Cited ISO/Carbon Trust/IMPRO originals not read. |
