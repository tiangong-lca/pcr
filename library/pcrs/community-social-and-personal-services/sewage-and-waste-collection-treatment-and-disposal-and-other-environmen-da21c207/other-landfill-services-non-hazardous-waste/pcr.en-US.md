---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.other-landfill-services-non-hazardous-waste
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Inert quarry landfill disposal of uncontaminated construction subsoil

## 1. Scope and Applicability

Use this PCR for independently identifiable, fee-remunerated permanent disposal of one declared grade of uncontaminated, non-hazardous inert mineral subsoil excavated during construction. The service takes place in one documented disposal area of an inert-only quarry landfill outside the sanitary landfill category. Use records from the actual site and jurisdiction to show waste provenance, inert and non-hazardous acceptance, disposal authorization and an agreed disposal charge. Site records must specify the party responsible for closure and aftercare.

The UNSD explanatory notes identify disposal of non-hazardous waste in or on a landfill outside the sanitary category under subclass 94332. This PCR covers a narrower service because it limits the waste grade, setting and documented completion gate. The Old Quarrington regulatory register identifies an effective inert landfill permit. The regulator separately identifies a recycling permit for the same quarry, and the operator's hydrogeological report documents deposits in the existing permitted area. The V006 application was withdrawn. Hills Quarry Products markets clean-subsoil tipping and documents customer contracting. At its Upwood Quarry, the operator describes resource recovery from inert tipping and the regulator lists an inert landfill permit. Verify each load’s actual authorized disposal route and fee and placement evidence, with any haulage separated. Hills Waste Solutions separately publishes paid tipping terms for its own facilities, illustrating the distinction between a disposal charge and title transfer. Use the public examples to establish route distinctions and evidence types, and site records for foreground quantities (`unsd-cpc3-notes-2025`, `ea-old-quarrington-permit`, `ea-quarrington-scoping-letter`, `tarmac-quarrington-hydrogeology`, `ea-quarrington-v006-withdrawal`, `hills-inert-tipping`, `hills-waste-acceptance-guide`, `hills-upwood-operations`, `ea-upwood-permit`, `hills-waste-terms`).

Exclude sanitary landfill (94331), non-hazardous incineration (94333), separate transfer or consolidation (94319), waste collection (group 942), quarry extraction, recycling, reuse, deposit for recovery including substitution fill, hazardous, mixed and contaminated wastes, and standalone landfill construction. Permanent placement or a gate charge alone is insufficient to distinguish recovery from disposal. Establish a local D-route or an equivalent evidenced disposal designation for the actual load and placement area. Use local sanitary classification criteria together with the inert-only permit and actual area records to establish eligibility (`unsd-cpc3-notes-2025`, `ea-deposit-for-recovery`, `ea-inert-landfills`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.other-landfill-services-non-hazardous-waste |
| classification_refs | CPC 3.0 94332, narrower scope |
| covered_products | Remunerated permanent disposal of one accepted grade of uncontaminated inert construction subsoil in one permitted inert quarry disposal area outside the sanitary landfill category |
| excluded_products | Sanitary landfill, hazardous or mixed waste, separate collection or transfer, incineration, recycling, deposit for recovery and independent quarry or landfill construction |
| representative_product | Completed inert quarry landfill disposal service measured by the accepted, permanently placed subsoil's as-received net mass |
| production_route | Documented gate reception and waste classification, acceptance and fee evidence, first verified permanent placement and attributable closure and aftercare |
| market_state | Completed paid gate disposal tied to evidence of settlement of the actual disposal charge, positive measured net load and permanent placement record |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed paid disposal of the declared grade of uncontaminated non-hazardous inert construction subsoil in the designated quarry landfill disposal area |
| How much | 1 kg of eligible subsoil accepted and actually permanently placed, expressed as the as-received net mass |
| How well | Match grade and authorization, charge, custody, verified net mass and first permanent placement. Inventory attributable closure, aftercare and releases with declared coverage. |
| How long or cycle | From the operator's documented reception through first permanent placement. Include attributable closure and aftercare within a separately declared inventory horizon. |
| reference_flow_link | `inert_disposal_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Inert quarry landfill disposal of uncontaminated construction subsoil |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Jurisdiction with site and disposal area; effective disposal authorization and evidence of classification outside the sanitary landfill category; single waste grade with origin and inert/non-hazardous evidence; charged service and custody/title terms; matched receipt with as-received net weight and first placement identifiers; placement window; closure and aftercare responsibility and horizon; coverage of observed and estimated burdens and releases along with unresolved gaps |

Report a positive product output for the completed service. Record the customer's physical subsoil as a distinct waste input when the operator takes custody. Declare the actual custody event and legal title under the contract. The operator's responsibility for site closure and aftercare follows the applicable site documents.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `received_net_mass` | Reference service and eligible subsoil | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use traceable paired gross and post-discharge vehicle weights on compatible tare and configuration, or a calibrated direct weighing of the eligible portion. Preserve as-received moisture. Exclude vehicle, container and unrelated load mass. Record original units and convert recorded metric tonnes at 1 t = 1,000 kg. |
| `partial_load_basis` | Split, held and returned portions | Mass | kg | Reconcile each unique portion to its parent and terminal route in as-received net kg. Use traceable portion weights for partial acceptance. Account separately for moisture change or other evidenced differences on the same basis. Keep a placement tally or survey as completion evidence, and use weighed eligible portions as the denominator. |
| `release_load_basis` | Direct emissions and liquid transfers | Mass or volume as applicable | kg or m3 | Use the measured transfer unit and a documented density if conversion is needed. For a direct water release match discharge volume, analytical constituent basis and time interval. Keep supporting concentration or ambient measurements and receiving compartment separate from emission mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The carrier presents one traceable load of the declared excavated-subsoil grade at the designated disposal reception point. |
| starting_condition_role | The incoming load is a custody event and measured waste input. Include attributable reception, acceptance, weighing, internal handling and first permanent placement. Waste generation, pre-reception haulage and separately contracted collection stay upstream. |
| product_classification_scope | Fee-based permanent disposal in the declared inert-only quarry area, with effective authorization for the actual route, local evidence that the area falls outside the sanitary landfill category, and documented closure and aftercare responsibility. |
| recursive_input_rule | Keep one traceable identity per load and portion from initial intake through terminal placement, return or closing stock. Trace rehandling and repeated presentation without crediting duplicate service or buying the same disposal service as its own input. |
| upstream_dataset_requirement | Link compatible supply datasets for actual electricity, fuel and purchased materials. Include attributable landfill assets, contracted closure and aftercare and external residual treatment once within the declared study boundary. |
| disclosure | Declare site and authorized area, eligible grade and custody terms, observed gates, physical release pathways, asset and residual coverage, closure and aftercare obligations, inventory horizon and unresolved or extrapolated burdens. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `verify_disposal_route` | Reception through clearance | Join waste description, eligibility, charge and custody to the actual disposal area and placement. Check effective disposal designation and landfill class. Exclude mass assigned to a recovery or recycling process even if its reception area shares a site. | `unsd-cpc3-notes-2025`; `ea-waste-acceptance`; `ea-quarrington-scoping-letter`; `ea-deposit-for-recovery` |
| `first_permanent_placement` | Placement and exception records | Recognize the original booked service at first confirmed permanent placement. Keep moves, temporary storage and rehandling internal. Include attributable operational effort for refused loads, subsequent returns and retries, linking physical resource consumption to the correct operation window without crediting unplaced mass. | `tarmac-quarrington-hydrogeology`; `ea-waste-acceptance` |
| `attribute_aftercare` | Placement, assets, closure and aftercare | Establish the local duty holder, dated closure and aftercare plan and physical resources. Include attributable landfill assets, closure activities and follow-up within the declared horizon. Record operating observations, later observations and remaining estimated intervals separately. Document any remaining duty or material unmodelled tail. A financial provision identifies obligations and does not directly quantify physical exchanges. | `ea-inert-landfills`; `ea-landfill-financial-provision`; `ea-aftercare-surrender` |
| `trace_outgoing_pathway` | Air and water pathways and waste handoff | Trace each outgoing material to the actual receiver or environmental compartment. Treat hauled contact water as a waste handoff. Keep internal retention, storage and monitoring separate from an elementary release. Record site evidence for air and water pathways during operations, closure and aftercare. | `ea-inert-landfills`; `ea-monitor-performance`; `ea-aftercare-surrender` |
| `assign_disposal_machinery_and_dust` | on-site machinery, control duties and external inventories | Limit machinery, water and release coverage to the authorized disposal area and attributable shared road or equipment duties, including in-scope closure and aftercare during the declared horizon. Use the actual task and engine class. Exclude concurrent quarry work, recovery, independent construction and off-site haulage. A full-use equipment dataset replaces the compatible fuel and tailpipe segments it already includes. Keep measured and forecast work in disjoint intervals. | `ipcc-mobile-combustion-2006`; `epa-mobile-ghg` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| inert_quarry_disposal | Inert quarry disposal and attributable follow-up | required | Paid gate disposal for one eligible waste grade with traceable placement and closure and aftercare responsibility | foreground | inert_disposal_service |

### Process: Inert quarry disposal and attributable follow-up (`inert_quarry_disposal`)

#### Inputs

##### Product flows

###### Grid electricity consumed (`landfill_grid_electricity`)

Trace net consumed grid electricity to the disposal area, including attributable reception, closure and aftercare if applicable. Reconcile submeter and common meter coverage.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed net kWh divided by the completed cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-monitor-performance`; `ea-aftercare-surrender`

###### Diesel consumed by on-site equipment (`placement_diesel`)

Use actual fuel grade and blend and documented eligible nonroad machinery on placement, closure and aftercare tasks. Count the upstream fuel supplied to attributable burn and evidenced unburned loss, excluding unused carryover or returned supplies and other work. Disclose any fuel supply already covered by a full-use equipment dataset.

- Selected flow: Off-road diesel fuel
- Flow property / unit: Volume / L
- Amount rule: Attributed upstream-only supplied litres divided by the completed cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_disposal_engine_activity`
- Sources: `ipcc-mobile-combustion-2006`; `epa-mobile-ghg`

###### Purchased mineral soil used for final cover (`closure_cover_soil`)

Use this card when virgin mineral soil is actually purchased and used for attributable final cover. Internal moves of already accepted waste stay in the site's ledger.

- Selected flow: Virgin mineral soil for final landfill cover
- Flow property / unit: Mass / kg
- Amount rule: Attributed as-used soil kg divided by the completed cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-aftercare-surrender`; `ea-landfill-financial-provision`

###### Mains water supplied for disposal dust suppression (`mains_water_dust_suppression`)

Use only when measured mains water is newly supplied to evidenced dust suppression on qualifying disposal tasks or areas. Record the actual supply and exclude water allocated to other site work. Identify any externally supplied water from other sources separately by its actual source, treatment and delivery. Track collected rainwater, retained contact water and recirculation separately. Internal pumping or repeated spraying adds no supplies.

- Selected flow: Mains water for disposal dust suppression
- Flow property / unit: Volume / m3
- Amount rule: Attributable metered mains water m3 divided by completed cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_disposal_dust_and_water`
- Sources: `ea-inert-landfills`; `ea-landfill-management-plans`

##### Waste flows

###### Construction subsoil received into custody (`received_construction_subsoil`)

Record the one declared grade received into operator custody and trace pending and returned portions separately.

- Selected flow: Uncontaminated excavated mineral subsoil waste
- Flow property / unit: Mass / kg
- Amount rule: Net received kg assigned to the completed cohort divided by the completed cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-waste-acceptance`; `hills-waste-acceptance-guide`

#### Outputs

##### Product flows

###### Completed paid disposal service (`inert_disposal_service`)

The positive service output is recorded upon verified permanent placement and linkage to the fee and accepted weight. Use the incoming waste as the measure of service extent.

- Selected flow: Inert quarry landfill disposal of uncontaminated construction subsoil
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed constant (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-notes-2025`; `tarmac-quarrington-hydrogeology`

##### Waste flows

###### Construction subsoil returned after custody (`returned_construction_subsoil`)

Record the return only when the eligible grade previously entered operator custody and later leaves the site. Retain the actual destination and keep the return out of the reference amount.

- Selected flow: Uncontaminated excavated mineral subsoil waste
- Flow property / unit: Mass / kg
- Amount rule: Returned net kg assigned to the completed cohort divided by the completed cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-waste-acceptance`

###### Contact water handed to an external receiver (`hauled_landfill_contact_water`)

Where there is evidenced off-site treatment, use the accepted handoff quantity and identify the receiver and route. Retained water within the site is part of the internal balance.

- Selected flow: Untreated inert-landfill contact water
- Flow property / unit: Volume / m3
- Amount rule: Attributed contact water m3 handed off divided by the completed cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-inert-landfills`; `ea-monitor-performance`

##### Elementary flows

###### Direct carbon dioxide from on-site diesel combustion (`diesel_fossil_co2`)

Use attributable actual fuel burn and compatible measured fossil exhaust or fuel carbon basis. Separate any evidenced biogenic carbon on a consistent basis, and reconcile direct exhaust with full-use equipment coverage.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct fossil carbon dioxide kg divided by the completed cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_disposal_engine_activity`
- Sources: `ipcc-mobile-combustion-2006`; `epa-mobile-ghg`

###### Airborne PM10 from disposal activity (`placement_pm10`)

Report attributable non-exhaust PM10 only when supported by a representative emission measurement or matched site-linked model after actual controls. Separate handling, paved and unpaved road resuspension and wind erosion by physical source and interval. Ambient observations and deposited dust do not quantify emitted mass. Do not sum overlapping particle sizes or duplicate exhaust.

- Selected flow: Particulate matter below 10 micrometres to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed emitted PM10 kg divided by the completed cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_disposal_dust_and_water`
- Sources: `ea-inert-landfills`; `ea-monitor-performance`; `ea-landfill-management-plans`; `epa-ap42-fugitive-dust`

###### Attributable methane release (`landfill_methane_to_air`)

Track attributable release with site-specific flux evidence or a justified model. Keep gas detection in soil or a borehole in the evidence ledger until a release to air is supported.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed emitted methane kg divided by the completed cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-inert-landfills`; `ea-monitor-performance`; `ea-aftercare-surrender`

###### Chloride in an evidenced direct discharge (`chloride_to_surface_water`)

Where a discharge to identified surface water is confirmed and attributable, use representative chloride concentration and matched discharge volume. Keep surveillance concentrations and hauled waste out of this load.

- Selected flow: Chloride to surface water
- Flow property / unit: Mass / kg
- Amount rule: Attributed directly released chloride kg divided by the completed cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-inert-landfills`; `ea-monitor-performance`

###### Biogenic carbon dioxide from disposal equipment (`diesel_biogenic_co2`)

Use for the evidenced biogenic exhaust fraction only. Require the actual fuel blend and documented biogenic carbon basis. Balance fossil and biogenic fractions to the same total CO2 using disjoint carbon amounts.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust biogenic carbon dioxide kg divided by completed cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_disposal_engine_activity`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`

###### Methane from disposal equipment (`diesel_ch4`)

Use source-specific CH4 measurement or an activity and factor matched to the actual engine, fuel and operating mode. Keep exhaust distinct from any noncombustion release.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust methane kg divided by completed cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_disposal_engine_activity`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`

###### Nitrous oxide from disposal equipment (`diesel_n2o`)

Use source-specific N2O measurement or a matched factor and activity explicitly covering this engine and duty. MOVES nonroad results do not include N2O. Keep an uncovered amount unresolved.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust nitrous oxide kg divided by completed cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_disposal_engine_activity`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`; `epa-moves6-overview-2026`

###### Carbon monoxide from disposal equipment (`diesel_co`)

Use pollutant-specific exhaust evidence covering the actual engine controls, cold or warm state, and load. Keep measurements of other CO sources separate.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust carbon monoxide kg divided by completed cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_disposal_engine_activity`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`

###### Nitrogen oxides expressed as nitrogen dioxide from disposal equipment (`diesel_nox`)

Use only for an aggregate exhaust result with a documented compatible NO2-equivalent mass basis. Do not substitute it for released NO2 alone, or sum it with NO or NO2 amounts covering the same exhaust. Where reporting individual species, use measured or validated separate species and disjoint coverage.

- Selected flow: Nitrogen oxides expressed as nitrogen dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust nitrogen oxides expressed as nitrogen dioxide kg divided by completed cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_disposal_engine_activity`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`

###### Sulfur dioxide from disposal equipment (`diesel_so2`)

Use measured SO2 or a matched method with the actual fuel sulfur and documented sulfur conversion and control coverage. A fuel purchase or limit does not establish SO2 released.

- Selected flow: Sulfur dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust sulfur dioxide kg divided by completed cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_disposal_engine_activity`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`

###### Exhaust particulate matter no larger than 2.5 micrometres from disposal equipment (`diesel_pm25`)

Use only the measured or modeled exhaust PM2.5 fraction on the method's compatible aerodynamic cut and filterable or condensable basis. Record aftertreatment and regeneration where relevant. Exclude abrasion and resuspension. Do not sum overlapping particle size fractions or count separately reported constituents twice.

- Selected flow: Exhaust particulate matter no larger than 2.5 micrometres to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust PM2.5 kg divided by completed cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_disposal_engine_activity`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `assign_direct_resources` | Qualifying disposal and other site services | Attribute measured electricity, fuel, materials and contractor activities to their recorded tasks and zones first. Keep quarrying, material sales, recycling, recovery fill and separate haulage outside the disposal inventory. Where the same equipment serves multiple tasks, separate use by dated activity records linked to the utility or fuel total. | `ea-quarrington-scoping-letter`; `ea-deposit-for-recovery`; `ea-monitor-performance` |
| `share_justified_pools` | Unseparated overhead, closure and aftercare | Separate and reconcile activity pools by task, spatial extent and period. Share only the attributable remainder with a causal physical driver supported by the site records, such as equipment hours for a metered activity, covered area for area-driven work, or placed net mass for comparable cohorts sharing a documented obligation. Include all applicable beneficiaries of the pool and reconcile their shares to the pool total. Retain the effect of an alternate defensible driver when it materially changes results. Disclose unresolved shares when no causal basis can be supported. | `ea-landfill-financial-provision`; `ea-aftercare-surrender` |
| `no_recovery_credit` | Service output and downstream residual fate | The completed disposal service is the only reference product. Permanent deposit, a restoration label, stored mass, a charge and transfers of residuals do not establish a recovered product. Assign no substitution credit to this route. Evidence of a distinct recovered product or independently contracted service requires a separate activity boundary. | `unsd-cpc3-notes-2025`; `ea-deposit-for-recovery` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Maintain separate evidence ledgers at process level. Their records must preserve load, placement area and time-window linkage before modelling exchanges.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_gate_and_placement` | inert_quarry_disposal | Custody, completion and terminal exceptions | Order, waste acceptance, fee, vehicle scale and placement records | Load and portion IDs, source and grade, permit and route, custody and title terms, acceptance status, charge and invoice or equivalent service reference, linked settlement record, vehicle and scale IDs, gross and post-discharge weight, time, placement area and event ID, retained or returned mass and final destination | Join actual contracts and settlement records to paired scale tickets, gate decision and permanent placement record. Record refusals, temporaries, rehandled portions and downstream movements. | kg | Each load and traceably weighed split | From reception through first permanent placement or terminal exception, including carried inventory | Declared reception and authorized disposal area with actual exit points | Sum unique eligible paid and placed as-received net kg; reconcile all custody entries and their actual fates, with carries across windows | Permit and waste description, linked charge and settlement evidence, scale verification, matched placement and return records and exception log |
| `cp_site_resources` | inert_quarry_disposal | Operating resources and causal drivers | Electrical meters, fuel stock and issues, procurement and work records | Meter, equipment and task IDs, time and area, electricity, fuel grade and quantity, material grade and quantity, stock and issue records, contractor resource and shared-activity driver | Reconcile utility and stock totals with direct site work and the recorded shared pool. Separate concurrent quarry or recovery work and off-site transportation. | kWh, L, kg | Each meter interval, stock period or work event | Observed operational, closure and aftercare periods, separately coded | Declared disposal area and identified shared equipment or services | Assign direct and defensible shared physical quantities to the appropriate cohorts and periods, then normalize per reference flow | Meter coverage, grade and blend evidence, stock balance, contractor evidence and pool reconciliation |
| `cp_releases_and_residuals` | inert_quarry_disposal | Residual handoffs, direct releases and evidence status | Receiver tickets, water, air and monitoring records, laboratory results and site-linked models | Time, route, area, receiver, water storage, transfer and discharge volumes, source and receiving compartment, constituent and reporting basis, concentration and detection limits, emission observations, model parameters, release status and uncertainty | Match releases and handoffs to the actual physical route. Reconcile compatible liquid quantities and pair the discharged volume with a representative constituent result. For air retain compatible site emission evidence. Identify background monitoring and disjoint periods explicitly. | m3, mg/L, kg | Each transfer, emission observation, sampling interval or defined modelled period | Operating, closure and aftercare intervals separately through the declared horizon | Declared footprint, handoff point and evidenced receiving environment | Reconcile internal holding and transfer separately; sum non-overlapping attributable direct emissions by constituent and compartment before normalization | Verified receiver, meter and laboratory records, representativeness and model provenance; separate verified absence, non-detect and missing evidence |
| `cp_closure_and_aftercare` | inert_quarry_disposal | Site duty, capital coverage and dated follow-up | Permit and surrender records, records of work, asset register and physical estimates | Responsible party, scope and dates, applicable obligations, serviced area and cohorts, observation end and horizon, task, asset and physical quantity, forecast assumptions, causal allocation driver, coverage and uncertainty | Establish responsibility and phase boundaries from site records. Join dated actual and planned physical activities, then check modelled intervals against available observations and applicable obligations. Identify beyond-horizon duties and avoid repeating contractor quantities already inventoried. | years, kWh, L, kg, m3 | Each relevant work event, reporting period or change | Service period and subsequent closure or aftercare through the inventory horizon | Declared area and identifiable shared facilities | Allocate each physical operation or asset contribution to the benefiting cohorts and keep measured and forecast intervals disjoint before normalization | Permit or contract, asset and contractor records, dated physical work estimates, driver reconciliation, inventory coverage and sensitivity |
| `cp_disposal_engine_activity` | inert_quarry_disposal | diesel reconciliation, engine duty and exhaust | fuel stock, issue and return records, equipment meters, work orders, species tests or models | asset and engine class, rating, model year, control and regeneration, grade and blend, sulfur where relevant, opening and closing stock, issues and returns, losses and fate, at-engine fuel, mode and work or runtime, task, area, phase, beneficiary cohort, source and factor or method, linked full-use coverage | Match equipment duty, fuel and source evidence to the authorized area and interval. Reconcile stock and pool shares, separate other uses and report project-specific factors only where compatible. | L, kg, h, kWh | each stock period and distinct duty interval | observed or separately forecast disposal, closure and aftercare segments | authorized disposal and evidenced attributable shared assets | per 1 kg reference flow | calibrated meters and logs, supplier specification, disposal work records and source-test or factor provenance |
| `cp_disposal_dust_and_water` | inert_quarry_disposal | dust-path activity and control supplies and fates | meter or confirmed deliveries, suppression and emission logs, site map, observations and local model | water source, meter and deliveries, tank stocks and reuse, application place, time and amount, drain or receiving path and uncertainty, dusty activity and exposed surface, particle aerodynamic cut, site and weather, material moisture and surface silt or other method inputs, active controls and source coverage | Track new supply once and measure or causally apportion actual control use. Trace any drains, collected contact water, retained moisture, transfers or discharge. Describe and measure actual handling, road and wind sources and match areas and intervals to disposal. | m3, kg, h | each delivery, meter and control interval and representative emitting interval | distinct operating, closure and aftercare intervals for the same cohort | eligible area and documented shared road segments up to the disposal boundary | per 1 kg reference flow | source and meter coverage, spray and routing logs, representative field inputs and source attribution, compatible test or model |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `completed_cohort_mass` | Service output and waste reconciliation | For one placement window sum the as-received net kg of unique eligible portions whose acceptance into custody, paid disposal route and actual first permanent placement match. Include eligible carry-in first placed during the window. Reconcile opening custody stock plus net accepted custody receipts during each reconciliation interval to placements plus weighed returns or transfers plus closing stock plus any independently evidenced mass differences. Express all terms on the same as-received basis. Keep direct gate refusals before custody out of this mass balance, with their attributable effort in the resource ledger. Withhold the dataset intensity if the sum is zero or unverifiable, or if material discrepancies remain unexplained. | Calibrated weights and stock, fee and acceptance evidence, matched disposal log and terminal exceptions | Positive completed cohort kg and reconciled load balance by interval | `ea-waste-acceptance`; `tarmac-quarrington-hydrogeology`; `hills-waste-acceptance-guide` |
| `disposal_fuel_supply_and_burn` | fuel supply and combustion activity | On the actual grade basis reconcile opening usable stock plus receipts and transfers in with closing stock, unused returns and transfers out, measured or supported actual burn and evidenced unburned losses. At-engine fuel use must exclude unused returns after metering, bypass or recirculation and other unburned withdrawals. Issued volume is a burn proxy only where shown equivalent on the factor basis. Upstream-only supplied litres equal the attributable burn plus attributable unburned loss once. Separately identify the loss and actual containment, waste transfer or environmental fate. Reconcile the same applicable duties, zones and intervals to their cohort and omit other uses and unsupported differences. | fuel stock and engine data, actual grade and duty ledger, unburned loss fate and causal disposal allocation | raw attributable upstream supply and separately evidenced actual burn or other appropriate activity by source and mode | `ipcc-mobile-combustion-2006`; `epa-mobile-ghg` |
| `disposal_equipment_exhaust_mass` | equipment exhaust species | Use measured source mass, or multiply the applicable factor by attributable burned fuel, actual engine work or covered runtime as specified. Match nonroad equipment and engine class, power, model year, fuel composition, controls and actual loaded or idle and startup modes where relevant. Use measured rates only across represented operating modes, match any activity conversion basis, and keep aftercare forecasts and monitoring disjoint. Record separate fossil and biogenic carbon quantities using a compatible carbon balance. Keep exhaust methane outside landfill-surface gas accounting. Evaluate each species and particle size on the compatible method basis. Exclude duplicate full-use coverage and keep unresolved exhaust or mixed-source attribution explicit. | fuel or operating evidence, measurements or source-specific factors, phase and monitored or estimated coverage, equipment and control ID | raw attributable emitted kg by compatible species or particle definition | `ipcc-mobile-combustion-2006`; `epa-mobile-ghg`; `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust` |
| `disposal_dust_and_control_water` | new water supply, contact-water fates and fugitive PM10 | Reconcile metered supply by source to measured or causally partitioned disposal-use duties and recorded stock changes. Keep reused water, collected runoff and new supply distinct. Trace applied water to documented retained moisture, evaporation, collected contact water or outlet where supported. Use the established handoff and discharge rule for any outgoing liquid and keep unresolved fates visible. For fugitive PM10 sum compatible emitted kg from mutually exclusive waste handling, paved traffic, unpaved traffic and wind erosion source intervals. Use representative direct mass or a valid site-linked factor times its covered activity or documented event method after actual controls, with local surface, activity and weather evidence as applicable. Exclude exhaust and other site work. Use one nonoverlapping particle representation and keep distinct physical fates and model uncertainty. | source meters, wetting records, water stocks and discharge documentation, area and activity log, compatible particle method and monitored or representative local inputs | raw attributable m3 of new supply by source, water fate records and raw attributable fugitive PM10 kg | `ea-inert-landfills`; `ea-landfill-management-plans`; `epa-ap42-fugitive-dust` |
| `normalize_disposal_exchanges` | All inventory rows | For each applicable exchange sum the attributable amounts in their stated inventory unit across non-overlapping operating, closure and aftercare intervals for the same cohort. Divide by the positive completed cohort kg. Keep the service output fixed at 1 kg. For resources shared across placement windows preserve the source activity interval and the beneficiary cohort; include attributable unsuccessful handling and documented future burdens only once. | Completed cohort kg, activity and release ledgers, shared pool drivers and dated aftercare estimates | Exchange intensities per reference flow and disclosed coverage by phase | `ea-monitor-performance`; `ea-landfill-financial-provision`; `ea-aftercare-surrender` |
| `reconcile_release_and_handoff` | Contact-water transfer and direct releases | Reconcile evidenced liquid inflow and opening stock with closing stock, off-site transfers and other evidenced fates, in consistent units. For a confirmed direct discharge, multiply interval-specific attributable volume in m3 by the matched representative concentration in mg/L and by 0.001 to obtain constituent kg. Sum compatible non-overlapping intervals by receiving compartment. Use direct site flux or an applicable site-linked model for air releases, with an evidenced temporal and spatial basis. If air observations cover both landfill gas and engine exhaust, resolve that split before using separate source quantities. Background or borehole concentrations alone do not yield a release load. Treat non-detects under a documented method and retain gaps when attribution or coverage is unresolved. | Measured volumes, stock and receiving evidence, laboratory units and coverage, site emission measurement or model and release ledger | Liquid waste handoff volume and constituent emissions mass by pathway before normalization | `ea-inert-landfills`; `ea-monitor-performance`; `ea-aftercare-surrender` |
| `estimate_diesel_co2` | Direct fossil carbon dioxide | Use compatible direct mass evidence or multiply reconciled attributable burn by an evidenced off-road factor for the actual grade, fossil carbon share and units. Document density or heating-value conversion. Use the same coverage as the biogenic carbon reconciliation and general exhaust rule, and pass fossil carbon dioxide mass forward once. | Actual burned fuel, grade and blend, applied factor and unit conversions or direct exhaust evidence | Direct fossil carbon dioxide kg before normalization | `ipcc-mobile-combustion-2006` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `disposal_and_grade_evidence` | Route and service quantity | Confirm that local inert and non-hazardous evidence applies to the actual declared grade and that the authorized disposal area falls outside the sanitary category. Match disposal payment, custody and placement to the same weighed load or portion. | Effective permit and designation, waste description and classification, contract or invoice with linked settlement evidence, records of first permanent placement and scale checks |
| `cohort_and_coverage` | Resources and later obligations | Disclose placement window, operating observations, distinct dated closure and aftercare intervals, duty holder, allocation uncertainty, forecast assumptions and any obligations outside the selected inventory horizon. Keep the inventory horizon separate from the impact assessment time horizon. | Site permit and service documentation, responsible party and asset records, ledgers, sensitivity and statement of remaining coverage |
| `release_status_and_uncertainty` | Air, water and residual flows | Document verified presence or absence distinctly from non-detection, unresolved attribution and missing coverage. Use representative physical evidence and represent material additional actual constituents, materials and residual wastes as separate atomic exchanges. Preserve uncertainty in censored results, model assumptions and material omitted burdens. | Sampling plan and coverage, laboratory detection limits, actual release or handoff evidence and model provenance |

Site-specific quantities come from the site ledgers and documented projections where needed. The cited sources supply no transferable exchange ranges for the qualifying service or for its closure and aftercare.

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_route_and_fee` | Eligibility | Require the effective authorization for the actual disposal area, its documented classification outside the sanitary landfill category, and approved inert non-hazardous waste evidence for the single grade. Join the settled disposal charge to the actual eligible deposit, including when payment covers multiple itemized services. Withhold applicability if only planning permission, a recovery or recycling authorization, transport billing or a proposal is available. | `unsd-cpc3-notes-2025`; `ea-old-quarrington-permit`; `ea-deposit-for-recovery`; `ea-waste-acceptance` |
| `validate_unique_weighed_placement` | Reference flow and custody balance | Require positive matched as-received net kg with first permanent placement and fee evidence. Check configuration and tare compatibility, duplicate placements, rejected or returned portions, cross-period stock and the exclusion of non-custody gate refusals. Reject unexplained material discrepancies against the documented weighing and reconciliation uncertainty. | `ea-waste-acceptance`; `tarmac-quarrington-hydrogeology`; `hills-waste-acceptance-guide` |
| `validate_resource_and_aftercare_lineage` | Allocation and longitudinal coverage | Check source pool sums, shared boundaries, contractor duplication, and assignment to the same eligible beneficiaries. Check that observations and estimates occupy disjoint intervals and that remaining aftercare coverage and uncertainty are declared. Monetary provisions alone do not demonstrate physical inventory. | `ea-landfill-financial-provision`; `ea-aftercare-surrender`; `ea-monitor-performance` |
| `validate_exchange_and_release_status` | Air, water, residuals and comparison | Check that each environmental load has an actual route, compatible unit and evidence coverage. Flag groundwater surveillance used as a discharge mass, transfers presented as direct releases, duplicated modelled and measured loads and assumed zero emissions from inert classification. Withhold comparison if material gaps or incompatible modelling horizons prevent reliable use. | `ea-inert-landfills`; `ea-monitor-performance`; `ea-aftercare-surrender` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | secondary_dataset |
| allowed_use | Use for an equivalent fee-based inert quarry landfill service for the declared class of uncontaminated excavated construction subsoil when geography, authorization, technology, temporal coverage and aftercare and release inventory are representative. |
| excluded_use | Waste generation, separately provided collection or haulage, sanitary landfill, recovery credit, regulatory compliance, or comparisons materially affected by unresolved exchange or follow-up coverage. |
| required_metadata | Reference qualifiers, original load and placement linkage, accepted net mass, authorization, charge, custody and title, allocation drivers, effective closure and aftercare obligation, model horizon, observations and documented pathways. |
| required_quality_disclosure | Weighing and cohort reconciliation, stock and exceptional handling coverage, equipment and contractor attribution, dates, inventory boundary and horizon, observed and estimated amounts, physical release and terminal route evidence, detection treatment, omissions and remaining uncertainty. |
| update_trigger | A material change to the site authorization, waste grade, charged route, placement arrangements, custodian or duty holder, operating technology, observed releases, monitored horizon or assumptions about attributable closure and aftercare. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | United Nations Statistics Division, [CPC Version 3.0 Explanatory Notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), 30 June 2025, pp. 513–516, especially p. 515 | Distinction between non-sanitary and sanitary disposal and adjacent service categories. |
| ea-old-quarrington-permit | official_guidance | Environment Agency, [Public register entry BB3007CA](https://environment.data.gov.uk/public-register/waste-operations/registration/BB3007CA) | Effective Old Quarrington inert landfill permit and dedicated activity class. |
| ea-quarrington-scoping-letter | official_guidance | Environment Agency, [Old Quarrington scoping consultation letter](https://docs.planning.org.uk/20230127/87/RO7ZSIGD0JA00/a6x3n9y1asr7xe0z.pdf), Appendix 5.1, PDF p. 21 | Regulator's distinction between permitted inert waste disposal and the separately permitted recycling activity. |
| tarmac-quarrington-hydrogeology | literature | Wardell Armstrong for Tarmac, [Hydrogeological Risk Assessment Review NT14345](https://docs.planning.org.uk/20230127/87/RN8XSGGDI6Y00/ppboccnftdfmng85.pdf), Appendix 7.4, September 2021, § 1.1.3 | Historical evidence of actual permanent deposits in the extant permit area, separate from the report's proposed extension. |
| ea-quarrington-v006-withdrawal | official_guidance | Environment Agency, [Withdrawn Old Quarrington permit variation application EPR/BB3007CA/V006](https://www.gov.uk/government/publications/dh6-5nn-tarmac-trading-limited-environmental-permit-application-advertisement-eprbb3007cav006) | Verification of the withdrawal and distinction between the effective permit and proposed change. |
| hills-inert-tipping | extension_guidance | Hills Quarry Products, [Muckaway and inert tipping](https://www.hills-quarry.co.uk/muckaway-and-inert-tipping/) | Commercial provision of clean subsoil disposal at its inert landfill areas, with haulage offered separately. |
| hills-waste-acceptance-guide | extension_guidance | Hills Quarry Products, [Customer help guide for the waste acceptance form](https://www.hills-quarry.co.uk/wp-content/uploads/2025/04/Hills-Quarry-Product-Customer-Help-Guide-Waste-Acceptance-Form.pdf) | Evidence of customer contracts and waste acceptance record types, independent of any specific load or price. |
| hills-upwood-operations | extension_guidance | Hills Quarry Products, [Upwood Quarry and Ready-Mixed Concrete](https://www.hills-quarry.co.uk/site/upwood-quarry-and-ready-mixed-concrete/) | Operator evidence that inert tipping at a quarry can also be a resource recovery operation. |
| ea-upwood-permit | official_guidance | Environment Agency, [Public register entry AB3402KQ](https://environment.data.gov.uk/public-register/waste-operations/registration/AB3402KQ) | Dedicated inert landfill permit at Upwood Quarry, illustrating why a site listing alone does not establish the route of a particular load. |
| hills-waste-terms | literature | Hills Waste Solutions, [Conditions of Business](https://www.hills-waste.co.uk/hubfs/Documents/Terms_Conditions_of_Business.pdf), §§ 3, 8 | Separate example of tipping contract terms for price, acceptance and title. |
| ea-inert-landfills | official_guidance | Environment Agency, [Landfills for inert waste](https://www.gov.uk/guidance/landfill-operators-environmental-permits/landfills-for-inert-waste) | Dedicated inert landfill route and examples of relevant waste, air and water pathway evidence. |
| ea-deposit-for-recovery | official_guidance | Environment Agency, [Waste recovery plans and deposit for recovery permits](https://www.gov.uk/government/publications/deposit-for-recovery-operators-environmental-permits/waste-recovery-plans-and-deposit-for-recovery-permits) | Separate authorization for material substitution and recovery, including recovery at a landfill site. |
| ea-waste-acceptance | official_guidance | Environment Agency, [Accept the right waste](https://www.gov.uk/guidance/landfill-operators-environmental-permits/accept-the-right-waste) | Site acceptance, waste characterization, reception, eligibility and exceptions. |
| ea-landfill-financial-provision | official_guidance | Environment Agency, [Calculate your financial provision](https://www.gov.uk/guidance/landfill-operators-environmental-permits/calculate-your-financial-provision) | Closure and aftercare obligations and the distinction between their financial provision and a physical inventory horizon. |
| ea-aftercare-surrender | official_guidance | Environment Agency, [Landfill and deposit for recovery: aftercare and permit surrender](https://www.gov.uk/government/publications/landfill-epr-502-and-other-permanent-deposits-of-waste-how-to-surrender-your-environmental-permit/landfill-and-deposit-for-recovery-aftercare-and-permit-surrender), §§ 1, 12–14 | Evidence of actual inert landfill closure and aftercare obligations and site-specific completion. |
| ea-monitor-performance | official_guidance | Environment Agency, [Monitor and report your performance](https://www.gov.uk/guidance/landfill-operators-environmental-permits/monitor-and-report-your-performance) | Recording process observations and interpreting baseline, operating and aftercare records. |
| ipcc-mobile-combustion-2006 | method_factor | IPCC, [2006 Guidelines, Volume 2, Chapter 3, Mobile Combustion](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf), § 3.3 | Off-road carbon dioxide, methane and nitrous oxide accounting with compatible activity and fuel data. |
| epa-mobile-ghg | official_guidance | [U.S. EPA, Direct Emissions from Mobile Combustion Sources, §§2.1–2.4 and 4](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Road and nonroad CO2, CH4 and N2O methods, biogenic carbon and measured activity, and reconciliation of fuel purchases versus combustion. |
| epa-moves6-overview-2026 | method_factor | [U.S. EPA, Overview of MOVES6, EPA-420-R-26-005, Table 1-1 and §§3.1–3.3, 4.1](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | Pollutant coverage by model and source, and separate running, start and idle modes. Nonroad N2O requires other compatible evidence. No local rates are transferred. |
| epa-nonroad-ci-exhaust | method_factor | [U.S. EPA, Exhaust and Crankcase Emission Factors for Nonroad Compression-Ignition Engines in MOVES3.0.2, §§2 and 4–6](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | Documents nonroad engine power, model year, control, modeled pollutants and activity basis. Use any factor only when applicability and version are demonstrated. |
| ea-landfill-management-plans | official_guidance | [Environment Agency, Develop and maintain landfill management plans, Manage dust](https://www.gov.uk/guidance/landfill-operators-environmental-permits/develop-and-maintain-management-plans#manage-dust) | Distinguishes site-road traffic, deposition and windblown dust and describes water suppression and constrained contact-water reuse. Requires site evidence for application here. |
| epa-ap42-fugitive-dust | method_factor | [US EPA, AP-42 Chapter 13, §§13.2.1, 13.2.2, 13.2.4 and 13.2.5](https://www.epa.gov/air-emissions-factors-and-quantification/ap-42-fifth-edition-volume-i-chapter-13-miscellaneous-0) | Separates paved and unpaved roads, compatible material handling and wind erosion. Any method needs a checked source regime, particle basis and local inputs. No rate is assigned to this PCR. |
