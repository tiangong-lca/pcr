---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.electric-lighting-equipment-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Toll manufacture of table luminaires from customer-owned glass bottles

## 1. Scope and Applicability

Use this PCR for separately paid manufacture in a fixed workshop of a new standalone conventional corded household table luminaire. The customer already owns and supplies an identified, clean, empty, previously non-electrical glass wine or other beverage bottle as the principal physical body. The same customer retains title to the bottle and the resulting luminaire throughout conversion. The service begins at documented workshop intake and ends at the first accepted physical handback to the customer or authorized recipient, after the agreed conformance and safety evidence is recorded. Handover to a carrier alone does not establish acceptance. Offsite transport to or from the workshop remains outside this foreground inventory, including when delivery evidence closes the order.

CPC 3.0 Division 88 defines the fee, physical-input ownership and output ownership conditions, and the electric lighting subclass refers to that note. ISIC Rev. 4 class 2740 includes manufacture of table lighting fixtures and distinguishes manufacture of glass parts and current-carrying wiring devices. The Wax / Wine product listing documents a distinct purchase route requiring the customer's own wine bottle and describes a corded luminaire supplied without the removable light source. Shannon Lamp Service distinguishes owner-bottle manufacture in its workshop from sales of stock lamps. Stage Left Lux documents separately charged conversion of supplied objects, inspection before return, and a completed customer whisky-bottle table-light project. The published offers and case substantiate the route. Site order, title and acceptance records establish eligibility for a particular job. See `unsd-cpc3-notes-2025`, `unsd-isic4-lighting`, `wax-wine-custom-bottle`, `shannon-bottle-lamps`, `stage-left-conversion` and `stage-left-whisky-bottle`.

Exclude provider-owned bottles and finished-goods sales, custom design alone, repair or rewiring of existing lights, freestanding accessories or shades, wiring devices and bulbs sold separately, battery or networked lighting, built-in fixtures, on-site installation, outbound and inbound freight, use and end of life. A replaceable bulb excluded by the accepted supply configuration remains outside the handed-back product. Include the attributable workshop inspection and any actual inspection consumables. Model the released luminaire configuration, including a shade if the acceptance specification includes it.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.electric-lighting-equipment-manufacturing-services |
| classification_refs | The manifest's CPC 3.0 relation is narrower, covering a single route within electric lighting equipment manufacturing services. Consult the canonical mapping for the acceptance decision. |
| covered_products | First manufacture for a separate service fee of a standalone corded household table luminaire with a customer-owned non-electrical beverage bottle as the principal physical body. |
| excluded_products | Own-stock finished goods, other household objects, replacement shades, wiring devices and bulbs sold separately, design-only services, rewiring, repairs, installation and other lighting routes. |
| representative_product | The paid service delivering one first-accepted corded glass-bottle table luminaire. |
| production_route | Owner-bottle intake, preparation, first assembly, agreed conformance and safety evidence, packing where needed, and accepted handback. |
| market_state | Completed manufacturing service at first accepted handback, linked to physical transfer of the customer-owned fixture. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | First toll manufacture from a qualifying customer-owned glass beverage bottle into a complete standalone corded household table luminaire. |
| How much | One accepted table luminaire. |
| How well | The same bottle is retained as the principal body, the released configuration meets the order-specific acceptance conditions, and documented conformance, safety disposition and actual customer acceptance bind to the same fixture. |
| How long or cycle | One completed intake-to-first-accepted-handback cycle. Use a closed cohort that retains attributable failed and reworked attempts. |
| reference_flow_link | reference_product |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted customer-bottle table luminaire manufacturing service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | service order and separate manufacturing charge; continuous customer title to identified clean empty previously non-electrical glass beverage bottle and resulting fixture; bottle and job and fixture identifiers; site and reporting period and compatible released configuration; included shade and removable bulb status; agreed acceptance evidence and authority and actual first handback; energy and stock and packaging and residual coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| first_accepted_count | reference_product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each eligible fixture identity once, after accepted handback. Retain cancelled, rejected, held and reworked events in the job ledger. Earlier inspection, reinspection, packing and dispatch events add no count. |
| physical_transfer_mass | accepted_fixture | Mass | kg | Weigh the net handed-back fixture in its accepted configuration using checked tare. Exclude packing and separately supplied bulbs or accessories. Keep the as-received bottle mass and the released fixture mass as distinct measurements. |
| workshop_energy | site_electricity | Energy | kWh | Use measured active electrical energy for workshop work, inspection and attributed support. Preserve the original readings, intervals and attribution. Convert kWh to MJ by 3.6 MJ per kWh when the dataset requires MJ. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Matched workshop receipt of the labelled, clean, empty, previously non-electrical owner bottle with title, condition and intended scope recorded. |
| starting_condition_role | Document the owner bottle as an incoming physical material transfer for a billed service. |
| product_classification_scope | A first-manufacture order for a new corded household table luminaire using the identified owner bottle as the principal body. |
| recursive_input_rule | Track parts issued and constituent materials by actual identity. Track WIP, replacements and internal returns in the shop ledger with final outward disposition recorded once. |
| upstream_dataset_requirement | Identify providers of attributable new parts, consumables, release packaging, electricity and treatment. Link the owner's bottle inventory once under the consuming study's disclosed prior-life convention. |
| disclosure | Identify workshop and order cohort, title and gate evidence, actual included configuration, exclusions, meters and stock reconciliation, and eventual material fate. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_owner_acceptance | order, body and release | Require a separate manufacturing charge, continuous customer title, the identified bottle as principal body, and actual accepted handback after recorded conformance and safety disposition. Keep physical transfer distinct from the billed service. | `unsd-cpc3-notes-2025`; `wax-wine-custom-bottle`; `stage-left-conversion` |
| boundary_workshop | workshop foreground | Include actual receipt, handling, preparation, conversion, first inspection, pre-acceptance rework, attributable support and handback packaging. Segregate separately sold goods, design-only orders, repair work, other manufacturing and separately modelled freight or field activities. The order record identifies intact-bottle mounting, dry work or wet glass work actually performed. Classify the selected subroute using shop evidence. Do not assume any cut, coolant or environmental release from a bottle-lamp sale. | `unsd-isic4-lighting`; `shannon-bottle-lamps`; `stage-left-conversion`; `eu-ilcd-general-lca` |
| boundary_residuals | residuals and release pathways | Link unused and rejected customer returns to actual custody and keep them distinct from disposal. Classify documented waste sent to a receiver by material and fate. Create separate atomic flows for actual wastewater to treatment and each evidenced direct release to a receiving compartment where applicable. | `unsd-cpc3-notes-2025`; `eu-ilcd-general-lca` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| bottle_luminaire_manufacture | Owner-bottle table luminaire manufacture and first handback | required | One fixed workshop and a closed cohort of eligible fee orders with a compatible release configuration. | Gate-to-gate manufacture, inspection and accepted handback. | reference_product |

This is one foreground process. Retain distinct order, shop activity, stock, inspection, handback and waste ledgers. The example component and packaging cards apply when the named item is documented. Add one atomic row for each other material or flow actually used or discharged, including consumables, packaging and distinct wastes where present. Record evidence of absence separately from missing data. Published sources provide no representative quantities or ranges for component stock use, operating or inspection power, yield or waste.

### Process: Owner-bottle table luminaire manufacture and first handback (`bottle_luminaire_manufacture`)

#### Inputs

##### Product flows

###### Customer-owned empty glass beverage bottle (`owner_bottle`)

Trace and weigh each actual owner bottle assigned to the closed cohort at intake, excluding transport packing. Record the mass once even when the same bottle is reworked.

- Selected flow: Customer-owned empty glass beverage bottle
- Flow property / unit: Mass / kg
- Amount rule: Net intake bottle mass divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `wax-wine-custom-bottle`; `shannon-bottle-lamps`

###### Purchased cord set supplied with the luminaire (`corded_set`)

Use for a bought-in cord set documented as a single stock item. If different parts are stocked separately, represent the actual issues separately. Include parts consumed in failed attempts and remove unused parts returned to shop stock.

- Selected flow: Purchased cord set supplied with the luminaire
- Flow property / unit: Mass / kg
- Amount rule: Net mass of the recorded cord-set issues divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `wax-wine-custom-bottle`; `eu-ilcd-general-lca`

###### Rubber bottle-neck lamp-holder adapter (`rubber_bottle_neck_adapter`)

Use only when the actual neck holder is independently issued from stock as an identified rubber adapter. A kit component already represented with the supplied holder is not an additional product exchange.

- Selected flow: Rubber bottle-neck lamp-holder adapter
- Flow property / unit: Mass / kg
- Amount rule: Attributable and verified net amount in kg divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `westinghouse-bottle-adapter`

###### Municipal water for wet bottle-glass work (`wet_glass_municipal_water`)

Use only with documented wet glass work and municipal makeup water. Count new added water; internal recirculation is reconciled in the work ledger.

- Selected flow: Municipal water for wet bottle-glass work
- Flow property / unit: Volume / m3
- Amount rule: Attributable and verified net amount in m3 divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `doe-glass-wet-work`

###### Purchased replaceable-bulb holder (`lamp_holder`)

Use where a distinct holder is drawn from stock. Distinguish installed, failed, and unused returned quantities. An item already included in a verified assembly stock item remains within that assembly.

- Selected flow: Purchased replaceable-bulb holder
- Flow property / unit: Mass / kg
- Amount rule: Net mass of distinct holder issues divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `wax-wine-custom-bottle`; `stage-left-conversion`

###### Purchased table luminaire shade (`lamp_shade`)

Use for an identified purchased shade where included in the order. Track the actual model and stock. Use the appropriate production inventory for any attributable in-house shade and separate unrelated or separately sold shades.

- Selected flow: Purchased table luminaire shade
- Flow property / unit: Mass / kg
- Amount rule: Net mass of attributable purchased shade issues divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `shannon-bottle-lamps`; `eu-ilcd-general-lca`

###### Single-use corrugated handback carton (`packing_carton`)

Use when a single-use corrugated carton is issued for handback. Record other packaging by actual material and evidence. Count reusable packaging supply by documented usage and replacement, and record all packing separately from the fixture net mass.

- Selected flow: Single-use corrugated handback carton
- Flow property / unit: Mass / kg
- Amount rule: Mass of single-use corrugated cartons consumed divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eu-ilcd-general-lca`

###### Purchased grid electricity delivered to the workshop (`site_electricity`)

Use when supplied from the grid. Capture actual preparation, assembly, inspection and attributable shared load, including repeat work, under the matching meter windows.

- Selected flow: Purchased grid electricity delivered to the workshop
- Flow property / unit: Energy / kWh
- Amount rule: Reconciled attributable meter kWh divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eu-ilcd-general-lca`

#### Outputs

##### Product flows

###### Accepted customer-bottle table luminaire manufacturing service (`reference_product`)

One paid service unit equals the first accepted handback of one qualifying new table luminaire. Link the same job to the outgoing physical fixture.

- Selected flow: Accepted customer-bottle table luminaire manufacturing service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`; `stage-left-conversion`

###### Accepted glass-bottle table luminaire returned to its owner (`accepted_fixture`)

Record the accepted net configuration and owner custody under the same job and fixture ID. Separately identify packaging and any separately supplied bulbs and accessories. This transfers the physical fixture for downstream linkage.

- Selected flow: Accepted glass-bottle table luminaire returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Sum of actual accepted net fixture mass divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`; `stage-left-conversion`

###### Usable unconverted glass bottle returned to its owner (`unconverted_return`)

Use for an actual usable bottle returned from an eligible but unsuccessful or cancelled closed job. If an altered or rejected article is returned, record it separately by actual condition and disposition.

- Selected flow: Usable unconverted glass bottle returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Net mass of usable unconverted bottles actually returned divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`; `eu-ilcd-general-lca`

##### Waste flows

###### Separated glass-drilling sludge sent to treatment (`glass_drilling_sludge`)

Count only separately dewatered wet-drilling solids with a dedicated waste receipt and weighed wet mass basis. Glass chips or residue already included in the aggregate waste or liquid transfer are not counted again.

- Selected flow: Separated glass-drilling sludge sent to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable and verified net amount in kg divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `doe-glass-wet-work`

###### Glass-drilling wastewater sent to treatment (`glass_wet_work_wastewater`)

Count only measured process water actually handed over for treatment, including any suspended material carried by that transfer. Separate retained recirculation inventory, independently transferred solids, and any verified direct discharge.

- Selected flow: Glass-drilling wastewater sent to treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable and verified net amount in m3 divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `doe-glass-wet-work`

###### Segregated glass residue sent to a waste receiver (`glass_waste`)

Use for glass fragments, offcuts or broken bottles where segregated and actually transferred as waste. Document owner disposal authorization where applicable and record the receiver and treatment route.

- Selected flow: Segregated glass residue sent to a waste receiver
- Flow property / unit: Mass / kg
- Amount rule: Net mass of transferred segregated glass waste divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eu-ilcd-general-lca`

###### Segregated discarded electrical components (`electrical_waste`)

Record damaged or replaced electrical components actually transferred to a documented receiver. Distinguish material or hazardous categories where evidenced and required.

- Selected flow: Segregated discarded electrical components
- Flow property / unit: Mass / kg
- Amount rule: Net mass of separately transferred discarded electrical components divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eu-ilcd-general-lca`

###### Rejected assembled fixture sent to waste treatment (`mixed_fixture_waste`)

Use when a failed assembled unit leaves as one waste article. If components are segregated before handoff, record each actual waste instead of an intact assembled unit. Do not count an owner return or held unit as waste sent out.

- Selected flow: Rejected assembled fixture sent to waste treatment
- Flow property / unit: Mass / kg
- Amount rule: Net mass of rejected assembled units transferred to a waste receiver divided by N.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eu-ilcd-general-lca`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocate_closed_cohort | directly attributable activities | Attribute actual preparation, assembly, initial inspection, rejection, rework and retesting to the matching job. Isolate open jobs as work in process and bring their recorded carryover into the closed cohort once. Assign resources and residuals of failed eligible jobs to the cohort of the same route and configuration. A cohort without a positive accepted count cannot produce a normalized dataset. | `eu-ilcd-general-lca` |
| allocate_shared_support | shared electricity and equipment | Prefer separately measured activities. For unavoidable shared loads, use a documented physical driver matched to the interval, such as measured equipment energy or logged active time with metered load. Reconcile attributed shares across eligible jobs, open jobs and other work to the measured interval. Identify unresolved loads and show sensitivity if the driver materially affects the result. | `eu-ilcd-general-lca` |
| allocate_transfers | returned property and residuals | The owner-bottle receipt and returned fixture form a linked material chain within one paid service. A usable customer return or recorded scrap transfer adds no service unit or automatic recycling credit. If a true marketable co-product exists, document its function and quantity and apply the consuming study's declared multifunctionality method. | `unsd-cpc3-notes-2025`; `eu-ilcd-general-lca` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_release | bottle_luminaire_manufacture | reference service and owner custody | service order and handback ledger | order, itemized fee and payment or settlement record; customer title terms; bottle and fixture IDs; bottle condition; accepted configuration; inspection reference and disposition; authorized acceptance, time and first handback; rejected, cancelled, held and rework IDs | Link owner receipt and separate charge to the same fixture and approved conformance record. Verify actual first customer acceptance with signed handback or matched delivery and dated customer acceptance. | item | each receipt, status change and handback | receipt to first accepted handback or documented close of each eligible job | identified fixed workshop and its associated handbacks | count unique first acceptances for the closed cohort; retain other states separately | order terms, fee or settlement record, intake evidence, inspection record and accepted receipt reconciled by job and fixture ID |
| cp_stock_mass | bottle_luminaire_manufacture | physical inputs, inventory and fixture transfer | stock and tare ledger | lot or item IDs; actual packages and components; opening, receipt, issue, stock return and closing records; net and tare weight; linked fixture and configuration | Reconcile component issues and unused shop stock returns against lot records. Weigh the bottle and released fixture separately with checked tare. Weigh packaging separately and retain actual supplier identification and measured or documented lot mass. | kg | each receipt, stock movement and packing or release event | all activity for matching closed jobs, including recorded carryover | identified site, assigned stores and outbound packing point | match transactions and net masses by job and material, separating owner property from purchased stock | stock tickets, supplier records, checked weighing and reconciliation report |
| cp_meter | bottle_luminaire_manufacture | workshop electricity | electricity submeter and activity log | meter ID and scope; supply provider; opening and closing readings or interval kWh; timestamps; activities and job IDs; shared driver readings and other loads | Use a checked submeter or portable energy meter for actual activities including the first conformance assessment and retries. Match nonoverlapping intervals to activity and reconcile shared loads to total measured consumption. | kWh | each eligible metered activity or shared interval | logged work for the closed cohort, including recorded carryover | workshop supply and separately identified equipment or circuits | sum direct amounts and measured shared amounts attributed by documented physical driver | meter checks, raw readings, activity logs and share reconciliation |
| cp_fates | bottle_luminaire_manufacture | returns, waste and observed releases | residual and discharge ledger | job and residual ID; form and composition; net mass; custody, held or reused status; receiver and fate; substance and compartment if released; date and quantity; actual mount and glass-work mode, meter/reset, water additions and inventory, sludge tare and moisture where applicable, outflow, distinct receiver and known outlet | Reconcile bottle, fixture and residual IDs to actual owner receipts and segregated waste receipts. Record recipient, fate and any evidenced direct release using site records. Document evidence for zero or unavailable coverage separately. | kg or measured flow unit, m3 | each movement or documented release interval | all activity and fate records attributed to the closed cohort | site storage, owner handback and licensed or otherwise documented receivers | sum distinct outward flows by identity, destination and fate; reconcile internal stock separately | tare records, custody log, waste receipts, discharge evidence and discrepancy register |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_first_accepted | reference_product | Count unique qualifying first accepted handbacks in the closed cohort as N. Deduplicate repeated releases and identify failures without service count. | cp_order_release | N, accepted item count | `unsd-cpc3-notes-2025`; `stage-left-conversion` |
| calc_material_balance | material inputs, transfers and residues | For each material and owner or shop stock ledger, reconcile opening plus incoming amounts against closing stock, embodied material in accepted fixtures, owner returns, and physical waste or documented releases. Cancel internal movements. Reconcile accepted fixture net mass against constituent masses with packaging excluded. Record unexplained differences and measurement uncertainty separately. | cp_stock_mass, cp_order_release, cp_fates | distinct material mass totals and gaps | `eu-ilcd-general-lca` |
| calc_mount_and_wet_glass | rubber_bottle_neck_adapter; wet_glass_municipal_water; glass_drilling_sludge; glass_wet_work_wastewater | Record the mount separately only if independently issued and reconcile installed, unused, and discarded amounts. For actual wet work reconcile metered additions and opening volume to closing volume, transfer and evidenced losses. Subtract tare from measured sludge transfer, retain its wet mass basis and moisture, and separate liquid or solids only as documented by mutually exclusive receiving records. If a combined liquid carries sludge, record one measured liquid transfer. Confirm any distinct direct release separately at its actual receiving compartment. Pass raw amounts to normalization by N. | cp_stock_mass; cp_fates; calc_first_accepted | raw attributed kg and m3 for matched orders | `westinghouse-bottle-adapter`; `doe-glass-wet-work` |
| calc_meter_total | site_electricity | For each metered interval sum exclusive direct readings and the eligible share of common metered energy. Reconcile across all activities within the interval and retain separate unassigned quantities. | cp_meter, cp_order_release | attributable kWh and reconciliation | `eu-ilcd-general-lca` |
| calc_per_accepted_item | all foreground inventory rows | Divide each reconciled exchange total by positive N once, preserving its numerator unit. Include measured burdens of attributable failed and reworked attempts and exclude pending job quantities until the closed cohort admits them. | N; cp_stock_mass; cp_meter; cp_fates | each exchange per 1 item reference flow | `eu-ilcd-general-lca` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_title_and_gate | scope and accepted count | Verify principal body and title continuity, separate manufacturing charge, actual first accepted handback, and the applicable conformance and safety disposition for each counted fixture. | contract, invoice, identified bottle receipt, fixture records and accepted handback |
| dq_matched_workshop | stock, utilities and rejects | Use matched activity and release cohorts, verified meters and tare, traceable supplies and actual residual destinations. Disclose noncoverage, measured absence, WIP, estimated shares and unresolved differences separately. | interval records, scales, work logs, stock reconciliation and transfer or waste receipts |
| dq_native_links | portable inventory | Before interoperable release verify the compatible native service and actual atomic exchange identities and relevant provider or receiving compartment. Preserve the traceable owner chain without duplicating the service or upstream bottle burdens. | native reference and exchange records, disclosed prior-life convention, custody evidence and coverage ledger |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_eligibility | every attributed order | Reconcile intake ID, order, separate service charge and continuous title. Confirm the previously non-electrical glass beverage bottle is the principal body of the first complete corded table fixture. Hold unresolved ownership, principal body or split-charge cases for review. | `unsd-cpc3-notes-2025`; `unsd-isic4-lighting`; `wax-wine-custom-bottle` |
| validate_acceptance | service denominator and transfer | Independently reproduce positive N from distinct first handbacks with conformance disposition and actual acceptance. Confirm the declared detachable accessories and net fixture measurement. Keep failed, held and repeated events out of N. | `stage-left-conversion`; `eu-ilcd-general-lca` |
| validate_reconciliation | resources, residuals and normalization | Reproduce electricity, stock, transfer and waste totals and normalization for the matching closed cohort. Verify no overlaps, measured or documented fate, separate missing evidence marks and review of unresolved material discrepancies. | `eu-ilcd-general-lca` |
| validate_interoperable_release | published inventory | Require verified exchange identity and basis, required providers and receiving compartments, boundary completeness and an owner-transfer link. Hold release when missing or materially unresolved foreground evidence prevents a reproducible dataset. | `unsd-cpc3-notes-2025`; `eu-ilcd-general-lca` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Workshop conversion inventory per accepted customer-bottle table luminaire, linked to the separately tracked owner asset. |
| allowed_use | Gate-to-gate modelling for a comparable fixed workshop, titled owner-bottle route, scope and fixture configuration with matched source coverage. |
| excluded_use | Inventory for traded lamps, repair, installation, safety certification, lifetime performance, lighting provision and avoided new-product or waste claims. |
| required_metadata | Order and fee eligibility, continuous title, fixture configuration, inspection and actual acceptance evidence, workshop and cohort, net measurements, shared drivers, source coverage and disposal routes. |
| required_quality_disclosure | Stock, meter, weighing, acceptance and fate coverage; uncertainty; unavailable measurements or compatible native flows; prior-life convention and limits on representativeness. |
| update_trigger | Change in title or fee terms, principal body, workshop route, fixture family, acceptance gate, relevant meter or supply coverage, or residual treatment. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 473 and 482](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=482) | Fee and title conditions for Division 88 and the subclass's cross-reference. |
| unsd-isic4-lighting | official_guidance | [UN Statistics Division, ISIC Rev. 4 class 2740](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2740) | Table luminaire manufacture and distinction from making glass parts or current-carrying wiring devices. |
| wax-wine-custom-bottle | literature | [Wax / Wine, Custom Order Wine Bottle Lamp](https://waxwine.co.uk/products/custom-order-wine-bottle-lamp) | Separate order listing requiring the customer's own bottle and describing a corded configuration without its removable bulb. |
| shannon-bottle-lamps | literature | [Shannon Lamp Service, Custom Kentucky Bourbon Bottle Lamps](https://www.shannonlamp.com/ky-bourbon-lamps) | Workshop manufacture using the customer's bottle, distinguished from finished stock sales, and evidence of components and shade choices. |
| stage-left-conversion | literature | [Stage Left Lux, Upcycled Lighting Conversion Service](https://www.stageleftlux.co.uk/lighting-conversion-upcycling-service) | Separate fee-based owner-object conversion, first inspection and return. The provider's wider technologies extend beyond this PCR. |
| stage-left-whisky-bottle | literature | [Stage Left Lux, Johnnie Walker Whisky bespoke upcycled bottle lamp](https://www.stageleftlux.co.uk/recent-projects/jonnie-walker-bottle-lamp) | Completed commissioned bottle-based table light at a named workshop. The example includes a supporting frame, so confirm principal-body scope separately for each order. |
| westinghouse-bottle-adapter | literature | [Westinghouse 7002500](https://westinghouse.com/products/lighting-accessories-light-fixture-accessories-lamp-accessories-and-hardware-make-a-lamp-kit-7002500-aspx) | Shows optional separately identifiable rubber adapters, without proving the actual trade order. |
| doe-glass-wet-work | official_guidance | [U.S. DOE, Energy and Environmental Profile of the U.S. Glass Industry, p. 92 of PDF](https://www.energy.gov/sites/prod/files/2013/11/f4/glass2002profile.pdf#page=92) | Illustrates wet drilling using water and particulates; no workshop quantities provided. |
| eu-ilcd-general-lca | official_guidance | [European Commission JRC, ILCD Handbook, General Guide for LCA, JRC48157, 2010](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | General foreground boundary, partitioning, data collection, inventory quality and allocation. |
