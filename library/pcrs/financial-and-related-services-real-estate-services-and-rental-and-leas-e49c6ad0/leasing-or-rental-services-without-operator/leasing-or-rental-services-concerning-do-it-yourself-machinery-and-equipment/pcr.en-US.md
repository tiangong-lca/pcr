---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-do-it-yourself-machinery-and-equipment
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Leasing or rental services concerning do-it-yourself machinery and equipment

## 1. Scope and Applicability

This candidate method covers cross-brand operational rental without operator of machinery and equipment for home and garden use, including lawnmowers, and amateur or hobby use, including home-repair tools. The UN parent 73 and leaf 73270 define this category; rental duration does not determine classification. Household garden cutting, home repair, hobby woodworking/finishing and other included amateur machinery remain distinct functional strata, not a drill-only category. Manual, mains-electric, battery-electric and fuel-powered routes are all in scope when present. The example cards do not exhaust the class or establish any brand as its boundary. [un-cpc3-2025]

Exclude financing-only leases, equipment supplied with an operator as another performed service, sales of tools, and commercial construction/civil-engineering machinery rental assigned to 73122. A tool used at a house is not automatically DIY: record intended function, actual contract, provider/operator role and classification rationale. Separately sold repairs and the environmental burdens of the customer’s finished building/garden/workpiece are separate products; include actual tool-use energy, consumables, wear, wastes and attributable transport even when the customer buys them. Do not claim that rental necessarily avoids purchase or grants recycling credits.

Method scope: full physical lifecycle with explicit responsibility from upstream asset production through deployment, user operation, maintenance, return, losses and actual end-of-life. CE Delft 2019 is used only for lifecycle decomposition and the distinction between hired, on-site, switched-on and active time. Its ten construction samples, GWP figures, first-owner limitation, excluded maintenance, recycling savings and lifetime defaults are not domestic-tool evidence or requirements. Bosch PSM 18 LI is one battery-sander structural example, not a universal safety, chemistry, cleaning or treatment specification. All additional conditions, allocation ledger and protocols below are authored candidate requirements for producing actual foreground data, not claims of external approval.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-do-it-yourself-machinery-and-equipment |
| classification_refs | CPC 3.0 73270 |
| covered_products | Home/garden; amateur/hobby machinery; home-repair tools; manual/electric/battery/fuel functional strata |
| excluded_products | Financing, with-operator performed services, tool sales, commercial construction rental73122; separately sold repair |
| representative_product | A qualified tool-availability service in one documented compatible duty stratum; mower, saw, drill or sander are examples only |
| production_route | Asset provision; qualified availability; actual use; maintenance; collection; evidenced completion and residual closure |
| market_state | Maintained serviceable rented tools without operator, with declared included accessories, consumables and availability |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Qualified availability of a declared DIY tool function without operator, with separately recorded actual use |
| How much | 24 qualified tool-availability hours represented by one service Item(s); author-defined reporting conversion, not default contract length |
| How well | Same declared task, material, work quality, size/capacity, accessory and operating-condition stratum; substitutions require demonstrated equivalence |
| How long or cycle | Actual timestamped contracted/accepted interval T; subtract outages, overlap and non-qualified periods; active/idle/failed hours are separately measured |
| reference_flow_link | diy_service |


| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Qualified availability of do-it-yourself machinery without operator |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | function stratum; duty/material/quality; model/configuration; operator absence; accessories; power route; actual interval T; accepted H; Q=H/24; active/idle/failed time; stock history; geography/year; transport; user-use ownership; exclusions/gaps |


Count property/unit support does not establish a service product UUID. The service flow UUID is unresolved. A 12-hour contract can yield Q=0.5 only if all 12 hours qualify; no claim of 12 or 24 operating hours follows. Report different functions separately. H is a tool-hour measure, not area m², holes, boards or kg of finished work; those are optional measured task descriptors requiring independent equivalence evidence.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_basis | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q=sum H/24 with H measured qualified tool-hours and 24 h/Item(s) explicitly declared. No conversion from billed days, engine hours, battery Ah or output mass without actual records. |
| energy_basis | hub_electricity; user_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Use actual AC input kWh *3.6; disjoint depot/user meters and charge opening/closing state prevent double count. |
| stock_basis | reusable stock and consumables | Native count or measured mass | Item(s); kg | Keep N0/R in original units and carried vector V separately; kg requires measured configuration-specific mass M from calibrated weighing, excluding packaging; no universal M. |
| route_units | fuel, waste and freight | Mass; goods transport | kg; t*km | Retain actual density, moisture, temperature, t=1000kg conversion and supplier input/output denominator. Availability hours cannot substitute physical throughput. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Asset serial/configuration and N0/R/history at entry; acquired new or used, carried inventory and past owners explicitly stated |
| starting_condition_role | Inventory accounting boundary, not an upstream cut-off |
| product_classification_scope | Complete CPC73270 home/garden and amateur/hobby category; adjacent classes assessed by actual role |
| recursive_input_rule | Same-category purchased rental remains a separately recorded supplier service with compatible duty/time, upstream boundary and exact pins; do not omit assets or duplicate expanded burdens |
| upstream_dataset_requirement | Link each native acquired tool/pack/material to its production dataset or collected manufacturing inventory; retain full required physical lifecycle and disclosed gaps |
| disclosure | Actual boundary, beneficiary ownership, histories, all intervals, remaining obligations, supplier/expanded alternatives and unverified chemistry/routes |


| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_full | all actual routes | Include production and replacements, depot utilities, preparation, packaging when used, delivery/return/pickup, actual user energy and consumables, emissions, maintenance, irreversible losses, retirement and evidenced treatment. Additional actual tools, fuels, packaging, cleaners, dust species and waste routes require specific rows/protocols; absent evidence is a gap, not zero. | un-cpc3-2025; ce-equipment-2019 |
| boundary_use | availability and operation | Qualified contracted availability creates H; operation never inferred from H. Attach user-paid/direct physical exchanges and process responsibility to actual use, while excluding unrelated manufactured workpiece burdens. A provider-only subset cannot be described as complete lifecycle. | ce-equipment-2019 |
| boundary_route | chemical and treatment candidates | Activate each card only on its stated condition. The Bosch manual establishes one sander structure and historic separate-collection guidance, not NMC chemistry, alumina composition, universal laws or actual disposal. Unknown fuel blends, batteries, coatings, contaminated dust, treatment technology and effluent destination require primary evidence before use. | bosch-psm18li-2022 |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_asset | Asset acquisition and carried stock | required | Every provided asset, removable pack and shared charger | foreground_activity | Native ledger with allocation; final per reference flow |
| p_hub | Depot preparation, return and cleaning | required | All applicable depot activities, including failed/idle periods | foreground_activity | Native ledger with allocation; final per reference flow |
| p_use | Customer actual use and consumables | conditional | Measured operation and actual duty; manual use still has asset/consumable burdens | foreground_activity | Native ledger with allocation; final per reference flow |
| p_logistics | Delivery, collection and customer pickup | conditional | All attributable actual legs, including empty/failure trips | foreground_activity | Native ledger with allocation; final per reference flow |
| p_retire | Retirement and waste generation | conditional | Actual retirement, not routine returns or sale for reuse | foreground_activity | Native ledger with allocation; final per reference flow |
| p_treat | Verified downstream completion | conditional | Only actual chemistry and operator route, historical Q retained | foreground_activity | Native ledger with allocation; final per reference flow |
| p_service | Qualified service delivery | required | One separately stratified service record | foreground_service | Native ledger with allocation; final per reference flow |


Every card below is a conditional candidate exchange; amounts are collected, never default ranges. Sources attached to a card support the category or the named limited structural example only. The amount and allocation requirements are the authored protocol. The selected treatment references are conditional examples: unknown actual routes remain pending/scenario and must not be reported as completed. A complete concrete package must add every additional actual atomic exchange and matched supplier/source evidence.

### Process: Asset acquisition and carried stock (`p_asset`)

#### Inputs

##### Product flows

###### Hand-pushed reel lawn mower (`asset_manual_mower`)

Manual garden cutting stratum; retain model, cutting width, condition and measured configuration.

- Selected flow: Hand-pushed reel lawn mower
- Flow property / unit: Number of items / Item(s)
- Amount rule: Native acquired quantity N0 and carried remaining R; assign phase draw and residual by allocation_assets, then / Q once. Never reacquire the same serial at each rental.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `un-cpc3-2025`

###### Corded electric rotary drill (`asset_corded_drill`)

Corded home-repair drilling stratum; retain work material, bit, torque/power and achieved duty.

- Selected flow: Corded electric rotary drill
- Flow property / unit: Number of items / Item(s)
- Amount rule: Native acquired quantity N0 and carried remaining R; assign phase draw and residual by allocation_assets, then / Q once. Never reacquire the same serial at each rental.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_corded_drill)
  - Upper: max(H_asset_corded_drill)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_corded_drill
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cordless orbital sander body without battery or charger (`asset_cordless_sander`)

Battery-powered home/hobby sanding stratum. Separate removable battery and charger inventories; Bosch is one structural example only.

- Selected flow: Cordless orbital sander body without battery or charger
- Flow property / unit: Number of items / Item(s)
- Amount rule: Native acquired quantity N0 and carried remaining R; assign phase draw and residual by allocation_assets, then / Q once. Never reacquire the same serial at each rental.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `bosch-psm18li-2022`

###### Four-stroke petrol rotary lawn mower without fuel (`asset_petrol_mower`)

Fuelled garden cutting stratum; the actual engine, blade, fuel compatibility and exhaust evidence govern. No universal petrol or four-stroke assumption.

- Selected flow: Four-stroke petrol rotary lawn mower without fuel
- Flow property / unit: Number of items / Item(s)
- Amount rule: Native acquired quantity N0 and carried remaining R; assign phase draw and residual by allocation_assets, then / Q once. Never reacquire the same serial at each rental.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_petrol_mower)
  - Upper: max(H_asset_petrol_mower)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_petrol_mower
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Lithium nickel manganese cobalt oxide rechargeable battery pack (`asset_nmc_pack`)

Only when cell/manufacturer evidence confirms NMC chemistry; Li-ion wording alone is insufficient. Record pack serial, capacity, state of health and compatibility; other chemistry needs a different atomic row.

- Selected flow: Lithium nickel manganese cobalt oxide rechargeable battery pack
- Flow property / unit: Number of items / Item(s)
- Amount rule: Native acquired quantity N0 and carried remaining R; assign phase draw and residual by allocation_assets, then / Q once. Never reacquire the same serial at each rental.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `bosch-psm18li-2022`

###### AC charger for a removable lithium-ion tool battery (`asset_charger`)

Only when this charger is supplied/used; separate sharing history across all compatible packs and rental or own-use beneficiaries.

- Selected flow: AC charger for a removable lithium-ion tool battery
- Flow property / unit: Number of items / Item(s)
- Amount rule: Native acquired quantity N0 and carried remaining R; assign phase draw and residual by allocation_assets, then / Q once. Never reacquire the same serial at each rental.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `bosch-psm18li-2022`

### Process: Depot preparation, return and cleaning (`p_hub`)

#### Inputs

##### Product flows

###### Alternating current (`hub_electricity`)

Meter depot lighting, diagnostics and standby separately from customer charging and operation.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: 3.6 * attributable depot kWh / Q; upstream generation dataset and supply geography remain explicit.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hub_energy`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hub_electricity)
  - Upper: max(H_hub_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for hub_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tap water (`wash_water`)

Only where model-compatible washing actually occurs. Dry sanding does not imply washing; keep tool contamination and water destination.

- Selected flow: Tap water
- Flow property / unit: Mass / kg
- Amount rule: Meter volume with recorded density/temperature conversion or weigh attributable water; kg / Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hub_material`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wash_water)
  - Upper: max(H_wash_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wash_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Anhydrous sodium carbonate (`carbonate_cleaner`)

Authored conditional chemical candidate only if procurement/SDS and equipment cleaning protocol actually specify this substance; no default detergent prescription.

- Selected flow: Anhydrous sodium carbonate
- Flow property / unit: Mass / kg
- Amount rule: Weighed pure substance consumed after stock reconciliation / Q; formulated cleaners require separate composition/product identity and row.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hub_material`
- Sources: `un-cpc3-2025`

###### Hardened steel rotary mower blade (`replacement_mower_blade`)

Conditional maintenance candidate only when actual mower specification, supplier alloy/configuration and replacement record establish this blade. Separate sharpening from replacement; manual reel cutters and other tool bits require their own specific rows. Record old-part remaining burden and new-part production separately.

- Selected flow: Hardened steel rotary mower blade
- Flow property / unit: Mass / kg
- Amount rule: Actual measured new blade native mass and original stock history; allocation_stock for consumed fraction or allocation_assets for evidenced reusable capacity, then / Q once. A full replacement is not repeated at every rental.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hub_blade`
- Sources: `un-cpc3-2025`

#### Outputs

##### Waste flows

###### Wastewater from sodium-carbonate tool washing (`wash_effluent`)

Mandatory quantity derivation: Measured generated wastewater kg / originating Q; track stored, dispatched, received and completed separately under waste_events.

Original collection and normalization context: per reference flow


Only for the wash_water/carbonate_cleaner route; identify contaminants, actual collection and permitted operator. No domestic sewer or treatment assumption.

- Selected flow: Wastewater from sodium-carbonate tool washing
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hub_waste`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wash_effluent)
  - Upper: max(H_wash_effluent)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wash_effluent
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded hardened steel rotary mower blade (`retired_mower_blade`)

Only when the replacement_mower_blade route actually retires a matched old blade. Record measured mass, contamination, remaining burden and generated lot; no assumed scrap-metal recycling or credit.

- Selected flow: Discarded hardened steel rotary mower blade
- Flow property / unit: Mass / kg
- Amount rule: Measured generated waste kg / originating Q; retain storage, dispatch, receipt and actual-completion states and close old-part residual once.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hub_blade`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_mower_blade)
  - Upper: max(H_retired_mower_blade)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_mower_blade
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Customer actual use and consumables (`p_use`)

#### Inputs

##### Product flows

###### Alternating current (`user_electricity`)

Actual plug/charger input including charging loss, idle, failed jobs and extraction; do not use nameplate Ah/V or hired time as metered energy. User-paid electricity remains physical use burden.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: 3.6 * attributable measured kWh / Q; charge energy balances must account for opening/closing battery state and cross-rental charging.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_use_energy`
- Sources: `bosch-psm18li-2022`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_user_electricity)
  - Upper: max(H_user_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for user_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Unleaded E10 petrol (`petrol_e10`)

Mandatory quantity derivation: Keep external fresh acquisition F_new, inherited physical stock H_stock and unposted remainder R_stock/vector, previously posted A_hist, unused return U and usable ending stock K as separate native records. H_stock is not service-hour H and is not repurchased. Under fuel_stock_balance post the unposted portions of actual combustion C plus irreversible loss S and their upstream burden once as A_supply/Q; do not subtract S from upstream supply. Native F_new is a stock addition, not an extra amount added to allocated A_supply. Use C separately for actual carbon/species emissions; spill is not combustion.

Original collection and normalization context: per reference flow


Only if actual four-stroke model and fuel records establish E10 grade. Other petrol blends, diesel, alkylate fuel or two-stroke mixtures need separately identified cards and evidence.

- Selected flow: Unleaded E10 petrol
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_use_fuel`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_petrol_e10)
  - Upper: max(H_petrol_e10)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for petrol_e10
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mineral-based four-stroke engine lubricating oil (`engine_oil`)

Mandatory quantity derivation: Separate native F_new, inherited H_stock/R_stock, unused reusable return U, usable ending bottle K_bottle, usable ending sump K_sump, drained used oil W_drain, burned B and leaked L. Under fuel_stock_balance and allocation_stock charge only the previously unposted upstream share A_supply of actually depleted/discarded portions, /Q once; reusable returns/sump carry their remaining unposted burden and posted shares are not manufactured again. W_drain is generated waste, not an unused stock return; collection/re-refining grants no credit against original oil supply. Track actual B/L species/fate separately and retain unknown fate as a gap.

Original collection and normalization context: per reference flow


Only when actual engine specification and SDS establish this product. Two-stroke mixing oil, synthetic oil and chain lubricant are different exchanges; do not silently substitute.

- Selected flow: Mineral-based four-stroke engine lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_use_fuel`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_engine_oil)
  - Upper: max(H_engine_oil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for engine_oil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Paper-backed aluminium oxide abrasive sanding sheet (`abrasive_paper`)

Authored composition-specific candidate only when supplier sheet/SDS confirms paper backing and aluminium oxide. Bosch supports interchangeable sanding sheets, not this composition. Record grit, area and substrate.

- Selected flow: Paper-backed aluminium oxide abrasive sanding sheet
- Flow property / unit: Mass / kg
- Amount rule: Weighed issued sheet mass and recoverable ending sheet stock; irreversible wear and discarded unused mass retain upstream burden; assign original stock once / Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_use_consumable`
- Sources: `bosch-psm18li-2022`

###### High-carbon steel hand-saw blade (`steel_saw_blade`)

Manual home-repair/hobby cutting example; alloy, blade geometry and reusable versus consumed status require supplier and issue/return evidence. Other cutting elements need individual cards.

- Selected flow: High-carbon steel hand-saw blade
- Flow property / unit: Mass / kg
- Amount rule: Measured blade mass multiplied by consumed fraction with retained reusable remainder and history; worn/discarded material mass / Q, no arbitrary one-machine weight.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_use_consumable`
- Sources: `un-cpc3-2025`

#### Outputs

##### Waste flows

###### Captured E10 waste petrol spill (`recovered_petrol_spill`)

Only actual E10 spill captured and handed off as waste petrol. Unused recovered petrol that remains reusable is a U/K stock transfer, not this waste. Retain measured captured mass, chemistry/contamination, generating Q and treatment events. Record unrecovered spill separately as S_unresolved with location/time/fate uncertainty; do not call it combusted CO2. Add each actual species/receiving compartment or contaminated solid as a specific atomic row once identified.

- Selected flow: Captured E10 waste petrol spill
- Flow property / unit: Mass / kg
- Amount rule: Measured S_recovered waste petrol kg / originating Q; S=S_recovered+S_unresolved, with completion and unknown-fate states separate. Unposted upstream spill loss is already included by petrol_e10; do not manufacture it again here or give a collection credit.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_use_fuel`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_recovered_petrol_spill)
  - Upper: max(H_recovered_petrol_spill)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for recovered_petrol_spill
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent paper-backed aluminium oxide sanding sheet (`spent_abrasive`)

Only after abrasive_paper use/irreversible discard. Characterize adhered coating/wood/metal contamination before route selection.

- Selected flow: Spent paper-backed aluminium oxide sanding sheet
- Flow property / unit: Mass / kg
- Amount rule: Weigh generated spent sheet and retain source lot/contamination; generated kg / originating Q, never equal purchased mass by assumption.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_use_waste`
- Sources: `bosch-psm18li-2022`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_spent_abrasive)
  - Upper: max(H_spent_abrasive)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for spent_abrasive
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded high-carbon steel hand-saw blade (`spent_blade`)

Only when blade is actually retired; sharpening or return to reusable stock is not disposal.

- Selected flow: Discarded high-carbon steel hand-saw blade
- Flow property / unit: Mass / kg
- Amount rule: Weigh retired blade kg / originating Q; retain reusable material movement separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_use_waste`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_spent_blade)
  - Upper: max(H_spent_blade)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for spent_blade
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Captured untreated-wood sanding dust (`wood_dust`)

Only with confirmed untreated wood, no paint/adhesive/preservative contamination. Treated substrates require separately characterized streams; no generic clean-wood or landfill assumption.

- Selected flow: Captured untreated-wood sanding dust
- Flow property / unit: Mass / kg
- Amount rule: Measured captured dry mass, moisture correction and substrate loss closure / originating Q; distinguish uncaptured emissions.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_use_waste`
- Sources: `bosch-psm18li-2022`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wood_dust)
  - Upper: max(H_wood_dust)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wood_dust
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Collected grass clippings (`grass_clippings`)

Only when clippings are collected and removal belongs to the rental study; mulching left on site is a different recorded route, not a composting credit.

- Selected flow: Collected grass clippings
- Flow property / unit: Mass / kg
- Amount rule: Weigh actual wet mass with moisture and destination; generated kg / originating Q; retain lawn-service boundary ownership.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_use_waste`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_grass_clippings)
  - Upper: max(H_grass_clippings)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for grass_clippings
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Used mineral-based engine lubricating oil (`used_oil`)

Only actual drainage/recovery of engine_oil; oil burned or leaked is a separate loss/emission. Actual chemical contamination and operator evidence govern the route.

- Selected flow: Used mineral-based engine lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Drain and weigh W_drain by asset/event and divide by originating Q; close it separately against fresh acquisition, inheritance, bottle/sump stocks, unused returns, burning and leakage. Do not subtract W_drain from the upstream oil share charged for depletion/loss; actual treatment and pending events remain separate.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_use_waste`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_used_oil)
  - Upper: max(H_used_oil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for used_oil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Carbon dioxide, fossil, to air (`co2_fossil`)

Only fossil carbon actually oxidized in a confirmed combustion route; biogenic CO2 is separate.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Measured emission or activity * species-specific factor with load/abatement/uncertainty; kg / Q. For co2_fossil only, use measured fossil C oxidized * 44/12; no factor is supplied by this PCR.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_use_emissions`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_co2_fossil)
  - Upper: max(H_co2_fossil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for co2_fossil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Carbon monoxide, to air (`carbon_monoxide`)

Only measured/modelled CO by engine, load and time with approved source; not a CO2-derived estimate.

- Selected flow: Carbon monoxide, to air
- Flow property / unit: Mass / kg
- Amount rule: Measured emission or activity * species-specific factor with load/abatement/uncertainty; kg / Q. For co2_fossil only, use measured fossil C oxidized * 44/12; no factor is supplied by this PCR.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_use_emissions`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_carbon_monoxide)
  - Upper: max(H_carbon_monoxide)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for carbon_monoxide
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Nitrogen dioxide, to air (`nitrogen_dioxide`)

Only separately resolved NO2; total NOx cannot be renamed NO2 without species conversion evidence.

- Selected flow: Nitrogen dioxide, to air
- Flow property / unit: Mass / kg
- Amount rule: Measured emission or activity * species-specific factor with load/abatement/uncertainty; kg / Q. For co2_fossil only, use measured fossil C oxidized * 44/12; no factor is supplied by this PCR.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_use_emissions`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_nitrogen_dioxide)
  - Upper: max(H_nitrogen_dioxide)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for nitrogen_dioxide
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Particulate matter below 2.5 micrometres, to air (`pm25`)

Only species/size-specific measured or documented model basis for actual sanding or combustion; keep separate process-tagged records for each origin.

- Selected flow: Particulate matter below 2.5 micrometres, to air
- Flow property / unit: Mass / kg
- Amount rule: Measured emission or activity * species-specific factor with load/abatement/uncertainty; kg / Q. For co2_fossil only, use measured fossil C oxidized * 44/12; no factor is supplied by this PCR.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_use_emissions`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pm25)
  - Upper: max(H_pm25)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pm25
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Delivery, collection and customer pickup (`p_logistics`)

#### Inputs

##### Product flows

###### Road freight transport by diesel light commercial van (`delivery_freight`)

Mandatory quantity derivation: logistics_modes mode A: when the supplier per-t*km boundary is verified to include matching empty-return burden, allocate that complete reference on actual loaded tonnes*km, then /Q once, and add no empty reference. Mode B: when the supplier explicitly covers loaded legs only, loaded t*km stays loaded-only and actual empty travel is separately represented by empty_van_operation in vehicle-km. Empty cargo tonnes*km=0 cannot replace empty-travel burden. Record actual causal shares across all jobs including failures, co-loads and customer pickup; shares must close. Unknown boundary remains a gap.

Original collection and normalization context: per reference flow


Only actual supplier freight in this mode. Record all loaded and empty legs, weight/volume constraint and delivery failures; customer pickup requires its own actual vehicle activity, not this van by default.

- Selected flow: Road freight transport by diesel light commercial van
- Flow property / unit: Goods transport (mass*distance) / t*km
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_logistics`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_delivery_freight)
  - Upper: max(H_delivery_freight)
  - Unit: t*km
  - Basis: Per reference flow, independently screened by qa_matched_records for delivery_freight
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Empty diesel light commercial van operation service (`empty_van_operation`)

Only logistics_modes mode B with an actual compatible supplier native reference per empty vehicle-km. Record actual van class, distance, empty-return/failed repositioning, included fuel/emissions/vehicle manufacture-maintenance and boundary. Do not activate when mode A already includes empty returns. If no compatible vehicle-km dataset exists, retain a gap or build a complete expanded subinventory of measured fuel, species emissions and vehicle manufacture/maintenance shares; expansion replaces this service and is not added to it. Zero cargo mass cannot imply zero emissions.

- Selected flow: Empty diesel light commercial van operation service
- Flow property / unit: Distance / km
- Amount rule: Native actual empty vehicle-km d_empty * documented all-job causal share w (sum w=1), divided once by each originating pool Q; use a supplier dataset whose native unit is km and whose boundary matches empty operation. Failure/idle-related trips retain attributable burden without creating Q; external beneficiaries retain their shares.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_logistics`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_empty_van_operation)
  - Upper: max(H_empty_van_operation)
  - Unit: km
  - Basis: Per reference flow, independently screened by qa_matched_records for empty_van_operation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Retirement and waste generation (`p_retire`)

#### Outputs

##### Waste flows

###### Spent NMC lithium-ion tool battery pack (`retired_battery`)

Only confirmed actual retirement of the corresponding asset; identify serial, measured mass, contamination, removed components and ownership. Cross-owner resale is continued service, not automatically end of life.

- Selected flow: Spent NMC lithium-ion tool battery pack
- Flow property / unit: Mass / kg
- Amount rule: Measured actual waste generated kg / generating beneficiary Q; historical N0/R and upstream vector are reconciled, not manufactured again.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retire`
- Sources: `bosch-psm18li-2022`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_battery)
  - Upper: max(H_retired_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded cordless orbital sander body without battery (`retired_sander`)

Only confirmed actual retirement of the corresponding asset; identify serial, measured mass, contamination, removed components and ownership. Cross-owner resale is continued service, not automatically end of life.

- Selected flow: Discarded cordless orbital sander body without battery
- Flow property / unit: Mass / kg
- Amount rule: Measured actual waste generated kg / generating beneficiary Q; historical N0/R and upstream vector are reconciled, not manufactured again.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retire`
- Sources: `bosch-psm18li-2022`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_sander)
  - Upper: max(H_retired_sander)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_sander
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded hand-pushed reel lawn mower (`retired_manual`)

Only confirmed actual retirement of the corresponding asset; identify serial, measured mass, contamination, removed components and ownership. Cross-owner resale is continued service, not automatically end of life.

- Selected flow: Discarded hand-pushed reel lawn mower
- Flow property / unit: Mass / kg
- Amount rule: Measured actual waste generated kg / generating beneficiary Q; historical N0/R and upstream vector are reconciled, not manufactured again.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retire`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_manual)
  - Upper: max(H_retired_manual)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_manual
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded corded electric rotary drill (`retired_corded`)

Only confirmed actual retirement of the corresponding asset; identify serial, measured mass, contamination, removed components and ownership. Cross-owner resale is continued service, not automatically end of life.

- Selected flow: Discarded corded electric rotary drill
- Flow property / unit: Mass / kg
- Amount rule: Measured actual waste generated kg / generating beneficiary Q; historical N0/R and upstream vector are reconciled, not manufactured again.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retire`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_corded)
  - Upper: max(H_retired_corded)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_corded
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded four-stroke petrol lawn mower drained of fuel (`retired_fuelled`)

Only confirmed actual retirement of the corresponding asset; identify serial, measured mass, contamination, removed components and ownership. Cross-owner resale is continued service, not automatically end of life.

- Selected flow: Discarded four-stroke petrol lawn mower drained of fuel
- Flow property / unit: Mass / kg
- Amount rule: Measured actual waste generated kg / generating beneficiary Q; historical N0/R and upstream vector are reconciled, not manufactured again.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retire`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_fuelled)
  - Upper: max(H_retired_fuelled)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_fuelled
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded AC lithium-ion tool battery charger (`retired_charger`)

Only confirmed actual retirement of the corresponding asset; identify serial, measured mass, contamination, removed components and ownership. Cross-owner resale is continued service, not automatically end of life.

- Selected flow: Discarded AC lithium-ion tool battery charger
- Flow property / unit: Mass / kg
- Amount rule: Measured actual waste generated kg / generating beneficiary Q; historical N0/R and upstream vector are reconciled, not manufactured again.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retire`
- Sources: `bosch-psm18li-2022`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_charger)
  - Upper: max(H_retired_charger)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_charger
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Verified downstream completion (`p_treat`)

#### Inputs

##### Product flows

###### Hydrometallurgical recycling of spent NMC lithium-ion tool battery (`treatment_battery`)

Mandatory quantity derivation: Actual completed matching waste kg / originating Q under waste_events. Use a supplier reference per kg accepted input with boundary/yield evidence, or expand its native process once; never both.

Original collection and normalization context: per reference flow


Only chemistry-confirmed NMC and operator-confirmed hydrometallurgy with completion receipt; manual separate-collection instruction does not prove this route.

- Selected flow: Hydrometallurgical recycling of spent NMC lithium-ion tool battery
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treat`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_battery)
  - Upper: max(H_treatment_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Re-refining of used mineral-based engine lubricating oil (`treatment_oil`)

Mandatory quantity derivation: Actual completed matching waste kg / originating Q under waste_events. Use a supplier reference per kg accepted input with boundary/yield evidence, or expand its native process once; never both.

Original collection and normalization context: per reference flow


Only operator-accepted used-oil chemistry and re-refining completion, with actual yield/rejects; energy recovery is a different route.

- Selected flow: Re-refining of used mineral-based engine lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treat`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_oil)
  - Upper: max(H_treatment_oil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_oil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Incineration of spent paper-backed aluminium oxide sanding sheet (`treatment_abrasive`)

Mandatory quantity derivation: Actual completed matching waste kg / originating Q under waste_events. Use a supplier reference per kg accepted input with boundary/yield evidence, or expand its native process once; never both.

Original collection and normalization context: per reference flow


Only accepted contamination-specific waste and evidenced incinerator completion; do not infer incineration, energy credit or harmless ash from paper content.

- Selected flow: Incineration of spent paper-backed aluminium oxide sanding sheet
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treat`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_abrasive)
  - Upper: max(H_treatment_abrasive)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_abrasive
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Material recycling of discarded high-carbon steel hand-saw blade (`treatment_steel`)

Mandatory quantity derivation: Actual completed matching waste kg / originating Q under waste_events. Use a supplier reference per kg accepted input with boundary/yield evidence, or expand its native process once; never both.

Original collection and normalization context: per reference flow


Only actual operator-confirmed metal recovery with contamination and yield evidence; receipt at a collector is not completed recycling.

- Selected flow: Material recycling of discarded high-carbon steel hand-saw blade
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treat`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_steel)
  - Upper: max(H_treatment_steel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_steel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Composting of captured untreated-wood sanding dust (`treatment_wood`)

Mandatory quantity derivation: Actual completed matching waste kg / originating Q under waste_events. Use a supplier reference per kg accepted input with boundary/yield evidence, or expand its native process once; never both.

Original collection and normalization context: per reference flow


Only verified clean untreated substrate and operator acceptance/completed process; no route follows automatically from wood identity.

- Selected flow: Composting of captured untreated-wood sanding dust
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treat`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_wood)
  - Upper: max(H_treatment_wood)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_wood
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Composting of collected grass clippings (`treatment_grass`)

Mandatory quantity derivation: Actual completed matching waste kg / originating Q under waste_events. Use a supplier reference per kg accepted input with boundary/yield evidence, or expand its native process once; never both.

Original collection and normalization context: per reference flow


Only separately collected grass and actual operator composting evidence; on-site mulching, storage and transfer are separate states.

- Selected flow: Composting of collected grass clippings
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treat`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_grass)
  - Upper: max(H_treatment_grass)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_grass
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Qualified service delivery (`p_service`)

#### Outputs

##### Product flows

###### Qualified availability of do-it-yourself machinery without operator (`diy_service`)

Mandatory quantity derivation: 1 Item(s) reference flow = 24 qualified tool-availability hours. Q = sum accepted tool-hours H / 24 h; record actual contracts of any duration. Failed/unavailable hours do not generate Q; their attributable burdens remain.

Original collection and normalization context: per reference flow


Only compatible function/quality/duty strata; time convention is author-defined, not a UN lease duration or running-time default.

- Selected flow: Qualified availability of do-it-yourself machinery without operator
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_service`
- Sources: `un-cpc3-2025`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_native | all inventory rows | Keep native acquired quantity N0 (Item(s)/kg), remaining R and supplier reference separately from expanded environmental vector V. Allocate native quantities first and then expand V with an identified compatible dataset, or allocate an already expanded vector with conserved history; do not add both. Normalize each attributable amount/vector by Q exactly once. Record any supplier boundary omissions before expansion. |  |
| allocation_assets | tools, packs, chargers, reusable parts | For every serial/functional cohort record original N0, original evidenced capacity L0, previously posted native shares A_hist, R=N0-sum(A_hist), phase capacity/history and remaining capacity L. Phase draw A=R_before*d/L_before, 0<=d<=L_before, consumes d of the matched capacity. d includes all capacity consumed by successful, failed, idle, maintenance and non-rental own-use beneficiaries; keep their attribution explicit. Same-cohort idle/failed overhead is assigned to that cohort’s delivered H, never counted as service; other owners/non-rental users retain their shares. At Q=0 carry/identify the attributable burden without division. Revisions change remaining L and prospective rate only, conserve R/V and never reset historical shares. At retirement assign remaining residual R/V once to the documented lifetime beneficiaries through a versioned correction; no silent unallocated residual or fabricated future service. N0=sum(posted A)+R must close in original units for every phase. |  |
| allocation_stock | existing stock, consumables and component changes | Carry original stock quantities/vector separately from already posted shares. Reuse transfers remaining burden only; consumption or irreversible unused discard posts its unposted remainder once. F_new is actual external fresh supply; H_stock/R_stock is inherited physical stock/unposted burden, not repurchase. Unused reusable U/K carries its remainder; drained used oil W_drain or captured waste petrol is waste, not unused return, and cannot credit original material manufacture. Measure combustion/use, spill/leak, waste and future usable stock separately. A new replacement has its own N0/R; removal cannot erase residue or manufacture it again. Unknown historical burden/capacity remains an exact gap and bounded scenario, not zero. |  |
| allocation_events | current operations versus durable obligations | Current cleaning, charging, actual use and treatment belong to their actual generating service pool; they never acquire lifetime shares solely because an asset is durable. A genuinely independent evidenced durable maintenance or lifetime treatment obligation requires its own native L0/R, original quantity, history, remaining capacity and matched beneficiary ledger; do not reuse the tool lifetime for it. |  |
| allocation_waste | generation through completion | Retain generation, storage, dispatch, receipt, actual completion and pending/scenario as different events. Every waste lot retains its generating responsibility and original Q across periods/owners. Dispatch/receipt do not establish completion. Actual treatment replaces the matching scenario or posts one versioned delta; never add actual and the already posted full scenario. Current processing of old stored waste uses its old Q, not current service Q. No automatic avoided-production or recycling credit: physical co-products/exports require an explicit evidenced allocation/substitution study. |  |


## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_asset | p_asset | asset_* | foreground primary record | serial; configuration; N0; acquired date; BOM boundary; M; L0; A_hist; R; L; owner; V; phase d; revision; residual | Supplier production inventory plus traceable calibrated configuration weighing, issue/return, asset history and capacity evidence; separate included pack/charger Mandatory derivation and reconciliation before delivery: Apply allocation_assets/stock/native before one division by Q; retain native and vector balances Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); kg; h | each event and interval reconciliation | all owners and full history plus current reporting interval | actual provider/customer/owner/operator | per reference flow | calibration, original records, serial/lot links, omissions and uncertainty |
| cp_hub_energy | p_hub | hub_electricity | foreground primary record | meter; timestamp; start/end kWh; depot area/activity; cohorts; overhead allocation; Q | Calibrated submeter and reconciliation to site invoice; separate user chargers Mandatory derivation and reconciliation before delivery: Allocate actual depot overhead by documented causal activity then 3.6*kWh/Q Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kWh; MJ | each event and interval reconciliation | complete reporting interval incl idle/failure | actual provider/customer/owner/operator | per reference flow | calibration, original records, serial/lot links, omissions and uncertainty |
| cp_hub_material | p_hub | wash_water; carbonate_cleaner | foreground primary record | row_id; lot; SDS; compatibility; water volume/density; chemical purity/mass; stock; H; Q | Row-specific weighing/flow meter, procurement and cleaning log; each chemical separate Mandatory derivation and reconciliation before delivery: Convert volume using actual density; attribute each chemical/water mass to matching service pool /Q Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; m3 | each event and interval reconciliation | each wash and stock interval | actual provider/customer/owner/operator | per reference flow | calibration, original records, serial/lot links, omissions and uncertainty |
| cp_hub_waste | p_hub | wash_effluent | foreground primary record | lot; kg; chemistry; contaminants; generation Q; storage; dispatch; receipt; completed; operator | Effluent flow/mass records and samples with chain of custody; no assumed sewer route Mandatory derivation and reconciliation before delivery: waste_events: generated mass / original Q; treatment separately on actual completed mass Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | each event and interval reconciliation | generation through actual closure incl later periods | actual provider/customer/owner/operator | per reference flow | calibration, original records, serial/lot links, omissions and uncertainty |
| cp_use_energy | p_use | user_electricity | foreground primary record | tool/pack/charger serial; plug kWh; timestamps; state of charge; active/idle/failure; extraction; user; H; Q | Matched plug/charger meter and customer log; state-of-charge correction across rental boundaries with measured compatible pack energy; no Ah-to-kWh default Mandatory derivation and reconciliation before delivery: Attribute measured AC input incl losses to matching service; convert3.6 and /Q once Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kWh; MJ; h | each event and interval reconciliation | every actual use, charge and standby interval | actual provider/customer/owner/operator | per reference flow | calibration, original records, serial/lot links, omissions and uncertainty |
| cp_use_fuel | p_use | petrol_e10; engine_oil; recovered_petrol_spill | foreground primary record | row_id; engine; grade/SDS; fossil fraction; density/temperature; F_new; H_stock (not service H); A_hist; R_stock/vector; C; S_recovered; S_unresolved; U; K_bottle; K_sump; W_drain; B; L; spill lot/compartment/unresolved fate; original Q; waste events | Row-specific weighing/calibrated levels, procurement/inheritance/issue-return/drain logs, original stock burden chain and spill capture/site records; new supply, actual use and wastes distinct, unused return not confused with used oil Mandatory derivation and reconciliation before delivery: Close physical stock and separate unposted burden under fuel_stock_balance; upstream A_supply includes irreversible loss and /Q once; C/B only for actual combustion emissions; W_drain/captured waste petrol use original Q; unknown spill/leak fate remains a gap Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; L | each event and interval reconciliation | each issue/use/drain/spill and complete stock history | actual provider/customer/owner/operator | per reference flow | calibration, original acquisition/inheritance, serial/lot links and physical/burden/event closure |
| cp_use_consumable | p_use | abrasive_paper; steel_saw_blade | foreground primary record | row_id; supplier; composition; grit/geometry; lot; original mass/vector; posted share; issued/returned/worn/discarded; substrate; Q | Calibrated item/lot weighing, material specification and issue/return/wear record; count only with measured mass per identical configuration Mandatory derivation and reconciliation before delivery: allocation_stock then one /Q; preserve remaining reusable stock and irreversible unused discard Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; Item(s) | each event and interval reconciliation | each use plus complete lot history | actual provider/customer/owner/operator | per reference flow | calibration, original records, serial/lot links, omissions and uncertainty |
| cp_use_waste | p_use | spent_abrasive; spent_blade; wood_dust; grass_clippings; used_oil | foreground primary record | row_id; lot; asset; generation kg; moisture; contaminants; Q_origin; opening/end storage; dispatch; receipt; completed | Row-specific scale and sampling, customer return/weighbridge documents; capture substrate loss and dust extraction, drainage and grass collection Mandatory derivation and reconciliation before delivery: Reconcile each waste lot separately under waste_events; generated/originating Q; never sum incompatible waste denominators Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | each event and interval reconciliation | each generating event through closure | actual provider/customer/owner/operator | per reference flow | calibration, original records, serial/lot links, omissions and uncertainty |
| cp_use_emissions | p_use | co2_fossil; carbon_monoxide; nitrogen_dioxide; pm25 | foreground primary record | row_id; species; origin; engine/substrate; active/load; capture/abatement; measured kg or factor/version/unit; fossil C; uncertainty; Q | Species-resolved measurements or independently verified matching model; measured fossil-carbon oxidation balance for CO2 only Mandatory derivation and reconciliation before delivery: Actual emission total /Q; species factors distinct; no CO2 formula for CO,NO2,PM or other non-CO2 species Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; kg/activity | each event and interval reconciliation | each actual use/load condition; full interval | actual provider/customer/owner/operator | per reference flow | calibration, original records, serial/lot links, omissions and uncertainty |
| cp_logistics | p_logistics | delivery_freight; empty_van_operation | foreground primary record | leg/origin/destination/actual van class; loaded_tkm; d_empty vehicle-km; mode A/B/expanded; supplier native unit/empty coverage/manufacture-maintenance/fuel-emission boundary; co-load constraint; all-job causal shares w; failure/idle/pickup; Q; replaced reference IDs | Dispatch/odometer/actual route and original supplier boundary documents; independently verify contained empty travel; all jobs/beneficiaries recorded, empty travel never based on cargo mass Mandatory derivation and reconciliation before delivery: logistics_modes: mode A complete empty-inclusive tkm/Q; mode B loaded-only tkm/Q plus separate actual d_empty*w/Q (sum w=1); full expansion replaces covered references; mutually exclusive per job/boundary, no duplicate energy Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; t*km; km (vehicle-km) | each event and interval reconciliation | all outward/return/failure legs | actual provider/customer/owner/operator | per reference flow | original boundary/native unit, route/share closure and non-overlapping replacement evidence |
| cp_retire | p_retire | retired_* | foreground primary record | row_id; serial; owner/history; N0; A_hist; R; V; actual mass; removed components; retirement reason; generated lot; Q_origin | Physical retirement inspection, calibrated separated-component weighing and stock ledger, distinguish resale and irreparable loss Mandatory derivation and reconciliation before delivery: Close residual under allocation_assets; generated waste kg/origin Q; removed battery/tool masses cannot overlap Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; Item(s) | each event and interval reconciliation | actual retirement and all beneficiary history | actual provider/customer/owner/operator | per reference flow | calibration, original records, serial/lot links, omissions and uncertainty |
| cp_treat | p_treat | treatment_* | foreground primary record | specific waste lot/chemistry; operator; technology; permit/geography/date; kg dispatched/received/completed; output/reject/yield; original Q; scenario version; actual delta | Matched chain of custody, operator actual process-completion receipt and dataset boundary/unit; collector acceptance alone insufficient Mandatory derivation and reconciliation before delivery: waste_events: completed matching input kg/original Q; replace scenario/delta once; supplier reference or full expansion once Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | each event and interval reconciliation | generation through actual completion across periods | actual provider/customer/owner/operator | per reference flow | calibration, original records, serial/lot links, omissions and uncertainty |
| cp_hub_blade | p_hub | replacement_mower_blade; retired_mower_blade | foreground primary record | row_id; tool/part serial; alloy/configuration; supplier; original kg/vector; history; new/removed mass; sharpening/replacement; residual; generated lot; original Q; waste states | Calibrated separated-part weighing, actual work order, supplier specification and serial stock/retirement ledger; event receipts Mandatory derivation and reconciliation before delivery: Native replacement stock and old-part residual conserved; allocated amount /Q once; generated waste /original Q and treatment only on actual completion Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | each intervention and interval reconciliation | complete part history through eventual waste completion | actual depot and operator | per reference flow | Calibration, supplier/work order originals, serial/lot matching and mass/event closure |
| cp_service | p_service | diy_service | foreground primary record | contract; tool serial; function/duty/quality stratum; T; start/end; overlap; outage; accepted H; actual active/idle/failed; all beneficiaries; Q | Timestamped issue/return and acceptance/availability logs linked to customer and asset; measure actual use separately | h; Item(s) | each event and interval reconciliation | complete reporting interval and compatible cohorts | actual provider/customer/owner/operator | H=sum non-overlapping accepted tool-hours; Q=H/24; emit1 Item(s) reference; Q=0 has no conforming per-service result | calibration, original records, serial/lot links, omissions and uncertainty |


### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_quantity | diy_service | H=sum accepted non-overlapping qualified tool-hours; Q=H/24; any contract duration T is measured, not prescribed; compare only compatible strata. | H; T; cp_service | Q |  |
| normalize_once | all inventory rows | q_service=A_attributable/Q; A_attributable is the native or expanded amount already allocated to originating service pool, not an additional asset-production purchase; Q>0. Supplier references retain native denominator until expansion. | A_attributable; Q; cp_service | q_service |  |
| asset_phase | asset_* | R=N0-sum(A_hist); A_phase=R_before*d/L_before; R_after=R_before-A_phase; L_after=L_before-d. A future capacity revision changes L_after prospectively, preserves R_after; at retirement post R_after once. | N0; A_hist; R; d; L; cp_asset | A_phase; R_after; L_after |  |
| electricity_conversion | hub_electricity; user_electricity | E_MJ=3.6*E_kWh; q_service=E_MJ_attributable/Q, retaining metered AC input, charge losses and distinct use/hub attribution. | E_kWh; Q; cp_hub_energy; cp_use_energy | MJ/Item(s) |  |
| waste_events | all generated waste and treatment rows | For each lot: opening storage+generated=closing storage+dispatched+documented in-store losses; dispatched=received+in_transit; received=completed+pending_at_receiver, with same lot and interval or cumulative event scope. Add separate mass-balanced rejects/outputs within treatment. q_generated=generated/Q_origin; q_completed=completed/Q_origin; retain historical Q for old waste. Actual matching amount replaces scenario or posts one delta (actual-previous scenario). Storage/receipt is not completion and pending is not zero. | lot events; Q_origin; cp_hub_waste; cp_use_waste; cp_retire; cp_treat | separate generated/completed intensities and pending disclosure |  |
| co2_carbon | co2_fossil | CO2_fossil=oxidized fossil carbon kg*44/12, only with measured carbon content, fossil fraction and incomplete-oxidation evidence; separate CO,CH4 and residual carbon. CO/NO2/PM use species-specific measurements or activity factors, never this carbon-to-CO2 formula. | fossil carbon oxidized; cp_use_emissions | kg CO2_fossil |  |
| fuel_stock_balance | petrol_e10; engine_oil; recovered_petrol_spill; used_oil | Physical stock per material: H_stock+F_new=C+S+K+U (petrol); H_stock+F_new=K_bottle+K_sump+U+W_drain+B+L (oil). S=S_recovered+S_unresolved; spill/leak is not combustion. Separate burden closure: R_before+newly acquired unposted burden=A_supply+R_after. A_supply is only this interval depleted/irreversibly discarded portions’ unposted upstream share, including S and W_drain, excluding reusable U/K and previously posted shares. Native F_new and inherited H_stock are ledger records, not additive to allocated A_supply. Waste-oil/petrol treatment is a separate event and never credits original supply; if service shares were previously allocated, retain A_hist and transfer only R, never assume new or zero stock. | F_new; H_stock; A_hist; R_stock; C; S; K; U; W_drain; B; L; cp_use_fuel | separate physical stock, upstream shares and waste/unresolved fate |  |
| logistics_modes | delivery_freight; empty_van_operation | Choose mutually exclusive mode per job/boundary: A=verified empty-inclusive supplier tkm reference; B=explicit loaded-only supplier tkm plus actual empty-operation d_empty*w (native km), sum w=1. Divide each attributable amount by its originating Q once. A complete measured vehicle subinventory replaces the loaded/empty references it covers and is not added; missing compatible boundary/unit remains a gap. Document and close causal co-load/failure/idle/external-beneficiary shares. | loaded_tkm; d_empty; w; Q; supplier boundary; cp_logistics | disjoint supplier tkm and empty vehicle-km intensities |  |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Synthetic closure examples (not observations or defaults)

Service/energy: a synthetic compatible cohort delivers H=36 qualified tool-hours in contracts of arbitrary actual T, hence Q=1.5 Item(s). Measured AC input is0.72 kWh, including separately identified active0.50, idle0.10, failed0.04 and charge-loss0.08 kWh; these sum0.72. Actual running time is measured separately. q=0.72*3.6/1.5=1.728 MJ/Item(s); do not divide again or treat36 h as engine hours.

Asset ledger: synthetic N0=2 identical tool units, L0=200 capacity-hours. Historical draw50 h posts0.5 units, leaving R=1.5,L=150. Current phase consumes30 h (20 qualified rental,5 failed,5 idle), posts1.5*30/150=0.3 units, leavesR=1.2,L=120. H=20 givesQ=5/6; current asset intensity0.3/(5/6)=0.36 units/Item(s), including failure/idle overhead. Historical0.5 is not reposted. Prospectively revise remaining L=120 toL=60 h while R stays1.2; revised lifetime total140=historical50+current30+remaining60, and140 is not remaining capacity. Next10 h posts0.2 and leavesR=1.0,L=50. Retirement posts residual1.0 once to documented lifetime beneficiaries. Closure0.5+0.3+0.2+1.0=2; original capacity closes200=50+30+10+retired unused50+prospective reduction60; within revised total140, remaining L is60 immediately after revision and50 after the next10 h, without inventing60 h of delivered service or erasing burden. These numbers do not prescribe a tool life.

Waste event ledger: one synthetic waste stream has historical stored5 kg and current generated10 kg;15=closing7+dispatch8. Historical dispatch3 plus current5; historical closing2 plus current5=7. Dispatch8=received6+transit2 (historical1,current1). Received6=completed4+pending2; historical received2=completed1+pending1; current received4=completed3+pending1. Current Q=2.5 gives generation10/2.5=4 kg/Item(s) and actual completed current treatment3/2.5=1.2 kg/Item(s). Historical completed1 uses historical Q=4, giving0.25 kg/historical Item(s); it cannot enter current1.2. Pending2,transit2 and storage7 remain explicit. If scenario treatment for the same current3 kg was already posted, replace it or post only its evidenced delta once. No total treatment4/2.5 is allowed.

Existing consumable stock: synthetic original1.0 kg acquired stock has historically consumed and posted0.4 kg-equivalent, unposted reusable0.6. This interval consumes0.2 and irreversibly discards unused0.1, leaving reusable0.3. Physical closure1.0=posted prior0.4+consumed0.2+unused loss0.1+remaining0.3; only0.3 newly posts this interval with its carried vector, /current Q once. Do not manufacture1.0 again or drop the0.1 unused loss.

Liquid stocks (synthetic, all original units closed): petrol historically acquired2.4 kg had0.4 consumed/posted, leaving inherited physical H_stock=2 and unposted R_before=2; F_new=4 newly acquired. Physical2+4=combusted C3+irreversible spill S0.5+usable ending K2+unused return U0.5. S0.5=captured waste petrol0.2+unrecovered unresolved fate0.3; do not assume evaporation, soil release or combustion for the latter, and obtain species/compartment evidence. Unposted burden2+4=A_supply3.5+R_after2.5; full original2.4+4=historical posted0.4+current3.5+carried2.5. With Q=2.5, upstream3.5/2.5=1.4 kg supply-equivalent/Item(s), actual combustion3/2.5=1.2 kg/Item(s), captured waste0.2/2.5=0.08 kg/Item(s), unresolved fate0.3/2.5=0.12 kg/Item(s). Do not repurchase inherited2, subtract spill0.5 from upstream burden or count spilled fuel as combustion CO2.

Separate oil cohort: inherited usable H_stock=1 with unposted R_before=1 plus F_new=1; physical2=usable bottle K_bottle0.2+unused return U0.1+usable sump K_sump0.6+drained used oil W_drain0.8+actual burning B0.1+leakage L0.2. In this synthetic example no service share has yet been assigned to the carried usable portions, so2=current upstream A_supply1.1+carried R_after0.9, with1.1=waste oil0.8+burning0.1+leakage0.2. If sump service shares were already assigned in the actual case, retain its A_hist/R without resetting. At Q=2.5 upstream is0.44 kg-equivalent/Item(s), waste oil0.32, burning0.04 and leakage0.08 kg/Item(s), with0.9 kg and its remainder carried. Used-oil collection does not subtract its0.8 original manufacture; unknown leakage species/compartment remains an explicit gap.

Transport (synthetic one job pool Q=2.5): actual loaded0.2 t over30 km=6 t*km, empty return30 vehicle-km. In mode A the supplier is verified to include that empty return within its6 t*km reference: report only6/2.5=2.4 t*km/Item(s), no extra empty reference. In mode B the supplier explicitly covers loaded legs only: report2.4 t*km/Item(s) plus independent empty30/2.5=12 vehicle-km/Item(s). If actual causal empty shares are pool A0.6,pool B0.4, native18+12=30 vehicle-km and each pool divides by its own Q; failure-related shares remain in their attributable pool burden without producing service. Modes A and B cannot be added, and zero cargo mass cannot erase30 vehicle-km.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_identity | all assets/chemicals | Actual original supplier identity, chemistry, configuration and compatibility; UUID/property/unit verification is separate from applicability and amount evidence. | Direct objects, SDS, original specifications, unresolved field list |
| quality_coverage | whole category and full lifecycle | Report functional strata, manual/mains/battery/fuel, geography/year and actual route completeness; unobserved strata cannot receive inferred sample values. | Boundary matrix and explicit primary data gaps |
| quality_history | stock, operation and waste | Original N0/R/V and L0 histories, matched intervals, Q, durable obligations and event status remain inspectable. Unknown past owners, stock burden, fuel composition, actual waste chemistry/operator route and missing customer operation remain gaps. | Original logs, balances, receipt chain, sensitivity and uncertainty |


## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_scope | classification/identity | Confirm actual home/garden or amateur/hobby role, operator absence and full class coverage. Service UUID remains unresolved until a verified official service object matches this meaning; count support alone is insufficient. | un-cpc3-2025 |
| validate_basis | all inventory rows | Require non-overlapping qualified H, compatible stratum, Q=H/24>0, separate active/idle/failed records and one normalization. No direct conversion from rent-days/nameplate/area to operation or energy. |  |
| validate_conservation | assets, stock and obligations | Check N0=sum posted shares+R and carried V, original L0 and phase histories, future capacity revisions, all beneficiaries and retirement residual. Reject repeated manufacture or excluded unused irreversible loss. Independent durable obligations need separate native ledger. |  |
| validate_events | waste/treatment | Require lot-specific mass and event closure, original generating Q, actual completion evidence and scenario replacement/delta version. Receipt or dispatch cannot become completion; old waste cannot inherit current Q or tool-life shares. Unknown actual route/chemistry is inconclusive, not generic disposal. |  |
| validate_physical | native inputs, expanded inventories and emissions | Every actual exchange has an atomic localized identity, process-owned protocol, units/conversions and primary support. Supplier-reference and expanded alternatives cannot overlap. CO2 carbon balance cannot quantify other species. Retain all unverified UUID and source gaps; a complete mechanical check is not scientific or translation approval. |  |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground_service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | A separately qualified function/time stratum with actual physical lifecycle and disclosed primary evidence |
| excluded_use | Universal DIY equipment average; assumed active-hour intensity; automatic rental-vs-purchase benefit; scientific approval claim; unresolved route presented as completed |
| required_metadata | Contract/function/quality/model/route; H,T,Q; geography/year; all beneficiaries; N0/R/V/L0 histories; supplier pins; actual waste event ownership |
| required_quality_disclosure | Unresolved service and atomic UUIDs; absent manufacturing/use/chemistry/operator data; conditional exemplars; scenarios/pending; uncertainty and incompleteness |
| update_trigger | Actual model or chemistry change, lifetime/capacity revision, new stock evidence, user-use record, route completion or scenario correction |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Version3.0 Explanatory Notes,30 June2025, parent73/732 and73270; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Category scope only: home/garden, lawnmowers, amateur/hobby and home repairs; duration irrelevant for classification; no lifecycle amounts |
| ce-equipment-2019 | literature | ERA/CNG/SGS Search/CE Delft, Research report Carbon footprint of construction equipment,2019, PDF5–7 (printed8–13),14–15 (printed26–29); https://cedelft.eu/wp-content/uploads/sites/2/2021/03/CE_Delft_2S35_Carbon-footprint-of-construction-equipment-report.pdf | Lifecycle decomposition and hired/on-site/switched-on/active distinction only. Ten construction cases, GWP-only, maintenance excluded and first-owner scope; no domestic-tool life,mass,factors,credits or automatic benefit |
| bosch-psm18li-2022 | handbook | Robert Bosch Power Tools, PSM18LI original instructions,1 609 92A83L (04.07.2022), PDF12–18; https://www.bosch-diy.com/storage/en-gb/psm-18-li-100038017-original-pdf-392903-en-gb.pdf | One cordless dry-sander example: removable Li-ion battery/charger, replaceable sanding sheets, material-specific dust extraction, maintenance and historic separate collection. Not evidence for NMC/alumina chemistry, actual treatment or universal/current law; no technical number adopted |
