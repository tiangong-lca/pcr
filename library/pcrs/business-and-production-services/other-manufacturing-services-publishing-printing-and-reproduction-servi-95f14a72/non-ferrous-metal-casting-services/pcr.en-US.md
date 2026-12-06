---
pcr_id: pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.non-ferrous-metal-casting-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract permanent-mould gravity casting of aluminium blanks

## 1. Scope and Applicability

This PCR covers a fee-based foundry service that takes a customer's solid aluminium alloy charge and produces an accepted unmachined intermediate blank for civilian industrial equipment using a reusable metal mould and gravity casting. Require an order that identifies the service fee and confirms the customer's ownership of the charge and resulting blanks. The service ends at the foundry's first positive release against the customer's declared as-cast criteria. Record the released blanks as a physical transfer of customer property. [unsd-cpc3-2025; jrc-foundries-bref-2024]

CPC 3.0 puts casting services for light metals and other non-ferrous metals in the same subclass and describes the resulting intermediate castings as typically unidentifiable in the Harmonized System by future use. This PCR is narrower because it selects aluminium, one mould and casting route, customer ownership, and an intermediate release state. Civilian use is a scope qualifier. Establish the actual intermediate state from the contract, drawing revision and subsequent processing requirement. An identifiable finished good falls outside this PCR, even when it has not been machined. [unsd-cpc3-2025]

Exclude iron and steel casting including grey iron (CPC 89310), basic aluminium production including unwrought aluminium goods (CPC 41431), stand-alone fee-based metal scrap recovery into secondary raw material (CPC 89410), forging and stamping, other casting routes including expendable mould and pressure-assisted routes, own-account casting goods, and separately supplied machining (CPC 88732). Same-order internal return of compatible cast metal stays within the service account. It yields no separate recovery service. [unsd-cpc3-2025; jrc-foundries-bref-2024]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.non-ferrous-metal-casting-services |
| classification_refs | CPC 3.0 non-ferrous metal casting services; narrower; see manifest and unsd-cpc3-2025 |
| covered_products | Fee-based permanent metal mould gravity casting of customer-owned aluminium alloy charge into unmachined intermediate blanks for civilian industrial equipment. |
| excluded_products | Basic metal production; grey iron and other ferrous casting; other non-ferrous metals or casting routes; separately contracted machining, scrap recovery or finishing; own-account cast products; identifiable finished goods. |
| representative_product | A contract casting service for unmachined aluminium alloy blanks of one declared design and acceptance specification at an identified foundry. |
| production_route | Receive identified solid charge; account for foundry preparation, casting, internal handling, release inspection, and associated environmental controls. |
| market_state | Completed toll service at first positive foundry release, before machining, post-release storage and dispatch. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the contracted casting service, demonstrated by customer-owned blanks first released against the agreed specification. |
| How much | Service for 1 kg net accepted unmachined blank mass. Exclude packaging, unaccepted blanks, and metal removed before the release gate. |
| How well | Meet the customer's declared design revision, aluminium alloy grade, as-cast dimensions and inspection criteria, with a documented first positive disposition. |
| How long or cycle | From foundry receipt of charge to first positive release of each accepted batch or lot segment. Include attributable setup, failed attempts and rework. No service life is assigned. |
| reference_flow_link | gravity_casting_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract aluminium gravity casting service for accepted unmachined blanks |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Input and output ownership; fee-based order; charge lot and alloy grade; site and reporting period; gravity and reusable metal mould route; blank design revision and civilian industrial use; acceptance method, limits, release gate and unique release record; positive Q and matching cohort; opening and closing stocks and carried burdens; material and utility reconciliation methods; residue fates and customer upstream linkage |

Use the mass property to measure the amount of service delivered. Retain the customer's charge and blank as separately auditable quantities. Purchase price, piece count, input charge mass and shipped mass cannot replace the measured service denominator.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_mass | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use traceable net blank mass at first positive acceptance, measured with calibrated scales or evidenced calibrated lot weighing. Deduct actual tare and omit packages and unaccepted pieces. Compare like acceptance states. |
| matched_basis | all inventory rows | Actual row property | Actual row unit | Divide the attributable amount A_i by Q, the strictly positive sum of accepted net blank mass for the same site, declared route and release cohort. Keep the original quantity and unit and retain the physical material balance. |
| energy_basis | site utility accounting | Energy | kWh; MJ | Record delivered electricity and fuel by supply and unit. Convert fuel billed by volume using the metered reference conditions and actual calorific value on the declared lower or higher heating value basis. Preserve the original quantity and factor source. [eu-foundries-bat-2024] |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified solid aluminium alloy charge delivered to the foundry, ready for this casting service, with a charge lot, owner, custody receipt and specification. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Limited subset of non-ferrous casting services for customer-owned aluminium alloy and permanent metal mould gravity casting up to unmachined intermediate release. |
| recursive_input_rule | Enter the supplied charge as customer material. Keep internal compatible return metal and unfinished work within the matched cohort, or transfer them with their burdens between documented lot and period cohorts. Rework generates no additional casting service or incoming external charge. |
| upstream_dataset_requirement | Link actual charge production and inbound logistics in the customer's product model, including quantities attributable to losses and stock changes. Link foundry-purchased utilities and auxiliary products to their actual upstream supplies. Include each burden once across the service and customer model. |
| disclosure | Declare gate, ownership, upstream and transport responsibility, process and utility boundaries, route and cohort, return material and stock treatment, residual destinations, and omitted or unquantified releases. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_casting | toll_casting | Include receipt, attributable foundry handling and charge preparation, melting and holding, mould-associated activity, casting, demoulding, necessary separation or trimming of attached cast metal before release, tests, and inspection for first release. Retain any attributable utility, consumable and abatement burden, including during setup or rework. Document subsections separately in the site records. Declare the treatment of reusable mould capital and include material maintenance or replacement burdens within the study boundary using actual documented tooling use. | jrc-foundries-bref-2024; eu-foundries-bat-2024 |
| b_cutoff | gravity_casting_service | End production coverage at first positive release of the unmachined blank. Exclude post-release storage, shipping, machining, independent finishing, end use and end of life. Account for attributable off-site treatment of service wastes as an explicitly linked service burden, without modelling that treatment as foundry operation. | unsd-cpc3-2025; jrc-foundries-bref-2024 |
| b_ownership | customer material transfers | Maintain an order-linked physical ledger for charge, first released blanks, returns, residues and stocks. Charge production belongs in the linked customer model. Charge losses still affect the necessary upstream amount. Omit a duplicate upstream charge burden from the service contribution only when model responsibility is explicit. | unsd-cpc3-2025 |
| b_environment | actual boundary exchanges | Separate delivered utilities, model-specific consumables, waste and direct emissions by actual identity and destination. Keep recirculated water, recovered energy and compatible same-order metal returns in site subledgers. Retain external makeup, losses and treatment separately. | jrc-foundries-bref-2024; eu-foundries-bat-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| toll_casting | Permanent-mould gravity casting and first release | required | Qualified customer-owned aluminium alloy charge through first release of the unmachined intermediate. Use internal ledgers for preparation, foundry operations, release and environmental controls. | foreground | gravity_casting_service |

### Process: Permanent-mould gravity casting and first release (`toll_casting`)

Use the following rows for the stated exchanges when present. Add separate rows for actual additional supplies, owners' transfer outcomes, residues and emissions. Record evidence of absence or an unresolved coverage gap for unmatched conditional rows. This inventory gives no transferable flows-per-kg ranges. Realized quantities come from section 8.

#### Inputs

##### Product flows

###### Customer charge (`customer_charge`)

Join lot weights, alloy certificates and order ownership at receipt. Use net actual quantity and trace opening and closing stocks separately.

- Selected flow: Customer-owned solid aluminium alloy charge
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; jrc-foundries-bref-2024

###### Purchased electricity (`grid_electricity`)

Reconcile interval bills and meters to attributable uses including site controls. Declare the actual supply region and voltage. Model other electricity supply on distinct rows when present.

- Selected flow: Grid electricity at the foundry supply point
- Flow property / unit: Energy / kWh
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-foundries-bat-2024

###### Purchased natural gas (`natural_gas`)

Include gas used by this route and documented attributable nonburn losses. Under reconcile_gas_supply_and_burn reconcile supply metering, retained or returned gas, actual burn and other uses, preserving the heating-value basis for MJ.

- Selected flow: Pipeline natural gas at the foundry supply point
- Flow property / unit: Energy / MJ
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-foundries-bat-2024

###### Municipal water supply (`municipal_water`)

Include measured external water supplied to attributable site activities when this is the supply. Keep recirculated water internal.

- Selected flow: Municipal tap water
- Flow property / unit: Volume / m³
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-foundries-bat-2024

###### Purchased mould coating (`water_based_mould_coating`)

Include this supplied formulation only where used. Use material issues and stock change, identify the formulation from purchasing and safety records, and keep other actual formulations on separate rows.

- Selected flow: Water-based permanent-mould coating
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-foundries-bref-2024; eu-foundries-bat-2024

#### Outputs

##### Product flows

###### Completed toll casting service (`gravity_casting_service`)

This sole reference row measures the service by accepted net blank mass at first release. Record the physical blank transfer on its own row.

- Selected flow: Contract aluminium gravity casting service for accepted unmachined blanks
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025

###### Accepted material for handover (`accepted_blank_transfer`)

Record first released customer material by accepted lot and custody record. Reconcile later dispatch separately from release. The transferred material uses the same mass basis as the service and has no second reference.

- Selected flow: Unmachined aluminium alloy casting blank
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; jrc-foundries-bref-2024

###### Return of unissued charge (`unused_charge_return`)

Record the documented return of unchanged material to the owner when it occurs. Avoid treating a bookkeeping reversal as a second physical return.

- Selected flow: Unused customer-owned solid aluminium alloy charge
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025

##### Waste flows

###### Dross sent for treatment (`dross_to_treatment`)

Use reconciled net container and consignment masses. Record destination, classification and supported aluminium content separately from gross dross mass.

- Selected flow: Aluminium dross
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-foundries-bref-2024; eu-foundries-bat-2024

###### Rejected blanks leaving as waste (`rejected_blank_waste`)

Weigh only rejected blank material sent out as waste. Track preserved owner transfers and internal returns separately and include their treatment or custody evidence as applicable.

- Selected flow: Discarded aluminium alloy casting blank
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-foundries-bref-2024; eu-foundries-bat-2024

###### Outbound runner scrap (`runner_scrap`)

Record the net weight of separated aluminium alloy runners sent out as waste. A runner retained as internal return metal stays in the internal balance. A transfer under another ownership or disposition requires its own exchange.

- Selected flow: Aluminium alloy casting runner scrap
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-foundries-bref-2024; eu-foundries-bat-2024

###### Captured dust for treatment (`filter_dust`)

Use attributable consignment and stock records. Keep captured material separate from measured releases to air.

- Selected flow: Captured aluminium foundry filter dust
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-foundries-bat-2024

###### Wastewater to external treatment (`wastewater_to_treatment`)

Use metered wastewater transfers to the actual receiving system. Record its destination and relevant quality data. Direct releases use separate elementary flows for quantified constituents.

- Selected flow: Aluminium foundry industrial wastewater
- Flow property / unit: Volume / m³
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-foundries-bat-2024

##### Elementary flows

###### Direct fossil carbon dioxide (`fossil_co2_air`)

Use quantify_actual_gas_release for evidenced fossil-origin CO2 from actual gas-fired equipment. Where another attributable fossil fuel is evidenced, quantify it on its measured or compatible fuel-specific basis. Reconcile common-outlet and fuel supply coverage so the same release is counted once.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-foundries-bat-2024

###### Nitrogen oxides from attributable combustion (`nox_air`)

Record where attributable combustion releases nitrogen oxides. Use representative measured loads or a justified estimate with documented factor and actual activity. Apply quantify_actual_gas_release to verify outlet coverage. Preserve the reporting basis as nitrogen dioxide equivalents and verify native flow compatibility for that basis.

- Selected flow: Nitrogen oxides as nitrogen dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-foundries-bat-2024

###### Methane from actual natural gas firing (`gas_combustion_methane`)

Include for actual gas-fired equipment serving eligible runs when representative outlet data or a compatible factor supports methane. Record fuel origin and separately resolve the fate of evidenced nonburn gas.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributed mass of the released species by positive net first-accepted blank mass of the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_actual_gas_firing`
- Sources: `epa-ap42-natural-gas-combustion`

###### Nitrous oxide from actual natural gas firing (`gas_combustion_nitrous_oxide`)

Include for actual firing with measurements or a factor compatible with the device, duty and control state. Keep N2O separate from NOx reported as NO2.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributed mass of the released species by positive net first-accepted blank mass of the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_actual_gas_firing`
- Sources: `epa-ap42-natural-gas-combustion`

###### Carbon monoxide from actual natural gas firing (`gas_combustion_carbon_monoxide`)

Use representative gas-firing outlet evidence, or a compatible source factor for uncovered intervals when justified. Reconcile casting and burner contributions before adding any separately estimated combustion load to a common-outlet total.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributed mass of the released species by positive net first-accepted blank mass of the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_actual_gas_firing`
- Sources: `epa-ap42-natural-gas-combustion`

###### Measured airborne dust (`emitted_dust`)

Quantify the measured filterable dust discharge with representative records, aligned gas volume and concentration bases and disclosed coverage. Maintain a separate record when the method covers condensable species. Keep size fractions or identified constituents separate without counting overlapping particulate mass twice. Distinguish melting, casting and combustion dust by actual measurement coverage. Count any combustion particulate already covered by a measured common outlet once.

- Selected flow: Filterable particulate matter to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-foundries-bat-2024

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | toll_casting | Separate route and order records first. Attribute runs, setup, failures, rework and final inspection to the orders that cause them, including periods with no accepted output. Preserve carry-in material, work and burdens across periods. | jrc-foundries-bref-2024; eu-foundries-bat-2024 |
| a_shared | shared utility or abatement | Use dedicated metering first. Attribute shared meters or abatement to all served operations using a measured demand, duty or emission load appropriate to the exchange. A runtime proxy requires evidenced load and coverage of idle and startup demand. Reconcile shares and common losses to independent totals, and disclose residual, assumptions and sensitivity. Hold any material share for review when the physical driver or uncertainty is unsupported. | eu-foundries-bat-2024 |
| a_owner_residues | transfers and waste | Customer charge, blank and unused returns are custody movements. Retain all burdens of reject production and internal returns within the associated service, with carried burden on any stock transfer. Account for treatment by actual waste destination and avoid assumed displacement credits. A separately marketed residual or lower-grade casting with an independent function requires proof of ownership, function and destination, and a documented subdivision or other justified allocation before reuse. | unsd-cpc3-2025; eu-foundries-bat-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Maintain the standalone ledgers below even when native exchange identities are unresolved. A formal exchange link requires a compatible native identity and quantity basis. Restrict ledger records to the actual study site and reporting interval, with traceable exceptions for carry-in and carry-out.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | toll_casting | material ownership, stocks and transfers | customer order and mass ledger | Order and fee record; owner and custody events; charge, blank and return lot IDs; alloy grade; gross, tare and net quantities; opening and closing stocks by state; incoming and outgoing burdens for shared or carried stock | Reconcile signed transfers to calibrated weights or traceable lot weights; join each movement to the run and release records; distinguish internal recirculation | kg | Each movement and stock close | All cohort orders and stock shifts | Receipt and storage through release and handover | Sum on like ownership, lot and material basis with stock changes | Order and transfer receipts, calibrated weights, stock and lot completeness |
| cp_release | toll_casting | accepted net mass and first gate | inspection and release ledger | Order, run and unique batch or lot-segment ID; specification, test method and actual disposition; first acceptance time; gross mass and tare; scale ID; rejected or reworked amount | Use calibrated weighing and contract-defined inspection; record split lots and superseded dispositions and link each accepted segment only once | kg | At each inspection or disposition | First positive releases in period, linked to prior activity | Foundry release gate | Sum unique positively released net weights as Q | Weigh tickets, current calibration, disposition and specification records |
| cp_site | toll_casting | utility and consumable attribution | interval meter and issue ledger | Supply and meter identity; readings, units, coverage and time; applicable region, voltage, fuel basis; purchased materials, issues and stocks; served assets, duty and load; direct and shared usage; abatement activity and attributable time | Synchronize intervals to orders; cross-check metering against bills and stock movement; trace controls and common usage; document any justified physical driver | kWh; MJ; m³; kg | Interval read and material issue; reconcile at period close | Prior and current attributable activity for release cohort | Foundry operations and relevant site utility and control systems | Sum direct and physically attributed use by exchange; preserve independent supply totals and residual | Meter calibration, scope diagram, bills, records and allocation sensitivity |
| cp_residue | toll_casting | residue reconciliation and fate | mass, composition and disposition ledger | Residue type, source lot, net mass, measured or documented alloy or aluminium content where needed, internal return, owner handback, reject status, container and custody, outlet and actual treatment | Weigh and segregate streams, keep initial and final disposition, verify receiver and source-matched composition basis, and reconcile residue stocks | kg | Each disposition and stock close | All cohort residue events and carried stock | Origin at foundry through treatment or custody handoff evidence | Sum distinct net departures by fate and retain internal moves separately | Consignment records, analytical or composition evidence and downstream fate |
| cp_emissions | toll_casting | actual releases | discharge, monitoring and factor ledger | Source and receiving compartment; abatement state, representative sampling times, concentrations and compatible volumes or mass loads; detection limit; fugitive scope; direct fuel activity and factor evidence if used | Match monitored and estimated releases to operating intervals, check reference-condition consistency, identify unmapped outlets and estimated gaps without representing them as measured zero | kg; concentrations and gas or water volume in documented units | Each sample or supported estimation interval | Representative operating states and release cohort | Site emission points and identified fugitive sources | Sum attributed loads by substance and compartment and retain uncertainty and coverage | Original monitoring reports, method, calibration, time match, applicability and factor provenance |
| cp_actual_gas_firing | toll_casting | Actual supplied gas, fuel burned and release attribution | Supply records, burner metering and run log, outlet measurements or factor documentation | equipment, fuel supply and outlet IDs, runs served, grade and composition, supply metering and period, standard-volume temperature and pressure or heating value basis, active firing and load, start and stop, controls and nonburn fates, speciated measured values or factor and applicable category | Match the supply and submeters to active firing periods and reconcile purge, bypass, gas returns, losses and unrelated operations. Link eligible measurements or factors to the same unit and operating state and record common-outlet coverage. | MJ or standard m³ with documented basis, and kg of emitted gas | Each operating and monitoring interval | Attributable operation, rework and traceable carryover | Actual gas-fired equipment serving the casting route and its release points | per 1 kg reference flow | Calibration and meter coverage, fuel and heating-value evidence, firing and control records, representative measurements or verifiably applicable factors |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| sum_release | gravity_casting_service | Sum the recorded net blank weights for unique first positive releases to obtain Q. Exclude later shipments, opening released stock and repeat release records. Record the burdens of zero-output attempts. Where Q is zero, retain a failed-order record or carry related unfinished work and burden to its traceable subsequent lot; a per-kg service result requires positive Q. | cp_custody; cp_release | Q in kg | |
| reconcile_metal | physical metal | Reconcile incoming charge and opening stocks with closing stocks, accepted blanks, unused returns, rejected or diverted exits and evidenced losses. Keep compatible internal returns within the cohort balance and track across cohorts with carried mass and burdens. If dross, captured dust or other residues include non-metal mass, document their gross amounts independently and use a consistent evidenced aluminium basis as needed for closure. Compare the residual with a tolerance supported by weighing, assay and coverage uncertainty and investigate an exceedance. | cp_custody; cp_release; cp_residue; cp_emissions | Physical balance with separately disclosed aluminium basis, unresolved residual and uncertainty | jrc-foundries-bref-2024; eu-foundries-bat-2024 |
| attribute_site | utilities, consumables and releases | Sum direct use and reconciled shares across the relevant intervals for all served operations. Preserve overlap controls for meter totals and emission streams. For concentration data, integrate compatible representative volume and concentration over the matched monitoring interval with a documented unit conversion and justified representativeness; scale only with an evidenced activity relationship. | cp_site; cp_emissions | Attributable totals, residual and coverage by exchange | eu-foundries-bat-2024 |
| normalize_release | all inventory rows | After reconciling the cohort, divide each attributable total A_i once by Q. The physical blank transfer also gives 1 kg per reference flow at this gate and is disclosed separately as a transfer. Preserve the totals and denominator. | cp_custody; cp_release; cp_site; cp_residue; cp_emissions | Inventory amount per 1 kg reference flow | |
| reconcile_gas_supply_and_burn | natural_gas | On a common basis reconcile gas supplied and opening stock against actual burn, other uses, documented nonburn losses, returns and closing stock. Use burner readings as actual burn only during evidenced firing and with downstream nonburn fates reconciled. Supply MJ covers attributable burn and documented nonburn losses. Trace loss fate separately. | cp_actual_gas_firing; cp_site; cp_release | Attributable gas supply MJ and fuel actually burned by device and interval | epa-ap42-natural-gas-combustion; eu-foundries-bat-2024 |
| quantify_actual_gas_release | fossil_co2_air; nox_air; gas_combustion_methane; gas_combustion_nitrous_oxide; gas_combustion_carbon_monoxide | Prefer representative measured mass for the matched outlet, species and interval. For paired flow and concentration, align wet or dry status, reference temperature and pressure and any oxygen correction before integrating under attribute_site. Fill only uncovered species and intervals with actual fuel burned times a factor matching the fuel, equipment, duty and controls, converting to the required standard volume or higher/lower heating-value basis. Count common-outlet measurements once, resolving source shares where evidenced and disclosing remaining gaps and estimation uncertainty. Use a supply-only background when direct firing is inventoried separately. Exclude nonburn losses from firing estimates and BAT concentration limits from factor use. Normalize under normalize_release. | cp_actual_gas_firing; cp_emissions; reconcile_gas_supply_and_burn | Attributable net kg released by species, equipment or actual outlet | epa-ap42-natural-gas-combustion; eu-foundries-bat-2024 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_cohort | all inventory rows | Declare the site, route, design scope, grade, order and acceptance window. Match stocks, runs, releases and utilities across period cutoffs with explicit carry-in and carry-out accounting. | Order and lot links, run and stock journals, first-release records |
| dq_fate | residuals and released matter | Distinguish retained stock, internal returns, external recovery or treatment, transfer to owner, and releases. Verify the fate and distinguish detection limits from absence. Report unidentified substances or destinations as unresolved. | Disposition tickets and mass or monitoring records |
| dq_site | quantities and methods | Record actual observed activity, emission coverage and evidentiary limitations. Disclose uncertainty of mass, meters, attribution, ventilation measurement and any extrapolated factors. Industry documentation supports inventory design and supplies no default yield, intensity, emission factor or acceptance tolerance for this PCR. | Site meter and calibration evidence, operational records, reproducible calculations and method citations |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | dataset | Require purchase order and linked documentation of input and output ownership, permanent metal mould and gravity route, aluminium charge, civilian industrial design and unmachined intermediate release. Reject a different route, own-account sale, identifiable finished good, machining bundle or stand-alone recovery service. | unsd-cpc3-2025; jrc-foundries-bref-2024 |
| v_q | gravity_casting_service | Require the unique 1 kg service reference, positive and measured Q, actual tare and acceptance evidence. Fail gross or nominal mass, shipment-based counts, duplicate releases or an unmatched numerator. Keep the physical blank on a separate transfer row. | |
| v_reconcile | material and utilities | Check stock and disposition closure with defensible site tolerances; test duplicate internal returns and duplicate owner-supplied charge burdens. Reconcile attributed utilities and treatment against independent totals, and investigate unsupported residuals, missing operating intervals and incompatible composition bases. | eu-foundries-bat-2024 |
| v_evidence | emissions and dataset | Require transparent comparisons of monitoring coverage, conditions, factors and uncertainty. Flag unsupported identity, fate, allocation, coverage or comparability. Keep unavailable measurements as disclosed gaps; do not substitute BAT concentrations or sector averages for this service's site inventory. | eu-foundries-bat-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | After independent qualification, use as the casting service contribution linked to actual customer-owned metal supply, transportation and further processing in a product model. |
| allowed_use | Compatible site, geography, ownership, alloy, gravity route, blank design and release specification for the study scope and period. |
| excluded_use | Generic non-ferrous castings; complete aluminium product or finished equipment; machined output; basic metal, waste recovery or generic foundry averages; supplier comparisons without matched boundaries and acceptance criteria. |
| required_metadata | All reference qualifiers, source owner and order link, location and periods, quantity and gate evidence, utility and environmental boundaries, mass balance and material linkage. |
| required_quality_disclosure | Accepted net mass and coverage, identification gaps, uncertainty, stock and rework tracking, allocation drivers and sensitivity, actual emission coverage and verified residual fates. |
| update_trigger | Change in owner, grade or charge supply, casting route or site, mould or blank design, acceptance specification, gate, metering or emission coverage, attribution method or treatment destination. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), pp. 213, 481 and 485–488; [Subclass 89320](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/89320) | Light and other non-ferrous casting services, the intermediate goods description, and nearby ferrous casting and fee-based recovery boundaries. |
| jrc-foundries-bref-2024 | official_guidance | [European Commission JRC, Smitheries and Foundries BREF, JRC140209](https://publications.jrc.ec.europa.eu/repository/handle/JRC140209), Ch. 2, especially §§ 2.2.6.2 and 2.2.7 | Route distinction and records for foundry activities, internal returns and residual monitoring; no transfer of process settings or typical values. |
| epa-ap42-natural-gas-combustion | official_guidance | [US EPA AP-42 §1.4, Natural Gas Combustion](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf), §§1.4.3, 1.4.5 and Tables 1.4-1 and 1.4-2 | Natural gas firing species and factor bases. Use a compatible factor only for a matching unit type, fuel, operating condition and control basis. |
| eu-foundries-bat-2024 | official_guidance | [Commission Implementing Decision (EU) 2024/2974, Annex](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A32024D2974), BAT 2, 7, 10, 12, 29 and 43, and Table 1.11 | Environmental inventory, energy and residue records, and monitoring context for relevant channelled releases. Applicability and measured quantities are site-specific. |
