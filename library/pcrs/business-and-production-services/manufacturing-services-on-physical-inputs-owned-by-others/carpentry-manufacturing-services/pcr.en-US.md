---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.carpentry-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Toll manufacture of unfinished solid-wood interior door leaves

## 1. Scope and Applicability

This PCR covers fee-based factory manufacture of a new, unfinished, non-fire-rated interior door leaf with a solid-wood rail-and-stile frame and floating solid-wood infill panels. The customer supplies and retains title to the prepared rails, stiles and panels and to the assembled leaf. The factory receives the components into its custody, performs any documented in-line fitting or profiling, assembles and checks the leaf, and ends the service at the first recorded conforming factory release. Record the fee-based conversion service and the physical return of customer property as separate flows. [unsd-cpc3-2025; unsd-isic4-2008; fpl-door-2006]

CPC Division 88 applies when a contractor works for a fee on physical inputs it does not own and the manufactured output remains the customer's property. ISIC Rev. 4 class 1622 identifies wooden doors as builders’ carpentry. ISIC groups contractors with producers undertaking the same activity for their own account, so the activity class alone does not establish the service transaction. A contractor manufacturing and selling its own doors supplies goods, classified under the wooden-door goods subclass. The narrower scope covers only the stated leaf, ownership arrangement and factory route. Standalone planing, veneer and panel manufacture, coating or other finish operations, and on-site installation are separate from this service. [unsd-cpc3-2025; unsd-isic4-2008; unsd-cpc3-door-goods; unsd-cpc3-installation]

Use one declared door specification and process configuration per result. Exclude fire-rated and exterior doors, composite or veneered infill, jambs and thresholds, glazing, locks, hinges and other fitted hardware, field installation, and later ownership transfers or operations. The USDA observation of solid-wood floating-panel doors supports the component configuration and attention to splits, checking and moisture. Its sawmill, finishing recommendations and other product stages do not define this service or provide its quantities. [fpl-door-2006; fpl-wood-moisture-2021]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.carpentry-manufacturing-services |
| classification_refs | CPC 3.0 Carpentry manufacturing services, narrower service scope. See manifest and unsd-cpc3-2025. |
| covered_products | Contract manufacture of unfinished non-fire-rated solid-wood interior door leaves from customer-owned prepared rails, stiles and solid-wood floating panels. |
| excluded_products | Own-account manufacture for door sales, rough-stock planing as a separate service, panel and veneer manufacture, finishing, composite doors, doors with fitted hardware, frames and thresholds, and site installation. |
| representative_product | An unfinished solid-wood rail-and-stile interior door leaf made at one named factory to the customer's drawing and released under a documented inspection plan. |
| production_route | Component identity and condition checks, in-line fitting or profiling where required, rail-and-stile assembly around the floating panels, documented joint adhesive where used, clamping and setting, unfinished surface preparation where required, inspection and first release. |
| market_state | Completed service at first conforming factory release. The unfinished customer-owned leaf is ready for return before dispatch or downstream work. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete the contracted manufacture of a customer-owned unfinished solid-wood interior door leaf. |
| How much | Service for one uniquely identified leaf first accepted to the declared order specification. |
| How well | Meet the agreed drawing, component species and grade, finished dimensions and tolerances, flatness and squareness, joint and panel fit, unfinished surface condition, and stated moisture and inspection criteria. |
| How long or cycle | From documented component intake through first conforming factory release, including attributable setup, rejected work and internal rework. No in-use service period applies. |
| reference_flow_link | door_leaf_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll manufacture service for an accepted unfinished solid-wood interior door leaf |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | service order and fee basis; custody and customer title for components and assembled leaf; site and reporting dates; component lots, species, grade, actual dimensions and intake moisture; drawing revision and door configuration; release dimensions, tolerances, grade, moisture method and basis; unfinished condition, interior application, non-fire-rated scope and hardware exclusion; first release identifier and acceptance record; matched release cohort and stock or rework attribution; residual owners and routes |

The native count basis represents one completed service with acceptance of one qualifying leaf. The leaf identifier anchors the count. Retail, shipment, component counts and invoices are corroborating records where relevant. The actual first release determines the denominator.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_item | door_leaf_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count unique orders and leaf identifiers with a first positive release for the specified route. Keep pre-release holds, rejected leaves and duplicate inspections out of Q. One released leaf earns one service item regardless of added work or physical mass. |
| component_measurement | Net wood inputs, stocks, returns and outputs | Mass, dimensions and moisture | kg, mm, % | Weigh net of packaging and fixtures and measure actual component dimensions at intake or issue. Match measured component species and grade to lot evidence. Document wood moisture method, dry or wet basis, representative sampling by component and lot, and applicable meter corrections. With dry-basis fraction u, oven-dry-equivalent wood mass equals wood net mass divided by (1 + u). With wet-basis fraction w, multiply wood net mass by (1 − w). Convert percentages to fractions. Apply the moisture conversion to the wood component of adhesive-bearing material using separately supported wood mass or wood-moisture evidence. [fpl-door-2006; fpl-wood-moisture-2021] |
| electrical_energy | grid_electricity | Energy | kWh, MJ | Use metered interval electricity. Integrate measured power over elapsed time if a power trace is used. Convert 1 kWh to 3.6 MJ once when required and retain the source readings. |
| adhesive_mass | pvac_adhesive; waste_pvac_adhesive | Mass | kg | Use net as-supplied mass of the specified formulation from measured issues, usable returns and stock adjustments. Record formulation identity and solids fraction when a wet/solids reconciliation is needed. Retain actual condition and mass of waste. [fpl-wood-adhesive-2021] |
| matched_denominator | all inventory rows | Declared row property | row unit | Sum attributable raw quantities for the same factory and release cohort and divide once by its positive Q. Use scale data for physical transfers and residues irrespective of the item service denominator. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified customer-owned, conditioned solid-wood rails, stiles and floating infill panels received and checked under the factory order, ready for fitting and assembly. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Narrower coverage of CPC 3.0 carpentry manufacturing services, limited to the specified fee-based production of the customer's non-fire-rated unfinished solid-wood interior door leaf. |
| recursive_input_rule | Start with prepared components. Keep in-line preparation, internal rework, salvage reuse and reinspection as events within the same order or uniquely linked recipient order. Carry forward prior attributable burdens once. |
| upstream_dataset_requirement | Connect upstream wood components to the customer's door product model and operator-purchased energy, adhesive and other attributable supplies to the conversion service. In a combined product model link both once and carry physical losses at their actual quantities. |
| disclosure | Declare the job and ownership, intake and release gates, route and specification, material and utility measurement coverage, carry-in and carry-out work, defect and rework treatment, residual owner and downstream handoff, and departures from the prescribed route. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_prepared_components | door_conversion | Include intake checks, in-plant moves before release, setup, trial work, and necessary in-line fitting or profiling of prepared parts. Exclude sourcing and preparation of timber, standalone planing, veneer or panel manufacture, drying, treatment, and unrelated woodworking. Verify in-line and co-located work from actual order and equipment records. | unsd-cpc3-2025; fpl-door-2006 |
| b_assembly_release | door_leaf_service; accepted_leaf_return | Include joint assembly and any documented adhesive use, clamping and setting, pre-release unfinished sanding or fit correction, dust extraction, inspection and rework. End at the first recorded conforming factory release before any coating, hardware fitting, packing for dispatch, installation or use. | fpl-door-2006; fpl-wood-adhesive-2021; unsd-cpc3-installation |
| b_custody | wood transfers and residues | Verify fee terms and continuity of customer title. Record distinct quantities and custody for accepted, unused and nonconforming returns and residuals through their measured exit, recipient or on-site treatment. Record any separately commissioned activity at its own boundary. | unsd-cpc3-2025; unsd-isic4-2008; unsd-cpc3-door-goods |
| b_actual_exchanges | door_conversion | Add each additional attributable supply, waste or environmental release separately when supported by site evidence. Include compressed-air electricity once inside the electrical boundary. For any separately purchased air or other tested utility define its own observed supply boundary. Record emission species or particle fractions and compartments separately where measured. | fpl-door-2006; fpl-wood-adhesive-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| door_conversion | Door-leaf conversion and first factory release | required | One site and a matched cohort under the declared specification from received components through accepted release, with distinct records for intake, operations, inspection and residuals. | foreground | door_leaf_service |

### Process: Door-leaf conversion and first factory release (`door_conversion`)

Segregate balances by component, condition and disposition. Measure physical wood at documented moisture and adhesive on its documented formulation basis. Treat a reuse or rework move within the boundary as a ledger event. Add site-supported exchanges individually and classify each residual by actual fate. The site ledgers in Section 8 supply evidence independently of verification of the native exchange identities.

#### Inputs

##### Product flows

###### Prepared solid-wood door rail intake (`rails_in`)

Record actual rail count, species, grade, component length, width and thickness, net mass and moisture at intake. Reconcile issues against the rail lot and order.

- Selected flow: Prepared solid-wood door rail
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; fpl-door-2006; fpl-wood-moisture-2021

###### Prepared solid-wood door stile intake (`stiles_in`)

Record actual stile count, species, grade, dimensions, net mass and moisture at intake. Keep stile lots traceable to the leaf or assembly batch.

- Selected flow: Prepared solid-wood door stile
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; fpl-door-2006; fpl-wood-moisture-2021

###### Prepared solid-wood floating panel intake (`panels_in`)

Record actual panel count, species, grade, dimensions, net mass and moisture when accepted. Confirm solid-wood construction and identify the relevant order and panel lot.

- Selected flow: Prepared solid-wood door infill panel
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; fpl-door-2006; fpl-wood-moisture-2021

###### Metered grid electricity (`grid_electricity`)

Use actual integrated electricity for in-scope machining, assembly, clamping, extraction, inspection and attributable shared equipment. Reconcile at the supply meter and model another verified source as its own exchange.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: fpl-door-2006

###### Water-based PVAc joinery adhesive (`pvac_adhesive`)

Use this row only when the actual product documentation confirms this formulation. Record net mass issued, usable returns, rework and rejected applications. A different documented product requires a distinct exchange. Verify the adhesive use at joints and the intended floating condition of the panel.

- Selected flow: Water-based poly(vinyl acetate) wood adhesive
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: fpl-wood-adhesive-2021

###### Cotton-backed aluminium oxide sanding belt (`cotton_alumina_sanding_belt`)

Use only when the actual optional sanding of the matched door leaf consumes a documented cotton-backed aluminium oxide abrasive belt. Identify the whole supplied article by specification and lot and retain its abrasive, backing and bond identity. Keep verified alternative media in their own supply records.

- Selected flow: Cotton-backed aluminium oxide sanding belt
- Flow property / unit: Mass / kg
- Amount rule: Attributable evidenced net kg divided by the matched positive first accepted door-leaf count Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: klingspor-ls318-jf-act

#### Outputs

##### Product flows

###### Completed toll door-leaf manufacturing service (`door_leaf_service`)

Count the completed fee-based service once at first conforming release, linked to the unique leaf and order. The customer-owned physical leaf has a separate custody row.

- Selected flow: Toll manufacture service for an accepted unfinished solid-wood interior door leaf
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; fpl-door-2006

###### Accepted unfinished door leaf made available to the customer (`accepted_leaf_return`)

Record net mass as released, with associated dimensions, condition, mass partition evidence and the custody identifier. Collate handover evidence with the first release while leaving dispatch outside the service operations.

- Selected flow: Accepted unfinished solid-wood interior door leaf
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; fpl-door-2006

###### Unused prepared rails returned (`unused_rail_return`)

Reconcile unissued or unused rails returned to the owner with receipts, issues and closing stock. Record the actual count, net mass and condition.

- Selected flow: Unused prepared solid-wood door rail
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025

###### Unused prepared stiles returned (`unused_stile_return`)

Reconcile unused stiles by batch and owner at handoff. Preserve net mass and observed condition separately from rails.

- Selected flow: Unused prepared solid-wood door stile
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025

###### Unused prepared panels returned (`unused_panel_return`)

Record actual unused panels returned to the owner and tie their count, net mass and condition to the panel lot ledger.

- Selected flow: Unused prepared solid-wood door infill panel
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025

###### Assembled nonconforming leaf taken back by the owner (`nonconforming_leaf_return`)

Measure owner returns with defect disposition and actual owner acceptance for recovery or other documented use. Exclude these returns from the accepted service count. Use the applicable waste row for a discarded leaf.

- Selected flow: Nonconforming unfinished solid-wood interior door leaf
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; fpl-door-2006

###### Clean solid-wood offcuts transferred for verified use (`clean_offcut_recovery`)

Use only for a documented material transfer with confirmed recipient and use. Track net mass, moisture and the residual owner. Stock and internal offcut reuse remain in the wood ledger.

- Selected flow: Recovered clean solid-wood offcut
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; fpl-door-2006

##### Waste flows

###### Discarded clean solid-wood offcuts (`clean_offcut_waste`)

Weigh offcuts actually transferred as waste, identify moisture and confirmed treatment, and exclude the amount accounted as recovery or internal reuse.

- Selected flow: Clean solid-wood offcut waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: fpl-door-2006; fpl-wood-moisture-2021

###### Captured clean sanding dust discarded (`captured_wood_dust_waste`)

Record net collected clean sanding dust only if this separate waste stream exists. Use distinct exchanges for separately measured shavings or different compositions, including adhesive-bearing dust. Reconcile container stock before documenting actual waste handoff.

- Selected flow: Captured clean wood sanding dust waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: fpl-door-2006; fpl-wood-moisture-2021

###### Discarded adhesive-bearing solid-wood offcuts (`bonded_offcut_waste`)

Identify the bonded offcut stream separately, weigh at the observed condition and document its treatment. Record a wood/adhesive partition only with supporting measurements or traceable component and glue records.

- Selected flow: Adhesive-bearing solid-wood offcut waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: fpl-door-2006; fpl-wood-adhesive-2021

###### Rejected assembled door leaves sent to waste treatment (`rejected_leaf_waste`)

Use only for rejected leaves actually removed as waste. Reconcile leaf identifier, disposition, weight, adhesive evidence and treatment receipt to the order. Exclude from Q.

- Selected flow: Rejected unfinished solid-wood interior door leaf waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: fpl-door-2006; fpl-wood-adhesive-2021

###### Discarded PVAc joinery adhesive (`waste_pvac_adhesive`)

Record discarded adhesive from this formulation at documented condition and treatment. Leave adhesives retained in doors or bonded offcuts with those physical streams and record separately any evidenced glue-bearing wastewater.

- Selected flow: Waste water-based poly(vinyl acetate) wood adhesive
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: fpl-wood-adhesive-2021

###### Separately discarded cotton-backed aluminium oxide sanding belt (`spent_cotton_alumina_sanding_belt`)

Use verified separate net waste mass of the retired media at actual handover. Hold usable media in stock and count mixed receipts once. Do not assign the separately discarded spent belt to the clean wood residue or dust inventory.

- Selected flow: Separately discarded cotton-backed aluminium oxide sanding belt
- Flow property / unit: Mass / kg
- Amount rule: Attributable evidenced net kg divided by the matched positive first accepted door-leaf count Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: klingspor-ls318-jf-act

##### Elementary flows

###### Wood dust emitted to outdoor air (`wood_dust_to_air`)

Use only for a documented quantity actually emitted to outdoor air. State particle definition, sampling or calculation basis and operating coverage. If particle fractions are distinguished, use distinct exchanges without overlapping counted mass. Exclude captured residues.

- Selected flow: Wood dust to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: fpl-door-2006

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | production orders and shared utilities | Directly assign measured runs, issues, setup, rework and utilities to causal orders. Submeter shared loads where possible. For remaining shared electricity use synchronized measured load and occupied demand by process state, such as branch airflow and justified electricity response for extraction. Document idle load, users and time window, reconcile assigned totals to the supply meter and report sensitivity. | fpl-door-2006 |
| a_loss_and_stock | cohort and work in progress | Link prior-period WIP burdens and setup losses, replacement parts used in rework, and failed units to the causal order or a documented common production cohort. Deduct closing WIP and trace its burdens to a future release. Show an order with zero accepted output and retained burdens separately if it cannot be causally attributed to a positive cohort. | fpl-door-2006 |
| a_custody_and_residuals | processed leaf and recovered wood | Attribute the contracted conversion to the service. Preserve accepted and nonconforming goods and unused components as custody transfers with no second allocation to the customer's leaf. Verify whether a recoverable stream is a transferred material, waste or independent co-product. Subdivide genuine co-product operations where possible and justify any remaining partition with evidence, preserving the underlying physical balance. Apply no assumed avoided-burden credit. | unsd-cpc3-2025; unsd-cpc3-door-goods |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

These standalone typed ledgers join observations by order, component lot, leaf or batch identity, run, site and reporting interval. Keep their underlying records regardless of native flow mapping.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake_stock | door_conversion | customer material intake, stock and custody | Contract, receipts and stock movement ledger | Contract and fee, input and output owner, shipment and lot ID, component type, species and grade, counts, measured dimensions, gross and tare mass, moisture reading and basis, receipts, issues, returns, conversion state and opening and closing stock or WIP | Join the signed order to received lots, calibrated scale readings, moisture and dimensional checks, and uniquely identified part movements. Record within-site changes in custody separately. | item, kg, mm, % | Every receipt and movement; physical reconciliation at cohort close | Matched intake and work for the release cohort including traceable carry-in and closing WIP | Factory receiving, staging and production area | Total by order, lot, component and measured state. Reconcile net quantities and keep rework or internal reuse as linked transfers. | Signed work order and custody receipts, instrument records, grade evidence, movement and stock reconciliation |
| cp_release | door_conversion | accepted service count and physical leaf release | Inspection, rework and first-release register | Order, unique leaf ID, drawing revision, actual height, width and thickness, tolerances, flatness and squareness, joint and panel fit, grade, moisture method and readings, net mass, defect and rework status, disposition and timestamp | Check leaf against the agreed inspection plan and measure with suitable calibrated tools. Match first authorized approval to the unique leaf record and any reinspection, later shipment or nonconforming return. | item, mm, kg, % | Every release event, with sampling only as agreed and documented for individual measures | All attempted and first-released leaves reconciled to the same production and release cohort | Inspection and first release at the factory | Count each first accepted conforming leaf once. Total physical net mass separately and retain all hold and rejection results. | Signed release and rework register, inspection methods, tolerances, instrument calibration and sampling coverage |
| cp_operations | door_conversion | factory operation and purchased energy | Metering and job log | Meter identifiers and intervals, supply and branch readings, job and machine IDs, load, idle, setup, clamping and rework time, shared extraction and compressor demand indicators | Log time-synchronized meter intervals and reconcile the electricity boundary to the total site supply. For shared loads, measure representative demand by occupied state and document the unmetered share. | kWh, h | Each run and metered interval including setup and idle | Entire relevant production and carry-in intervals for the matched cohort | All attributable equipment and auxiliary branches at the declared factory | Sum direct and defensibly attributed readings per cohort once. Reconcile allocation against the measured totals. | Meter boundary diagram, calibration, timestamps, reconciliation, allocation uncertainties |
| cp_adhesive | door_conversion | adhesive consumption and adhesive-bearing outputs | Formulation and issue ledger | Supplier product and formulation, lot, solids fraction when relevant, issues and usable returns, package tare, opening and closing stock, trial losses, rework, retained solids and adhesive residue or cleaning route | Check actual bill of materials and product documentation. Weigh batches or containers before and after issue, reconcile usable returns and spoiled material, document any partition into bonded leaves, residue and evidenced water or air transfers. | kg, % | Every issue, return or discard, plus stock close | All issues and rework linked to the release cohort and its WIP changes | Assembly bench, related storage and clean-up through documented transfer | Compute net formulation used by job and keep documented residue mass and condition. Report gaps instead of assuming solids partition or equal glue application. | Scale checks, formulation documentation, material reconciliation and waste handover receipts |
| cp_abrasive_media | door_conversion | Abrasive media consumed and retired | Machine, purchase, stock and waste transfer records | Sander and job, actual fitted belt SKU, mineral/backing/bond and dimensions, issue and usable return, condition at opening and closing, observed working time and replacement, verified separate receipt and net mass | Connect actual stock withdrawals, belt charges, maintenance and surrender receipts to the same operation. Confirm actual measured article mass and reconcile heterogeneous shared duties with documented physical support. | kg supplied and kg discarded, retain count or length where recorded | Each issue, change, stock cutoff and transfer | Matched cohort and documented useful-life interval for shared belts | Included fitting or sanding and actual receiver | Allocate each whole belt's consumed share over documented use only once. Keep measured separate receiver mass disjoint from mixed waste. | Supplier specification, logs/stock and receiver evidence |
| cp_residuals | door_conversion | solid residuals, ownership and outdoor air | Residue movement and discharge register | Job and recipient, residual type, clean or adhesive-bearing state, net mass, moisture for wood, opening and closing containers, owner and disposition, return receipt, discharge compartment, measured particle definition and mass or concentration, air volume and monitored operating time | Weigh and segregate streams at removal and reconcile stock to exit receipts. Match measured or otherwise evidenced discharge to manufacturing operations and the actual extraction route. | kg, %, m3, h | Every collection and exit; representative emission intervals by state | Matched cohort including stored residues and its attributable emission intervals | Production line, extraction system, site exit and actual receiving or reporting boundary | Sum net residuals by material and verified fate. Keep captured fines and emitted dust distinct and report measurement coverage. | Calibrated scale and tare, handover documentation, operating and sampling logs, mass-balance residual and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| first_release_count | door_leaf_service | Q equals the distinct count of leaf IDs under matched orders with a first conforming factory release for the declared specification. Reworked leaves count on their first conforming release alone. Exclude shipment repeats, unresolved holds, rejects and prior releases. Where Q is zero retain burdens against the causal order or documented loss cohort without a per-item result. | cp_intake_stock; cp_release | positive Q in item, or a logged zero-output cohort | unsd-cpc3-2025; fpl-door-2006 |
| dry_wood_balance | wood transfers and wood-bearing residuals | On a common dry-wood basis reconcile opening component and WIP stock plus receipts against accepted and rejected leaves or components handed back, residuals leaving custody, evidenced outdoor wood discharge and closing stock including WIP and retained residues. Track internal reuse as an offsetting movement. Separate water and adhesive mass from wood, give the supported measurement and partition for bonded leaves and mixed residues, and report unresolved balance with uncertainty. | cp_intake_stock; cp_release; cp_adhesive; cp_residuals | dry wood masses and unexplained difference in kg | fpl-door-2006; fpl-wood-moisture-2021; fpl-wood-adhesive-2021 |
| adhesive_reconciliation | pvac_adhesive; waste_pvac_adhesive | Assign issued net formulation minus usable returns to the order or matched WIP and reconcile with opening stock plus receipts minus closing usable stock and separately recorded spoilage. Track material used in trials and rework once. Where reconciled on a solids basis, use evidence of actual formulation concentration and separate bonded and discarded solids from documented carrier releases. | cp_adhesive; cp_intake_stock; cp_residuals | attributable formulation mass, evidenced partitions, and unexplained difference in kg | fpl-wood-adhesive-2021 |
| electricity_reconciliation | grid_electricity | Sum metered direct loads and measured or justified shared load shares during the relevant states. Include attributable setup, extraction, clamping and rework. Remove submetered amounts from the shared remainder before distributing it. Verify measured and allocated totals for the same meter boundary and window. | cp_operations; cp_release; cp_intake_stock | matched electricity total in kWh and meter reconciliation | fpl-door-2006 |
| calc_abrasive_lifetime | Actual sanding belt used and retired belt waste | Reconcile issued belts by actual product to unused returns, unused closing stock, partly used installed stock, and verified retirement. For a shared belt with demonstrated use across orders, attribute its actual measured new mass by the documented causal share of its total supported usable work, for example matched sanding duty when comparable. Keep unresolved life and shares explicit. Use measured separate spent belt net mass at the verified handover. If the belt leaves in a mixed measured transfer, preserve the one verified mixed record. Count no emitted species from the belt's material alone. Normalize the resulting attributable raw amounts once. | cp_abrasive_media, cp_operations, cp_residuals | Attributed supplied whole-belt kg and independently supported separate spent mass kg | klingspor-ls318-jf-act |
| normalize_cohort | all inventory rows | For each measured exchange with its native numerator unit, total the material or energy attributable to the matched cohort as A_i and report A_i / Q once. Carry open WIP separately and keep the service output equal to one item. Report the physical owner transfers independently of the service share. | first_release_count; dry_wood_balance; adhesive_reconciliation; electricity_reconciliation; cp_residuals | exchange quantity per accepted service item | unsd-cpc3-2025; fpl-door-2006 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_custody | Contract and transfers | Confirm the fee basis and customer’s title from prepared components through the accepted leaf. Check ownership and receiver for each return and waste or recovery exit. | Signed order and custody terms, lot receipt, release approval and recipient records |
| dq_specification | Intake and release | Compare actual component and leaf dimensions, grade, species, moisture method and tolerances with the drawing and order. Audit unique first release, exclusions and disposition of damaged or rejected work. | Lot grade and inspection records, instrument calibration, drawing revision and signed release register |
| dq_cohort | Matched numerators and denominator | Reproduce Q from original accepted IDs. Reconcile material, energy, rework and residual ledgers over the matching site and time coverage, including WIP and job attribution. Record measurement and allocation uncertainty. | Complete attributed joins, reconciled meters and stocks, logged zero-output orders and sampling coverage |
| dq_missing | Unknown quantities and flows | Distinguish measured, calculated, estimated and missing values. Show wood and adhesive balance gaps, missing exchanges, native identity gaps, and any excluded operations with materiality assessment. Use no industry default quantities for this route. | Raw logs, recipe or formulation documentation, balance residuals and measured data coverage statement |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_route_title | applicability | Verify customer ownership of the physical inputs and output, the service agreement, the specified construction and release before finishing or installation. Reject merchant output, the processing of unrelated timber and a different door configuration as evidence for this route. | unsd-cpc3-2025; unsd-isic4-2008; unsd-cpc3-installation; fpl-door-2006 |
| v_count | door_leaf_service | Verify that Q is positive and reproducible from unique first acceptance records and that normalized output is one item. Audit hold, reject, rework and dispatch exceptions against the order. | fpl-door-2006; unsd-cpc3-2025 |
| v_material | wood and adhesive | Confirm custody and separate dry-wood and adhesive ledgers. Check moisture basis, tare, stock movement, rework, transfer fate and material divides. Investigate balance deviations against documented measurement uncertainty. Retain unresolved quantities as findings. | fpl-wood-moisture-2021; fpl-wood-adhesive-2021 |
| v_abrasive_media | Sanding consumables and distinct fates | Verify the actual installed abrasive, issue, status and matched share. Ensure spent media and observed mixed or separately received dust and other wastes are counted only at their verified interfaces. Require independently supported outdoor emissions with matching site evidence. | klingspor-ls318-jf-act |
| v_meters | quantity attribution | Verify the matching cohort, all attributable meter coverage, shared load basis, count, and numerator conversions before issuing per-item data. Flag duplicates, gap-filled intervals, unmatched WIP, and incomplete real-world measurements or flow identities. | fpl-door-2006 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Secondary dataset for an applicable outsourced door-leaf conversion after site evidence and identity review. |
| downstream_use | Link one service item to one equivalent accepted leaf in the customer's product system and retain the wood and leaf custody transfers as measured. |
| allowed_use | One matching unfinished rail-and-stile floating-panel interior door specification, ownership condition and gate. |
| excluded_use | Whole-door product LCA, site installation or coating, fire-rated or performance certification, other species/grades or configurations without demonstrated fit, and generic manufacturing inputs or yield estimates. |
| required_metadata | Order and identity qualifiers, site, period, drawings and grade, gate and measurement basis, provenance for each quantity, accepted denominator with WIP and rework, allocations, ownership, and measured residual destinations. |
| required_quality_disclosure | Measurement coverage, sampled data and uncertainty, meter and inventory reconciliation, loss and missing records, assumptions and native flow limitations. General wood processing observations are insufficient for quantitative transfer. |
| update_trigger | Change in specification or route, owner, site, meter coverage, residue fate, data quality or supporting flow identity. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 477](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 input and output ownership and fee basis; carpentry subclass and adjacent wood routes. |
| unsd-isic4-2008 | official_guidance | [UN Statistics Division, ISIC Rev. 4, paras. 139–145 and class 1622](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/ISIC_Rev_4_publication_English.pdf) | Wooden doors within carpentry manufacture and the distinction between activity classification and the purchase of outsourced processing or goods. |
| unsd-cpc3-door-goods | official_guidance | [UN Statistics Division, CPC Version 3.0 wooden doors, frames and thresholds goods subclass](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/31622) | Classification of the physical door as a good separately from the fee-based service. |
| unsd-cpc3-installation | official_guidance | [UN Statistics Division, CPC Version 3.0 joinery and carpentry construction services](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/5476), [explanatory notes p. 297](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=297) | Boundary of separately supplied building-site carpentry and installation. |
| fpl-door-2006 | literature | [Hernandez and Wiemann, USDA Forest Products Laboratory FPL-GTR-167, 2006, pp. 7–8, Figs. 20 and 22](https://research.fs.usda.gov/download/treesearch/24553.pdf) | Observed solid-wood floating panels and rail-and-stile construction, unfinished condition and defect observations. Evidence of route and inspection context only. |
| fpl-wood-moisture-2021 | handbook | [Glass and Zelinka, USDA Forest Products Laboratory Wood Handbook FPL-GTR-282, 2021, ch. 4](https://research.fs.usda.gov/treesearch/62243) | Wood moisture basis and its influence on dimensions, with the dry-basis definition for mass reconciliation. |
| fpl-wood-adhesive-2021 | handbook | [Frihart and Hunt, USDA Forest Products Laboratory Wood Handbook FPL-GTR-282, 2021, ch. 10](https://research.fs.usda.gov/treesearch/62250) | Adhesive formulation and bond formation context for actual issue, cure and joint acceptance evidence. |
| klingspor-ls318-jf-act | literature | [Klingspor LS 318 JF ACT, Properties and Applications](https://www.klingspor.dk/en/products/belts/ls-318-jf-act) | Manufacturer documents resin-bonded aluminium oxide on JF cotton fabric used for sanding wood doors. No amount or lifespan applies without matching use records. |
