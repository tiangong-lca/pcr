---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.electronic-component-and-board-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Full-consignment surface-mount assembly of industrial sensor boards

## 1. Scope and Applicability

Use this PCR for fee-based physical surface-mount assembly of one declared revision of a conventional low-voltage wired industrial sensor printed circuit board (PCB) on one line at one site. The customer supplies and retains title to finished bare boards or bare panels and all principal electronic components, and retains title to the populated boards. The assembler supplies the documented tin–silver–copper solder paste and any declared minor process consumables and release packaging. Verify the service fee separately from any material charges. Start at the site's accepted custody of the ready-to-assemble kit. End at the first documented conforming factory release of individual populated boards for the same owner's collection or authorized carrier handoff at the site gate. Match the signed acceptance and actual custody record to the same boards. A commercial offer describes an eligible transaction pattern. The actual order, inventory and release records establish applicability for a specific job (`unsd-cpc3-board-services-2025`, `hansphere-consigned-pcba`, `aisler-pcb-consigned-assembly`, `aivon-consigned-intake`).

This route is a narrower subset of CPC 3.0 `88741`. Division 88 establishes the ownership and fee conditions. ISIC Rev. 4 class `2610` corroborates the physical population of boards. U.S. NAICS `334418` independently distinguishes board assembly activity from bare-board fabrication and finished-device manufacture. These activity classifications support the technical boundary. Apply the UNSD Division 88 conditions and `88741` to determine the CPC service (`unsd-cpc3-board-services-2025`, `unsd-isic4-electronic-boards`, `us-census-naics-board-assembly-2022`).

Exclude fabrication of bare boards and manufacture of semiconductors and other components, even where separate contract services could share the CPC leaf. Exclude partially consigned and turnkey jobs in which the assembler supplies principal inputs, assembler-owned board sales, stand-alone testing, other assembly routes such as through-hole mounting, integration of complete instruments or enclosures, software, firmware loading, design, security work, and downstream logistics, installation, use and end of life. A separately contracted complete measuring or control instrument belongs to the scope of CPC 3.0 `88745` when its Division 88 conditions apply. Include only documented order-specific inspection and physical acceptance checks integral to the in-scope board release (`unsd-cpc3-board-services-2025`, `us-census-naics-board-assembly-2022`, `ipc-electronic-assembly-acceptance-j`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.electronic-component-and-board-manufacturing-services |
| classification_refs | CPC 3.0 `88741`, narrower, full-consignment surface-mount board assembly as defined in section 1 (`unsd-cpc3-board-services-2025`) |
| covered_products | Paid physical population of customer-owned finished bare PCBs with customer-owned principal components for one conventional low-voltage wired industrial sensor board revision |
| excluded_products | Own-account or turnkey board manufacture and sales, bare-board and component fabrication, other assembly routes, finished-device integration, separate testing or repair, design, software, firmware loading, security work, and downstream activities |
| representative_product | Assembly service measured by one conforming individual populated industrial sensor PCB of the declared revision |
| production_route | Accepted kit receipt and staging, one-line surface-mount assembly, order-specific inspection and any authorized same-order rework, individual board release and custody reconciliation |
| market_state | Completed fee-based assembly at first accepted factory release to the existing owner or the owner's authorized carrier |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed full-consignment surface-mount assembly for one conventional low-voltage wired industrial sensor board of the declared revision |
| How much | 1 accepted individual populated board at first factory release |
| How well | Conform to the contracted physical assembly specification, the declared board revision and the documented release criteria. Record actual inspection closure and any contractually required integral physical check and disposition. Use the actual applicable acceptance specification and revision. |
| How long or cycle | One matched service cycle from accepted kit custody through first conforming factory release, including attributable setup, corrections and reinspection before release |
| reference_flow_link | `completed_board_assembly_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Full-consignment surface-mount assembly service for a conforming industrial sensor board |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | service fee and retained title to bare boards and principal components and populated boards; site and line; order and cohort identifier and dates; board revision and declared panel map; matched kit and component lot and release records; actual solder-paste grade; physical acceptance specification and revision; rework status; factory gate and custody recipient and residual responsibility |

Use the service item as the quantitative reference. Record the equal count of qualifying populated boards in the physical custody ledger. Keep the reportable specification identifier and the audit trail to restricted order records. No proprietary design files, firmware, or detailed bill of materials are required in the exported dataset.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_accepted_boards` | reference product and physical custody | Number of items | Item(s) | Derive the accepted count from unique board IDs or signed nonoverlapping panel-position counts. Use the verified panel map and trace acceptance, exclusion and custody at position level. A reaccepted board after pre-release rework counts once. Retests, panels, held or rejected boards, and empty or dummy positions contribute no service count. |
| `reconcile_stock_basis` | boards, component and consumable ledgers, rejects and returns | Number of items or mass | Item(s), kg | Keep gross panel count and individual board positions distinct. Reconcile components separately by actual type, specification and lot in the recorded unit. Support any conversion to mass with representative net weighed samples for the same specification and stock condition and retain scale, tare and sampling evidence. Preserve net residual mass and trace its originating counts where measurable. |
| `meter_site_energy` | electrical inputs and comparable meter records | Energy | kWh, MJ | Record interval kWh and meter hierarchy for the same site, line and order interval, including the in-scope portions of support and inspection loads. Multiply by 3.6 only when converting kWh to MJ. Retain both source and converted quantities and avoid duplicate parent and child meter coverage. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Finished customer-owned bare boards or bare panels and all principal components, accepted at the assembly site into recorded custody against the declared revision and matched consignment order |
| starting_condition_role | Custody input to the assembly foreground after independent production of the boards and components |
| product_classification_scope | Paid full-consignment surface-mount board assembly through first accepted physical factory release to the same owner |
| recursive_input_rule | Treat movement of work in progress, repeat inspection and authorized pre-release rework within the cohort as internal events. Reconcile and cancel duplicated movements at consolidation. Record unused returns across the gate as customer-property transfers. |
| upstream_dataset_requirement | Link purchased electricity, solder paste and other applicable assembler-supplied inputs once. Where included in the study boundary, pair residual transfers with documented treatment. The customer goods model links upstream boards, components and off-site logistics once, then applies the matched assembly service. |
| disclosure | Declare fee and ownership, gate, site and line, cohort dates and stock cut, revision, panel relationship, acceptance criteria, meter coverage, added inputs, rework and documented fates, infrastructure treatment, exclusions and material gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_custody_fee` | job agreement, receipt and release | Require a paid order for assembly, evidence of the customer's retained title, acceptance of all consigned principal inputs against the order and release records to the same owner or its authorized carrier. Carry physical property in the custody ledger and use the service fee only to establish the transaction. | `unsd-cpc3-board-services-2025`; `hansphere-consigned-pcba`; `aivon-consigned-intake` |
| `boundary_assembly_attribution` | factory stages and plant support | Include attributable receiving, short-term in-process staging, internal movement, setup, physical assembly, inspection, any authorized same-order pre-release rework, repackaging and residual handling up to the factory gate. Include site utility and equipment support for those stages. Identify infrastructure and any exclusion under the study's coverage rules with the attributable basis and significance disclosed. | `hansphere-consigned-pcba`; `us-epa-solder-lca-2005`; `eu-pef-method-2021` |
| `boundary_external_activities` | upstream fabrication, separately ordered work and downstream use | Separate the manufacture of boards and components, downstream freight and use, and separately contracted finished devices and tests. For physical checks used by the assembly order's acceptance gate, use the documented results, event counts and attributable resources. Transfer no generic material consumption, energy, yield or performance from public supplier or literature examples. | `unsd-cpc3-board-services-2025`; `us-census-naics-board-assembly-2022`; `ipc-electronic-assembly-acceptance-j`; `us-epa-solder-lca-2005` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `kit_custody` | Consigned kit receipt, staging and unused returns | required | Every qualifying order | Input ownership, kitted stock and custody changes | 1 Item(s) reference flow |
| `surface_mount_assembly` | Surface-mount assembly and attributable plant support | required | Every qualifying order | Actual materials, attributable electricity and service residuals, including same-order correction | 1 Item(s) reference flow |
| `quality_release` | Quality closure, release and disposition | required | Every qualifying order | Closure of the individual board count, physical custody, service completion and rejects | 1 Item(s) reference flow |

Each card describes one exchange or explicitly identified customer-property transfer. Maintain every actual component specification as a separately keyed exchange when inventory attribution requires it. The specific component examples below apply only when confirmed by the order. Add distinct rows for other observed inputs, residuals and elementary releases. Identify actual materials, receiving compartments and measured or defensibly estimated amounts. Air captured in plant equipment and waste transferred off-site require separate treatment of the actual released substance and the actual transferred residue. The unresolved cards specify modelling rules supported by the cited sources. Section 8 defines the site evidence required to populate them. An unmeasured material exchange is a data gap. Preserve evidence for any claim of absence. The site electricity record may cover several foreground stages. Partition it as needed while keeping one purchase total for each supply identity.

### Process: Consigned kit receipt, staging and unused returns (`kit_custody`)

#### Inputs

##### Product flows

###### Consigned finished bare PCB (`consigned_bare_pcb_in`)

Count accepted usable bare-board positions mapped to the declared revision. Retain receipt date, lot and gross panel count as separate evidence.

- Selected flow: Consigned finished bare PCB
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable recorded quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `aivon-consigned-intake`

###### Consigned surface-mount silicon sensor integrated circuit (`consigned_sensor_ic_in`)

Where mounted for the specified board, record the actual consigned sensor IC specification and count by lot and custody movement.

- Selected flow: Consigned surface-mount silicon sensor integrated circuit
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable recorded quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `aivon-consigned-intake`

###### Consigned thick-film chip resistor (`consigned_chip_resistor_in`)

Apply where the revision requires this component. Retain separate records for each resistance specification used and reconcile issued, fitted and unused pieces.

- Selected flow: Consigned thick-film chip resistor
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable recorded quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `aivon-consigned-intake`

###### Consigned multilayer ceramic chip capacitor (`consigned_ceramic_capacitor_in`)

Apply where the revision requires this component. Retain distinct lot and count records for each actual specification, including replacement during rework.

- Selected flow: Consigned multilayer ceramic chip capacitor
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable recorded quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `aivon-consigned-intake`

#### Outputs

##### Product flows

###### Unused conforming bare PCB returned to its owner (`unused_bare_pcb_return`)

Record only actual returns of conforming bare boards. Preserve lot, count state and the owner's signed acknowledgement.

- Selected flow: Unused conforming bare PCB returned to its owner
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable recorded quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `hansphere-consigned-pcba`

###### Unused consigned surface-mount silicon sensor integrated circuit returned to its owner (`unused_sensor_ic_return`)

Where returned, reconcile this part against original lot and count and the physical return record. Record any other returned component specification on its own exchange.

- Selected flow: Unused consigned surface-mount silicon sensor integrated circuit returned to its owner
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable recorded quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `hansphere-consigned-pcba`

### Process: Surface-mount assembly and attributable plant support (`surface_mount_assembly`)

#### Inputs

##### Product flows

###### Purchased grid electricity (`grid_electricity_in`)

Attribute measured power use to the order, including relevant receiving, line setup, processing, documented inspection, rework and plant support. Retain supplier region, period and meter hierarchy.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable recorded quantity per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `us-epa-solder-lca-2005`; `eu-pef-method-2021`

###### Tin–silver–copper solder paste (`tin_silver_copper_paste_in`)

Reconcile net as-supplied paste by actual formulation and lot, including the formulated flux vehicle. Trace actual application, installed solder and board-retained flux, spent paste and independently captured residue by actual fate.

- Selected flow: Tin–silver–copper solder paste
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `us-epa-solder-lca-2005`

###### Separately issued surface-mount flux (`separate_reflow_flux_in`)

Include the actual separately issued flux grade and lot only when the covered SMT or authorized same-order rework applies it. The integral vehicle of a purchased paste remains counted with that paste.

- Selected flow: Separately issued surface-mount flux
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable measured net mass by the matched positive first accepted board count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `itw-reflow-flux-application`

###### Industrial tap water (`tap_water_in`)

Include when plant water records document attributable process or support consumption. Exclude domestic uses by the recorded meter hierarchy and retain the actual supply identity.

- Selected flow: Industrial tap water
- Flow property / unit: Volume / m3
- Amount rule: Attributable recorded quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

#### Outputs

##### Waste flows

###### Spent tin–silver–copper solder paste (`spent_solder_paste_out`)

Record the net weight of this segregated waste where sent to treatment. Trace the dated dispatch, downstream recipient and recorded treatment route.

- Selected flow: Spent tin–silver–copper solder paste
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `us-epa-solder-lca-2005`

###### Captured reflow flux residue sent to treatment (`reflow_flux_condensate_out`)

Use for actual removed and separately transferred condensate or collected solid flux deposits. Select each documented material state and receiving path independently. Distinguish retained deposits, carried carrier media, spent paste and wastewater.

- Selected flow: Captured reflow flux residue sent to treatment
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable measured net mass by the matched positive first accepted board count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `reflow-flux-management-epo`

###### Spent reflow capture media sent to treatment (`reflow_spent_capture_media_out`)

Use only for an identifiable used filter or other capture media actually removed and transferred. Weigh the transferred used media net of transfer container tare. If the captured loading remains on that media, keep it in the same managed waste quantity.

- Selected flow: Spent reflow capture media sent to treatment
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable measured net mass by the matched positive first accepted board count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `reflow-flux-management-epo`

###### Discarded bare circuit-board panel rails (`panel_rail_scrap_out`)

Where generated, segregate the panel frame or rails from individual board counts and record their material specification, net mass and actual destination.

- Selected flow: Discarded bare circuit-board panel rails
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

###### Assembly support wastewater sent to treatment (`water_to_treatment_out`)

Apply only where the site records a specific attributable wastewater transfer to a treatment service. Retain actual composition evidence, receiver and volume. Direct release of identified substances belongs to separate elementary flow records.

- Selected flow: Assembly support wastewater sent to treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable recorded quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

### Process: Quality closure, release and disposition (`quality_release`)

#### Inputs

##### Product flows

###### Static-shielding bag for board release (`shielding_bag_in`)

Record the actual new bag specification and number used for release where evidenced. Keep returnable carrier movements and any other packaging type on their own records.

- Selected flow: Static-shielding bag for board release
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable recorded quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `hansphere-consigned-pcba`

#### Outputs

##### Product flows

###### Full-consignment surface-mount assembly service for a conforming industrial sensor board (`completed_board_assembly_service`)

One reference service is completed for each uniquely identified conforming board at its first documented factory release and owner handoff.

- Selected flow: Full-consignment surface-mount assembly service for a conforming industrial sensor board
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-board-services-2025`; `ipc-electronic-assembly-acceptance-j`

###### Conforming customer-owned populated sensor PCB (`accepted_populated_pcb_transfer`)

Match the accepted physical boards to the service count and the signed custody handoff. Record a customer-property transfer in the physical ledger.

- Selected flow: Conforming customer-owned populated sensor PCB
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable recorded quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `hansphere-consigned-pcba`; `ipc-electronic-assembly-acceptance-j`

###### Nonconforming populated sensor PCB returned under retained customer ownership (`nonconforming_pcb_owner_return`)

Track customer-authorized return of identifiable nonconforming boards that remain property and have no evidenced waste designation at handoff. Keep separate from accepted boards and waste transfers.

- Selected flow: Nonconforming populated sensor PCB returned under retained customer ownership
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable recorded quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `hansphere-consigned-pcba`; `eu-pef-method-2021`

##### Waste flows

###### Discarded populated industrial sensor PCB (`rejected_populated_pcb_waste`)

Record nonconforming populated boards only once as waste when the documented disposition authorizes that fate. Match net waste mass and original board count to the actual receiving and treatment record.

- Selected flow: Discarded populated industrial sensor PCB
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_first` | single-order loading and plant utilities | Assign directly measured order or line activity first. For each shared pool, isolate the nonoverlapping meter interval and sites of use, substantiate the relevant physical driver for that pool, and reconcile allocated quantities and noncovered loads to that pool total. Examples are paired logged operating-state durations and measured power for shared line equipment, metered flow for plant air, and documented zoned load for ventilation. Report driver measurements, residual load, uncertainty and shares. Hold a materially shared pool with no defensible driver for review. | `eu-pef-method-2021`; `us-epa-solder-lca-2005` |
| `allocate_rework_cohort` | set-up, holds, failed attempts, rework and rejection | Assign measurable setup, rework and rejected production to the responsible order. Include process resources for every attempted item within its cohort, including unsuccessful rework, and divide by unique accepted units from that same closed cohort. Link any completely failed order to its own signed closure and disclose its resources separately. A zero accepted count leaves its unit result undefined. | `eu-pef-method-2021`; `hansphere-consigned-pcba` |
| `allocate_property_and_fates` | custody, unused material and residuals | Treat accepted customer boards and unused returns as property transfers. Carry their physical quantities and the ownership evidence. Apply the documented route for nonconforming customer property and waste. Claim a distinct co-product only with evidence of separate specifications, intended function and actual exchange. Require a declared treatment and recycling convention and documented applicable fate for any modelled recovery. No avoided virgin production is included by default. | `unsd-cpc3-board-services-2025`; `hansphere-consigned-pcba`; `eu-pef-method-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

The site maintains the following evidence ledgers for the cohort. The public PCB assembly examples, acceptance document and solder life-cycle study supply scope and data categories. They supply no transferable quantity ranges for this factory route. Use actual foreground records and state their representativeness and uncertainty. For each material gap, state what was observed, what remains unmeasured and what is excluded, with an explicit impact or completeness limitation.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_fee_title` | `kit_custody` | contract, ownership and custody eligibility | signed order, fee record and custody records | order ID, payer, service fee line, owner and custody counterparties, supplied-input responsibility, facility and revision | Match the effective agreement, custody receipts and invoice line or equivalent paid-service record and verify retained title through release. | transaction and custody event | each order and custody event | effective order through first factory handoff | receiving, storage and release at named site | Link by order, revision, lot and receiving or releasing party. Preserve title for all principal inputs and populated boards. | signed order, fee evidence and reconciled custody register |
| `cp_consigned_stock` | `kit_custody` | bare-board positions, components and unused returns | inventory movements and matched stock reconciliation | order and revision, lot, supply identity, panel mapping, panel count, usable and empty positions, opening and closing stocks, installed, held, scrap, unused-return quantities and dates | Reconcile receipt, issue, line returns and physical dispatch by specification. Verify sampled item-to-mass conversions through tared net weights and a calibrated scale only when needed. | panel count, Item(s), and kg if weighed | each movement with cohort opening and closing census | input custody through cohort cut and handoff | specified receiving store, line and factory gate | Preserve raw panels, count board positions and reconcile each separate component or board specification. Cancel internal movements at consolidation. | signed receipts, verified panel map, movement ledger, signed return and stock records, calibration and tare where relevant |
| `cp_consumables` | `surface_mount_assembly` | operator inputs and packaging | material issue, lot stock and tared weighing | actual grade or item specification, batch, issue, unused return, stock, waste dispatch, tare and measured weights or counts | Reconcile physically consumed paste, attributable cleanup items and release packaging using actual order issues and returns. If applicable, separate weighed paste residue and verified retained material from the whole paste issue. | kg or Item(s) by item | each issue or return and at stock cut | setup through release closure | designated line, stores and release bench | Distinguish consumption, physical incorporation, remaining usable inventory and residuals by declared specification. | supplier specification, movement ledger, calibrated scale or count, tare reference |
| `cp_energy_plant` | `surface_mount_assembly` | consumed electrical energy and actual supporting utilities | timestamped submeter and line event records | meters and parent relation, interval and coverage, energy supply, readings, uptime and checked events, calibration, support utility readings, raw driver and shared pool totals | Pair interval readings with the order timeline. Submeter direct loads where feasible and document remaining shared utility pools and physically causal drivers in the same interval. Reconcile to site readings and document utility changes and any material unmeasured load. | kWh, MJ after conversion, and separately measured utility in its physical unit | each meter interval with batch and period close | order setup through last covered quality and support events | receiving areas, named line, quality station and documented shared systems | Count direct and allocated shared loads without overlap. Partition plant support and in-process inspection using their evidenced driver. | calibrated meter log, meter map and coverage statement, line activity log and reconciled pool shares |
| `cp_board_release` | `quality_release` | physical release and acceptance closure | signed quality closure, deviation and custody records | exact board or panel-position IDs, drawing revision, criterion revision, inspection and any required physical check results, disposition, parent rework ID, approval and custody dates | Join customer order, inspection and deviation closure, reinspection and first release with physical handoff. Keep inspection summaries auditable through controlled local records. | Item(s) and event count | every attempted board or mapped position, check and disposition | assembly order through first release and custody handoff | named line, quality station and defined factory gate | Count distinct eligible first releases once. Retain nonconforming, held, scrapped, failed and retested positions in the same cohort ledger. | signed release, cohort closure, matched custody and linked record of inspection outcomes |
| `cp_reflow_flux` | `surface_mount_assembly` | Actual flux application, reflow residue and environmental release | Lot specifications, run and rework records, weights, ventilation, maintenance and monitoring records | line, order and board positions, paste lot and flux system, separate flux, issues or net weighings, application, actual thermal profile and atmosphere, rework event, installed and retained material, condensate or deposits, capture media, cleanup or replacement and destination, recirculation and net exhaust, sampled species or particle fraction, concentration, matched volume, detection and coverage | Match material, application, reflow and authorized repair to the order and actual interval. Verify solder and board-retained residues, equipment deposits, capture transfer and wastewater destinations, and actual final exhaust and fugitive coverage. Reconcile capture service and estimates across all covered jobs. | kg, original issue unit, mg/m3 or m3 | Each material lot, reflow or rework interval and associated removal or release | Matched cohort with attributable setup, permitted rework and capture interval | In-gate assembly and reflow and authorized correction, with actual serving ventilation and capture paths | Reconciled use and removed or discharged amounts by formulation, state, source and fate | Product specification, thermal record, weights and capture logs, waste receiver, sampling and coverage |
| `cp_residuals` | `quality_release` | scrap, off-site residual transfer and direct emissions | waste records and actual release measurements or reviewed estimates | stream, grade, lot or order, container tare, net amount, custody, actual receiving treatment, named substance, receiving compartment and measurement method | Inventory site pathways from movement, inspection, waste and utility records. Verify transfer by receiver receipt and check material direct releases against independent measurement or a documented site-specific estimate. Record separate streams and preserve the evidence for absences and gaps. | kg, m3, or actual substance mass for release | each residual movement or representative monitoring interval | attributable production and documented disposition through cohort closure | specified factory boundary and first receiving party | Reconcile each stream separately with the affected order and relevant stock or event basis. Assign one final fate per reject or residual portion. | tared measurement, chain of custody, verified waste transfer and receiving documents, source assessment and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calculate_accepted_count` | `completed_board_assembly_service`; `accepted_populated_pcb_transfer` | Count verified unique board IDs or distinct panel and valid position pairs with completed quality closure and signed handoff. Use actual net accepted positions per panel after removing empty, dummy, rejected, held and duplicate positions. Match released and transferred counts and record first-pass closure separately from eventual accepted count. | cp_consigned_stock; cp_board_release | Positive unique accepted service denominator for the matched cohort and matching physical board count | `hansphere-consigned-pcba`; `ipc-electronic-assembly-acceptance-j` |
| `calculate_custody_balance` | board and component custody records | On a common board-position basis, opening stock plus accepted receipts equals closing stock plus conforming released boards plus unused returns plus nonconforming property returns plus recorded scrap and other explained losses, with stock including held and unfinished positions. Run a separate component balance per specification between opening stock and receipts versus closing stock, incorporated parts, returns and documented losses. Transfers within the order cancel. | cp_consigned_stock; cp_board_release; cp_residuals | Reconciled stock and product-property transfer counts with explained differences | `aivon-consigned-intake`; `hansphere-consigned-pcba` |
| `calculate_shared_load` | `grid_electricity_in` and recorded shared pools | Add direct nonoverlapping order readings to each distinct shared pool amount multiplied by the order's measured driver divided by the total covered driver for that pool. Retain every order and other assigned load in the common denominator and reconcile the unassigned part. Preserve source kWh and convert by multiplying by 3.6 for MJ if needed. | cp_energy_plant | Attributable cohort electrical energy and traceable allocation per utility pool | `us-epa-solder-lca-2005`; `eu-pef-method-2021` |
| `calculate_reflow_flux_fates` | Actual paste, separately supplied flux and reflow residues | Reconcile as-supplied usage by lot from opening usable stock plus issues less closing usable stock, unused returns or retransfers. Match application and approved rework to installed solder, solid or other flux residues retained on boards, spent unreflowed paste, deposits held in the oven or ductwork, actually removed condensate and media, cleaning wastewater and evidenced atmospheric discharge. Use compatible material or species bases and retain unclosed amounts. Recirculated exhaust stays internal. Captured residue still held in spent media or mixed waste belongs to the same manifested stream. Reconcile shared capture and support across every actual job in the applicable service or maintenance interval. Use a demonstrated physical driver for that source and retain unresolved shares. | cp_consumables; cp_reflow_flux; cp_residuals | Raw material usage and disjoint documented fates, including unresolved amounts | `reflow-flux-management-epo`; `itw-reflow-flux-application`; `infineon-smt-reflow-residue` |
| `calculate_reflow_outlet` | Environmental releases from reflow or actual approved rework | Use verified final-outlet species mass or compatible concentration times actual net discharged volume excluding recirculation, for the same outlet and interval. Convert to kg on matched conditions and distinguish ducted and independently evidenced fugitive paths. An estimate needs compatible actual formulation, cycle, equipment, controls, identified species, activity and final scope. Match composition to demonstrated environmental fate. Match each reflow, distinct rework or cleaning method to its own evidence and use post-control measurement without a second capture deduction. Record named species only with confirmed identity, chemical or particle basis and release evidence. Aggregate VOC or alloy composition cannot establish any specific vapour, solder-metal or aerosol release. Preserve detection limits and uncovered periods. | cp_reflow_flux; cp_residuals; calculate_reflow_flux_fates | Attributable mass by actual species, final outlet and interval coverage | `reflow-flux-management-epo`; `itw-reflow-flux-application`; `eu-pef-method-2021` |
| `calculate_exchange_per_service` | attributable amounts other than the fixed service output | Divide each documented attributable cohort exchange quantity by the unique accepted service count for the same cohort. Maintain numerator unit and separate exchange identity. Include setup, retries, rejects and residuals. Withhold normalization if the count is zero or the relevant physical quantity has a material unclosed gap. | cp_board_release; cp_consigned_stock; cp_consumables; cp_energy_plant; cp_residuals; cp_reflow_flux; calculate_reflow_flux_fates; calculate_reflow_outlet | Inventory amount per reference service and list of unresolved or excluded quantities | `eu-pef-method-2021`; `hansphere-consigned-pcba` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_eligibility` | study applicability and ownership | Require actual paid assembly terms and full consignment of the principal inputs with retained ownership at handoff. Limit the cohort to a single site, line, revision and covered physical route. | signed agreement, fee line, lot custody records and verified gate |
| `quality_closure` | reference and physical transfer | Use a positive reconciled cohort denominator with traceable physical criteria and first accepted release. Identify late or outstanding holds and incomplete or unmatched events before treating the cohort as closed. | signed disposition and custody records, board-position reconciliation and distinct rework or retest references |
| `quality_quantity` | resources, wastes and foreground data completeness | Declare measured, allocated, estimated, demonstrably absent and missing quantities separately. Explain residual differences and use documented instrument accuracy, time coverage, structural allocation uncertainty, and uncertainty introduced by estimates. Block complete designation when material gaps are unresolved. | meter and weighing evidence, reconciliation worksheets, coverage register and uncertainty statement |
| `quality_privacy` | authorized audit and exported data | Retain the stable evidence keys and the source of each criterion and quantity. Preserve restricted technical material in the controlled site records. Export sufficient cited, summarized evidence for reference, coverage and result interpretation. | auditable record references and permitted aggregate release, ownership and resource evidence |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope_and_gate` | eligibility and reference qualifiers | Reject an unmatched fee or title record, mixed revision or line, partially consigned principal inputs, missing actual custody handoff or a job whose delivered object is a complete device or separately purchased test. Verify the actual invoked physical acceptance criterion and revision. | `unsd-cpc3-board-services-2025`; `hansphere-consigned-pcba`; `ipc-electronic-assembly-acceptance-j` |
| `validate_count_and_stock` | units, lot joins and balance | Verify 1 Item(s) per uniquely accepted first-release board, equal to the custody ledger count for the declared cohort. Check gross panels versus valid positions, duplicate IDs, rework and retest status, disjoint reject, return and waste routes, and closing stock. Require a reconciliation for every material balance with measured uncertainty or a documented discrepancy. Treat unresolved material differences as incomplete. | `aivon-consigned-intake`; `hansphere-consigned-pcba`; `ipc-electronic-assembly-acceptance-j` |
| `validate_utilities_and_residuals` | meter hierarchy, quantities, fates and data gaps | Verify nonnegative physical quantities, valid units, matching time and site boundaries and a traceable driver with a positive pool denominator. Reconcile duplicate meters and require attributable waste, emissions and treatment evidence where relevant. Review material missing data, unknown fate and unsupported credits explicitly. | `us-epa-solder-lca-2005`; `eu-pef-method-2021` |
| `validate_scope_limits` | verification outcome and reuse | Report the examined order, record sources, checks performed and skipped, findings, evidence gaps and completeness. Review an incompatible service or physical flow identity, unverified UUID support or unresolved site coverage before external deployment of a native model. A mechanical dataset check does not establish eligibility, scientific approval or an assembly performance claim. | `unsd-cpc3-board-services-2025`; `ipc-electronic-assembly-acceptance-j`; `eu-pef-method-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Assembly service module applied once in the compatible customer board model at the service gate, after eligibility, quality and data checks |
| allowed_use | Same declared fee-based full-consignment route of comparable revision, line, site conditions and observation period, with transfer justified against the actual order and the study boundary |
| excluded_use | Generic populated-board product inventory, turnkey or bare-board manufacture, standalone testing, firmware, complete devices, downstream logistics and device performance, use or end of life |
| required_metadata | Count reference and physical custody distinction, fee and retained title, board revision, site and line, traceable source record keys, cohort dates and stock reconciliation, rule and factor references, acceptance basis, treatment and coverage choices |
| required_quality_disclosure | Observed counts and lot representativeness, rework and disposition, shared-pool method and uncertainty, evidence limitations, unresolved identities, measured and missing or excluded quantities, and permitted terms of reuse |
| update_trigger | Change in title or principal supply split, board revision or panel mapping, covered assembly route, release criteria, energy supply, line or site boundary, allocation or treatment, or availability of material data |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-board-services-2025` | official_guidance | [UNSD CPC 3.0 Explanatory Notes, pp. 473, 481–482](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=473) | Division 88 fee and title conditions, the 88741 leaf and adjacent finished-device services |
| `unsd-isic4-electronic-boards` | official_guidance | [UNSD ISIC Rev. 4 class 2610](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/27/2610) | Independent activity context for population of PCBs within electronic board manufacture |
| `us-census-naics-board-assembly-2022` | official_guidance | [U.S. Census Bureau 2022 NAICS, 334418, printed p. 267](https://www.census.gov/naics/reference_files_tools/2022_NAICS_Manual.pdf) | Independent separation of population of boards from bare-board production and finished-device manufacture |
| `hansphere-consigned-pcba` | extension_guidance | [HanSphere full-consignment PCB assembly service](https://www.han-sphere.com/pcb-consignment-assembly/) | Primary service example of customer bare boards and components, assembly fee, traceability, inspection and unused material return |
| `aisler-pcb-consigned-assembly` | extension_guidance | [Aisler PCB consigned assembly](https://www.aislerpcb.com/pcba) | First-party separation of full consignment from partial and turnkey supply, including inspection and counted unused-material return |
| `aivon-consigned-intake` | extension_guidance | [AIVON consigned assembly intake](https://www.aivon.com/faq/pcb-assembly/can-i-supply-my-own-components-for-pcb-assembly/) | Primary commercial evidence of order, packing-list, lot and quantity controls and incoming acceptance for consigned components |
| `ipc-electronic-assembly-acceptance-j` | standard | [IPC-A-610J, public contents and scope context](https://www.electronics.org/TOC/IPC-A-610J_TOC.pdf) | Nature of assembly acceptance evidence. The applicable revision and selected criteria come from the actual order |
| `us-epa-solder-lca-2005` | literature | [U.S. EPA, Solders in Electronics LCA, EPA-744-R-05-001, §2.4.1](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=20017IVC.TXT) | Distinct solder paste, physical assembly electricity and application stage inventory categories |
| `reflow-flux-management-epo` | literature | [Vitronics Soltec, Flux management system for a solder reflow oven, EP 0999007 A1](https://data.epo.org/publication-server/rest/v1.2/publication-dates/20000510/patents/EP0999007NWA1/document.pdf#page=4), paragraphs [0002]–[0005] and [0034]–[0037] | Potential vapour generation, migration, condensation and capture. The design provides no installed configuration, efficiencies or site rates. |
| `itw-reflow-flux-application` | extension_guidance | [ITW EAE, Flux application and collection](https://www.itweae.com/applications/electronic-assembly-materials/flux) | Equipment maker documents separately applied or paste-formulated flux and reflow collection and exhaust. Match actual application and formulation to the order. |
| `infineon-smt-reflow-residue` | extension_guidance | [Infineon, SON Package Soldering Guidelines](https://www.infineon.com/assets/row/public/documents/24/42/infineon-additional-product-information-son-packages-applicationnotes-en.pdf#page=18), §§3.2 and 5 | Distinguishes paste, solder joints and board-retained flux residues in relevant SMT reflow. The example does not set this site's composition or profile. |
| `eu-pef-method-2021` | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | General inventory coverage, subdivision, physically supported allocation and waste disclosure |
