---
pcr_id: pcr.community-social-and-personal-services.other-services.cemeteries-and-cremation-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Annual care of an occupied grave by a cemetery operator

## 1. Scope and Applicability

Apply to a cemetery operator responsible for a documented, recurring annual care service on one identified, already occupied interment plot of measured maintained area. The representative route includes recurrent care of the plot's vegetated surface and edges, with mowing and trimming when due, and the attributable part of regular servicing and access to the plot. The existing interment, grave structure and marker are starting conditions. CPC 97310 includes cemetery maintenance and grave care. This narrower route concerns recurring operator maintenance of a vegetated grave, with separately sold gardening as a different output. (unsd-grave-care, waverley-annual-contract, waverley-baseline-and-separate-works)

Waverley reports basic upkeep of both aisles and grave tops, offers a separate annual plan with plot mowing, trimming and selected conditional tasks, and offers distinct one-off work. Darlington confirms an operating annual scheme and a regular grounds team, with site-specific options and separate memorial works. These records establish a real supply route with different service tiers; none is an individual completed plot-year or a default schedule. Distinguish actual baseline work from additional work and reconcile every shared pass and supply. (waverley-annual-contract, waverley-baseline-and-separate-works, darlington-annual-operation)

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.cemeteries-and-cremation-services |
| classification_refs | CPC 3.0 `97310` Cemeteries and cremation services (narrower). |
| covered_products | Annual completed recurring care by a cemetery operator for one already occupied plot, including the plot's attributable common service share. |
| excluded_products | Burial and cremation, reopened/new graves and post-burial settling/remediation, plot right, private gardening, installation or repairs and one-off maintenance or planting. |
| representative_product | One annual care package for a previously occupied, measured vegetated interment plot, with routine plot and necessary shared access maintenance. |
| production_route | Roster the occupied plot; schedule recurrent work; log servicing, mowing, trimming and authorized in-scope conditional jobs; reconcile jointly used assets and vegetation handling; close the annual cycle. |
| market_state | Operator completed and closed the declared scope after the full annual service term, with actual task evidence. A renewed care plan is a separate open period. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | The cemetery operator's completed annual care of one measured, already occupied vegetated interment plot, with its attributable recurrent support. |
| How much | One plot-year service item for one occupied plot in a unique full annual cycle. The plot identifier, not the number of memorials or persons interred, sets the count. Plot area, mowings, labor and invoices are additional observations. |
| How well | Document the service class, maintained footprint, due tasks and seasonal windows, thresholds and fulfilled condition, authorized scope changes and inspected or logged completion. Incidental cuttings outside the defined year or unmet due tasks do not establish acceptable completion. Report basic-only and basic-plus-annual-plan cohorts separately before comparison. |
| How long or cycle | One actual twelve-month service cycle bounded by documented start, end and closure of agreed work, with measurable attributable preparation, interim maintenance and final reconciliation. Record any authorized carryover instead of counting an open plot-year. |
| reference_flow_link | `completed_occupied_grave_year` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed annual cemetery-operator care of one occupied interment plot |
| Reference flow property | Number of items (01846770-4cfe-4a25-8ad9-919d8d378345) |
| Reference unit group | Units of items (5beb6eed-33a9-47b8-9ede-1dfe8f679159) |
| Reference unit | item |
| Required qualifiers | Cemetery and unique already occupied plot; measured maintained plot area with cover and distinct common footprint; scoped baseline or extra annual service tier; declared twelve-month cycle and seasonal weather/access; actual recurring duties and closed/unfulfilled/deferred status; equipment and resource mix and receiving treatments; attribution of aisles and shared grounds/other services. |

At closure include recurring direct tasks that actually covered the plot and the attributable part of supported aisle care. If a baseline visit simultaneously fulfils an annual plan requirement, retain one physical work entry and give it the coverage supported by the records. Include additional plan work only when actually delivered within the selected scope. An extra payment or second invoice does not duplicate the service or the mower pass. A basic-only plot qualifies only if its actual operator deliverable for a full year is documented. Exclude annualized snapshots of a partial year from a measured output.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_plot_count | Closed occupied plot annual service | Number of items | item | Count each uniquely identified complete scoped twelve-month service once after actual completion. Report work already performed for unfinished plot-years and separate cancelled orders. |
| m_surface | Plot, work and common maintained surfaces | Area, time and work events | m², h and number of passes | Survey actual maintained plot and work polygons and consistent area convention. Distinguish repeated passes, measured effort and simultaneously served area; avoid converting plot-years to square metre years without a separately declared convention. |
| m_fuel_elec | Fuel and purchased electricity | Mass or Energy by carrier | kg or kWh; MJ when converted | Use actual charged masses or volume and matched density and energy basis where applicable. Meter actual power states and charging rather than adding battery discharge. Split each fuel and actual electricity supplier location; link direct combustion emissions only once. |
| m_waste_water | Materials, plant residue, waste handling and water | Mass or Volume by exchange | kg or m³ | Record precise material and applied active amounts separately. Use actual wet plant residue mass or dry mass with measured moisture when required. Distinguish purchased and other water sources and same-water reuse. Do not count a weighed received green waste load under two destinations. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Existing occupied grave and vegetated surface at an operating cemetery, with declared operator responsibility, recurring obligations, measured boundaries and annual schedule. |
| starting_condition_role | Grave and memorial are existing assets and the prior interment is outside the annual care service. Include only recurring care operations and attributed service-enabling support. |
| product_classification_scope | Operator provided recurring grave care under CPC 97310, with landscaping sold by a contractor as a separate product where applicable. |
| recursive_input_rule | Link actual fuel, power, supplies, reusable assets, purchasing and attributable shared access and waste routing once per covered component. |
| upstream_dataset_requirement | Match actual mower/trimmer mode and equipment life, fuel technology, tool consumables, batch-specific authorized treatment and observed residue management and transport. |
| disclosure | Disclose role and coverage of baseline, annual add-on and one-off plans, measured scope and shared maintenance boundaries, actual vegetation/waste fate and any unresolved treatment or exposure. |

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| b_recurrent | Recurring occupied plot and attributable aisles | Include repeated due mowing and trimming, ordinary clearing, local pruning and conditional weed work when demonstrably delivered as declared, with route visits, actual resource duty, transport and collected material handling. Aisle edge and grounds care enter through measured shares attributable to plots and other uses, with dedicated activities allocated directly. Pruning overhanging growth from an adjacent plot can belong to the receiving plot work only for the actually contracted intervention. | unsd-grave-care; waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |
| b_nonroutine | One-off work and separate cemetery outputs | Exclude new or repeat interment, cremation, stonework, grave rights, separate annual options that establish new plantings or turf, one-off mowing or wash, infill after settling, establishment watering, renovations and independent upkeep by family or private gardeners. Do not attribute decomposition from underlying interment, general office/site functions or whole-grounds resource consumption as if dedicated. Physical maintenance of shared equipment is included only by the actual in-scope share. | unsd-grave-care; waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |
| b_vendor | Operator responsibility and supplier role | When a contractor actually executes a scoped task for the cemetery operator, treat the purchased task as support with traceable included resources, while the operator remains responsible for the annual plot-year. A directly supplied gardening or memorial job belongs to its own producer/service scope and does not qualify. Verify where procurement or commissioning ends and actual field duty begins. | unsd-grave-care; waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| care_plot_and_access | Carry out recurrent occupied-plot and access care | required | Measured plot tasks and attributable aisle/site share across the declared annual service, with actual execution by the operator or its contracted service provider. | foreground_production | Activities and resources attributed to one eligible completed plot-year. |
| close_plot_year | Route materials and verify annual service completion | required | Record actual management of generated plant residues and other wastes, and reconcile delivery and carryover at closure. | foreground_production | `completed_occupied_grave_year` |

Model each verified exchange by actual technology, role and physical route. Gasoline and diesel cards are alternatives or disjoint duties, never counted from a single undivided fuel volume. If some care uses electric equipment model actual charging and separately attributable assets. Do not infer water use, herbicide product, mower type or green waste treatment from an advertised task. Use disjoint data if a contractor, equipment or treatment dataset already accounts for the exchange.

### Process: Carry out recurrent occupied-plot and access care (`care_plot_and_access`)

#### Inputs

##### Product flows

###### Motor gasoline for actual petrol grounds equipment (`grave_mower_gasoline`)

Measure delivered gasoline mass or measured compartment volume with matching grade, density and temperature basis by engine and job period. Include attributable idle or test usage. Use a two-stroke oil input separately if physically supplied outside the gasoline stock, and do not count a baseline/add-on common engine pass twice.

- Selected flow: Motor gasoline for actual petrol grounds equipment
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_grave_mower_gasoline`
- Sources: waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation

###### Diesel fuel for actual diesel grounds equipment (`grave_diesel_duty`)

Use for verified diesel engines assigned to routine care, supporting transport or on-site residue work only where actually fueled. Separate supplies of mobile work from purchased transport and truly dedicated unrelated cemetery duties. Match actual blend, density and emission boundary.

- Selected flow: Diesel fuel for actual diesel grounds equipment
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_grave_diesel_duty`
- Sources: waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation

###### Purchased electricity for cemetery grounds equipment (`grave_grounds_electricity`)

Use measured charger input for cordless tools or actual grid-powered equipment where used. Record grid location and observe standby, charging and relevant crew-support circuits, deduplicating shared loads. Keep charging versus stored discharge distinct, and allocate energy replenished later to the supported duty once.

- Selected flow: Purchased electricity for cemetery grounds equipment
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_grave_grounds_electricity`
- Sources: waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation

###### Purchased potable municipal water for recurring care (`grave_water`)

Use only for measured potable water actually needed for a scoped recurring task, including appropriate tool cleanup or permitted routine watering if recorded. Exclude distinct replanting establishment watering, full-site unrelated irrigation and site pressure wash. Substitute documented source-specific water exchanges for reused or non-potable water actually supplied. Do not treat internal recirculation as another withdrawal.

- Selected flow: Purchased potable municipal water for recurring care
- Flow property / unit: Volume / m³
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_grave_water`
- Sources: waverley-annual-contract; waverley-baseline-and-separate-works

###### Reusable commercial walk-behind mower (`grave_mower_asset`)

Supply model representative of recurrent planted surfaces only when the identified machine matches. Track the device class, actual run and reserve hours for all supported duties, maintenance and retirements. Use distinct actual ride-on, powered hand tool or different equipment asset outside this matched configuration.

- Selected flow: Reusable commercial walk-behind mower
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_grave_mower_asset`
- Sources: waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation

###### Reusable grounds edge trimmer (`grave_trimmer_asset`)

Use installed or assigned edge trimmers where actually used, preserving model and component separability. Record actual use or dedicated reserving and supporting areas across all jobs. Include actual replaceable parts only as distinct use where not covered by the linked asset inventory.

- Selected flow: Reusable grounds edge trimmer
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_grave_trimmer_asset`
- Sources: waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation

###### Reusable lithium-ion battery for grounds equipment (`grave_tool_battery`)

Include separately attributable rechargeable tool packs only when actual chemistry and installed units are verified. Use observed charge throughput or faithful equipment hours documented across all users in full device life. Avoid duplicating packs integrated in equipment or its purchased service. Route worn packs separately when operator actually manages retirement.

- Selected flow: Reusable lithium-ion battery for grounds equipment
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_grave_tool_battery`
- Sources: waverley-annual-contract; darlington-annual-operation

###### Nylon monofilament for string trimming (`grave_trimmer_line`)

Use only when the installed tool actually consumes verified nylon monofilament. Record net initial and remaining spool, replacements and retained fragments. Attribute material separated as debris to its observed fate and report unresolved wear split. Avoid a second input already included in a service record.

- Selected flow: Nylon monofilament for string trimming
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_grave_trimmer_line`
- Sources: waverley-annual-contract; waverley-baseline-and-separate-works

###### Verified single commercial herbicide preparation used for localized weed care (`grave_herbicide_product`)

Use one specific supplied formulation per row only if the scoped task actually used an authorized product. Verify product, mass, active ingredient and concentration under documented operating records; replace with distinct actual formulations if needed. Record product as supplied, water dilution and active mass separately without using the application log as proof of the environmental mass or compartment. Routine pruning and mechanical weeding remain distinct.

- Selected flow: Verified single commercial herbicide preparation used for localized weed care
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_grave_herbicide_product`
- Sources: waverley-annual-contract; waverley-baseline-and-separate-works

###### Contracted recurrent mowing supplied to the cemetery operator (`grave_operator_contractor`)

Use a verified specialized supplier dataset only with a matched hour basis for actual attended or equipment work, as defined by that dataset. Include only the relevant plot and physically supported shared segments. Document fuel, equipment, travel, waste and material scope. Add only uncovered items when keeping the matched task, or replace the whole task by a complete disjoint component inventory. An invoice fee or private gardening job cannot substitute for verified scoped duty.

- Selected flow: Contracted recurrent mowing supplied to the cemetery operator
- Flow property / unit: Time / h
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_grave_operator_contractor`
- Sources: unsd-grave-care; waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation

###### Road freight by light-duty vehicle for grave care materials (`grave_offsite_transport`)

Only for actual purchased freight of materials or collected vegetation on a matched tonne-kilometre basis. Use actual route legs and cargo mass, include attributable return obligations once and verify empty travel covered in the dataset. For own vehicles record physical fuels or electricity and actual vehicle support plus direct emissions by correct scope in place of a matching freight dataset. Crew movement is measured separately where material and physically distinct.

- Selected flow: Road freight by light-duty vehicle for grave care materials
- Flow property / unit: Transport performance / t·km
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_grave_offsite_transport`
- Sources: waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation

#### Outputs

##### Elementary flows

###### Fossil carbon dioxide from on-site engine combustion (`grave_fossil_co2`)

Use fossil CO₂ from actual fuel use and matched technology, direct emissions boundary and supported fossil share. Use instrument measurement or an applicable documented factor on its stated mass or energy basis, matching fuel carbon and vintage. If a provider dataset includes it, do not duplicate. Add other verified pollutants as separate named exchanges where relevant. Do not infer emissions from the buried material.

- Selected flow: Carbon dioxide, fossil, emission to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_grave_fossil_co2`
- Sources: waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation

### Process: Route materials and verify annual service completion (`close_plot_year`)

#### Inputs

##### Product flows

#### Outputs

##### Product flows

###### Completed annual cemetery-operator care of one occupied interment plot (`completed_occupied_grave_year`)

Record one fulfilled complete annual agreement scope for one already occupied plot with physical evidence of eligible recurrent work. Link duplicate work entries to the original activity record and separate unfinished or exceptional jobs. An overdue task must actually be resolved or formally determined out of scope before closure. No disclosure of persons interred or holder identities.

- Selected flow: Completed annual cemetery-operator care of one occupied interment plot
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_completed_occupied_grave_year`
- Sources: unsd-grave-care; waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation

##### Waste flows

###### Separated collected grass and leaf residues from grave care (`grave_green_waste`)

Use actual weighed collected herbaceous material delivered from scoped tasks. Track grass retained on site, on-site treatment and other vegetative destinations in separate mass ledgers. Use compatible wet weight or sampled dry conversion; add actual treatment coverage once based on evidence and do not presume composting or fertilizer displacement.

- Selected flow: Separated collected grass and leaf residues from grave care
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_grave_green_waste`
- Sources: waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation

###### Separated woody branches from routine pruning (`grave_trimming_wood`)

Record only actual separable branches taken from authorized recurrent trimming. If combined in one green-waste stream use the actual composition and matched stream rather than duplicate weights. Keep larger renovation, independent gardening or tree replacement tasks outside.

- Selected flow: Separated woody branches from routine pruning
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_grave_trimming_wood`
- Sources: waverley-annual-contract; waverley-baseline-and-separate-works

###### Collected discarded synthetic trimmer line remnants (`grave_discarded_line`)

Measure only recovered or otherwise documented discarded line remnant material assigned to the service. Identify verified material and downstream stream. Treat uncollected wear as a separately evidenced fate or disclose missing balance; do not assume it went to municipal waste. Record actual packaging, spent lubricant, herbicide residual/can and batteries as separate appeared streams if material.

- Selected flow: Collected discarded synthetic trimmer line remnants
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_grave_discarded_line`
- Sources: waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation

## 7. Allocation and Co-product Handling

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct | Occupied plot and mixed baseline/add-on operations | Use the unique physical work record and actual plots served first. Record plot-top coverage or per-pass path, actual areas, schedule and operation of identical equipment for the baseline and the annual add-on. For a single cut covering both, assign its physical input once. Separate incremental individually delivered work and report the included tier, without treating a second order line as added fuel. | waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |
| a_common | Shared operating areas, aisles, staff and demand | If the same physical duty serves multiple plots or other functions, allocate using logged machine-hours, attributable maintained area times actual disjoint work passes, measured transport duty or attributable route effort over all served uses, with no duplicated work time. Verify each shared area's accessibility and beneficiary groups, including general visitors or separate burial/site operations where actually served. Use compatible within-cohort workload strata for unequal mowing effort or cover. Keep direct assignments and shared resource totals disjoint; client fees are not causal metrics. | waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |
| a_life | Tools, mechanical equipment, replacements and supplier coverage | Allocate each verified asset's whole included burden by the actual work or reserve duty assigned to these plot-years divided by the compatible full life among all served users. Count repair and separately documented parts and treatment only if not contained. Preserve remaining useful life with forecast uncertainty and reconcile all-share cumulative total to one at actual retirement. Use matched supplier bundle plus uncovered inputs or a full disjoint reconstruction. Keep stored-energy use distinct from charging. | waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |
| a_incomplete | Deferred, interrupted or permanently failed annual work | Keep direct repeated corrective passes on the same in-scope plot-year. Recognize actual out-of-season closure work under the original cycle if supported, with no separate year counted. Hold unfinished tasks as work in progress; avoid losing them at the reporting cut. Permanently abandoned burden may enter a genuinely comparable fulfilled service pool only with evidenced ordinary causal relation and one assignment; otherwise report it separately. Do not merge a separately ordered one-off into the annual cohort. | waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_grave_mower_gasoline | care_plot_and_access | grave_mower_gasoline | Traceable order or supplier record | Fuel stock, receipts, meter or calibrated refill, engine class and fuel grade, density and active/idle job times | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_grave_diesel_duty | care_plot_and_access | grave_diesel_duty | Traceable order or supplier record | Fuel log and purchase, engine/disjoint duty and time, density/blend, actual use/idle and provider coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_grave_grounds_electricity | care_plot_and_access | grave_grounds_electricity | Interval meter or matched device state | Meter and interval, actual tool and charger IDs, pre/post state, power modes and reference location, all user shares | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kWh | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_grave_water | care_plot_and_access | grave_water | Traceable order or supplier record | Water source and meter/cohort, covered task and bed/plot area, separate reused or rain input, measured residual/outflow | Reconcile original site/activity or supplier measurements with the unique job and boundary. | m³ | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_grave_mower_asset | care_plot_and_access | grave_mower_asset | Traceable order or supplier record | Asset type and unique records, bill scope, duty and area/path, servicing/replacements, all-user life and return | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_grave_trimmer_asset | care_plot_and_access | grave_trimmer_asset | Traceable order or supplier record | Actual model/component class, in-use and reserves, actual edges and supporting users, maintenance and complete life | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_grave_tool_battery | care_plot_and_access | grave_tool_battery | Traceable order or supplier record | Pack technology/count, allocated charge or equipment time, rated and observed life, assemblies and treatment coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_grave_trimmer_line | care_plot_and_access | grave_trimmer_line | Traceable order or supplier record | Actual trimmer type and feed, verified line material and measured stocked/remaining mass, wear/disposition | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_grave_herbicide_product | care_plot_and_access | grave_herbicide_product | Traceable order or supplier record | Authorized product and lot, active ID and documented fraction, actual prep-use-return amount, measured area/weather and fate evidence | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_grave_operator_contractor | care_plot_and_access | grave_operator_contractor | Traceable order or supplier record | Contract scope and work logs, fulfilled date and attributed measured time/basis, include/exclude terms and waste/energy coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | h | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_grave_offsite_transport | care_plot_and_access | grave_offsite_transport | Traceable order or supplier record | Haul route and actual distance/leg, measured load, actual carrier and return scope, handling/treatment and vehicle rights | Reconcile original site/activity or supplier measurements with the unique job and boundary. | t·km | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_grave_fossil_co2 | care_plot_and_access | grave_fossil_co2 | Traceable order or supplier record | Actual fuel per engine, run/idle or test, verified factor and basis, fossil versus other origin, footprint and coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_completed_occupied_grave_year | close_plot_year | completed_occupied_grave_year | Traceable order or supplier record | Opaque plot ID, area and measured tasks, scope/tier, service start-end and closure, unfinished events and authorized variations | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_grave_green_waste | close_plot_year | grave_green_waste | Traceable order or supplier record | Collection identification and gross/net or assigned weights, moisture and route, recipient and covered transport | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_grave_trimming_wood | close_plot_year | grave_trimming_wood | Traceable order or supplier record | Source work item and date, wet/dry basis, measured mass and treatment/destination | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_grave_discarded_line | close_plot_year | grave_discarded_line | Traceable order or supplier record | Weighed collected remainder, period and tooling, verified waste type, actual custody and any unresolved mass balance | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_plot_year | Actual eligible plot-year and season closure | Reconcile a unique occupied plot polygon, actual twelve-month term, plot care tier, and each due or legitimately conditional task. Document completion with logs, area evidence and any authorized change. At reporting cutoff carry opening pending activities and new duty less remaining pending activity once to the eventual completed or failed cohort. Include attributable delayed work in its proper cohort without counting another item. Record planned or prepaid visits separately. | cp_completed_occupied_grave_year, annual task ledger and actual layer or area/effort and closure evidence | Verified positive eligible plot-years for the declared service class | unsd-grave-care; waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |
| c_log_quantities | Equipment, plant surface and actual physical consumption | Create one event identifier per actual task/polygon and time span, partitioned if its physical load is shared. Sum isolated meter differences or measured loads times logged states, by actual fuel and electric supply. Reconcile fuel purchases, returns, inventory changes and measured duty separately from rechargeable battery energy, and assign direct fuel emissions only once with a matching published basis. Use measured work footprint and passes to corroborate, not replace, measured resource use. | cp_grave_mower_gasoline, cp_grave_diesel_duty, cp_grave_grounds_electricity and task and metering logs | Physical attributed consumption by actual carrier and compatible scope | waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |
| c_material_fate | Conditional preparations, water and vegetative fate | For a measured formulation use documented supplied mass and actual active content to derive active ingredient mass; use dilution water as its own supply and do not count active as a second purchased product. Determine actual retained, released by compartment or collected residual with measured or applicable verified fate evidence and disclose an unresolved fraction. Site runoff, soil, water and air are not automatically assigned the whole dose. Reconcile weighed or measured collected vegetative material against treatment and in-situ retained portions, distinguishing wet, dry and mixed streams. No avoided input credit without an applicable explicit calculation. | cp_grave_herbicide_product, cp_grave_water, cp_grave_green_waste, cp_grave_trimming_wood, field disposition and net measurement | Material-specific balance and compatible receiving treatment/compartment | waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |
| c_normalize | Disjoint closed attributed exchanges and completed outputs | After direct and shared/cohort allocations and deduplication, divide each closed quantity once by positive count of eligible completed plot-years for the same service tier and scope. For one measured plot-year, use its established attributed quantity. Report area and actual work pattern as qualifiers and all modeled or missing allocations, without implicitly dividing again by area, visit count or equipment time. | Closed quantities with shared and asset-life records, actual eligible annual count and measured plot area | Attributed exchanges per reference flow | unsd-grave-care; waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_order | Actual operator annual coverage, performance and nonduplication | Keep independent baseline, extra annual, single-task and third-party rows joined by actual task/plot/date. Document delivered versus due work with completion statuses, defined weather and access exceptions and task boundaries. No published frequencies or quoted fees substitute for work logs. | Measured area/map or audited plot register, work sheets, provider scope, actual completion and closure evidence |
| q_plant | Different equipment, actual resource modes and season | Verify actual installed/used devices and fuel or charge and site supply type. Record both running and standby times, load and weather; distinguish measured from modeled coefficients and missing data. Do not infer one routine from another cemetery's commercial plan. | Measured uptake, stock, meter records and reconciliation by task/season, documented shared assets and forecasts |
| q_waste | Conditional work and actual destinations | Identify actual vegetation materials and permitted product/waste custody and measured fraction with documented scope. Report clippings retained, externally received and unresolved separately. Confirm the formulation and actual handling, no invented use, discharge or uniform remedy. | Field observations, weighings, audited receipt or actual authorized acceptance, formulation and fate evidence |

## 9. Validation Rules

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | Product, site and actual completed term | Check operator-provided closed annual recurrent service of one existing occupied measured plot. Test comparable obligations and scope tier, any post-burial or one-off works and third-party provider boundaries, authorized exceptional exclusions, and the actual performed completion in the matching cycle. | unsd-grave-care; waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |
| v_balance | Scope overlaps, physical consumables and all-use allocation | Check common work instance, actual allocation beneficiary denominators, equipment usage and material fate/destination. Verify ratio closure for all users, recharge energy, fuel and distinct material flows, and do not repeat both complete contractor and same resources. Uncovered fertilizer, herbicide, waste or other physical exchange must be explicit where actually material. | waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |
| v_compare | Comparison and non-equivalent area | Limit comparison to materially compatible full-term scopes with declared measured maintained area and cover, actual frequencies/weather, common aisle responsibilities, transport/treatment boundary and matching operator tasks. Stratify rather than compare annual metrics from fundamentally different plan tiers or incomplete years. Disclose UUID and field gaps. | unsd-grave-care; waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Candidate unit process for completed annual operator care of one occupied interment plot. |
| downstream_use | Link the completed recurring annual maintenance of an occupied measured plot to a relevant project without introducing a new burial activity. |
| required_metadata | Operator and site/area, unique occupied plot, annual dates and task completion and closures, baseline or add-on, share, resource/fate evidence. |
| required_quality_disclosure | Disclose measured vs allocated resources, incomplete or rescheduled work, actual materials and fate, uncertainty and verified binding boundaries. |
| allowed_use | Compatible recurring annual operator work at one previously occupied maintained plot of declared area and operations. |
| excluded_use | Burial and interment, cremation, cemetery right, separate landscaping and installation, post-burial one-off renovations, unrelated services. |
| update_trigger | Changes in actual maintained covered footprint, plan tier, equipment, treatment or operator/supplier scope. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-grave-care | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, PDF p. 533, subclass 97310](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Includes cemetery maintenance and grave care and distinguishes gardening services supplied to cemeteries. Narrower includes annual operator care only. |
| waverley-annual-contract | official_guidance | [Waverley Council, Grave Care Maintenance Application 2026, PDF pp. 1–2, Annual Plan, one-off services and terms](https://www.waverley.nsw.gov.au/sites/default/files/2026-11/grave-care-maintenance-application-2026.pdf) | Actual offered recurring work and conditional weed management, explicitly separate one-off wash, planting, infill and advance fee. Listed schedules, amounts and fees are site-only and not defaults. |
| waverley-baseline-and-separate-works | official_guidance | [Waverley Council, Cemetery and Memorial Maintenance, Costs and Services; Apply for Works, Maintenance or Repair](https://www.waverley.nsw.gov.au/cemeteries/cemetery-and-memorial-maintenance) | Baseline covers aisles and interment-site tops. Independent special maintenance and approved stonework procurement are distinct. Exact activity-level data are required to separate overlaps. |
| darlington-annual-operation | official_guidance | [Darlington Borough Council, Cemeteries, Cemetery Maintenance, Headstones and Memorials, and independent servicing listing](https://www.darlington.gov.uk/births-deaths-and-marriages/cemeteries-and-crematorium/cemeteries/) | Operator describes usual grounds crew and operating annual grave scheme with different options. Independent maintenance directory is not evidence of an in-scope delivered annual task. No rates adopted. |
