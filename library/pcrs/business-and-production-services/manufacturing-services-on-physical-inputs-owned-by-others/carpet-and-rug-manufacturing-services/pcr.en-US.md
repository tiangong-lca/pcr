---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.carpet-and-rug-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Cut-and-bind manufacturing service for tufted area rugs from customer-owned remnants

## 1. Scope and Applicability

Apply this method to a separately charged workshop order that turns a previously unused, already tufted and backed broadloom offcut or roll end owned by the customer into a new removable rectangular indoor area rug. The same remnant supplies one continuous panel, cut to the order dimensions and finished with cotton tape sewn continuously around all four edges. The original backing remains in place. The customer retains title to the principal textile and finished rug from intake through its first accepted workshop release. Minor shop-supplied binding tape and sewing thread belong to the conversion inventory. Require a work order with both title terms and the separate processing charge, the lot-to-piece record and evidence of first acceptance. A quote or publicly advertised service establishes commercial scope only.

The UN CPC explanatory notes for Division 88 distinguish outsourced manufacture from production and sale of goods on the processor's account. The finished article is a textile floor covering of the kind described by ISIC Rev. 4 class 1393 and contextual CPC subclass 27230. Actual new area-rug offers include both cutting and complete sewn-tape finishing of the customer's already owned carpet. This narrower service ends when the first conforming new rug is accepted and available for return under the customer's title. Exclude edge-only work on a pre-existing finished article, repairs and resizing of used rugs, initial tuft formation, new backing application, adhesives or glued installation, fitted flooring, automotive and marine mats, shipping and sales of processor-owned rugs or carpet. [unsd-cpc-88-2025; unsd-isic-1393; unsd-cpc-tufted-2025; american-steamers-rug-binding; carpet-barn-rug-binding; cdc-carpets-binding]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.carpet-and-rug-manufacturing-services |
| classification_refs | Narrower service scope within CPC 3.0 Carpet and rug manufacturing services. The manifest carries the official coordinate and scope relation. |
| covered_products | Workshop production of a new removable indoor rectangular rug from one previously unused customer-owned tufted broadloom remnant, with the original backing and a complete sewn cotton-tape perimeter. |
| excluded_products | Own-stock manufacture or goods sales, used-rug repair and resizing, border-only work on a finished article, tufting, supplemental or replacement backing, non-tape whipping, fixed floor covering, glued installation, vehicle and marine mats. |
| representative_product | First accepted rectangular area rug made to an order drawing from an identified unused tufted broadloom offcut, retaining its declared pile and backing. |
| production_route | Verify owner, incoming lot, condition and backing, then cut one rectangular panel and sew its entire perimeter with the declared cotton tape. Check finished dimensions, shape, backing, seam continuity and corners before accepted release. |
| market_state | Separately charged completed conversion at first documented conforming workshop release under the customer's title, ready for pickup or separate dispatch. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete the contracted cut-and-bind manufacture of a new removable tufted area rug for the material owner. |
| How much | Service for one uniquely identified rectangular rug at first accepted release. |
| How well | Match the agreed length, width and rectangularity tolerances, declared pile, intact original backing, and continuous sewn cotton tape around all four sides with accepted corners and seam condition. |
| How long or cycle | One workshop conversion cycle from identified intake through first accepted release, with attributable setup, losses and pre-release rework. No use period applies. |
| reference_flow_link | rug_manufacturing_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Cut-and-bind manufacturing service for an accepted tufted area rug |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | order and separately charged manufacturing fee; customer title to the input lot and finished rug through first acceptance; workshop and reporting period; source remnant identifier and verified unused condition; pile fibre and construction with backing materials and condition; accepted finished length and width with rectangularity and tolerances; cotton tape specification and seam acceptance; unique rug identity with hold or rework history and first acceptance record; matched release cohort with inventory basis and documented residual destinations |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_item | rug_manufacturing_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count unique rug IDs from the approved first-release register. Count each eligible rug once after any successful pre-release rework. Exclude quarantined pieces, unsuccessful jobs, replacements for already counted service and inspection-only events from Q. Require a positive finite Q for the same site and release cohort used in the inventory. |
| rectangular_geometry | accepted_rug_return | Length and area | m, m2 | Measure and record both opposite lengths, both opposite widths and both diagonals on a supported, flat finished rug, using the order's stated edge datum and measurement tolerance. Confirm that size, opposite sides and diagonal agreement establish conformance as a rectangle before using agreed representative measured length L and width W. Report L and W, accepted face area L × W within the defined outside edge, and nominal perimeter 2(L + W) as separate attributes. |
| stitched_edge_activity | cotton_tape_in; sewing_thread_in; grid_electricity | Length and time | m, min | Distinguish invoiced edge length, nominal finished perimeter, and actual cutting and stitched lengths, passes and machine time. Record additional overlap, trial seams and rework from the job record. A billing minimum or invoice length cannot replace measured output geometry, material use or actual machine demand. [american-steamers-rug-binding; cdc-carpets-binding] |
| net_mass_and_stock | material receipts, balances, physical return and residues | Mass | kg | Weigh net of reel, container and cover tare at a recorded consistent dry, as-handled condition. Record physical lot, backing and edge constituent evidence. A measured lot-specific mass-per-length conversion for tape or thread requires retained sample and scale records. Keep mass and length separate and use actual cut-panel, stock and residual measurements for the mass balance. |
| metered_electricity | grid_electricity | Energy | kWh, MJ | Record measured kWh or integrate measured power over the identified equipment and work intervals. Convert once when required, using 1 kWh = 3.6 MJ. Keep directly measured work and the allocation of common loads disjoint. |
| matched_normalization | all inventory rows | Declared row property | row unit | Total attributable gross receipts, returns and disjoint process quantities for the same positive accepted cohort. Report each amount in its own unit per reference flow. Keep prior and closing work-in-progress linked to unique orders and normalize once. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The identified customer-owned, previously unused, pre-tufted and already backed broadloom remnant is received as non-waste material suitable for one-piece cutting. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Fee-based manufacture of a new removable rectangular tufted area rug from the customer's unused remnant, with complete sewn cotton-tape edges and no new backing. The customer owns the rug at first acceptance. |
| recursive_input_rule | Treat the pre-existing tufted broadloom as an explicit physical input with its own production or stock provenance. Keep pre-release rework and any within-site reuse as linked operations of the same order or the identifiable recipient order. Transfer traceable burdens once. |
| upstream_dataset_requirement | Keep physical broadloom supply and shop procurement distinguishable. Tie tape, thread, electricity and evidenced treatment to compatible background datasets. For a combined rug product model link the provenance-supported physical remnant and conversion once each. Record the treatment of upstream remnant burdens and justify it from the study rules and evidence. |
| disclosure | Report fee and title evidence, lot condition, pile and backing, dimensional and perimeter specification, gate event, process coverage, utilization and allocation records, net material balance and WIP, residual ownership and actual destinations, and all unmeasured or proxy-dependent quantities. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_title_and_fee | eligibility and custody | The identified remnant belongs to the customer at receipt and the new rug belongs to that customer throughout manufacture and at first acceptance. Verify a separately charged conversion service and match its scope to the physical order. Inventory physical intake and handback independently of the service output. | unsd-cpc-88-2025; american-steamers-rug-binding; cdc-carpets-binding |
| b_operations | rug_conversion | Include receipt and material check, in-shop handling, attributable setup, cutting the panel, sewing the full perimeter with cotton tape, trim and lint capture where present, measurement, inspection and pre-release rework. Include attributable workshop electricity and residual handling. | american-steamers-rug-binding; carpet-barn-rug-binding; iso-14044-2006 |
| b_gate | rug_manufacturing_service; accepted_rug_return | End at the first documented conforming release available to the owner before external transport or installation. Retain owner acceptance or the order's designated delegate approval, release time and custody evidence. Exclude separately commissioned work and count held or nonconforming rugs only after eligible first acceptance. | unsd-cpc-88-2025; cdc-carpets-binding |
| b_outside | incoming material and downstream | Separate upstream broadloom tufting and backing manufacture, shop-owned rug sales, new backing, refurbishment of finished rugs, field fitting, external transport, installation and use. Keep integral direct loads and treatment attributable to workshop conversion within the inventory. Add any evidenced relevant site exchange atomically with its own material, carrier or environmental compartment. | unsd-isic-1393; unsd-cpc-tufted-2025; american-steamers-rug-binding; cdc-carpets-binding; iso-14044-2006 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| rug_conversion | Cut-and-bind conversion and first workshop release | required | Document intake, setup, cutting, binding, checks, rework, release and actual residual handling separately within the matched site and release cohort. | foreground | rug_manufacturing_service |

### Process: Cut-and-bind conversion and first workshop release (`rug_conversion`)

#### Inputs

##### Product flows

###### Previously unused customer-owned tufted broadloom remnant (`broadloom_remnant_in`)

The customer material enters the process in documented non-waste custody before any cutting.

- Selected flow: Previously unused customer-owned tufted broadloom remnant
- Flow property / unit: Mass / kg
- Amount rule: Record the net incoming mass of the identified offcut or roll end with existing backing, matched to owner, lot and unused condition.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-88-2025`; `american-steamers-rug-binding`

###### Cotton rug-binding tape (`cotton_tape_in`)

This workshop supply forms the separately identified full-perimeter binding layer.

- Selected flow: Cotton rug-binding tape
- Flow property / unit: Mass / kg
- Amount rule: Measure net tape issued less reusable tape returned to stock by specification and lot. Include amounts used for trials, perimeter sewing and rework.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `american-steamers-rug-binding`; `carpet-barn-rug-binding`

###### Sewing thread for cotton rug-binding tape (`sewing_thread_in`)

The thread secures the tape to the panel and stays a separate supply exchange.

- Selected flow: Sewing thread for cotton rug-binding tape
- Flow property / unit: Mass / kg
- Amount rule: Measure net thread used from spool issues and returns. Verify the declared thread composition and tare. Include trial seams and qualifying rework.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `american-steamers-rug-binding`; `iso-14044-2006`

###### Grid electricity at the workshop (`grid_electricity`)

Electricity supports the recorded operations within the workshop meter boundary.

- Selected flow: Grid electricity at the workshop
- Flow property / unit: Energy / kWh
- Amount rule: Measure disjoint direct and allocated common electricity for the matched cohort, including in-scope setup, cutting, stitching, extraction and rework where present.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `iso-14044-2006`

###### Replacement sewing-machine needles for cotton-tape binding (`binding_machine_needles`)

Use for an identified needle installed and consumed in the covered machine. Verify the actual part and material, measured mass and life interval. Keep stock and reusable changes distinct.

- Selected flow: Replacement binding sewing-machine needle
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable net mass by positive first-accepted rug count Q of the matched order cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_binding_maintenance`
- Sources: `nc-portable-carpet-binder-pbs`

###### Lubricating oil for the binding sewing machine (`binding_machine_lubricating_oil`)

Include actual lubricant drawdown and documented attributable losses for the covered sewing machine. Verify the supplied oil grade and form, and reconcile any unused or retained oil.

- Selected flow: Binding sewing-machine lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable net mass by positive first-accepted rug count Q of the matched order cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_binding_maintenance`
- Sources: `nc-portable-carpet-binder-pbs`; `nc-binding-machine-lubricating-oil`

#### Outputs

##### Product flows

###### Cut-and-bind manufacturing service for an accepted tufted area rug (`rug_manufacturing_service`)

This is the quantitative reference for the conversion process. Count an item for each uniquely identified first accepted eligible rug. Report physical rug custody separately.

- Selected flow: Cut-and-bind manufacturing service for an accepted tufted area rug
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-88-2025`; `american-steamers-rug-binding`

###### Accepted cotton-tape-bound tufted area rug (`accepted_rug_return`)

This custody transfer describes the tangible new rug in the lot balance.

- Selected flow: Accepted cotton-tape-bound tufted area rug
- Flow property / unit: Mass / kg
- Amount rule: Record net mass made available at first accepted release under continued customer ownership, with backing, tape and thread included and covers excluded.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-88-2025`; `cdc-carpets-binding`

###### Unused tufted broadloom remainder returned to its owner (`unused_remnant_return`)

This stock was reserved for the order and never cut by the workshop.

- Selected flow: Unused tufted broadloom remainder returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Record net mass of unprocessed usable stock returned to the owner. Keep stock still held and newly generated trim in separate ledger entries.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-88-2025`; `iso-14044-2006`

###### Usable tufted broadloom cutting offcut transferred for use (`usable_cut_offcut_return`)

A recoverable offcut is a physical output only when separated and verified at handoff.

- Selected flow: Usable tufted broadloom cutting offcut transferred for use
- Flow property / unit: Mass / kg
- Amount rule: Report an actually transferred, newly cut non-waste offcut only with its recipient, intended use and net mass. Record any in-shop reuse as an internal transfer tied to the receiving job.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-88-2025`; `iso-14044-2006`

###### Nonconforming cotton-tape-bound tufted rug returned as non-waste (`nonconforming_rug_return`)

The owner takes custody of a complete sewn piece that did not meet acceptance.

- Selected flow: Nonconforming cotton-tape-bound tufted rug returned as non-waste
- Flow property / unit: Mass / kg
- Amount rule: Record the actual net mass, outgoing condition and owner receipt for a nonconforming sewn rug returned as non-waste. It cannot add a reference service item.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-88-2025`; `iso-14044-2006`

##### Waste flows

###### Discarded tufted broadloom cutting offcut (`discarded_broadloom_offcut`)

This discarded textile keeps its original backing and has no sewn edge.

- Selected flow: Discarded tufted broadloom cutting offcut
- Flow property / unit: Mass / kg
- Amount rule: Record net mass of discarded unbound trim with backing and the actual treatment handoff. Distinguish trial cut or rejected unbound panel in the same specific stream by event code.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `iso-14044-2006`

###### Discarded cotton rug-binding tape (`discarded_cotton_tape`)

Loose tape waste is segregated from composite rug waste when the site keeps it separate.

- Selected flow: Discarded cotton rug-binding tape
- Flow property / unit: Mass / kg
- Amount rule: Record segregated discarded cotton tape from setup, trimming or rejected work when measured separately, and record its actual destination.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `iso-14044-2006`

###### Discarded rug-binding sewing thread (`discarded_sewing_thread`)

Thread waste records apply to loose sewing thread separated from the bound article.

- Selected flow: Discarded rug-binding sewing thread
- Flow property / unit: Mass / kg
- Amount rule: Record discarded sewing thread where separately evidenced, according to actual composition and destination. Keep thread still attached to a discarded finished rug in that mixed rug output.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `iso-14044-2006`

###### Discarded nonconforming cotton-tape-bound tufted rug (`discarded_nonconforming_rug`)

This composite waste covers a nonconforming bound panel released to waste custody.

- Selected flow: Discarded nonconforming cotton-tape-bound tufted rug
- Flow property / unit: Mass / kg
- Amount rule: Record net mass of bound pieces in the discarded state when authorized waste handoff occurs. Retain the original lot and trace the treatment and recipient.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `iso-14044-2006`

###### Captured tufted broadloom cutting lint (`captured_broadloom_lint`)

The row describes collected solid material at the handling boundary.

- Selected flow: Captured tufted broadloom cutting lint
- Flow property / unit: Mass / kg
- Amount rule: If the workshop captures attributable cutting lint as a distinct stream, weigh it net of the container and verify the downstream waste receiver. Separately substantiate any direct emissions.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `iso-14044-2006`

###### Discarded binding sewing-machine needles (`discarded_binding_needles`)

Use for actual external waste dispatch of retired needles or identifiable recovered fragments weighed as a distinct material. Record returned or reused parts separately.

- Selected flow: Discarded binding sewing-machine needle
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable net mass by positive first-accepted rug count Q of the matched order cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_binding_maintenance`
- Sources: `nc-portable-carpet-binder-pbs`

###### Spent binding sewing-machine oil sent for treatment (`spent_binding_machine_oil`)

Use only when identifiable spent oil from this machine is separately collected and actually dispatched. Keep oil retained in the machine, recovered for reuse or in a mixed residue in its actual distinct fate.

- Selected flow: Spent binding sewing-machine oil sent for treatment
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable net mass by positive first-accepted rug count Q of the matched order cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_binding_maintenance`
- Sources: `nc-portable-carpet-binder-pbs`; `nc-binding-machine-lubricating-oil`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct_work | measured materials and shared loads | Assign net material issues, setup, trials, rework and disjoint submeter readings directly to orders. Split shared electricity by synchronized measured load and causal activity, such as machine time by operating state and measured extraction demand. Isolate idle and unrelated loads and justify any share left within scope. Reconcile allocated and direct inputs to the same supply meter and assess sensitivity for significant shared loads. Invoice length and fee are commercial fields. | iso-14044-2006; cdc-carpets-binding |
| a_wip | accepted cohort, outstanding work and failures | Carry forward opening WIP burdens and move closing WIP with each job ID. Include failed attempts attributable to a first-accepted order. Attribute shared failures only to an evidenced causal cohort. Hold zero-output work separately when a positive eligible cohort cannot be justified and disclose the omitted quantity and effect. | iso-14044-2006 |
| a_custody_residuals | physical rug and residual transfers | The accepted textile is a customer custody transfer, and the measured conversion service carries workshop burdens once. Verify separate states and actual use of usable returns, retained offcuts, discarded scraps and rejected rugs. Treat co-product status and any partition only with evidenced separate economic or functional output after subdivision where feasible. A remnant label, collection for recycling or unknown fate provides no default credit. | unsd-cpc-88-2025; iso-14044-2006 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_title_intake | rug_conversion | order, title, remnant and intake stock | Signed work order, invoice and custody ledger | Site, dates, fee line and billed perimeter, input and finished owner, remnant lot, unused condition, pile and backing construction, thickness, actual dimensions, gross and tare, receipts and net stock movements | Join executed contract and separate fee documents to the labelled remnant and workshop intake readings. Confirm intake state by lot records and visual check. | m, mm, kg | Each order, lot, intake and stock movement, with cohort close reconciliation | Eligible accepted orders with matched opening and closing stock and WIP | Order intake, storage and workshop receiving | Group by site, order, lot and recorded condition. Distinguish receipts, returns and internal transfers. | Signed title terms, itemized invoice, lot card, photos, scale records and stock ledger |
| cp_lot_material | rug_conversion | cut panel, cotton tape and thread | Lot issue and stock ledger, cutting and consumable records | Material lot, tape width and composition, thread polymer or fibre, roll and spool tare, measurements of original and cut panel, lengths, net mass, issues, actual use, unused returns, test pieces, scrap and WIP | Identify remnants, cut panels and edge supply by lot. Weigh net issues and returned stock, and retain actual cut and stitched lengths. Verify any roll or spool conversion from representative lot samples. | kg, m, mm | Each job, material issue and movement, with validated lot sampling where a conversion is used | Same operations and orders as the release cohort, retaining dated carryovers | Cut bench, sewing station and stores | Reconcile each constituent separately. Track trial and rework inputs and losses in the linked jobs. | Calibrated scales, tape and thread labels, dated sample records, reconciled stock and cut records |
| cp_first_release | rug_conversion | individual conformity and first acceptance | Inspection and release register | Unique rug and order IDs, specified tolerances, finished sides and diagonals, edge datum, pile and backing condition, corners, full seam continuity, net mass, hold and repair states, owner or designated delegate approval and timestamp | Inspect each rug against the signed order, with a risk-based independent repeat measurement sample covering operators, materials and reported configuration. Retain original readings and approved exceptions or rejects. | item, m, m2, kg | Every attempted release, with documented repeat check at the sampled frequency | First acceptances and related attempts for the declared release cohort | Workshop inspection and release point | One earliest eligible acceptance per unique rug, linked to all previous attempts. Tabulate failed and unresolved pieces separately. | Approved order and inspection register, instrument verification, sample coverage, handback or availability record |
| cp_shop_energy | rug_conversion | electricity and equipment activity | Meter log and operation records | Meter and circuit IDs, kWh or power traces and duration, machine and job IDs, equipment state, cutting and stitching passes, extraction where present, shared load users, idle and unrelated loads | Join calibrated submeter and supply readings to job intervals and measured load states. Document attribution for shared services that the records show. | kWh, kW, min, m | Every measured interval or job, with period meter reconciliation | Dates contributing to the release cohort, with carried burdens traceable | Cutting and sewing equipment and connected common loads | Sum mutually exclusive direct and shared energy by cohort and balance to the same control meter interval. | Meter calibration and interval records, time logs, boundary drawing and reconciliation |
| cp_residual_fate | rug_conversion | segregated offcuts, returns, rejects and lint | Weighing, stock and receipt ledger | Parent job and lot, cut or reject state, material composition where known, container tare, actual net mass, current owner, destination and fate date, receiver or waste transfer evidence | Weigh each outgoing stream separately. Confirm unused owner return, verified reuse, retained stock or waste status and actual handoff. Record mixed material fractions only with measured or lot-specific support. | kg, item | Every return, transfer or treatment, with cohort close stock count | Same matched operations and actual transfer dates, tracing residual storage between periods | Workshop and first responsible receiver where applicable | Keep unused returns, usable cutting offcuts, nonconforming owner returns, discarded residues and held material disjoint. | Scale and container records, signed owner receipts, manifest or receiver confirmation and closing stock |
| cp_binding_maintenance | rug_conversion | Needle and lubricant issue, lifetime and fate | Parts and lubricant specification, maintenance issue and waste receipts | machine, part and material, needle net mass, installation and removal interval, orders and activity served, oil grade and measurement basis, opening and closing stock and in-machine retention, issues and returns, waste net mass and receiver | Match actual equipment and supply to use. Record needle service life and lubricant use and dispatch separately. | kg, plus recorded count, original oil and lifetime activity units | Each issue, service, replacement and dispatch | Service interval and matched accepted cohorts with carryover | Actual cotton-binding sewing machine and waste interface | per reference flow | Parts, lubricant and measurement records, runtime and actual receiving evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| first_accept_count | eligible order cohort | Set Q to the count of distinct rug IDs with an eligible first accepted release. Require a documented eligible order, material title, conformity and a positive finite Q. | cp_title_intake; cp_first_release | Q in item | unsd-cpc-88-2025; american-steamers-rug-binding |
| accepted_geometry | physical rug | On an accepted rectangle compute face area = L × W and nominal perimeter = 2 × (L + W), using verified positive measured dimensions on the same finished rug. Keep measured working lengths, passes and invoiced length as separate fields. | cp_first_release; cp_lot_material; cp_shop_energy; cp_title_intake | L and W in m, accepted area in m2 and nominal perimeter in m | american-steamers-rug-binding; cdc-carpets-binding |
| remnant_balance | textile remnant | For the broadloom component reconcile opening stock and WIP plus net receipts against broadloom in accepted rugs, unused returns, usable offcuts transferred, nonconforming returns, discards, closing stock and WIP, and evidenced other fates. Subtract tare on every measurement. Use net cut-panel records, loss records and verified component partition for assembled pieces. Internal transfers net out. Report signed unresolved mass and instrument uncertainty. | cp_title_intake; cp_lot_material; cp_first_release; cp_residual_fate | Textile balance by lot and unexplained difference in kg | iso-14044-2006 |
| edge_material_balance | cotton tape and sewing thread | Reconcile each of tape and thread independently. Opening stock and WIP plus net external receipts must balance with material in accepted rugs, rejected pieces or other external transfers, separated tape or thread waste, and closing stock and WIP. Track net job use as measured issues less internal reusable returns and cross-check the totals against the physical stock balance. Internal returns cancel in the stock balance. Track trials and rework in the causal job. Show component masses in composite rugs or residues only where supported by lot-specific issue or sample evidence. Report unresolved differences rather than forcing closure. | cp_lot_material; cp_first_release; cp_residual_fate | kg of net use and reconciled partitions for each edge material | american-steamers-rug-binding; carpet-barn-rug-binding; iso-14044-2006 |
| reconcile_electricity | workshop electricity | Sum direct metered kWh and the job share of measured common loads. Subtract directly metered and out-of-scope loads from the common-meter balance before allocation. Include setup and rework once and retain the meter difference and its cause. | cp_shop_energy; cp_first_release | attributable kWh and reconciliation difference | iso-14044-2006 |
| normalize_at_release | inventory | For each exchange sum the matched cohort numerator A_i in its declared unit and use A_i / Q once. Keep counts and gross physical transfers in the evidence. With no eligible positive Q keep a separate zero-output ledger and leave intensity unavailable. | first_accept_count; remnant_balance; edge_material_balance; reconcile_electricity; cp_residual_fate | per accepted service item | unsd-cpc-88-2025; iso-14044-2006 |
| binding_needles_lifetime | binding_machine_needles; discarded_binding_needles | Reconcile actual needle issues with installed use, reusable returns, stock and verified retired net mass. For a shared needle, attribute measured use across jobs over its documented service interval using their measured stitching activity and reconcile to actual needle consumption. Record net discard transfers and receivers separately. Retain unresolved lifetime or fate shares. Normalize by positive Q under normalize_at_release. | cp_binding_maintenance; cp_shop_energy; first_accept_count | Attributable needle supply and separate waste kg | nc-portable-carpet-binder-pbs; iso-14044-2006 |
| binding_oil_fate | binding_machine_lubricating_oil; spent_binding_machine_oil | Reconcile supply and in-machine balances with opening and closing amounts, actual issues, fill, returns, attributable losses and drained oil. Use documented density and temperature for volume-to-mass conversion. Distinguish fresh consumption from carried oil, verify separate dispatch of net spent oil, and count a mixed waste once at its actual receiver. Oil supply is insufficient evidence for air release. Attribute using evidenced machine use and normalize under normalize_at_release. | cp_binding_maintenance; cp_residual_fate; first_accept_count | Attributable oil kg by supply grade and actual fate | nc-portable-carpet-binder-pbs; nc-binding-machine-lubricating-oil; iso-14044-2006 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_eligibility | order, intake and first acceptance | Trace the fee, customer title to physical input and output, unused condition and new article status from lot intake through the first accepted gate. | Signed order, separate charge, identified lot, evidence of first accepted release and any custody receipt |
| dq_geometry | every accepted rug and the independent sample | Verify the declared pile, existing backing, cotton tape, four complete seams and corners, length, width and shape against documented tolerances. Verify independent repeat check coverage for dimensional and seam observations. | Order limits, original side and diagonal readings, calibrated equipment, documented sampling and release evidence |
| dq_cohort | material and energy reconciliation | Reproduce the count and key totals using the same site, material specification and order joins. Document dates, joins, meter reconciliation, differences, uncertainty, and the causal load or WIP allocations. | Release ledger, net stock records, measured operation logs, documented shares and uncertainty |
| dq_fates_and_gaps | residuals, missing data and model scope | Verify residual custody, destination and waste or non-waste status. Disclose unconfirmed quantities, exchange identities or environmental releases, checks skipped, sample coverage and any proxies. A missing quantity or destination cannot be encoded as zero. | Receiver documents, mass ledger, gap register and significance assessment |

The service examples establish a route and separate charges. They provide no transferable stock, yield, waste, stitching consumption, electricity or emissions values. Collect each material quantity and material fate at the site, disclose limitations, and document zero only with affirmative evidence of absence.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_order_eligibility | owner, charge, lot and cut-and-bind route | Verify the executed charge and actual customer title for the same unused lot and finished article through first release. Reject a goods sale, previously used or completed rug, missing complete cotton-tape perimeter, non-rectangular result or a bundled installation where the eligible conversion cannot be isolated. | unsd-cpc-88-2025; unsd-isic-1393; american-steamers-rug-binding; cdc-carpets-binding |
| v_count_geometry | positive Q and measured conformance | Reproduce the unique first-release count and accepted dimensional measurements. Verify side and diagonal agreement, edge and backing acceptance, and repeat-check coverage. Confirm that nominal geometry, billed perimeter and actual shop activity have distinct records and that no hold or duplicate event increases Q. | american-steamers-rug-binding; cdc-carpets-binding; iso-14044-2006 |
| v_material_and_custody | materials, WIP and residuals | Reconcile remnant, tape and thread on net and documented condition bases. Check each physical output and destination is counted once, internal stock is carried by job, tare is excluded, and any asserted reuse or waste has party and evidence. Flag unexplained differences outside the documented uncertainty for review. | unsd-cpc-88-2025; iso-14044-2006 |
| v_energy_and_links | electricity and dataset completeness | Reproduce metered and allocated disjoint totals for the matched accepted cohort. Compare the resulting amounts, units, flow identities and affected evidence with the dataset. Mark required checks that cannot be completed and distinguish gaps from confirmed absence. | iso-14044-2006 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | background_dataset |
| downstream_use | A completed, independently reviewed conversion dataset can link to a rug product system where remnant provenance and ownership are documented and each material and conversion burden enters once. |
| allowed_use | Fee-based first manufacture by the same rectangular cotton-tape route when workshop, material construction, acceptance, site energy, reporting interval and residual conditions are representative. |
| excluded_use | Standalone rug goods production, initial tufting, separate aftermarket border replacement, retrofit and repair, installation and transport, other edge construction, lifecycle equivalence, or generic avoided-waste claims. |
| required_metadata | PCR identity and qualifiers, procedure and tolerances, Q and gate records, L and W and geometry convention, billed and worked lengths separately, asset and meter boundary, lot and cohort links, allocation, treatment routes, upstream links and review status. |
| required_quality_disclosure | Measurement and sampling coverage, mass and energy reconciliation, observed residual fate, causal shared drivers, zero-output work, coverage limits, native flow identity gaps, proxies and checks performed and skipped. |
| update_trigger | Changed fibre or backing, extra backing or different binding, ownership or fee basis, dimensional acceptance, altered workshop or equipment, changed residual management or new evidence affecting representativeness. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-88-2025 | official_guidance | UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 476. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Division 88 distinction for fee and ownership and the carpet and rug manufacturing service subclass. |
| unsd-isic-1393 | official_guidance | UN Statistics Division, ISIC Rev. 4 class 1393. https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/1393 | Manufacture of textile floor coverings, including rugs and carpets. |
| unsd-cpc-tufted-2025 | official_guidance | UN Statistics Division, CPC 3.0 subclass 27230. https://unstats.un.org/unsd/classifications/Econ/Detail/EN/2100/27230 | Identifies the contextual tufted floor-covering good separately from the outsourced service. |
| american-steamers-rug-binding | extension_guidance | American Steamers, Rug Binding, provider description and frequently asked questions. https://www.american-steamers.com/services-pages/rug-binding | Customer's own remnant cut to size and bound as a new rug, sewn cotton-tape finish, edge-length charge, tufted compatibility and separate repair or pickup services. |
| carpet-barn-rug-binding | extension_guidance | Carpet Barn, Bespoke Whipping & Binding Service. https://www.carpetsandbeds.com/bespoke-whipping-service | Customer remnant cut-to-size rug practice and stitched cotton-tape binding as a distinct finishing alternative. |
| nc-portable-carpet-binder-pbs | extension_guidance | [N-C Carpet Binding, PBS portable carpet binder and supplies](https://www.n-ccarpet.com/index.php?product_id=324&route=product%2Fproduct) | Equipment supplier identifies needles and oil. Actual issue and consumption require job evidence. |
| nc-binding-machine-lubricating-oil | extension_guidance | [N-C Carpet Binding, QO sewing-machine oil](https://www.n-ccarpet.com/index.php?product_id=478&route=product%2Fproduct) | Example lubricant product. Verify actual grade, use and fate. |
| cdc-carpets-binding | extension_guidance | CDC Carpets, Professional Carpet Binding Services. https://www.cdccarpets.com/carpet-binding | Customer's remnant, sewn fabric binding charged by edge length, complete rug pickup and separate delivery or installation. |
| iso-14044-2006 | standard | ISO 14044:2006, Environmental management — Life cycle assessment — Requirements and guidelines. https://www.iso.org/standard/38498.html | Goal and scope definition, LCI, allocation, interpretation, reporting and data quality principles. |
