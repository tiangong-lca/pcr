---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-oil-and-gas-extraction
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract permanent plugging of an inactive conventional onshore oil or gas well

## 1. Scope and Applicability

Use this PCR for the environmental inventory of a contracted permanent plugging job on one identified, inactive conventional onshore oil or gas production well. The commissioning operator or authority provides the well and its documented starting status. The contractor provides the plugging service. Record the party with title to the well, the party responsible for regulatory reporting, the accepting authority, and the parties responsible for each material transfer. The accepted closure service is the output. The existing well, land and removed materials remain separately traceable through their actual custody and disposition.

UNSD includes plugging and abandonment alongside several other oil and gas support activities. This method covers only the declared contracted route through the competent authority's documented acceptance of plugging. Whole-unit oil or gas extraction services and geological or geophysical prospecting and consulting are separate classified services. New well construction, exploratory dry-hole closure, workovers, temporary suspension or abandonment, incident response as a standalone service, injection wells, offshore or unconventional wells, separately contracted later surface rehabilitation and long-term monitoring are outside the profile.

The BLM memorandum illustrates recognition of plugged-and-abandoned well status upon approval of the subsequent report in its specific federal-minerals/non-federal-pad context. U.S. federal rules and BLM reclamation guidance distinguish plugging records from final acceptance of restored land where applicable. Use the actual jurisdiction's evidence for the declared well. Where a combined decision is the only evidence available, use it only if it explicitly establishes acceptance of the same well's permanent plugging and the work records allow plugging burdens to be separated. This PCR specifies inventory accounting for completed work.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-oil-and-gas-extraction |
| classification_refs | See the manifest reference and the canonical classification mapping. |
| covered_products | Contracted permanent plugging of an identified inactive conventional onshore oil or gas production well through documented authority acceptance of the plugging work |
| excluded_products | Extraction-unit operation, geology or geophysics consulting, temporary closure, newly drilled dry-hole closure, offshore or unconventional wells, injection wells, standalone later remediation, surface rehabilitation and long-term monitoring |
| representative_product | One accepted permanent plugging service for the same eligible well identified in the commissioned work package |
| production_route | Authorized job intake and attributable mobilization, on-site plugging and associated handling, documented verification and reporting, authority acceptance and attributable job closeout |
| market_state | Permanent plugging accepted for the identified well, with any separate surface or post-closure obligations recorded independently |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed contractor permanent plugging service for an identified inactive conventional onshore oil or gas production well |
| How much | One authority-accepted permanent plugging event for one well |
| How well | The competent authority explicitly recognizes the permanent plugging of the same well, traceable to the completion report and the applicable inspection or acceptance record. |
| How long or cycle | One contracted closure cycle from allocated job intake and mobilization through plugging acceptance, with associated rework and closeout included in the inventory |
| reference_flow_link | `accepted_plugging_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Authority-accepted permanent plugging service for one inactive conventional onshore oil or gas well |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | unique regulatory well identifier or auditable pseudonym; site, jurisdiction and relevant authority; conventional onshore oil or gas production well and evidenced inactive starting state; job/work package and operator or commissioning party; dates and covered stages; completion and authority acceptance references; rework and cutoff status; any distinct reclamation or monitoring scope; material and residual custody and destination; coverage of shared loads and direct releases |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_well_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one accepted closure for the same well in one permanent plugging cycle. Separate plug records, site visits, inspection entries and rework remain evidence for that one event. A pending or rejected event contributes no accepted output. |
| fuel_and_water_volume | `diesel_fuel`, `supplied_freshwater` | Volume | m3 | Use net, attributable metered or traceably delivered liquid volume and preserve the original unit. Convert litres to m3 as 1 L = 0.001 m3. Keep other conversions traceable to the recorded unit and conditions. Fuel purchased and fuel consumed have separate records. |
| net_material_mass | solids and spent well fluid | Mass | kg | Use observed net mass with as-handled state and tare. A volume-to-mass conversion requires documented density for the same lot and conditions. Reconcile dry cement input separately from hydrated material and as-received waste. |
| direct_release_basis | elementary emissions | Mass | kg | A concentration or a point-in-time flow rate alone does not establish mass over the job. Require measured mass or applicable rate evidence with supported duration. For any estimation factor require compatible source, activity basis, units and coverage. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One identified existing conventional onshore oil or gas production well, documented inactive and covered by a contractor's permanent plugging work package |
| starting_condition_role | The well is the pre-existing asset receiving the service. Its identifier, status and ownership establish eligibility and responsibility. Account for its construction and production history in the wider product system where relevant. |
| product_classification_scope | Permanent plugging of one eligible well by contract through authority acceptance within oil and gas extraction support services |
| recursive_input_rule | For each subcontract or supplied activity use either its appropriately bounded inventory or its separately inventoried constituent exchanges. Match the actual work package and avoid overlap, including mobilization, haulage and disposal. |
| upstream_dataset_requirement | Match fuel grade and market, material grades, water supply, actual transport mode and treatment route to representative datasets. Record whether linked datasets include delivery, fuel use, combustion or treatment. |
| disclosure | State jurisdiction, gate evidence, all included work packages, resource providers, allocation and data coverage, intermediate stock, receiving boundaries, and the scope of separate restoration and post-closure monitoring. Keep manufacture of existing rigs and vehicles outside the operating-service inventory. Disclose any linked equipment dataset and its capital coverage. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| define_work_package | well_plugging | Establish the eligible well and authorized scope before charging activities. Include attributable job preparation, mobilization and demobilization, execution, immediate work-area cleanup, acceptance-related verification and repeat visits, even when a different party supplies a resource. Match all records to the same well and service cycle. | `unsd-cpc-3-0-explanatory-notes-2025`, `blm-pim-2018-014`, `us-cfr-3171-25-2025` |
| recognize_service_gate | accepted_plugging_service | Link the completed work report, authority decision or recognized official status, date and well identifier. A notice of intent, received filing, contractor completion ticket or payment alone leaves output pending. A joint decision must explicitly identify acceptance of the plugging work and its effective date. | `blm-pim-2018-014`, `us-cfr-3171-25-2025` |
| separate_surface_work | well_plugging | Include immediate cleanup for the plugging job and related residual handling. Account separately for final recontouring, revegetation, remediation of historical contamination, and long-term surveillance. A shared meter, haul or invoice is insufficient to combine these activities. Flag jobs with inseparable material burdens as incomplete for this profile. | `us-cfr-3171-25-2025`, `blm-oil-gas-site-reclamation` |
| track_actual_disposition | well_plugging | Trace removed material from its identified source to custody return, retained stock, reuse, recovery, treatment or disposal. Retain the first receiver and verified onward fate where known. The applicable classification and receiver evidence determine waste status. Document later collection as clearance of job-attributed stock and count it once. | `epa-oil-gas-production-wastes-2019`, `blm-oil-gas-site-reclamation` |
| separate_release_windows | well_plugging | Keep pre-service well measurements and independent later monitoring in separate context records. Within the service window include well-origin releases only with a supported source attribution and duration, including any job-related verification before the acceptance gate. Record in-scope measurement effort and any measured residual methane independently. Do not create avoided emissions or extrapolate service observations over the well's future life. | `netl-conventional-well-methane-2024`, `blm-oil-gas-site-reclamation` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| well_plugging | Contract permanent well plugging, verification and closeout | required | Identified eligible inactive conventional onshore production well, commissioned work and authority acceptance of permanent plugging | Tag mobilization, well work, verification, residual handling and closeout as distinct activities within one service process | `accepted_plugging_service` |

The cards name individual potential exchanges for the observed job. Expand the foreground inventory for any other actual material, carrier, transport service, species or waste stream as separate exchanges. Record the covered operator and contractor resources and the location, period and ownership of each transfer. Keep the supply, transfer and release ledgers independently of unverified exchange identifiers.

### Process: Contract permanent well plugging, verification and closeout (`well_plugging`)

#### Inputs

##### Product flows

###### Diesel fuel (`diesel_fuel`)

Record attributable delivered fuel for supply separately from actual burned fuel and documented unburned loss. Match them through metered equipment or a reconciled job tank. Separate onsite equipment, actual travel and subcontracted haul coverage.

- Selected flow: Diesel fuel
- Flow property / unit: Volume / m3
- Amount rule: Job-attributable actual diesel burned plus independently evidenced attributable unburned losses in m3 divided by N.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-ghg-emission-factors-2025`

###### Dry oil-well cement (`dry_well_cement`)

Use the supplied dry grade and lot. Retain the ticket and any unused stock or returns. Record other constituents of the delivered material on the actual supply basis and avoid counting them again.

- Selected flow: Dry oil-well cement
- Flow property / unit: Mass / kg
- Amount rule: Net kilograms of dry well cement used, including material that becomes job residual after use.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `us-cfr-3171-25-2025`

###### Supplied freshwater (`supplied_freshwater`)

Use this product flow for actual delivered freshwater, recording supplier and route. Record abstracted water or another supply as its own exchange if used.

- Selected flow: Supplied freshwater
- Flow property / unit: Volume / m3
- Amount rule: Attributable metered or reconciled delivered m3 used, excluding water returned unused.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `us-cfr-3171-25-2025`

###### Separately supplied water-based well fluid (`supplied_water_based_well_fluid`)

Use only for a separately procured water-based fluid product actually introduced for the included plugging work. Record supplied state and formulation for native linking. Exclude fluid already in the well, idle stock, on-site mixing water already covered by constituent inputs and any fluid already included in a supplier service.

- Selected flow: Separately supplied water-based well fluid
- Flow property / unit: Mass / kg
- Amount rule: Attributed net supplied product kg divided by N
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_materials`
- Sources: `epa-well-plugging-materials`

###### Polypropylene sorbent for attributable immediate cleanup (`job_polypropylene_sorbent`)

Use only documented polypropylene sorbent issued to included immediate plugging-related cleanup. Exclude unused returns, unrelated legacy contamination and material already counted in a cleanup contractor's inventory.

- Selected flow: Polypropylene sorbent for attributable immediate cleanup
- Flow property / unit: Mass / kg
- Amount rule: Attributed dry sorbent supplied kg divided by N
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_materials`
- Sources: `epa-job-sorbent-identity`

#### Outputs

##### Product flows

###### Authority-accepted permanent plugging service for one inactive conventional onshore oil or gas well (`accepted_plugging_service`)

Recognize the finalized closure event from the authority's recorded decision on the same eligible well.

- Selected flow: Authority-accepted permanent plugging service for one inactive conventional onshore oil or gas well
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `unsd-cpc-3-0-explanatory-notes-2025`, `blm-pim-2018-014`, `us-cfr-3171-25-2025`

##### Waste flows

###### Discarded steel well tubing (`removed_waste_steel_tubing`)

Include only tubing transferred as waste. Customer-retained tubing returned in usable condition belongs on the custody ledger. Record the actual receiver and disposition.

- Selected flow: Discarded steel well tubing
- Flow property / unit: Mass / kg
- Amount rule: Net measured kilograms of waste steel tubing by matching dispatch and receiver records.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-oil-gas-production-wastes-2019`

###### Spent water-based well fluid (`spent_water_based_well_fluid`)

Use only for the identified spent water-based fluid actually removed as waste. Separate another fluid type or segregated solids when present. Keep treatment and temporary storage distinct.

- Selected flow: Spent water-based well fluid
- Flow property / unit: Mass / kg
- Amount rule: Net mass as transferred, measured or derived using same-lot density and metered volume at stated conditions.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-oil-gas-production-wastes-2019`

###### Discarded set well cement (`discarded_set_cement`)

Use only for separately observed set cement discarded by the job. Keep this waste distinct from material left in the well and from any separately removed well cuttings or slurry.

- Selected flow: Discarded set well cement
- Flow property / unit: Mass / kg
- Amount rule: Net kilograms of observed as-handled waste by weighed lot and documented receiving fate.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `us-cfr-3171-25-2025`, `epa-oil-gas-production-wastes-2019`

###### Spent polypropylene sorbent transferred to a waste receiver (`job_spent_polypropylene_sorbent`)

Include actual separately weighed used sorbent with verified waste classification and receiving evidence. Record its measured as-transferred state and retained liquid. Avoid counting the same captured liquid in separately transferred well fluid or as an ambient release.

- Selected flow: Spent polypropylene sorbent transferred to a waste receiver
- Flow property / unit: Mass / kg
- Amount rule: Attributed net as-transferred spent media kg divided by N
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_custody_and_waste`
- Sources: `epa-job-sorbent-identity`; `epa-well-plugging-materials`

##### Elementary flows

###### Fossil carbon dioxide to air from diesel combustion (`fossil_co2_to_air`)

Report fossil carbon dioxide in the air compartment from in-scope diesel combustion when supported. Check whether the linked transport or equipment dataset already includes the same combustion.

- Selected flow: Fossil carbon dioxide to air from diesel combustion
- Flow property / unit: Mass / kg
- Amount rule: Measured fossil CO₂ mass or supported fuel consumption times a verified applicable fossil CO₂ factor, with matching units and equipment scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-ghg-emission-factors-2025`

###### Well-origin methane emitted to air during service (`well_methane_to_air`)

Use only attributable methane observed from the identified well within the service window. Keep pre-service readings and later measurements as context records. Retain detections, non-detections and missing observations distinctly.

- Selected flow: Well-origin methane emitted to air during service
- Flow property / unit: Mass / kg
- Amount rule: Measured methane mass or integrate the supported rate over the demonstrated interval. Keep uncovered time and detection limits explicit.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `netl-conventional-well-methane-2024`

###### Biogenic carbon dioxide from documented blend combustion (`diesel_biogenic_co2_to_air`)

Use only for verified biogenic carbon in the actual fueled job combustion, with origin-resolved measurement or applicable component factors. Keep measured combined, fossil and individual parts disjoint. If the origin is unknown, keep it unresolved.

- Selected flow: Biogenic carbon dioxide from documented blend combustion
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct biogenic CO2 kg divided by N
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_air`
- Sources: `epa-well-job-mobile-ghg`; `epa-ghg-emission-factors-2025`

###### Methane from included equipment combustion (`equipment_combustion_methane_to_air`)

Use a documented fuel-, equipment-, control- and duty-matched measurement or factor. Record any verified carbon-origin coverage. Keep engine methane separate from unburned well-origin methane and do not assign blend methane origin by a fuel volume fraction alone.

- Selected flow: Methane from included equipment combustion
- Flow property / unit: Mass / kg
- Amount rule: Attributed combustion CH4 kg divided by N
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_air`
- Sources: `epa-ghg-emission-factors-2025`; `epa-well-job-mobile-ghg`

###### Nitrous oxide from included equipment combustion (`equipment_combustion_n2o_to_air`)

Match documented road, non-road or stationary engine activity, source controls, vintage and fuel to a verified compatible N2O factor or measured exhaust mass. Preserve actual cold start, loaded operation and idle coverage where the evidence separates them.

- Selected flow: Nitrous oxide from included equipment combustion
- Flow property / unit: Mass / kg
- Amount rule: Attributed combustion N2O kg divided by N
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_air`
- Sources: `epa-ghg-emission-factors-2025`; `epa-well-job-mobile-ghg`

###### Carbon monoxide from included equipment exhaust (`equipment_exhaust_co_to_air`)

Use documented load and controls with an applicable source-matched CO measurement or factor. Keep unrelated combustion sources separate.

- Selected flow: Carbon monoxide from included equipment exhaust
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct CO kg divided by N
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_air`
- Sources: `epa-well-job-stationary-diesel`; `epa-well-job-road-exhaust`

###### Nitrogen oxides expressed as nitrogen dioxide from included equipment exhaust (`equipment_exhaust_nox_to_air`)

Use only a documented NO2-equivalent aggregate and compatible native coverage. Keep single species disjoint from the same covered aggregate.

- Selected flow: Nitrogen oxides expressed as nitrogen dioxide from included equipment exhaust
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct NOx as NO2 kg divided by N
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_air`
- Sources: `epa-well-job-stationary-diesel`; `epa-well-job-road-exhaust`

###### PM2.5 from included equipment exhaust (`equipment_exhaust_pm25_to_air`)

Use compatible aerodynamic exhaust PM2.5 with actual control, filterable or condensable coverage. Keep traffic abrasion, resuspended dust and overlapping particle fractions separate.

- Selected flow: PM2.5 from included equipment exhaust
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust PM2.5 kg divided by N
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_air`
- Sources: `epa-well-job-stationary-diesel`; `epa-well-job-road-exhaust`

###### Sulfur dioxide from included equipment exhaust (`equipment_exhaust_so2_to_air`)

Use matched gaseous SO2 measurement or actual burned fuel, verified sulfur and a method-compatible gaseous conversion or control basis. Separate particulate sulfate and do not infer sulfur from fuel limits.

- Selected flow: Sulfur dioxide from included equipment exhaust
- Flow property / unit: Mass / kg
- Amount rule: Attributed gaseous combustion SO2 kg divided by N
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_air`
- Sources: `epa-well-job-stationary-diesel`; `epa-well-job-fuel-sulfur`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| direct_job_assignment | well_plugging | Subdivide by well and activity first. Assign dedicated equipment, fuel, deliveries, materials, residual handling and job closeout directly from the well's records, including actual operator-supplied or subcontracted resources within the boundary. | `blm-pim-2018-014`, `us-cfr-3171-25-2025` |
| measured_common_pool | shared mobilization or equipment | Allocate a documented common burden only after direct assignment. Use attribution evidence such as route legs and payload-distance for shared material haul or metered equipment load and matched activity intervals for common fuel. Retain the whole pool, shares by beneficiary, exclusions and unapportioned quantity with uncertainty. Do not divide a campaign total equally by wells, payments or plugs. Mark inseparable material burdens incomplete. | `epa-ghg-emission-factors-2025` |
| retries_and_open_work | accepted_plugging_service | All attributable failed attempts, checks, waiting loads, remobilizations and corrections for the same well remain with its closure cycle. Carry open work and its inventory together across cutoffs. Track jobs cancelled without acceptance separately without shifting their burdens to a different well. Count an accepted corrected closure once. | `blm-pim-2018-014`, `us-cfr-3171-25-2025` |
| retained_asset_and_fates | well_plugging | Assign the in-scope inventory to the plugging service. Document custody of the well and reused or returned assets and track waste disposition separately. Do not allocate by recovered steel value or assign recovery and avoided methane credits. Document any independently supplied co-function outside the profile and disclose how its burden was separated. | `unsd-cpc-3-0-explanatory-notes-2025`, `epa-oil-gas-production-wastes-2019`, `netl-conventional-well-methane-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

The ledgers below document site evidence before native flow identities are available. Preserve underlying quantities, original units and supporting references even where exchange construction is pending.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_closure | well_plugging | Well eligibility and completion acceptance | Work order, completion report, agency decision and exception ledger | well_id, site, jurisdiction, well_type, status_at_entry, operator, commissioning_party, contractor, work_order, report_id, completion_date, authority, acceptance_id, effective_date, decision_scope, attempt_id, status, related_work_orders | Cross-match the work package and completion report with the competent authority's verified decision or official status. Record the separate reclamation or monitoring package and audit the chain across corrections. | Item(s) | Each job authorization, acceptance decision, status change and rework | Job intake through accepted decision and attributable closeout, including bridged periods | Same eligible well and work package identified in every ledger | per reference flow | Source copies or verified document references, matching well identifier and decision date, and reconciliation of attempts |
| cp_fuel_and_haul | well_plugging | Equipment consumption and job travel or haul | Meter, inventory and movement log | well_id, equipment_id, task, shift, meter_id, opening_reading, closing_reading, multiplier, fuel grade and blend, volume unit, tank stocks, deliveries, unused returns or transfers, evidence of actual burn, unburned loss and fate, trip ID, distance, payload, shared_loads, allocation_driver | Meter fuel actually burned or verify tank balances against unused returns, transfers, evidenced unburned losses and independent engine activity. Record what the meter measures before using delivered amounts as burned fuel. Match journey records and subcontract activity to the actual job without counting the same fuel twice. Record the uncovered portions. | m3, km, kg as recorded | Each meter window, fuel movement and applicable trip | Mobilization through demobilization, including verification and rework | Equipment, road legs and receiving routes actually attributable to the work | per reference flow | Device verification, meter readings, fuel and transport tickets, task records and documented pool reconciliation |
| cp_materials | well_plugging | Well work inputs | Delivery, issue, stock and use ledger | well_id, task, supplier, supplied_by, product_grade, water_source, lot_id, as_supplied_state, delivered_quantity, stock_open, returned_unused, stock_close, quantity_unit, density, measurement_reference | Reconcile supplier tickets, scale or meter observations, actual use, remaining stock and transfers for every material. Keep each constituent distinct where supplied independently. | kg or m3 by material | Each delivery, in-scope use, stock transfer, return and closeout | Job set-up through attributable work, rework and closeout | Actual job storage, use point and material contractor or operator | per reference flow | Lot and supplier records, witnessed meter or scale evidence and stock reconciliation |
| cp_custody_and_waste | well_plugging | Removed material, waste and receiving fate | Stock, dispatch and receiving ledger | well_id, stream_id, source_activity, state, quantity_unit, gross, tare, net, opening_stock, closing_stock, custody_party, dispatch_id, receiver, receiving_ticket, disposition, downstream_evidence | Observe generated material in its measured state. Cross-match movements, receiver receipts, stock and subsequent treatment evidence. Describe the first transfer and keep unknown later treatment explicit. Distinguish owner-retained items from discarded materials. | kg, or m3 with a supported density conversion where used | Each generation record, movement, stock change and receipt | Formation during the job and traceable later clearance of job-attributed residual stock | Identified well, temporary storage and actual receiving or treatment locations | per reference flow | Matched scale tickets or liquid quantity records, signed handback, receiver documentation and storage balances |
| cp_air | well_plugging | Direct releases and measurement coverage | Source-resolved release and evidence log | well_id, activity_id, source_id, substance, compartment, interval, observation_time, instrument, calibration, method, detection_limit, rate_unit, mass, duration_basis, engine or well source class, equipment date, grade and blend origin, controls and load, actual burn, compatible activity and fuel_record, factor_reference and native reporting basis, uncertainty, data_status | Record measured emissions and supported calculation inputs separately. Check boundaries of fuel, transport and equipment datasets before booking direct combustion. Use well methane data only when the observed source and documented time coverage are attributable to the work. | kg by substance, plus observed rate units and time | Each monitored interval or material incident and each factor calculation | Declared service windows with before, during, in-scope acceptance verification and later records identified separately | Identified well, work equipment and documented receiving compartment | per reference flow | Observation records, calibration, source/time attribution, compatible factor pedigree, fuel coverage and uncertainty |
| cp_noncombustion_fate | well_plugging | Actual noncombustion liquid and material losses | Job incident, stock, sampling and receiving records | Well ID, service interval, source task, documented fluid formulation and original state, verified source and reached medium, measured quantity and constituent basis, collected or retained quantity, receiver and date, process and release coverage | Cross-check independent observations, actual receiving tickets and stock transitions. Identify new supplied fluids and existing removed contents separately; preserve in-scope noncombustion spills or residuals by documented path. | kg or supported unit and documented conversion | Each attributable event and documented clearance | Included well work and matched immediate cleanup, with historical contamination and independent later monitoring separate | Identified in-scope well and actual environmental or waste receiver | per reference flow | Verify disjoint contained and actual released parcels. Hold unmatched quantity, compartment or affected material unsupported. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| recognize_one_closure | accepted_plugging_service | Reconcile the same well identifier and closure cycle across the commissioned work, completed report and competent authority decision. Use N = 1 for one evidenced accepted closure. For open, rejected or cancelled work, N = 0 and no normalized dataset is produced. Each repeat attempt stays under the same closure identifier. | cp_closure | Accepted count N and matched job/activity window | `blm-pim-2018-014`, `us-cfr-3171-25-2025` |
| reconcile_material_and_fuel | measured inputs and actual burn | Compute metered amounts as closing minus opening reading times the verified multiplier, correcting resets only with records. Close each fuel grade: opening stock plus receipts equals closing stock, unused returns/transfers, actual fuel burned and separately evidenced unburned losses. Off-engine inventory, bypass and unburned drainage stay separate from burn. For upstream supply include attributed burned fuel plus attributable independently evidenced unburned losses once. Record actual fate separately, exclude unrelated quantities and leave unknown stock differences unresolved. Subdivide distinct drivers and sources before allocating common pools and reconcile measured, attributed and remaining shares. | cp_fuel_and_haul, cp_materials and cp_noncombustion_fate | Attributable raw supplied and burned fuel and job material amounts on recorded units | `epa-ghg-emission-factors-2025`, `epa-well-job-mobile-ghg` |
| reconcile_waste_fates | waste and custody ledgers | For each stream and measurement basis, reconcile opening stock plus generated quantity to dispatched quantity, authorized on-site disposition and closing stock. Compute weighed net mass as gross minus tare. Bridge delayed receipts back to the original job and report unresolved mass, identity or fate. The original well's removed stock, moisture changes and additions prevent using dry cement input as a proxy for total waste. | cp_materials, cp_custody_and_waste | Verified amounts and destinations by stream, on its measured basis | `epa-oil-gas-production-wastes-2019` |
| quantify_job_material_fates | separately supplied well fluid, consumed cleanup sorbent and documented noncombustion release or handoff | Close each actual stock on its measured basis. Count net new supply as an input only when independently delivered and used for the well job. Match a premixed fluid product or separately purchased constituents without duplicating them. Distinguish removed legacy contents and separately weighed residues. Record consumed sourced dry sorbent and actual as-transferred wet mass independently. For a job-specific environmental loss use only identified substance and amount in the verified reached compartment, with an independently supported source estimate or measurement. Keep retained stocks, captured fluid and verified dispatch disjoint from ambient losses. A stock residual, sorbent capacity, observed stain or waste ticket alone does not establish direct emission. | cp_materials, cp_custody_and_waste, cp_noncombustion_fate, actual mass measurements, composition and receiver support | Raw attributable compatible supply, waste and actual separate release masses before normalization | `epa-well-plugging-materials`, `epa-job-sorbent-identity` |
| quantify_direct_air | fossil_co2_to_air, well_methane_to_air, diesel_biogenic_co2_to_air, equipment_combustion_methane_to_air, equipment_combustion_n2o_to_air, equipment_exhaust_co_to_air, equipment_exhaust_nox_to_air, equipment_exhaust_pm25_to_air, equipment_exhaust_so2_to_air | Sum compatible nonoverlapping direct species mass or integrate supported rate observations over their documented same-source service intervals. Record well-origin methane separately, including only job-attributable measured or defensibly integrated intervals through acceptance verification. Exclude non-service before/after comparisons from the numerator. For combustion select measured exhaust mass or a matching species factor times actual burn, net fuel energy, work or source-specific operation on its original units. Distinguish verified road, non-road and stationary categories by actual installation or equipment use. Match fuel, vintage, load, controls and start, idle or running coverage. Use verified carbon origin for CO2 and preserve methane origin where known. Exclude covered exchanges from matching purchased haul or full-use equipment components. Keep unsupported modes, detection limits, non-overlap and unresolved coverage documented. | cp_air, cp_fuel_and_haul and actual job/source boundaries | Attributable raw air species kg by source before normalization | `netl-conventional-well-methane-2024`, `epa-ghg-emission-factors-2025`, `epa-well-job-mobile-ghg`, `epa-well-job-stationary-diesel` |
| normalize_service | observed job inventory | For the accepted well, divide each attributable exchange total by N once, using the same well and service-cycle population for numerator and denominator. Include corrections and evidenced closeout associated with that cycle. Preserve both the measured totals and the attribution before normalization. | cp_closure, cp_fuel_and_haul, cp_materials, cp_custody_and_waste, cp_air | Job-specific exchange amounts per authority-accepted plugging service | `blm-pim-2018-014`, `us-cfr-3171-25-2025` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| accepted_gate_evidence | accepted_plugging_service | Verify authority and date, the scope of the accepted decision and the link to the same eligible well and completed work. Record acceptance pending where the authority evidence is missing. | Matching well/job references, completed report and accepted decision or confirmed official status |
| complete_attribution | well_plugging | Declare the observed portion of the window, verified units, measurement accuracy, job-level assignment, excluded loads and uncertainty. Reconcile common loads against the measured total and identify any material remainder. | Meter and movement logs, allocation worksheets, work breakdown and verification logs |
| traceable_fate | all material exchanges | Require the actual exchanged material, quantity basis, supplier or receiver, role and disposition. Distinguish verified absence from an unknown or pending amount or fate. Keep direct environmental releases separate from managed transfers. | Inventory log, measurement and handover records, stock balance and receiving evidence |
| distinguish_emissions_evidence | elementary emissions | Report observation coverage and detection limits and describe any transfer to a wider model without exceeding the evidenced intervals. Public sources establish documentation and measurement context. They do not supply a representative per-well benchmark or a generic methane factor. | Site source records, competent measurement evidence, unit checks and any source-specific factor documentation |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| check_contract_scope | well_plugging | Verify the eligible well, inactive starting state, contractor's work package, scope and separate obligations. Flag bundled restoration or monitoring with materially inseparable burdens. | `unsd-cpc-3-0-explanatory-notes-2025`, `blm-oil-gas-site-reclamation` |
| check_service_quantity | accepted_plugging_service | Require one unique well identifier, one accepted service event and independently traceable authority evidence. Unaccepted work, rework attempts, visits and the number of plugs have no accepted output count. | `blm-pim-2018-014`, `us-cfr-3171-25-2025` |
| check_matching_coverage | all material inventory rows | Align numerator and denominator to the same job, cohort and time window. Review unit conversions, net quantities, input supply and metered coverage. Record uncovered intervals, unresolved identities, direct-release gaps and unapportioned material burdens. | `epa-ghg-emission-factors-2025`, `us-cfr-3171-25-2025` |
| check_atomic_fates_and_air | waste and elementary flows | Check individual material and substance identities and documented, nonoverlapping handling and emissions coverage. Require evidence of first receiver, actual fate or a declared gap. Never convert a filing, a non-detection or an unknown release into zero emissions or an avoided burden. | `epa-oil-gas-production-wastes-2019`, `netl-conventional-well-methane-2024` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` |
| downstream_use | One site-specific operating service inventory for a compatible end-of-life or well-closure study after required reviews and evidence checks |
| allowed_use | Link one accepted permanent plugging service for a documented comparable well and boundary. Explicitly link separately covered reclamation and monitoring in a wider study where relevant. |
| excluded_use | Generic regional closure average, extraction production inventory, regulatory finding, engineering design, whole-site restoration or methane abatement credit |
| required_metadata | Reference service count and well/job qualifiers, authority acceptance, geography, period, covered operations, supply and treatment dataset boundaries, allocation, and data quality |
| required_quality_disclosure | Disclose data gaps, uncertain quantities or fates, direct air release coverage and detection limits, observed route, and any unverified native flow/property linkage. The authoritative evidence for the actual well governs applicability. |
| update_trigger | Update after changed work, a superseding decision, evidence of late residue disposition, a corrected measurement, or a material change in applicable site, supply or treatment conditions. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-0-explanatory-notes-2025 | official_guidance | [UNSD Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025, p. 465](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=465) | Inclusion of well plugging and abandonment, distinction from operating a whole extraction unit and from geological or geophysical prospecting and consulting |
| blm-pim-2018-014 | official_guidance | [US BLM PIM 2018-014, Directional Drilling into Federal Mineral Estate from Well Pads on Non-Federal Locations, Inspection and Enforcement](https://www.blm.gov/policy/pim-2018-014) | Jurisdiction-specific example of approval of a subsequent abandonment report and the resulting well-status change, distinct from the surface responsibilities |
| us-cfr-3171-25-2025 | official_guidance | [43 CFR § 3171.25(a)–(b), Abandonment, 2025 annual edition, pp. 508–509](https://www.govinfo.gov/content/pkg/CFR-2025-title43-vol2/pdf/CFR-2025-title43-vol2-part3170.pdf) | Distinct prior approval, completed plugging report and final surface reclamation acceptance records in the relevant US federal context |
| blm-oil-gas-site-reclamation | official_guidance | [US BLM Oil and Gas Site Reclamation, Post-operation and Long-term](https://www.blm.gov/programs/energy-and-minerals/oil-and-gas/reclamation) | Distinction between plugging, final site acceptance, restoration work and long-term monitoring |
| epa-oil-gas-production-wastes-2019 | official_guidance | [US EPA Management of Oil and Gas Exploration and Production Waste and 2019 review](https://www.epa.gov/hw/management-oil-and-gas-exploration-and-production-waste) | Traceable waste identity, variable composition and route evidence, with applicable local classification and receiving data required |
| netl-conventional-well-methane-2024 | official_guidance | [US DOE NETL Methane Measurement Guidelines for Marginal Conventional Wells, version 1.0, 17 April 2024](https://netl.doe.gov/sites/default/files/2024-06/DOE-NETL%20Methane%20Measurement%20Guidelines%20for%20Marginal%20Conventional%20Wells%20April%202024.pdf) | Evidence context for time-bounded, site-specific pre- and post-plugging methane observations |
| epa-ghg-emission-factors-2025 | official_guidance | [US EPA Emission Factors for Greenhouse Gas Inventories, 15 January 2025, combustion and transport tables](https://www.epa.gov/system/files/documents/2025-01/ghg-emission-factors-hub-2025.pdf) | Fuel activity units and boundary distinctions when checking an applicable combustion factor or transport inventory, with no adopted default per well |
| epa-well-plugging-materials | official_guidance | [U.S. EPA, Management of Exploration, Development and Production Wastes, 2019, Chapter 2, plugging and abandonment](https://www.epa.gov/sites/default/files/2019-04/documents/management_of_exploration_development_and_production_wastes_4-23-19.pdf#page=30) | Documents circumstances where separate well fluids and residual streams may be present. Use only the actual job's procurement and composition evidence. |
| epa-job-sorbent-identity | official_guidance | [U.S. EPA, Guidance for Listing Products on the NCP Product Schedule and NCP Sorbent Product List, 2024, §5.1](https://www.epa.gov/system/files/documents/2024-06/ncpsubpartj_listing_guidance-_6-11-2024_partial508.pdf#page=31) | Identifies polypropylene as a distinct sorbent material. Verify the actual immediate job cleanup, contamination and receiver; no material mandate or waste status is inferred. |
| epa-well-job-mobile-ghg | official_guidance | [U.S. EPA, Direct Emissions from Mobile Combustion Sources, Biofuels and §§2–4](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Distinguishes source-specific road and non-road GHG factors, actual burned fuel versus purchases, and separate carbon-origin reporting for supported blends. |
| epa-well-job-stationary-diesel | method_factor | [U.S. EPA, AP-42 §3.3 Gasoline and Diesel Industrial Engines and §3.4 Large Stationary Diesel Engines, technical source categories](https://www.epa.gov/air-emissions-factors-and-quantification/ap-42-fifth-edition-volume-i-chapter-3-stationary-0) | Provides source-specific stationary categories for actual engine, fuel and load evidence. A heading or engine label alone cannot establish a valid factor. |
| epa-well-job-road-exhaust | method_factor | [U.S. EPA, MOVES6 Heavy-Duty Onroad Exhaust Emission Rates, Table 1-1 and §§2–5](https://www.epa.gov/system/files/documents/2026-09/420r26007.pdf) | Distinguishes model year, control and operating categories for certain heavy road vehicles. Use only exact class and duty match, never for a well-site non-road engine by analogy. |
| epa-well-job-fuel-sulfur | method_factor | [U.S. EPA, Fuel Effects on Exhaust Emissions from Onroad Vehicles in MOVES3, §§9.4 and 9.7](https://www.epa.gov/sites/default/files/2020-11/documents/420r20016.pdf) | Identifies distinct gaseous sulfur and sulfate terms. Verify applicability to actual fuel and source or use separate direct measurement. |
