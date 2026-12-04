---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.forestry-and-logging-services-on-inputs-owned-by-others
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract annual operation of an existing softwood timber plantation unit

## 1. Scope and Applicability

Apply this PCR to a paid contract under which one operator assumes ongoing responsibility for operating one established softwood timber plantation management unit on behalf of the holder of its land and timber rights. The unit may contain several named stands under a single operating programme. Confirm the mapped perimeter, stand type, opening condition and actual assignment of responsibility for planning, coordination, execution or supervision, monitoring and reporting. At the close, require the rights holder to sign acceptance of the completed programme and managed area. The operator may act on the holder's behalf and use subcontractors. The operator acquires no title to the land, standing timber or timber removed during the service. [unsd-cpc3-2025; sec-stv-claw-2005; sec-hancock-simons-2002; fao-forest-contracts-2001]

The UN explanatory notes classify fee or contract operation of a forestry or logging unit under CPC 3.0 subclass 86141. The filed Claw disclosures evidence annual paid timberland management for an owner supplying softwood as well as hardwood, and the filed Hancock–Simons agreement demonstrates direct operating duties, reporting and retained customer title. When forestry inventories, thinning, fire protection, felling, debarking or movement of logs within the forest are separately commissioned as individual support tasks, the notes identify those tasks under 86142. The same activities may be included as components when they are carried out under the operator's verified responsibility for the full programme. [unsd-cpc3-2025; sec-stv-claw-2005; sec-hancock-simons-2002]

Exclude greenfield plantation establishment, separately supplied nursery or replanting services, independent forestland and timber sales, bare equipment hire, advisory-only contracts, operation of natural forest or non-softwood production, separate transport after timber custody handoff, milling, and carbon project verification, credit issuance or sales. Routine work on existing stands can remain in scope when it belongs to the accepted operating programme. [unsd-cpc3-2025; sec-hancock-simons-2002]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.forestry-and-logging-services-on-inputs-owned-by-others |
| classification_refs | CPC 3.0 Forestry and logging services on inputs owned by others, narrower scope. See the manifest and unsd-cpc3-2025. |
| covered_products | Paid operation of one existing softwood timber plantation management unit over one qualified operating year, with acceptance by the rights holder. |
| excluded_products | Task-only support, greenfield establishment, operation of natural or non-softwood stands, independent sale of timber or land, separately purchased post-handoff transport, milling and carbon-credit services. |
| representative_product | One complete operating programme for a declared softwood plantation unit, measured by the distinct managed area accepted at period close. |
| production_route | Assign continued operation of the mapped unit, execute and document the approved programme, reconcile actual work and custody, and obtain signed acceptance. |
| market_state | Service delivered at first signed acceptance of the complete period. The rights holder retains land and timber rights throughout the service. |

## 3. Reference Flow

### Functional Unit

| Field | Value |
| --- | --- |
| What | Fee-based operation of one declared existing softwood timber plantation unit under a complete operating programme. |
| How much | Service covering 1 ha of verified, uniquely counted managed area. |
| How well | Meet the programme and contractual acceptance criteria for the declared area, with reconciled completion records and rights-holder sign-off. |
| How long or cycle | One complete operating year with documented start and end dates, or a contract-defined period shown by the approved programme and closeout evidence to cover one equivalent complete annual cycle. |
| reference_flow_link | annual_plantation_operation_service |

### Reference Flow Definition

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract annual operation of an existing softwood timber plantation unit |
| Reference flow property | Area `93a60a56-a3c8-19da-a746-0800200c9a66` |
| Reference unit group | Units of area `93a60a57-a3c8-18da-a746-0800200c9a66` |
| Reference unit | ha |
| Required qualifiers | Contract and assigned operating role, rights holder and timber title, unit and stand IDs, softwood species or stand composition, stand development and opening state, period dates and annual equivalence evidence when applicable, approved work and acceptance criteria, mapped geometry and area convention, completion and correction status, signed period acceptance and area, attributable resource and subcontract coverage, timber and residue custody, evidence gaps |

Area measures the service delivered on assigned land over the qualified period. Standing timber, event treatment area and timber volume provide separate evidence. Verify the native service product flow and its compatibility with the Area property and unit group before linking a native exchange. [unsd-cpc3-2025; sec-hancock-simons-2002; fao-forest-contracts-2001]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| qualified_annual_area | annual_plantation_operation_service | Area | ha | Use georeferenced polygons from the approved unit boundary and the rights holder's area acceptance record. Calculate horizontal planimetric area with a documented area-capable coordinate system or geodesic method. Intersect assigned and accepted eligible geometry, remove holes and excluded or unresolved parcels, and dissolve overlaps before measuring. Convert m2 to ha by dividing by 10000. A stand under evidenced ongoing management may qualify without harvesting or treatment in that period when the programme and acceptance cover it. [sec-hancock-simons-2002; fao-forest-contracts-2001] |
| qualified_period | accepted annual operating cohort | Time | operating year | Use the actual recorded period dates and complete annual obligations. A differently dated closeout period qualifies only with evidence of a complete equivalent annual cycle, including responsibility continuity and programme coverage. Withhold the normalized result for partial-year jobs, unsupported equivalence, absent acceptance or zero qualifying area. Repeated visits, changing work intensity and temporary stoppages do not multiply area. [fao-forest-contracts-2001] |
| observed_units | site records | Recorded exchange property | native quantity unit | Preserve the original reading and unit. When required multiply kWh by 3.6 to obtain MJ. Convert fuel or oil volume to mass only with recorded density for the actual material and compatible temperature or reference basis. Subtract measured tare from gross waste mass. Keep timber quantities in their documented scaling units with any original moisture or condition basis. |
| matched_cohort | all inventory rows | Reference area | ha | Normalize actual attributable quantities to the same positive Q ha of accepted managed area in that operating period. Reconcile excluded parcels, incomplete work and unmatched quantities explicitly. Report treatment event area and stand-time, if collected, separately from Q. [ec-pef-2021; fao-forest-contracts-2001] |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Existing softwood plantation in a defined unit with dated opening condition, mapped stand register, continuing land and timber rights, signed operator responsibility and approved period programme. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Narrower contract operation of an existing softwood forestry unit for another rights holder. |
| recursive_input_rule | Keep existing land, standing stock, access infrastructure and pre-period work as starting context. Subdivide attributable operations or account for each retained supplier component once and resolve overlap with direct site records. |
| upstream_dataset_requirement | Link actual attributable fuel, purchased power, materials, consumed services and documented waste routes to compatible supply, transport or treatment data. Include the part of an outsourced activity attributable to this service only once. |
| disclosure | Report authority and title, unit perimeter and stand state, period, actual programme and acceptance, omitted area and activities, resource attribution and coverage, custody and fate, land-use boundary, and evidence gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_operator_period | assigned unit and programme | Include attributable planning, site visits, equipment use, programme execution and supervision, monitoring, completion evidence and correction required for first signed period acceptance. Join work and supporting resources by unit, stand or activity and period. Include documented service-generated waste handoff and treatment as linked burdens of the originating period. | unsd-cpc3-2025; sec-hancock-simons-2002; fao-forest-contracts-2001 |
| b_asset_and_timber_custody | land and timber | Preserve owner title and distinguish operator custody of removed timber from a change in title. Record actual on-unit timber removals, owner inventory and first documented handoff on the owner's behalf, with standing and handed-off quantities separate. Exclude post-handoff haulage of timber and processing from this service. Keep independently marketed timber in its own product system. | unsd-cpc3-2025; sec-stv-claw-2005; sec-hancock-simons-2002 |
| b_land_and_climate | managed landscape and elementary exchanges | Report the land-use type, prior state, measured area and dates, and distinguish any documented transformation and affected area from continuing occupation. Only enter a land or other elementary exchange with a supported identity, quantity and assessment boundary. Disclose unevaluated carbon pools, stock changes and actual disturbances. Stand area, apparent growth and custody of harvested wood supply no basis for default uptake, loss, sequestration, permanence, avoided emissions or credits. | ec-pef-2021; fao-forest-contracts-2001 |
| b_residual_custody | operational residues and waste | Distinguish residues left in place, owner-retained transfers, separately shipped waste and evidenced direct releases. Use measured quantities with dates, location, custody and route for actual fates. Carry missing destination, receipt, release quantity or receiving compartment as a gap. | ec-pef-2021; fao-forest-contracts-2001 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| annual_plantation_operation | Contract plantation operation and closeout | required | Existing mapped softwood management unit, assigned whole-unit operation, complete qualified annual programme, and signed acceptance of identified managed area. | foreground | annual_plantation_operation_service |

### Process: Contract plantation operation and closeout (`annual_plantation_operation`)

Match event and record IDs to distinguish direct operator use, documented subcontracted quantities, material custody and remaining data gaps. Add other actual grades, utilities, materials, purchased services, waste and elementary flows as individual exchanges. Section 8 identifies evidence ledgers for work even when the native exchange identity is unresolved.

#### Inputs

##### Product flows

###### Purchased grid electricity (`grid_electricity`)

Use documented purchased use in the declared period for attributable site and operating activities. Identify the connection, geography, reading interval and unit share.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered use A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: ec-pef-2021

###### Petroleum diesel (`petroleum_diesel`)

Report the documented petroleum diesel grade actually burned for the qualified programme plus its attributable documented unburned handling or stock loss. Reconcile receipts, issues, opening and closing stock, transfers and unused returns. Exclude unused stock and transfers to other activities. Keep the amount and actual fate of any loss separate and retain unexplained differences. Combustion uses the burned portion alone.

- Selected flow: Petroleum diesel
- Flow property / unit: Mass / kg
- Amount rule: Attributable burned petroleum diesel plus documented attributable unburned losses, divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: ec-pef-2021; ipcc-mobile-combustion

###### Mineral hydraulic oil (`mineral_hydraulic_oil`)

If used, count measured oil issued to equipment for the in-scope activities, adjusted for returns, and distinguish other lubricant types.

- Selected flow: Mineral hydraulic oil
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured use A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: ec-pef-2021

###### Mineral chain oil with additives (`mineral_chain_oil`)

Include only an actual in-programme issue of documented mineral chain oil with additives. Verify product, batch and composition against the delivery documentation and applicable supplier formulation. Subtract unused returns and stock carried forward. Record actual custody or fate for separately recovered quantities and distinguish this material from mineral hydraulic oil and different lubricant formulations.

- Selected flow: Mineral chain oil with additives
- Flow property / unit: Mass / kg
- Amount rule: Documented attributable net issued mass A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: husqvarna-chain-oil-sds; ec-pef-2021

#### Outputs

##### Product flows

###### Accepted annual plantation operation service (`annual_plantation_operation_service`)

The service is delivered through signed acceptance. Retain timber quantities and custody records separately from the service output.

- Selected flow: Contract annual operation of an existing softwood timber plantation unit
- Flow property / unit: Area / ha
- Amount rule: 1 ha
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: unsd-cpc3-2025; sec-hancock-simons-2002; fao-forest-contracts-2001

##### Waste flows

###### Spent mineral hydraulic oil (`spent_mineral_hydraulic_oil`)

When generated, keep the documented service-origin mass, stock or transfer status and receiving route. Purchased oil consumption does not establish waste generation or transfer mass.

- Selected flow: Spent mineral hydraulic oil
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured net mass A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: ec-pef-2021

##### Elementary flows

###### Fossil carbon dioxide to air (`carbon_dioxide_fossil_air`)

Account for direct fossil CO2 from verified actual fuel burn, separated by source and interval. Use a compatible origin-resolved measurement or an applicable fuel factor with the verified fossil share. Record a verified biogenic fraction in its own row. Keep supported total CO2 and disclose any unresolved split where the origin of blended fuel is unknown.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported direct emission A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: ec-pef-2021; ipcc-mobile-combustion

###### Methane from diesel combustion to air (`diesel_methane_air`)

Record the applicable direct exhaust methane mass by source and interval. Use an individually measured or factor-derived CH4 value.

- Selected flow: Methane from diesel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported species mass / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ipcc-mobile-combustion

###### Nitrous oxide from diesel combustion to air (`diesel_n2o_air`)

Record the applicable direct exhaust N2O mass on the matched engine and emissions-control basis. Keep N2O separate from NOx.

- Selected flow: Nitrous oxide from diesel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported species mass / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ipcc-mobile-combustion

###### Carbon monoxide from diesel combustion to air (`diesel_co_air`)

Record direct exhaust CO by applicable source duty and interval. Use an actual measurement or a factor compatible with the equipment and the documented activity basis.

- Selected flow: Carbon monoxide from diesel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported species mass / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-moves-nonroad; epa-moves6-overview

###### Nitrogen oxides from diesel combustion to air (`diesel_nox_air`)

Record direct exhaust NOx using the mass convention supported by the observation or factor, such as NO2-equivalent mass. Confirm the convention of the selected flow. Keep the covered NOx aggregate and its components mutually exclusive.

- Selected flow: Nitrogen oxides from diesel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported species mass / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-moves-nonroad; epa-moves6-overview

###### Primary diesel exhaust particulate matter ≤ 2.5 µm to air (`diesel_exhaust_pm25_air`)

Use the PM2.5 exhaust mass on a size-cut basis compatible with the measurement or factor. Keep non-exhaust dust separate and avoid adding the same particulate mass via another size fraction or total.

- Selected flow: Primary diesel exhaust particulate matter ≤ 2.5 µm to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported species mass / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-moves-nonroad; epa-moves6-overview

###### Sulfur dioxide from diesel combustion to air (`diesel_so2_air`)

Use a matched exhaust measurement, a compatible SO2 factor, or a fuel-sulfur balance with an evidenced gaseous sulfur fraction and conversion from S to SO2. For factor or balance estimates verify the actual fuel sulfur basis and separate any sulfur retained or already represented in particulate matter.

- Selected flow: Sulfur dioxide from diesel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported species mass / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-moves-nonroad

###### Biogenic carbon dioxide from blended diesel combustion to air (`diesel_biogenic_co2_air`)

If the burned fuel contains evidenced biogenic carbon, report the matching biogenic share of direct carbon dioxide. Use documented carbon content and origin or a compatible origin-resolved exhaust result. Preserve total CO2 and the origin gap where the split lacks evidence.

- Selected flow: Biogenic carbon dioxide from blended diesel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported species mass / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ipcc-mobile-combustion

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct_first | attributable service activities | Subdivide by measured activity and assign dedicated use directly. For pooled equipment or field support, use asset-specific run or operator hours only where verified as proportional to use under comparable loads. For pooled electricity use metering or supported demand and usage. Use the same interval and full shared pool for numerator and denominator and reconcile totals. Disclose sensitivities for consequential shares. | ec-pef-2021 |
| a_exception_rework | incomplete work and programme correction | Retain resources for repeat visits, rejected operations corrected by closeout and integral failed attempts for the accepted service cohort. Separate physically traceable work for excluded parcels or independently commissioned tasks. If a rejected or abandoned part shares inseparable burdens, disclose it and retain attributable effort in the delivered cohort where justified. Withhold a comparable result when the split is material and unresolved. Do not earn additional area for rework. | ec-pef-2021; fao-forest-contracts-2001 |
| a_owner_timber | standing stock, removals and subcontracted operations | Owner-held timber is a custody and reconciliation record at the service boundary and receives no service co-product split or avoided burden credit. Where the rights holder models the timber separately, link the measured service burden once. Use either a verified supplier inventory for a purchased operational component or its equivalent disaggregated activities and resources. Reconcile exclusions to prevent double counting. | unsd-cpc3-2025; sec-hancock-simons-2002; ec-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_duty_and_closeout | annual_plantation_operation | operating responsibility and accepted delivery | Signed agreement, work programme and closeout register | Rights holder and title, unit and stand IDs, fee basis, effective dates, scheduled activities and responsibilities, day and stand for each actual event, deviations and corrections, first signed year-end acceptance and attached map revision | Reconcile operator and subcontract work logs to the applicable approved programme. Obtain the rights holder's dated sign-off on actual delivered operations, eligible areas and material exceptions. Keep missing and waived items distinguishable under the contract. | Record IDs, dates, activity hours where measured | At delegation or amendment, per work event and at closeout | Opening date to first signed closeout for the qualified operating year | One declared plantation management unit | Join by unit, stand, activity and period. Keep active supervision and no-work periods with their evidence. Keep unresolved obligations out of accepted totals. | Executed contract, proof of rights and fee, programme revision log, actual dated work records and signed closeout |
| cp_area_geometry | annual_plantation_operation | accepted managed area | Spatial stand register, opening and acceptance maps | Stand and polygon IDs, softwood and stand state, geometry version and source, survey or GIS date, coordinate system and area method, exclusions, acceptance markers and uncertainty | Verify surveyed or traceable GIS boundaries against the executed scope and signed closeout. Record overlapping parcels, holes, boundary changes and exclusions. Confirm qualification for the entire declared period. | m2, ha, dates | At opening, boundary change and acceptance | Entire qualified operating year | Declared unit, stand polygons and exceptions | Intersect eligible assigned and accepted footprints and measure the deduplicated horizontal union. Keep treatment and transit footprints separate. | GIS/survey provenance, projection check, topology check, reconciliation to registry and signed acceptance |
| cp_site_use | annual_plantation_operation | site resource and activity quantities | Meter, field equipment, fuel, material and supplier ledgers | Period, event, stand, asset, original grade and unit, meter start and end, density when needed, opening and closing stock, issues, returns, operating or staff hours, travel records, supplier coverage and competing activity | Use meters or equipment and material issue logs supported by receipts and stock checks. Match field time and travel to work events. Reconcile subcontractor resource or dataset scope to the operator's own ledger. For each included task and documented resource, distinguish actual forestry machinery duty, included road support and supplier operations. Record the actual chain oil product, issue, unused stock and returns. | kWh, MJ, kg, L, hours and km as recorded | Per reading, issue, trip, work event or supplier statement | Matched annual operating period and attributable service corrections | In-scope stands and attributable travel, operational support and purchased activities | Assign dedicated activity directly and allocate pooled physical use only with supported drivers. Reconcile total across all uses. Keep distinct inputs and missing readings separate. | Meter checks, asset and issue logs, stock reconciliation, supplier statement and allocation record |
| cp_timber_and_waste | annual_plantation_operation | timber and residue custody | Owner timber and operational waste ledgers | Rights holder, stand and event, stock or lot ID, identity, status, quantity and scaling convention or measured gross and tare, time and receiver, custody and destination, documents for residual fate | Match removal and load records to the owner register and first handoff. Record stand residues, pending stock and outbound waste separately. Obtain receiving evidence for documented external routes. For task-specific consumables such as confirmed chain oil, record verified recovered material retained on site, accepted by a waste receiver, or actually released. Identify recipient or receiving compartment and support the quantity independently of the amount issued. Keep missing portions open. | m3 or kg on documented basis, dates and record IDs | Per stock count, load, removal event or waste handoff | Opening stock through closeout and confirmed linked receiving records | Declared stands, on-unit storage, first owner or authorized receiver and documented waste receiver | Reconcile opening plus inflow or generation with closing stock plus outgoing custody and other supported fates by material on the same basis. Keep unknown fates open. | Scaling tickets, stock counts, measured tare, receiver signature or manifest, and resolution log |
| cp_direct_and_land | annual_plantation_operation | direct emissions and land observations | Direct measurement, fuel and land-status evidence | Time and location, stand or source asset, measured quantity, substance and compartment, fuel and factor documentation, opening and closing mapped land state, known disturbances, monitoring gaps and uncertainty | Match measured or calculated emissions to actual sources and intervals. Reconcile area and dates for documented land condition and changes. Track scope and comparability of any independent stock observations. For combustion, match the actual source ID, equipment/engine class, duty and control characteristics, fuel and carbon origin, fuel sulfur where relevant, activity units and supplier coverage. For direct material releases retain the individual substance, amount and actual receiving compartment. | kg, ha and dates as applicable | Per observation, event or supported calculation interval | Evidence-bearing intervals in the qualified period | Declared unit and attributable emission sources and receiving compartments | Sum attributable supported quantities by substance and compartment, keep inventory evidence of land status by mapped period, and carry unobserved events and pools as gaps. | Measurement or factor documentation, fuel reconciliation, mapped land observations and coverage record |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_area | annual_plantation_operation_service | Q = S / 10000, where S is the horizontal union area in m2 of eligible assigned and accepted polygons after exclusions. Check programme acceptance and period before using positive Q. | Signed programme and closeout, stable polygon IDs and geometry, exclusions and overlap check | Distinct accepted managed area Q in ha | sec-hancock-simons-2002; fao-forest-contracts-2001 |
| c_inventory | All inventory rows | For each non-reference exchange report A_i / Q, with A_i measured or transparently derived for the matched eligible cohort on the exchange's native quantity basis. Retain the absolute quantities and calculation records. | Positive Q, direct and attributed annual totals, original units and conversion evidence | Each exchange quantity per reference flow | ec-pef-2021 |
| c_shared_use | Pooled inputs | For a validated common driver, A_share = A_pool × U_unit / U_total. Require the same resource and interval and a complete positive pool driver U_total. Document the alternative split or gap when those conditions fail. | Total actual pool use A_pool and matched driver for the unit U_unit and full pool U_total | Attributed share by resource and period | ec-pef-2021 |
| c_combustion | carbon_dioxide_fossil_air, diesel_methane_air, diesel_n2o_air, diesel_co_air, diesel_nox_air, diesel_exhaust_pm25_air, diesel_so2_air, diesel_biogenic_co2_air | For each species and actual source use a compatible measurement of emitted mass, or sum the matched activity × applicable source-specific factor for disjoint intervals. Use actual burn for fuel-based factors. Where energy is required, convert verified volume to mass with the actual fuel density and mass to energy with the applicable net calorific value. For other factor bases preserve documented duty time, work or distance, as applicable. Keep forest machinery and included road support separate and match the actual fuel and controls. Use an exhaust-specific value for exhaust rows. Where the factor also covers evaporative releases, resolve coverage or keep the combined result separately with its actual boundary. Use a fuel-supply-only dataset plus calculated foreground exhaust, or the complete fuel-and-use activity for the same covered source. Reconcile integrated supplier coverage to avoid duplicate supply or direct emissions. Keep possible unquantified emissions unresolved and zero only with evidence of absence. | cp_direct_and_land; cp_site_use | Supported kg by species and actual air compartment before division by Q | ipcc-mobile-combustion; epa-moves-nonroad; epa-moves6-overview; ec-pef-2021 |
| c_custody_reconciliation | Actual material or waste records | For each material on a common quantity and condition basis, opening stock plus generation or inward custody must reconcile to ending stock plus outgoing quantities and supported other fates within documented uncertainty. Identify other sources, open stock, differences and unavailable fates separately. | Opening and closing stock, generated or inward amounts, documented onward custody, condition and receipt records | Traceable stock and custody balance by material | sec-hancock-simons-2002; ec-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_operator | Service scope and delivery | Establish the rights holder, fee, operator's ongoing whole-unit responsibility and actual completion of the annual programme, with accepted area linked to signing. | Signed contract and programme, rights record, activity ledger and signed closeout |
| dq_area | Geometry and denominator | Establish one positive qualifying Q, coordinate/area method, boundary version and measurement uncertainty. Resolve duplicate or changed polygons, exclusions and non-equivalent periods. | GIS or survey register, traceable analysis, period records and signed area acceptance |
| dq_quantity_join | Foreground exchanges | Identify source, grade, unit, dates, activity ID and method for each measured or calculated quantity. Show the split of direct and shared equipment, utilities and purchased components. Distinguish evidenced zeros, absent activities and unavailable data. | Asset and meter records, allocation working, reconciliation and supplier coverage |
| dq_custody_climate | Ownership, residuals and environmental claims | Require custody and recipient records for actual transfers, direct-flow provenance and land boundary disclosure. Flag material unverified fates or carbon stock and land changes without assigning unsupported quantities. | Timber and waste registers, receiving records, source and emission evidence, mapped land-state records |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope_and_acceptance | Reference service | Reject a task-only job, own-account forestry, changed operator timber title or a file lacking evidenced whole-unit assignment, annual coverage, completed programme and first rights-holder acceptance. | unsd-cpc3-2025; sec-hancock-simons-2002; fao-forest-contracts-2001 |
| v_denominator | Reference and inventory | Require one positive deduplicated Q and the same declared operating cohort for each numerator. Reject event-area totals, acreage inferred from fee alone, unverified area or prorated partial years as the reference. Document measurement uncertainty and area exceptions. | sec-stv-claw-2005; fao-forest-contracts-2001; ec-pef-2021 |
| v_burden_and_fate | Foreground evidence | Reconcile measured/shared use, failed attempts and documented custody including residuals. Detect overlap between supplier modules and metered inputs and distinguish missing values, supported zeros and scope exclusions. Material missing evidence leaves the result incomplete for comparison. | ec-pef-2021; sec-hancock-simons-2002 |
| v_combustion_and_task_fate | Machinery, included support and task material fate | Match equipment and covered intervals to the signed annual programme. Verify the applicable exhaust definition and cross-check that supplier, road and forestry equipment quantities and species are treated once. Require actual material identity and verified handoff or receiving compartment before describing an evidenced fate. Screen for product-form differences and keep unknown quantities unresolved. | ipcc-mobile-combustion; epa-moves-nonroad; epa-moves6-overview; sec-hancock-simons-2002; husqvarna-chain-oil-sds; ec-pef-2021 |
| v_native_and_claims | Native exchange links and interpretation | Require verified flow, property and unit compatibility before using a native exchange. Demand attribution and measurement or a qualified documented method before posting elementary flows. Keep the service result separate from a timber footprint, causal forestry performance assertion or carbon claim. | ec-pef-2021; ipcc-mobile-combustion; fao-forest-contracts-2001 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset only after documented technical and scientific review and sufficient evidence of use fitness |
| downstream_use | Operation-service input to a separate land or timber system when the rights-holder relationship, service scope, stand type, work programme, period, service area and site context are compatible. |
| allowed_use | Inventory of a documented contracted complete operating year for an existing softwood timber plantation unit, on accepted managed hectares and within the declared geography and site conditions. |
| excluded_use | Default proxy for site establishment, individual tasks, natural forest management, timber yield or footprint, forest growth, later logistics and milling, climate performance or credit issuance. |
| required_metadata | Rights and custody model, stand and area convention, period dates and equivalence basis, work and completion scope, acceptance support, geography, normalized and absolute quantities, version and source provenance. |
| required_quality_disclosure | Report measured versus calculated quantities, allocation and sensitivity, direct and subcontract coverage, uncertainty, rework and exceptions, waste and timber custody, climate and land boundary, and remaining unresolved exchanges or data. The external evidence supplies no transferable quantity ranges for area-normalized resources, wastes, timber or carbon. |
| update_trigger | Review changes to stand or rights boundaries, operating responsibility, period or acceptance basis, allocation, supplier coverage, resource and residual profile, or data currency. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 464](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=464) | Fee-based forestry unit operation and distinction from separately bought support activities. |
| sec-stv-claw-2005 | literature | [Southern Timber Venture, LLC, 2004 and 2003 audited financial statements, SEC Exhibit 99.2, Note 7, p. 12](https://www.sec.gov/Archives/edgar/data/75677/000110465905014271/a05-5653_1ex99d2.htm) | Observed annual area-based management fee and paid timberland management, separate from timber sales and land commissions. |
| sec-hancock-simons-2002 | literature | [Hancock–Simons Master Timber Management Agreement, effective 1998, SEC Exhibit 10.11, sections 1, 5.03–5.05 and 8](https://www.sec.gov/Archives/edgar/data/784011/000110465902001282/j3165_ex10d11.htm) | Actual property operating and subcontract obligations, management records, scope controls and retained title to property and timber. |
| fao-forest-contracts-2001 | official_guidance | [FAO, Governance principles for concessions and contracts in public forests, 2001, chapter 7, annual contractor report](https://www.fao.org/4/y1398e/y1398e07.htm) | Evidence structure for a contract area, operating work programme and annual completion reporting. |
| ec-pef-2021 | official_guidance | [European Commission Recommendation (EU) 2021/2279, Annex I, sections 4.4–4.6](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Resource inventory, documented land and waste flows, attribution by subdivision or relevant physical relationship, and support for primary data. |
| ipcc-mobile-combustion | method_factor | [IPCC 2006 Guidelines, Vol. 2, Ch. 3, §§3.2–3.3, Table 3.3.1 (PDF p. 36)](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf#page=36) | Differentiated actual on-road and off-road activity, separate forest machinery CO2, CH4 and N2O, factor scope and fuel-carbon origin. |
| epa-moves-nonroad | method_factor | [US EPA, Exhaust and Crankcase Emission Factors for Nonroad Compression-Ignition Engines in MOVES3.0.2, EPA-420-R-21-021, §§2–9 and 11](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | Scope, duty and pollutant bases for actual non-road compression-ignition engines, including exhaust PM2.5 and sulfur partition. |
| epa-moves6-overview | official_guidance | [US EPA, Overview of EPA’s Motor Vehicle Emission Simulator (MOVES6), EPA-420-R-26-005, §§3.1 and 4.1](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | Distinguish the mobile source classes and road/non-road modelling boundaries. Select a matched local emissions method before use. |
| husqvarna-chain-oil-sds | literature | [Husqvarna Chain Oil Australia SDS 942743, v03, 28 November 2025, §§1 and 3, p. 1](https://www-static-nw.husqvarna.com/hbd/tdrdownload/v2/pub000091720/doc000218595/SDS/vYl1Kq1mhnu-YONM6ClwTZu3YmY?httproute=True#page=1) | Identifies one commercial mineral chain oil with additives. Match actual supplier and formulation before use. |
