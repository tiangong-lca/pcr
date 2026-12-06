---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.corrugated-paper-and-paperboard-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll manufacture of unprinted single-wall corrugated paperboard sheets

## 1. Scope and Applicability

Use this PCR for fee-based conversion of customer-owned inner liner, outer liner and fluting medium reels into unprinted, double-faced, single-wall corrugated paperboard sheets. The customer retains title to the reels and accepted sheets. The service uses ready-to-use starch adhesive, grid electricity and purchased steam for corrugator heating. The service starts at accepted reel receipt at the corrugator site and ends at acceptance and handoff of unprinted flat sheets at the same site. The flat sheet is a custody transfer and the accepted sheet mass measures the delivered service. The service order and charge establish the transaction (`unsd-cpc3-corrugated-services-2025`).

Exclude supplier-owned board manufacturing in which the provider takes title to the board as goods (CPC 3.0 `32151`), customer transport off site, upstream pulp and base-paper production (including outsourced base-paper manufacturing services under `88321`), single-face and multiwall board, reel output, preprinted or coated sheets, and contracts that extend to printing or box conversion. Model slotting, die-cutting, folding, stitching, taping and box gluing as separate operations after the sheet gate. Standalone printing services are separately classified under `89121`. On-site steam generation and in-house adhesive formulation require an expanded process model outside this route (`unsd-cpc3-corrugated-services-2025`, `fefco-corrugator-process`, `fefco-lci-2024-boundaries`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.corrugated-paper-and-paperboard-manufacturing-services |
| classification_refs | CPC 3.0 `88322`, narrower subset restricted to the toll route and flat sheet gate described here (`unsd-cpc3-corrugated-services-2025`) |
| covered_products | Toll corrugation of three customer-owned paper webs into accepted, unprinted, double-faced single-wall sheets |
| excluded_products | Operator-owned board sales, base-paper manufacture, other wall constructions and forms, printing and box conversion, and the utility and adhesive routes excluded in section 1 |
| representative_product | Two liners bonded to one fluted medium with ready-to-use starch adhesive, slit and cross-cut into flat sheets for return to the customer |
| production_route | Accepted reel receipt and issue, heated fluting and single-facing, second liner bonding and setting, slitting and cross-cutting, stacking, inspection and handoff |
| market_state | Completed service at the agreed plant handoff point after documented acceptance of net flat sheets, before printing or further conversion |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed toll corrugation service for customer-owned liner and fluting medium reels |
| How much | Service delivering 1 kg net accepted flat sheet mass as handed over, at recorded handoff moisture |
| How well | Confirm the ordered paper grades and single-wall flute profile, accepted dimensions and declared grammage basis, and contract limits for bonding, warp and damage using documented acceptance checks |
| How long or cycle | A closed lot or traceable campaign from reel receipt to accepted handoff, including attributable setup, changeovers, cleanup and rework |
| reference_flow_link | `completed_sheet_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll manufacture service for unprinted single-wall corrugated paperboard sheets |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | fee-based agreement and customer ownership of reels and sheets; plant and line; lot or campaign dates; grades and known furnish for each liner and the medium; flute profile and single-wall construction; accepted sheet dimensions; bonding criteria; warp criteria; damage criteria; grammage with conditioning basis; wet-basis moisture at handoff; ready-to-use starch adhesive; steam and electricity supply; acceptance gate and residual disposition responsibility |

The reference kg measures accepted net sheet mass delivered by the service. Report the actual board mass separately as a customer material transfer and count one service reference.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_net_basis` | service reference and all exchanges | Mass | kg | Weigh the accepted handoff lot on a calibrated scale. Subtract pallets, straps and other tare. Exclude rejected stacks and stock not handed over. Report 1 kg reference flow per 1 kg of accepted net sheet mass on the as-handoff moisture basis. |
| `measure_area_grammage` | acceptance and any area-based records | Area and mass per area | m2; g/m2 | Compute net accepted area from measured final sheet length and width and the accepted count, by sheet specification. Use representative board specimens and document whether grammage was measured at handoff or under a specified conditioning atmosphere. Area times grammage divided by 1,000 estimates handoff kg only when the grammage represents the same material and moisture state. Reconcile the estimate to the weighing record. Conditioned grammage alone cannot set the denominator (`fefco-basis-weight-method`). |
| `measure_moisture` | paper reels, board, residues and paper stock | Mass fraction | kg water/kg wet material | Pair the net wet mass and wet-basis moisture fraction from representative samples of the same material and lot. Use ISO 287:2017 for paper and board where applicable, or a validated equivalent. For adhesive and wet wastes record measured solids or traceable batch composition. Compute dry solids from each wet mass and its own measured fraction. Keep dry solids in the yield check and preserve the actual handoff basis for service normalization (`iso-287-2017`). |
| `meter_utility_basis` | grid electricity, purchased steam and returned condensate | Energy and mass | kWh; kg; MJ where supported | Keep electricity meter readings and use 1 kWh = 3.6 MJ if conversion is needed. Record purchased steam mass and condensate mass separately. If the supplier or selected dataset requires delivered thermal energy, use measured supply and return states, usable enthalpies and the actual supplier return convention. Preserve the energy and mass reconciliation and create one purchased steam supply link. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer's liner and medium reels accepted at the site with roll IDs, grades, custody and net mass established |
| starting_condition_role | Start of the contract conversion foreground; rolls moved across the site gate under customer ownership |
| product_classification_scope | Outsourced conversion ending at accepted unprinted single-wall flat sheets under retained customer title |
| recursive_input_rule | Keep same-site rework in the same service ledger and cancel duplicate internal transfers in the consolidated inventory. Treat unused customer rolls leaving the site as separate custody returns. |
| upstream_dataset_requirement | In the service model link supplied adhesive, electricity, purchased steam, water and service-attributable waste handling as applicable. Link upstream liner and medium supply in the customer's material model. Specify which party links each treatment and use consistent provider and gate evidence. |
| disclosure | Declare receipt and handoff points, title and responsibility, cohort and open lots, metering and allocation boundary, return streams, material stock and destination records, applicable emissions and gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_ownership_gate` | service eligibility and gates | Verify ownership and fee terms from the agreement, reel custody from accepted receipt, and completion from a lot-matched handoff. Exclude upstream paper production, off-site transport of customer goods, board sales, and printing or conversion after the sheet handoff. | `unsd-cpc3-corrugated-services-2025`; `fefco-corrugator-process` |
| `boundary_covered_operations` | corrugator line and support | Include on-site reel handling and storage attributable to the covered lots, unwinding and conditioning, fluting and single-facing, second liner bonding, setting, slitting and cross-cutting, stacking, acceptance and loading at handoff. Include attributable startup, idle, grade changes, cleanup, rework, purchased utilities and handling of residues up to documented transfer. | `fefco-corrugator-process`; `fefco-lci-2024-boundaries` |
| `boundary_evidence_scale` | external inventory and joint sites | Use line or lot evidence to isolate the flat sheet gate at an integrated site. If a site cannot separate the corrugator from printing or box conversion, record a material data gap. FEFCO's published corrugating-and-converting inventory has a finished-box gate; its totals and factors cannot supply sheet-service amounts. | `fefco-lci-2024-boundaries`; `eu-pef-method-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `reel_intake` | Reel receipt and custody | required | Every covered lot | Accepted receipt, identification, stock and unused return | 1 kg reference flow |
| `corrugation` | Corrugation, bonding and cutting | required | Every covered lot | Fluting, single-facing, double-backing, setting, cutting and trim handling | 1 kg reference flow |
| `site_utilities` | Purchased utilities and cleanup | required | Every covered lot | Attributable utility supply, condensate return and cleaning-water accounting | 1 kg reference flow |
| `sheet_release` | Inspection and sheet handoff | required | Every covered lot | Accepted board custody transfer, service delivery and nonconforming sheet disposition | 1 kg reference flow |

The cards represent gate exchanges. Unwound webs, single-face board, bonded web, staged sheets and traceable in-line rework are internal transfers. Add separate atomic exchanges for actual ancillary inputs, such as strapping or pallets supplied by the converter, and actual emissions or wastes supported by site evidence. Keep incoming reel cores and wrap out of net paper weights and record gate transfers separately when they leave with the customer or a treatment provider. Add a return using the same material identity only when the returned specification and custody are confirmed.

### Process: Reel receipt and custody (`reel_intake`)

#### Inputs

##### Product flows

###### Inner linerboard reel (`inner_liner_in`)

Track customer-owned inner facing by reel ID, grade and paper-only net weight at accepted intake. Retain moisture and stock records for the lots in scope.

- Selected flow: Inner linerboard reel
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fefco-corrugator-process`

###### Outer linerboard reel (`outer_liner_in`)

Track customer-owned outer facing separately. It may use the same grade as the inner facing, but retain layer and grade evidence for each issue.

- Selected flow: Outer linerboard reel
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fefco-corrugator-process`

###### Corrugating medium reel (`fluting_medium_in`)

Record customer-owned fluting medium before it enters the corrugating rolls. Retain its grade, net weight and moisture evidence.

- Selected flow: Corrugating medium reel
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fefco-corrugator-process`

###### Customer-owned paperboard core on an incoming reel (`customer_paperboard_reel_core_in`)

Record the core of an accepted inner liner, outer liner or fluting reel when its paperboard material and customer ownership are confirmed. Record the net core-only mass as a custody input and reconcile it with the original reel tare. Do not include it in the net incoming paper mass or link it as converter-purchased material.

- Selected flow: Customer-owned paperboard core on an incoming reel
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `record_reel_cores`
- Sources: `sonoco-paperboard-mill-core`; `fefco-reel-finishing-2017`

#### Outputs

##### Product flows

###### Unused inner linerboard reel (`inner_liner_return`)

Record accepted inner liner returned to the customer without conversion only when it actually leaves the gate. Record its remaining net mass; material still held on site is stock.

- Selected flow: Unused inner linerboard reel
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-corrugated-services-2025`

###### Unused outer linerboard reel (`outer_liner_return`)

Keep unused outer facing returned to the customer separate from both finished board and other returned grades.

- Selected flow: Unused outer linerboard reel
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-corrugated-services-2025`

###### Unused corrugating medium reel (`fluting_medium_return`)

Confirm custody and net weight of any unused medium returned before forming. Reconcile the return against the original accepted medium stock.

- Selected flow: Unused corrugating medium reel
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-corrugated-services-2025`

###### Paperboard reel core returned to the owner (`returned_paperboard_reel_core`)

Record the core-only mass on documented handback, whether the core is returned bare or still supports a usable partial reel. In the latter case assign the paper-only mass to the original paper grade return. Keep each core out of any separate waste or return total already recorded for that same movement.

- Selected flow: Paperboard reel core returned to the owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `record_reel_cores`
- Sources: `fefco-reel-finishing-2017`

### Process: Corrugation, bonding and cutting (`corrugation`)

#### Inputs

##### Product flows

###### Ready-to-use starch adhesive (`starch_adhesive_in`)

Record supplied adhesive as wet mass and retain a matched solids fraction. Record the preparation and constituents of the supplied adhesive in its supplier dataset.

- Selected flow: Ready-to-use starch adhesive
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fefco-corrugator-process`

#### Outputs

##### Waste flows

###### Discarded paperboard reel core (`discarded_paperboard_reel_core`)

Record separately discarded paperboard cores net of separately collected paper tails or other material, using site weights and the confirmed waste receiver. Keep usable cores returned or retained on site out of this total.

- Selected flow: Discarded paperboard reel core
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `record_reel_core_waste`
- Sources: `fefco-reel-finishing-2017`

###### Discarded corrugating base paper from a reel tail (`discarded_corrugating_base_paper_tail`)

Record source-identified paper tails removed from cores and collected separately. Keep grade, layer, net mass and moisture traceable. A tail already included in a weighed combined waste must not also be entered as separate paper waste. Where separated grades or destinations have different waste identities, use a distinct row for each actual identity.

- Selected flow: Discarded corrugating base paper from a reel tail
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `record_reel_core_waste`
- Sources: `fefco-reel-finishing-2017`

###### Discarded paperboard reel core with inseparable paper tail (`discarded_paperboard_core_with_adhered_tail`)

Use only when the paperboard core and its adhered tail cross the gate together as one waste stream. Weigh that stream once and verify the receiver. Record a separately supported paper fraction for the paper-solids ledger and a separately supported core fraction for core reconciliation. If a constituent share cannot be verified, retain the measured combined quantity and flag the unresolved partition instead of posting component wastes or assigning the entire mass to either constituent.

- Selected flow: Discarded paperboard reel core with inseparable paper tail
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `record_reel_core_waste`
- Sources: `fefco-reel-finishing-2017`

###### Corrugated paperboard edge trim (`corrugator_edge_trim`)

Weigh segregated board trim sent out for actual treatment. Record its moisture, destination and treatment responsibility; retained trim used internally stays in the lot ledger.

- Selected flow: Corrugated paperboard edge trim
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fefco-lci-2024-boundaries`

###### Waste starch adhesive (`discarded_starch_adhesive`)

Record separately collected discarded adhesive sent to treatment. Any adhesive already counted in cleaning wastewater solids stays in the wastewater balance.

- Selected flow: Waste starch adhesive
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fefco-lci-2024-boundaries`

### Process: Purchased utilities and cleanup (`site_utilities`)

#### Inputs

##### Product flows

###### Grid electricity (`grid_electricity_in`)

Attribute metered electricity for the corrugator and covered support to the same cohort, accounting for shared meters once.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fefco-lci-2024-boundaries`

###### Purchased process steam (`purchased_process_steam`)

Record supplier steam at the covered line's metered supply boundary. Reconcile separately with condensate and validated losses. Where the selected supply dataset uses energy, convert using documented states and supplier return convention.

- Selected flow: Purchased process steam
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fefco-lci-2024-boundaries`

###### Municipal water (`municipal_cleanup_water`)

Record actual supplied metered municipal water used for line cleaning when present. If the recorded quantity is volumetric, retain the source units and documented mass conversion. Add a separate exchange if another water source is used.

- Selected flow: Municipal water
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fefco-lci-2024-boundaries`

#### Outputs

##### Product flows

###### Returned steam condensate (`steam_condensate_return`)

Record separately only when condensate physically returns across the purchased steam supply boundary. Account for internal circulation in the utility ledger and follow the provider convention for an integrated return to avoid counting two supply burdens.

- Selected flow: Returned steam condensate
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fefco-lci-2024-boundaries`

##### Waste flows

###### Corrugator cleaning wastewater to sewer (`sewer_cleaning_wastewater`)

Document measured or supported mass and actual wastewater treatment provider when cleaning wastewater enters the sewer. Record dry solids for reconciliation. A treated direct discharge requires its own elementary exchanges and evidence.

- Selected flow: Corrugator cleaning wastewater to sewer
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fefco-lci-2024-boundaries`

##### Elementary flows

###### Water vapour to air (`water_vapor_to_air`)

Record process evaporation or an attributable steam loss as an air release when supported by site evidence. Keep the water balance residual visible until the release amount and source can be justified.

- Selected flow: Water vapour to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fefco-lci-2024-boundaries`

### Process: Inspection and sheet handoff (`sheet_release`)

#### Outputs

##### Product flows

###### Toll manufacture service for unprinted single-wall corrugated paperboard sheets (`completed_sheet_service`)

Record one completed service reference using the matched accepted net sheet mass in section 3. Separate the service event and physical custody transfer.

- Selected flow: Toll manufacture service for unprinted single-wall corrugated paperboard sheets
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-corrugated-services-2025`

###### Unprinted single-wall corrugated paperboard sheet (`accepted_flat_sheet_transfer`)

Document actual net board transferred under retained customer title at the same acceptance gate as the service. It carries the tracked customer material mass, with manufacturing burden linked via the service once in the goods model.

- Selected flow: Unprinted single-wall corrugated paperboard sheet
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fefco-corrugator-process`

##### Waste flows

###### Rejected corrugated paperboard sheets (`rejected_flat_sheets`)

Record nonconforming sheets sent to external treatment after inspection, separately from slitting trim. Held stock and in-line rework stay in the lot record until their next disposition is documented.

- Selected flow: Rejected corrugated paperboard sheets
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fefco-lci-2024-boundaries`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_shared_utilities` | same-line orders and shared plant energy | Submeter or subdivide the time interval first. Allocate the remaining shared electricity using comparable measured operating power and duty time, and remaining shared steam using measured steam demand or a demonstrated energy-demand relationship for each line. Attribute startup, idle and cleanup to the driving lots, then reconcile allocations with the parent meters for the same interval. Disclose uncertainty and investigate an unsupported material share. | `eu-pef-method-2021` |
| `retain_service_burden` | service and flat-sheet custody transfer | Keep the covered conversion burden on the single service result. Maintain the physical board handover in the customer ledger. Link this service once and the customer's upstream liner and medium once in the goods model. The fee identifies the service transaction. Use the matched physical activity basis to attribute shared loads. | `unsd-cpc3-corrugated-services-2025`; `eu-pef-method-2021` |
| `classify_residuals` | dry trim, rejected sheets and cleanup residues | Preserve separate quantities and document actual custody, treatment and operator. Internal rework remains in the lot. External recycling receives a distinct transfer and treatment link; any recycling or multifunctionality rule belongs in the applicable wider study with its assumptions declared. Keep the service inventory free of substitution credits and route each treatment burden once. If a residual is independently sold as a useful product, document that fact and check applicability and multifunctionality before using this single-service result. | `fefco-lci-2024-boundaries`; `eu-pef-method-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Collect the following matched site records before normalizing the inventory. Establish a formal exchange-level link only for a compatible, verified flow identity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `record_reels` | `reel_intake` | liner and medium custody | reel tickets, work orders and stock ledger | reel ID, grade, layer, gross and tare, net mass, moisture, receipt, issue, opening and closing stock, unused return and recipient | Weigh with a calibrated scale and collect representative moisture. Match roll IDs from intake through issue and return. | kg; mass fraction | each reel transaction or stock cut | lot boundaries with recorded inventory state | defined reel receiving and stores | per 1 kg reference flow | contract, custody tickets, calibration, stock reconciliation and sample trace |
| `record_reel_cores` | `reel_intake` | Reel-core custody and returns | Reel ticket, stock and owner transfer records | Order, reel ID, paper layer and grade, core ID or traceable reel link, material, owner, verified core mass, reel gross and tare by item, return status and receipt, opening and closing stock | Weigh or verify tare for cores of the same documented specification. Tie each core to the actual reel, matched stock and handback. Record paper-only mass separately at receipt and on partial reel return. | kg and item | Per reel receipt, handback and inventory cut | Matched closed cohort and linked opening or closing stock | Intake, stores and actual custody handoff | per 1 kg reference flow | Calibrated scale, same-specification tare, lot genealogy and receiving record |
| `record_reel_core_waste` | `corrugation` | Core and paper tail waste from unwinding | Reel traveler, waste weights and receiving records | Reel ID, material, layer and grade, measured net mass, moisture where used, separation status, supported component masses for combined waste, actual disposition and receiver | Link identified waste at take-off to calibrated net weights and receiver evidence. Weigh segregated components separately. Where inseparable, record the measured combined waste and use supported component amounts only in the material balances. | kg and wet-basis moisture fraction as applicable | Each relevant reel change or waste movement | Matched campaign including staged waste and later disposition | Unwinder, waste containers and actual waste handoff | per 1 kg reference flow | Calibrated weighing, representative moisture where used, tare and waste receiver records |
| `record_adhesive` | `corrugation` | ready-to-use starch adhesive | supply batch, weigh or metering log and solids certificate | batch ID, opening and closing stock, mass supplied, measured use, solids fraction, rework and waste transfer | Reconcile weighed deliveries, line draw and residuals. Where a volume meter is used, retain a batch density on the same basis. | kg; mass fraction | each adhesive batch and stock cut | matching covered campaign | adhesive delivery and corrugator | per 1 kg reference flow | formulation or batch solids evidence, calibration and reconciliation |
| `record_utility` | `site_utilities` | grid electricity and purchased steam | supply meter, line submeter and machine logs | electricity kWh, steam and condensate kg, supply and return state, meter hierarchy and times, setup and running hours, carrier invoices | Verify meters, isolate covered loads and reconcile steam and returned condensate and any documented losses. Keep measured operating states if enthalpy conversion is used. | kWh; kg; pressure and temperature where relevant | synchronized meter intervals and campaigns | same production and supporting operating interval | covered line and attributable shared load | per 1 kg reference flow | meter calibration, invoice, provider boundary and allocation worksheet |
| `record_sheet_acceptance` | `sheet_release` | accepted sheets and service completion | traveler, scale tickets, test and release records | order and input roll IDs, flute, sheet length and width, accepted count, acceptance tests, gross and tare, net handoff mass, moisture, grammage and conditioning, recipient and signoff | Weigh each accepted handoff or documented sublot on a calibrated scale. Sample representative sheets for moisture and grammage and reconcile to release and receipt records. | kg; m2; g/m2; count; mass fraction | each accepted handoff | only closed covered lots | defined inspection and handoff gate | per 1 kg reference flow | authorized acceptance, test results, scale tickets and calibration |
| `record_losses` | `sheet_release` | trim, rejects, paper stock and rework | lot-linked bin and disposition ledger | source stage, stream, net wet mass, moisture or dry solids, status, opening and closing stock, rework ticket, destination and responsible party | Weigh and sample by stream and disposition. Separate internal returns, external recycling and other actual treatment, reconcile stock changes, and support each transfer with receiver evidence. | kg; mass fraction | each removal, rework or stock cut | same cohort through disposition or declared closing stock | corrugator and quality hold area | per 1 kg reference flow | calibrated weights, stock and rework records, transfer tickets |
| `record_cleanup` | `site_utilities` | cleaning water, sewer transfer and actual air releases | water meters, discharge and emissions records | supplied water and sewer amounts, density if used, wastewater solids, location, destination, responsible party, steam losses and process air release evidence | Use calibrated readings and representative wastewater samples or validated site estimates on measured activity. Keep releases to air separate from sewer transfers and identify unresolved water losses. | kg or m3; solids fraction | cleaning interval, discharge and representative emissions period | same lots or documented representative interval | covered line and actual discharge point | per 1 kg reference flow | meter checks, wastewater destination, sampling or estimation basis |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `sum_accepted_mass` | `completed_sheet_service` | For the closed cohort, sum gross accepted handoff weights less measured tare at the same gate. Require a positive accepted net mass B in kg. Retain open, cancelled and rejected shipments separately. | `record_sheet_acceptance` | B, accepted net sheet mass as handed over | `fefco-corrugator-process`; `eu-pef-method-2021` |
| `normalize_service` | all inventory rows | Divide each attributable exchange total for the same cohort by B in kg. Use the ratio of sums when aggregating lots. Assign setup, losses and repeat passes attributable to a completed lot to its numerator, with only accepted handoffs in B. Retain burdens for open or cancelled lots in the reconciliation and report how these were attributed or excluded. | B; matched exchange and lot totals | exchange per 1 kg reference flow | `eu-pef-method-2021` |
| `reconcile_reel_cores` | Incoming cores, owner returns, stocks and waste | Match opening core stock and incoming core custody to closing stock, distinct owner returns, verified core waste and other evidenced exits. Count each original receipt and each return by reel or core ID and movement, including cores on returned partial reels. Carry stock and its linked receipts across open campaigns without recounting them as fresh supply. Cancel internal moves and reuse. Add converter-supplied new cores only as a separately evidenced material input. Reconcile core and paper tail by the same stock cuts. Include only supported paper fractions in paper water and dry-solids calculations. Record inseparable waste once by its measured combined mass and flag any unresolved allocation by material. Retain the signed balance difference. | `record_reel_cores`; `record_reel_core_waste`; `record_reels` | Net core and paper tail quantities by actual route and balance differences | `fefco-reel-finishing-2017`; `sonoco-paperboard-mill-core` |
| `reconcile_yield` | paper and adhesive-solids balance | For each paper stream calculate dry solids as wet net mass multiplied by one minus its wet-basis moisture fraction. For adhesive use wet mass times measured solids fraction. Reconcile dry inflows plus opening stock against dry outflows plus closing stock, including customer returns, accepted sheets, trim, rejects and dry solids in measured wastewater or other releases. Cancel internal rework from the gate sum. Divide accepted dry sheet mass by net dry solids consumed (dry inflows plus opening stock less unused returns and closing stock) for dry yield when that denominator is positive. Keep the signed unexplained residual and check it against a site tolerance justified by scale, sampling and attribution uncertainty. | `record_reels`; `record_adhesive`; `record_sheet_acceptance`; `record_losses`; `record_cleanup` | dry yield, dry solids residual and qualifying tolerance | `iso-287-2017`; `fefco-lci-2024-boundaries`; `eu-pef-method-2021` |
| `reconcile_water` | water balance and steam | Calculate water carried in paper as wet net mass times wet-basis moisture, and in adhesive from its measured water fraction. Reconcile material water, supplied cleaning water, steam and stock changes against water in sheets, returns and residues, steam condensate, wastewater and supported air releases. Keep the signed unreconciled water residual visible and investigate it independently of dry-solids closure. | `record_reels`; `record_adhesive`; `record_sheet_acceptance`; `record_losses`; `record_utility`; `record_cleanup` | water residual and matched steam and condensate reconciliation | `iso-287-2017`; `fefco-lci-2024-boundaries` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_match_cohort` | all foreground amounts | Match the contract, roll and board lots, acceptance, stock cuts, utility interval and residual records. Document completeness, open lots and attribution at integrated sites. | agreement; reconciled roll and sheet IDs; accepted weighing tickets; meter reconciliation |
| `quality_basis_and_ranges` | mass, grammage, moisture, utilities and waste | Disclose sample representativeness, meter coverage and uncertainty. Establish site-specific thresholds from matching evidence and keep measured amounts distinct from site estimates. Published box-level intensities do not provide transferable ranges for this sheet service. | scale and meter checks; sampling; uncertainty and applicability assessment |
| `quality_asset_links` | customer and converter models | Verify type, identity, support, site and destination for each linked flow or treatment. Record evidence of absence for zero amounts and report missing or unverified material exchanges as gaps. | native flow review; provider invoices; declaration of boundaries; receiver or treatment records |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_handoff` | applicability and reference | Require retained customer title, fee-based work, single-wall unprinted sheet configuration, an accepted flat-sheet handoff and one completed-service reference. Require positive net measured handoff mass with tare excluded and moisture basis recorded. Keep rejects, packaging and work in progress out of the denominator. | `unsd-cpc3-corrugated-services-2025`; `fefco-corrugator-process`; `iso-287-2017` |
| `validate_closure` | paper, adhesive, water, stocks and residuals | Check the same completed lot set in numerator and denominator. Verify moisture fractions, traceable dry solids, positive dry consumption where yield is reported, disposition of each reject or trim stream, and separate dry-solids and water closure. Investigate residuals beyond the documented measurement tolerance and mark material unresolved balances incomplete. | `iso-287-2017`; `fefco-lci-2024-boundaries`; `eu-pef-method-2021` |
| `validate_reel_core_fates` | Reel core custody, waste and paper-only basis | Verify tare and stock by reel ID and confirm actual handbacks and waste destinations. Check that core is excluded from net paper mass at intake and return and from the accepted flat-sheet amount. Prevent duplicate waste for the same combined and constituent masses, and flag unresolved material identity or component amounts. | `fefco-reel-finishing-2017`; `sonoco-paperboard-mill-core` |
| `validate_utilities` | metered utilities and air or sewer transfers | Reconcile attributable utility quantities to their parent totals. Check purchased steam and return conventions, the observed basis of any energy conversion and supplier linkage, and actual wastewater or air destinations. Check that overlapping meters or aggregate reports have not been added twice. | `fefco-lci-2024-boundaries`; `eu-pef-method-2021` |
| `validate_linkage` | dataset handoff | Require a single service link in the customer model and trace customer material and any treatment links with a clear allocation and responsibility register. Keep unresolved flow identities and significant evidence gaps explicit in the dataset status. | `unsd-cpc3-corrugated-services-2025`; `eu-pef-method-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site- and contract-specific unit process for the covered flat-sheet corrugating service |
| downstream_use | Add the service once to customer board modelling on the matching net accepted as-handoff mass basis, together with separately linked customer upstream material |
| allowed_use | Matched site, utility route, adhesive form, construction, handoff and material responsibility within the covered contract boundary |
| excluded_use | Finished box or complete board goods footprint, paper mill or coating operations, unmatched moisture state, and comparative claims without matching function, performance and coverage |
| required_metadata | Reference qualifiers, ownership and fee scope, contract gates, accepted lots, handoff moisture and grammage bases, provider links, shared load method and treatment responsibility |
| required_quality_disclosure | Matched-cohort scope, metered and estimated share, calibration and sampling, dry yield and signed balance residuals, coverage, uncertainty, missing evidence and provider substitutions |
| update_trigger | Change in contract title or handoff, paper or flute specification, process or adhesive supply, utility or residue route, allocation or data representativeness |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-corrugated-services-2025 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, PDF pp. 473 and 477, Division 88 and subclass 88322; p. 486, separate printing services](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), [subclass 88322](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/88322), [Division 88](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/88) and [goods subclass 32151](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/32151) | Fee-based outsourced route, title test, service classification and distinct goods output |
| fefco-corrugator-process | extension_guidance | [FEFCO, Production process, The Corrugator and Converting of the corrugated board](https://www.fefco.org/technical-information/production-process) | Three-web single-wall construction, heat, starch bonding, cutting, flat sheet gate and subsequent conversion |
| fefco-reel-finishing-2017 | extension_guidance | [FEFCO and Cepi ContainerBoard, Reel Identification and Finishing Guidelines, December 2017, §§3.2 and 4.2](https://www.fefco.org/sites/default/files/documents/GuidelinesReelIdentificationFinishing%282017%29.pdf#page=10) | Supports core-to-reel traceability and the paper attachment interface. Core composition, residual paper and fate follow actual records. |
| sonoco-paperboard-mill-core | extension_guidance | [Sonoco Europe, M-Core paper mill cores](https://sonocoeurope.com/industrial-solutions/paper-tubes-and-cores/paper-mill-cores/m-core/) | Manufacturer evidence of paperboard cores as distinct reel carriers. Establishes no site quantity or universal composition. |
| fefco-lci-2024-boundaries | dataset | [FEFCO and Containerboard Europe, European Database for Corrugated Board Life Cycle Studies, 2024 data, Boundaries and declared unit, Fig. 10 and accompanying scope](https://www.fefco.org/lca/methodology-questions/boundaries) | Identifies relevant support activities and the broader one-tonne finished-box inventory boundary |
| fefco-basis-weight-method | standard | [FEFCO Testing Method No. 2, Determination of the basis weight of corrugated fibreboard, §§ 3 and 6–10](https://www.fefco.org/sites/default/files/documents/import_anglais.pdf) | Representative same-board specimens, conditioning and measured grammage |
| iso-287-2017 | standard | [ISO 287:2017, Paper and board — Determination of moisture content of a lot — Oven-drying method](https://www.iso.org/standard/69063.html) | Representative paper and board lot moisture, wet-mass basis and use limitations |
| eu-pef-method-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I, sections 3.2.1–3.2.2, 4.4.2 and 4.5–4.6](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Functional unit, electricity attribution, subdivision, physical drivers and foreground data quality |
