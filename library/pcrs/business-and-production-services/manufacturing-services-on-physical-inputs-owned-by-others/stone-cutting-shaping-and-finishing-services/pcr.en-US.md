---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.stone-cutting-shaping-and-finishing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll wet cutting and edge finishing of natural granite countertops

## 1. Scope and Applicability

Use this PCR for fee-based wet cutting to size and wet edge profiling and finishing of a pre-sawn natural granite slab owned by the customer. The contract calls for one identified, single-piece countertop top. The customer retains title to the slab and finished top. The service starts at documented factory receipt and ends at first documented acceptance and release to customer custody at the factory, before dispatch. Receiving records must establish that the slab is ready for the quoted work. Confirm the customer-supplied material, the separate fabrication fee and the status of excess stone from the actual contract. A quotation for stone supply or a provider-owned top sale has a different ownership and product boundary. The Division 88 ownership and service-fee test and the stone processing activity support a narrower relation to CPC 3.0 88537. See the canonical mapping for the authoritative relation and linked decision if accepted. (`unsd-cpc3-stone-services-2025`, `unsd-isic4-stone-2396`, `apex-stone-terms`)

Exclude quarrying, block sawing and primary slab production or supply, the fabrication of engineered or artificial stone, provider-owned countertop production for sale, separately contracted off-site templating and transport, site cutting and installation, use and end of life of the top. Include drawing-specified wet cutouts if performed on that top before release. Keep the actual factory branch and downstream construction stage distinct, even when one provider supplies both. (`unsd-isic4-stone-2396`, `osha-niosh-countertop-2026`, `nsi-natural-stone-manufacturing`)

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.stone-cutting-shaping-and-finishing-services |
| classification_refs | CPC 3.0 88537, narrower as defined in section 1 under Division 88 (`unsd-cpc3-stone-services-2025`) |
| covered_products | Fee-based wet cutting to size and wet profiling and finishing of the edges of a customer-owned pre-sawn natural granite slab into one accepted single-piece countertop top |
| excluded_products | Quarrying and primary slab manufacture or supply, artificial and engineered stone, own-account countertop goods, separately contracted templating and transport, and construction-site fitting and installation |
| representative_product | Single-piece natural granite countertop top cut to the approved drawing and edge-finished in a workshop from the customer’s prepared slab |
| production_route | Verify slab and drawing at receipt, wet cut the top and any specified openings, wet profile and finish the edges, inspect and release, and reconcile water and residuals |
| market_state | Completed toll service at first authorized factory acceptance and custody release of the customer-owned top before dispatch |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed toll wet cutting and edge finishing of one customer-owned single-piece natural granite countertop top |
| How much | 1 uniquely accepted top at factory release |
| How well | Meets the approved drawing revision, recorded length and width or outline, thickness, locations and dimensions of required openings, edge profile and finished length, surface and visible damage criteria, and actual contract tolerances. Retain measured dimensions and the signed or equivalently authorized inspection record. |
| How long or cycle | One completed order-linked fabrication cycle from slab receipt through first accepted factory release, including attributable rework |
| reference_flow_link | `completed_granite_fabrication` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll wet cutting and edge finishing service for one natural granite countertop top |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | site and fabrication line; order ID with slab lot and unique top ID; origin and declared natural granite type with supplier or custody documentation; customer title and quoted fabrication fee; approved drawing revision; accepted outline and dimensions with thickness and openings plus finished edge profile and length; inspection criteria and recorded result; acceptance date and factory release evidence; water source with cycle configuration and receiving route; observation interval and cohort definition |

Count one service item for each top at the defined first acceptance and release. Retain drawing geometry alongside the count, since tops of different thickness, dimensions, opening layouts or finishing scope can require materially different work. Retain the net mass of the physical top in the custody ledger for material reconciliation.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_accepted_top` | completed service | Number of items | Item(s) | Count distinct top IDs with matching first acceptance and release on the approved drawing revision. A corrected top counts once when released. Held and discarded pieces contribute zero accepted items. Use an item count for the service. |
| `granite_mass_basis` | slab, accepted top, offcuts, rejects and mineral residuals | Mass | kg | Use calibrated, tared weights excluding supports and free surface water. Declare the weighing state and compare on a consistent mineral-solids basis. Record the measured solids and moisture split for wet residuals and separate granite mineral solids from other solids using representative evidence when they mix. |
| `electricity_basis` | attributable electricity | Energy | kWh, MJ | Retain meter readings in kWh. Apply 1 kWh = 3.6 MJ if reporting in MJ. Reconcile stage readings against any parent meter so each interval is recorded once. |
| `water_basis` | makeup, internal recirculation, wastewater and inventory change | Volume and mass | m3, kg | Measure distinct volume streams and retain their measurement points and intervals. Use measured wastewater density or substantiated composition- and temperature-specific conversion where a mass balance needs a volume-to-mass conversion. Maintain kg separately for water carried in wet residue and for mineral solids. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A customer-owned, labeled natural granite slab accepted at the factory, already sawn to slab form, with custody documentation and one current approved drawing |
| starting_condition_role | Customer material entering fabrication custody after primary slab production. The finished top returns to customer custody. |
| product_classification_scope | Fee-based factory wet cutting to size and wet edge finishing of one natural granite top through first accepted factory release, before dispatch and site installation |
| recursive_input_rule | Track staged stone, same-order rework and reclaimed process water inside the applicable shop boundary. Close internal transfers on consolidation. Require actual issue or transfer evidence for stone or water crossing the boundary. |
| upstream_dataset_requirement | Include the background supply of attributable electricity, external water, operator consumables and actual management routes for in-scope residuals. Link customer-side slab production, external inbound transport and subsequent construction separately in the customer product system. |
| disclosure | Identify factory, line, dates, ownership, accepted drawing and release, utility meter boundaries and source, loops and outfalls, material storage, shared-load attribution, residual fates, uncertainty and remaining gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_custody_and_fee` | customer order and factory gate | Verify the fee for processing, customer title at receipt and release, granite ID and acceptable starting condition. Document first authorized factory acceptance and release to customer custody. Exclude dispatch and construction-site work. | `unsd-cpc3-stone-services-2025`; `unsd-isic4-stone-2396`; `apex-stone-terms` |
| `boundary_fabrication_tasks` | cutting, finishing and support at site | Include attributable receipt and handling, layout, wet cut-to-size and any specified wet cutouts, wet edge finishing, inspection, attributable corrections, equipment cleanup, process-water controls and waste handling. Subdivide shared support before attributing it to the route. | `osha-niosh-countertop-2026`; `nsi-natural-stone-manufacturing` |
| `boundary_water_and_releases` | process water and releases | Retain separate readings at external supply, internal return and wastewater transfer points. Include associated pump, filtration and dewatering burdens. Verify the destination and receiver for wet and solid residuals. Environmental release data must represent the actual receiver and mass crossing the site boundary. | `osha-niosh-countertop-2026`; `nsi-natural-stone-manufacturing` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `slab_intake` | Slab receiving and traceability | required | Every covered order | Verify identity, receipt and customer custody | 1 Item(s) reference flow |
| `wet_cutting` | Wet sizing and drawing openings | required | Every covered order | Saw to the required outline and cut any drawing-specified openings | 1 Item(s) reference flow |
| `edge_finishing` | Wet edge profiling and finishing | required | Every covered order | Form and finish the specified edges and account for corrections | 1 Item(s) reference flow |
| `water_and_residuals` | Water, cleanup, and site releases | required | Every covered order, with each transfer conditional on the actual system | Track boundary supply, internal circulation, water and solids and attributable controls | 1 Item(s) reference flow |
| `factory_release` | Factory acceptance and stone custody | required | Every covered order | Count the service once and route physical transfers separately | 1 Item(s) reference flow |

The cards name concrete exchanges under this route. Add evidenced exchanges outside the listed media as individual exchanges with a verified source and direction, such as an alternative source-specific water input, an actual treatment aid or attributable handling fuel. In a shared loop, circulating process water stays in the operations ledger. Record pipeline wastewater to an external treatment operator as a waste transfer and direct environmental releases as individual elementary flows with an actual receiving compartment. Separate onsite treatment, offsite transfer and final fate. Prove absence with site evidence and disclose unmeasured material flows.

### Process: Slab receiving and traceability (`slab_intake`)

#### Inputs

##### Product flows

###### Customer-owned pre-sawn natural granite slab (`incoming_granite_slab`)

Weigh the incoming slab net of its rack and free water. Link the source and slab lot to the job and all additional same-order replacement slab receipts.

- Selected flow: Customer-owned pre-sawn natural granite slab
- Flow property / unit: Mass / kg
- Amount rule: Measured net slab mass attributable to the accepted cohort per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-stone-services-2025`; `apex-stone-terms`

### Process: Wet sizing and drawing openings (`wet_cutting`)

#### Inputs

##### Product flows

###### Purchased grid electricity to wet cutting (`cutting_grid_electricity`)

Use the cutting meter for saw operation, wet opening work and stage rework. Identify the supplying grid and exclude separately metered stages and pumps from this quantity.

- Selected flow: Purchased grid electricity to wet cutting
- Flow property / unit: Energy / kWh
- Amount rule: Attributable cutting meter kWh per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `osha-niosh-countertop-2026`; `eu-pef-method-2021`

###### Diamond-segment stone saw blade (`diamond_saw_blade`)

If used, record the actual blade specification and measured service-driver share of issued or retired blades for the cohort. Track change records and worn material fate separately from the granite alone.

- Selected flow: Diamond-segment stone saw blade
- Flow property / unit: Number of items / Item(s)
- Amount rule: Measured issue and usage share of this specific blade per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `osha-niosh-countertop-2026`; `eu-pef-method-2021`

### Process: Wet edge profiling and finishing (`edge_finishing`)

#### Inputs

##### Product flows

###### Purchased grid electricity to wet edging (`finishing_grid_electricity`)

Read the edge-tool branch for pass, cleanup and rework loads attributable to profiling and finishing. Keep the actual grid and branch record.

- Selected flow: Purchased grid electricity to wet edging
- Flow property / unit: Energy / kWh
- Amount rule: Attributable edging meter kWh per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `osha-niosh-countertop-2026`; `eu-pef-method-2021`

###### Diamond grinding cup wheel for stone edges (`diamond_edge_wheel`)

If used, record this wheel separately from polishing pads. Use wheel issue and retirement records and measured attributable use. Record separately each different tool and any material cross-boundary spent-tool flow supported by site records.

- Selected flow: Diamond grinding cup wheel for stone edges
- Flow property / unit: Number of items / Item(s)
- Amount rule: Measured issue and usage share of this wheel per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `osha-niosh-countertop-2026`; `eu-pef-method-2021`

###### Diamond polishing pad for stone edges (`diamond_polishing_pad`)

Where polishing uses this pad, retain pad specification, issue and replacement records and a measured use attribution for the cohort.

- Selected flow: Diamond polishing pad for stone edges
- Flow property / unit: Number of items / Item(s)
- Amount rule: Measured issue and usage share of this pad per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `osha-niosh-countertop-2026`; `eu-pef-method-2021`

### Process: Water, cleanup, and site releases (`water_and_residuals`)

#### Inputs

##### Product flows

###### Purchased grid electricity to process-water controls (`water_system_grid_electricity`)

If electrically operated, record the water-loop pumps, on-site filtration and dewatering on separate identifiable circuits or as one reconciled, dedicated boundary meter.

- Selected flow: Purchased grid electricity to process-water controls
- Flow property / unit: Energy / kWh
- Amount rule: Attributable, nonoverlapping water-system meter kWh per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `nsi-natural-stone-manufacturing`; `eu-pef-method-2021`

###### Municipal mains makeup water (`mains_makeup_water`)

Measure at the mains makeup connection when municipal mains supply the shop. Record the supplier, meter and interval. Measure internal return volume separately for the operating ledger.

- Selected flow: Municipal mains makeup water
- Flow property / unit: Volume / m3
- Amount rule: Attributable external mains water volume per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `nsi-natural-stone-manufacturing`; `eu-pef-method-2021`

#### Outputs

##### Waste flows

###### Granite fabrication wastewater to sewer treatment (`granite_process_wastewater_sewer`)

Measure wastewater transferred to sewer treatment, if present, at the transfer point. Keep receiver, any on-site pretreatment, sampled discharged solids and separate off-site haul records when applicable.

- Selected flow: Granite fabrication wastewater to sewer treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable metered wastewater volume to the identified sewer receiver per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `nsi-natural-stone-manufacturing`; `eu-pef-method-2021`

###### Dewatered granite fabrication filter cake (`granite_filter_cake`)

Weigh wet cake at the actual outgoing transfer where produced. Obtain representative paired solids and moisture data and distinguish granite from other solids. Track transporter, receiver and treatment evidence.

- Selected flow: Dewatered granite fabrication filter cake
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured wet cake net mass per reference flow, with separately reported kg of dry solids and water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `nsi-natural-stone-manufacturing`; `eu-pef-method-2021`

###### Undewatered granite fabrication slurry (`granite_slurry_to_external_treatment`)

If slurry leaves without dewatering, identify the load at the boundary and retain tared wet mass and a representative measured water and dry-solids split. Exclude loads already recorded as cake or sewer wastewater.

- Selected flow: Undewatered granite fabrication slurry
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured mass of externally transferred undewatered slurry per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `nsi-natural-stone-manufacturing`; `eu-pef-method-2021`

##### Elementary flows

###### Airborne quartz particulate released outdoors (`quartz_particulate_to_air`)

Report a site boundary release only with actual quartz-specific environmental measurements or a documented site-specific emission method. Track environmental sampling method, detection limit, discharge path and attributable period. Worker breathing-zone concentrations are occupational evidence.

- Selected flow: Airborne quartz particulate released outdoors
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantified quartz release to outdoor air per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `osha-niosh-countertop-2026`; `nsi-natural-stone-manufacturing`

### Process: Factory acceptance and stone custody (`factory_release`)

#### Outputs

##### Product flows

###### Toll wet cutting and edge finishing service for one natural granite countertop top (`completed_granite_fabrication`)

Record the unique service completion only at first matched acceptance and factory custody release.

- Selected flow: Toll wet cutting and edge finishing service for one natural granite countertop top
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-stone-services-2025`; `apex-stone-terms`

###### Accepted customer-owned natural granite countertop top (`accepted_granite_top_custody`)

Record the net weighed top under the actual drawing, slab lot and unique accepted ID. The material stays in the customer's product system.

- Selected flow: Accepted customer-owned natural granite countertop top
- Flow property / unit: Mass / kg
- Amount rule: Net physical top mass transferred per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-stone-services-2025`; `apex-stone-terms`

###### Natural granite offcut returned to customer (`returned_granite_offcut`)

Weigh separately where the contract and handoff record show an actual return of this identifiable solid remnant. Track it by slab and recipient.

- Selected flow: Natural granite offcut returned to customer
- Flow property / unit: Mass / kg
- Amount rule: Weighed returned granite offcut mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `apex-stone-terms`; `nsi-natural-stone-manufacturing`

##### Waste flows

###### Discarded solid natural granite offcut sent to material recovery (`granite_offcut_to_recovery`)

Record weighed offcuts only when the transfer is a waste transfer and the identified receiver confirms a material recovery route.

- Selected flow: Discarded solid natural granite offcut sent to material recovery
- Flow property / unit: Mass / kg
- Amount rule: Weighed discarded offcut mass transferred to verified material recovery per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `apex-stone-terms`; `nsi-natural-stone-manufacturing`

###### Solid natural granite offcut sent to disposal (`granite_offcut_to_disposal`)

Record weighed offcuts sent to a documented disposal receiver. Keep rejects and aqueous fines separate from the offcut ledger.

- Selected flow: Solid natural granite offcut sent to disposal
- Flow property / unit: Mass / kg
- Amount rule: Weighed disposal offcut mass transferred per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `apex-stone-terms`; `nsi-natural-stone-manufacturing`

###### Rejected natural granite countertop top sent to disposal (`rejected_granite_top_discarded`)

Record a scrapped top routed to documented disposal at its tared net weight and original order or replacement lineage. Route any actual return or recovery on a separate exchange and retain the receiver's evidence.

- Selected flow: Rejected natural granite countertop top sent to disposal
- Flow property / unit: Mass / kg
- Amount rule: Weighed rejected top mass sent to disposal per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `apex-stone-terms`; `nsi-natural-stone-manufacturing`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_before_shared` | direct and shared loads | Subdivide operation branches and trace directly where possible. For remaining shared utilities or tool wear, apply a measured, causally relevant driver for each load and keep its numerator, denominator, coverage and sensitivity. Metered equipment run demand, measured active machine time under comparable loads or measured attributable wear can support the relevant split. Reconcile partitions to each parent meter or tool service life and disclose unresolved portions. | `eu-pef-method-2021`; `nsi-natural-stone-manufacturing` |
| `allocate_closed_cohort` | metric, failures and rework | Fix one closed order or matched cohort of comparable orders by shop, route, geometry and finishing. Assign to it original attempts, corrections, replacements, required cleanup and losses, each once. Include failed jobs within its measured campaign numerator and record their outcomes even if they yield no item. Use only unique accepted tops in the denominator. A cohort with no accepted release cannot yield a per-item result. Keep unresolved or open work in inventory until disposition or account for its stock across the cut. | `apex-stone-terms`; `eu-pef-method-2021` |
| `allocate_custody_and_fates` | granite, returns and waste | Retain customer title and record the material handoff without assigning the incoming slab’s production burden to this service. Document each offcut or rejected top by owner, fate and destination. Returned material and observed waste recovery do not by themselves establish co-production or an avoided product. If sale or intentional joint output is evidenced, keep the verified quantities, terms and applicable study rule and resolve the multifunctionality before using the dataset for that order. Do not infer credit from fee value or recovered mass. | `unsd-cpc3-stone-services-2025`; `apex-stone-terms`; `nsi-natural-stone-manufacturing`; `eu-pef-method-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use the following site evidence ledgers for measurement, cohort reconciliation and later dataset production.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_granite_intake | slab_intake | incoming slab and work-in-process inventory | signed receipt and weigh log | site; order; granite type and origin; slab lot; gross and tare; moisture condition; issue and opening or closing stock | Check contract title and lot certificate or supplier identity record. Weigh each slab and record stock at the campaign cut. | kg | each receipt and stock cut | same cohort from opening to close | receiving area and in-scope stock | sum net receipts and track change in lot stock separately | purchase or custody evidence, scale calibration and linked stock records |
| cp_cutting_power | wet_cutting | cutting electricity | interval meter log | line and meter ID; timestamps; kWh; grid supplier; jobs; active intervals; parent meter | Read calibrated cutting branch meter and match intervals to wet cuts, setup and rework. Use a metered operating profile and recorded time to partition demonstrably shared intervals. | kWh | per job or matching meter interval | full cohort including attributable setup, rework and cleanup | saw and related wet cutting equipment | sum attributable nonoverlapping kWh per reference flow | meter calibration, timestamps and parent-child reconciliation |
| cp_edge_power | edge_finishing | edging electricity | interval meter log | line and meter ID; timestamps; kWh; grid supplier; jobs; active intervals; parent meter | Read calibrated edge equipment branch meter and match intervals to profiling, polishing, cleanup and rework. Retain evidence for any partition. | kWh | per job or matching meter interval | full matched cohort | edge-finishing branch | sum attributable nonoverlapping kWh per reference flow | meter calibration, job logs and parent-child reconciliation |
| cp_tool_use | wet_cutting | cutting tool wear and changes | tooling log | tool type and specification; issue; shared-use driver; replacement; worn mass where needed; destination | Reconcile each saw-blade life with stock issue, measured use and retirement. Where needed, weigh wear material or sample mixtures without treating total blended solids as granite. | Item(s), kg | each issue, use interval and change | issue-to-retirement evidence linked to the cohort | cutting machines | partition each tool over recorded service and sum the cohort shares per reference flow | part and job identifiers, measured loading evidence and retirement records |
| cp_edge_tool_use | edge_finishing | edge-tool wear and changes | tooling log | wheel or pad type and specification; issue; shared-use driver; replacement; worn mass where needed; destination | Reconcile each wheel and polishing pad separately with measured use, stock issue and retirement. Preserve separate accounting for different tool specifications. | Item(s), kg | each issue, use interval and change | issue-to-retirement evidence linked to the cohort | wet grinding and polishing equipment | sum attributable service shares separately by tool per reference flow | tool IDs, measured driver and replacement records |
| cp_water_power | water_and_residuals | water system electricity | interval meter log | pump and treatment equipment IDs; interval; kWh; operation records; parent meter | Meter process-water pumping, filtration and dewatering on identifiable branches or one dedicated boundary meter. Reconcile any overlapping saw or edge meter time. | kWh | each matching metered interval | full matched cohort including startup and indicated cleanup | water system and onsite residual equipment | sum attributable nonoverlapping kWh per reference flow | meter map and calibration, run records and parent reconciliation |
| cp_water_streams | water_and_residuals | external makeup, recirculation and wastewater | meter and sampling ledger | source and receiver IDs; connection; dates; makeup, return and wastewater readings; start and end loop storage; effluent density and solids; other documented losses | Record independent calibrated readings at makeup, loop return when fitted, and each wastewater transfer point. Sample discharged solids and preserve source, receiver and stored water information. | m3, kg | synchronized interval readings and representative sampling by water regime | full matched cohort including fill, cleanup and storage change | actual water circuits and transfer points | disclose internal return volume separately. Sum each attributable external stream per reference flow. | meter map and calibration, invoices, custody and sample records |
| cp_slurry_fate | water_and_residuals | wet slurry or filter cake transfer | tared weigh ledger and characterization | load ID; material form; net wet kg; dry-solids and granite fraction evidence; date; carrier; receiver and fate | Weigh each transferred load and pair representative samples with a method for drying and identifying granite solids in mixed residues. Reconcile slurry processing and cake movements by load IDs. | kg | each outgoing load and representative paired samples | matched cohort including any opening or closing inventory | wet residual storage and factory transfer points | sum distinct attributable wet load masses per reference flow and report mineral and water portions separately | calibrated scale, sampling records, stock cuts and waste transfer documents |
| cp_factory_acceptance | factory_release | accepted service count and product custody mass | approved manufacturing and final inspection record | top ID; customer and slab lot; order and drawing revision; measured outline, thickness and openings; edge profile and length; measured mass; disposition and release date | Match dimensions and condition to contract, verify approval and first gate handoff, and weigh the identified top with a calibrated tared scale. | Item(s), kg | each inspection, rework and final release | full cohort from original attempts through close | factory inspection and handoff | count distinct final accepted IDs and sum their matching mass separately | approved drawing, inspection result and authorized custody release |
| cp_solid_fates | factory_release | offcuts and rejected tops | segregated weigh and custody log | original slab and top lineage; class; weighed net mass; retained stock; owner; receiving party; route and date | Record one mass and one evidenced destination per movement. Distinguish returned offcuts, held stock, recovery, disposal and rejected tops. Reconcile internal reissue against the next job or inventory. | kg | each segregation, stock cut and transfer | same cohort and later confirmation of existing transferred residuals | stone residual storage and factory handoff | sum unique transfers per fate per reference flow and record stock separately | scale check, labels, contract or consignment, manifests and destination confirmation |
| cp_environmental_release | water_and_residuals | conditional actual release to environment | environmental monitoring record | discharge point or diffuse path; receiving compartment; substance; method; activity and interval; results and detection limit | Use environmental measurements or a site-specific quantified method demonstrated applicable to the actual release point, operation and interval. Keep occupational evidence in its own ledger. | kg | each representative test or measured event | applicable cohort and operating state | facility boundary or outfall | sum evidenced attributable released mass per substance and receiver per reference flow | environmental test report, measurement uncertainty and scope |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_closed_releases | completed_granite_fabrication | Count each distinct matched accepted and factory-released top ID once. Include only qualifying accepted releases and reconcile the order, the original work record and any replacement or correction record. | accepted IDs; drawing and inspection; custody release; attempted-order status | positive accepted service count for the closed cohort | `unsd-cpc3-stone-services-2025`; `apex-stone-terms` |
| per_item_attribution | site inventory | Divide the attributable cohort total of each boundary exchange by the positive count of distinct accepted releases for that same cohort. Retain the numerator unit and preserve totals and partition drivers. | cohort inventory totals; accepted count; meter and stock cuts; shared-load splits and activity evidence | amount of each exchange per reference flow | `eu-pef-method-2021` |
| electricity_units | purchased electricity | Sum attributable kWh by nonoverlapping stage and support circuit. Where reporting in MJ, multiply recorded kWh by 3.6. | meter intervals; documented split of shared readings; power supply region | per-cohort kWh and corresponding MJ if required | `eu-pef-method-2021` |
| wet_residual_split | transported slurry and cake | Dry solids mass equals wet net mass multiplied by the measured dry mass fraction. Water mass equals wet net mass less dry solids mass. Granite solids mass equals dry solids mass multiplied by the measured granite fraction when other solids are present. | same load wet net mass and sample fractions; weighing and sampling basis | mutually reconciling kg water, granite solids and other solids for each load | `nsi-natural-stone-manufacturing` |
| granite_balance | custody and mineral residues | Incoming granite plus opening granite stock equals accepted top mass, offcuts and rejected tops transferred by distinct fates, granite solids in separate aqueous and solid transfers, evidenced environmental losses and closing granite stock, within stated measurement uncertainty. Compare on a consistent basis, cancel internal reuse and report the signed gap. | slab and top weights plus residual weights; lot stock cuts; granite-specific solids fractions; sampled aqueous load; documented releases | stock-corrected granite balance and discrepancy | `apex-stone-terms`; `nsi-natural-stone-manufacturing` |
| water_balance | water system | Water entering from external sources plus opening stored water equals closing stored water plus water in wastewater and transferred wet solids plus other evidenced losses or carry-out. Reconcile all terms in water mass with measured or justified conversions. Record internal recovery volumes separately. Report unexplained difference and uncertainty without assigning it to evaporation. | makeup and wastewater volumes; liquid density and solids; measured water in solids; water stock cuts; evidence for other losses | water balance, internal return volume and discrepancy | `nsi-natural-stone-manufacturing` |
| environmental_release_mass | conditional environmental releases | Convert source-specific measurement or documented method results to emitted mass for the observed applicable interval. Where concentration and discharge volume determine the result, use corresponding measurements and consistent units. Keep separate results by substance and receiving compartment. | actual discharges and operating record with declared conditions; environmental measurement or documented method; detection limit | quantified boundary emission and its uncertainty or disclosed evidence gap | `osha-niosh-countertop-2026`; `nsi-natural-stone-manufacturing` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_release_trace | eligibility and service count | Every counted top must have a unique audited link among qualifying granite, order, original job and any rework or replacement, drawing verification and first factory release. | supplier or custody record, drawing, inspection and release |
| quality_representative_cohort | measured and shared foreground inputs | Match plant, route, dates, drawing group and operating conditions across numerator and denominator. If grouping orders, test that differences in area, thickness, cutouts or extent of edging will not obscure material variation and retain stratified results as needed. | closed work-order register, equipment calendar, utility records and documented segmentation |
| quality_prevent_double_count | water, energy, stone and residuals | Reconcile shared meters and inventory cuts. Keep both the water and granite/mineral balances and the evidence of each residue fate. Investigate material discrepancies against instrument and sampling uncertainty before relying on results. | reconciled meter map, dry and wet reference data, receiver documents, balance worksheets and uncertainty |
| quality_release_limits | emission and quantity evidence | Mark absence, below detection and unknown amounts distinctly. Separate occupational silica work from environmental releases. Published examples establish process context only. Keep actual measurement or disclose a gap for water, energy, yield, tool use, waste and emissions. | measurement methods, logs, analytical limits, source applicability and gap record |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_applicability` | ownership, material, route and gate | Reject a scope claim when the contract, input identity or release establishes a different owner, material, manufacturing route or gate. Hold incomplete evidence of qualifying scope for review. | `unsd-cpc3-stone-services-2025`; `apex-stone-terms`; `osha-niosh-countertop-2026` |
| `validate_one_reference` | foreground reference and release cohort | Require one explicit count-based service reference, dimensions, thickness and edge acceptance and distinct released IDs. Reconcile attempted, corrected, scrapped and accepted items and confirm a positive same-cohort denominator and matched inventory. | `apex-stone-terms`; `eu-pef-method-2021` |
| `validate_inventory_reconciliation` | exchanges, balances and destinations | Require separate source, return and discharge readings where applicable, reconciled electricity, measured solid and wet balances on the declared bases, disjoint loads and verified transfer evidence. Evaluate differences against site uncertainty and flag any material unexplained gap. | `nsi-natural-stone-manufacturing`; `eu-pef-method-2021` |
| `validate_release_and_credits` | air and water release, residuals and co-products | Reject any environmental emission quantified from a workplace exposure or a dust-control performance figure alone. Require evidence of actual release or mark data unavailable. Require verified treatment or fate and the applicable study rule before any credit or multi-output allocation. | `osha-niosh-countertop-2026`; `nsi-natural-stone-manufacturing`; `eu-pef-method-2021` |
| `validate_native_and_comparison` | machine linked dataset and comparability | Confirm actual compatible identity, unit and receiving compartment for each native exchange before publishing a linked dataset. Require matching scope, geometry, finish, water and waste routes, site period, input ownership and acceptance when aggregating or comparing service results. | `unsd-cpc3-stone-services-2025`; `eu-pef-method-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Factory foreground unit process for completed toll wet fabrication per accepted single-piece natural granite countertop top, linked to separate granite custody quantities |
| downstream_use | Link the verified fabrication service and separate slab, logistics and installation processes in the customer countertop product system using matching geography, dates, geometry and finish |
| allowed_use | Measure this defined fee-based factory stage and compare or aggregate only equally qualified like-for-like service cohorts with transparent residual accounting |
| excluded_use | Market-average granite countertops, manufacture of primary slabs or engineered stone, installation inventory, and occupational exposure assessment |
| required_metadata | Site, line and period, service fee and customer title, qualifying slab source and lot, approved drawing and actual geometry, inspection and handoff, sample coverage, denominator and shared attribution, water and power sources and residual destinations |
| required_quality_disclosure | Document instrument and sampling scope, evidence of absent exchanges, unmeasured quantities and uncertainties, stock corrections, any unresolved native identity or release, and the comparability limits. Generic settings, yields and waste quantities have no default. |
| update_trigger | Changes in slab source or starting state, geometry or acceptance regime, processing or custody scope, water and waste routing, site or electricity sourcing, metering or significant observed inventory changes |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-stone-services-2025 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, pp. 473 and 479](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 input and output ownership, service fee and subclass scope |
| unsd-isic4-stone-2396 | official_guidance | [UN Statistics Division, ISIC Revision 4, class 2396](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2396) | Independent activity description and quarry boundary. Its CPC crosswalks cover older versions. |
| apex-stone-terms | handbook | [Apex Stone Group of Companies Terms and Conditions, 15 November 2024 file version, pp. 5–6, client-supplied material and offcuts clauses](https://apexstone.com.au/wp-content/uploads/2026/09/APEX-STONE-TERMS-CONDITIONS-SMI-2024.11.15-CURRENT.pdf) | Example of quoted work on client-owned stone and distinct possible offcut dispositions. Establish actual terms and fate for each job. |
| osha-niosh-countertop-2026 | official_guidance | [OSHA and NIOSH, Worker Exposure to Silica during Countertop Manufacturing, Finishing, and Installation, pp. 1–2 and 5–6, DHHS (NIOSH) 2026-101](https://www.cdc.gov/niosh/docs/2026-101/pdfs/2026-101.pdf) | Shop versus construction activities, wet saw and wet edging, and scope of occupational exposure evidence |
| nsi-natural-stone-manufacturing | extension_guidance | [Natural Stone Institute, Responsible Manufacturing, Water, Custody and Transportation, Excess Process Materials, Solid Waste](https://www.naturalstoneinstitute.org/programs/sustainability/responsible-manufacturing-best-practices-for-quarriers-and-fabricators/) | Water recycling, custody stages and segregation of stone and other residuals. No quantitative parameter is adopted. |
| eu-pef-method-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I, sections 3.2.1, 4.4.2 and 4.5–4.6](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Reference basis, electrical representativeness, subdivision and physically supported allocation, and data quality |
