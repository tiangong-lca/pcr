---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.starch-and-starch-product-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll wet fractionation of wheat flour into bulk native wheat starch powder

## 1. Scope and Applicability

Use this PCR for a fixed-site conversion service that wet-fractionates previously milled, customer-owned wheat flour for a fee. It covers flour intake, water mixing, wet separation and starch refining and washing, dewatering and drying, and release of one declared grade of unmodified wheat starch in bulk powder form. The customer retains title to the feed and all useful fractions. Wet gluten and aqueous wheat solubles are tracked separately through their actual dispositions. The contract, fee record and lot release establish the service. The JRC process diagram and Starch Europe process trees establish the technical route.

The model begins with pre-milled flour. Milling grain into flour is a separate activity under CPC 3.0 88161 when outsourced. Exclude the operator's own-account sales of starch, slurry-only handover, starch from other feedstocks, physical or chemical starch modification, conversion to sweeteners or fermentation products, gluten drying or solubilisation, and concentrated solubles manufacture. The plant-gate release excludes onward goods transport and downstream use.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.starch-and-starch-product-manufacturing-services |
| classification_refs | CPC 3.0 88162. The customer-owned wheat-flour route to native powder is narrower than the starch and starch product manufacturing services subclass. See the canonical mapping for the decision record. |
| covered_products | Completed toll wet fractionation of customer-owned pre-milled wheat flour to accepted bulk native wheat starch powder |
| excluded_products | Grain milling, own-account starch goods, slurry-only handover, other feedstocks, modification and downstream conversion |
| representative_product | Fee-based conversion evidenced by release of one grade of dry-form bulk native wheat starch powder with retained customer title |
| production_route | Flour mixing with water, wet separation, starch refining and washing, dewatering, drying, dry holding and bulk release |
| market_state | Conversion accepted at the plant gate with wet gluten, wheat solubles and waste dispositions reconciled |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed fee-based wet fractionation and finishing service for customer-owned wheat flour |
| How much | Service associated with 1 kg net accepted bulk native wheat starch powder at its measured release moisture |
| How well | One declared contract grade of bulk native wheat starch powder released after recorded moisture and specified grade checks, such as starch purity when required by the contract,, together with separately documented fractions and residues |
| How long or cycle | One traceable work order and its matched lot or campaign from flour acceptance to first accepted bulk handover |
| reference_flow_link | `toll_starch_service_out` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll wet fractionation service for bulk native wheat starch powder |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | customer_title; fee_scope; wheat_flour_grade; fractionation_route; native_powder_grade; release_gate; release_mass_moisture; matched_lot_period; fraction_destinations; utility_treatment_responsibility |

Declare `customer_title` for feed and all useful fractions and `fee_scope` for the signed work order and included operations. Declare `wheat_flour_grade` for the accepted pre-milled flour, `fractionation_route` for the actual wet process and drying, and `native_powder_grade` for the contract specification and test results. Declare `release_gate` for the first signed plant-gate bulk release, `release_mass_moisture` for net accepted mass and measured wet-basis moisture, and `matched_lot_period` for the lot IDs and accounting window. Declare `fraction_destinations` separately for wet gluten, solubles and each residue, and `utility_treatment_responsibility` for who accounts for utility supply and treatment.

The reference kg measures a completed service by the accepted powder it yields. Record the customer-owned powder as a separate physical custody transfer.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_release_mass` | service reference and inventory | Mass | kg | Use 1 kg reference flow for each 1 kg net accepted bulk powder at measured release moisture. Weigh on a calibrated scale and deduct vehicle or vessel tare. Count each accepted lot release once. Wet slurry, rejects and stock still on hold contribute no release mass. |
| `wet_and_dry_basis` | flour, starch, wet gluten, solubles and applicable residues | Mass | kg; wet-basis mass fraction | Retain the measured net as-received mass W and the paired wet-basis moisture fraction w for the same stream and lot. Dry solids S = W × (1 − w). For solubles and effluent, measured total dry-solids fraction may directly provide S. Use measured solids for reconciliation and documented allocation, while keeping the service denominator on the measured as-released powder basis. |
| `meter_units` | water, wastewater, electrical and thermal meters | Volume, mass or energy | m3; kg; kWh; MJ | Preserve original quantities and units. Convert metered water volume with a documented density at the applicable conditions wherever a mass balance requires it. Convert electricity using 1 kWh = 3.6 MJ only when required. For metered steam mass, retain delivery and condensate return conditions and calculate net energy using documented enthalpies for the declared interface. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Accepted pre-milled wheat flour under customer title at the toller's intake before water mixing |
| starting_condition_role | Measured physical custody input. Wheat cultivation, milling and off-site flour transport stay in the customer's material chain. |
| product_classification_scope | The toller supplies the outsourced manufacturing service for a fee and releases the useful fractions under customer title. The starch powder and co-fractions are physical transfers. |
| recursive_input_rule | Keep same-boundary slurry, recovered starch, water recirculation and documented rework internal. Link the conversion service once in the customer's downstream model. |
| upstream_dataset_requirement | Represent supplied water, grid electricity, actual heat and consumables, and treatment borne by the service once. Reconcile who links customer material supply and third-party waste treatment at the interface. |
| disclosure | State the title and fee scope, actual line and periods, intake and release gates, as-released and dry measurements, each fraction and waste fate, utility drivers, treatment responsibility and any material gap. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_ownership` | eligibility and custodian interface | Require customer title to flour and useful outputs and a separate conversion fee. Keep the mass custody ledger even if the service format requires holding the customer transfers outside the linked inventory. Do not link customer flour production or duplicate the conversion in the service model. | `unsd-cpc3-manufacturing-services-2025`; `eu-pef-method-2021` |
| `boundary_stages` | physical conversion | Include allocated holding and conveyance, wet mixing and separation, starch washing and refining, dewatering, powder drying, filtration, cleaning, bulk loading and the applicable on-site effluent operations. Include attributable start-up, run-out, rejects and rework. Closing requires a signed positive powder release for the specified grade and a documented custody or treatment route for each removed stream. | `jrc-fdm-bref-2019`; `vito-starch-pcr-2015` |
| `boundary_residuals` | fraction routing and discharge | Establish points of custody transfer and treatment separately. Distinguish wet gluten and aqueous solubles sent for verified use from isolated fractions sent to treatment and organics already in combined wastewater. Model on-site treatment inputs, emissions and sludge if present. Link externally treated wastewater at the receiver and model elementary emissions only at the actual release to the environment. | `jrc-fdm-bref-2019`; `eu-pef-method-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `intake_fractionation` | Flour intake and wet fractionation | required | Every covered lot | custody, mixing, separation, refining and washing | kg flour and measured transfers by fraction |
| `drying_release` | Starch dewatering, drying and bulk release | required | Every covered lot | dewatering, drying, storage, filtration and accepted bulk release | 1 kg reference flow |
| `site_utilities_residues` | Utility supply, cleaning and residual management | required | Applicable operations and discharges of each covered lot | meter attribution, water balance and treatment interfaces | exchanges per 1 kg reference flow |

Maintain stage ledgers for crude and refined starch slurry, wash water, dewatered starch cake, wet gluten before transfer, solubles before routing, rework and stock changes. Match the supplying and receiving stage where modelled separately and cancel the internal transfers in the consolidated model. If material or chemical species, treatment residues or emissions other than the examples below cross the gate, add one exchange per actual identity and disclose its evidence. Establish analytical definitions and avoid overlapping elementary emission quantities.

### Process: Flour intake and wet fractionation (`intake_fractionation`)

#### Inputs

##### Product flows

###### Pre-milled wheat flour (`wheat_flour_in`)

Weigh accepted flour as received and measure wet-basis moisture at intake before adding water.

- Selected flow: Pre-milled wheat flour
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

#### Outputs

##### Product flows

###### Unprocessed wheat flour (`returned_wheat_flour`)

Record material previously accepted into custody and later returned unprocessed. Reconcile its wet mass and moisture without counting it as starch release.

- Selected flow: Unprocessed wheat flour
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-manufacturing-services-2025`

###### Wet wheat gluten (`wet_gluten_transfer`)

Report separate wet mass and solids at handover for demonstrated use, with the customer-approved receiver and specification.

- Selected flow: Wet wheat gluten
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Aqueous wheat solubles (`wheat_solubles_transfer`)

Report a separately weighed aqueous fraction only on documented handover for use. Retain representative total-solids measurement; do not count organic matter already routed into the effluent.

- Selected flow: Aqueous wheat solubles
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

##### Waste flows

###### Discarded wet wheat gluten (`wet_gluten_waste`)

Report only segregated wet gluten handed over for waste treatment. Reconcile wet mass, dry solids and documented receipt separately from useful gluten.

- Selected flow: Discarded wet wheat gluten
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Discarded aqueous wheat solubles (`wheat_solubles_waste`)

Report a separately transferred liquid waste by net mass and dry-solids fraction. Solubles routed to the drain belong in the combined wastewater ledger.

- Selected flow: Discarded aqueous wheat solubles
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Captured wheat flour intake dust sent for treatment (`captured_flour_dust_to_treatment`)

Record identified flour dust captured from this intake and actually sent to waste treatment. Track reused, returned and stored material by actual fate.

- Selected flow: Captured wheat flour dust sent for treatment
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable net mass by positive accepted as-released powder mass A of the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `record_flour_intake_dust`
- Sources: `jrc-fdm-bref-2019`; `hb-wheat-flour-silo-filtration`

##### Elementary flows

###### Filterable flour-intake particulate to outdoor air (`flour_intake_dust_to_air`)

Include verified outdoor release from pre-milled wheat flour unloading, bin venting or feeding to wet fractionation. Use the actual outlet or evidenced fugitive source after any capture, with the tested particle fraction.

- Selected flow: Filterable particulate matter to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable net mass by positive accepted as-released powder mass A of the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `record_flour_intake_dust`
- Sources: `jrc-fdm-bref-2019`; `hb-wheat-flour-silo-filtration`

### Process: Starch dewatering, drying and bulk release (`drying_release`)

#### Outputs

##### Product flows

###### Toll wet fractionation service for bulk native wheat starch powder (`toll_starch_service_out`)

Issue the completed service only against the unique accepted bulk release under the toll contract.

- Selected flow: Toll wet fractionation service for bulk native wheat starch powder
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Generic (`generic`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-manufacturing-services-2025`

###### Bulk native wheat starch powder (`native_powder_custody_out`)

Record the accepted net powder handover under customer title. This custody row carries the physical powder mass; the reference row represents the conversion service.

- Selected flow: Bulk native wheat starch powder
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `vito-starch-pcr-2015`

##### Waste flows

###### Discarded wheat starch powder (`starch_powder_waste`)

Weigh separately disposed rejected powder, including captured starch dust when combined into this same waste stream. Track internal rework, separately managed capture and atmospheric emissions individually.

- Selected flow: Discarded wheat starch powder
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

##### Elementary flows

###### Water vapour to air (`dryer_water_vapour`)

Account for moisture lost to air at drying only where explicitly represented. Retain the estimated or measured drying loss in the water balance and distinguish returned condensate, recondensed water and exhaust moisture.

- Selected flow: Water vapour to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Filterable particulate matter to air (`dryer_particulate_to_air`)

Record a source-tested or otherwise justified attributable emission at the dryer or bulk loading outlet, with size definition and compartment. Keep filter capture in the physical residue or rework ledger and reconcile shared outlet coverage under flour_intake_dust_fate.

- Selected flow: Filterable particulate matter to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

### Process: Utility supply, cleaning and residual management (`site_utilities_residues`)

#### Inputs

##### Product flows

###### Supplied potable water (`supplied_potable_water`)

Use this row for potable supply. Track mixing, starch washing, gluten washing when present, cleaning and other uses separately in the water ledger. Add separately verified sources if used.

- Selected flow: Supplied potable water
- Flow property / unit: Volume / m3
- Amount rule: Attributable amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Grid electricity (`grid_electricity`)

Attribute the measured grid share across the relevant wet line, drying, handling and treatment equipment for the same campaign.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Purchased steam (`purchased_steam`)

Record purchased steam where supplied to the declared boundary and adjust for the documented return interface. Keep onsite steam internal and reconcile actual gas-fired heat with separately metered purchased steam under onsite_gas_supply_balance.

- Selected flow: Purchased steam
- Flow property / unit: Energy / MJ
- Amount rule: Attributable amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Pipeline natural gas for onsite heat (`onsite_natural_gas`)

Include documented pipeline gas used for eligible onsite heat and documented attributable nonburn losses. Identify the actual device, fuel composition and heating basis. Record other evidenced fuels separately.

- Selected flow: Pipeline natural gas
- Flow property / unit: Energy / MJ
- Amount rule: Divide attributable supply in MJ by positive accepted as-released powder mass A of the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `record_onsite_gas`
- Sources: `epa-ap42-natural-gas-combustion`

#### Outputs

##### Waste flows

###### Starch process wastewater sent for treatment (`starch_plant_wastewater`)

Record the metered external wastewater transfer at the agreed handoff and retain a representative organic load and solids series. Add the treatment link once under the agreed responsibility. For direct discharges record actual treated outlet pollutants as separate elementary flows.

- Selected flow: Starch process wastewater sent for treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Starch wastewater treatment sludge (`wastewater_sludge`)

Where on-site treatment generates sludge removed from the facility, record weighed wet sludge, solids and the treatment receiver. Retain associated operations inside the declared responsibility.

- Selected flow: Starch wastewater treatment sludge
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

##### Elementary flows

###### Fossil carbon dioxide from onsite gas firing (`onsite_gas_fossil_co2`)

Use actual firing releases and verified fossil fuel carbon. Account separately for any evidenced non-fossil fraction.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable net mass by positive accepted as-released powder mass A of the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `record_onsite_gas`
- Sources: `epa-ap42-natural-gas-combustion`

###### Methane from onsite gas firing (`onsite_gas_methane`)

Use representative measured firing exhaust or a compatible factor. Separately trace documented nonburn gas loss and fate.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable net mass by positive accepted as-released powder mass A of the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `record_onsite_gas`
- Sources: `epa-ap42-natural-gas-combustion`

###### Nitrous oxide from onsite gas firing (`onsite_gas_nitrous_oxide`)

Use measured N2O or a compatible equipment-, duty- and control-specific factor for actual firing. Keep N2O distinct from NOx.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable net mass by positive accepted as-released powder mass A of the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `record_onsite_gas`
- Sources: `epa-ap42-natural-gas-combustion`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_service_scope` | work order and customer handover | Attribute all activities within one combined work order to its one contracted service. Keep wet gluten and solubles transfers in the custody ledger. Do not split that fee-based service using sale prices of goods or assign substitution credits for their return. If one branch is separately contracted, establish its scope, activity and verified handover from the agreement before assigning any separate share. | `unsd-cpc3-manufacturing-services-2025`; `eu-pef-method-2021` |
| `allocate_subdivide` | dedicated equipment and multi-customer utility meters | Assign branch-specific loads, such as starch drying, directly using submeters, batch records or separate run intervals. Allocate the remaining shared utility or treatment load using an evidenced driver for that load, such as metered kg of steam, measured power and run time or matched wastewater pollutant load. Reconcile to the same interval total for all users and disclose the unassigned balance. | `jrc-fdm-bref-2019`; `eu-pef-method-2021` |
| `allocate_common_fractionation` | joint activities when useful fractions are modelled separately | Where the customer needs separate product inventories or the agreement documents distinct co-services, subdivide first. For inseparable burdens, apply a demonstrated physical relationship at the split. If measured dry-solids shares of useful fractions are used, justify the causal proxy for the burden and test sensitivity. Exclude waste and added water from those shares. Record useful purpose, measured fraction, basis, split point, closure of shares and uncertainty. Escalate unsupported attribution. Ensure the combined goods model uses either the undivided service with documented subsequent allocation or its apportioned shares once. | `vito-starch-pcr-2015`; `eu-pef-method-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Keep these as site evidence ledgers. Make a formal exchange-level collection link only when the actual flow identity and unit support have been verified.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `record_intake` | `intake_fractionation` | customer flour and returns | weighing, custody and laboratory records | work order; lot; gross; tare; released to production; flour grade; wet-basis moisture; returns | Weigh on calibrated equipment and sample at intake and return, before water addition where applicable | kg; wet-basis fraction | each lot or return | matched intake, opening and closing cuts | intake weigh point and flour bins | per 1 kg reference flow | custody trail, grade test, weights and moisture trace |
| `record_fractions` | `intake_fractionation` | starch slurry, gluten and solubles | stage meter, scale or tank ledger and records from the receiver | lot; split point; net mass or volume and density; dry-solids or moisture result; useful or waste status; recipient and date | Measure net transfers at split and handoff, sample mix and settle variability appropriately, and reconcile intermediate stocks and the receiver ticket | kg; m3; wet-basis fraction | each split lot or transfer | complete matched campaign | fraction lines, buffers and handoffs | per 1 kg reference flow | representative samples, calibrated measures and evidence of actual use or treatment |
| `record_release` | `drying_release` | qualifying powder and service | contract, release ticket, test report and tare record | retained title; service fee and scope; linked order and lot; declared grade and limits; sampling and test results; net bulk mass; moisture; accepting party; point and date; hold, reject and rework flags | Determine net mass using calibrated weighing and representative release moisture. Match the signed acceptance and custody transfers to the same lot. Include only the accepted mass of partially released lots and retain the remainder in its documented status. | kg; wet-basis fraction | each unique handover | matched campaigns through release | release weigh point and powder silos | per 1 kg reference flow | test results, calibration, signed acceptance and open-lot reconciliation |
| `record_water` | `site_utilities_residues` | supply and wash circuit | calibrated meters and batch water ledger | meter ID; interval start/end; intake source; mixing; starch and gluten wash; cleaning; reuse; other uses; wastewater; returned condensate; stock changes | Reconcile branch readings to external meters at the same cut. Reconcile fresh and recirculated water by wet-stage function and account for moisture in incoming and outgoing material. | m3 or kg | batch or interval, matched to the release period | same lot or reconciled campaign cuts | wet line, CIP, thermal circuit and outlets | per 1 kg reference flow | meter accuracy, dosing and reuse logs, balance residual and uncertainty |
| `record_utilities` | `site_utilities_residues` | electricity, heat and actual cleaning inputs | meter, equipment duty, fuel/supply and consumption records | meter hierarchy; site and covered line share; kWh; heat source and invoice; steam supply and return conditions if used; actual fuel and chemical identity and quantity; run, idle, clean and rework intervals | Prefer equipment and branch meter differences. Otherwise use measured load and matched run time or another supported physical driver, and reconcile to supply totals. | kWh; MJ; kg or supplier unit | lot or accounting interval | same lots and their attributable downtime and rework | wet plant, dryer, cleaning and actual treatment | per 1 kg reference flow | baseline reconciliation, load evidence and shared allocation worksheet |
| `record_residues` | `site_utilities_residues` | distinct residue fates and wastewater | scale records, waste transfers, meter and composite samples | waste stream; net mass or volume; stream solids; sample period; applicable pollutant concentrations; handling and treatment; ultimate outlet or receiver; responsible party | Weigh discrete waste, reconcile effluent volume to outlet records and pair representative samples with throughput. Distinguish internal drains, combined effluent, off-site transfer and any direct environmental outlet. | kg; m3; kg/m3 or native sample units | each shipment or representative paired wastewater interval | production, cleaning and treatment of the same lots or campaign | bins, drains, treatment and documented external interface | per 1 kg reference flow | transfer receipt, sample quality, meter checks and treatment evidence |
| `record_air` | `drying_release` | atmospheric exhaust and captured powder | source tests, operating logs and filtration records | source and compartment; sample method and size basis; concentration; exhaust flow and duration or applicable factor/activity; solids capture; humidity or drying mass loss | Match test and operating conditions. Use calibrated observations or a justified source-specific calculation; reconcile captured material independently of the emission. | kg; process measurement units | representative conditions and after process changes | same line and comparable operating period | dryer, powder handling and actual release points | per 1 kg reference flow | source test, exhaust record, capture balance and method uncertainty |
| record_flour_intake_dust | intake_fractionation | Flour intake dust capture and outdoor release | Intake, outlet monitoring and residue records | material and lots, source point, capture controls, outdoor outlet and duty, particle fraction and measured mass or paired concentration and flow, captured mass and fate | Match actual outdoor source, stage, interval and fraction. Weigh captured material and verify fate. | kg release and waste and original concentration and flow | Representative operation and each dispatch | Matched release cohort | Actual intake equipment, capture and outdoor sources | per 1 kg reference flow | Outlet and capture weights, particle basis and destination evidence |
| record_onsite_gas | site_utilities_residues | Actual gas supply, firing and emissions | Supplier, burner meter and operating log, measured release or factor records | actual gas grade, composition and carbon origin, device, outlet and cohort, reference conditions or heating value, active firing and load, controls, nonburn fate and emissions coverage | Reconcile supply and firing, purge, bypass and return. Match outlet measurement or compatible factor. | MJ or documented standard m³ and kg released | Each operating and monitoring interval | Same release cohort and traceable carryover | Actual heat equipment and outlet | per 1 kg reference flow | Fuel and meter records, duty, emissions coverage and factor fit |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `eligible_release` | `toll_starch_service_out` | Define A as the sum of accepted net as-released powder masses for unique completed releases, with A positive. Exclude tare, rejects, stock under hold, internal transfers and repeat dispatch records. Assign attributable input and process burdens to the released cohort using traceable production and stock records. Carry open work with its burden into the appropriate reporting period. Account for wholly failed or cancelled work separately and include its attributable common operating load under the documented site allocation. | `record_release`; `record_intake`; `record_fractions` | accepted as-released powder mass A in kg and a closed cohort | `unsd-cpc3-manufacturing-services-2025`; `eu-pef-method-2021` |
| `release_normalisation` | all inventory rows | Divide each attributed exchange total for that cohort by A in kg to report the amount per 1 kg reference flow. For multiple lots use a ratio of summed attributable amounts to summed eligible release mass. Keep the physical dispatch amount separate from the service reference and use the single release document for both. | accepted release mass A; attributed cohort exchange totals | exchanges per 1 kg reference flow | `eu-pef-method-2021` |
| `mass_water_solids_closure` | all matched inputs, transfers and stocks | Reconcile incoming quantities plus opening stocks against external transfers, measured or supported process losses, and closing stocks. Perform total mass, dry-solids and water checks. Separate external water added and internally reused water, exhaust moisture, water in products and wastes, wastewater, and actual condensate return. Keep dry solids in flour, powder, gluten, solubles, waste and any supported loss on the same wet-basis measurements. Never force a solids discrepancy into inferred evaporation. Report signed residuals against site tolerances derived from measurement and sampling uncertainty and investigate those exceeding tolerance. | `record_intake`; `record_fractions`; `record_release`; `record_water`; `record_residues`; `record_air` | wet mass, dry solids and water closure by cohort, with dry powder yield against dry flour consumed | `jrc-fdm-bref-2019`; `vito-starch-pcr-2015` |
| `actual_driven_shares` | shared loads and staged cuts | Divide the eligible branch or work order driver total by the same period total across all users for each shared load. Apply the fraction only to the unsubdivided balance. For a period-matched wastewater load estimate, multiply measured volume by its representative flow-matched pollutant concentration in compatible units and aggregate. Report separately any time-based or solids-share proxy and the sensitivity of attribution. | `record_fractions`; `record_water`; `record_utilities`; `record_residues` | attributed and remaining energy, water and treatment quantities and calculation evidence | `jrc-fdm-bref-2019`; `eu-pef-method-2021` |
| flour_intake_dust_fate | flour_intake_dust_to_air; captured_flour_dust_to_treatment | For verified outdoor sources use measured mass or multiply compatible representative concentration, flow and time and convert to kg. Track net capture by reuse, return, storage or dispatch. Count each fraction at a shared outlet once, checking dryer and bulk loading coverage and disclosing unresolved portions. Normalize by positive A. | record_flour_intake_dust; record_air; eligible_release | Attributable outdoor release and captured waste dispatch, in kg | jrc-fdm-bref-2019; hb-wheat-flour-silo-filtration |
| onsite_gas_supply_balance | onsite_natural_gas | Reconcile opening stock, supply, actual burn, other uses, attributable nonburn losses, returns and ending stock by fuel and device. Use burner readings as burn only with evidenced firing and reconciled downstream purge, bypass and returns. Supply includes attributable burn and documented attributable nonburn losses. Trace loss fate separately. Keep onsite steam internal and meter purchased steam at the external delivery interface. | record_onsite_gas; record_utilities; eligible_release | Attributable supply MJ and actual burn by device and interval | epa-ap42-natural-gas-combustion; jrc-fdm-bref-2019 |
| onsite_gas_release_load | Actual onsite combustion emissions | Prefer representative net measured mass by species, outlet and interval, or integrate concentration and flow across compatible wet or dry, temperature and pressure and applicable oxygen bases. For gaps multiply actual fuel burned by a factor matched to device, fuel, duty and control, converting to its standard volume or heating-value basis. Use a boiler factor for a dryer only when applicability is substantiated. Count measured common-outlet coverage once and use a supply-only background when modelling onsite combustion separately. Report other supported material species and uncertainty separately. Normalize by positive A. | record_onsite_gas; onsite_gas_supply_balance; eligible_release | Attributable release kg by species, device and operating state | epa-ap42-natural-gas-combustion; jrc-fdm-bref-2019 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_custody_release` | eligibility and representativeness | Match signed title and fee terms to the flour intake, process intervals, bulk powder test and unique release. Keep hold, rejected, reworked and cancelled jobs visible. | contract, release approval, plant and stock ledgers |
| `quality_balance_meters` | mass, water, energy and release attribution | Disclose period, sample method, meter calibration, measured share, uncertainty and any cut or shared balance that fails reconciliation. Keep measured and inferred amounts distinguishable. | calibration and test records, signed reconciliation and driver audit |
| `quality_fates` | wet gluten, solubles and each residual | Use evidence of the actual receiver and use or treatment. Document the party that links each treatment and the actual release point. Identify unverified facts and missing emissions explicitly. | customer transfer, independent recipient or treatment records, monitoring |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_eligibility` | applicability and release | Verify pre-milled wheat flour, the wet fractionation and drying route, retained customer title and the separately charged processing service. Require a positive, calibrated, net release quantity with measured moisture, grade acceptance and unique work order linkage. Reject slurry acceptance or a goods invoice as support for this reference. | `unsd-cpc3-manufacturing-services-2025`; `jrc-fdm-bref-2019`; `vito-starch-pcr-2015` |
| `validate_mass_cohort` | quantities and disposition | Check that the cohort and inventory match and use the as-released denominator consistently. Verify each moisture or solids fraction is supported for the associated stream, reconcile as-received mass, water and solids balances, and investigate out-of-tolerance results, missing fraction flows and double-counted rework. Require separate disposition evidence for wet gluten, wheat solubles and each off-site residue. | `jrc-fdm-bref-2019`; `vito-starch-pcr-2015`; `eu-pef-method-2021` |
| `validate_shared_links` | utilities, treatment and emissions | Verify driver shares reconcile to their matched metering totals and that dedicated drying burdens were assigned before sharing. Check the linkage register prevents duplicate flour supply, conversion, steam, waste or receiver treatment. Distinguish wastewater at transfer from actual environmental releases. Keep missing observations and unverifiable identities visible for review. A missing record gives no evidence of zero. | `jrc-fdm-bref-2019`; `eu-pef-method-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` or `background_dataset` for a matched toll conversion after evidence review |
| downstream_use | Link the conversion into the customer's inventory using the measured net kg of conforming powder at release, with flour supply and assigned treatment represented once alongside it |
| allowed_use | A comparable customer-owned wet fractionation and powder-finishing service with matched grade, gate, measured moisture, utility and treatment scope |
| excluded_use | Merchant or cradle-to-gate starch, flour milling, starch slurry service, modified starch, different feedstock routes, glucose and other starch conversion products |
| required_metadata | Reference qualifiers, line, lot, period, accepted grade, moisture and tare basis, meter and allocation scope, fraction fates and foreground/upstream linkage responsibilities |
| required_quality_disclosure | Dry and wet mass bases, sample and meter coverage, balance residuals, utility allocation and sensitivity, uncertainty, flow identity gaps and unsupported quantities |
| update_trigger | Change in title or scope, feedstock or grade, drying or washing route, release or meter basis, co-fraction destination, treatment or allocation driver |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-manufacturing-services-2025 | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 473–474](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 title and fee test; 88162 subclass and adjacent 88161 milling |
| jrc-fdm-bref-2019 | official_guidance | [European Commission JRC, Food, Drink and Milk Industries BREF, JRC118627, 2019, §14.2.2 and Figure 14.6; §14.3](https://bureau-industrial-transformation.jrc.ec.europa.eu/sites/default/files/2020-01/JRC118627_FDM_Bref_2019_published.pdf) | Wheat flour separation, starch refining, separate gluten and solubles routes and utility and release evidence requirements |
| hb-wheat-flour-silo-filtration | literature | [HB-Technik, wheat flour silo and air separation filter options](https://www.hb-technik.at/en/products/silo-systems/indoor-silo-angular-fluidized-bed) | Example equipment configuration. Actual installation, releases and disposition require site evidence. |
| epa-ap42-natural-gas-combustion | official_guidance | [US EPA AP-42 §1.4, Natural Gas Combustion](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf), §1.4.3 and Tables 1.4-1 and 1.4-2 | Actual gas combustion species and factors when equipment, fuel, operation and control are compatible. |
| vito-starch-pcr-2015 | literature | [Boonen and Vercalsteren for Starch Europe, Product Category Rules for Starch Industry Products, 2015, Annex A pp. 20 and 24 and Annex B §4.5.3](https://starch.eu/wp-content/uploads/2015/05/PCR-for-starch-industry-products-report-2015.pdf) | Distinguishes wet fractionation and native powder finishing from modification and conversion; provides dry-solids and subdivision context for this service's allocation |
| eu-pef-method-2021 | official_guidance | [European Commission Recommendation (EU) 2021/2279, Annex I §§3.2.1–3.2.2 and 4.5](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Reference and system boundary principles and treatment of multifunctionality |
