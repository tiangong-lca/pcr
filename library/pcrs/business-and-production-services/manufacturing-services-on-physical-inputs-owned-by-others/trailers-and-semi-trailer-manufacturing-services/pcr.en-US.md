---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.trailers-and-semi-trailer-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract manufacture of new fixed-deck tractor-drawn cargo trailers

## 1. Scope and Applicability

Use this PCR for retrospective environmental inventory of separately paid workshop manufacture of a new, complete, non-self-propelled trailer for dry cargo, with a fixed load deck and an identified tractor-drawn configuration. The principal already owns the unused, identified trailer chassis frame or prepared chassis-frame stock before issue. The frame or stock must form the principal structure of the new trailer. The principal retains title to that material and to the resulting trailer through conversion, first factory acceptance and actual handback. The workshop may supply ancillary inputs when their incorporation is part of the conversion work and the workshop does not separately sell a finished body or trailer. Establish all these facts for the same order from contract, fee, material custody and release records.

The Division 88 note and CPC 3.0 subclass 88812 govern this fee-based manufacturing service. CPC 3.0 subclass 49229 describes the physical finished goods class relevant to the scoped configuration. Class 4923, including subclass 49232, distinguishes separately supplied parts such as an incomplete trailer frame. ISIC Rev. 4 class 2920 includes manufacture of trailers and semi-trailers. ISIC Rev. 4 class 2821 and CPC 3.0 subclass 44160 distinguish self-loading or self-unloading agricultural trailers. A tractor-drawn fixed-deck trailer that only carries cargo remains within the selected physical boundary when it serves a farm (`unsd-cpc3-trailer-services`, `unsd-cpc3-trailer-goods`, `unsd-isic4-trailers`, `unsd-isic4-agricultural-machinery`).

The Ramakrishna Industries tribunal decision records actual job-work manufacture of tractor-drawn trailers and reviews buyer-supplied materials and separately recorded job charges. It found the buyer-supplied material insufficient as the basis for valuing the complete trailers. The decision leaves exact stock, configuration, continuous title and first handback for individual orders unreported. The Adithya Automotive appellate ruling describes a retained-title work scenario and expressly includes trailers in the commercial scope it addresses. It does not identify a completed order for the precise fixed-deck configuration. Sonalika's product information independently distinguishes fixed-deck and tipping tractor trailers and identifies a chassis, cargo platform and running gear. No product specification on that page establishes the terms of a manufacturing service or a foreground quantity (`cegat-ramakrishna-trailers-1998`, `gstc-adithya-job-work-2021`, `sonalika-fixed-deck-trailer`).

Exclude incomplete bodies or parts, provider-owned goods manufacture and sales, joint outputs that include the towing tractor or truck, motorized vehicles and body building on them, semi-trailers in this narrow method, tipping, self-loading or self-unloading equipment, pressure and liquid tanks, caravans, repair, refurbishment, modification of an already complete trailer, independent testing services and transport services. Factory finish or checks carried out under the same conversion order belong inside the gate when applicable. Use the rules for inventory accounting and document evidence of acceptance without claiming design approval or roadworthiness.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.trailers-and-semi-trailer-manufacturing-services |
| classification_refs | CPC 3.0 88812, narrower paid factory manufacture of complete new fixed-deck tractor-drawn dry-cargo trailers |
| covered_products | Workshop conversion of an unused principal-owned trailer chassis frame or prepared chassis-frame stock to a new complete non-self-propelled fixed-deck dry-cargo trailer |
| excluded_products | Standalone frames, bodies or parts, provider-owned trailer sales, tow vehicle bundles, semi-trailers, self-loading or self-unloading equipment, tank trailers, repair and use |
| representative_product | One identified fixed-deck dry-cargo trailer with a complete chassis, running gear and load deck, returned without the tractor |
| production_route | Same-order custody receipt, frame and cargo platform work, integration, applicable finishing, inspection and correction, first accepted factory handback |
| market_state | Completed paid conversion service at first accepted handback of the principal-owned complete new trailer |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Contract manufacture and first accepted factory handback of a new complete fixed-deck tractor-drawn dry-cargo trailer from principal-owned stock |
| How much | 1 item of accepted manufacturing service |
| How well | Complete agreed trailer configuration, identified to the order and accepted under its documented factory release criteria |
| How long or cycle | One workshop cycle from receipt of qualifying principal stock to first accepted physical handback |
| reference_flow_link | `trailer_manufacturing_service_out` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract manufacturing service for a new fixed-deck tractor-drawn cargo trailer |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Principal and workshop roles, order and separately payable conversion fee, title through first handback, incoming stock type and identifiers, finished trailer identifier and configuration revision, fixed deck and separate tractor, site and cohort dates, acceptance and physical custody evidence, correction and residual responsibility |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_first_trailer_release` | reference service and custody handback | Number of items | item | Count each complete new trailer with its first accepted handback once by unique identifier. Count a trailer accepted after in-scope correction once. Exclude repeats, unfinished stock, holds, final rejects and post-acceptance returns. |
| `measure_stock_and_fates` | input, custody and residual reconciliation | Number of items or mass according to exchange | item, kg | Reconcile identifiable parts by count and specification. Use measured net mass after tare for weighed inputs, installed material balance where available and treatment flows. Keep each measurement in its native unit. Mass, fee, time and parts counts do not convert to service items. |
| `meter_site_energy` | attributable workshop electricity | Energy | kWh, MJ | Record kWh with the meter hierarchy and exact intervals. Where needed, convert the same energy with 1 kWh = 3.6 MJ. Include purchased electricity for internal compressed air once. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented receipt into the workshop's physical custody of unused identified principal-owned trailer chassis frame or prepared chassis-frame stock for an identified order |
| starting_condition_role | Physical entry of the principal's structural inputs into the outsourced conversion foreground |
| product_classification_scope | Separately charged conversion completed at the first accepted physical handback of one new fixed-deck dry-cargo trailer, without the tractor |
| recursive_input_rule | Trace internal issues, returns, held work and corrections by order and lot. Cancel internal transfers at the consolidated shop boundary. Record actual external transfers on the corresponding custody or waste ledger. |
| upstream_dataset_requirement | The linked principal product system accounts for upstream production of its materials once. Account for actual service-provider supplies and authorized waste treatment once. Declare each linkage and avoid booking the same material burden to both systems. |
| disclosure | Site and period, configuration and incoming condition, fee and title evidence, acceptance and handback, utility and waste coverage, allocation trails, cutoffs and missing data |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_order_eligibility` | each converted trailer | Match the retained-title principal structure, fee line, complete unpowered trailer and accepted handback in one order. Ownership of drawings or minor parts alone does not establish physical-input eligibility. Exclude body-only sales and towing-vehicle bundles. | `unsd-cpc3-trailer-services`; `unsd-cpc3-trailer-goods`; `cegat-ramakrishna-trailers-1998`; `gstc-adithya-job-work-2021` |
| `boundary_actual_work` | workshop manufacturing foreground | Include attributable receipt, handling, assembly and relevant fabrication and factory finish, plus inspection, pre-acceptance correction and residual handling in this order. Keep upstream principal-stock manufacture, off-site transport, registration, use, and post-handoff work outside this workshop gate. | `unsd-isic4-trailers`; `sonalika-fixed-deck-trailer`; `eu-pef-method-2021` |
| `boundary_custody_and_service` | factory release and handback | Close at first accepted physical handback of the complete trailer for the same order. Record the physical transfer separately in the principal custody ledger. Use it as a linked material handoff rather than a second valued output, burden or service count. | `unsd-cpc3-trailer-services`; `gstc-adithya-job-work-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `trailer_custody` | Principal stock receipt and custody | required | Every qualifying cohort | Contract, input identity, issue and actual return | 1 item reference flow |
| `trailer_conversion` | Workshop manufacture and correction | required | Every qualifying cohort | Attributable assembly, fabrication, applicable finish, electricity, inputs and pre-acceptance correction | 1 item reference flow |
| `trailer_handoff` | First accepted release and residual disposition | required | Every qualifying cohort | Acceptance, custody handback and residual destination evidence | 1 item reference flow |

The cards below specify representative atomic exchanges. Add the actual input or output for each additional material, finish, fuel, packaging item, emission or waste when present. Identify any measured or estimated elementary emission by substance and receiving compartment. Report verified absence separately from missing or unmeasured activity.

### Process: Principal stock receipt and custody (`trailer_custody`)

#### Inputs

##### Product flows

###### Unused steel trailer chassis frame (`trailer_frame_in`)

Count separately identified incoming principal-owned frames. Join source lot, issue and return records to the order. Use the structural stock card for loose material that has yet to form a frame.

- Selected flow: Unused steel trailer chassis frame
- Flow property / unit: Number of items / item
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `sonalika-fixed-deck-trailer`

###### Carbon steel section for the trailer chassis frame (`frame_steel_section_in`)

If the principal issues this structural stock, measure received and incorporated mass by specification. Count material already in a received frame only with that frame.

- Selected flow: Carbon steel section for the trailer chassis frame
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `cegat-ramakrishna-trailers-1998`

#### Outputs

##### Product flows

###### Unused steel trailer chassis frame returned to principal (`unused_frame_return`)

Count conforming unused frames actually handed back to the principal and trace retained frames in closing stock.

- Selected flow: Unused steel trailer chassis frame returned to principal
- Flow property / unit: Number of items / item
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-trailer-services`

### Process: Workshop manufacture and correction (`trailer_conversion`)

#### Inputs

##### Product flows

###### Carbon steel sheet for the cargo deck (`deck_steel_sheet_in`)

Measure actual attributable net mass. Record grade, gauge and whether the sheet was issued by the principal or purchased by the workshop. Record offcuts separately.

- Selected flow: Carbon steel sheet for the cargo deck
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `sonalika-fixed-deck-trailer`

###### Unpowered trailer axle assembly (`trailer_axle_in`)

Count separately issued unpowered axle assemblies by specification. Account for an axle already contained within an incoming frame with the frame receipt.

- Selected flow: Unpowered trailer axle assembly
- Flow property / unit: Number of items / item
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `sonalika-fixed-deck-trailer`

###### Grid electricity (`grid_electricity_in`)

Record attributable metered grid electricity including line use and measured common support allocations. Reconcile parent and subsidiary meters.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

### Process: First accepted release and residual disposition (`trailer_handoff`)

#### Outputs

##### Product flows

###### Contract manufacturing service for a new fixed-deck tractor-drawn cargo trailer (`trailer_manufacturing_service_out`)

Count one service item when the same order verifies a separate fee and first acceptance and handback of the complete trailer.

- Selected flow: Contract manufacturing service for a new fixed-deck tractor-drawn cargo trailer
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-trailer-services`

###### Accepted new fixed-deck tractor-drawn cargo trailer (`accepted_trailer_custody_out`)

Record physical custody handback in its own ledger, linked to the same acceptance. Count the burden and billable service once.

- Selected flow: Accepted new fixed-deck tractor-drawn cargo trailer
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-trailer-goods`

##### Waste flows

###### Discarded carbon steel offcut (`steel_offcut_waste`)

Use for measured separated carbon steel actually sent for treatment. Record ownership and authorized destination. Keep conforming stock returned for reuse in the custody ledger.

- Selected flow: Discarded carbon steel offcut
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

###### Discarded intact fixed-deck trailer (`rejected_intact_trailer_waste`)

Use only when an unsuccessful trailer actually goes intact to treatment with the principal's authorization. Count its intact mass once at this gate.

- Selected flow: Discarded intact fixed-deck trailer
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_and_shared` | combined shop operations and utilities | Prefer direct measurement or process subdivision. Allocate residual shared loads only with a measured physical driver suited to the load, such as machine-on duration at comparable draw or metered branch use. Check the whole metered group and disclose other jobs and unassigned fractions. Fees, accepted trailer counts across dissimilar routes and gross trailer masses do not establish an energy driver. | `eu-pef-method-2021` |
| `retain_pre_release_losses` | rejects and correction | Retain attributable in-scope losses, energy and repeat work in the cohort numerator and count a successfully corrected trailer once at first acceptance. Keep stock pending release traceable across period cutoffs. A cohort with no first accepted handback cannot support a service unit result. | `eu-pef-method-2021` |
| `distinguish_fates` | unused returns, separated scrap and actual co-products | Keep unused conforming owner returns as custody transfers. Record waste and any documented co-product separately by material, title and destination. Apply the study's stated recycling or co-product approach once and disclose any allocation or credit; a scrap invoice alone does not justify an environmental credit. | `unsd-cpc3-trailer-services`; `eu-pef-method-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `tr_order_title_fee` | `trailer_custody` | Route eligibility | Contract and issue record | order, specification revision, principal and workshop, title clause and dates, structural material IDs, fee line | Cross-read signed terms with dispatch, receiving and invoicing records, retaining the same order keys | record | Each order and amendment | Before material issue through first handback | Identified workshop and principal contract | Verify each order separately before cohort inclusion | Signed terms, bill of materials, receipt and fee evidence |
| `tr_stock_and_custody` | `trailer_custody` | Structural and incorporated materials | Stock movement ledger | material specification, owner, lot, opening, receipts, installation, return, loss, closing and tare | Verify counts from stock records and use calibrated net weights for weighed exchanges | item, kg | Each event and both stock cutoffs | Matched accepted cohort with traceable work in progress | Workshop custody, fabrication and staging | Reconcile by material, owner and unit without mixing count and mass | Count records, calibrated scale, bill of materials and signed returns |
| `tr_shop_electricity` | `trailer_conversion` | Attributed electricity | Meter and work record | meter and parent, time and unit, line and job IDs, direct intervals, physical activity driver and shared readings | Read meter increments and record matched shop activity and actual shared driver | kWh, MJ | Each shift or shorter interval when needed | Exact utility windows reconciled to matched orders and cutoffs | Line and documented shared workshop equipment | Sum attributed direct and shared power once | Meter and supplier evidence, activity log and reconciliation |
| `tr_work_and_disposition` | `trailer_handoff` | Corrections, returns and residual destinations | Nonconformance and disposition ledger | order, serial or lot, event, prior and final status, material, mass, recipient, treatment and authorization | Follow affected stock and trailer identifiers to actual corrections, returns, retained stock or treatment | record, item, kg | Each event and disposition | Receipt through first accepted release or recorded terminal fate | Workshop and linked receivers | Assign each observed event once to the matching order and distinguish materials and fates | Defect history, return signatures, waste records and measured amounts |
| `tr_first_handoff` | `trailer_handoff` | Accepted service denominator | Gate and handback ledger | serial or nonoverlapping batch, trailer type and revision, order, completeness, acceptance date, custody date, recipient and fee reference | Reconcile controlled inspection release with first physical handback and the eligible contract | item | Each trailer or unambiguous nonoverlapping batch | Same closed cohort as activity, material and waste records | Eligible workshop and factory handoff | Count distinct first accepted handbacks once | Factory release and signed or electronically controlled handover records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `tr_calc_accept_count` | `trailer_manufacturing_service_out` | N is the number of unique first accepted and handed-back complete trailers in the eligible matched cohort. Require N greater than zero. Deduplicate multiple checks, invoices and movements for the same trailer. | `tr_order_title_fee`, `tr_first_handoff`, `tr_work_and_disposition` | Accepted service count N in item | `unsd-cpc3-trailer-services`; `gstc-adithya-job-work-2021` |
| `tr_calc_material_balance` | actual custody and incorporated materials | Per identified material and owner on one measurement basis, opening plus external receipts equals incorporated quantity that leaves the cohort plus unused external returns plus documented loss or other external fate plus closing stock including work in progress. Cancel internal issues and returns. Keep the finished article count separate from its constituents and resolve unexplained differences. | `tr_stock_and_custody`, `tr_work_and_disposition`, `tr_first_handoff` | Reconciled material and fate quantities in their original units | `eu-pef-method-2021` |
| `tr_calc_energy` | direct and shared electricity | Divide attributable direct kWh plus the cohort's assigned share of separately metered shared kWh by N. Derive the assigned share from cohort driver divided by all corresponding driver use over the same interval. Require a positive shared-driver denominator and reconcile all assigned and unassigned shares to measured load. Convert to MJ only as 3.6 times kWh. | `tr_shop_electricity`, `tr_first_handoff` | kWh per reference flow, or equivalent MJ per reference flow | `eu-pef-method-2021` |
| `tr_calc_exchange` | each observed ancillary input, residual or emission | Divide its attributable measured or explicitly substantiated cohort total by the same positive N. Preserve its identity, unit and fate. Retain attributed losses and pre-acceptance correction in the numerator. | `tr_stock_and_custody`, `tr_work_and_disposition`, `tr_first_handoff` | One attributable exchange amount per reference flow | `eu-pef-method-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `tr_dq_order_scope` | every eligible order | Confirm physical structural stock, continuous title, distinct fee and accepted handback for the same documented configuration. Treat incomplete title or gate evidence as inconclusive. | Signed contract, material receipts, specified incoming state and complete output, fee invoice and handback |
| `tr_dq_matching` | cohort and measurements | Match site, configuration, incoming condition, work intervals, metering, stock cutoffs, release and residual records. Explain changes in work in progress and substantiate any allocation. | Site ledger joins, metering and scale records, documented reconciliation tolerances and activity drivers |
| `tr_dq_fates_gaps` | actual flows and completeness | Report actual handling and environmental destinations, unverified native flow identities, unmeasured exchanges and uncertainty. Record verified no-event cases as such. The public examples supply no attributable foreground quantity ranges for this service. | Custody and treatment receipts, metering completeness and gap assessment |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `tr_validate_ownership_gate` | applicability | Check a new complete fixed-deck dry-cargo trailer separate from its tractor, the principal's identified structural stock and continuing title, the independent conversion fee and the first accepted physical handback for the same order. Missing evidence leaves applicability inconclusive. | `unsd-cpc3-trailer-services`; `unsd-cpc3-trailer-goods`; `cegat-ramakrishna-trailers-1998`; `gstc-adithya-job-work-2021` |
| `tr_validate_unit` | service denominator | Verify that 1 item is the only reference flow. Independently reproduce N from accepted handbacks, check that all quantities use the same positive N and ensure that the physical handback and corrected units do not increase the service count twice. | `unsd-cpc3-trailer-services`; `eu-pef-method-2021` |
| `tr_validate_closed_ledger` | mass, counts, utilities and actual fates | Reproduce the material and utility reconciliations within documented measurement tolerances. Check nonnegative normalized quantities, matching stock cutoffs, no parallel allocation to the principal and workshop of the same upstream burden, and no unsubstantiated waste treatment or offset. | `eu-pef-method-2021` |
| `tr_validate_limits` | data package evidence | Report completed, skipped and inconclusive checks. Require separately verified compatible native identities before linking service and physical exchange rows. Foreground evidence is required for measured values and the method does not establish product performance or conformity. | `unsd-isic4-trailers`; `eu-pef-method-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific foreground for one separately paid manufacture and first accepted handback of a new fixed-deck dry-cargo trailer |
| downstream_use | Link once to the principal's matching product system with its own upstream material production and post-handoff activities |
| allowed_use | Retrospective inventory and comparisons of compatible configurations, cohort, ownership, processes and factory endpoint |
| excluded_use | Complete trailer life-cycle claims, provider-owned goods, prime-mover combinations or technically distinct trailers, repair, transport, engineering or conformity approval, and estimated foreground data presented as observations |
| required_metadata | Order, fee and title evidence, incoming material condition and identifiers, configuration, site and dates, acceptance and custody, correction, metering, allocation, material quantities and residual destinations |
| required_quality_disclosure | Missing native exchange IDs, unsupported quantities, verified absences, measured uncertainty, exclusions and treatment assumptions |
| update_trigger | Changes in stock form or title, fee arrangement, trailer configuration, gate, site activity, metering, allocation or residual fate |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-trailer-services` | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 484](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=484) | Division 88 requirements for ownership and service fee and the 88812 trailer service boundary |
| `unsd-cpc3-trailer-goods` | official_guidance | [UNSD CPC 3.0 Explanatory Notes, pp. 230 and 272, subclasses 44160, 49229 and 49232](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=272) | Physical distinction among self-loading or self-unloading agricultural trailers, whole cargo trailers and incomplete parts |
| `unsd-isic4-trailers` | official_guidance | [UNSD ISIC Rev. 4, class 2920 explanatory note](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2920) | Manufacture of trailers and distinction from other transport equipment activities |
| `unsd-isic4-agricultural-machinery` | official_guidance | [UNSD ISIC Rev. 4, class 2821 explanatory note](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2821) | Separate activity for self-loading or self-unloading agricultural trailers |
| `cegat-ramakrishna-trailers-1998` | official_guidance | [Customs, Excise and Gold Tribunal, Ramakrishna Industries v. Commissioner, 6 January 1998, paras. 2–3, 5 and 9, full decision text](https://indiankanoon.org/doc/1090889/) | Actual tractor-drawn trailer job-work, examined buyer-supplied material and separate job charges, and limits of the disclosed order facts |
| `gstc-adithya-job-work-2021` | official_guidance | [Uttar Pradesh AAAR, Adithya Automotive Applications, Order 19/2021–22, 25 November 2021, paras. 2 and 12–15 and operative order](https://gstcouncil.gov.in/sites/default/files/2024-02/up_aaar_19_2021-22_25.11.2021_aaapl.pdf) | Retained-title vehicle body work scenario and explicit inclusion of trailers in the commercial scope. The cited documents do not identify the fixed-deck trailer transaction. |
| `sonalika-fixed-deck-trailer` | literature | [Sonalika, Tractor Trailer, product description and technical specification](https://international.sonalika.com/product/trailer/) | Independent first-party distinction between complete fixed-deck and tipping tractor trailers and identification of their physical assemblies |
| `eu-pef-method-2021` | method_factor | [Commission Recommendation (EU) 2021/2279 Annex I, Product Environmental Footprint method](https://eur-lex.europa.eu/eli/reco/2021/2279/oj/eng) | Site inventory quality, physical subdivision and allocation, and recycling boundary documentation |
