---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.optical-instrument-and-photographic-equipment-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract finishing of customer-owned borosilicate inspection windows

## 1. Scope and Applicability

This PCR covers separately paid, fixed-workshop finishing of a new, uncoated SCHOTT BOROFLOAT 33 borosilicate blank into a complete, unmounted, uncoated passive visible-light window for an ordinary civilian benchtop inspection instrument. The customer must already own the physical blank at intake and retain title to the window. The service ends with first documented conformity and return to the customer's control at the workshop gate. The study must independently verify this article, route, title and distinct fee on the actual order. [unsd-cpc3-2025; schott-borofloat-33; advanced-borofloat-windows]

CPC 3.0 subclass 88748 refers to the Division 88 conditions for manufacturing on another unit's physical inputs and the service fee as its value. The completed optically worked window is an optical element in the scope of CPC goods subclass 48311. ISIC Rev. 4 class 2670 provides the corresponding optical manufacturing activity context. The separately paid service represents a narrower subset of 88748. Flat-glass manufacture or ordinary shaping, edge work or cleaning without first completion of an optical element, general machining, and own-account goods production fall outside this scope. [unsd-cpc3-2025; unsd-cpc3-48311; unsd-isic4-2670]

UQG describes contract polishing on customer-supplied materials, including its stated capability for borosilicate, and identifies optically polished borosilicate windows in its catalogue. Advanced Optics identifies finished BOROFLOAT 33 windows, outgoing inspection, and customer-supplied material among its fabrication capabilities, and identifies uncoated products in its custom-window offer. These sources establish commercial capabilities and the article distinction. Order and site records must establish the actual initial material ownership, separate fee, qualifying end use, first accepted handback and environmental quantities. [uqg-contract-polishing; uqg-optical-borosilicate; advanced-borofloat-windows; advanced-custom-windows]

Exclude manufacture or assembly of the inspection instrument, operation or installation of equipment, lenses and mirrors, other glass grades, filters, independent test or design services, repairs or reworking an already completed optic under a later order, and separately commissioned coating. Exclude military, high-power or energetic, security and specialized surveillance applications, and work requiring optical matching. Use this method for retrospective environmental inventory. Keep controlling specification and conformity evidence by traceable record reference. Manufacturing parameters, geometry, and optical performance specifications lie outside the dataset profile. [unsd-cpc3-2025; unsd-cpc3-48311; advanced-custom-windows]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.optical-instrument-and-photographic-equipment-manufacturing-services |
| classification_refs | CPC 3.0 Optical instrument and photographic equipment manufacturing services, narrower. See the canonical mapping for the acceptance decision. |
| covered_products | Separate fee to optically finish a new, uncoated customer-owned BOROFLOAT 33 blank into a completed, unmounted and uncoated passive window for civilian benchtop visible-light inspection, through first acceptance and workshop handback. |
| excluded_products | Unworked or ordinarily processed flat glass, generic machining, coating orders, repair of completed optics, other glass grades, optical equipment manufacture or use, high-power or energetic, military, security, specialized surveillance and optical matching work, and own-account goods supply. |
| representative_product | First workshop completion of one ordinary passive inspection window from one verified customer-owned blank. |
| production_route | Fixed-workshop custody intake, attributable optical finishing and cleaning, documented confirmation of conformity and first handback. |
| market_state | Contract service completed and physical window released back to the customer's control at the workshop gate. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver one contracted finishing service yielding a new complete passive visible-light inspection window on the customer's own blank. |
| How much | One service for one distinct first-accepted window handed back under the same order. |
| How well | Verify the declared substrate, unfinished intake condition, completed uncoated window, eligible application, controlling order revision, affirmative conformity disposition and authorization for handback. A lot clearance qualifies only the traceable pieces it covers. |
| How long or cycle | From workshop custody intake through the first qualifying handback, including attributable preparations, failures and corrections before that event. Link any later receipt evidence to the actual gate event. |
| reference_flow_link | finishing_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract optical finishing service for a first-accepted inspection window |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | fixed site and measured period; executed order with distinct fee and control revision; prior title and continuing customer ownership; BOROFLOAT 33 intake lot and unfinished uncoated condition; civilian passive visible-light benchtop inspection application; piece or controlled lot trace; first conformity and workshop handback evidence; attributable attempt and carryover records; resource measurements and residual fates |

The service count and the physical glass inventory have separate roles. Retain the physical window return at its measured net glass mass with the same trace key. The compatible Tiangong product flow for the fee service remains unresolved.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_item | finishing_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each distinct, positively accepted and handed-back completed window once in Q. A signed lot release must identify the accepted quantity and covered piece keys or segregated traceable sublot. Dispatch, invoice, rejected, open and still-held units are separate statuses. |
| comparable_glass_mass | blank, returns, residuals and stock | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Record comparable net glass mass. Preserve tare, calibration, state and uncertainty. For residues containing liquid or abrasive use only the supported glass mass in the glass balance. |
| energy_basis | grid_power | Energy `f6811440-ee37-11de-8a39-0800200c9a66` | kWh or MJ | Keep the original units and time boundaries for measured electricity. Convert measured kWh to MJ only when needed using 1 kWh = 3.6 MJ. |
| water_basis | tap_water and wastewater_transfer | Volume `93a60a56-a3c8-22da-a746-0800200c9a66` | m3 | Reconcile on the actual meter or transfer volume basis with source units retained. Convert litres to m3 by dividing by 1,000. Use a measured or supported density only where converting a confirmed liquid mass to volume. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Traceable new uncoated BOROFLOAT 33 blank owned by the customer and received unfinished at the declared workshop. The executed order specifies the separate job and fee. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Fee service for first completion of a classified optical element. The physical window is a customer property return. |
| recursive_input_rule | Record actual material custody at intake. Keep internal staging, return loops, recirculated liquid and in-scope corrections inside the job. Carry opening work and its attributable prior burdens once via a linked work-in-progress ledger. |
| upstream_dataset_requirement | In the owner's completed component model, link actual blank supply and inbound freight once, including attributable losses. Link shop utilities, consumed supplies and external waste treatment once at their respective boundaries. |
| disclosure | Declare the workshop and period, fee and title evidence, blank lot and state, intended eligible application, order revision, custody keys, positive gate evidence, utility boundaries, stock carryover, recovery and actual outlets. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_order | fee, title and custody | Join the executed order, invoice or payment evidence, and material tracing for the same job. Verify customer physical title before intake and through window return, using customer stock issue or acquisition documentation and contractual title terms. A customer delivery receipt establishes transfer of custody. It cannot on its own establish ownership. Verify separately who controls any returns and residuals. | unsd-cpc3-2025 |
| b_gate | shop_finishing | Include attributable receiving, staging, setup, fixed-workshop optical finishing, necessary in-shop cleaning and handling, acceptance inspection, corrections, gate preparation and shop utilities and controls used for the order. End at evidenced first authorized workshop handback of a complete conforming window. Exclude earlier glass making and blank preparation, independent engineering or coating orders, outbound freight beyond the gate and downstream device assembly or operation. | unsd-cpc3-2025; uqg-contract-polishing; advanced-custom-windows; jrc-ilcd-2010 |
| b_failed | attempts and stock | Trace the first successful handback to the blank and retain all job-attributable failed attempts and rework leading to it. Record open work, holds, terminal rejects and returns with their separate states. Carry outstanding work and its burdens to the actual disposition without counting it in Q. | advanced-borofloat-windows; jrc-ilcd-2010 |
| b_outlets | water, residuals and emissions | Record in-shop circulation and capture, storage, external transfers and direct releases as distinct pathways. Identify receiver, outlet and actual destination. Quantify each confirmed direct environmental release as a separate elementary exchange by substance and receiving compartment. A sewer or offsite waste transfer links to treatment. Internal recycled liquid enters the external inventory only as separately measured new input or an actual outlet. | epa-flat-glass-1974; jrc-ilcd-2010 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| shop_finishing | Fixed-workshop finishing and first accepted handback | required | Closed traceable order cohort at one workshop, for the declared blank, application, route and acceptance revision, with custody, activity and outlet evidence. | foreground | finishing_service |

### Process: Fixed-workshop finishing and first accepted handback (`shop_finishing`)

Use the same closed cohort for all rows. Support included auxiliary electricity with meter boundaries. Individually add actual external consumables and other inputs by concrete commodity, including consumed tools, cleaning products or handback packaging when evidenced. Use separate rows for separable waste streams and supported direct emissions. When a consequential quantity or pathway remains unknown, disclose the coverage gap and hold the dataset as incomplete. Conditional rows apply only to the identified physical supply or outlet.

#### Inputs

##### Product flows

###### Customer-owned unfinished BOROFLOAT 33 window blank (`blank_in`)

Use net glass intake mass from the same verified customer lot. Record opening work in progress and its inherited burdens separately from newly received blanks.

- Selected flow: Customer-owned unfinished BOROFLOAT 33 window blank
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort amount for the exchange divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: schott-borofloat-33

###### Purchased grid electricity (`grid_power`)

Use the measured or defensibly attributed electricity for the job and its shop auxiliaries. Reconcile overlapping meters and allocate shared support across all served jobs. Before binding a native exchange, confirm the site supply and verify that the native property and supported unit represent the attributed electrical amount. Preserve the native property identity.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable cohort amount for the exchange divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ilcd-2010

###### Tap water (`tap_water`)

Record measured new tap-water supply crossing the gate for the job, including attributable preparation, cleaning and replenishment. Exclude in-shop circulation and water already included in a purchased formulation.

- Selected flow: Tap water `3a8411b6-e476-4f98-9d77-0d492661a07f`
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort amount for the exchange divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_water_supplies`
- Sources: epa-flat-glass-1974

###### Cerium oxide optical polishing slurry concentrate (`ceria_slurry`)

This row applies only where purchasing and issue records identify an as-supplied cerium oxide polishing slurry concentrate. Record the net quantity of that formulation, including its supplied water. Track any other actual formulation on a separate concrete exchange.

- Selected flow: Cerium oxide optical polishing slurry concentrate
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort amount for the exchange divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: pureon-ceria-slurry

###### Polyurethane-impregnated polyester felt polishing pad (`polyurethane_polyester_pad`)

Use when supplier and job records identify an actual polyurethane-impregnated polyester felt pad installed for an eligible polishing step. Record the whole pad as supplied, with its model, lot and material specification. Trace each installed pad or cut portion from issue through repeated use, return or retirement. Allocate its new mass once across the actual service provided to all supported jobs, including any work before or after this cohort. Record another observed pad composition on its own exchange.

- Selected flow: Polyurethane-impregnated polyester felt polishing pad
- Flow property / unit: Mass / kg
- Amount rule: Divide the measured as-supplied pad mass attributable to the matched cohort by its positive count of first accepted windows.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_polishing_pad`
- Sources: pureon-suba-x; jrc-ilcd-2010

#### Outputs

##### Product flows

###### Contract optical finishing service for a first-accepted inspection window (`finishing_service`)

Report one fee service for one distinct new, accepted window handed back under the order. The finished customer-owned glass is a separate physical movement.

- Selected flow: Contract optical finishing service for a first-accepted inspection window
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025

###### First-accepted uncoated BOROFLOAT 33 inspection window (`window_return`)

Match the net glass mass to the first-accepted piece and its physical handback under continuing customer title. Model this transfer once in the owner's linked product inventory.

- Selected flow: First-accepted uncoated BOROFLOAT 33 inspection window
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort amount for the exchange divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: advanced-borofloat-windows

###### Unused BOROFLOAT 33 blank returned to its owner (`unused_blank_return`)

Record net mass where an unused blank is returned as customer property. The custody return earns no accepted count.

- Selected flow: Unused BOROFLOAT 33 blank returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort amount for the exchange divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025

###### Nonconforming worked BOROFLOAT 33 piece returned to its owner (`reject_return`)

Record net glass mass where the customer receives a rejected piece as property. Record separately any transfer made as waste.

- Selected flow: Nonconforming worked BOROFLOAT 33 piece returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort amount for the exchange divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025

###### Solid BOROFLOAT 33 offcut returned as customer stock (`offcut_return`)

Include actual non-waste stock returned under owner-authorized disposition when its continuing material use is documented. Keep the same offcut out of waste totals.

- Selected flow: Solid BOROFLOAT 33 offcut returned as customer stock
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort amount for the exchange divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ilcd-2010

##### Waste flows

###### Discarded solid BOROFLOAT 33 offcuts (`glass_offcuts_waste`)

Record the net weight and verified destination of separately collected solid offcuts discarded as waste, including transfers to a recovery operator.

- Selected flow: Discarded solid BOROFLOAT 33 offcuts
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort amount for the exchange divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ilcd-2010

###### Discarded nonconforming BOROFLOAT 33 workpiece (`glass_reject_waste`)

Record the net weight and verified destination of a worked piece discarded as waste. Retain its attempt history and disposition key.

- Selected flow: Discarded nonconforming BOROFLOAT 33 workpiece
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort amount for the exchange divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ilcd-2010

###### Discarded polyurethane-impregnated polyester felt polishing pad (`spent_polyurethane_polyester_pad`)

Use where an identified pad of this composition is retired and actually transferred as waste. Record tared net mass in the condition received for treatment, transfer identifier, receiving operator and evidenced destination. Keep a reusable or held pad in stock. Reconcile any adherent slurry and pad fragments or coatings with the measured waste state. Material separated and recorded in slurry, sludge or wastewater remains at that outlet and is counted once.

- Selected flow: Discarded polyurethane-impregnated polyester felt polishing pad
- Flow property / unit: Mass / kg
- Amount rule: Divide the matched cohort share of independently weighed pad waste transferred to treatment in kg by its positive count of first accepted windows.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_polishing_pad`
- Sources: pureon-suba-x; jrc-ilcd-2010

###### Dewatered borosilicate polishing sludge (`polishing_sludge`)

Record the net as-transferred mass where dewatered sludge leaves for treatment. Determine its glass component separately for glass reconciliation using supported composition and moisture evidence.

- Selected flow: Dewatered borosilicate polishing sludge
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort amount for the exchange divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-flat-glass-1974

###### Borosilicate finishing wastewater sent to external treatment (`wastewater_transfer`)

Record actual external treatment or sewer transfer from the measured discharged volume and documented destination. Physically distinct tankered and sewer streams receive separate rows when both occur.

- Selected flow: Borosilicate finishing wastewater sent to external treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort amount for the exchange divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-flat-glass-1974

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | shop_finishing | Subdivide and use direct order records first. Trace directly identified setup, tool consumption, corrections, failed work, inspection and attributed standby to the causing jobs. Include a terminal reject's burdens in a positive cohort where the linked order history establishes causation. Segregate zero-delivery independent jobs and disclose their quantities and treatment. Assign them no per-item dataset. | jrc-ilcd-2010 |
| a_shared | meters, auxiliary equipment and common supplies | Identify all jobs served within each shared interval. Use contemporaneous measured job loads or a justified physical driver, such as matched logged operating time with observed representative demand for electricity. Reconcile the full interval across directly traced, allocated, idle and unresolved quantities. Use the same documented process for shared materials based on measured stock and withdrawals. The fee and billed count establish the commercial order only. | jrc-ilcd-2010 |
| a_custody | owner glass and fee service | Retain physical transfers of glass independently from the service output, and keep them trace-linked. Separately account for workshop-purchased inputs, attributable loss and linked customer blank supply. The owner's combined model carries the blank's upstream burden and the service burden once. | unsd-cpc3-2025; jrc-ilcd-2010 |
| a_outlets | solid and liquid residuals | Follow the recorded owner, state, destination and actual intended use. Link external treatment for waste, including waste delivered to a potential recovery operator. A recovery shipment alone does not show useful output or substitution. Treat any documented multifunctionality under the applicable study allocation hierarchy, with use and displaced function evidenced before any credit. | epa-flat-glass-1974; jrc-ilcd-2010 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_gate | shop_finishing | service, physical title and first qualifying handback | executed order, invoice and trace ledger | site and work order, service fee line and billing evidence, customer stock or prior purchase key, title terms, material issuer and receiver, grade and incoming state, qualified end use, blank and window identifiers, controlled inspection revision, measured-record reference, pass status, authorization, gate timestamp and receipt | Join positive shop conformity and authorized handback to the exact piece or controlled sublot, prior stock title and executed fee order. Confirm what the release covers and trace attempts, holds and replacements | item and commercial units as billed | each order, custody movement and disposition | from intake through handback and linked billing closure | receiving, fixed workshop and returns to customer control | Q is first accepted and handed back unique pieces in the closed cohort | contract, customer stock evidence, invoice or payment, inspection record, release and custody acknowledgement |
| cp_glass | shop_finishing | physical glass and work in progress | weigh, stock and disposition ledger | grade, lot, piece or sublot, measured gross and tare, state, scale, glass fraction where needed, input, accepted, unused, scrap, transferred and outstanding stock keys | Use traceable net weighing in a comparable state. Match each event to order and status. Use substantiated glass fraction and moisture to determine glass in mixed residuals | kg and kg/kg composition | each movement and inventory close | opening stock, in-period changes and closing disposition of matched work | workshop and residual storage | reconcile on the same glass-only basis before reporting per reference flow | scale checks, weigh records, composition basis and signed movement records |
| cp_power | shop_finishing | equipment and auxiliary electricity | meter intervals and job-event log | meter and circuit keys, reading or observed load, timestamps, work order, setup, attempts, inspection, auxiliary machines and overlapping branches, shared users, idle and evidence gaps | Align equipment and observed operating interval records with submeter readings or measured load and time. Identify ventilation, pumps or other applicable supports and remove overlap. Allocate only the supported remainder over all actual users | kWh or MJ as read, kW and h for measured load records | each equipment and meter interval | matched work intervals, including preparation and correction and shared support | workshop meters, relevant common equipment and supplying circuit | reconcile traced, allocated, idle and unresolved intervals before per reference flow reporting | synchronized job log, meter tree, meter checks, time and measured load support and shared driver record |
| cp_water_supplies | shop_finishing | external water and attributable consumables | water meter, issue and stock log | supply source, meter and timestamps, water volume, identified formulation and batch, stock opening and closing, gross issue and material returns, measured reuse, actual consumed tooling and packaging where used | Match new tap-water meter readings and issue and return evidence to job and shared users. Record as-supplied quantity and actual returns for each external input. Track in-shop circulation and any water supplied in the purchased formulation separately | m3 for water, kg or documented physical unit for the identified supply | each measured interval, issue, return and stock close | all matching job and shared-stock intervals | shop supply connections and attributable stock points | per reference flow | meter calibration, purchase and formulation records, stock reconciliation and measured allocation basis |
| cp_polishing_pad | shop_finishing | Actual polishing pad issue, use and separate waste transfer | Supplier specification, pad tracking and waste ledger | supplier, pad model and lot, material specification, pad or portion ID, as-supplied tared mass, issue/return and opening/closing condition, job and machine use intervals, measured wear or supported duty driver, reuse and retirement event, tared transferred weight and moisture or adherent residues, waste transfer ID, receiver and treatment evidence | Match pad specification and weighed issue to pad or portion ID, activity of all served jobs, stock state and terminal transfer. Keep unissued and still usable stock visible. Link measured waste mass and its actual state to one outgoing transfer and reconcile any separately routed liquid or sludge. | kg and observed usage unit | each issue, use, reuse, return, retirement and transfer | actual pad service life and matching accepted window job cohort, including supported carryover and later transfer records | workshop stores, polishing stations and first waste transfer point | per reference flow | supplier model specification, calibrated scales and tare, pad and machine/run crosswalk, allocation reconciliation and accountable actual receiving/treatment records |
| cp_outlet | shop_finishing | liquid, glass and environmental outlets | waste transfer, stock and monitoring ledger | stream and phase, measured weight or volume, moisture and composition when needed, owner, storage, receiver and fate, discharge point, direct receiving compartment, dated concentration, discharge quantity and detection information when measured | Match scale or meter records to custody and treatment receipts. Distinguish retention, recirculation, offsite transfer, sewer and direct environmental release. Link supported direct loads to stream and interval | kg, m3 and monitoring units as observed | each transfer, stock close or monitoring interval | matched workshop cohort with identified coverage gaps | shop waste handling and actual discharge points | per reference flow with one fate assignment per quantity | transfer tickets and recipient evidence, site outlet plan, measured composition and monitoring support |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| k_count | finishing_service | Q is the number of unique positive first conformity and workshop handback pairs in the matched cohort. Exclude duplicate approvals and replacement history that does not add a distinct accepted deliverable. For Q = 0 retain absolute burdens and disposition without an intensity. | cp_order_gate | Q and countable piece trace | unsd-cpc3-2025; advanced-borofloat-windows |
| k_per_service | all inventory rows | For Q greater than zero, divide each attributed cohort exchange by Q on its own physical unit basis. The service output is 1 item. Reconcile shared and direct totals before dividing and retain unassigned quantities visibly. | Q; cp_glass; cp_power; cp_water_supplies; cp_polishing_pad; cp_outlet | site exchange amounts per reference flow | jrc-ilcd-2010 |
| k_glass | glass and attributable glass in residues | Glass receipt plus opening glass stock must reconcile with accepted, unused and nonconforming property returns, other stock returns, actual discarded glass, glass in documented releases and closing stock on a common net glass basis. Keep transfers between shop storage and treatment from duplicating discarded glass. Treat differences beyond supported measurement uncertainty as unresolved. | cp_glass; cp_outlet | traced glass balance and uncertainty | epa-flat-glass-1974; jrc-ilcd-2010 |
| k_pad | polishing pad supply and retired pad waste | Trace as-supplied mass to each new pad or cut portion issued into use. Exclude unused stock and returns. Assign exclusive use directly. For a shared pad, multiply its mass once by the cohort's verified physical use divided by comparable use over all served jobs during the pad's service life. Use observed wear or a justified physical duty driver. Carry pending shares and reconcile total mass and shares when life and ownership records close. Link each retired pad or portion to its separately weighed waste transfer once. Attribute that mass using the supported use shares or separately evidenced cause of early retirement. Record verified retained material and keep the pad waste mass distinct from the same mass in other residual routes. Apply k_per_service to each attributable total once. | cp_polishing_pad; cp_water_supplies; cp_outlet; cp_order_gate | Attributable pad supply mass and independently supported pad waste mass, with separately disclosed unresolved quantities | pureon-suba-x; jrc-ilcd-2010 |
| k_liquid | new water, formulation and liquid outlets | Reconcile new water and externally supplied liquid material with documented stock changes, retained liquid, transferred effluent, actual releases and supported losses using a single compatible volume or mass basis with matched measurement states. Use a documented density for any required mass-volume conversion. Count internal recirculation within the ledger. For a measured direct discharge, integrate constituent concentration over the corresponding measured discharge amounts and convert to compatible mass units. | cp_water_supplies; cp_outlet | liquid reconciliation, confirmed direct loads and coverage gaps | epa-flat-glass-1974; jrc-ilcd-2010 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_order | applicability and Q | Demonstrate actual prior title, executed separate charge, scope, controlled revision, unfinished intake condition, completed uncoated optical identity and positive handback for each counted piece or controlled sublot. | executed agreement, fee evidence, customer stock and workshop receipt, inspection disposition and linked release |
| dq_period | matched cohort and burden allocation | Match source intervals and covered users to the closed order cohort. Carry opening and closing work transparently and document measured and shared amounts separately. | job and meter logs, stock and equipment records, attribution driver and coverage record |
| dq_material | glass, water and consumables | Record net glass with tare and supported glass fraction. Separate new water, as-supplied slurry, internal circulation and measured actual withdrawals or returns. Investigate consequential material balance gaps. | measured net weights, meter and stock evidence, calibration, composition and reconciliation records |
| dq_outlet | waste, transfer and emissions | Confirm each consequential route and amount using measured or supported data. Distinguish verified absence, below detection, justified estimate and unresolved coverage. | site map, measurement and reporting limits, treatment receipts and documented final destination |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | order and article | Require an executed distinct-fee job, prior and retained customer title, clear civilian inspection use and first completion into the specified uncoated optical element. Reject evidence that only describes supplier-owned goods, ordinary glass finishing, an excluded job or an already complete or coated article. | unsd-cpc3-2025; unsd-cpc3-48311; advanced-custom-windows |
| v_denom | finishing_service | Verify the linked output is 1 item per delivered service. Require positive Q before normalization, match count to affirmative inspection and first authorized workshop handback, and reconcile other piece dispositions without duplicates. | advanced-borofloat-windows; jrc-ilcd-2010 |
| v_evidence | foreground quantities | Reconcile interval, cohort, units and measurement coverage for electricity, inputs and outputs, including auxiliary loads, carryover, rejects and corrections. Require supported drivers and glass basis. Flag unresolved material quantities or unmatched causal burdens. | epa-flat-glass-1974; jrc-ilcd-2010 |
| v_outlet | actual destinations | Require a documented pathway, quantities and compatible units. Verify transfer treatment links and receiving compartments for direct environmental releases. An unsupported outlet or consequential closure difference makes the inventory incomplete. | epa-flat-glass-1974; jrc-ilcd-2010 |
| v_pad | Pad supply and separately transferred waste | Verify actual pad material, traceable model and measured quantity. Reconcile allocations across all uses and distinguish reuse or stored condition from actual waste transfer. Count each new mass and terminal waste transfer once and avoid overlap with slurry, sludge and wastewater. Missing use or fate evidence remains open. | pureon-suba-x; jrc-ilcd-2010 |
| v_reuse | native identity and comparisons | Before native package reuse verify the actual flow types, identities and compatible properties and units, including the distinct service and physical window. Compare datasets only with equivalent article state, gate, service scope, cohort and allocation and fate coverage. | unsd-cpc3-2025; jrc-ilcd-2010 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Model the contract finishing stage in the owner's product model with separate custody linkage for the actual glass and appropriately bounded utility and treatment links. |
| allowed_use | Retrospective service inventory for the evidenced workshop, route, substrate, application, accepted-item cohort and handback boundary. |
| excluded_use | Whole product or inspection system inventory, upstream blank production, downstream operation, optical or process specification, and comparisons across materially different sites, routes or acceptance gates without demonstrated equivalence. |
| required_metadata | The reference qualifiers, traceable source keys, date and cohort, site perimeter, attribution and carryover, net amounts and uncertainties, and separately linked customer and treatment records. |
| required_quality_disclosure | Disclose missing native flow identities, site quantities, evidence coverage and unresolved pathways. Public evidence supplies no representative accepted-item electricity, water, material loss, emissions or yield values for this exact order and gate. Use actual site data. |
| update_trigger | Change to eligible article or material, fee or title, order process or workshop, acceptance gate, evidence coverage, outlet, allocation or supply. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 481](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 ownership and fee conditions and subclass 88748. |
| unsd-cpc3-48311 | official_guidance | [UNSD CPC 3.0, subclass 48311](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/48311) | Context for optically worked finished elements distinct from unworked glass and excluded photographic equipment. |
| unsd-isic4-2670 | official_guidance | [UNSD ISIC Rev. 4, class 2670](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2670) | Optical manufacturing activity context. |
| schott-borofloat-33 | handbook | [SCHOTT BOROFLOAT 33 General Information](https://www.schott.com/-/media/project/onex/products/b/borofloat/downloads/borofloat33_gen_en_row_web_2020_02.pdf?rev=5b98f0ff5bcf4f6290ab6198d34b41a6) | Material identity and starting sheet distinction. |
| uqg-contract-polishing | extension_guidance | [UQG Optics, Glass Polishing and Lapping](https://www.uqgoptics.com/glass-polishing-lapping/) | Reported contract polishing using customer-supplied material and borosilicate capability. |
| uqg-optical-borosilicate | extension_guidance | [UQG Optics, Optical Borosilicate Windows and Plates](https://www.uqgoptics.com/catalogue/optical-windows/optical-glasses/borosilicate-windows-plates-optical/) | Finished optically polished borosilicate window class. |
| advanced-borofloat-windows | extension_guidance | [Advanced Optics, BOROFLOAT 33 Optical Windows](https://advancedoptics.com/borofloat-33-optical-windows.html) | Named finished article, customer-supplied material capability and outgoing inspection. |
| advanced-custom-windows | extension_guidance | [Advanced Optics, Custom Optical Windows](https://www.advancedoptics.com/custom-optical-window.html) | Distinct completed uncoated window and bespoke optical scope. |
| pureon-ceria-slurry | extension_guidance | [Pureon AG, ULTRA-SOL OPTIQ PRO exhibitor notice, 14 April 2026](https://www.optatec-messe.de/en/Product-Innovations/13985-ultra-sol%25C2%25AE-optiq-pro--cerium-oxide-slurry/) | Example of a commercial borosilicate optical polishing input. Actual formulation and use require independent job evidence. |
| pureon-suba-x | extension_guidance | [Pureon, SUBA X technical datasheet, 25 September 2024, p. 1](https://pureon.com/wp-content/uploads/2024/09/SUBA_X_datasheet_en_2024-09-25.pdf#page=1) | Example of a polyurethane-impregnated polyester felt pad for precision glass polishing. The actual job establishes model and suitability, usage, retirement and receiving fate. |
| epa-flat-glass-1974 | official_guidance | [US EPA, Flat Glass Segment Development Document, January 1974](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=10004QJ7.TXT) | Qualitative evidence for liquid and solids pathways from glass working and washing. Site-specific pathway, amount and treatment remain to be verified. |
| jrc-ilcd-2010 | official_guidance | [European Commission JRC, ILCD Handbook, Detailed Guidance, 2010](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | Unit-process boundaries, subdivision, allocation and quality of inventory evidence. |
