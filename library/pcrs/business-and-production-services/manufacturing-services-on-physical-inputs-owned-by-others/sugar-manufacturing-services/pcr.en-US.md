---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.sugar-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll refining of customer-owned raw cane sugar into bulk white crystalline sugar

## 1. Scope and Applicability

This PCR covers a fee-based service at one stand-alone cane-sugar refinery. The operator takes custody of identifiable lots of one declared raw cane sugar grade, refines them, and records the first accepted pre-dispatch release of one declared grade of bulk, unflavoured and uncoloured refined white crystalline cane sugar. The customer retains title to the incoming raw sugar and accepted refined sugar. A customer-agreed release record must join the incoming lot, refining campaign, quality decision, net accepted kilograms and customer's custody account. Separate customer custody from operator-owned stock, even when infrastructure is shared. [unsd-cpc3-notes-2025; vmc-interim-2022; codex-cxs-212-1999]

The route uses affination and remelting, phosphatation with flotation and liquor filtration, granular activated carbon decolourisation, evaporation, vacuum crystallisation, centrifugation, drying, cooling and bulk release. It uses purchased steam and electricity and transfers refinery wastewater to an external treatment system. This is a specified combination of refinery operations described by EPA. The Victorias Milling disclosure establishes a commercial toll service for raw sugar already milled elsewhere. The disclosure supplies evidence of the service arrangement only. [us-epa-ap42-cane-refining-1997; us-epa-sugar-effluent; vmc-interim-2022]

This is a subset of CPC 3.0 subclass 88164. Exclude cane cultivation and extraction or raw milling, production of own-account sugar goods, beet or mixed-origin sugar, liquid sugar and syrup release, other clarification or decolourisation technologies, onsite steam generation or carbon regeneration, direct discharge of refinery wastewater to receiving waters, cocoa, chocolate and sugar confectionery services (88165), retail packing, and post-release dispatch or delivery. [unsd-cpc3-notes-2025; us-epa-ap42-cane-refining-1997; us-epa-sugar-effluent]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.sugar-manufacturing-services |
| classification_refs | CPC 3.0 88164 Sugar manufacturing services, narrower |
| covered_products | Fee-based refining of identified customer-owned raw cane sugar into one contracted white crystalline refined cane sugar grade. |
| excluded_products | Own-account sugar goods, cane milling, beet or mixed-origin or liquid sugar, confectionery, downstream packing and dispatch. |
| representative_product | Completed toll refining service evidenced by first accepted release of the customer's bulk refined white crystalline cane sugar. |
| production_route | Receipt, affination, remelt, phosphatation and flotation, liquor filtration, granular activated carbon treatment, evaporation, vacuum crystallisation, centrifugation, drying, cooling and quality release. |
| market_state | Fee-based service at the refinery release gate. The qualified bulk white sugar remains in the customer material account. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete a contracted refining service for identified customer-owned raw cane sugar to the agreed bulk refined white crystalline grade. |
| How much | Service evidenced by 1 kg of net accepted refined sugar as released, excluding tare. |
| How well | Meet the single contracted release grade, with documented lot-level moisture or loss on drying, colour and polarisation or sucrose criteria and results. |
| How long or cycle | A traceable qualifying campaign from weighed raw-sugar receipt through first accepted release, with any opening or closing stocks reconciled. |
| reference_flow_link | toll_refining_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll refining service for customer-owned raw cane sugar |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | toll order and customer-custody record; identified input lots and declared raw cane sugar grade; one contracted refined white crystalline cane sugar grade; moisture or loss-on-drying basis; colour specification; polarisation or sucrose basis and methods; unique first accepted bulk release before dispatch; stand-alone refinery and purification route; site and matched campaign period; steam supply boundary; wastewater and residual destinations |

Declare each qualifier in the foreground data package and link the actual site records that substantiate it. Record the release basis as measured, including moisture, with any dry-basis conversion reported separately.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_net_mass | toll_refining_service, returned_white_sugar | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Obtain accepted net sugar mass on the as-released moisture basis from a calibrated gate scale or traceable net bulk weighing record, applying the measured tare where relevant. Exclude pre-release holds, rejects and repeat events for material already counted. |
| sucrose_basis | Sugar-bearing receipts, products, stock and residues | Mass fraction on a declared basis | kg/kg | Convert measured sucrose from dry to as-weighed basis using paired moisture. Retain test method and sampling basis and document any validated conversion from polarisation. Record refractometric soluble solids separately from sucrose. |
| utility_boundary_units | Electricity, steam, process water, returned condensate and wastewater | Energy, mass or volume as measured | kWh, MJ, kg or m3 as applicable | Keep separate carrier meters. Establish the supplier steam delivery and return boundary before converting steam mass and measured thermodynamic states to net useful energy. Use measured density on a stated temperature and composition basis when converting liquid volume to mass. |
| release_load_units | Measured air release and wastewater characterization | Pollutant mass | kg | Use a matching flow, concentration, measurement interval and operating state. Preserve concentration and sampled flow conditions. Retain detection limits and separately identify transferred aqueous loads and direct environmental releases. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One identified customer-owned raw crystalline cane sugar grade, measured and accepted into a stand-alone refinery's custody. |
| starting_condition_role | Customer-owned intermediate product input in the service inventory's material ledger. |
| product_classification_scope | Narrower than CPC 3.0 88164 and distinct from refined sugar goods and CPC 3.0 88165 manufacture of cocoa, chocolate and sugar confectionery on a fee or contract basis. |
| recursive_input_rule | Record externally supplied raw sugar as a separate physical input. Track syrup, sweetwater, seed crystals, compatible rework and condensate reused on site as internal transfers. Model a finished-sugar goods system using the service once with the upstream sugar burden attached once. |
| upstream_dataset_requirement | Link actual operator-supplied electricity, steam, water, chemicals, carbon and external treatment to representative datasets. Identify traceable raw cane sugar production and inbound transport for a linked goods model and keep them outside the service-only burden. |
| disclosure | Declare ownership, custody and release points, gate mass and quality basis, process configuration, stock and rework accounting, utility meters, transfer routes and treatment destinations, and categories excluded from the stand-alone service. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| refinery_gate | Receipt through accepted release | Include receiving and storage before processing, affination and remelt, phosphatation and filtration, activated-carbon treatment, evaporation, crystallisation, centrifugation, drying, cooling, internal handling, cleaning, emission controls, rework and release verification. End at first accepted pre-dispatch release. | unsd-cpc3-notes-2025, us-epa-ap42-cane-refining-1997 |
| customer_custody | Raw sugar and refined sugar | Link the incoming owner and lot ID to run and release IDs. Record customer sugar passing into and out of refinery custody as physical exchanges. Use the toll service as the single quantitative reference. Independent sugar sales, post-release storage, outbound haul and packing are outside this gate. | unsd-cpc3-notes-2025, vmc-interim-2022 |
| refinery_transfers | Refinery wastewater and solid residuals | Include the site's collection, holding and any pretreatment before documented handoff, plus separately linked attributable transport and treatment once. Model wastewater transferred to an external treatment system as one technosphere transfer to that system and account for treatment discharges within the linked treatment inventory. Record direct atmospheric releases at the actual refinery control outlet. | us-epa-sugar-effluent, us-epa-ap42-cane-refining-1997 |
| matched_campaign | Cohorts, stock and recirculation | Match release records to actual feed, shared and dedicated utilities, unsuccessful processing and the corresponding residuals. Assign each opening and closing stock and unfinished burden to its traced cohort and carry it to the matching period once. Keep internal recycle within the refinery ledger. | us-epa-ap42-cane-refining-1997, ec-environmental-footprint-2021 |

## 6. Process Inventory Structure

Retain stage-level balances and meter readings within one service process. Use the same accepted-release cohort for all normalized exchanges. Additional applicable chemicals, maintenance inputs or measured emissions require physically specific rows. If an optional exchange is absent, substantiate that absence from the site's configuration and records. Missing evidence is a data gap. No transferable refinery yield, resource use, residue or emission range is established for this boundary.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| toll_refining | Stand-alone toll refining of raw cane sugar | required | Traceable customer-owned raw sugar, specified refinery route and first accepted bulk release of one white crystalline grade | foreground_production | per 1 kg reference flow |

### Process: Stand-alone toll refining of raw cane sugar (`toll_refining`)

#### Inputs

##### Product flows

###### Customer-owned raw cane sugar (`customer_raw_cane_sugar`)

Record net receipts for the matched cohort from custody and weighing records. Reconcile inventory changes and identify any unused feed returned as a separate physical exchange.

- Selected flow: Customer-owned raw cane sugar
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange amount divided by net accepted refined sugar mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: vmc-interim-2022

###### Purchased grid electricity (`purchased_electricity`)

Use matched meters for actual handling, refining, cooling, cleaning, controls and allocated shared loads.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Measured or calculated attributable exchange amount divided by net accepted refined sugar mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: us-epa-ap42-cane-refining-1997

###### Purchased process steam (`purchased_steam`)

Use matched delivery and return meter records and the net energy convention in the steam dataset. Record mass separately in the water ledger.

- Selected flow: Purchased process steam
- Flow property / unit: Energy / MJ
- Amount rule: Measured or calculated attributable exchange amount divided by net accepted refined sugar mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: us-epa-ap42-cane-refining-1997

###### Supplied process water (`supplied_process_water`)

Meter external water providing process, cleaning and pretreatment service unambiguously assigned to this cohort.

- Selected flow: Supplied process water
- Flow property / unit: Volume / m3
- Amount rule: Measured or calculated attributable exchange amount divided by net accepted refined sugar mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: us-epa-sugar-effluent

###### Phosphoric acid (`phosphoric_acid`)

Reconcile phosphatation acid with issue records and verified solution concentration. Match the mass basis to the linked dataset.

- Selected flow: Phosphoric acid
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange amount divided by net accepted refined sugar mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: us-epa-ap42-cane-refining-1997

###### Calcium hydroxide (`calcium_hydroxide`)

Record actual calcium hydroxide use on the declared supply basis and separate dilution water.

- Selected flow: Calcium hydroxide
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange amount divided by net accepted refined sugar mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: us-epa-ap42-cane-refining-1997

###### Polyacrylamide flocculant (`polyacrylamide_flocculant`)

Include where verified from the formulation and dosing record. A different flocculant requires its own confirmed atomic flow.

- Selected flow: Polyacrylamide flocculant
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange amount divided by net accepted refined sugar mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: us-epa-ap42-cane-refining-1997

###### Granular activated carbon (`granular_activated_carbon`)

Match charged and replaced mass to the bed's service interval and stock. Identify regenerated media supply and its regeneration burden separately from virgin media.

- Selected flow: Granular activated carbon
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange amount divided by net accepted refined sugar mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: us-epa-ap42-cane-refining-1997

###### Sodium hydroxide cleaning solution (`cleaning_sodium_hydroxide`)

Include only for actual cleaning consumption at the verified concentration. Track other formulations as individual inputs.

- Selected flow: Sodium hydroxide cleaning solution
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange amount divided by net accepted refined sugar mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: ec-environmental-footprint-2021

#### Outputs

##### Product flows

###### Toll refining service for customer-owned raw cane sugar (`toll_refining_service`)

The accepted physical mass scales this fee service and adds no second quantity of sugar to the physical ledger.

- Selected flow: Toll refining service for customer-owned raw cane sugar
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: `fixed_value`
- Specificity: `generic`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: vmc-interim-2022

###### Customer-owned bulk refined white crystalline cane sugar (`returned_white_sugar`)

Record the physical material in released customer stock using the same accepted weights, distinct from the fee-service exchange and any later sale.

- Selected flow: Customer-owned bulk refined white crystalline cane sugar
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange amount divided by net accepted refined sugar mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: codex-cxs-212-1999

###### Unused customer-owned raw cane sugar returned (`returned_raw_cane_sugar`)

Include only traceable unprocessed feed actually returned to the customer. Record the originating input lot and the handoff weight. The return conveys no completed refining service or environmental credit.

- Selected flow: Unused customer-owned raw cane sugar
- Flow property / unit: Mass / kg
- Amount rule: Verified net return mass divided by net accepted refined sugar mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: unsd-cpc3-notes-2025, vmc-interim-2022

###### Refinery cane molasses transferred for use (`customer_refinery_molasses`)

Include only separately transferred refinery molasses with actual net weight, assayed composition, contractual owner and verified lawful receiving use. Retained or recirculated syrup stays internal.

- Selected flow: Refinery cane molasses transferred for use
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange amount divided by net accepted refined sugar mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: us-epa-ap42-cane-refining-1997

###### Steam condensate returned to supplier (`returned_steam_condensate`)

Record only physical return across the contracted utility boundary and use it in the steam balance without assigning a separate coproduct or energy credit.

- Selected flow: Steam condensate returned to supplier
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange amount divided by net accepted refined sugar mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: ec-environmental-footprint-2021

##### Waste flows

###### Cane-sugar refinery wastewater sent to external treatment (`wastewater_to_treatment`)

Record at the monitored transfer point, with receiver, sampling and actual treatment route. Capture onsite pretreatment in the facility ledger.

- Selected flow: Cane-sugar refinery wastewater sent to external treatment
- Flow property / unit: Volume / m3
- Amount rule: Measured or calculated attributable exchange amount divided by net accepted refined sugar mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: us-epa-sugar-effluent

###### Dewatered phosphatation flotation cake (`phosphatation_cake`)

Measure actual cake transfer with tare, moisture, sugar content where material and treatment destination recorded.

- Selected flow: Dewatered phosphatation flotation cake
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange amount divided by net accepted refined sugar mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: us-epa-ap42-cane-refining-1997

###### Spent granular activated carbon sent off site (`spent_granular_carbon`)

Record removed media with classification, wetness and verified treatment or regeneration destination. Prevent overlap with any regenerated carbon supply dataset.

- Selected flow: Spent granular activated carbon sent off site
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange amount divided by net accepted refined sugar mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: us-epa-ap42-cane-refining-1997

###### Discarded off-grade crystalline cane sugar (`discarded_offgrade_sugar`)

Record only material discarded to documented treatment. Holds and rework remain in the internal stock ledger until resolved.

- Selected flow: Discarded off-grade crystalline cane sugar
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange amount divided by net accepted refined sugar mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: us-epa-ap42-cane-refining-1997

###### Unusable refinery cane molasses sent to treatment (`refinery_molasses_for_treatment`)

Record only molasses separately transferred as waste. If routed into the wastewater system, include that mass in wastewater characterization only.

- Selected flow: Unusable refinery cane molasses sent to treatment
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange amount divided by net accepted refined sugar mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: us-epa-sugar-effluent

###### Captured sugar dust sent to treatment (`captured_sugar_dust`)

Distinguish dust recovered and returned to the process from discarded solids transferred to treatment.

- Selected flow: Captured sugar dust sent to treatment
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange amount divided by net accepted refined sugar mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: us-epa-ap42-cane-refining-1997

##### Elementary flows

###### Filterable particulate matter emitted to air (`emitted_filterable_pm`)

Calculate from measured concentration and compatible measured exhaust volume after control for attributable operation. Preserve the measured fraction and distinguish captured sugar dust.

- Selected flow: Filterable particulate matter emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange amount divided by net accepted refined sugar mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: us-epa-ap42-cane-refining-1997

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocate_toll_activity | Toll service and shared operations | Subdivide by order, line, batch and meter first. Allocate indivisible utilities or infrastructure by measured causal drivers such as steam demand, load and operating time, or sampled wastewater loads, as appropriate to the exchange. Reconcile attributed quantities to the facility totals. Include attributable start-up, cleaning, losses and unsuccessful work, with burdens carried to the related accepted cohort or documented pooled compatible workload. Disclose any estimate and test material alternatives. | ec-environmental-footprint-2021, us-epa-ap42-cane-refining-1997 |
| allocate_customer_material | Toll service and customer sugar | Report operator processing burdens under the service and track customer-owned sugar physically. A downstream goods system attaches upstream raw sugar production and transport and the processing service once each. Do not allocate between the service and its physical release record as if they were two independent functions. | unsd-cpc3-notes-2025, vmc-interim-2022, ec-environmental-footprint-2021 |
| allocate_molasses | Final refinery molasses | Assign directed recovery activity to the output it serves where separable. A separate coproduct function requires documented specification, ownership and actual lawful use. If joint burdens for confirmed coproduct functions require partition in a linked study, disclose the physical relationship or justify another applicable method, reconcile totals and test material choices. No automatic credit for molasses returned, sold or discarded. Record documented disposal as a waste obligation. | us-epa-ap42-cane-refining-1997, ec-environmental-footprint-2021 |
| allocate_residuals | Effluent, spent carbon and other residuals | Assign collection, pretreatment and related external treatment to generating operations once. Any recovery scenario must show actual routing and demonstrate how treatment and material supply credits are handled in the linked study. | us-epa-sugar-effluent, ec-environmental-footprint-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_gate | toll_refining | Custody, intake and accepted release | Toll order, lot ledger, scale ticket, lab certificate and release record | Customer account, order, raw and product lot IDs, split/merge genealogy, grade, gross, tare, net, quality method, test results, acceptance state, release time and prior release ID | Join intake, batch genealogy, signed or customer-agreed release register, laboratory and calibrated weighing records. Reconcile corrections against superseded events. | kg, timestamp and assay units | Each receipt, split, transfer and release or correction | Qualified campaign or consecutive comparable campaigns with matched ledgers | One refinery and named line and release gate | Add unique first accepted net release quantities for qualified lots in the matched cohort | Scale calibration, mass tickets, quality certificates, order and original release or correction trail |
| cp_stock_sucrose | toll_refining | Raw sugar, intermediates, customer stock and sugar-bearing residuals | Batch tracking, stock counts and lab records | Lot/run IDs, opening and closing raw and work-in-process stock, hold, remelt, recycle, residues, transfers, weights or volumes and densities, paired moisture, composition, sampling method | Reconcile identified stock state by mass and assay at each boundary and trace movements. Include molasses and representative sugar-bearing residuals and wastewater as applicable. | kg, m3 and sucrose mass fraction | Each material movement and stock boundary, representative assay per lot or accounting interval | Same campaign, including carried or accrued work | Raw and intermediate storage, processing stages, release and residual transfer points | Combine completed-cohort inputs and outputs with stock changes once. Keep matched internal transfers in a separate ledger. | Timestamped stock counts, lot genealogy, validated methods and detection limits |
| cp_utilities | toll_refining | Electricity, purchased steam, process water and condensate return | Meter log and supplier statement | Time, run state, meter IDs, readings, steam and returned condensate mass and thermodynamic state, water volumes, other water-bearing inputs, evaporation basis, utility geography and shared load driver | Submeter where feasible. Reconcile deliveries and return with supplier records. Match loads to run and cleaning intervals and reconcile shared meter splits. | kWh, kg, MJ, m3 and state readings | Run or shift, with meter and invoice totals reconciled for the reporting interval | Matched campaign and associated start-up, cleaning and rework periods | Service line, utility interfaces and shared facility meters | Sum measured or physically attributed carrier quantities by cohort and retain carrier and mass/energy bases | Meter calibration, utility supply specification, steam tables or equivalent state method and shared-load reconciliation |
| cp_consumables | toll_refining | Refining aids, cleaning agents and adsorption media | Reagent issue, dosage and media change log | Issue and return mass, concentration, stock, bed ID and service interval, regenerated versus virgin material and lot | Reconcile actual chemical issues and bed changes with operating records, stocks and supplier specification. | kg and mass fraction | Each issue or change and each stock boundary | Matched campaigns and shared media service life | Line and associated consumables inventory | Attribute net consumption once using measured use or bed service and distribute shared intervals by causally relevant usage | Supplier specification, load and change record, stock and allocation trail |
| cp_residuals | toll_refining | Molasses, other external transfers and wastewater quality | Weighing tickets, transfer manifests, receiver evidence and wastewater checks | Lot or stream ID, mass or volume, moisture, density, sampling period, applicable BOD5 and suspended solids, receiver, ownership, classification, route and date | Join the internal residue ledger to metered transfer or weighings and receiving records. Pair representative wastewater samples and flow intervals. | kg, m3 and assay units | Each consignment and monitored effluent interval | Same cohort and delayed transfers reconciled through stock | Molasses tank, solids transfer points and external wastewater interface | Aggregate by physical stream and evidenced destination, correcting for carryover once | Recipient acceptance or waste documentation, meter and lab records, routing and concentration limits of detection |
| cp_air | toll_refining | Release to air | Validated stack measurement and operation log | Outlet, pollutant fraction, gas basis, flow, concentration, monitoring period, operating and control state, run hours and detection limit | Join simultaneous or compatible measurements at the actual outlet to operating records, using only a justified representative extrapolation where needed. | kg, concentration, volume and time | Each test or monitored interval with representative operating-state coverage | Matched campaign and recorded controls and operating states | Line finishing and other applicable refinery outlets | Sum attributable loads by substance, fraction and receiving compartment | Sampling report, calibration, detection limit, representativeness and attribution |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| released_net_mass | toll_refining_service, returned_white_sugar | For each distinct accepted lot portion take gross less measured tare, or the verified net reading. Sum only first valid releases to obtain A. Supersede documented corrections and remove duplicate, revoked, held and rejected amounts. If a release is reversed, reconcile its superseding status and count the same physical quantity at most once. | cp_gate and cp_stock_sucrose | Positive net accepted mass A in kg and unique release register | vmc-interim-2022, codex-cxs-212-1999 |
| cohort_exchange_basis | all inventory rows | Sum or attribute each exchange numerator to exactly the released cohort and divide by A to report its quantity per 1 kg reference flow. Retain native units for each carrier. Carry the burdens of unfinished lots through their stock records before calculating ratios and investigate a non-positive or unreconciled denominator as an error. | A, cp_gate, cp_stock_sucrose, cp_utilities, cp_consumables, cp_residuals and cp_air | Exchange quantities per 1 kg reference flow | ec-environmental-footprint-2021 |
| sucrose_closure | Sugar-bearing receipts, stocks and outputs | For each stream multiply net as-weighed mass by its measured as-weighed sucrose fraction. Reconcile incoming sucrose plus opening stock against accepted refined sugar, unused raw sugar returned, separately transferred molasses, sucrose in other residuals and wastewater, closing stock and substantiated transformation or losses. Count internal remelt and recycling on neither side of the external balance. Record unexplained difference with uncertainty and a site-justified closure criterion. | cp_gate, cp_stock_sucrose and cp_residuals | kg sucrose by stream and unmatched balance | us-epa-ap42-cane-refining-1997, codex-cxs-212-1999 |
| purchased_steam_energy | purchased_steam, returned_steam_condensate | Multiply matched delivered steam mass by specific enthalpy above the documented reference state and subtract the same-basis energy of condensate physically returned under the declared net delivery convention. For a supply without physical return, use delivered energy above the same declared reference state. Use measured states, document the return boundary and select a utility dataset with the same basis. Convert kJ to MJ by dividing by 1,000. | cp_utilities | Net imported steam energy in MJ and documented return | us-epa-ap42-cane-refining-1997 |
| water_steam_balance | Water, steam, stocks, product and residuals | Reconcile external water, gross steam and moisture in incoming materials plus opening stored water with returned condensate, transferred wastewater, measured or documented evaporation, output moisture and closing stored water. Where a material exchange is known in volume, convert using measured density. Do not add internal condensate or sweetwater reuse to external intake. Keep source masses and uncertainty auditable. | cp_gate, cp_stock_sucrose, cp_utilities and cp_residuals | kg water by route, stock change and unexplained difference | us-epa-ap42-cane-refining-1997, us-epa-sugar-effluent |
| measurement_load | emitted_filterable_pm, wastewater_to_treatment | Multiply sampled concentration by compatible monitored flow volume over matched intervals, converting the units before summing. If concentrations are in mg/L for water or mg/m3 for air, combine with L or m3 respectively and divide the resulting mg by 1,000,000 to obtain kg. Record below-detection handling. Attribute only the refinery outlet or technosphere transfer at the selected boundary. | cp_air, cp_residuals and matched operating data | kg per named measured fraction, interval and transfer or receiving compartment | us-epa-ap42-cane-refining-1997, us-epa-sugar-effluent |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_gate_genealogy | Toll order, qualification and release | Confirm customer title, distinct custody, lot lineage, one contracted grade and current test and release evidence. Resolve unknown duplicates and revoked releases before normalizing. | Order and stock ledger, calibrated tickets, assay results and release history |
| dq_complete_cohort | Stock, rework and burdens | Reconcile starting and ending stocks and carry-over activity that correspond to the same accepted denominator. Account for rejects, cleaning and campaign changes. Explain uncertainty and the consequence of missing meter or analytical coverage. | Stock and run reconciliation, utility attribution and uncertainty register |
| dq_closure | Sucrose, water and steam | Investigate deviations beyond site-justified closure criteria grounded in meter, sampling and stock uncertainty. Identify investigations, corrective changes and any remaining material imbalance. | Assays, mass and utility balances and investigation records |
| dq_fate | Molasses, wastewater, cake and other residues | Verify custody, weight and destination, and supporting composition and classification. Keep treatment transfers separate from releases to air or receiving waters. | Handoff documentation, treatment linkage, permits or records where applicable, and monitoring data |
| dq_representativeness | Grade, technology, timing and background datasets | Explain quantification basis, meter coverage and compatibility of the actual configuration and datasets. Disclose exclusions and uncertainty. Treat missing observations and measured absence as distinct states. | Process diagram, metering and sampling plan, geography and period, background links and documented omissions |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| check_release | Reference object and gate records | Reject missing title, grade, traceability, first accepted release, duplicate counted quantities or non-positive accepted net mass. Validate grade and moisture basis against the declared contract and gate evidence. | unsd-cpc3-notes-2025, vmc-interim-2022, codex-cxs-212-1999 |
| check_matched_ledger | Feed, energy, water, inventories and denominator | Check the same campaign, mass basis and control points in all ledgers. Reconcile feed and internal recycle, sucrose and water balances, open and closed stocks and attribution. Flag unmatched periods, duplicated burden, unsupported conversions or unexplained material differences for review. | us-epa-ap42-cane-refining-1997, ec-environmental-footprint-2021 |
| check_residual_routing | Molasses, wastewater, waste and atmospheric releases | Require actual classification, custody, quantity and destination for each material residual. Reject double entry of a transfer and its treatment release, duplicate molasses fates, and stack loads without matching measurement and controls. | us-epa-sugar-effluent, us-epa-ap42-cane-refining-1997 |
| check_use_claim | Dataset quality and scope | Check single route, distinct service and goods functions, supply boundary and disclosed ranges and omissions. Flag generic quantities or legal limits substituted for primary measurements and out-of-scope direct effluent discharge. Report each completed and unresolved check with its evidence. | unsd-cpc3-notes-2025, us-epa-sugar-effluent, ec-environmental-footprint-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset after compatible study review and verified exchange identities |
| downstream_use | Represent the stand-alone toll refining step of a matching customer-owned raw cane sugar chain. |
| allowed_use | Supply attributable refining burdens per accepted net kg for the same route, grade, release point and treatment configuration. For a linked goods system account separately for upstream raw sugar and post-release stages. |
| excluded_use | Own-account sugar production or sale, cane extraction, beet or liquid sugar, confectionery, other clarification or decolourisation routes, direct refinery effluent discharge, retail packing and downstream haul. |
| required_metadata | Site and period, route, contract and custody gate, grade and test methods, customer lot lineage and matched release, utility basis, wastewater and material fate, data ownership and revision. |
| required_quality_disclosure | Verification of quantitative basis and the actual exchange identities, reconciliation and uncertainty, measured coverage, allocations, exclusions, residual routes and external dataset suitability. |
| update_trigger | Changed ownership or grade, gate or route, steam and wastewater boundary, residual fate, measurement basis, coverage or allocation method. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473–474](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=473) | Division 88 customer ownership and fee-based transformation, subclass 88164 and adjacent 88165. |
| vmc-interim-2022 | literature | [Victorias Milling Company, interim financial statements as at 30 November 2022, PDF p. 18](https://victoriasmilling.com/public/storage/website/library/GLiMP1038DGTqAutwU79F1pZqFt8Ajdzhptubndh.pdf#page=18) | Primary evidence for toll refining of third-party raw sugar milled elsewhere and the commercial distinction from goods sales and milling. |
| us-epa-ap42-cane-refining-1997 | official_guidance | [US EPA, AP-42 Background Document for Sugarcane Processing, §§2.2.3–2.4 and Fig. 2-2, June 1997](https://www.epa.gov/sites/default/files/2020-10/documents/b9s10-1a.pdf#page=14) | Refinery process stages, control points and potential material and release routes. Site characterization is required. |
| us-epa-sugar-effluent | official_guidance | [US EPA, Sugar Processing Effluent Guidelines, industry and crystalline cane sugar refining subcategory](https://www.epa.gov/eg/sugar-processing-effluent-guidelines) | Separation from raw cane milling and the distinction between direct releases and external treatment transfers, with effluent monitoring context. |
| codex-cxs-212-1999 | standard | [FAO/WHO Codex Alimentarius CXS 212-1999, Standard for Sugars, §1 and Annex](https://www.fao.org/fao-who-codexalimentarius/sh-proxy/ua/?lnk=1&url=https%253A%252F%252Fworkspace.fao.org%252Fsites%252Fcodex%252FStandards%252FCXS%2B212-1999%252FCXS_212e.pdf) | Raw cane versus white crystalline sugar identity and quality specification fields. The actual grade and test method come from the contract and site evidence. |
| ec-environmental-footprint-2021 | method_factor | [European Commission Recommendation (EU) 2021/2279, Annex I §§3.2.1, 4.4.8 and 4.5](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Functional-unit specification, subdivision and use of defensible allocation when it is needed. |
