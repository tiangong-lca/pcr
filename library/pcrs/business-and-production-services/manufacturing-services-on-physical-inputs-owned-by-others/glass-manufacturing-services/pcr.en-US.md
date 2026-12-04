---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.glass-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll cutting and flat edge grinding of annealed float glass

## 1. Scope and Applicability

Apply this PCR to one separately charged workshop service on a customer order. The independent processor makes a new bare, unframed, straight-edged rectangular pane at one site from identified, unused, unworked, clear, uncoated monolithic annealed soda-lime float glass supplied by the owner. The order specifies one thickness, one rectangular drawing and four flat-ground matte edges. The workshop completes the service at first documented conforming release at its gate to the owner or its authorized recipient. The customer holds title to the supplied sheet, work in progress and finished pane throughout.

Subclass 88531 refers to Division 88 of CPC 3.0. Division 88 distinguishes manufacturing for a fee on someone else's physical inputs from a sale of the resulting goods by their producer. Its activity alignment is ISIC Rev. 4. Class 2310 covers flat glass and articles of glass. The incoming unworked float sheet is of the goods kind described by CPC 37113. The newly cut, edge-worked, unframed sheet is of the goods kind described by CPC 37114. The fee-based conversion is a narrower instance of 88531. A drawing, physical custody, risk-of-breakage clause or payment record alone does not establish title or accepted output. Use the linked contract, intake, fee and acceptance records for the actual order. [unsd-cpc30-glass], [unsd-isic4-glass].

WaveGlass lists customer-supplied straight cutting, flat grinding and a cutting fee that can apply even if an attempt fails. Kryształ independently offers cutting and grinding on customer's glass and distinguishes matte grinding from other finishes. These offers establish that the commercial route exists. They supply neither a qualifying closed order with title and acceptance evidence nor workshop inventory factors. [waveglass-customer-edgework], [krysztal-customer-edgework].

Exclude provider-owned material or product sales, plain straight cutting that leaves untreated stock or produces an intermediate for a separate finishing order, and edge-only service on an already shaped pane. Also exclude restoration, replacement or resurfacing of existing panes, optical processing, melting or primary sheet manufacture, heat or chemical treatments, high-gloss polishing, laminating, coating, mirrors, engraving, bending, holes, notches and bevelled profiles. Site glazing and installation are separate from manufacture (see CPC 54710 for building glazing). Exclude offsite freight, post-release activities, use and end of life. No operating recipe or end-use suitability follows from this method. [unsd-cpc30-glass], [unsd-isic4-glass], [krysztal-customer-edgework].

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.glass-manufacturing-services` |
| classification_refs | See the manifest for the narrower classification relation and the canonical mapping for any acceptance decision. |
| covered_products | Separately charged straight cutting and four flat-ground matte edges on new rectangular panes from customer-owned unworked annealed float stock. |
| excluded_products | Merchant glass sales, unworked cut blanks, resurfacing or repair, other edge profiles, specialty glass processing, glazing and installation. |
| representative_product | New unframed clear rectangular annealed float glass pane of the single accepted order drawing, with four flat-ground matte edges. |
| production_route | Intake of identified owner stock, straight cutting and edge grinding, applicable in-gate cleaning and residue handling, inspection, and first accepted workshop release. |
| market_state | Completed workshop conversion service, with a gate release record for the conforming pane and a separate physical custody record. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completion of the paid workshop conversion to the declared rectangular pane with four flat-ground matte edges. |
| How much | Service for 1 m2 of net accepted pane face area. |
| How well | Meet the order drawing revision, measured dimensional and thickness tolerances, specified edge finish on all four edges and agreed condition criteria. |
| How long or cycle | One matched order and site cohort through first accepted workshop gate release of its counted panes. |
| reference_flow_link | `grinding_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll cutting and flat edge grinding service for annealed float glass |
| Reference flow property | Area `93a60a56-a3c8-19da-a746-0800200c9a66` |
| Reference unit group | Units of area `93a60a57-a3c8-18da-a746-0800200c9a66` |
| Reference unit | m2 |
| Required qualifiers | workshop location and period; order and cohort ID; stock identity, lot and material condition; continuous title and separate fee; drawing revision, thickness, measured length and width; four-edge finish and acceptance criteria; accepted pane IDs, inspection and first release date and recipient; area measurement basis; actual water and residual routes |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_service_area` | Reference product | Area `93a60a56-a3c8-19da-a746-0800200c9a66` | m2 | Use the single measured planar face area of each accepted bare pane. Multiply the as-released external length and width in metres. Sum only unique panes of the same drawing, thickness and finish in the matched release cohort. |
| `retain_order_dimensions` | Release geometry | Length | m | Keep measured length, width and the order specification including actual thickness and edge finish. Preserve original units and conversions. Edge length or two-face area cannot stand for one-face area. |
| `measure_custody_mass` | Glass custody and residues | Mass | kg | Reconcile separate net dry-glass masses using measured or traceable mass records, regardless of the service's area basis. Document taring, moisture and the glass fraction of mixed solids separately. No default density or conversion from area supplies the custody masses. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | At gate intake, unused unworked clear uncoated monolithic annealed float sheet with stock ID, lot, condition, quantities and owner title linked to a separately priced order for one new pane specification. |
| starting_condition_role | Customer-owned physical input and starting inventory for service-only foreground accounting. |
| product_classification_scope | One worked-pane manufacturing service on another unit's glass. The physical incoming stock and the worked pane have separate goods identities. |
| recursive_input_rule | Do not call this same service to supply incoming stock. Underlying sheet production uses the physical glass supply dataset; a previously finished or installed pane is ineligible as input. |
| upstream_dataset_requirement | For a linked pane study, use a compatible physical float-stock dataset for the net stock requirement including losses and adjusted for stock and returns. Record whether that burden is already present and link it once. |
| disclosure | State the stock supplier and grade when known, owner and fee evidence, custody and gate cutoff, metered site support, conditional exchanges, waste recipients and treatment, and unresolved data. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_title_fee` | Order and release | Match stock title, title through work in progress and output, and a distinctly priced manufacture or conversion line to the same order. Verify acceptance through measured drawing and edge checks plus signed or otherwise authorized gate release tied to the recipient. An invoiced failed cut or a pane still on the rack without release adds no accepted area. | `unsd-cpc30-glass`; `waveglass-customer-edgework`; `krysztal-customer-edgework` |
| `boundary_site_gate` | Workshop foreground | Include attributable intake handling, setup, cutting, edge grinding, applicable cleaning, inspection, authorized pre-release rework, failed attempts, occupied idle time, cleanup, segregation and any packing required by the gate agreement. Retain disposition records for residuals from that work and link external treatment separately. Exclude pre-intake transport and glass manufacture, work after first gate release, installation and use. | `krysztal-customer-edgework`; `envites-flat-glass-water`; `jrc-ef-method-2022` |
| `boundary_material_link` | Owner stock and pane | Keep physical receipt, stock and outputs in a custody ledger and keep the service as the only quantitative reference. Attributable material supply and treatment in a combined study are linked once. A custody transfer supplies no second manufacture of the pane. | `unsd-cpc30-glass`; `jrc-ef-method-2022` |
| `boundary_water_route` | Conditional water and particles | Record actual makeup crossing the gate and attributable water support. Keep internal circulation inside the process. Distinguish water sent to treatment, contained sludge, separately captured dry fines and any direct release. Record an actual elementary release individually by verified substance or particle class and receiving compartment. A sewer or hauled wastewater transfer is a treatment link. | `envites-flat-glass-water`; `euroglas-flat-edge-2020` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `pane_order` | Single-site rectangular pane conversion | `required` | An eligible order with linked stock intake and first accepted release | Service production with parallel physical custody accounting | Service for 1 m2 net accepted pane face area |

Record each actual additional supply, consumable, packaging material, residual or release as an individual exchange with its applicable evidence. A documented absence is distinct from missing coverage. Physical movements in the custody ledger support reconciliation and linking. Map actual site exchanges individually before native dataset use.

### Process: Single-site rectangular pane conversion (`pane_order`)

#### Inputs

##### Product flows

###### Customer stock receipt (`owner_sheet`)

Record net dry unworked float sheet at intake with the glass grade, lot and title. The native flow also covers other sheet states, so restrict this usage to the documented unworked stock.

- Selected flow: Float glass and surface ground or polished glass, in sheets `1b43024e-16ea-42d2-830d-329c4a2abc3d`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Normalize the gross stock receipt from the custody ledger. Use net consumed material, adjusted for stock and returns, when linking supply burdens.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_glass_ledger`
- Sources: `unsd-cpc30-glass`

###### Workshop grid electricity (`grid_power`)

Record measured order cutting and edging load plus qualifying nonoverlapping shared support. Record the supplier, grid region, voltage and reporting period.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Normalize direct and attributable shared kWh after meter reconciliation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ef-method-2022`

###### Tap water makeup (`tap_makeup`)

Include externally supplied tap water actually used for this cohort where it applies. Identify any other external water supply separately and keep reused in-loop water internal.

- Selected flow: Water, tap `6a8b6455-e9bb-4cb9-81ea-5e83413d5fe1`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Normalize measured attributable makeup mass. Document the conversion for a volumetric reading before using a mass-based exchange.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water_solids`
- Sources: `envites-flat-glass-water`

###### Diamond grinding wheel consumption (`abrasive_wheel`)

Use this card if the documented grinding consumable is a diamond wheel. Distinguish its recorded consumption from the glass transported with spent abrasive and from capital equipment.

- Selected flow: Diamond grinding wheel
- Flow property / unit: Mass / kg
- Amount rule: Normalize documented attributable net consumption or verified wear. Record distinct consumable types separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `euroglas-flat-edge-2020`

###### Corrugated carton for gate handoff (`corrugated_box`)

Record only actual corrugated cartons used for first in-gate handoff. Treat other packing components individually and keep any tare outside glass mass.

- Selected flow: Corrugated fibreboard carton
- Flow property / unit: Mass / kg
- Amount rule: Normalize order-attributable carton net mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ef-method-2022`

#### Outputs

##### Product flows

###### Accepted workshop service (`grinding_service`)

Report the paid conversion service and measure its output by the first accepted workshop release of the new owner-held pane. The physical pane transfer is a separate custody record.

- Selected flow: Toll cutting and flat edge grinding service for annealed float glass
- Flow property / unit: Area `93a60a56-a3c8-19da-a746-0800200c9a66` / m2
- Amount rule: 1 m2
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc30-glass`; `waveglass-customer-edgework`

###### Accepted pane custody transfer (`worked_pane_custody`)

Retain the net physical mass and release ID in the custody ledger for the recipient handoff. This record is a linked physical movement from owner stock.

- Selected flow: Unframed flat-ground rectangular annealed float glass pane
- Flow property / unit: Mass / kg
- Amount rule: Normalize accepted dry glass mass of uniquely released panes for custody accounting.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc30-glass`

###### Unused stock returned (`owner_sheet_return`)

Record usable unworked stock physically returned to the owner and identify it in the ledger. Stock remaining in the shop stays in closing stock.

- Selected flow: Float glass and surface ground or polished glass, in sheets `1b43024e-16ea-42d2-830d-329c4a2abc3d`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Normalize verified net dry return mass separately from discarded offcuts.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_glass_ledger`
- Sources: `unsd-cpc30-glass`

##### Waste flows

###### Discarded clean glass offcuts (`glass_offcuts`)

Use for discarded offcuts only. Verify whether they were separately returned for treatment, recycled or disposed of. Record useful retained stock in the stock ledger.

- Selected flow: Segregated annealed float glass offcuts
- Flow property / unit: Mass / kg
- Amount rule: Normalize net dry glass mass by actual route.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ef-method-2022`

###### Discarded failed or rejected panes (`glass_rejects`)

Retain original failed or rejected piece ID and fates in the site ledger. Use this exchange for rejected-pane glass fragments segregated as their own stream. Where combined with offcuts in one physical shipment, preserve prior measured causes in the ledger and map the shipment once.

- Selected flow: Segregated rejected annealed float glass pane fragments
- Flow property / unit: Mass / kg
- Amount rule: Normalize verified mass of the separated fragments. Register whole rejected panes as their own exchange if handled separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `waveglass-customer-edgework`; `jrc-ef-method-2022`

###### Captured wet grinding sludge (`wet_sludge`)

Track measured wet sludge when separated from water. For glass closure use the verified contained glass fraction, excluding water and nonglass abrasive solids.

- Selected flow: Glass-grinding sludge
- Flow property / unit: Mass / kg
- Amount rule: Normalize wet mass by actual external route and retain dry glass mass separately for closure.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `envites-flat-glass-water`

###### Captured dry grinding fines (`dry_fines`)

Record separately captured dry particulate solids when generated, with any other abrasive fraction identified for the physical glass balance.

- Selected flow: Captured glass-grinding fines
- Flow property / unit: Mass / kg
- Amount rule: Normalize measured captured waste mass and retain the glass fraction for closure.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `euroglas-flat-edge-2020`

###### Wastewater transferred to treatment (`grinding_effluent`)

Use where glass-grinding wastewater leaves for treatment by a documented sewer or external receiver. Keep separately removed solids and internal reuse outside this flow. For direct environmental releases use individually substantiated elementary flows.

- Selected flow: Glass-grinding wastewater
- Flow property / unit: Volume / m3
- Amount rule: Normalize actual transferred wastewater volume and retain measured carried solids and destination evidence.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `envites-flat-glass-water`

##### Elementary flows

###### Soda-lime float-glass particulate to ambient air (`soda_lime_glass_particulate_air`)

Use if an actual outlet from the eligible dry edge-grinding operation releases particulate independently identified as soda-lime glass. Measure at the actual environmental outlet after any controls in use. Record the measured particle-size fraction and separate verified abrasive content. Keep captured dry fines, wet sludge, indoor recirculation and off-site treatment separate.

- Selected flow: Soda-lime float-glass particulate to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured glass particulate mass actually released to ambient air divided by accepted pane area A.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_grinding_air`
- Sources: `euroglas-flat-edge-2020`; `jrc-ef-method-2022`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocation_subdivide_energy` | Electricity and shared support | Prefer dedicated meter intervals for order cutting and grinding, including related setup, rework and shutdown. Attribute wash, pump, extraction, lighting or other relevant support only if outside that meter boundary. Where support is shared, subtract separately recorded service loads from the parent meter, then allocate only a demonstrably relevant remainder by observed driver such as equipment-state duration multiplied by measured state load. Reconcile assignment to the same parent energy total and period across all users. Unsupported load shares remain unresolved. | `jrc-ef-method-2022`; `envites-flat-glass-water` |
| `allocation_rework_stock` | Releases and attempts | Link failed cuts, breakage and rework to the order cohort. Retain their measured burdens even if separately billed. Count each conforming pane once on first gate release. An entirely unsuccessful cohort has no service quantity for normalization. Unused stock returned to the owner or carried to a later cohort is tracked as stock, with no service quantity. | `waveglass-customer-edgework`; `jrc-ef-method-2022` |
| `allocation_residues` | Glass residuals | Segregate reusable stock, discarded offcuts, rejected panes, captured solids and wastewater by actual disposition. For material sent away, record stream, recipient, evidence and downstream route. Attribute management of discarded material to the service, and apply no automatic scrap credit. If a genuine separately specified useful output falls outside this single-output case, obtain an explicit multifunctionality decision before using this PCR. | `unsd-cpc30-glass`; `envites-flat-glass-water`; `jrc-ef-method-2022` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_release` | `pane_order` | Eligibility and reference output | Order, stock receipt, inspection and release | Order, site, title clauses, conversion fee line, stock lot, pane and release IDs, drawing revision, as-built length, width, thickness, finish, condition, status, release date and recipient | Link signed records and verified measuring-instrument readings by stock lot and unique pane ID | m, m2 | Every intake, attempt, inspection and release | Matched order cohort from first receipt to first accepted gate release of counted panes | One workshop and one drawing, thickness and finish | Sum one-face areas of unique first-released conforming panes | Signed order and evidence of title, traceable measurement checks, inspection signoff, gate release with recipient |
| `cp_glass_ledger` | `pane_order` | Owner glass custody and loss | Stock ledger, weigh records and disposition tickets | Receipt and opening and closing stock IDs and masses, unused returns, accepted pane net mass, offcuts, rejects, glass fraction in each captured medium, destinations, associated attempt and rework IDs | Weigh net glass with checkable tare or use verified matched weigh records, and reconcile stock and events. Keep stock and each mutually exclusive fate separate and calculate glass balance before normalization | kg | Each custody or residue event and cohort closeout | Same cohort as the reference, with linked disposition evidence | Stock lots and work areas assigned to this order | per reference flow | Scale checks, net and tare tickets, residual composition evidence, stock reconciliation, recipient and route documentation |
| `cp_electricity` | `pane_order` | Direct and shared electricity | Interval meter records and machine and support event logs | Meter ID, boundary, timestamped readings, equipment, event and order ID, interval, machine state, shared users, measured state load, grid supply | Match meter intervals to order work and use a documented parent/submeter map to isolate shared services | kWh | Each attributable activity or matched meter interval | Same inventory cohort and supporting meter period | Workshop meter boundary and attributable auxiliaries | Sum dedicated energy and only nonoverlapping causal shares of shared load | Meter checks, event log, complete user denominator and reconciliation to parent meter |
| `cp_water_solids` | `pane_order` | Water and particle balance | Utility, waste, sample and discharge records | Makeup source, metered water, opening and closing tank quantities, external wastewater route and quantity, wet mass, water and glass fractions of captured solids, captured dry particles, other documented losses, discharge analytes and recipient | Match meters, sampled solids and receiver records by route and period. Document a mass conversion where volumetric metering is used. Keep internal reuse and stock changes visible. Count external makeup, outward flows and glass mass in each mutually exclusive fate once | kg, m3 | Each metered period and each material transfer, with representative composition sampling | Same cohort or verified shared water and solids accounting interval | Attributable wash, grinding, capture and treatment support | per reference flow | Meter checks, balance, moisture and sampled composition, recipient and discharge evidence, documented absence where applicable |
| `cp_grinding_air` | `pane_order` | Identified dry edge-grinding glass particulate | Operation, exhaust and capture records | Job and stock glass, activity, outlet and control state, matched sample time, particle-size basis, identified glass and abrasive components, measured mass or concentration and discharged volume, detection limit and uncertainty | Link actual dry-grinding intervals to the documented environmental outlet and collection route. Use a representative sampling window and preserve the original size and composition basis. | kg or mg/m3 and m3 | By matched outlet interval and material transfer | Eligible operation with separately distinguished capture and emission | Dry grinding source and actual outlet | per reference flow | Material identification, calibration, operation and control logs and sampling coverage |
| `cp_consumables` | `pane_order` | Consumables and gate packing | Issue, stock and packing records | Article ID, material, quantity, tare, counts, stock, replacement or use event, affected cohort and recipient | Match recorded consumption or measured wear for identifiable articles and net packing mass to associated order events | kg, item | Each issue, use and gate closeout | Matched order and documented shared service period | Actual attributable shop use and gate packing | Reconcile each article and material separately with stocks and assigned use | Item specification, issue records, scales, packing list and documented allocation for supported shared use |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_area` | `grinding_service` | A is the sum of measured length times measured width, both in metres, over unique conforming panes first released for the scoped order cohort. Require A greater than zero. | cp_order_release | A in m2 | `unsd-cpc30-glass` |
| `calc_normalize` | All inventory rows | Divide each attributable cohort quantity by A to express it per 1 m2 reference flow. The service output is 1 m2 per reference flow. Retain original numerator units and record only one normalization. | A, attributable cohort quantity | Exchange per reference flow | `jrc-ef-method-2022` |
| `calc_glass_closure` | Owner glass physical ledger | Compute received mass plus opening stock minus closing stock, minus unused returns, minus accepted panes, minus attributed discarded glass. Discarded glass includes mutually exclusive offcuts, rejected panes, measured glass in contained dry or wet solids and glass mass exported with wastewater or verified release. Count wet retained material once and use its measured glass fraction. Keep the residual and propagate measurement uncertainty. For the net upstream stock requirement, use received mass plus opening stock minus closing stock and unused returns. | cp_glass_ledger, cp_water_solids | Glass mass discrepancy in kg and supported tolerance | `envites-flat-glass-water`; `jrc-ef-method-2022` |
| `calc_grinding_air` | soda_lime_glass_particulate_air | Use validated emitted glass particulate mass or identified glass particulate concentration times discharged air volume for the same interval and measurement conditions. Convert mg to kg. Allocate a genuine shared outlet by evidenced matched activity and mass coverage. Keep nested size fractions or added abrasive measurements disjoint. Use only independently supported glass mass in owner-glass closure and pass the unnormalized mass to `calc_normalize`. Never infer emissions from mass balance difference, captured waste mass or a workplace concentration. | cp_grinding_air, cp_glass_ledger | Attributable kg of identified emitted glass particulate before normalization | `euroglas-flat-edge-2020`; `jrc-ef-method-2022` |
| `calc_water_closure` | Conditional workshop water ledger | Compare opening water stock plus external water inputs with closing water stock, wastewater exported, water sent away in captured sludge, and other supported external water losses. Use a common mass basis with traceable volume-to-mass conversions where needed. Keep unmeasured differences unresolved and exclude internal recirculation from both sides. | cp_water_solids | Water mass discrepancy in kg and supported tolerance | `envites-flat-glass-water`; `jrc-ef-method-2022` |
| `calc_support` | Shared electricity and water | For each disjoint shared load with supported causality, multiply the measured shared quantity by the cohort driver divided by the same-period driver total for all users. Reconcile the allocation against measurements, including standby and any unassigned remainder, before normalizing. | cp_electricity, cp_water_solids, meter boundaries and observed driver | Order share in measured units with reconciliation | `jrc-ef-method-2022` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_case_matching` | Qualification and denominator | Match order, thickness, drawing, acceptance and first release to actual meters, stock, attempts and residues. Unallocated measurements from other drawings, sites or periods cannot cover the cohort. | Traceable timestamps, linked IDs and reconciled event list |
| `quality_mass_tolerance` | Glass and water accounting | Set the closure tolerance from scale, tare, meter and relevant composition uncertainty before assessing closure. Preserve signed errors and disclose unresolved discrepancy without a balancing plug. | Uncertainty basis, mass and water balance and correction log |
| `quality_currency` | Utilities, residues and cutoffs | Record applicable quantities, site geography, time period and treatment recipient. Screen additional crossing flows and declare documented absence or incomplete evidence. No source in this PCR supplies transferable default yield, energy, water, loading or waste intensity. | Meter and site records, treatment tickets, samples, source metadata and exceptions |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_eligibility` | Order scope | Verify one site, untreated identified stock, continuous customer title, separately documented fee, agreed rectangular geometry and edge acceptance, and first workshop release. Hold incomplete cases. Reject other routes, merchant goods and installation. | `unsd-cpc30-glass`; `unsd-isic4-glass`; `waveglass-customer-edgework`; `krysztal-customer-edgework` |
| `validate_quantity` | Service and release ledger | Check that the reference links exactly one service output. Recompute positive A and each normalized exchange from the same cohort. Exclude failed, repeat-inspected, unaccepted and unreleased pieces from A. Validate thickness and the drawing against release records. | `unsd-cpc30-glass`; `jrc-ef-method-2022` |
| `validate_inventory` | Electricity, water and glass balance | Reconcile disjoint direct and shared energy, water and particle routes, stock and dry-glass closure. Check recipient evidence and that the same solids or wastewater have not entered more than one fate. Record checks performed, skipped and incomplete, with reasons and unknown quantities. | `envites-flat-glass-water`; `euroglas-flat-edge-2020`; `jrc-ef-method-2022` |
| `validate_grinding_air` | Verified environmental exit | Reconcile the sampled source, material and particle size with actual dry edge work. Separate emitted, retained and captured amounts. Record non-detect, verified absence and missing evidence distinctly. Do not select a native aggregate particle flow unless its measured coverage and role are compatible. | `euroglas-flat-edge-2020`; `jrc-ef-method-2022` |
| `validate_linkage` | Downstream model and native binding | Show that service, stock supply and waste treatment are represented once each where applicable, with physical custody distinct from service output. Require a verified native service flow with area support before native use and preserve unresolved exchange identities for review. | `unsd-cpc30-glass`; `jrc-ef-method-2022` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` for the verified gate-to-gate service when eligibility, coverage and native compatibility are established |
| downstream_use | Link conversion to an owner's worked-pane study with applicable stock supply and treatment counted once. |
| allowed_use | The declared site, order specification, one thickness and edge finish, meter period and verified first release and residue routes. |
| excluded_use | General glass production, provider-owned glass sales, other fabrication routes or glass states, glazing, whole-pane supply footprint, safety, suitability or conformity assertions. |
| required_metadata | Site, time, order and title evidence, fee, stock lot and material, geometry, edge acceptance, pane and gate release IDs, recipient, inventory and upstream links. |
| required_quality_disclosure | Area metrology, dry glass closure, source and coverage for conditional flows, meter isolation and shared load drivers, unresolved identities, material and treatment destinations, omitted activities and uncertainty. |
| update_trigger | Change in stock or title, drawing, thickness or finish, site or shared loads, acceptance or release, utility and waste route, or native flow compatibility. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc30-glass | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), pp. 180, 296, 473 and 479 | Stock and worked glass goods, separate building glazing service and Division 88 manufacturing fee and title boundary. |
| unsd-isic4-glass | official_guidance | [UNSD, ISIC Rev. 4, class 2310](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2310) | Flat glass and glass articles within manufacture, with a separate classification for optically worked elements. |
| waveglass-customer-edgework | extension_guidance | [WaveGlass, Pricing Guide](https://waveglass.ca/pricing), glass cutting and edgework and customer-supplied glass terms | Customer-stock straight cutting, flat grind fee evidence and paid failed attempts. No default fee, equipment capacity or yield is adopted. |
| krysztal-customer-edgework | extension_guidance | [PPUH Kryształ, Glass processing](https://krysztal-szczecinek.pl/en/offer/glass-processing/), edge grinding and customer-supplied glass | Independent commercial offer covering customer-supplied glass cutting and grinding. Matte grinding is distinguished from other finishes, and glazing and repair are listed separately. |
| envites-flat-glass-water | extension_guidance | [ENVITES, Wastewater treatment from grinding and cutting of plate glass](https://envites.cz/en/pripadove-studie/wastewater-treatment-from-grinding-and-cutting-of-plate-glass) | Technical case showing internal water reuse, glass particles and separate sludge and wastewater accounting. No process conditions or performance rates are adopted. |
| euroglas-flat-edge-2020 | handbook | [EUROGLAS Polska, Processing Guidelines for Float, 2020](https://www.euroglas.com/fileadmin/user_upload/Euroglas/Service/Nachweise_und_Zertifikate/Verarbeitungsrichtlinien/EN/Processing_guidlines_float_PL_20200116-01_ANG.pdf), sections 7 and 8 | Qualitative distinction between dry and wet edgework and associated fine particles and washing. No processing settings or conformity claims are adopted. |
| jrc-ef-method-2022 | official_guidance | [European Commission JRC, Understanding Product Environmental Footprint and Organisation Environmental Footprint Methods, 2022](https://publications.jrc.ec.europa.eu/repository/handle/JRC129907) | Exchange-specific attribution, preference for subdivision and documented physical relationships, and data quality context. |
| sulak-flat-edge-wheel | handbook | [SULAK, Flat-glass edging machine description](https://www.sulak.cz/en/products/vertical-edgers/bts-02-gamma/) | Technical evidence that a diamond grinding wheel can be a distinct consumable for flat edge grinding. No equipment specification or operating parameter is adopted. |
