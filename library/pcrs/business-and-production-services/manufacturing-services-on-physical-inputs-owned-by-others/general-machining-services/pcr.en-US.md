---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.general-machining-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Job-shop milling of customer-owned aluminum blanks

## 1. Scope and Applicability

Use this PCR for a separately paid order at a fixed job shop to mill new, uncoated aluminum-alloy blanks already owned and supplied by the customer. The deliverable is the documented milling stage through first dimensional acceptance of an intermediate that remains customer property and awaits further assembly or finishing. The commercial fee, order scope, input and intermediate title, custody and actual disposition must be verified on the study's own executed order and site records. The downstream application's classification does not assign the classification of this service. [unsd-cpc3-2025; unsd-isic4-2592]

EZ Engineering reports existing subcontracted overflow work and describes quotations, customer-supplied stock, first articles and returning parts for inspection. Masters Hand offers milling with customer stock and lists aluminum, and Total Manufacturing offers machining-only projects with customer-supplied material. Hamilton's published terms §17 expressly retain customer title to its furnished materials and provide for paid machining work. ISM distinguishes pure job machining of customer-supplied items from sale and expressly addresses billing, acceptance and chip title. These sources support commercial availability and the contractual model. A qualifying study still needs records for its specific fee, continuous title and first acceptance. [ez-overflow-machining; masters-hand-services; total-machining-capabilities; hamilton-cnc-terms-2023; ism-job-machining-terms]

CPC 3.0 lists general machining services on p. 481, with the ownership and fee rule in Division 88 on p. 473. ISIC Rev. 4 class 2592 expressly includes milling of metalwork. This PCR covers a narrower subset of general machining. It excludes separately commissioned turning, grinding or other machining routes, metal treatment or coating, primary metal conversion, forging and casting, repair of used parts, separately commissioned engineering design, manufacture of finished gears or dedicated machines, weapons and weapons parts, assembly, and own-account manufacture or sale of finished goods. [unsd-cpc3-2025; unsd-isic4-2592]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.general-machining-services |
| classification_refs | CPC 3.0 General machining services, narrower. See the manifest and canonical mapping for the acceptance decision. |
| covered_products | Separately paid job-shop milling of a new, uncoated, customer-owned aluminum blank through its first dimensional acceptance as a customer-owned intermediate. |
| excluded_products | Other standalone machining routes, coating and metal treatment, primary metal conversion, forging or casting, repair, engineering design services, manufacture of finished gears or dedicated machinery, weapons and weapons parts, assembly, and sales of goods. |
| representative_product | One documented milling stage on a traceable new aluminum-alloy blank intended for later assembly or finishing. |
| production_route | Fixed-shop intake and custody, job-attributable milling and handling, dimensional inspection and first conforming release. |
| market_state | Completed fee service and an intermediate released back to the owner's control for downstream work. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the contracted milling stage on the customer's aluminum blank through first conforming release. |
| How much | One completed service for one distinct intermediate first accepted to the order. |
| How well | Match the same blank and intermediate to the specified stage, job, revision and lot. Retain actual pre- and post-stage dimensional measurements, the controlling inspection record, conformity status, authorization and receipt or handoff reference. Measurements serve as audit evidence of the performed service. |
| How long or cycle | From documented custody intake through first conforming shop release, including attributable setup, failed attempts, rework, inspection and handling before the gate. Closing evidence may be received later and must point to that release. |
| reference_flow_link | milling_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Job-shop milling service for a first-accepted aluminum intermediate |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | site and measured period with cohort key; executed milling order and distinct fee; owner and custody through return; blank lot and declared alloy; new uncoated state and geometry family; job and revision; paired actual dimensions and net masses with measurement state; inspection and first acceptance with gate release; quantities of unsuccessful and reworked attempts and returned and outstanding pieces; utility and fixture and outlet coverage |

The service count represents work delivered for one accepted intermediate. Record the physical intermediate as a linked customer-material movement with its own measured mass. A compatible native product flow for the service remains unresolved.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_item | milling_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each qualifying piece once using its first documented positive dimensional acceptance and release to the owner's control. A signed lot release may qualify covered pieces only when the inspection plan and trace keys establish their inclusion. Contractual acceptance by lapse of time alone cannot establish a positive dimensional clearance. Count a first article only if it is released as an eligible intermediate. Billed, planned, dispatched, held and rejected counts are separate. |
| paired_dimensions | matched blank and released intermediate | Length as recorded | mm or auditable recorded length unit | Match actual intake and release measurements to the same reference features where comparable. Record inspection revision, measurement units, key, coverage, instrument identity and disposition. Keep observed dimensions for audit of identity, geometry family and first release. |
| net_metal | input, intermediate, solid residuals and stock | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use calibrated measured net masses after subtracting observed tare. Keep actual surface condition and separate coolant or other adhering matter using defensible evidence. Record wet chip mass and measured or supported net alloy fraction separately. Declare the residual uncertainty of comparable metal-basis values. |
| electricity_units | grid_power | Energy `f6811440-ee37-11de-8a39-0800200c9a66` | kWh, MJ | Use actual in-scope electrical readings. If measured power is integrated, retain interval coverage and elapsed time. Convert 1 kWh to 3.6 MJ once when needed. Verify the equipment, fixture and meter boundary against the actual job. Before binding `grid_power` to a native exchange, verify the selected flow’s declared property slot and document that the native unit and amount basis preserve the attributable metered electricity. Retain the native property identity and leave the binding unresolved until compatibility is verified. [doe-energy-uses; doe-energy-intensity] |
| same_cohort | all inventory rows | Declared row property | declared row unit | Divide each attributable cohort exchange by its positive count Q of first-accepted units once. Report separately by site, job and revision, alloy designation and geometry family. Preserve cohort raw masses, counts and source intervals. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | New uncoated aluminum-alloy blank at fixed-shop custody intake, with customer title, identified lot, confirmed incoming geometry and state and a separately paid milling stage. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | General dimensional machining service for an intermediate. Later product identity and the end-use of the accepted item are outside this service classification. |
| recursive_input_rule | Treat customer blank production as an upstream owner-material stage. Keep WIP movements, in-shop fluid circulation and attributable correction within this service. Trace uniquely linked carry-in from this same stage without repeating its burdens. |
| upstream_dataset_requirement | In the owner's product model, link actual blank production, inbound logistics, attributable losses and the purchased milling service once. Supply burdens of purchased utilities and consumed materials and external treatment belong to their identified linked datasets. |
| disclosure | Declare site, ownership and fee, intake and release, job, revision, lot, alloy and geometry, trace and sampling coverage, fixtures, meter and stock boundaries, held and failed work, and actual residual destinations. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_title | order, customer property and handback | Match the executed service order and fee evidence to the lot receipt, intermediate and first authorized release. Establish customer ownership of the blank and the intermediate throughout. Identify the residual's actual owner separately when chips or rejected items are retained, returned or transferred. | unsd-cpc3-2025; hamilton-cnc-terms-2023; ism-job-machining-terms |
| b_stage | shop_milling | Include receipt, attributable setup and fixturing, milling, pre-release handling and cleaning, inspection, rework and onsite controls, where documented as part of the same milling stage. End at first conforming release to the owner's control, including owner-authorized shop release later corroborated by a linked receipt. Exclude earlier blank manufacture, independent processing and freight or further work beyond the declared site gate. Record in-gate handling and fixture use from actual events. | unsd-cpc3-2025; unsd-isic4-2592; ez-overflow-machining; epa-metal-products-2003 |
| b_rejects | failed attempts and open job work | Retain all attributable pre-release attempts and terminal rejects in the event history. Trace any later acceptance of the same reworked item back to the earlier work and count the item once. Carry unresolved WIP and its burdens by lot and job until disposition. | ism-job-machining-terms; jrc-ilcd-2010 |
| b_outlets | milling residuals, water and air | Separate internal circulation, held residuals, in-site capture, offsite transfers and direct environmental releases. Assign each actual destination from site evidence. For air, distinguish recirculated or captured mist, vented emissions and substantiated fugitive releases. For liquids, distinguish returned or recirculated fluid, offsite waste, sewer transfer and direct outfall. Record conditional exchanges only with identified material or substance, route and evidence. | epa-metal-products-2003; niosh-mwf-1998 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| shop_milling | Fixed-shop milling and first acceptance | required | One fixed shop and a traceable job and revision cohort with custody, work, acceptance and outlet records by lot, alloy and geometry family. | foreground | milling_service |

### Process: Fixed-shop milling and first acceptance (`shop_milling`)

Use records for all attributable exchanges of the same closed acceptance cohort. Add actual exchanges individually by concrete substance or commodity, including consumed tooling, other actual fluid inputs and additional evidenced outlet streams. Track returnable and reused fixtures and in-site circulating material in their ledgers. Count each attributable auxiliary electrical load once within its verified meter boundary.

#### Inputs

##### Product flows

###### Customer-owned uncoated aluminum-alloy blank (`blank_in`)

Use traceable incoming net mass with the lot, alloy and new uncoated condition. Carry qualified opening WIP in the custody ledger with its prior burden once.

- Selected flow: Customer-owned uncoated aluminum-alloy blank
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: hamilton-cnc-terms-2023

###### Purchased grid electricity (`grid_power`)

Use attributable measured job, fixture-related and supporting loads. Include on-site extraction, fluid circulation and compressed-air electricity where used, with verified meter coverage and without overlapping totals.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable cohort amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: doe-energy-uses; doe-energy-intensity

###### Water-miscible cutting-fluid concentrate (`fluid_concentrate`)

If used, record the attributable as-supplied mass of the identified purchased formulation from issues, stock and reuse records. Track recirculated fluid within the boundary.

- Selected flow: Water-miscible cutting-fluid concentrate
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-metal-products-2003; niosh-mwf-1998

###### Tap water (`tap_water`)

If tap water is supplied to the declared stage, use attributable measured volume. Retain the supply point and supported allocation, and exclude internal circulation from the intake.

- Selected flow: Tap water `3a8411b6-e476-4f98-9d77-0d492661a07f`
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_supplies`
- Sources: epa-metal-products-2003

#### Outputs

##### Product flows

###### Job-shop milling service for a first-accepted aluminum intermediate (`milling_service`)

The service output represents one eligible intermediate at first documented conforming release. This row carries the completed service count. The physical intermediate is an independently measured custody movement.

- Selected flow: Job-shop milling service for a first-accepted aluminum intermediate
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; ez-overflow-machining

###### First-accepted uncoated milled aluminum-alloy intermediate (`intermediate_return`)

Record separately measured net aluminum-alloy mass for accepted customer-owned pieces returned or released to the owner's control.

- Selected flow: First-accepted uncoated milled aluminum-alloy intermediate
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: hamilton-cnc-terms-2023; ez-overflow-machining

###### Unused uncoated aluminum-alloy blank returned to owner (`unused_return`)

Record measured net mass of identifiable unused stock returned as customer material. Record evidence of unused disposition and its lot.

- Selected flow: Unused uncoated aluminum-alloy blank returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ism-job-machining-terms

###### Nonconforming milled aluminum-alloy intermediate returned to owner (`reject_return`)

Record net mass for rejected pieces returned to the owner as retained property for disposition. When a piece goes to waste treatment, use the appropriate waste outlet instead of this custody-return row.

- Selected flow: Nonconforming milled aluminum-alloy intermediate returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ism-job-machining-terms

##### Waste flows

###### Waste aluminum-alloy milling chips (`chips_waste`)

For chips transferred as waste, retain measured net transfer mass in the condition handed over and its supported alloy component for reconciliation. Trace lot, owner, processor and route. Internal holdings belong in the stock ledger. Report any independently evidenced product or owner custody outlet with its actual identity and without duplicate waste mass.

- Selected flow: Waste aluminum-alloy milling chips
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ism-job-machining-terms; epa-metal-products-2003

###### Discarded aluminum-alloy workpiece (`reject_scrap`)

When disposition records establish a final discard, record separately weighed aluminum workpiece mass, owner authorization and receipt at the actual destination. Include the burden of the attributable rejected attempt.

- Selected flow: Discarded aluminum-alloy workpiece
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ism-job-machining-terms

###### Spent cutting fluid (`spent_fluid`)

Use for attributable spent fluid from wet CNC milling physically sent offsite for treatment as this waste. Keep quantity in transfer condition. Trace fluid retained for internal recirculation separately.

- Selected flow: Spent cutting fluid `62b6a738-fb6a-4570-a95a-9255ec0dcb2b`
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_outlets`
- Sources: epa-metal-products-2003

###### Oily machining wastewater transferred for treatment (`oily_water_transfer`)

Use when a distinct oily aqueous stream leaves for external treatment, including documented sewer transfer if used. Keep actual volume and recipient evidence. A direct environmental outlet requires separate substance-specific release records.

- Selected flow: Oily machining wastewater transferred for treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-metal-products-2003

###### Discarded cutting-fluid mist condensate (`captured_mist_residue`)

Record when captured mist condensate is managed as a distinct waste outlet. When drained to an already recorded waste stream or returned to service, enter the capture as an internal movement only. Keep observed fate and net transfer mass.

- Selected flow: Discarded cutting-fluid mist condensate
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: niosh-mwf-1998; epa-metal-products-2003

##### Elementary flows

###### Aluminum particulates emitted to outdoor air (`aluminum_air`)

Use only for site-attributable aluminum mass actually released to outdoor air, measured or supported for the evidenced compartment. Record ventilated outlet or fugitive route separately, distinct from captured dust and indoor exposure data.

- Selected flow: Aluminum particulates emitted to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: niosh-mwf-1998

###### Mineral oil aerosol emitted to outdoor air (`mineral_oil_air`)

Record only if the actual fluid contains mineral oil and outdoor release of this constituent is demonstrated with attributable mass. Separate captured mist, other reported substances and workplace exposure measurements.

- Selected flow: Mineral oil aerosol emitted to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: niosh-mwf-1998

###### Aluminum directly released to freshwater (`aluminum_freshwater`)

Use for aluminum in a documented direct discharge to freshwater only. Match quantified aluminum concentrations and compatible discharge volumes to site, outlet and period. Retain other receiving compartments separately with their applicable identities.

- Selected flow: aluminium `fe0acd60-3ddc-11dd-a732-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_outlets`
- Sources: epa-metal-products-2003

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | shop_milling | Use subdivision and direct records first. Charge identifiable setup, idle, fixture use, trial, failed and reworked effort to the jobs that caused it. Keep each site's job, revision, alloy and geometry families separate. Move open WIP with its burden once to the eventual cohort. Retain terminal rejects and their burdens in a positive cohort when causally attributable to the job. Hold standalone failed jobs at zero delivered service and disclose their burdens and treatment separately. Include a failed job's burden in a positive job only where a documented causal link makes it part of that job's attempt history. | doe-energy-intensity; jrc-ilcd-2010 |
| a_shared | metered support, fixtures and supplies | Match fixture use by fixture, equipment, job and dated use log. Record consumed fixture materials from actual issues and attribute any modeled shared fixture burden using verified use over the supported life. For each shared meter or stock interval identify all served jobs and use a justified physical driver, such as measured job operating duration with representative observed loads, or validated consumption records. Reconcile direct and shared amounts and report idle, unmatched quantities and uncertainty. Use no tariff, fee or part count as a substitute for measured or justified attribution. | doe-energy-uses; doe-energy-intensity; jrc-ilcd-2010 |
| a_owner_material | customer blank and intermediate | Treat the blank, accepted intermediate and authorized material returns as physical custody. Separately identify processor-bought consumables and the milling service. Count the owner's upstream blank and associated material losses once in the combined product model. | unsd-cpc3-2025; hamilton-cnc-terms-2023; jrc-ilcd-2010 |
| a_residual | aluminum chips and rejects | Classify each measured outlet using the documented recipient and management route. Link waste treatment where a waste is transferred, even when materials may later be recovered. Review multifunctionality only for demonstrably useful output with evidence of specifications, recipient and actual use. Apply the study method's documented hierarchy and avoid automatic substitution or recycling credits from a shipment, sale price or transfer receipt. | ism-job-machining-terms; epa-metal-products-2003; jrc-ilcd-2010 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Maintain these site evidence ledgers and their source records independently of native exchange identity. Join the ledgers by site, job, revision, lot, item or segregated sublot, event and the applicable time interval.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | shop_milling | commercial fee and material custody | executed order, invoice and trace ledger | order and invoice keys, machining fee and billing basis, owner and site, exact service stage, custody receipts and releases, allotments, job and revision, lot, alloy designation, incoming condition, geometry family, parts or segregated sublots, time and disposition | Join executed order and fee records to customer material issue, shop receipt and custody return records. Confirm continuing ownership and distinguish any separate stock or accessory line | item, currency as billed | Each order, billing event and custody movement | Intake to authorized release and billing closure | Fixed shop and linked owner custody records | Preserve unique custody keys and their status. Keep commercial quantity outside the inventory denominator | Executed terms, invoice or payment evidence, material certificate and signed trace records |
| cp_acceptance | shop_milling | paired dimensions and first accepted count | inspection and disposition ledger | item or sublot keys, observed incoming and released dimensions and units, reference feature keys, instrument and calibration, revision, sample coverage, attempt and rework history, acceptance and gate event, approval and handoff reference | Match actual measurements and the inspection plan to the same lot and piece or physically segregated sublot. Trace each counted piece to a positive authorized release | item, mm or recorded length unit | Each intake inspection, attempt and disposition | Covered cohort through first documented release, with linked earlier attempts and receipt corroboration | Receiving, inspection and release at the fixed shop | Count each accepted key once. Keep held, failed, reworked, unused and dispatched records as distinct states | Paired dimensional evidence, gauge checks, signed clearance and custody disposition |
| cp_metal | shop_milling | alloy mass and WIP closure | weigh, stock and residue records | item and lot keys, alloy, gross mass, tare and measurement condition, input, accepted, unused and rejected states, wet chip mass, alloy fraction, captured-metal mass, stock movements, calibration and uncertainty | Use traceable calibrated net weighing by lot at intake and disposition. Document attribution and alloy content for fluid-bearing chips, captured material and any measured release | kg, kg/kg for composition | Each lot movement, residue event and stock close | Opening through closing inventories and matched dispositions | Blank custody, WIP and residual holding areas at the shop | Reconcile amounts separately by lot and alloy on comparable metal basis. Keep internal movements from adding external mass | Scale and tare tickets, sample or assay basis, event ledger, stock verification and closure record |
| cp_power_fixture | shop_milling | electricity and fixtures | equipment event log, meter and fixture ledger | machine and fixture keys, setup, run, standby, attempted work and inspection intervals, meter branch, timestamped readings or measured load, shared-user events, fixture issue, return, service history and consumed quantity | Match time-aligned metering and equipment or fixture records to jobs, branch hierarchy and support equipment. Identify direct loads before sharing any aggregate reading | kWh, MJ, kW and h, kg and item for fixture records | Each fixture event and matched meter interval | Site job windows, including allocated standby, failed attempts, carry-in and shared users | Job equipment, fixture custody and measured support boundaries | Reconcile direct, shared, idle and unmatched energy to unduplicated source totals. Attribute consumed fixtures from actual records and report unresolved shares | Meter map and checks, time synchronization, job logs, fixture records and shared-driver evidence |
| cp_supplies | shop_milling | cutting fluid and other attributable inputs | purchase, issue and fluid stock ledger | formulation and supplier, batch, as-supplied mass, metered water, separately recorded consumables, effective stock changes, users and documented reuse | Match measured issues and returns to stock differences, jobs and measurement basis. Use supported shared-stock attribution. Calculate attributable net external additions and actual losses once, keeping circulation in the ledger | kg or m3 as recorded | Each issue, return, replenishment or stock close | Cohort intervals and all users of shared fluid stock | Site supply, machine and shared fluid circuits | per reference flow | Stock, invoices, equipment records and measured issue or stock evidence |
| cp_outlets | shop_milling | chips, other residuals and release pathways | transfer, treatment and outlet records | stream, owner, physical state, net weight, containment, recipient, documented fate, source or outfall, receiving compartment, concentration, flow, duration, detection limits, and separate capture or fugitive coverage | Match chip, reject and liquid movements to receiver records. Link constituent-specific air or water measurements to the actual outlet and covered time. Document recirculation, capture and verified absence separately. Assign each stream once and report detection limits, coverage and uncertainty | kg, m3, concentration in recorded units and h | Each transfer, monitoring period and stock close | Matched cohort and measurement intervals with supported attribution | Site residual handling, air sources and water outlets | per reference flow | Weigh and receiver tickets, outlet map, inspections or monitoring, composition, control and treatment evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_reference | milling_service | Q is the count of distinct positively released pieces in the closed eligible cohort. Require Q greater than zero and retain the first accepted release per piece. The reference service is 1 item. | cp_order; cp_acceptance | Accepted key list, positive Q and one service reference | unsd-cpc3-2025; ez-overflow-machining; ism-job-machining-terms |
| c_metal | lot alloy reconciliation | On a comparable metal basis add net receipts and opening unused stock, WIP and held residues. Subtract accepted and other returned masses, external solid and liquid residuals on the same basis, attributable direct metal releases and closing unused stock, WIP and held residues. Use a separate aluminum component balance for constituent-only data unless a supported conversion to the same alloy basis is available. Include each physical disposition once and report the unexplained difference with uncertainty. For fluid-bearing streams convert to net alloy component only from measured or justified composition of the same stream. A paired blank-minus-intermediate difference is a check on loss, not a chip volume, fluid or emission measurement. | cp_order; cp_acceptance; cp_metal; cp_outlets | Lot-level reconciliation with measured masses, actual fates, measured state and uncertainty | hamilton-cnc-terms-2023; ism-job-machining-terms; epa-metal-products-2003 |
| c_share | shared site energy and materials | Use directly matched amounts plus each unduplicated shared interval total times the cohort's evidenced physical driver share of all applicable users. Confirm interval and driver boundaries, preserve job-related losses, and reconcile the attributed, idle and unmatched amounts to source totals. | cp_power_fixture; cp_supplies; cp_order | Attributable energy, fixture and supply amounts with residual checks | doe-energy-uses; doe-energy-intensity; jrc-ilcd-2010 |
| c_release | direct environmental release | For each supported substance and outlet sum measured mass or compatible concentration times matched discharged volume. Record units and interval coverage, distinguish captured and released material, and quantify fugitive releases only with a supported site method. Report unresolved pathways and detection-limit handling explicitly. | cp_outlets; cp_power_fixture; cp_metal | Attributable direct substance mass by compartment, method and coverage | epa-metal-products-2003; niosh-mwf-1998 |
| c_normalize | all inventory rows | Divide each matched attributable numerator by the same positive Q once. The normalized service is one item and physical custody exchanges retain their measured units per reference flow. Keep each job, revision, alloy and geometry family visible. | cp_order; cp_acceptance; cp_metal; cp_power_fixture; cp_supplies; cp_outlets | Per-reference inventory with auditable matched raw quantities | jrc-ilcd-2010; doe-energy-intensity |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_route | fee, custody and dimensional acceptance | Verify the separate fee, retained title and the eligible intermediate. Preserve actual dimensional evidence and join it to the first conforming release for every counted item or evidenced lot. | Executed order and billing evidence, custody ledger, measurement records, signed release and recipient record |
| dq_metal | metal mass and cohort | Reconcile measured input, WIP, accepted and other outputs, chip and other loss by compatible material basis. Retain raw weights and actual tare, wet chip and supported net alloy component, rejected and reworked histories, and uncertainty. | Traceable weigh and stock records, coverage and composition evidence, release and disposition identifiers |
| dq_power | job, electricity and fixture attribution | Demonstrate time-aligned attribution of actual metered energy and fixture use. Reconcile the meter hierarchy and shared allocation, and disclose unmatched coverage and sensitivity. | Meter and equipment mapping, meter checks, dated fixture and job logs, shared-user and stock records |
| dq_outlets | removal, treatment and environmental releases | Verify actual outlet identity, transfer destination, treatment and air or water monitoring boundary. Identify evidenced absence, measured, below detection, supported estimate or unresolved pathways separately. | Recipient or treatment evidence, transfer tickets, source map, monitoring data, detection limits and method coverage |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_applicability | scope and ownership | Require an executed machining-only order with fee evidence and continuous customer title. Verify the traceable new uncoated blank and the first acceptance of an intermediate. Reject unseparated assembly, coating, repair, finished gear or equipment manufacture and sales. | unsd-cpc3-2025; unsd-isic4-2592; hamilton-cnc-terms-2023; ism-job-machining-terms |
| v_reference | milling_service | Confirm one service output of 1 item based on a positive Q of unique first-accepted pieces with demonstrated revision, actual dimensional evidence and release. Reject payment counts, replacements as duplicate claims, and unresolved holds from the count. Verify shared lot clearance covers each piece claimed. | ez-overflow-machining; ism-job-machining-terms |
| v_mass | custody and alloy balance | Reconcile keyed counts and measured comparable net masses by alloy and stage. Verify failed and reworked histories and carryover. Investigate consequential unexplained differences and preserve actual condition, tare, recovery and uncertainty. | hamilton-cnc-terms-2023; epa-metal-products-2003 |
| v_attribution | electricity, fixtures and shared amounts | Match job and fixture evidence to equipment and the measurement boundary. Verify source intervals and all used denominators, reconcile shared and direct amounts without overlap, and preserve burdens of failed and reworked attempts. Require evidence for any material stock attribution. | doe-energy-uses; doe-energy-intensity; jrc-ilcd-2010 |
| v_fate | site outlets and reuse | Verify the actual metal, liquid and air fates, supported quantities and their trace to the cohort. Require destination and measurement coverage and distinguish offsite transfers from elementary releases. Treat consequential undocumented releases as incomplete. Reject unsupported recovery credits. | ism-job-machining-terms; epa-metal-products-2003; niosh-mwf-1998; jrc-ilcd-2010 |
| v_identity | native exchange linkage and comparability | Verify native exchange identity, field and property compatibility before native package reuse. Comparisons require equivalent service stage, gate, acceptance coverage, alloy and geometry, loss accounting, and measured allocation and outlets. | jrc-ilcd-2010 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Reuse as the job-shop milling stage of an owner's product model. Link the actual customer blank and associated losses, later stages and external treatment once according to study boundaries. |
| allowed_use | An evidenced applicability match of the paid milling stage, fixed shop, new uncoated blank, declared job and revision, alloy and geometry family, item basis, gate, attribution and residual fates. |
| excluded_use | Full aluminum or finished-product inventory, final use performance, unrelated machining routes, consolidated mixed-alloy or mixed-geometry intensity, or proxy for an unresolved meter, site or outlet. |
| required_metadata | Reference qualifiers, trace keys, site and date, job, revision and geometry family, lot and alloy, acceptance and measurement coverage, actual inventories and allocation, stock and outlets, uncertainty, linked upstream and treatment records. |
| required_quality_disclosure | Disclose unresolved identities, unsupported pathways and significant residuals, monitoring and fixture and energy attribution coverage, and any separately reported failed jobs. The cited commercial and technical sources establish no representative consumption, loss, emission or yield range on this matched accepted-item basis. Obtain study-specific values from primary records. |
| update_trigger | Change to fee or title, incoming condition, job or revision, alloy or geometry family, first acceptance gate, equipment or fixture use, meter attribution, fluid handling or residual outlet. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473, 481 and 483](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 ownership and fee, general machining and neighboring categories including finished gear manufacturing services. |
| unsd-isic4-2592 | official_guidance | [UNSD ISIC Rev. 4 class 2592](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2592) | Corroborates milling as a metal-machining activity, distinct within the class from surface treatment. |
| ez-overflow-machining | extension_guidance | [EZ Engineering, CNC Machining Overflow Services](https://ez-engineering.com/overflow-machining/) | Existing overflow work, quotations, preference for customer material, first article and return for inspection. |
| masters-hand-services | extension_guidance | [Masters Hand, Precision Machining Services](https://mastershandmfg.com/services) | Independent offerings of customer-stock machining, milling and aluminum capability. |
| total-machining-capabilities | extension_guidance | [Total Manufacturing, Capabilities](https://www.totalmfg.com/capabilities) | Independent offering of separately scoped machining-only projects with customer stock. |
| hamilton-cnc-terms-2023 | handbook | [Hamilton CNC Solutions, General Terms and Conditions, July 2023, §17](https://assets-web.hamiltoncompany.com/About-Us/Terms-and-Conditions/General-Terms-and-Conditions-of-Sale-for-Hamilton-CNC-Solutions-2023.07.pdf?v=1689301439) | Paid work on supplied material, machining losses and continuing customer ownership of furnished materials. |
| ism-job-machining-terms | handbook | [ISM Zerspanung, Terms and Conditions, customer-supplied materials and job-machining clauses](https://www.ism-zerspanung.de/en/terms) | Pure job machining on customer materials, invoicing and acceptance, and conditional legal ownership of chips. |
| epa-metal-products-2003 | official_guidance | [US EPA, Development Document for the Final Metal Products and Machinery Effluent Guidelines, 2003, §4, pp. 4-19 to 4-20 and §5](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1009WH6.TXT) | Evidence for machining chips, fluid inputs and oily or waterborne waste pathways. Quantities and treatment routes depend on the site. |
| niosh-mwf-1998 | official_guidance | [NIOSH, What You Need to Know About Occupational Exposure to Metalworking Fluids, 1998](https://stacks.cdc.gov/view/cdc/5175) | Mist generation, containment and extraction evidence categories. Worker exposure data are different from site-release mass. |
| doe-energy-uses | official_guidance | [US DOE, eGuide Step 2.5, Identify Significant Energy Uses](https://www1.eere.energy.gov/manufacturing/eguide/foundational_step_2_5.html) | Meter boundaries, equipment submetering and attributable unit-process energy. |
| doe-energy-intensity | official_guidance | [US DOE, Energy Intensity Baselining and Tracking Guidance, 2016](https://www.energy.gov/sites/prod/files/2016/02/f29/Energy%20Intensity%20Baselining%20and%20Tracking%20Guidance.pdf) | Separating different production loads and compatible energy and delivered-output periods. |
| jrc-ilcd-2010 | official_guidance | [European Commission JRC, ILCD Handbook, Detailed Guidance, 2010](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf) | Unit-process LCI, subdivision, allocation, evidence quality and treatment of recoverable output. |
