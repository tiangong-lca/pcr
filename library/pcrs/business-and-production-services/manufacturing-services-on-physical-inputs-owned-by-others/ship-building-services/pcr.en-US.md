---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.ship-building-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract fabrication of steel hull blocks for civilian multipurpose dry-cargo vessels

## 1. Scope and Applicability

Apply this PCR to fee-based factory fabrication of one identifiable new steel major hull block for an ordinary civilian multipurpose dry-cargo vessel. The commissioning shipbuilder is the service customer. It furnishes and retains title to the principal plate and profiles and to the transformed block. The subcontractor takes custody to complete a separately evidenced block service. If a bundled order also covers outfitting, vessel erection or other excluded work, identify the chargeable block work and isolate its measured activities. An indivisible package cannot substantiate this route. [unsd-cpc3-2025, unsd-isic4-3011, mdl-mpv-tender-2025]

CPC Division 88 covers fee-based outsourced manufacturing on another entity's physical inputs, with the output owned by an entity other than the service provider. ISIC Rev. 4 class 3011 covers manufacture of ship sections and distinguishes major hull assemblies from individually supplied components. Together these support a narrower candidate relation to CPC ship building services. Separate marine-vessel design is engineering, the sale of a complete merchant dry-cargo vessel is a goods transaction, and work on an existing vessel belongs to repair or conversion scope. Exclude independent panel and part orders, standalone coating and freight, vessel erection, outfitting, commissioning, operations and end of life. This method applies only to the stated civilian vessel type and pre-erection block gate. [unsd-cpc3-2025, unsd-cpc3-white-cover-2026, unsd-isic4-3011, unsd-cpc3-vessel-design, unsd-cpc3-cargo-vessel]

For a civilian contracting example, Mazagon Dock Shipbuilders' tender 8000001306 for the Navi Merchants vessel project describes service invoicing after accepted work and separates design-weight fee accounting from free-issued principal steel and material reconciliation. The terms cover a broader package. The annex identifies block fabrication and return of balance material, and the vessel program is independently corroborated by DNV. The public evidence establishes a procurement model. A dataset needs the executed block order, customer title and lot evidence, and an actual accepted and weighed return receipt before erection. The tender's design billing weight, the public project announcement and the ship's vessel tonnage cannot supply that evidence or a process quantity. [mdl-mpv-tender-2025, dnv-navi-merchants-mpv, mdl-navi-merchants-cargo-2024]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.ship-building-services |
| classification_refs | CPC 3.0 Ship building services, proposed narrower relation. See the manifest and canonical classification mapping for the decision. |
| covered_products | Paid conversion of customer-owned shipbuilding steel plate and profiles into a new separately accepted major hull block for a civilian multipurpose dry-cargo vessel. |
| excluded_products | Merchant sales of steel, parts, blocks or vessels; isolated plate processing or component supply; design; vessel erection; outfitting; standalone surface treatment, freight or inspection; repair and conversion of existing assets. |
| representative_product | One identified integrated steel structural hull block under a named civilian vessel order, before joining the vessel. |
| production_route | Recorded steel custody intake, factory block conversion, pre-handoff inspection and attributable rework, documented first accepted net weigh-and-return. |
| market_state | Completed service at the first conforming weighed custody return of the separately identifiable block to the customer or its named agent before vessel erection. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete the contracted conversion service on the customer’s steel for a new civilian cargo-vessel major hull block. |
| How much | One completed service for one unique block with a positive first accepted weighed custody return. |
| How well | Document acceptance against the order-defined block identity, agreed state and conformity records, with a traceable net scale ticket and a matched custody receipt. |
| How long or cycle | From first documented contractor custody of the relevant plate and profiles through the first time the accepted block is weighed and customer custody has resumed, all before erection. Include pre-gate attributed rework. |
| reference_flow_link | block_fabrication_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract fabrication service for an accepted civilian steel hull block |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | civilian dry-cargo vessel order and major block identifier; signed block service and fee line; customer title at issue and return; plate and profile lot origins and custody events; site and elapsed period; declared block role and size class; acceptance and handoff identifiers and times; actual net scale mass and retained configuration; integral coating and custody transport flags; matched cohort and rework or stock assignment; residual ownership and routes |

The service count is the reference quantity. The scale measurement quantifies the physical transfer on a separate inventory row and supports reconciliation. A paid milestone, repeat inspection, design tonne, or vessel deadweight does not establish the service count or measured transfer.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_item | block_fabrication_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count the first qualifying acceptance and custody return for each unique order and block ID once. Require positive Q for a result. |
| handoff_mass | accepted_block_return | Mass | kg | Use a net scale ticket for the accepted configuration. Derive net only from documented gross and measured tare or a verified tare from the same equipment setup. Remove supports, handling gear, packaging and temporary ballast; retain material permanent at the stated gate. Match the weight, custody and release records to the same block and unchanged state. |
| steel_basis | steel receipts, stocks and fates | Mass | kg | Reconcile net metal mass by lot, owner and origin. Document whether weighing includes water, paint, abrasives or other nonmetal additions. Keep independently measured mass and evidence-based constituent estimates distinct. |
| matched_cohort | all inventory rows | Declared row property | row unit | Use one service item as the reporting basis. Keep the same accepted-block cohort for each numerator and the denominator. Convert electricity from kWh to MJ once only when needed using 3.6 MJ per kWh. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | First documented custody of the identified customer-owned shipbuilding steel plate and profiles by the conversion provider or its contracted carrier, ready to enter this order. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Paid fabrication of a major new steel hull block for a civilian multipurpose dry-cargo vessel on customer-owned principal stock. |
| recursive_input_rule | Link internal transfers, recovered pieces returned to an order, and cross-period WIP by origin and event. Prove any independently procured attributable processing separately and include it once. Refer any complete third-party block or different starting condition for applicability review. |
| upstream_dataset_requirement | Preserve gross physical customer steel receipts and measured transfers in the custody ledger. In the combined block product model link upstream steel once at the owner’s provision, including attributable losses. Carry location-specific supply burdens of provider-owned inputs on the service side and document any cut-off boundary. |
| disclosure | State the contract, site and dates, custody locations, acceptance, substrate and coating state, transport mode and who controlled the leg, retained or rejected stock and all physical handoff destinations. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_prove_custody | customer steel intake | Begin when signed custody records show the provider or its contracted carrier received the principal customer plate and profiles. Match lot, source, amount and agreement. The party paying a logistics bill alone does not determine title or custody. | unsd-cpc3-2025, mdl-mpv-tender-2025 |
| b_conversion | block_conversion | Include actual in-boundary receipt checks, handling, structural block conversion, associated extraction, conformity checks, utilities and pre-gate rework. Include surface preparation and protective primer only when demonstrably integral to this block as handed back. Isolate distinct outfitting, standalone surface work and combined vessel erection. | mdl-mpv-tender-2025, unsd-isic4-3011, epa-marine-coating-emissions |
| b_handoff | block_handoff | Close at the earliest pre-erection point when conformity is accepted, net mass for the unchanged accepted block is available, and the customer or named agent has signed custody return. If these events occur separately, use the last recorded event. A partial release, a paid milestone, retention in contractor stock or an unsigned dispatch alone cannot close the gate. | mdl-mpv-tender-2025, ghg-product-standard-2011 |
| b_custody_transport | custody_transport | Include contractual moves after start of provider custody and before accepted return, whether at material pickup or return delivery. Separate road and water service modes by leg, and distinguish purchased carriage from direct use of provider-operated fuel. All pre-custody and post-gate movements and later vessel assembly are outside this service. | mdl-mpv-tender-2025, ghg-product-standard-2011 |
| b_ownership | transfer and combination | Record physical input and return amounts with customer ownership and a lot-level link to the block. In a service-only inventory treat customer steel and returned customer property as paired custody records. In a combined inventory link the owner’s steel, service burdens and subsequent block once each; never reintroduce the block as newly purchased metal or subtract the returned asset as a service credit. | unsd-cpc3-2025, mdl-mpv-tender-2025, ghg-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| steel_custody | Customer material custody | required | Record the first customer steel custody event and separately trace unworked stock returns. | material custody and traceability | one accepted service item |
| block_conversion | Factory block conversion | required | The attributable work, site loads, residual routes and inspection or rework before handoff. | conversion and controls | one accepted service item |
| custody_transport | Attributable freight during provider custody | conditional | Include a distinct provider-controlled inbound or return leg only before the qualifying gate. | attributable transport | one accepted service item |
| block_handoff | Accepted block custody return | required | The attached positive conformity, scale mass and signed custody return identify a unique accepted block. | service confirmation and physical return | one accepted service item |

The cards describe individual exchanges and distinguish goods, purchased transport, wastes and direct releases. They state the inventory method and use the Section 8 site ledgers to support actual quantities. For a demonstrated additional contributor, add a site-specific individual exchange with its actual identity, unit, source and boundary. Examples include a different gas or consumable formulation, an incremental inspection service, a different freight mode, a pollutant, or an independently routed waste. Document confirmed absence separately from unavailable data. Keep recirculated material and internal stock movements in the event ledger.

### Process: Customer material custody (`steel_custody`)

#### Inputs

##### Product flows

###### Hot-rolled shipbuilding steel plate (`customer_plate_in`)

Record custody of the steel substrate furnished under the customer order.

- Selected flow: Hot-rolled shipbuilding steel plate
- Flow property / unit: Mass / kg
- Amount rule: Net mass of identified customer plate drawn into custody, linked by lot and block allocation. Preserve gross receipts before same-owner returns.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mdl-mpv-tender-2025`

###### Hot-rolled shipbuilding steel bulb flat (`customer_profile_in`)

Trace the separately received structural stock alongside plate intake.

- Selected flow: Hot-rolled shipbuilding steel bulb flat
- Flow property / unit: Mass / kg
- Amount rule: Net mass of identified customer bulb flat entering custody when used. Add a distinct inventory exchange for each different profile form actually received.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mdl-mpv-tender-2025`

#### Outputs

##### Product flows

###### Unused shipbuilding steel plate (`unused_plate_return`)

This is a return of customer-owned usable stock.

- Selected flow: Unused shipbuilding steel plate
- Flow property / unit: Mass / kg
- Amount rule: Net stock returned to customer custody under its original lot ID when still usable as plate, including identified reusable plate remnants.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mdl-mpv-tender-2025`

###### Unused shipbuilding steel bulb flat (`unused_profile_return`)

Classify the exit according to the receiver’s accepted usable state.

- Selected flow: Unused shipbuilding steel bulb flat
- Flow property / unit: Mass / kg
- Amount rule: Net stock returned to the customer as usable bulb flat. Retained and reassigned stock stays in the ledger until its true exit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mdl-mpv-tender-2025`

### Process: Factory block conversion (`block_conversion`)

#### Inputs

##### Product flows

###### Grid electricity (`grid_electricity`)

Retain grid location and reporting period for the background supply link.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use the meter hierarchy and period-specific direct or physically assigned readings. Include attributable extraction and inspection power only once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard-2011`

###### Diesel fuel (`diesel_fuel`)

This card covers provider-operated stationary or yard equipment for in-gate fabrication. Assign each activity interval to that equipment or its verified custody freight leg once.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Use actual net diesel supplied to site equipment, including documented attributable non-combustion losses. Deduct reusable returns and unconsumed stock. Reconcile fuel actually burned separately. Road or water fuel belongs in the custody leg ledger.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard-2011`

###### Solid carbon steel welding wire (`solid_welding_wire`)

Retain a separate lot and material origin for the provider-supplied additive when applicable.

- Selected flow: Solid carbon steel welding wire
- Flow property / unit: Mass / kg
- Amount rule: Use recorded consumption for the identified wire consumed by the block, including attributable pre-gate rework. Track metal incorporation separately from residues and releases.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mdl-mpv-tender-2025`, `epa-arc-emissions`

###### Carbon dioxide shielding gas (`shielding_carbon_dioxide`)

Capture the purchase or withdrawal and actual in-boundary use.

- Selected flow: Carbon dioxide shielding gas
- Flow property / unit: Mass / kg
- Amount rule: Include documented consumption of pure carbon dioxide only when used, from cylinder mass difference or calibrated metering with an explicit reference condition. Treat a different supplied gas or mixture as a separate product identity.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard-2011`

###### Steel grit abrasive (`steel_grit`)

Treat virgin make-up and spent media as different inventory flows.

- Selected flow: Steel grit abrasive
- Flow property / unit: Mass / kg
- Amount rule: Include net make-up of the identified steel grit only when attributable surface preparation is integral to the accepted state. Reused charge stays in the equipment ledger.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mdl-mpv-tender-2025`, `epa-marine-coating-emissions`

###### Marine anticorrosive epoxy primer (`epoxy_primer`)

Separate incorporated coating from waste and releases.

- Selected flow: Marine anticorrosive epoxy primer
- Flow property / unit: Mass / kg
- Amount rule: Include this formulation only if applied as part of the separately traceable block work. Retain declared formulation, lot, as-supplied mass and solids fraction when needed for a coating balance.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mdl-mpv-tender-2025`, `epa-marine-coating-emissions`

#### Outputs

##### Waste flows

###### Ferrous steel scrap for recycling (`steel_scrap_recovery`)

Classify the route from the signed receiver record.

- Selected flow: Ferrous steel scrap for recycling
- Flow property / unit: Mass / kg
- Amount rule: Weigh customer and contractor origins separately as actually routed to recycling. An owner transfer before downstream recycling is counted once at the applicable exit with its first receiver.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mdl-mpv-tender-2025`, `ghg-product-standard-2011`

###### Ferrous steel scrap for disposal (`steel_scrap_disposal`)

Track landfill or treatment as the verified receiving route.

- Selected flow: Ferrous steel scrap for disposal
- Flow property / unit: Mass / kg
- Amount rule: Weigh ferrous scrap that actually leaves for disposal, with custody owner, transporter and facility receipt. Use exclusive event IDs across recycling, disposal and reusable stock.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mdl-mpv-tender-2025`, `ghg-product-standard-2011`

###### Captured welding fume filter dust (`captured_weld_residue`)

The collected particulate crosses as waste at its handoff.

- Selected flow: Captured welding fume filter dust
- Flow property / unit: Mass / kg
- Amount rule: Use net captured dust consignment attributable to the cohort. Exclude filter hardware tare and avoid counting its captured metal again as outdoor releases.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard-2011`, `epa-arc-emissions`

###### Spent steel grit abrasive (`spent_steel_grit`)

This exit is conditional on actual use and discharge.

- Selected flow: Spent steel grit abrasive
- Flow property / unit: Mass / kg
- Amount rule: Weigh discharged grit when present. Distinguish abrasive mass and verified entrained metal or coating fraction in reconciliation.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard-2011`, `epa-marine-coating-emissions`

###### Waste marine anticorrosive epoxy primer (`epoxy_primer_waste`)

Separate discarded primer from applied and retained coating.

- Selected flow: Waste marine anticorrosive epoxy primer
- Flow property / unit: Mass / kg
- Amount rule: Record the actual wasted identified formulation when present, its consignment and documented solids or solvent mass as needed.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard-2011`, `epa-marine-coating-emissions`

##### Elementary flows

###### Particulate iron emitted to outdoor air (`air_iron`)

Record the elemental substance mass attributable to this site and cohort.

- Selected flow: Particulate iron emitted to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Use measured iron mass at documented outdoor release points or a matched substance-specific factor with evidence of remaining release after actual control. Keep total particulate as a separate reconciliation measure if it overlaps with constituent rows.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-arc-emissions`

###### Manganese in welding particulate emitted to outdoor air (`air_welding_manganese`)

Apply to independently supported welding particulate manganese reported as mass of Mn. Verify the actual welding process and electrode grade, analytical reporting basis, and discharge after controls. Use a native mass-as-Mn identity only when compatible. An elemental Mn measurement or factor cannot establish a specific oxide mass.

- Selected flow: Manganese in welding particulate to air, as Mn
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified attributable outdoor mass in kg by the matched positive first accepted block count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_welding_manganese`
- Sources: `epa-arc-emissions`

###### Toluene emitted to outdoor air (`air_toluene`)

The elementary flow applies only when evidence identifies this solvent.

- Selected flow: Toluene emitted to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Where identified in integral work, quantify outdoor release by constituent from matched monitoring or a documented solvent balance with captured and transferred fractions separated.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-marine-coating-emissions`, `ghg-product-standard-2011`

###### Fossil carbon dioxide emitted to outdoor air (`air_fossil_co2`)

Confirm the origin and direct release point of each included source.

- Selected flow: Fossil carbon dioxide emitted to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Record separately supported plant combustion fossil CO₂ from actual burned fuel and any actually emitted fossil-origin process gas, such as shielding CO₂. Use measured or compatible calculation coverage once per source interval. Keep supply-chain emissions upstream.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard-2011`

###### Methane from plant diesel exhaust to outdoor air (`air_site_diesel_methane`)

Use for matched stationary or yard diesel equipment that actually serves block fabrication. Preserve separate records for the source class, engine state and final exhaust.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified attributable outdoor mass in kg by the matched positive first accepted block count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site_diesel`
- Sources: `epa-mobile-combustion-2023`, `ipcc-stationary-fuel-2006`

###### Nitrous oxide from plant diesel exhaust to outdoor air (`air_site_diesel_nitrous_oxide`)

Quantify by actual plant engine category, duty and verified aftertreatment or compatible source-specific measurement.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified attributable outdoor mass in kg by the matched positive first accepted block count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site_diesel`
- Sources: `epa-mobile-combustion-2023`, `ipcc-stationary-fuel-2006`

###### Carbon monoxide from plant diesel exhaust to outdoor air (`air_site_diesel_carbon_monoxide`)

Use when material with matched measurements or applicable evidence for stationary or nonroad yard engine operation and controls.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified attributable outdoor mass in kg by the matched positive first accepted block count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site_diesel`
- Sources: `epa-stationary-diesel-engines`, `epa-nonroad-diesel-moves`

###### Fine particulate matter from plant diesel exhaust to outdoor air (`air_site_diesel_pm25`)

Use when material for verified diesel exhaust PM₂.₅ with matching particle size, filterable or condensable fraction and final discharge evidence. Keep welding sources and any collected mass separate.

- Selected flow: Exhaust particulate matter with aerodynamic diameter at most 2.5 µm to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified attributable outdoor mass in kg by the matched positive first accepted block count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site_diesel`
- Sources: `epa-stationary-diesel-engines`, `epa-nonroad-diesel-moves`

### Process: Attributable freight during provider custody (`custody_transport`)

#### Inputs

##### Product flows

###### Purchased road freight service (`custody_road_freight`)

A freight purchase crosses the boundary as a service input.

- Selected flow: Purchased road freight service
- Flow property / unit: Freight transport work / t·km
- Amount rule: For a provider-contracted in-boundary road leg, use actual loaded mass and carried distance by consignment. Retain empty distance evidence as required by the freight dataset and avoid adding its fuel or exhaust again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mdl-mpv-tender-2025`, `ghg-product-standard-2011`

###### Purchased inland water freight service (`custody_water_freight`)

This purchased service is conditional on the documented mode.

- Selected flow: Purchased inland water freight service
- Flow property / unit: Freight transport work / t·km
- Amount rule: For a confirmed provider-contracted inland water leg, use actual carried mass and route distance. An ocean or other freight mode requires its own record.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mdl-mpv-tender-2025`, `ghg-product-standard-2011`

###### Diesel fuel for provider-operated road freight (`custody_owned_diesel`)

Use a physical fuel amount for transport performed directly.

- Selected flow: Diesel fuel for provider-operated road freight
- Flow property / unit: Mass / kg
- Amount rule: When the provider directly operates the road vehicle within the custody gate, assign measured net fuel by leg including attributable empty travel. Reconcile any unburned loss separately. Link fuel supply upstream once and report direct exhaust separately. Use one haulage model per leg.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard-2011`

#### Outputs

##### Elementary flows

###### Fossil carbon dioxide emitted by provider-operated road freight (`custody_road_fossil_co2`)

This direct release belongs to hauling during provider custody.

- Selected flow: Fossil carbon dioxide emitted by provider-operated road freight
- Flow property / unit: Mass / kg
- Amount rule: For the eligible directly operated road leg use verified measured fossil CO₂ or a fuel-carbon calculation for actual diesel burned. Preserve the evidenced fuel carbon split and attribute the exhaust to the same leg.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard-2011`

###### Methane from provider-operated road diesel exhaust (`custody_road_methane`)

Use only for actual eligible provider-operated road legs. Match vehicle configuration, fuel and duty including attributable loaded and empty travel within custody.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified attributable outdoor mass in kg by the matched positive first accepted block count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_road_diesel`
- Sources: `epa-mobile-combustion-2023`, `epa-heavy-road-diesel-moves`

###### Nitrous oxide from provider-operated road diesel exhaust (`custody_road_nitrous_oxide`)

Use the actual eligible road vehicle’s duty, model year, fuel and aftertreatment. Purchased road carriage has its own dataset boundary.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified attributable outdoor mass in kg by the matched positive first accepted block count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_road_diesel`
- Sources: `epa-mobile-combustion-2023`, `epa-heavy-road-diesel-moves`

###### Carbon monoxide from provider-operated road diesel exhaust (`custody_road_carbon_monoxide`)

Report when material from representative actual road emissions or a compatible diesel-vehicle factor covering actual operation.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified attributable outdoor mass in kg by the matched positive first accepted block count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_road_diesel`
- Sources: `epa-heavy-road-diesel-moves`

###### Fine particulate matter from provider-operated road diesel exhaust (`custody_road_pm25`)

Report when material for independently supported direct exhaust PM₂.₅ with matching filterable or condensable basis. Brake, tyre and road dust are distinct sources.

- Selected flow: Exhaust particulate matter with aerodynamic diameter at most 2.5 µm to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified attributable outdoor mass in kg by the matched positive first accepted block count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_road_diesel`
- Sources: `epa-heavy-road-diesel-moves`

### Process: Accepted block custody return (`block_handoff`)

#### Outputs

##### Product flows

###### Contract fabrication service for an accepted civilian steel hull block (`block_fabrication_service`)

The reference output records the service contract completion. Count only the first qualifying handoff for the order and block ID.

- Selected flow: Contract fabrication service for an accepted civilian steel hull block
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-2025`, `mdl-mpv-tender-2025`

###### Accepted civilian steel hull block (`accepted_block_return`)

The underlying customer-owned block moves back into customer custody.

- Selected flow: Accepted civilian steel hull block
- Flow property / unit: Mass / kg
- Amount rule: Weighed physical return of the same accepted customer asset at the gate. Carry measured total mass and separately trace the embedded origin shares and nonmetal content.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mdl-mpv-tender-2025`

###### Rejected civilian steel hull block returned to customer (`rejected_block_return`)

A physical return can occur without qualifying acceptance.

- Selected flow: Rejected civilian steel hull block returned to customer
- Flow property / unit: Mass / kg
- Amount rule: Weigh separately only when the rejected physical asset is returned into customer custody. A rejection with no positive acceptance adds zero service items. Retain its burden and disposition in the job and cohort ledger.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mdl-mpv-tender-2025`, `ghg-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_priority | shared burdens | Trace single-block activity directly before dividing common loads. First isolate meter intervals, consumable lots, equipment logs and receiver records. For the unmetered remainder use a job driver that causes the specific load, such as monitored powered duration weighted by validated load or attributable vehicle work. Include the whole load and all jobs sharing that same meter and interval. If a physically supported assignment is unavailable, flag the load as unresolved and disclose sensitivity instead of substituting gross block mass or the fee as a default. | ghg-product-standard-2011 |
| a_matched_work | retained work and failures | Assign job-specific setup, rejected attempts and rework for a completed order to its eventual accepted item. Track opening and closing work by block and cohort. A replacement carries linked prior work once. Report abandoned jobs with no accepted output separately. Where their burdens serve the same block production family, assign the documented shared share to that family over a stated period and show its effect. Retain unallocated zero-output burdens as a disclosed coverage gap. | mdl-mpv-tender-2025, ghg-product-standard-2011 |
| a_transfers_and_waste | customer block and residuals | The accepted block and usable stock returned under customer title are custody transfers and have zero co-product allocation of the service. Assign waste handling to the converting activity up to the declared transfer; retain measured mass, owner, receiver and fate. Disclose any marketable secondary output separately with evidence of title, independent function and market or use. A sale receipt or recycling payment alone does not establish a co-product; no avoided virgin-steel or recycling credit enters this gate-to-gate service. An alternative allocation for a demonstrated co-product requires separate methodological review and disclosure. | unsd-cpc3-2025, mdl-mpv-tender-2025, ghg-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_steel | steel_custody | Fee, title and steel custody | Executed purchase order and custody ledger | Owner; order and service line; vessel category; declared block role and size class; event ID and date; contractor and custodian; lot and material form; transfer type; scale source; net kg; counterparty | Join signed fee and title clauses to intake tickets and material release or return records; verify the link between custody lot and block or matched pool | kg and event record | Each transfer and stock close | Opening custody through handoff with carryover | Named issuing and receiving sites | Separate lot, form, owner, origin and direction; distinguish internal transfer from boundary event | Signed terms, scale evidence and stock and lot trace |
| cp_material_fates | block_conversion | Attribution, WIP and metal terminal fates | Job register, material issue, scale ticket, waste manifest | Job or pool; owner; origin family; lot; event ID; state and previous state; wet and tare condition; gross and net amount; documented metal fraction; receiver and fate; rework or transfer link | Join issue and reuse events to work orders and independent receiving evidence; record opening and closing inventories; record metal content from traceable source or justified sample | kg | Each event and reporting close | Full block work history, including prior-period work allocated to the cohort | Conversion site and documented receiving sites | Record terminal destinations once and carry forward open stock and WIP by order and event | Scale calibration, stock count, signed receiving slips, triplets of origin, owner and fate |
| cp_site_loads | block_conversion | Utilities and consumables | Meter, stock, job and equipment logs | Meter or lot ID; parent meter; readings, intervals and units; issues and returns; equipment job time and validated load; other users; control-equipment attribution; uncertainty | Obtain submeter or job data and reconcile against parent meter and stock totals; subtract overlapping evidence and reconcile the residual pool before attributing it | kWh, kg and hours as applicable | Each reading or issue with interval close | Full conversion and pre-gate inspections, setup and rework for the cohort | Operating and auxiliary equipment within the documented site perimeter | Only unique allocated readings and material issues across included jobs, with whole shared pool reconciliation | Meter calibration, job log, unit and stock reconciliation |
| cp_air_controls | block_conversion | Air release, capture and surface treatment | Emission monitoring or risk-reviewed factor calculation, material and residue record | Substance; site emission point; interval; exhaust or fugitive; source kind; activity and factor provenance if used; reported factor control basis; retained solids; captured or transferred fraction; direct measurement and units | Prefer attributable site monitoring; otherwise document the reason a matched factor or constituent balance represents the actual activity and controls. Keep captured dust and solvent outputs with their waste records | kg of each substance or residue | Per relevant source and interval | Active work and attributable controls before qualifying handoff | Documented discharge points including measured or justified fugitive releases | Restrict release to verified outdoor mass, retaining captured material and overlapping summary totals outside elementary rows | Monitoring coverage, analytical species and basis, consumable composition and fate documentation |
| cp_site_diesel | block_conversion | Direct stationary and yard diesel activity and exhaust | Fuel issue and stock, engine operation and outlet records | equipment ID and source class, actual engine rating and operation, fuel grade, blend and heating value or compatible standard basis, net issues, actual active burned fuel and use interval, returns and non-combustion loss/fate, duty or work, control state, outlet, species/fraction, measurements and factor basis | Reconcile site diesels to active duty and separate evidence of non-combustion fate. Select a stationary or matched nonroad source basis according to actual class. Match measured or applicable calculated release to final outdoor outlet and reconcile shared equipment attribution. | kg fuel and species, MJ, h or kWh as applicable | Each metered or evidenced engine interval | Attributable in-boundary site work and related stock period | In-gate site diesel equipment only | per reference flow | Fuel stock and engine logs, operating/control state and documented outlet or factor compatibility |
| cp_welding_manganese | block_conversion | Manganese in actual welding particulate | Electrode records and specific air monitoring or applicable factor | job and arc method, electrode grade and actual mass consumed, substrate and other source coverage, control and outlet, concentration or mass and conditions, fraction and reporting as Mn or identified compound, detected or unresolved status | Prefer matched substance-specific final outlet data. If using a demonstrably matching factor verify its electrode and process, activity units and controlled or uncontrolled basis. Keep actual captured Mn and overlapping PM totals in the source reconciliation. | kg of electrode and kg as Mn on applicable output basis | Each relevant welding and outlet interval | Matched attributable work before first acceptance | Actual welding source and outdoor discharge point | per reference flow | Consumable and job logs, measurement or factor documentation and matched capture and species reporting evidence |
| cp_freight_legs | custody_transport | Provider-controlled freight and direct fuel | Waybill, carrier record or direct vehicle fuel log | Custody timestamps; departure, destination and distances; mode; operator; job; loaded mass; shared payload; empty travel; fuel if directly operated; accounting basis | Reconcile each leg against signed custody events, carrier statement and actual route. For provider-operated transport record actual attributable fuel or other direct activity | km, t, t·km, kg fuel if applicable | Each leg | Only between initial material custody and accepted return | Declared transport perimeter and receiving site | Each distinct leg uses purchased freight work or provider direct activity, preserving the measured shares and empty-travel convention | Signed waybills and measured mass, route evidence, fuel logs and scope checks |
| cp_road_diesel | custody_transport | Direct provider-operated road diesel fuel and exhaust | Direct fleet logs, waybills, duty and emission records | unique leg and operator, vehicle type, model year, actual diesel grade/blend and aftertreatment, net issued and burned fuel, idle or active interval, route and load, attributable empty travel, returns and loss fate, actual emission coverage and factor basis | Join active duty, fuel and source evidence to the custody leg. Reconcile each included loaded or empty interval and sharing driver to all actual loads. Use direct monitoring or a factor from a compatible on-road vehicle and duty. Exclude purchased freight operations. | kg fuel and species, km, h or other applicable activity unit | Each leg and materially different duty interval | Initial custody through accepted return, limited to eligible provider road duty | Actual attributable road legs and documented receiving air compartment | per reference flow | Operator status and trip logs, reconciled fuel and activity and relevant engine/control and factor evidence |
| cp_gate | block_handoff | Qualifying service and accepted physical block | Work completion, signed custody receipt and scale evidence | Order and fee line; vessel and block ID; acceptance disposition and times; nonconformance clearance; scale ID and status; gross or net reading and tare basis; state; receiver; custody timestamp; erection boundary | Cross-check the positive order-specific release, verified scale ticket and signed return for the same unchanged block and record the last qualifying event | item, kg and timestamp | Each acceptance and custody attempt | Actual events before erection, including failed or deferred attempts | Named site and customer custody point | Count first qualifying distinct order and block pairs and sum accepted net mass separately | Release evidence, scale certificate, original signed custody receipt and invoice or service entry cross-reference |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_gate | block_fabrication_service; accepted_block_return | Q = count of unique first qualifying order and block pairs. Calculate net physical mass as gross less verified tare for each unchanged accepted configuration, then retain the unrounded sum separately. Require Q > 0 for a service inventory. | cp_gate; acceptance and custody joins; matched tare and gross readings | Accepted service count and independent net physical mass in kg | mdl-mpv-tender-2025 |
| calc_origin_balance | Steel origin, operational stock and all physical fates | For each owner and origin pool, opening stock and WIP plus boundary receipts and attributed inflows equal closing stock and WIP plus attributed outflows, accepted embedded metal, usable returns, rejected asset return, scrap, captured metal and released metal. Post each internal or cross-job movement to its linked event pair and cancel internal events at the combined boundary. Reconcile accepted gross material composition separately to the net weighed block, including nonmetal material retained at handoff. Show unmatched balance and measurement uncertainty. | cp_order_steel; cp_material_fates; cp_gate; metal mass by owner and origin; measured mass and coating evidence | Origin-specific and whole-block mass reconciliation with unclosed difference | mdl-mpv-tender-2025, ghg-product-standard-2011 |
| calc_common_load | Metered or stocked activities shared across blocks | Use directly measured amounts plus the unassigned shared remainder multiplied by the job share of the validated load driver over all users in the same time interval. After adding the direct portion and all allocated shares, compare their sum with the original total. | cp_site_loads; unique event keys; meter or stock total; direct observations; validated driver totals | Attributable non-overlapping activity totals | ghg-product-standard-2011 |
| calc_transport | Provider-controlled legs | For purchased carriage, sum loaded tonnes multiplied by verified carried kilometres for each eligible leg by mode. Explanations for empty travel or shared loads follow the selected freight dataset and raw evidence. A direct road leg uses net attributable fuel with a fuel-supply-only upstream dataset plus its direct exhaust. A purchased carriage leg uses its matching freight service and has no added plant or provider fuel or exhaust for the same movement. Exclude a complete transport dataset when a directly operated leg is represented by fuel and exhaust. | cp_freight_legs; loaded mass; route distance; scope and transport mode; direct activity records | Disjoint freight work and direct activity amounts | mdl-mpv-tender-2025, ghg-product-standard-2011 |
| calc_release | Direct releases and captured materials | Use site measured releases first. If quantifying a generated mass from traceable activity and a matching factor, deduct measured capture only when the factor is uncontrolled. For a solvent balance, subtract verified retained, captured and transferred substance before recording the remainder as outdoor emission, provided all other losses are reconciled. Qualify any unresolved release. | cp_air_controls; associated activity and formulation; applicable release point; factor control basis; residue or captured constituent | Outdoor amount per individual emitted substance, separated from retained or captured mass | epa-arc-emissions, epa-marine-coating-emissions, ghg-product-standard-2011 |
| calc_diesel_exhaust | Stationary/yard plant or direct custody road diesel | Reconcile each source's net supply and verified actual burned quantity. Include documented attributable non-combustion loss in fuel supply and recognize its actual fate separately. Use representative released mass or multiply covered actual activity by a compatible factor. Match fuel grade and blend, unit basis, engine class, duty or load and control. Use actual energy or work for matching stationary or nonroad factors, and actual road distance or fuel/time as applicable to the factor. Keep plant and road source events disjoint, even when one vehicle serves both. For measured gas discharge use same-basis substance concentration times matched exhaust volume or an integrated mass. For applicable material additional local pollutants, verify chemical species or particle fraction and outlet. Retain aggregate NOₓ reporting as evidence when no compatible separate NO or NO₂ mass exists. Count each measured or calculated scope once, keep fossil and evidenced biogenic carbon origins separate, and carry unsupported amounts as unknown. | cp_site_diesel; cp_road_diesel; cp_freight_legs; cp_air_controls | Distinct emissions per actual site and direct road source | epa-mobile-combustion-2023, ipcc-stationary-fuel-2006, epa-stationary-diesel-engines, epa-nonroad-diesel-moves, epa-heavy-road-diesel-moves |
| calc_welding_manganese | Welding particulate manganese as Mn | Use representative outlet mass as Mn or multiply compatible concentration as Mn by matching discharged volume and convert to kg. For a compatible factor per kg electrode consumed, multiply by actual electrode consumed, excluding unused returns and remaining stock. Match arc method, electrode grade, reported constituent and control basis. Subtract independently evidenced capture of the same constituent only from an uncontrolled estimate. Do not add total PM and its measured constituent as two full releases, or convert Mn to an asserted oxide species. | cp_welding_manganese; cp_air_controls; cp_site_loads | Outdoor particulate manganese mass as Mn, with separate capture and non-overlap documented | epa-arc-emissions |
| calc_item_basis | all inventory rows | For each exchange, total the attributable quantities for the closed cohort and divide by Q once. Preserve each raw amount and unit, allocated share and denominator. Record one service item per reference flow. | calc_gate; cp_order_steel; cp_material_fates; cp_site_loads; cp_air_controls; cp_site_diesel; cp_road_diesel; cp_freight_legs; cp_welding_manganese | Exchange quantities per reference flow | ghg-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_title_and_gate | Scope and reference | Verify the executed service line against signed title, custody events, civilian classification and the independently reproducible handoff count. Do not substitute commercial weight for scale records. | Contract and invoice or service entry, customer steel ledger, acceptance, scale and signed receipt |
| dq_balance | Physical flows and rejected or retained material | Report measured mass and derived constituent mass distinctly. Verify cut-off and follow samples backwards to origin and forwards to a single terminal route. Investigate mismatches using measured scale and source uncertainty. | Weighing and tare log, WIP movements, lot linkage, mass reconciliation and receiver evidence |
| dq_quantities | Site attribution and temporal fit | Demonstrate full gate and matched cohort coverage, absence or gap status, and complete source evidence for electricity, consumables, transport, any coating and releases. Identify measurements, calculations, estimates and unmeasured quantities and do not substitute a public process range. | Calibrated meters, contemporaneous logs, activity-factor matches, coverage statement and uncertainty rationale |
| dq_close | Dataset use limits | Keep any unassigned load, unresolved identity, unknown grade or residual route visible with materiality and coverage. Require separate review for a site condition or flow absent from the candidate. | Missing-data register, identity verification and documented site applicability decision |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | transaction and applicability | Verify an executed, independently identifiable fee service on a major structural block for a new civilian dry-cargo vessel, lot-level customer title both before and after manufacture, and a handoff earlier than vessel erection. Evidence of a merchant block or whole vessel purchase, design service, setup-only milestone, inseparable outfitting or repair fails applicability. A tender, invoice, or classification announcement alone is insufficient. | unsd-cpc3-2025, unsd-isic4-3011, mdl-mpv-tender-2025, dnv-navi-merchants-mpv |
| v_count_and_mass | accepted service and physical handoff | Reproduce a positive unique acceptance count from original conformity, correct block configuration, scale and custody records. The weighed state and accepted state must match. Repeated inspection, deferred, partially accepted, post-erection or duplicate records cannot create a second service item. Keep design-weight billing records separate. | mdl-mpv-tender-2025, ghg-product-standard-2011 |
| v_route_reconcile | material and waste destinations | Reconcile opening and closing balances, origin, transfers and associated burdens with terminal receiver records and block mass. Reject duplicate material, WIP, scrap and particulate accounting. An unexplained difference exceeding documented combined measurement uncertainty or an unresolved material route requires review. | mdl-mpv-tender-2025, ghg-product-standard-2011, epa-arc-emissions |
| v_boundary_and_coverage | inventory and use of results | Audit matched cohort, interval assignment, single normalization, disjoint meters and transport modules, coating scope, individual air and waste records and remaining gaps. Retain performed and skipped checks with reasons. Missing title or gate evidence invalidates applicability; unresolved material attribution or measurement renders inventory completeness inconclusive. | ghg-product-standard-2011, mdl-mpv-tender-2025, epa-marine-coating-emissions |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Measured gate-to-gate foreground inventory for separately identifiable outsourced block fabrication. |
| downstream_use | Pair the service item with the corresponding customer-owned physical block and the owner-provided upstream inputs in a matching block or vessel model. Preserve stage boundaries and avoid overlapping erection or steel inventories. |
| allowed_use | Retrospective environmental inventory for the same new civilian dry-cargo vessel scope, service boundary, custody arrangement and actual block class and configuration. |
| excluded_use | Whole vessel footprint or performance claim, certification, site design, vessel engineering, repair or conversion, commercial benchmarking over differing block scopes, generalized or unmeasured quantities. |
| required_metadata | Order and vessel-use qualifiers, declared block role and comparability class, gate and retained state, period and site, traceable count and net physical mass, inventory origin and ownership, reconciliation, allocation, inclusion or exclusion evidence, missing data and documentation of treatment destinations. |
| required_quality_disclosure | Report site and period coverage, mass and calibration uncertainty, residual closure and receiver evidence, factor applicability and coverage, unresolved inventory identities, and the measured, calculated, estimated or missing status. The public procurement example supplies scope evidence. Site quantities and uncertainty must be produced for the actual block order. |
| update_trigger | Change in transfer or accepted configuration, ownership, site, contracted gate, coating or freight inclusion, exchanges or materiality of unresolved balance. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 484](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Primary classification evidence for input and output ownership and manufacturing fee in Division 88 and its ship building services subclass. The separate transport-equipment repair notes explain why existing-vessel repair is outside the route. |
| unsd-cpc3-white-cover-2026 | official_guidance | [UN Statistics Division, CPC Version 3.0, pre-edited white-cover edition, October 2026, printed pp. 803–804 and 817](https://unsdsna.azure-api.net/files/pages/cpc/CPC3_Ver3_Draft_Publication_2026-10-23_for_Website.pdf) | Corroborates the frozen edition’s Division 88 and ship building service boundary. |
| unsd-isic4-3011 | official_guidance | [UN Statistics Division, ISIC Rev. 4 class 3011](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/3011) | Activity scope including ship sections and major hull assemblies; excludes ordinary independent component manufacture, specialized repair and interior installation. |
| unsd-cpc3-vessel-design | official_guidance | [UN Statistics Division, CPC 3.0 subclass 83322](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/83322) | Separate engineering services to design marine vessels. |
| unsd-cpc3-cargo-vessel | official_guidance | [UN Statistics Division, CPC 3.0 subclass 49314](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/49314) | Goods classification for qualifying complete cargo vessels. |
| mdl-mpv-tender-2025 | literature | [Mazagon Dock Shipbuilders, 8000001306, 19 May 2025, terms §§14–17 and 37 and annexes A and O](https://mazagondock.in/app/writereaddata/tenders/629358520202515440PMTenderEnquiry-8000001306.pdf) | Commercial solicitation, including completed-service payment, design-weight pricing, material issued for return and loss reconciliation. Annex A §§1–2, 4(a–c), 8.3 and 15–16 establish project, principal plate and profile custody, balance returns and accepted service evidence. |
| dnv-navi-merchants-mpv | literature | [DNV, DNV to class MPV newbuilds at Mazagon Dock Shipbuilders](https://www.dnv.com/article/dnv-to-class-mpv-newbuilds-at-mazagon-dock-shipbuilders/) | Independent project corroboration of civilian shipowner and multipurpose newbuilds. |
| mdl-navi-merchants-cargo-2024 | literature | [Mazagon Dock Shipbuilders, Navi Merchants multipurpose cargo vessel project, 24 September 2024](https://mazagondock.in/images/pdf/PRESS%20RELEASE%20OF%20PLATE%20CUTTING%20CEREMONY_24092024.pdf) | Confirms dry-cargo vessel function and actual civilian vessel program, distinct from the proposed fabrication service package. |
| ghg-product-standard-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–10, 2011](https://ghgprotocol.org/product-standard) | General inventory boundary, primary activity data, attributable allocation and uncertainty principles. This gate-to-gate PCR applies these principles without claiming whole-life standard conformance. |
| epa-arc-emissions | official_guidance | [US EPA, AP-42, section 12.19 Electric Arc Welding](https://www.epa.gov/sites/default/files/2020-11/documents/c12s19.pdf) | §12.19.2 and Tables 12.19-1 and 12.19-2 classify fume and Mn by arc process and mass of electrode consumed. Use actual control and a chemically compatible reporting basis. |
| epa-mobile-combustion-2023 | official_guidance | [US EPA, Direct Emissions from Mobile Combustion Sources, December 2023](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf), biofuels and CO₂, CH₄ and N₂O methods | Fuel carbon origin and on-road versus non-road activity bases. The actual fuel burned and verified duty determine applicability. |
| ipcc-stationary-fuel-2006 | official_guidance | [IPCC 2006 Guidelines, Volume 2, Chapter 2, Stationary Combustion](https://archive.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf), §2.3.1, Equations 2.1 and 2.3 | Stationary combustion greenhouse gases use actual fuel burned and compatible fuel and technology factors. |
| epa-stationary-diesel-engines | official_guidance | [US EPA AP-42, Chapter 3, Stationary Internal Combustion Sources](https://www.epa.gov/air-emissions-factors-and-quantification/ap-42-fifth-edition-volume-i-chapter-3-stationary-0), §§3.3–3.4 | Conditional combustion and local pollutants for applicable stationary diesel engines and size classes. |
| epa-nonroad-diesel-moves | official_guidance | [US EPA, MOVES3.0.2 Nonroad Compression-Ignition Engine Exhaust and Crankcase Emission Factors](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | Nonroad diesel local exhaust source classes and controls. Keep actual exhaust distinct from crankcase and road vehicles. |
| epa-heavy-road-diesel-moves | official_guidance | [US EPA, MOVES6 Heavy-Duty Onroad Exhaust Emission Rates, EPA-420-R-26-007](https://www.epa.gov/system/files/documents/2026-09/420r26007.pdf), start, idling and running exhaust | On-road diesel source and duty distinctions, pollutant and particle basis. No fleet default or complete freight dataset is adopted. |
| epa-marine-coating-emissions | official_guidance | [US EPA, Shipbuilding and Ship Repair Surface Coating Emission Standards](https://www.epa.gov/stationary-sources-air-pollution/shipbuilding-and-ship-repair-surface-coating-national-emission) | Identifies relevant solvent constituents for confirmed integral coating only. Regulatory emission limits are outside the inventory’s quantity basis. |
