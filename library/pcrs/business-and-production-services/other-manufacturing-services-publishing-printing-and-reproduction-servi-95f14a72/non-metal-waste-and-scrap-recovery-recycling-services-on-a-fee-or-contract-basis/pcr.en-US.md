---
pcr_id: pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.non-metal-waste-and-scrap-recovery-recycling-services-on-a-fee-or-contract-basis
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract mechanical reprocessing of PET bottle waste into non-food-contact pellets

## 1. Scope and Applicability

This PCR covers a fee- or contract-based mechanical reprocessing service. The operator takes custody of customer-supplied, sorted post-consumer polyethylene terephthalate (PET) bottle waste that is unfit for direct industrial conversion. At a declared plant the operator sorts as needed, reduces size, washes and separates contaminants, dewaters and dries, then melt-filters, extrudes and pelletizes. The operator releases specification-conforming secondary PET pellets for a declared non-food-contact industrial conversion and returns them to the customer or its designated receiver. The operator earns a processing fee. Require documentary evidence that the customer retains economic ownership of the feed and the accepted pellets. Record title and responsibility for each residue separately. [unsd-cpc3-2025; primus-rpet-gate-2025]

CPC 89420 covers industrial transformation of non-metal waste into secondary raw material fit for further processing, including sorting and pelleting of plastics. This PCR covers the PET route above. Source collection and separate haul, consolidation and baling for onward recycling under 94313, wholesale trade without industrial transformation under 61195, and own-account production and sale of pellets belong outside the service boundary. Initial screening or bale opening is an ancillary step inside this route when it serves the contracted transformation. Exclude flake-only release, chemical depolymerization, food-contact decontamination or qualification, added-resin compounding, and manufacture of articles by downstream moulding or other conversion. [unsd-cpc3-2025; uslci-pet-flake-reclaimer; primus-rpet-gate-2025]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.non-metal-waste-and-scrap-recovery-recycling-services-on-a-fee-or-contract-basis |
| classification_refs | CPC 3.0 Non-metal waste and scrap recovery (recycling) services, on a fee or contract basis, narrower scope (89420). See the manifest and unsd-cpc3-2025. |
| covered_products | Contract mechanical reprocessing of sorted, customer-supplied post-consumer PET bottle waste to accepted non-food-contact secondary PET pellets for an identified industrial conversion. |
| excluded_products | Collection and external haul, transfer and preparation for onward recycling, trade without transformation, own-account pellets, flake-only release, chemical recycling, food-contact qualification, added-resin compounding, and downstream article manufacture. |
| representative_product | One reprocessing service at a declared plant for a specified sorted PET bottle feed and pellet grade, with acceptance and custody evidenced by lot. |
| production_route | Accept, open and screen; reduce size, wash and separate; dewater and dry; extrude, filter and pelletize; test and release. |
| market_state | Completed service at first documented positive release of qualifying non-food-contact secondary PET pellets at the reprocessor gate before external dispatch. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Perform the contracted mechanical transformation of customer-supplied sorted PET bottle waste into accepted non-food-contact secondary PET pellets. |
| How much | Service for 1 kg net, unpackaged accepted PET pellets, weighed as released at the recorded pellet moisture. |
| How well | Meet the contract's stated non-food-contact conversion, pellet grade and acceptance specification. Record limits, methods and results for moisture, intrinsic viscosity, contaminant content and pellet size and any declared colour criterion. No universal grade limits are specified here. |
| How long or cycle | Accepted lot intake through first positive technical release, including attributable setup, process cleaning and rework. No use life is assigned. |
| reference_flow_link | pet_reprocessing_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract PET bottle waste reprocessing service measured by accepted secondary PET pellets |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | service order and fee basis; customer ownership and operator custody; site and period; feed and release lot links; feed type and evidence of unsuitability for direct industrial conversion; incoming PET content and moisture and their methods; mechanical route and release gate; pellet grade and intended non-food-contact conversion; acceptance limits and methods and measured release moisture; first-release cohort and stock movements; reject responsibility and outlet; applicable jurisdiction and legal waste or material status at intake and release |

The kilogram scales the service by the conforming material processed. The physical pellet transfer uses the same weighed quantity and preserves the customer material lineage as a distinct flow. The service model assigns no additional product-sale function or extra kilogram of mass to that transfer.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_release | pet_reprocessing_service; accepted_pet_transfer | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Weigh conforming pellets at first positive release on a calibrated scale. Subtract packaging and container tare. Sum the measured net, as-released mass of unique conforming lots in the matching cohort to obtain Q. Retain release moisture readings, timing and method. Street collection mass, inlet bales, dry mass and invoiced tonnage do not establish Q. |
| m_moisture | PET-bearing solids and residuals | Mass and moisture fraction | kg; % | Preserve net wet mass and record a representative moisture method, sampling state and whether the fraction is wet- or dry-basis. Dry mass equals net wet mass × (1 − wet-basis fraction) or net wet mass divided by (1 + dry-basis fraction). Convert percent to fraction first. Use separately measured dry-solids PET fractions to calculate dry PET mass. Use the same moisture and composition basis on both sides of the PET balance. |
| m_energy | line utilities | Energy `93a60a56-a3c8-11da-a746-0800200c9a66` | kWh; MJ | Use actual integrated electricity. Apply 1 kWh = 3.6 MJ once if converting. Track purchased heat separately and retain the meter basis. Convert metered gas volume to energy only with a documented reference temperature, pressure and matched net calorific value if that energy basis is needed. |
| m_water | fresh water and outlet flows | Volume `93a60a56-a3c8-22da-a746-0800200c9a66` | m3 | Reconcile measured withdrawals and wastewater by actual outlet. Convert water volume to mass for an overall water balance with a documented density basis. For measured pollutant loads use matched discharge volume and actual concentration with explicit unit conversion. |
| m_cohort | all inventory rows | Declared row property | row unit | Attribute all exchange numerators A_i to the same site, route and matched release cohort before dividing each numerator once by positive Q. Retain the physical, water and PET balances before allocation. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Sorted customer-supplied, post-consumer PET bottle waste unfit for direct industrial conversion, with a documented acceptance, net mass, contamination, moisture and custody record at the reprocessor intake. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Narrower scope of CPC 3.0 89420, limited to contract mechanical reprocessing to accepted non-food-contact secondary PET pellets. |
| recursive_input_rule | Carry plant-internal flake, regrind and water recirculation as internal quantities. Keep rework and its added burdens on the original order or traced release cohort; count new external batches and first acceptance events once. |
| upstream_dataset_requirement | Link actual operator resource supplies and documented residual treatment in the appropriate product system. Keep previous product life, externally supplied sorting and inbound logistics in the linked waste or material system under its declared recycling convention; link each burden once. |
| disclosure | Declare site, period, route and gate, fee and custody terms, incoming suitability, pellet use and acceptance, rework and stock reconciliation, utility boundaries, outlet and residue fates, permit scope and jurisdiction-specific waste or material status with dates and evidence. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_transform | pet_reprocessing | Include intake inspection and staging, attributable in-line sorting, size reduction, washing and density separation, dewatering and drying, extrusion with melt filtration, pelletization and qualifying tests. Include site utility use, pollution controls and start-up, planned process cleaning and documented rework attributable to the cohort. | unsd-cpc3-2025; primus-rpet-gate-2025; uslci-pet-flake-reclaimer |
| b_release | pet_reprocessing_service; accepted_pet_transfer | End production at the first conforming pellet release at the plant gate. Link its custody handoff to the customer's material ledger. Exclude outbound transport and later moulding. Keep output on hold, failed releases and failed runs in stock, rework or the documented residual ledger as appropriate. | unsd-cpc3-2025; primus-rpet-gate-2025 |
| b_outlets | washwater and residues | Include in-boundary wastewater treatment and capture equipment. Follow actual on-site outlets and report distinct residual streams with documented treatment or recovery links. Sewer or tanker transfers are waste flows to the receiver; direct environmental releases are elementary loads by substance and receiving compartment. Count each transfer or load at the selected boundary once. | primus-rpet-gate-2025; uslci-pet-flake-reclaimer |
| b_status | feed, pellets and each outlet | Record the legal status and applicable jurisdiction for feed, accepted pellets and diverted streams, plus dated evidence for the facility and outlet route. Confirm what each receiver accepts and is authorized to receive. Technical acceptance and waste status require separate evidence. Where status or a permit condition is uncertain, preserve the gap and require review before representing the route as compliant. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| pet_reprocessing | Contract PET bottle waste reprocessing | required | One matched site and route from accepted feed through first conforming pellet release. Maintain separate intake, washing and drying, extrusion, quality release and outlet ledgers. | foreground | pet_reprocessing_service |

### Process: Contract PET bottle waste reprocessing (`pet_reprocessing`)

Use the following crossing exchanges where evidenced. Intermediate flake, recirculating water and in-line returned regrind remain internal. Record additional actual inputs, segregated residues, recovered materials and elementary releases as separate identified exchanges in their own units. Characterize actual mixed streams by origin, composition and disposition. Model their individual constituents separately only when physical segregation or measured elementary loads establishes distinct exchanges.

#### Inputs

##### Product flows

###### Grid electricity (`grid_electricity`)

Use integrated site electricity serving the declared process and its attributable auxiliaries. Reconcile measured line and shared circuits to the supply meter.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: primus-rpet-gate-2025; uslci-pet-flake-reclaimer

###### Purchased process steam (`purchased_steam`)

Record when purchased steam crosses the site boundary. Use supplier heat measurement or supplied steam and returned condensate measurements with documented enthalpy basis. Steam made on site is internal.

- Selected flow: Purchased process steam
- Flow property / unit: Energy / MJ
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: primus-rpet-gate-2025

###### Purchased industrial heat delivered as hot water (`purchased_hot_water_heat`)

Record metered net heat at a purchased hot-water connection when present. Include its supply separately from purchased steam and on-site combustion.

- Selected flow: Purchased industrial heat delivered as hot water
- Flow property / unit: Energy / MJ
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: primus-rpet-gate-2025

###### Pipeline natural gas (`boiler_natural_gas`)

Record attributable natural gas supply for actual onsite burn and documented attributable nonburn losses. Under c_fuel_supply_vs_burn reconcile returns, stocks and loss fates and retain meter reference conditions.

- Selected flow: Pipeline natural gas
- Flow property / unit: Volume / m3
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: primus-rpet-gate-2025; uslci-pet-flake-reclaimer

###### Diesel fuel (`handling_diesel`)

For actual in-boundary diesel handling include fuel burned and documented attributable nonburn losses. Reconcile equipment quantities and loss fates under c_fuel_supply_vs_burn. Convert volume to mass on a documented density and temperature basis.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: primus-rpet-gate-2025; uslci-pet-flake-reclaimer

###### Supplied tap water (`supplied_water`)

Record externally supplied tap-water makeup for washing, equipment cleaning and cooling if used. Meter any separate supply or abstraction by source. Recirculation remains internal.

- Selected flow: Supplied tap water
- Flow property / unit: Volume / m3
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: primus-rpet-gate-2025; uslci-pet-flake-reclaimer

###### Sodium hydroxide solution (`sodium_hydroxide_solution`)

Record actual wash chemical issue if used, with product concentration, net mass and stock change. Retain solution mass and active constituent content as two descriptors of the same exchange.

- Selected flow: Sodium hydroxide solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: primus-rpet-gate-2025; uslci-pet-flake-reclaimer

###### Iron(III) chloride solution (`iron_chloride_solution`)

Record when used as an on-site wastewater treatment coagulant. Retain the as-supplied concentration and net issue adjusted for stock.

- Selected flow: Iron(III) chloride solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: primus-rpet-gate-2025

###### Polyaluminium chloride solution (`polyaluminium_chloride_solution`)

Include actual, separately documented issue when the plant uses the verified solution for in-boundary PET washwater coagulation. Record supplier grade, concentration and any separate iron(III) chloride issue.

- Selected flow: Polyaluminium chloride solution
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable net mass on the as-supplied basis by positive first-released net pellet mass Q for the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stage_chemical_issue`
- Sources: `primus-rpet-gate-2025`; `faerber-schmid-pet-wash-treatment`

###### Polyacrylamide flocculant (`polyacrylamide_flocculant`)

Include separately verified polyacrylamide issued for attributable onsite washwater flocculation. Identify actual grade and form and document the active fraction of any supplied formulation.

- Selected flow: Polyacrylamide flocculant
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable net mass on the as-supplied basis by positive first-released net pellet mass Q for the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stage_chemical_issue`
- Sources: `primus-rpet-gate-2025`; `faerber-schmid-pet-wash-treatment`

###### Hydrochloric acid solution (`hydrochloric_acid_solution`)

Include when the site actually issues a separately identified hydrochloric acid solution for eligible onsite washwater pretreatment. Preserve the supplied concentration and actual stage.

- Selected flow: Hydrochloric acid solution
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable net mass on the as-supplied basis by positive first-released net pellet mass Q for the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stage_chemical_issue`
- Sources: `primus-rpet-gate-2025`; `faerber-schmid-pet-wash-treatment`

##### Waste flows

###### Sorted post-consumer PET bottle waste (`pet_bottle_feed`)

Record accepted net as-received input under customer ownership and operator custody. Record the sampled PET fraction and incoming moisture separately. Quarantined and refused arrivals remain outside accepted feed.

- Selected flow: Sorted post-consumer PET bottle waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; primus-rpet-gate-2025

#### Outputs

##### Product flows

###### Contract PET bottle waste reprocessing service measured by accepted secondary PET pellets (`pet_reprocessing_service`)

Use first positive acceptance of conforming pellets linked to the fee order to measure one service reference.

- Selected flow: Contract PET bottle waste reprocessing service measured by accepted secondary PET pellets
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; primus-rpet-gate-2025

###### Accepted non-food-contact secondary PET pellets (`accepted_pet_transfer`)

Record the physical custody transfer of the same accepted mass Q, at the gate and as-released net mass. Keep the transfer as the customer's material and associate it with the single service inventory when linking models.

- Selected flow: Accepted non-food-contact secondary PET pellets
- Flow property / unit: Mass / kg
- Amount rule: 1 kg net physical pellets, from the same unique release
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; primus-rpet-gate-2025

###### Recovered high-density polyethylene bottle-cap fraction (`recovered_hdpe_caps`)

Record separately identified and measured HDPE cap material only when its accepted outlet and product status are evidenced. Confirm polymer identity and avoid duplicating any HDPE counted in a waste fraction.

- Selected flow: Recovered high-density polyethylene bottle-cap fraction
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: primus-rpet-gate-2025; franklin-recycled-resin-2011

##### Waste flows

###### Unprocessed sorted PET bottle waste returned to the customer (`unused_pet_return`)

Record already accepted feed returned without reprocessing; keep it separate from intake refusal and from waste sent to treatment.

- Selected flow: Unprocessed sorted PET bottle waste returned to the customer
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; primus-rpet-gate-2025

###### Discarded high-density polyethylene bottle-cap fraction (`discarded_hdpe_caps`)

Record the measured HDPE cap fraction still transferred as waste under the actual outlet terms. The same mass cannot appear as recovered cap product.

- Selected flow: Discarded high-density polyethylene bottle-cap fraction
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: primus-rpet-gate-2025; franklin-recycled-resin-2011

###### PET washing flotation reject (`wash_float_reject`)

Record when cap and label material remains one physical mixed float reject. Retain composition evidence. Exclude any cap or other material physically segregated and booked under its own exchange.

- Selected flow: PET washing flotation reject
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: primus-rpet-gate-2025; franklin-recycled-resin-2011

###### Captured PET fines from bottle grinding (`captured_pet_fines`)

Record separately when PET fines are captured as a distinct solid stream and discarded. Keep solids retained in wash sludge in the sludge record.

- Selected flow: Captured PET fines from bottle grinding
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: primus-rpet-gate-2025; uslci-pet-flake-reclaimer

###### Sludge from PET washwater treatment (`wash_sludge`)

Weigh the separately collected sludge as handed off. Record dry solids, measured PET content where relevant, receiver and treatment fate. Exclude solids already recorded in separate streams.

- Selected flow: Sludge from PET washwater treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: primus-rpet-gate-2025; uslci-pet-flake-reclaimer

###### Spent PET melt-filtration residue (`extrusion_filter_cake`)

Separate residue removed from melt filters from spent hardware and from pellet rejects. Record net mass, PET content and disposal pathway.

- Selected flow: Spent PET melt-filtration residue
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: primus-rpet-gate-2025

###### Discarded off-specification PET pellets (`discarded_pet_pellets`)

Record final rejects that leave the process as waste. Keep pellets placed on hold or recirculated for rework in the lot ledger until their disposition is known.

- Selected flow: Discarded off-specification PET pellets
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: primus-rpet-gate-2025

###### PET wash effluent transferred to sewer treatment (`sewer_washwater`)

Use the attributable volume discharged to the documented sewer receiver. Separately record any tanker-routed effluent with its own receiver and the required concentration records. Discharge to sewer does not establish a direct release to surface water.

- Selected flow: PET wash effluent transferred to sewer treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: primus-rpet-gate-2025; uslci-pet-flake-reclaimer

###### PET wash effluent sent for off-site treatment by tanker (`tanker_washwater`)

When this route is used, measure the quantity physically accepted by the named treatment facility. Reconcile it with tank movements and separate any sewer transfer from this quantity.

- Selected flow: PET wash effluent sent for off-site treatment by tanker
- Flow property / unit: Volume / m3
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: primus-rpet-gate-2025; uslci-pet-flake-reclaimer

##### Elementary flows

###### Phosphate to fresh water (`phosphate_to_freshwater`)

When actual site effluent reaches fresh water directly, record the load if sampled phosphate and matched outfall volumes establish it. Document authorization and compliance status separately. Preserve the analytical reporting basis. Convert on the matching chemical basis only when the result identifies phosphate reported as P.

- Selected flow: Phosphate to fresh water
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: primus-rpet-gate-2025; uslci-pet-flake-reclaimer

###### Total suspended solids to fresh water (`tss_to_freshwater`)

Use for measured total suspended solids at an actual direct fresh-water outfall. Retain the analytical solids convention. Keep captured solids and solids transferred to external treatment outside this elementary load.

- Selected flow: Total suspended solids to fresh water
- Flow property / unit: Mass / kg
- Amount rule: Divide the actual direct load on a compatible reporting basis by positive first-released net pellet mass Q for the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_direct_freshwater_indicators`
- Sources: `franklin-recycled-resin-2011`

###### Biochemical oxygen demand discharged to fresh water (`bod_to_freshwater`)

Record measured biochemical oxygen demand in kg O2 for a confirmed direct fresh-water outfall. Retain the incubation duration and method. Bind only to a matching native indicator.

- Selected flow: Biochemical oxygen demand to fresh water
- Flow property / unit: Mass / kg
- Amount rule: Divide the actual direct load on a compatible reporting basis by positive first-released net pellet mass Q for the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_direct_freshwater_indicators`
- Sources: `franklin-recycled-resin-2011`

###### Chemical oxygen demand discharged to fresh water (`cod_to_freshwater`)

Record measured chemical oxygen demand in kg O2 for a confirmed direct fresh-water outfall. Preserve the analytical method. Use the reported COD independently of measured BOD.

- Selected flow: Chemical oxygen demand to fresh water
- Flow property / unit: Mass / kg
- Amount rule: Divide the actual direct load on a compatible reporting basis by positive first-released net pellet mass Q for the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_direct_freshwater_indicators`
- Sources: `franklin-recycled-resin-2011`

###### Methane from onsite gas boiler (`boiler_methane_to_air`)

Use for actual gas firing when boiler-specific measured methane or a factor compatible with the documented firing states supports it. Keep evidenced nonburn gas losses in a separate fate ledger.

- Selected flow: Methane to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable measured or otherwise evidenced release load by positive first-released net pellet mass Q for the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stationary_and_mobile_fuels`
- Sources: `epa-ap42-natural-gas-combustion`

###### Nitrous oxide from onsite gas boiler (`boiler_nitrous_oxide_to_air`)

Use for actual gas firing and representative measured N2O or a factor matched to the boiler type, duty and control. Keep the species separate from nitrogen oxides as NO2.

- Selected flow: Nitrous oxide to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable measured or otherwise evidenced release load by positive first-released net pellet mass Q for the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stationary_and_mobile_fuels`
- Sources: `epa-ap42-natural-gas-combustion`

###### Methane from onsite diesel handling equipment (`handling_methane_to_air`)

Use for actual outdoor exhaust from attributable in-boundary diesel handling, with representative species measurements or an applicable nonroad equipment basis. Keep inbound and outbound transport separate.

- Selected flow: Methane to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable measured or otherwise evidenced release load by positive first-released net pellet mass Q for the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stationary_and_mobile_fuels`
- Sources: `ipcc-2006-off-road-combustion`

###### Nitrous oxide from onsite diesel handling equipment (`handling_nitrous_oxide_to_air`)

Use for actual outdoor exhaust and equipment-specific evidence that matches the engine, fuel, duty and aftertreatment. Preserve the N2O mass basis.

- Selected flow: Nitrous oxide to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable measured or otherwise evidenced release load by positive first-released net pellet mass Q for the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stationary_and_mobile_fuels`
- Sources: `ipcc-2006-off-road-combustion`

###### Filterable grinding particulate matter to outdoor air (`filterable_grinding_pm_to_air`)

Include a representative mass measurement for an actual outdoor grinding release after any installed controls, with its size or filter fraction. Use a PET-specific identity only if composition is established independently.

- Selected flow: Filterable particulate matter to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable measured or otherwise evidenced release load by positive first-released net pellet mass Q for the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_grinding_air_release`
- Sources: `pet-shredding-airborne-particles-2024`; `franklin-recycled-resin-2011`

###### Fossil carbon dioxide to outdoor air (`co2_fossil_to_air`)

Under c_combustion_species use measured loads or compatible factors for actual onsite fossil combustion. Preserve source-specific stationary and mobile loads and verified fuel carbon origin. Keep onsite combustion separate from upstream supply.

- Selected flow: Fossil carbon dioxide to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: primus-rpet-gate-2025; uslci-pet-flake-reclaimer

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_assign | pet_reprocessing | Subdivide into measured stages and assign resources to orders or traced lots where practicable. Charge in-scope wash, extrusion, start-up, cleaning, hold, failed-run and rework burdens to their originating cohort. Carry burdens with opening and closing work in progress, supported by the stock ledger. | primus-rpet-gate-2025; franklin-recycled-resin-2011 |
| a_shared | shared utilities and outlet treatment | Allocate only the unseparated portion. Use a documented causal driver, for example metered flow by circuit for washwater or integrated measured power under relevant duty states for shared drying. Include every user, reconcile the assigned amounts to meter totals across the same time window and report coverage and sensitivity. |  |
| a_custody | pet_reprocessing_service; accepted_pet_transfer | Account for the service burden once. Retain incoming feed and accepted pellets as customer material custody movements and represent the pellet mass once in physical balances. The linked owner model declares upstream waste and material responsibility and the recycling convention. Do not book an automatic avoided-virgin, waste-treatment or downstream conversion credit. | unsd-cpc3-2025; franklin-recycled-resin-2011 |
| a_recovery | recovered materials and waste | Record each outlet as observed, with actual ownership, acceptance, legal status and burden responsibility. Retain waste handling in the service for attributable wastes. If a genuinely separate recovered material has its own function and receives shared burden, first subdivide; then document the physical causal relationship or a justified alternative under the study method and test its sensitivity. Keep unallocated balances and separate linked treatment burdens. | primus-rpet-gate-2025; franklin-recycled-resin-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

These are site ledgers for collecting and reconciling evidence. A formal exchange-level collection link requires a verified compatible native flow identity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake | pet_reprocessing | Feed, custody and inventory | Order, intake, lot movement and inventory ledger | Fee and title terms, lot, bale type, origin, upstream preparation, direct-use unsuitability, status, net mass and tare, moisture, composition, receipt and refusal, opening and closing stock and WIP with carried burdens | Link documented custody and intake screening to calibrated net weighing. Sample moisture and dry PET fraction by representative feed stratum; retain method, timing and sampling frame. | kg; % | Each receipt and stock movement; reconcile at period close | Matched cohort including traced carry-in | Declared plant intake and staging | Sum accepted feed once by lot and state; separately record returns, refusals and changes in inventory | Contract, receipt and custody records, scale calibration, test results and reconciled stock ledger |
| cp_release | pet_reprocessing | Acceptance and physical transfer | Quality, production and release ledger | Feed lot and work order links, pellet lot, grade, end use, test method, limits and results, moisture, net and tare, hold, rework, release event and recipient | Weigh and sample each release lot under stated conditions; link unique first passing disposition to the custody handoff and exclude dispatch duplication. Associate prior processing with the same order. | kg; %; specification units | Each lot and each disposition | Complete release cohort with associated WIP | Pellet line to first release gate | Sum net as-released mass of unique conforming lots to Q and preserve separate outputs for holds, rework and residues | Calibrated scale, release certificate, original tests, lot genealogy and custody receipt |
| cp_utilities | pet_reprocessing | Utilities and consumables | Meter, supplier and operating ledger | Asset and stage, run and time identifiers, electricity readings, actual heat and steam supply, gas conditions, stock issue and return by specific fuel and chemical, concentrations, shared usage and duty states, idle and start-up | Use time-aligned meters and invoices, weigh net issues and capture duty states for all shared users. Retain original units and measurement basis. | kWh; MJ; m3; kg; h; % | Each run, metering interval or issue | Matching processing and rework time, including carried burdens | Receiving equipment, washing, drying, extrusion, ancillary and treatment equipment serving the route | Sum directly attributable and evidenced shared quantities by exchange; reconcile to supply and stock changes | Calibrations, meter map, demand log, supplier and material records, quantified coverage gaps |
| cp_water | pet_reprocessing | Water intake, treatment and outlets | Water and wastewater monitoring ledger | Sources, withdrawals and recirculation, inlet-water composition, stock, entrained water, drying losses, outlet identifier and destination, direct or indirect route, volumes, concentrations and reporting basis | Read calibrated source and outlet meters, reconcile tanks and use representative matched samples with analytical methods and detection limits. Observe or document drying and carry-out estimates. | m3; kg; mg/L | Each relevant charge or discharge and matched sampling interval | Same operations and wastewater residence or stock window | Plant supply at inlet through last on-site treatment to receiving outlet | Sum fresh inputs and outlet volumes by actual route; preserve internal circulation and net stored and entrained water in the balance | Supply, permit and sewer or tanker records, outlet diagram, meter calibration, sample timing and lab results |
| cp_residues | pet_reprocessing | Segregated solid outputs and air releases | Residue, recovery and emissions ledger | Lot, origin, composition and moisture, net and tare, legal status, stock, receiver and fate; emission source, substance, compartment and measured or estimated load | Weigh transfers and stock by stream and confirm fate with receiver; identify separately sold material. Associate emissions monitoring or fuel-based calculation with its source and operating period. | kg; %; applicable method units | Each transfer or inventory event; representative monitored or quantified operating periods | Matching lot cohort, stocks and actual release intervals | Waste handling, treatment, capture and direct release points | Reconcile each fate and net amount; track retained capture separately from environmental releases | Weigh tickets, receiver documentation, characterization, permit and monitoring or factor evidence |
| cp_stage_chemical_issue | pet_reprocessing | Stage-specific chemical identity and net issue | Supplier specification, dose and stock records | formulation and lot, supplied form and active fraction, treatment stage and dosing record, opening and closing stock, receipts and returns, other use and attributable losses | Match separate issue to actual onsite dosing. Distinguish chemical product, formulation constituents, dilution water and offsite services. | kg as supplied and original concentration or purity basis | Each issue, dose, return and stock change | Production, washwater treatment and stocks matched to first release | Actual eligible washing, pretreatment and onsite washwater treatment | per 1 kg reference flow | Product specification or composition, weighing and issue, dose and return records |
| cp_stationary_and_mobile_fuels | pet_reprocessing | Stationary gas and mobile diesel supply, burn and release | Purchase and meter records, burner or equipment logs, emissions records or factor documentation | fuel grade and carbon origin, stocks and transfers, gas conditions, liquid temperature and density or heating basis, device and cohort IDs, active firing, nonroad engine and aftertreatment, duty and exhaust coverage, nonburn fates, measurements or factors | Reconcile meters to equipment, operating time, losses and returns. Match measurement or applicable factors separately for stationary and nonroad sources. | Documented standard m³, kg, MJ or other measured activity matching the factor, and kg emitted | Each attributable operating and monitoring interval | Matched production, rework and carryover | Actual site equipment and associated discharge or exhaust point | per 1 kg reference flow | Equipment and meter records, burn and loss evidence, representative speciation or traceable applicable factor |
| cp_direct_freshwater_indicators | pet_reprocessing | Measured direct fresh-water indicators | Outfall log, laboratory analysis, flow meter and destination records | final outlet, receiving water, actual routing, paired sample and effluent volume, analytical basis, detection limits, TSS method, BOD duration, COD method and oxygen basis | Match representative samples and calibrated flow to actual final release intervals. Reconcile distinct sewer, tanker and captured solids fates. | Sample concentration in mg/L, discharged volume in m³, TSS in kg and oxygen demand in kg O2 | Each representative outfall monitoring and flow interval | Representative discharge intervals matched to accepted cohort | Actual final site outfall discharging directly to fresh water | per 1 kg reference flow | Receiving body and destination, sampling and calibration, analytical method and coverage evidence |
| cp_grinding_air_release | pet_reprocessing | Actual grinding particulate releases to outdoor air | Equipment, capture and monitoring logs | grinding stage and outlet, operation and control state, sampled fraction, representativeness, wet or dry and reference conditions, paired flow or volume, concentration or measured mass, captured quantities and coverage of other sources | Match monitoring of actual outdoor release to grinding and control state. Reconcile common outlets and captured fates. | Documented concentration and gas volume or kg released | Each representative release interval and particulate fraction | Operating intervals matched to the accepted cohort | Actual grinding equipment and outdoor outlet or evidenced fugitive point | per 1 kg reference flow | Representative release, mass and fraction basis, disjoint capture and emission evidence |

### Calculation Rules

| rule_id | applies_to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_acceptance | pet_reprocessing_service; accepted_pet_transfer | Q is the sum of unique first-release net pellet masses weighed at the recorded release moisture. Match accepted receipts, tests, handoffs and WIP burdens by lot. For an order or cohort with no positive Q, preserve the attributable inputs and losses in its records and disclose it separately, or assign to a linked positive cohort only with documented causal attribution. Report no standalone per-kg result for zero Q. | cp_intake; cp_release; cp_residues | Q in kg and linked release identities | primus-rpet-gate-2025 |
| c_pet_balance | physical PET | Compute dry PET for each PET-bearing stream as net mass times dry-solids fraction times PET fraction of those dry solids. Reconcile opening PET stocks plus newly accepted feed against closing PET stocks, accepted pellets, unused returns, each waste and recovered material, and quantified losses. Trace WIP and internal rework without duplicating feed or outputs. Calculate dry PET recovery as accepted dry PET divided by opening plus intake minus closing and unused-return dry PET, provided the net processed denominator is positive. Disclose the residual and investigate against site measurement uncertainty. | cp_intake; cp_release; cp_residues; cp_water | Dry PET in kg, dry PET recovery fraction, reconciliation residual | primus-rpet-gate-2025; franklin-recycled-resin-2011 |
| c_water_balance | water inputs and outputs | Match beginning and ending water stocks. Reconcile external sources plus water carried in feed and other inputs against site outlets, entrained water leaving in product and solids, and evaporation and other evidenced losses, accounting for the stock change. Keep recirculating water internal. For a directly discharged substance or aggregate indicator with concentration C in mg/L and matched volume V in m3, load in kg on the specified reporting basis is C × V / 1000 for each interval, summed across intervals. Preserve reporting basis and qualify results below detection. A residual alone establishes neither evaporation nor direct pollutant release. | cp_intake; cp_release; cp_water; cp_residues | Water balance, outlet-specific volumes and eligible measured loads | primus-rpet-gate-2025; uslci-pet-flake-reclaimer |
| c_attribute | utilities and attributable wastes | Sum direct measured quantities and the demonstrably attributable share of pooled quantities over matched intervals. Calculate each pooled share using the cohort's measured driver divided by the total driver across all users for that interval. Treat zero-driver periods by evidenced causal assignment or disclose unresolved shared demand. Reconcile all users to supply and separately disclose adjustments and sensitivity. | cp_intake; cp_release; cp_utilities; cp_water; cp_residues | A_i in original exchange units and attribution records |  |
| c_normalize | all inventory rows | After reconciliation, divide each attributable exchange numerator A_i once by positive Q. Retain A_i, Q, raw units, coverage and uncertainty. The accepted physical PET transfer is numerically 1 kg per reference flow, linked as customer material with the same first acceptance and without duplicating the service burden. | cp_intake; cp_release; cp_utilities; cp_water; cp_residues | Inventory per 1 kg reference flow |  |
| c_stage_chemical_issue | Separately supplied washing and treatment chemicals | By formulation lot and on one supplied basis, reconcile opening stock and receipts with actual dose, documented attributable losses, other uses, returns and ending stock. Include attributable dosing and losses in supply and trace loss fate. Retain the active fraction or verified conversion and bind one mass basis. Distinguish shared and offsite treatment use and avoid duplicating premix constituents. Attribute under c_attribute and normalize under c_normalize. | cp_stage_chemical_issue; cp_release | Attributable kg of distinct chemicals as supplied | primus-rpet-gate-2025; faerber-schmid-pet-wash-treatment |
| c_fuel_supply_vs_burn | boiler_natural_gas; handling_diesel | By fuel and device, reconcile supply and opening stocks on a common basis with actual burn, other uses, documented nonburn losses, returns and ending stocks. Use equipment meter readings as burn only during evidenced firing or engine operation after reconciling downstream purge, bypass, returns or other nonburn paths. Attribute supply for burn and documented attributable losses and trace loss fate. | cp_stationary_and_mobile_fuels; cp_utilities | Attributable fuel supply on the stated basis and actual burn by device and duty | epa-ap42-natural-gas-combustion; ipcc-2006-off-road-combustion |
| c_combustion_species | Onsite stationary and mobile combustion releases | Prefer representative environmental loads by species, device and duty. For gaps multiply fuel actually burned, or compatible measured engine activity, by a factor matching the fuel, equipment, load and controls. Align units and standard gas volume, higher or lower heating value, or engine work. Check coverage of common outlets and purchased heat, steam or transport datasets, counting each species and period once. Use supply-only background when onsite firing is inventoried separately. Record uncertainties and normalize under c_normalize. | cp_stationary_and_mobile_fuels; cp_residues; c_fuel_supply_vs_burn | Emission kg by fuel, equipment, duty and species | epa-ap42-natural-gas-combustion; ipcc-2006-off-road-combustion |
| c_direct_water_indicators | Suspended solids and oxygen demand of direct fresh-water releases | For verified final outfalls discharging directly to fresh water, apply c_water_balance to measured concentration and matched discharge volume on compatible bases. Report TSS in kg and BOD and COD separately in kg O2 on their own analytical bases. Never sum the oxygen-demand indicators, identify them as compounds or duplicate sewer and tanker transfers as direct releases. Report nondetects and coverage gaps separately. Normalize under c_normalize. | cp_direct_freshwater_indicators; cp_water; c_water_balance | Measured TSS in kg, BOD and COD separately in kg O2 | franklin-recycled-resin-2011 |
| c_grinding_air_release | filterable_grinding_pm_to_air | Use measured outdoor mass by fraction or multiply representative mass concentration by paired outdoor discharge volume at compatible reference conditions and convert to kg. Include actual uncaptured environmental release only. Exclude overlap with the same measured total and exclude captured residue, indoor concentrations, particle counts and research values from outdoor mass. Normalize under c_normalize. | cp_grinding_air_release; cp_residues | Nonoverlapping grinding particulate mass to outdoor air in kg | pet-shredding-airborne-particles-2024; franklin-recycled-resin-2011 |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_match | all inventory rows | Match site, actual operations, route, period, owner order or documented compatible cohort, and first release specification. Reconcile stock and carried burdens. Cover set-up, idle and rework relevant to the cohort. | Signed order, lot genealogy, stock reconciliation, split operating calendars and matched meters |
| dq_uncertainty | mass, water and emissions | Disclose sampling and analytical uncertainty for moisture, PET fraction and contaminants; scale, meter and outlet coverage; estimation methods, closure residuals, allocation sensitivity and missing intervals. Zero requires evidence of absence. Quantities below detection and unavailable readings require explicit treatment as such. | Calibrations, sampling plan, laboratory reporting bases, detection limits and quantified data coverage |
| dq_evidence | site parameters and downstream use | Use actual feed, release, utility, yield, residue and outlet data or record a gap. The PRIMUS reports concern sampled products in Europe. The cradle-to-gate variant includes collection and sorting [primus-rpet-cradle-2025]. The gate-to-gate variant still represents an average pellet product, with its own physical allocation [primus-rpet-gate-2025]. The USLCI reclaimer record uses collection-linked inputs and ends at flake; the sponsor report treats pellet conversion separately. None establishes a quantitative range, default amount, yield, grade or emission factor for the contracted site. | Site evidence and review of scope and representativeness before any proposed use of external measurements |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | dataset | Confirm fee, title and custody terms, feed unsuitability for direct conversion, actual mechanical transformation and non-food-contact pellet release. Reject use for collection alone, preparatory sorting and baling only, trade, own-account goods or conversion of pellets to an article. | unsd-cpc3-2025; primus-rpet-gate-2025 |
| v_reference | pet_reprocessing_service; accepted_pet_transfer | Require a single 1 kg service reference and positive Q based on actual net pellet mass of unique accepted first-release lots with measured release moisture. Check receipt and release links, tests, grade, intended use and identifiers. Verify the physical transfer references the same amount, with no duplication of first release, material mass or service burdens. | primus-rpet-gate-2025 |
| v_balance | mass, water, utilities and residuals | Verify dry PET recovery denominator, feed-to-release lot continuity, rework, opening and closing stock and shares against site evidence. Reconcile food-contact segregation if relevant, distinct solid outputs, washwater fates and measured direct loads. Investigate balance discrepancy outside justified measurement uncertainty. Check supplier and treatment links as well as active substance, moisture, energy and water conversions. | primus-rpet-gate-2025; uslci-pet-flake-reclaimer; franklin-recycled-resin-2011 |
| v_fate | residuals and direct outputs | Verify each receiver and disposition under actual site conditions and current applicable legal status. Check sewer transfers and directly discharged loads are distinguished and documented. Unsupported fate, measurements, omitted coverage or uncertain status require review. |  |
| v_native | inventory and references | Confirm a native service flow independently of the pellet material flow and confirm it supports the declared mass basis. Verify the UUID, property, unit and flow type for each linked exchange. Disclose identity, attribution and quantity gaps before native use. A structural or unit check supplies no site validation or scientific approval. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Link an independently qualified gate-to-gate service contribution to the owner's model of secondary PET supply, with separate feed origin and subsequent conversion burdens accounted for once. |
| allowed_use | Same custody and contract scope, qualifying bottle feed, comparable mechanical route, quality grade, use, site or demonstrated geography, and documented release and outlet boundaries. |
| excluded_use | Standalone pellet goods production, flake-only treatment, approved food-contact resin, environmental benefit or substitution claim, and full collection-to-conversion study without separately modelled stages. |
| required_metadata | All reference qualifiers, lot linkage, measured acceptance basis, modelled outlets and receivers, upstream links and applicable permit or status evidence. |
| required_quality_disclosure | Data coverage, moisture and dry PET uncertainty, stock and WIP reconciliation, shared utility drivers, disposition, data substitutions, unresolved identity or status and any unverified checks. |
| update_trigger | Change in feed condition, ownership or site, water or energy supply, residue fate or legal status, technology, acceptance specification or intended conversion, reference measurement or evidence representativeness. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), pp. 488–489 and 515, and [CPC 3.0 subclass 89420](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/89420) | Industrial transformation of non-metal waste into usable secondary material under a fee or contract, plastics pelleting example, separation from trade and 94313 preparation for transport. |
| primus-rpet-gate-2025 | literature | [Hoffmann, Bringmann and Ciroth, PRIMUS EcoProfile of recycled PET pellets, EU27+3, gate-to-gate, post-consumer, May 2025](https://nexus.openlca.org/ws/files/38601), §§ 1–3 and Fig. 1 | Primary industry survey supporting the mechanical route and pellet gate, measured wash, energy and separate outlet contexts. Uses aggregated European product data and its own physical allocation. |
| primus-rpet-cradle-2025 | literature | [Hoffmann, Bringmann and Ciroth, PRIMUS EcoProfile of recycled PET pellets, EU27+3, cradle-to-gate, post-consumer, May 2025](https://nexus.openlca.org/ws/files/38600), §§ 1–3 and Fig. 1 | Comparison with the broader pellet product boundary that includes collection and sorting. |
| uslci-pet-flake-reclaimer | dataset | [USLCI, recycled postconsumer PET flake, version 00.01.000](https://lcacommons.gov/lca-collaboration/National_Renewable_Energy_Laboratory/USLCI_Database_Public/dataset/PROCESS/f7b7280d-f372-3a4b-86cf-caa588ca67ea?commitId=7d7143983462ce7c48bf8d64bccbe5cafda11c45), process scope and documentation | Collection-linked flows, reclaimer processing, washing and water carry-out, rejection and transport boundary. Flake is the reference; pelletizing is a separate process. |
| faerber-schmid-pet-wash-treatment | literature | [Faerber & Schmid, wastewater treatment from PET bottle recycling processes](https://www.faerber-schmid.ch/en/unternehmen/news/wastewater-treatment-from-pet-bottles-recycling-processes/) | PAC or ferric chloride and polymer flocculants in prior treatment, and optional hydrochloric acid in pretreatment. Require actual plant product and stage. |
| epa-ap42-natural-gas-combustion | official_guidance | [US EPA AP-42 §1.4, Natural Gas Combustion](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf), §1.4.3 and Table 1.4-2 | Stationary gas combustion species and factors. Verify device, fuel and operating basis before using a factor. |
| ipcc-2006-off-road-combustion | official_guidance | [IPCC 2006 Guidelines, Vol. 2 Ch. 3](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf#page=36), §3.3.1 and Table 3.3.1 | Off-road industrial diesel combustion, actual activity and compatible emission factors. |
| pet-shredding-airborne-particles-2024 | literature | [Airborne particles from mechanical recycling of plastics via shredding, 2024](https://stacks.cdc.gov/view/cdc/208573/cdc_208573_DS1.pdf), sampling at the shredder mouth and PET waste results | Experimental evidence of particulate generation. Does not establish outdoor mass or an emitted fraction. |
| franklin-recycled-resin-2011 | literature | [Franklin Associates, Life Cycle Inventory of 100% Postconsumer HDPE and PET Recycled Resin from Postconsumer Containers and Packaging, revised report, 19 January 2011](https://petresin.org/wp-content/uploads/2023/03/Franklin-LCI-Recycled-HDPE-and-PET-Resin-2010-rev-2011.pdf), Ch. 2 reclaimer operations and Ch. 3 recycling model comparisons | Primary evidence distinguishing collection, sorting, reclaimer-to-flake and pellet conversion; recovery outlet responsibility and separate recycling modelling conventions. The report also underlies the USLCI reclaimer record. |
