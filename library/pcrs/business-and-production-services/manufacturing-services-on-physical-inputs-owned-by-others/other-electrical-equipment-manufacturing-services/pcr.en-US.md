---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-electrical-equipment-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract assembly of external AC/DC power adapters

## 1. Scope and Applicability

This PCR covers the paid workshop assembly of a new, complete, enclosed external AC/DC switching power adapter with one regulated DC output. The customer supplies the principal physical inputs, including an identified printed circuit board, the electronic parts required at the specified assembly stage, and the matching enclosure. The customer retains title to the principal inputs and the finished article. The contractor integrates and finishes the adapter so that it can be accepted as the specified standalone power supply for a separate device. Check the actual service agreement, the customer's consignment and ownership records, and the assembly and handback records. Require an identifiable processing fee documented by the same order and the corresponding invoice, settlement or equivalent. Customer-specified parts bought and owned by the contractor do not establish this route. [unsd-cpc3-notes-2025; honor-prospectus-2020]

The CPC Division 88 rule concerns the owner of the physical inputs and finished output and measures the transaction by the processing fee. Its alignment with ISIC Rev.4 puts this finished solid-state regulated supply in the other electrical equipment manufacturing service subclass. ISIC explicitly includes regulated power supplies in 2790 and assigns solid-state converters there from 2710. The finished adapter itself falls within the static converter part of the CPC goods subclass. Shenzhen Honor Electronic's 2020 prospectus documents the owner's material issues, fee accounting, receipt of outsourced finished adapters and separate records for board-only outsourcing. It also documents owner inspections before warehouse intake. Its production volumes cover more than the exact scope here and provide no site inventory factors. The prospectus describes the outsourced finished-assembly route as circuit-board assembly and enclosure assembly. It discloses owner issue of printed boards, components and structural parts, with the resulting finished goods received into owner inventory. Confirm the actual incoming board state, contract and acceptance for every included order. [unsd-cpc3-notes-2025; unsd-isic4-other-electrical; unsd-isic4-distribution; unsd-cpc3-static-converters; honor-prospectus-2020]

Exclude a provider sale of a new adapter, bare board assembly, housings or cords sold separately, printing or testing alone, repair or reconditioning, configuration-only work and downstream device assembly. Exclude semiconductor converters as components, transformers, switchgear and distribution controls, internal server supplies, DC/DC supplies, stand-alone battery chargers, uninterruptible power supplies, and field installation or use. Record the host application as context only. [unsd-cpc3-notes-2025; unsd-isic4-other-electrical; unsd-isic4-distribution; honor-prospectus-2020]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-electrical-equipment-manufacturing-services |
| classification_refs | Narrower route under CPC 3.0 Other electrical equipment manufacturing services. The service follows ISIC Rev.4 2790. The adapter is a static converter within a separate goods subclass. See the manifest and sources. |
| covered_products | Paid first workshop assembly of a new complete external single-output AC/DC switching adapter from customer-owned board material, specified electronic constituents and its matching enclosure. |
| excluded_products | Adapter sale, incomplete board or component work, used-product repair, upstream component manufacture, other power equipment manufacture, separate logistics, field installation and use. |
| representative_product | One identified, enclosed adapter receiving AC and supplying regulated DC to a separate device, returned as a complete new article to its owner following contract assembly. |
| production_route | Receive and reconcile consigned parts, complete the board and enclosure integration with provider inspection, then reconcile physical return and the owner's first acceptance. |
| market_state | Completed paid manufacturing service with the same-order new article first returned and accepted. The article is a customer-owned physical transfer. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Paid workshop assembly of the customer's specified external AC/DC power adapter. |
| How much | One accepted complete adapter assembly service for one uniquely identified newly assembled adapter. |
| How well | The returned article is complete at the agreed configuration and the owner records first acceptance against the agreed inspection and functional release evidence. |
| How long or cycle | One completed order cycle from workshop receipt to first documented physical return and owner's acceptance, including attributable provider correction before acceptance. |
| reference_flow_link | accepted_adapter_assembly |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted contract assembly service for an external AC/DC power adapter |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Order and model revision; serial or lot and unit-level release key; separate processing fee and title during work and handback; identities and receipt state of the printed board and required electronic parts and enclosure; actual supply split; workshop and report period; declared adapter configuration and inspection criteria revision; first actual return and positive acceptance references; closed-cohort counts; rejected or returned dispositions and work in progress; energy and material coverage. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_service_count | accepted_adapter_assembly | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each qualified unit once after first physical return and positive owner acceptance. Deduplicate by order and serial or by an auditable lot-level accepted-unit key. Require positive N for a normalized result. Exclude failed, held and cancelled units from N. |
| workshop_electricity | workshop_electricity | Energy | kWh | Record actual electricity consumed by eligible assembly, inspection and attributable shared activities. Convert to MJ only where needed using 1 kWh = 3.6 MJ. Keep plate rating and operating-mode tests separate from measured facility consumption. |
| physical_mass | all custody transfers and residuals | Mass | kg | Use tared net mass by part or finished configuration. A measured per-piece lot mass may be multiplied by the reconciled count for that same lot. Record the article and packaging separately and keep mass outside the service count. |
| matched_normalization | foreground exchanges | Declared row property | row unit | Divide the attributable quantity for each exchange once by N for the same closed cohort, workshop, configuration and incoming board readiness. Keep the dated acceptance denominator record and physical transfer ledgers for reconciliation. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The contractor receives the separately identified customer-owned printed circuit board, remaining required electronic parts and matching enclosure under the same order. Record the board as bare, partially populated or ready for final integration, and retain part revisions and custody records. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | A complete external regulated AC/DC power adapter is first assembled on customer-owned principal physical inputs for a processing fee. Board-only work and own-account manufacture have different declared outputs. |
| recursive_input_rule | Keep internal moves, intermediate adapters, rejected units sent back for correction, and returned rework in one traced cohort. Carry already counted activities once. A distinct previous manufacturing step enters only through its actual upstream interface. |
| upstream_dataset_requirement | Retain the quantity, identity and provenance of the owner-provided board, separately issued electronics and enclosure as physical interfaces. The owner's full article model links each original upstream chain once. The service inventory links attributable provider supplies, workshop electricity and residual treatment once. Avoid bringing the finished power adapter as an input to its own first manufacture. |
| disclosure | State who provided and owned each principal part, what condition the board entered in, which site did each operation, whether inspection happened before or after physical return, what burdens are covered, and how any material data gaps affect the inventory. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_custody | adapter_contract_assembly | Begin at receipt of the consigned parts. Include actual receipt checks, staging, in-shop movements, actual circuit-board assembly or integration and enclosure assembly, attributable extraction or local support, workshop inspection, corrective work and packaging needed for handback. Keep the manufacture of the enclosure and any already completed board work outside the foreground gate. When board assembly is in the same eligible contractor order, include that actual work once. A board-only order remains outside the route. | unsd-cpc3-notes-2025; honor-prospectus-2020; eu-ilcd-general-lca |
| boundary_first_acceptance | accepted_adapter_assembly; completed_adapter_return | Require physical return of the complete new adapter and the first affirmative acceptance against the same order. Date the service to the later of these records. When the owner inspects at its own receiving site, use the result to determine the service count. Record separate transport and independent receiving laboratory activity in the owner's model. Include only actual provider release checks and any expressly contracted and attributable checks in the service inventory, with an identified location and no duplication. | unsd-cpc3-notes-2025; honor-prospectus-2020; eu-ilcd-general-lca |
| boundary_disposition | owner materials, rework and residuals | Record usable return, rejected article returned in custody, authorized waste transfer and stock held at close as distinct outcomes. Record each observed elementary release separately by species and receiving compartment. Use a treatment link for waste transferred to a receiver. Record an evidence-backed absence or an explicit missing-data decision. | unsd-cpc3-notes-2025; eu-ilcd-general-lca |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| adapter_contract_assembly | Contract adapter assembly, verification and first accepted return | required | A paid full-assembly order with customer-owned principal inputs and one closed cohort of compatible external adapter units. | foreground | accepted_adapter_assembly |

### Process: Contract adapter assembly, verification and first accepted return (`adapter_contract_assembly`)

Keep separate operational records within the single accounting process for intake, board and enclosure assembly, provider checks, correction and return. Use the bare-board or populated-board input matching the condition of each received board. An intermediate board assembled on site stays internal. Keep different incoming states in separate cohorts and apply the cards to the specific exchanges observed. Add a distinct card for each actual additional supplied part, material, carrier, packaging item, measured release or residual destination. The prospectus supports the production and acceptance stages. Its published accounts distinguish complete finished assembly from board-only work. Quantities, test energy, yield and residual rates have no transferable public range for this route and come from the site records.

#### Inputs

##### Product flows

###### Bare rigid single- or double-sided PCB (`owner_bare_pcb`)

Use for owner-supplied unpopulated rigid single- or double-sided boards when the actual construction matches the native flow. Link lot, material, board layer class and net mass to the job. Record any distinct multilayer or flexible board separately.

- Selected flow: Bare rigid single- or double-sided PCB `b1ef3167-cee7-5ed1-bd78-984ef71812e3`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Divide attributable cohort net mass by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_parts_stock`
- Sources: honor-prospectus-2020

###### Multilayer ceramic capacitor (`owner_mlcc`)

Use only where the capacitor is a separately issued owner part for board assembly inside the order. Use lot-specific net mass and part count. Keep any capacitor already included in an incoming populated assembly within that assembly's mass.

- Selected flow: Multilayer ceramic capacitor
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable cohort net mass by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: honor-prospectus-2020

###### Ethanol-based liquid soldering flux (`ethanol_soldering_flux`)

Use for separately issued ethanol-based liquid flux only when identified by the actual bill of materials and composition evidence for in-house work. Flux contained in purchased solder paste or a populated board already received has no separate input.

- Selected flow: Ethanol-based liquid soldering flux
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable measured or evidenced kg divided by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-power-supply-assessment

###### SAC305 solder paste (`solder_paste_sac305`)

Use where the workshop documents consumption of this paste grade in the eligible assembly. Reconcile issued and returned paste with attached material and actual separate residue. Record a different alloy grade or formulation in a separate flow row.

- Selected flow: SAC305 solder paste
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable cohort net mass by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-ilcd-general-lca

###### Populated printed circuit board assembly (PCBA) (`owner_pcba`)

Use only for a customer-issued, already-populated surface-mount board where the native board description matches. Record lot, revision, input readiness and net mass. Where populated in the same foreground process, record the original incoming board and its native constituents and keep the resulting board internal.

- Selected flow: Populated printed circuit board assembly (PCBA) `19e4057c-9e0d-5f65-a453-3b31d6396865`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Divide attributable cohort net mass by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_parts_stock`
- Sources: honor-prospectus-2020

###### Empty moulded adapter enclosure (`owner_enclosure`)

Record the matched empty enclosure as one already-formed, separately supplied physical article, with its grade, mass and part revision. Record loose parts independently when they are separately issued.

- Selected flow: Empty moulded adapter enclosure
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable cohort net mass by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: honor-prospectus-2020

###### DC output cord assembly (`dc_output_cord`)

Include an independently issued cord assembly on the documented configuration. Record its part, material and supply split. Where included in the input board assembly, count its mass within that board only.

- Selected flow: DC output cord assembly
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable cohort net mass by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: honor-prospectus-2020

###### Corrugated handback carton (`handback_carton`)

Use for a single-use corrugated carton consumed by the workshop for this handback. Identify the lot and grade and weigh it separately from the adapter. Track a reusable container according to its documented cycle.

- Selected flow: Corrugated handback carton
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable cohort net mass by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: honor-prospectus-2020; eu-ilcd-general-lca

###### Electricity, alternating current (low voltage, <1 kV end-use supply) (`workshop_electricity`)

Use where the verified delivered grid flow matches this low-voltage 220/380 V AC site supply. Meter real energy attributable to assembly, provider release checks and corrections. Verify the process provider's serving mix and location. Select a distinct verified flow for other site supply boundaries.

- Selected flow: Electricity, alternating current (low voltage, <1 kV end-use supply) `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Multiply attributable cohort kWh by 3.6, then divide by N for MJ per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_shop_energy`
- Sources: eu-ilcd-general-lca

#### Outputs

##### Product flows

###### Accepted contract assembly service for an external AC/DC power adapter (`accepted_adapter_assembly`)

This reference product flow is the paid service. One qualifying unique unit is counted at first accepted complete handback. Preserve the separate physical adapter return record.

- Selected flow: Accepted contract assembly service for an external AC/DC power adapter
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-notes-2025; honor-prospectus-2020

###### Completed external AC/DC power adapter (`completed_adapter_return`)

Record the owner's finished accepted article as a custody output, using the unpackaged, agreed configuration at release and traceable tared mass. Its service quantity is already carried by the reference flow.

- Selected flow: Completed external AC/DC power adapter
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable cohort net mass by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-notes-2025; honor-prospectus-2020

###### Unused populated adapter board returned to owner (`unused_board_return`)

Use when an originally issued populated board leaves in usable unused condition and is returned to the owner. Exclude internal store returns and final waste transfers.

- Selected flow: Unused populated adapter board returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable cohort net mass by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-notes-2025; eu-ilcd-general-lca

###### Rejected assembled adapter returned to owner (`rejected_adapter_return`)

Record a rejected assembly handed back to the owner as the final custody disposition of the job. Track an interim rejected return followed by correction under the original job key and record only the final physical disposition in the cohort totals.

- Selected flow: Rejected assembled adapter returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable cohort net mass by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-notes-2025; honor-prospectus-2020

###### Used corrugated carton transferred with adapter (`carton_handover`)

Record the included corrugated carton transferred to the owner when physical mass closure includes packaging. Link to the same intake carton identity and keep the packaging mass out of the adapter net mass.

- Selected flow: Used corrugated carton transferred with adapter
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable cohort net mass by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-ilcd-general-lca

##### Waste flows

###### Separately collected spent ethanol-based soldering flux (`spent_ethanol_flux`)

Use for the actual separately received spent flux. Identify waste grade and as-transferred net mass. Distinguish captured residue, material retained in the board, unused returns and residue combined into another waste stream.

- Selected flow: Separately collected spent ethanol-based soldering flux
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable measured or evidenced kg divided by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-power-supply-assessment

###### Separately collected discarded SAC305 paste (`discarded_sac305_paste`)

Use only when the verified existing alloy grade leaves as measured unused or spent paste in a separate waste transfer. Do not include metal already carried in discarded boards or complete units.

- Selected flow: Separately collected discarded SAC305 paste
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable measured or evidenced kg divided by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: alpha-sac305-disposal

###### Scrap populated adapter circuit board (`board_scrap`)

Use for a separated populated board sent as waste. Record owner disposal authority, net mass, whether it was removed or never installed, transfer date and the actual receiver. A board still inside an intact waste adapter belongs only to that waste article.

- Selected flow: Scrap populated adapter circuit board
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable cohort net mass by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-ilcd-general-lca

###### Intact rejected external adapter sent to waste treatment (`rejected_adapter_waste`)

Use when an intact rejected assembly is authorized for disposal and transferred to the documented waste receiver. Keep it separate from customer rejects physically held or returned in custody.

- Selected flow: Intact rejected external adapter sent to waste treatment
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable cohort net mass by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-ilcd-general-lca

##### Elementary flows

###### Ethanol released to outdoor air (`ethanol_to_air`)

Use for the released ethanol species from actual included flux application and soldering, based on a compatible measured mass or validated constituent balance and documented actual outlet. Keep post-control channel and fugitive scopes disjoint from retained, removed or destroyed amounts.

- Selected flow: Ethanol released to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable measured or evidenced kg divided by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: sdapcd-soldering-operations

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocation_cohort | assembly burdens and losses | Trace attributable activities to their original eligible unit or lot, including rejects, replacements, retesting and cancelled starts with incurred work. Group closed jobs only for compatible same-site and same-model assembly routes. Carry actual records from open jobs into their eventual cohort once. A closed cohort with zero acceptances is disclosed separately and has no per-item result. | eu-ilcd-general-lca |
| allocation_shared | workshop electricity and common support | Subdivide with measured equipment intervals where practicable. For shared variable loads use observed equipment energy or logged time with measured load by operating state. Assign shared base loads with an evidenced physical driver over the same interval and reconcile the eligible share plus other work and unallocated amounts to the source meter. Use sensitivity analysis for a material driver assumption. | eu-ilcd-general-lca |
| allocation_transfer | consigned inputs, returned articles and waste | Keep customer custody receipts and returns traceable to the declared service and its owner. They add no second service or co-product allocation. Attribute authorized waste and actual treatment without automatic recycling credit. Separately document an evidenced marketable co-product and apply the consuming study's disclosed multifunctionality method only where it exists. | unsd-cpc3-notes-2025; eu-ilcd-general-lca |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_gate | adapter_contract_assembly | service and physical handback | contract, custody and acceptance ledger | processing order, billed line, settlement or invoice, owner and title, adapter model and revision, input IDs, consignment note, work stage, unit ID or lot key, dispatch and actual receipt dates, inspection and positive acceptance revision and date, rejected and open status | Join the contract, fee, material issue, build, physical return and owner's acceptance records by order and unit or reconcilable lot. Check duplicate checks and lot reversals. | item | each order and disposition event | documented receipt through terminal disposition, including work in progress later accepted | provider workshop and linked recipient confirmation | count only unique qualifying first accepted units in the same closed cohort | dated acceptance, traceable unit or lot reconciliation, material custody, actual fee record and approval authority |
| cp_parts_stock | adapter_contract_assembly | component inputs, stock and physical return | stock, weighing and disposition ledger | opening quantity, issue and receipts, recovered or reissued parts, closing quantity, condition, net and tare mass, scale check, installed parts, owner, custody return and scrap tickets | Link board, case and actual additions to the parts list and lot, weigh materials and article, reconcile original stock issue and final physical disposition, and divide attributable totals by N. | kg and part counts | each issue, return, closing and disposition | same matched cohort and carryover attributable to it | workshop and traceable receipt or waste receiver | Per reference flow | scale verification, supplier or measured lot data, matched bill of materials, waste ticket, stock reconciliation |
| cp_shop_energy | adapter_contract_assembly | measured production and release energy | timed power and equipment ledger | meter ID, interval start and end, readings, equipment and line, job or lot, activity state, common load evidence, meter overlap, site supply | Collect attributable equipment meter readings and trace any shared metered interval to logged activity. Union non-overlapping direct intervals and add the reconciled shared share once. Convert the total to MJ for the native electricity flow, then divide by N. Keep functional test output readings as separate conformance evidence. | kWh, converted to MJ | by metered interval and attributable trial, correction or test | consumption for all covered cohort activity, including attributable carryover | identified workshop and any contracted off-site check with its own ledger | Per reference flow | original meter readings, operating-state logs, coverage and attribution check |
| cp_residuals | adapter_contract_assembly | physical residuals and releases | disposition and measurement ledger | lot, identity, net mass, custody or authorization, destination, dates, handling links, measured release species and compartment if present; flux and paste actual supplier grade and solvent mass fraction, separate issue/return, net waste, verified retained/removed quantities, compatible gas-flow/period, covered unit count and capture boundaries | Check segregated weights or measured substance releases against direct records and match off-site shipments to receiver documentation. | kg by material or substance | each movement or measured period | all eligible cohort activities and their documented residual interfaces | workshop, recipient custody and named waste receiver | sum by actual outgoing material or elementary identity, without adding internal recirculation | inspection and waste receipts, authorization, metering or justified quality limitation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_first_count | reference flow denominator | N is the count of unique eligible units in the closed cohort for which actual physical return and first positive owner acceptance both exist. Require N greater than zero. | Qualifying order and unit or audited lot key, physical return, first owner acceptance | accepted assembly service count in item | unsd-cpc3-notes-2025; honor-prospectus-2020 |
| calc_exchange | inventory and custody per unit | For each exchange i divide total attributable quantity A_i by N once. Keep source units. Convert kWh to MJ only where required using factor 3.6. A missing value remains unknown. | disjoint attributable observations, matched N and original units | one amount per reference flow for each physical exchange | eu-ilcd-general-lca |
| calc_component_balance | charged and returned pieces and masses | Reconcile each original receipt or stock issue to installed mass, return to owner or unused stock, authorized discard, documented release where applicable, or closing held stock. Identify residual difference against measurement uncertainty. Include separately identified pre-existing eligible carryover where the cohort opens with it. Deduplicate internal moves and replacements. | lot issues, observed complete articles by status, unused returns, failed articles, waste and held stock | component and article balance with disclosed difference | honor-prospectus-2020; eu-ilcd-general-lca |
| reconcile_flux_residue_and_air | ethanol_soldering_flux; spent_ethanol_flux; discarded_sac305_paste; ethanol_to_air | Link actual in-house batches and documented board readiness. From recognized supplier composition and weighed issue and returns, reconcile net ethanol entering the process against verified retained mass, separate residue and capture/destroyed mass. Use representative measured outdoor emitted mass or a validated closed constituent balance including both the post-control duct and supported fugitive pathways. A measured mass concentration requires matched gas volume and interval. Do not equate unexplained residual or stock difference to ethanol release. Keep purchased populated board burdens outside in-house operations, without duplicating its embedded paste, flux or wastes. Pass reconciled raw amounts to the common normalization. | cp_parts_stock; cp_residuals; calc_first_count | raw attributable kg with distinct fate basis | epa-power-supply-assessment; sdapcd-soldering-operations; alpha-sac305-disposal |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_contract | service eligibility | Substantiate a real paid manufacturing order on customer-owned principal physical inputs through the accepted owner return. Resolve the accepted completion and exact workshop scope from dated same-order records. | contract and invoice or settlement, title and stocks, approved job and both gate records |
| dq_population | reference and exchanges | Use one compatible site and configuration, preserving revision and incoming board readiness. Account for each unit and all consumed resources within the same closed cohort, including attributable failed starts and corrections. State unmapped records, time gaps and effects. | cohort reconciliation, job revisions, first acceptance record, rejected-unit and stock logs |
| dq_meter_material | energy and materials | Validate meter and scale basis and quantify data coverage, overlaps, estimated shares and material discrepancies. Label measured, calculated, explicitly absent and missing separately. | source meter intervals, calibration or cross-check, supplier or tared data, allocation and uncertainty record |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validation_identity | service and declared unit | Reject an order without evidence of an identifiable fee, owner consignment of the principal board, required electronic parts and enclosure, and continuous owner title through the returned goods. Verify that the accepted article is a complete external regulated AC/DC adapter. An inspection record alone cannot establish eligibility. | unsd-cpc3-notes-2025; unsd-isic4-other-electrical; honor-prospectus-2020 |
| validation_gate | accepted_adapter_assembly; completed_adapter_return | Join actual physical return and first positive owner acceptance to the same identified complete unit. Validate unique eligible keys and positive N. Reject any held, failed or duplicate unit counted as output. Report acceptance and physical return separately when they occur on different dates. | honor-prospectus-2020; eu-ilcd-general-lca |
| validation_balance | electricity and physical outputs | Reconcile normalized exchanges to source units, activity intervals and the same denominator. Verify returns and waste as mutually exclusive terminal dispositions, and balance the case, board and complete article ledger within a disclosed measurement uncertainty. Record gaps and skip claims of completeness when evidence is missing. | eu-ilcd-general-lca |
| validation_scope | consumption of dataset | Check that component upstream chains, separate transport, owner verification and waste treatment are each represented only once in the combined product model. Mark unresolved native identity or quantity evidence before consumption. Report site and time representativeness and any excluded environment compartments. | unsd-cpc3-notes-2025; eu-ilcd-general-lca |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Link one eligible provider assembly service and matched material custody interfaces to a representative owner product inventory. |
| allowed_use | Gate-to-gate modelling of documented same-route workshops and comparable adapter configurations after checking material readiness, acceptance scope and energy attribution. |
| excluded_use | Full cradle-to-gate adapter supply without connecting owner inputs, whole-device production, downstream use, product compliance or performance claims, and all other services under the subclass. |
| required_metadata | Site and period, model and board state, buyer ownership and fee, declared process and gate, first acceptance count, part and output custody basis, shared utility driver, treatment and gaps. |
| required_quality_disclosure | Reporting cohort and records, unverified native IDs, unmeasured exchanges, measured and modelled shares, stock and dispositions reconciliation, missing coverage and reassessment limits. |
| update_trigger | Change in principal ownership, board receipt state, release configuration, assembly location, attributed tests, rejection and residual fate, major material or utility modelling change, or incompatible handback basis. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, printed pp. 473 and 482](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 title, processing fee, activity alignment and service subclass. |
| unsd-isic4-other-electrical | official_guidance | [UNSD ISIC Rev.4 2790](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2790) | Activity classification of a finished regulated solid-state AC/DC supply and separation from component-type converters. |
| unsd-isic4-distribution | official_guidance | [UNSD ISIC Rev.4 2710](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2710) | Exclusion of solid-state converters from distribution, transformer and control apparatus manufacture. |
| unsd-cpc3-static-converters | official_guidance | [UNSD CPC 3.0 subclass 46122](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/46122) | Static converter as a goods description, distinct from the processing service. |
| honor-prospectus-2020 | literature | [Shenzhen Honor Electronic 2020 prospectus, section 6, printed pp. 1-1-91–93, 1-1-97–100, 1-1-108–111](https://static.cninfo.com.cn/finalpage/2020-08-03/1208116497.PDF) | Actual customer issue of printed boards, electronic components and structural parts, fee and finished adapter assembly distinguished from board-only batches, stock accounting, inspection and acceptance. |
| eu-ilcd-general-lca | official_guidance | [European Commission JRC, ILCD Handbook, General guide for life cycle assessment, detailed guidance, 2010](https://op.europa.eu/en/publication-detail/-/publication/325e9630-8447-4b96-b668-5291d913898e) | Foreground boundaries, cut-off, unit process accounting, allocation and documented representativeness. |
| epa-power-supply-assessment | official_guidance | [U.S. EPA EPA/600/S-95/025](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=30003VL4.TXT), Manufacturing Process and Table 1 | Actual observed ethanol-based flux and waste transfers in a power-supply plant. Apply only to matched in-house stages. |
| alpha-sac305-disposal | literature | MacDermid Alpha, ALPHA OM355 SAC305 SDS §13 and solder paste recycling. https://www.macdermidalpha.com/sites/default/files/sds_pdfs/NA/248334_ALPHA%20ASSEMBLY%20SDS%20GHS%20UN_ENGLISH%20%28US%29.PDF#page=9; https://www.macdermidalpha.com/products/circuit-board-assembly/solder-recycling | Supports separately managed verified SAC305 surplus, with actual licensed receiving route verified independently. |
| sdapcd-soldering-operations | official_guidance | [San Diego County APCD, Soldering Operations](https://www.sdapcd.org/content/dam/sdapcd/documents/permits/emissions-calculation/soldering/APCD-Soldering-Operations.pdf#page=1), pp. 1–2 | Constituent balance and bounded applicability; evidence must distinguish capture and removal. |
