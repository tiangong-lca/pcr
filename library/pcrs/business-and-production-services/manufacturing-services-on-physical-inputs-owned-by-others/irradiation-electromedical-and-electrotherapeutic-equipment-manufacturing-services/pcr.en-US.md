---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.irradiation-electromedical-and-electrotherapeutic-equipment-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract factory manufacture of customer-owned external nerve stimulation apparatus

## 1. Scope and Applicability

Use this PCR for retrospective environmental accounting of one independent factory's separately charged manufacture and first accepted handback of a complete new external, non-implanted electrical nerve stimulation apparatus. Include only a declared commercial apparatus family and factory release state. The apparatus is a non-ionizing electromedical article. The order and factory release must identify the complete apparatus as the handback article. A board, enclosure, part-only order or auxiliary kit cannot qualify. Site records must establish that the customer owns the principal physical stock at intake, retains title to that stock and the work in process, and owns the completed apparatus from completion through factory handback. Only separately identified contractor supplies are eligible as ancillary contributions.

CPC 3.0 notes p. 473 base Division 88 on physical inputs owned by another unit and on the service fee, with the resulting goods outside the provider's ownership. Page 481 assigns the service family to subclass 88747. ISIC Rev. 4 class 2660 identifies the electromedical and electrotherapeutic manufacturing activity. The complete external electrical apparatus fits the electro-medical apparatus n.e.c. portion of CPC 3.0 goods subclass 48150 by product function. That goods classification provides context for the custody object. It supplies no eligibility evidence for the paid service. This PCR covers one narrower branch of 88747. [unsd-cpc3-notes; unsd-isic4-2660; unsd-cpc3-48150; fda-external-article]

NeurAxis's 2025 Form 10-K names actual independent factory manufacture under separate device agreements. The FDA identifies the relevant IB-Stim electrical apparatus as non-implanted. The other named device has a non-electrical product description and supplies no support for this scope. The filing describes manufacturer-accepted orders, related quality agreements, NeurAxis retaining title to provided manufacturing equipment, and the factories bearing risk for equipment and consigned materials. Its financial discussion identifies payments to its contract manufacturers under fixed-price contracts. The disclosed equipment title establishes only equipment ownership. Consignment language and risk allocation leave the exact furnished principal stock, its continuing legal title, the title to work in process and finished apparatus, first buyer-accepted factory handback and a distinct conversion charge unverified. Treat the example as evidence of an actual manufacturing route, without inferring an eligible transaction. [neuraxis-2025; fda-external-article; neuraxis-red-description]

TASC independently offers full electronic apparatus builds for medical electronics among its markets, including a customer-supplied consignment option. Intertek's certificate for Irvine Electronics confirms a supplier scope covering medical box-build contract manufacturing across consignment and turnkey models. Those records establish an available market configuration. They supply no evidence of the named order, continuous title or fees for this apparatus. The signed Nevro–Vention contract illustrates alternative customer-funded consignment and supplier procurement in a different device route. Its purchase-price and sales terms cannot establish a separate fee or continuing output title for the external apparatus. Dynatronics reports direct purchases of finished electrotherapy products made by another factory. Exclude such purchases even where the ordering company controls the product design. [tasc-box-build; intertek-irvine; nevro-vention; dynatronics-2024]

Exclude supplier-owned product sales, manufacture of components for delivery as such, mechanical or laboratory analytical apparatus (including laboratory blood analyzers), implants, irradiation equipment, standalone inspection, packaging or sterilization services, repair, refurbishment, installation, downstream freight and all clinical activity. This environmental method uses only historical custody, metering, mass, waste and factory release status. Collect equipment-family and lot identifiers without recording design specifications, manufacturing instructions, device performance, patient data or patient materials.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.irradiation-electromedical-and-electrotherapeutic-equipment-manufacturing-services |
| classification_refs | CPC 3.0 irradiation, electromedical and electrotherapeutic equipment manufacturing services, narrower. See the manifest and canonical mapping for any acceptance decision. |
| covered_products | Separately paid first factory manufacture and accepted handback of a complete new commercial external nerve stimulation apparatus with verified continuing customer title to principal physical stock and manufactured article. |
| excluded_products | Equipment sales, part and kit supply, laboratory analytical instruments, implants, irradiation apparatus, independent checking or packaging, repair, distribution, installation and clinical activity. |
| representative_product | Paid conversion service whose handback is one complete new external electrical nerve stimulation apparatus with its own factory article identifier. |
| production_route | Customer custody intake, attributable factory conversion and integral release accounting, documented rework and disposition, and first accepted physical handback. |
| market_state | Completed factory service for a new complete commercial apparatus returned to the customer or its named agent at the factory gate. |

## 3. Reference Flow

### Functional Unit

| Field | Value |
| --- | --- |
| What | Complete the contracted factory manufacture and first accepted factory handback of one identifiable complete new external nerve stimulation apparatus. |
| How much | One service for one unique complete accepted apparatus handed back at the factory. Count the apparatus once when its signed release and authorized first physical handback are both evidenced. |
| How well | Match released complete apparatus status to the contracted article family, the traceable accepted lot and a signed acknowledgement of return to the owner or named agent. Use the release disposition without collecting the technical content of verification records. |
| How long or cycle | From first attributable custody intake through the completed factory handback, including any recorded eligible rework and prior-period activity assigned to the same closed cohort. |
| reference_flow_link | factory_conversion_service |

### Reference Flow Definition

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract factory conversion service for one accepted customer-owned external nerve stimulation apparatus |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Factory site and release window, declared complete article family and revision identifier, order and separate conversion charge evidence, verified continuing title to incoming principal stock and manufactured apparatus, matched lot and article identifiers, first authorized factory release and handback, matched cohort and site collection coverage, treatment of rework and waste |

The reference measures a completed service event. Record the physical apparatus return separately in the custody ledger and apply the ownership and burden-linking rules in sections 5 and 7. The native count property and unit group support the item basis. A compatible service product flow remains unresolved.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_first_handback | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count unique complete article IDs with qualifying signed first release and authorized physical handback. A lot-level item roster may be used where its persistent IDs or a traceable reconciled count guarantee uniqueness across release revisions and split handbacks. |
| same_cohort | all inventory rows | Declared row property | Declared row unit per reference flow | Match site, family and revision, contractual ownership and factory boundary before dividing the attributable recorded exchange quantity once by the positive first-handback count N. Use the same closed production lot cohort and declared release window for both totals. |
| stock_mass | custody and material exchanges | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use measured net physical mass at receipt, return or waste transfer. Apply recorded tare and separate packaging or temporary carriers. Convert a count to mass only with a traceable measured net mass per piece for the same material and configuration lot. |
| energy_total | factory_electricity | Electrical energy | MJ | Retain raw measured kWh and convert using 1 kWh = 3.6 MJ. Reconcile nested meters and overlapping time intervals before assigning amounts. Declare the electricity supply interface and period. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The documented intake of identified new principal physical stock into factory custody under an accepted order with verified continuing customer title and a separately recorded conversion charge. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Manufacture and first factory handback of a complete new external nerve stimulation apparatus under the Division 88 ownership and service fee model. |
| recursive_input_rule | Preserve lot-linked principal stock as a custody input. Link suppliers' documented upstream material production in the combined owner model once. Carry internal movements and rework within the same order history. |
| upstream_dataset_requirement | Use underlying supplier material and inbound transport datasets once in the combined owner system. Link measured and assigned factory supply burdens and actual waste treatment once at their respective interfaces. |
| disclosure | Declare physical site and gate, cohort and period, applicable custody and fee evidence status, material and electricity interfaces, opening and closing stock, attributable releases, waste and any unresolved inventory coverage. |

| rule_id | Applies to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_title_fee | eligible order and every constituting lot | Verify signed order and amendments recording the paid factory conversion, title to the actual principal stock and work in process, and title to completed output through authorized handback. Join these to dated receipt, lot, release, handback and paid invoice or equivalent settled-charge records. Verify that the distinct conversion charge excludes principal-stock value and a purchase price for finished apparatus. Keep proprietary evidence access-controlled and expose only audit references and status. Withhold the service claim whenever the proof chain is incomplete or contradictory. | unsd-cpc3-notes; neuraxis-2025; tasc-box-build; intertek-irvine; nevro-vention; dynatronics-2024 |
| boundary_factory | one independent contractual site | Include custody intake, attributable contracted conversion and factory verification, repeats up to the gate, and attributable pre-handoff protection and site support. End at first authorized physical handback at the factory after signed acceptance. Exclude out-of-scope activities listed in section 1 from numerator and denominator. | neuraxis-2025; tasc-box-build; jrc-ilcd-2010 |
| boundary_closed_cohort | actual release cohort | Verify site, equivalent declared complete article and revision, owner-title terms and factory boundary. Link earlier-period activity to the same cohort. Retain unresolved work and holds with their attributable activity in reconciled stock until first qualifying handback or terminal disposition. Add associated terminal failures once to the closed cohort with the same factory route and lot family. Keep abandoned orders without a defensible cohort link in a separate exception record. | neuraxis-2025; jrc-ilcd-2010 |
| boundary_physical_destinations | custody, waste and releases | Identify intact return, on-site reuse, retained stock, offsite treatment and direct discharge independently in the site ledger. Follow all measured waste to actual recipients. Record individual measured direct emissions with receiving compartment where applicable. An unknown or unmeasured applicable stream is a disclosed completeness gap. | jrc-ilcd-2010 |
| boundary_exchange_coverage | all attributable exchanges | Keep each confirmed physical material, consumable, utility, waste stream and emitted substance in its own exchange. The foreground cards define specific recognizable rows when present. Add rows for other attributable exchanges from actual evidence and document any remaining gap before dataset qualification. | jrc-ilcd-2010 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| contract_factory | Contract factory conversion and accepted apparatus handback | required | Verified complete external apparatus, separately paid owner-stock conversion and traceable first factory handback. | foreground | factory_conversion_service |

### Process: Contract factory conversion and accepted apparatus handback (`contract_factory`)

#### Inputs

##### Product flows

###### Customer-owned prepared electronic module (`owner_electronic_module`)

Where the lot contains this separately identified prepared module, record accepted intake net mass by lot and reconcile assignment, untouched returns and final disposition.

- Selected flow: Customer-owned prepared electronic module
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-notes; tasc-box-build

###### Customer-owned molded polymer enclosure (`owner_plastic_enclosure`)

Where this enclosure is separately received, measure net mass by actual polymer and custody lot. Apply separate rows if verified identities differ.

- Selected flow: Customer-owned molded polymer enclosure
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-notes; tasc-box-build

###### Separately issued sealed CR1220 primary lithium coin cell (`issued_cr1220_cell`)

Use for a separate CR1220 sealed cell issued to an eligible apparatus under the approved bill of materials. Verify lot, supplied form, unit mass and ownership. A cell already incorporated in a purchased or received electrical module remains in that module's inventory. Another size or chemistry requires its own identity.

- Selected flow: Separately issued sealed CR1220 primary lithium coin cell
- Flow property / unit: Mass / kg
- Amount rule: Attributed verified net quantity divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cr1220`
- Sources: fda-den180057-battery; panasonic-cr1220-cell; jrc-ilcd-2010

###### Electricity at the factory meter (`factory_electricity`)

Identify the actual site supply and assign meter intervals to the order according to recorded factory and shared-support activity. Retain the raw kWh split and match measured supply to a compatible electricity dataset.

- Selected flow: Electricity at the factory meter
- Flow property / unit: Electrical energy / MJ
- Amount rule: Attributable cohort exchange amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ilcd-2010

###### Corrugated fibreboard handback carton (`handback_carton`)

Record when the contractor issues this carton for protection before the factory handback. Identify customer-supplied packaging separately and exclude downstream shipping used after the gate.

- Selected flow: Corrugated fibreboard handback carton
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ilcd-2010

#### Outputs

##### Product flows

###### Contract factory conversion service for one accepted customer-owned external nerve stimulation apparatus (`factory_conversion_service`)

The paid service is quantified by one verified eligible first handback. Link the actual paid charge as eligibility evidence, with the physical article in an independent custody row.

- Selected flow: Contract factory conversion service for one accepted customer-owned external nerve stimulation apparatus
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-notes; neuraxis-2025

###### Accepted complete external nerve stimulation apparatus (`accepted_external_apparatus`)

Identify the article by the factory release and handback record. The handback is a physical custody return. Track net article mass in the custody balance without adding another service output.

- Selected flow: Accepted complete external nerve stimulation apparatus
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-48150; neuraxis-2025

###### Unused intact electronic module returned to owner (`returned_electronic_module`)

Apply when the actual intake trace shows the intact unused module leaving for the original owner under a signed return.

- Selected flow: Unused intact electronic module returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-notes; jrc-ilcd-2010

###### Unused intact molded polymer enclosure returned to owner (`returned_plastic_enclosure`)

Apply when the actual intake trace shows the intact unused enclosure leaving for the original owner under a signed return.

- Selected flow: Unused intact molded polymer enclosure returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-notes; jrc-ilcd-2010

###### Nonconforming complete external nerve stimulation apparatus returned intact (`rejected_external_apparatus`)

Record signed whole-article custody return for disposition by its owner. Exclude it from the eligible service count. Where the article leaves as waste, use the documented waste exchange instead.

- Selected flow: Nonconforming complete external nerve stimulation apparatus returned intact
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-notes; jrc-ilcd-2010

###### Unused sealed CR1220 primary lithium coin cell returned to owner (`returned_cr1220_cell`)

Use only for unused intact cells actually returned as usable property and traceable to the separate intake. Storage or internal put-back remains in the stock ledger.

- Selected flow: Unused sealed CR1220 primary lithium coin cell returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributed verified net quantity divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cr1220`
- Sources: fda-den180057-battery; panasonic-cr1220-cell; jrc-ilcd-2010

##### Waste flows

###### Segregated waste electronic module (`rejected_electronic_module_waste`)

Apply to the separately weighed rejected electronic module sent as waste to its actual receiving treatment route, including owner-directed shipment where legally designated as waste.

- Selected flow: Segregated waste electronic module
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ilcd-2010

###### Segregated molded polymer enclosure scrap (`polymer_enclosure_waste`)

Apply where a verified single-material enclosure stream is segregated and documented at the waste interface. Keep distinct materials and treatment destinations in separate exchanges.

- Selected flow: Segregated molded polymer enclosure scrap
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ilcd-2010

###### Segregated corrugated fibreboard scrap (`corrugated_board_waste`)

Apply to net board scrap assigned to the eligible route with documented waste receipt. Keep cartons handed back or retained in use separate from the disposed amount.

- Selected flow: Segregated corrugated fibreboard scrap
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ilcd-2010

No public evidence establishes transferable material, energy or waste ranges for the qualifying service. Use matched site measurements for the stated lot and disclose unmeasured applicable quantities.

###### Discarded intact CR1220 primary lithium coin cell (`discarded_cr1220_cell`)

Use for separately handled, identified intact cells actually dispatched as waste. Record net cell mass and documented receiver. A cell still in a discarded module or rejected whole device is part of that one physical waste and is not measured again as separate waste.

- Selected flow: Discarded intact CR1220 primary lithium coin cell
- Flow property / unit: Mass / kg
- Amount rule: Attributed verified net quantity divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cr1220`
- Sources: fda-den180057-battery; panasonic-cr1220-cell; jrc-ilcd-2010

## 7. Allocation and Co-product Handling

| rule_id | Applies to | rule | source_ids |
| --- | --- | --- | --- |
| alloc_trace_first | attributable site activity | Prefer a directly attributable submeter, weighing or job record. Partition production, integral checks, rechecks and site support into nonoverlapping pools. Assign each unmetered shared remainder only with an evidenced physical driver for the same measured interval, such as logged occupied station time among comparable users under similar loads. Reconcile all users and the unassigned remainder to the parent measured total. Report the measured and allocated portions and driver sensitivity. If no defensible driver is available, report an unresolved gap and withhold the result for that exchange. | jrc-ilcd-2010 |
| alloc_owner_links | customer-owned physical stock and factory return | Retain custody masses and disposition for all principal materials, including rejected material. In the linked owner model include upstream principal stock and attributable losses once via its supplier datasets, and include the incremental foreground service once. Local material/waste balances retain those physical transfers. Configure the model so the service does not import the principal-stock supply burdens a second time. If software cannot distinguish custody exchanges from purchases or production outputs, use a supporting ledger and document the interface before use. | unsd-cpc3-notes; jrc-ilcd-2010 |
| alloc_rework | repeated activity and terminal failures | Assign recorded rework and repeat verification to the original unit or lot. Deduplicate release attempts. Include associated terminal loss and attributable treatment for the closed cohort once. Keep paid conversion revenue and physical article value separate from allocation. | neuraxis-2025; jrc-ilcd-2010 |
| alloc_disposition | intact returns, reuse, waste and actual co-products | Treat unused stock as a custody return and keep on-site reuse inside the ledger. Record offsite waste treatment by actual material and fate. If a separately documented functional co-product actually exists, subdivide the measured activity where possible and document any residual causal allocation and sensitivity before using the result. Apply no default scrap credit, and count only the qualifying handbacks in N. | jrc-ilcd-2010 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Keep the collection records below in a controlled site ledger. Limit the working copy to records and nontechnical identifiers necessary for environmental accounting. Refer to protected source evidence using access-controlled references.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_title_fee | contract_factory | Eligibility and separate paid fee | Executed agreement, amendments, order acceptance and paid invoice | Order, contracting parties, site, description of complete article, signed clauses for principal input, work-in-process and complete article title, actual net conversion charge line, currency and payment reference | Authorized assessor compares signed contractual clauses and settled payment with corresponding accepted order, physical intake and handback evidence for each lot. Retain only necessary fields and audit locators in the site ledger. | order and fee currency | Each applicable order, amendment, invoice and lot | From prior intake title through physical handback and fee settlement | Contracting parties and performing factory | Establish one corroborated eligibility record per order and lot before adding its service events to N. Do not combine fees with materials balances or use them as an allocation driver. | Signed agreement, recorded amendments, payment and settlement lineage and access authorization |
| cp_first_handback | contract_factory | Complete distinct service events | Factory release register and handback acknowledgements | Site, order and lot, article family and revision, stable item ID or an item roster, recorded release status, release and physical handback timestamps, recipient authorization, superseded records and dispositions | Reconcile the original accepted release, the independent signed return acknowledgment, disposition and unique article roster. Check the record identifies a complete new apparatus and that no further apparatus manufacture is required. | item | Every recorded release, handback and status change | Intake through release cohort close, including prior-period history | Factory release and factory handback registers | Count unique qualifying first accepted and handed-back articles per closed cohort. | Signed release and handback lineage, reconciled complete-unit roster and exception log |
| cp_custody_mass | contract_factory | Physical receipts, consumption, returned stock and rejects | Incoming, issue, stock, weighing and movement ledger | Net mass, gross mass and tare where measured, lot, owner, physical identity and stage, order, timestamp, opening and closing balances, accepted-unit mass, intact returns, rejects and residual destination | Use traceable calibrated weighing or derive from actual quantities and measured net mass per piece for the same stock or finished revision lot. Inspect movements and transfers with the receiving party and tie items to releases. | kg | Each receipt, issue, product or residue exit and closing reconciliation | Matched cohort including opening stock and prior-period additions | Factory stockroom, in-scope work area and physical handback point | Reconcile the ledger by lot and material without counting a receipt already represented by opening stock. Aggregate each confirmed exchange separately over the same closed cohort. | Scale and tare records, signed transfers and authorized stock reconciliation |
| cp_meter | contract_factory | Electricity and shared site support | Facility bill, submeter records and attributable activity log | Supply interface, meter hierarchy and log quality, intervals, actual kWh, site activity, lot, driver quantity across users and unassigned remainder | Reconcile parent meter and submeters. Use measured activity intervals for direct attribution. Document the causal driver and all users for any assigned shared measured remainder. | kWh | Meter intervals covering active work, checks, repeats and shared site support | Same attributable production and release cohort, including earlier-period activity | Performing factory and documented in-boundary supply | Sum disjoint attributable kWh, preserving stage, period, directly measured, allocated and unassigned subtotals. Convert before normalization. | Raw reads and timestamps, meter status, bills, activity totals and driver rationale |
| cp_carton | contract_factory | Contractor-applied protective carton | Packaging issue and weigh records | Article lot, packaging type, actual net carton mass, issue, handback, return and scrap references | Reconcile physically issued pre-handoff cartons using weighing or same-lot measured net mass with a documented count. | kg | Each applicable issue and return | Same production and release cohort | Factory handback preparation area | Sum attributable carton mass by actual material and report waste separately. | Verified issue, mass and gate scope records |
| cp_waste | contract_factory | Waste and direct releases | Segregated weighing, treatment receipts and site monitoring ledger | Physical identity, net mass, source lot, transfer date, recipient and evidence of intended or confirmed treatment, emissions by substance and compartment when measured, missing monitoring | Link site records to each waste handoff and match destination confirmations. Keep waste transfers and direct measured releases as distinct physical exchanges. | kg | Each applicable transfer or monitoring interval | Same production and release cohort including attributable losses | Factory boundary and evidenced treatment handoff | Sum each attributable waste material and destination or each substance and receiving compartment separately. Carry missing measurements explicitly. | Waste tickets, treatment route evidence, monitoring records and authorized reconciliations |
| cp_cr1220 | contract_factory | Separately handled CR1220 cells | Approved bill of materials, receiving, stock and waste ledger | Work order and lot, cell grade and supplied form, owner, count and calibrated net mass or independently verified mass per same-lot cell, installation, rework, stock changes, returns and actual receiver | Join issue and transfer records to the apparatus cohort and trace each distinct fate. Identify module-integrated cells and intact rejected appliances to avoid duplication. | item and kg | Per issue, transfer and stock cut | Same accepted closed cohort, including retained stocks and related failures | Factory custody and confirmed waste gate | per reference flow | Storage, calibrated mass/count, actual physical receipt and recipient records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_count | factory_conversion_service, accepted_external_apparatus | Count unique complete articles after qualifying first release and actual accepted factory handback under verified title and fee terms. Require N greater than zero and reconcile the service event to the custody handback once for each ID. | cp_title_fee; cp_first_handback | N eligible completed services and N distinct physical custody returns for the cohort | unsd-cpc3-notes; neuraxis-2025 |
| calc_stock | physical mass movements | For each custody lot, reconcile opening stock plus receipts plus any recorded eligible additions against closing stock plus the mass of accepted handbacks, intact returns, terminal rejects, waste and verified losses. Reconcile the declared balance boundary, tare and incorporated contractor inputs where applicable. Record residual difference and a site-justified measurement tolerance and resolve discrepancies instead of treating them automatically as emissions. | cp_custody_mass; cp_carton; cp_waste | Signed lot-level mass reconciliation and unresolved difference, if any | jrc-ilcd-2010 |
| calc_cr1220 | issued_cr1220_cell, returned_cr1220_cell, discarded_cr1220_cell | Reconcile each eligible separately issued cell lot by count: opening stock plus receipts net of packaging and tare equals closing stock (including cells embedded in work in progress) plus cells embedded in accepted or terminally rejected articles that actually left the gate, distinct unused handbacks, separate waste and other verified exits. Do not deduct owner returns from receipts or count installation as a gate exit. Convert to mass using calibrated weights or independently weighed matching-lot unit mass times count. Pass each distinct unnormalized gate exchange to calc_mass_per_service once. Retain unexplained differences without inventing electrolyte release. | cp_cr1220; cp_first_handback | Unnormalized attributed kg by disjoint gate exchange and signed stock difference | fda-den180057-battery; panasonic-cr1220-cell; jrc-ilcd-2010 |
| calc_utilities | factory_electricity | For each shared pool assign the metered remainder using the evidenced physical driver share of the matched interval after subtracting disjoint direct loads. Require positive total eligible driver coverage across all users. Keep the unassigned balance visible. Convert attributable measured plus assigned kWh to MJ using the factor 3.6, then divide by N. | cp_meter; calc_count | MJ per reference flow at the declared factory supply interface | jrc-ilcd-2010 |
| calc_mass_per_service | all measured mass exchanges | Sum each attributable exchange on its own custody, material and treatment interface. Divide the resulting cohort total in kg by N. Keep each raw quantity and its matched denominator for reproduction. | cp_custody_mass; cp_carton; cp_waste; calc_count; calc_stock | kg per reference flow for each mass exchange | jrc-ilcd-2010 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_title_fee | every included lot | Signed terms and dated records substantiate owner title from intake through manufactured output and first handback, actual distinct settled conversion fee and a complete contracted article. | Protected clauses, order acceptance, title and receipt ledger, payment reference, signed release and handback |
| dq_gate_cohort | releases and factory activity | Reconcile intake and earlier activity, retained work in process, rework and terminal losses to the same cohort. Count each complete eligible handback once. | Persistent article and lot joins, review of superseded events, signed cohort closure |
| dq_meter_trace | attributable electricity | Check measurement period, coverage, parent-child meter overlap, physical shared driver, and reconciliation for all users. Disclose the part measured, allocated and unresolved. | Meter logs, invoices, activity and driver totals and assignment worksheet |
| dq_coverage | applicable exchanges and custody balance | Retain unit conversions, traces by lot and stream, measured residual differences, uncertainty, waste destinations and outlet coverage. A zero or absence claim needs affirmative site evidence. Identify material gaps without default substitutes. | Weighing and monitoring evidence, mass ledger, destination receipts and explicit site coverage statement |

## 9. Validation Rules

| rule_id | Applies to | rule | source_ids |
| --- | --- | --- | --- |
| validate_service_identity | order and lot eligibility | Require one independent performing factory, separately evidenced actual paid conversion charge, and continuing customer title to principal physical inputs, work in process and completed apparatus through authorized handback. Reject a title transfer on purchase or delivery, and hold unsubstantiated claims for review. | unsd-cpc3-notes; neuraxis-2025; dynatronics-2024 |
| validate_first_count | reference and handback | Require a positive unique accepted count that matches the site, article and revision, closed cohort and signed gate. Deduplicate rework, revised releases and split handbacks and exclude rejected or open items from N. | neuraxis-2025; jrc-ilcd-2010 |
| validate_coverage | foreground amount, interfaces and transfers | Require traceable units, compatible flow identities, complete applicable coverage, stock reconciliation, justified meter allocation and known material waste routes. If a material gap prevents an auditable total, flag it and withhold downstream use. Publish only permitted aggregate evidence and provenance metadata. | jrc-ilcd-2010 |
| validate_no_double_count | model linkage | Verify that the owner-material supply, conversion service, physical handback and waste treatment each play their documented role. Reconcile once across links before combining owner and factory data. | unsd-cpc3-notes; jrc-ilcd-2010 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | The foreground represents the completed service only. Use a verified dataset as a separately linked conversion module in the owner apparatus inventory. |
| allowed_use | Same external apparatus family and release state, ownership and fee model, supported site technology and verified complete factory gate. |
| excluded_use | Whole apparatus footprint, seller-owned goods production, a standalone component or patient-contact kit, clinical claims, use-phase proxy, missing fee or title eligibility, and product or medical equivalence claims. |
| required_metadata | Site and period, factory boundary, family and revision identifier, owner and contractual lane evidence status, declared count and matched release cohort, permitted evidence locators. |
| required_quality_disclosure | Measured and allocated coverage with drivers, stock and quantity reconciliation, separate owner burden interfaces, waste destinations, pending identities and unresolved data. Publish aggregate nonclinical metadata only. |
| update_trigger | Change in title or fee contract, plant, complete article family or revision, factory handback gate, support allocation, electricity or waste interface, or inventory coverage. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 481](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 physical ownership, fee basis and subclass 88747. |
| unsd-isic4-2660 | official_guidance | [UNSD ISIC Rev. 4 class 2660](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2660) | Associated electromedical manufacturing activity and the exclusion of laboratory analytical instruments. |
| unsd-cpc3-48150 | official_guidance | [UNSD CPC 3.0 subclass 48150](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/48150) | Goods classification context for the complete external electro-medical apparatus. |
| fda-external-article | official_guidance | [FDA 510(k) listing K241533](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K241533) | Identity of the non-implanted external electrical article, for scope evidence. |
| neuraxis-2025 | literature | [NeurAxis 2025 annual report and Form 10-K, pp. 34–35, 65 and F-32](https://www.sec.gov/Archives/edgar/data/1933567/000149315226019380/formars.pdf) | Actual separate factory manufacturing agreements and third-party payments, order acceptance, consignment risk and equipment title. |
| neuraxis-red-description | literature | [NeurAxis December 2024 release identifying the second device](https://neuraxis.com/2024/12/10/neuraxis-inc-announces-fda-510k-clearance-of-red-for-testing-and-evaluation-of-patients-with-chronic-constipation/) | Distinguishes the non-electrical companion contract from the relevant electrical article. |
| tasc-box-build | literature | [TASC full electronic equipment box builds](https://tasc-wa.com/electronic-box-builds/) | Independent contractor's complete-article option for medical electronics with customer-supplied material and collection of completed orders. |
| intertek-irvine | literature | [Intertek certificate 0157228 for Irvine Electronics, scope](https://www.volex.com/media/xt1ovbws/iso-13485-2016-certification-irvine-electronics-irvine.pdf) | Independent confirmation of consigned and turnkey medical box-build service capability. |
| nevro-vention | literature | [Nevro and Vention signed manufacturing and supply agreement, §§ 2.6(d), 3, 4 and appendices A, B and F](https://www.sec.gov/Archives/edgar/data/1444380/000119312516485541/d102615dex1025.htm) | Contrast between optional direct consignment, supplier procurement and product pricing and delivery terms in another device route. |
| dynatronics-2024 | literature | [Dynatronics fiscal 2024 Form 10-K, Ascentron manufacturing relationship](https://www.sec.gov/Archives/edgar/data/720875/000106299324017942/formars.pdf) | Actual finished electrotherapy product purchase excluded by the paid customer-owned conversion boundary. |
| jrc-ilcd-2010 | official_guidance | [European Commission JRC ILCD Handbook, General Guide for Life Cycle Assessment, 2010, §§ 7.4, 7.8 and 7.9](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf) | Foreground inventory boundaries, data quality and subdivision or physical allocation. |
| fda-den180057-battery | official_guidance | [U.S. FDA IB-Stim De Novo summary DEN180057](https://www.accessdata.fda.gov/cdrh_docs/reviews/DEN180057.pdf#page=3), Table 1. | Identifies a CR1220 cell in the original described device configuration. Verify the actual approved model and supply at the factory. |
| panasonic-cr1220-cell | handbook | [Panasonic Energy CR1220 product specification](https://energy.panasonic.com/na/business/products/lithium/coin-cr-standard/models/CR1220). | Identifies the sealed primary lithium coin-cell format. Catalogue quantities and supplier assignment are not adopted. |
