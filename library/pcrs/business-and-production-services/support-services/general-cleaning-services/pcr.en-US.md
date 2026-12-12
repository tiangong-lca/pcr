---
pcr_id: pcr.business-and-production-services.support-services.general-cleaning-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Routine manual damp mopping of interior hard floors

## 1. Scope and Applicability

This PCR covers a separately identifiable scheduled custodial service for installed hard floors in ordinary offices and their indoor shared circulation areas. The service uses a manual flat mop with reusable microfiber pads and a documented diluted floor-cleaning formulation for routine soil removal. Count the service only when its scheduled work, cleaned area, acceptance and inventory can be identified independently in a contract or service order, including within a wider janitorial contract. Include manual loose-soil pickup when it is part of the same work order, attributable corrective passes, and care of the reusable tools and pads. The wet step follows the method supported by `ny-ogs-floor-care-2021`. The cleaning outcome and purchaser acceptance are informed by `wa-des-janitorial-24723` and `polk-janitorial-24-610`.

Exclude window cleaning, exterior cleaning, restrooms, clinical disinfection or sterilization, carpet and upholstery cleaning, standalone dry cleaning or vacuuming, motorized floor scrubbers, stripping, waxing, refinishing, and specialist restoration. The installed floor and ordinary operation of the building remain in the client system. A contract calling for those activities in addition to eligible damp mopping can use this PCR only for the separately evidenced damp-mopping service.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.general-cleaning-services |
| classification_refs | CPC 3.0 85330, narrower service subset |
| covered_products | Scheduled, separately identifiable manual damp mopping of established office and indoor common-area hard floors using reusable microfiber pads and diluted cleaning product |
| excluded_products | Exclusions in Section 1 and inseparable whole-building or bundled janitorial services |
| representative_product | Accepted routine damp mopping of one square metre of accessible, installed interior hard floor in one scheduled clean |
| production_route | Record eligible area and starting condition, make the documented dilution, manually damp mop, close corrective work, and account for equipment cleanup and pad care |
| market_state | Completed, accepted contracted service event |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Accepted routine manual damp-mopping service on installed interior hard floors |
| How much | 1 m2 of unique accepted floor area |
| How well | After drying, the full declared area meets the contract inspection criteria for visible soil, debris, streaks, cleaning film and standing water. Record acceptance and any closed defects. |
| How long or cycle | One declared scheduled clean through acceptance, with linked attributable cleanup and pad care. Record the event and actual interval or schedule separately. |
| reference_flow_link | `accepted_floor_clean` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted manual damp-mopping service for interior hard flooring |
| Reference flow property | Area `93a60a56-a3c8-19da-a746-0800200c9a66` |
| Reference unit group | Units of area `93a60a57-a3c8-18da-a746-0800200c9a66` |
| Reference unit | m2 |
| Required qualifiers | site and contract/task ID; unique zone and scheduled clean IDs and dates; qualifying floor material/finish and initial soil condition; accessible net area and measurement method; declared scope and frequency; actual mop/agent and dosing method; dry preparation and rework scope; purchaser acceptance criterion and evidence; pad care and wastewater destinations; material shared-burden drivers |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `net_accepted_area` | reference product | Area | m2 | Measure net accessible horizontal hard-floor area on the same zone plan or field survey used for work and acceptance. Deduct inaccessible, skipped, non-hard-floor and unaccepted area. Merge overlapping swaths and correction passes within each scheduled event. Distinct scheduled events may count a zone again only with their own acceptance. Divide covered quantities by the positive sum A of these accepted zone-event areas for the same collection period and scope. |
| `formulated_mass` | mop_product; care_detergent | Mass | kg | Record the supplied formulated product separately from dilution water and finished mixture. Use a measured net dose or measured dose volume times a formulation- and temperature-compatible supplier or measured density. Keep the distinction between product-to-water and product-to-final-mixture dose definitions. |
| `route_water` | mop_water; care_water; mop_effluent; care_effluent | Volume | L | Track each external fill or collected discharge once and preserve the receiving route. Record retained liquid and documented evaporation separately in the water check. Do not substitute supply volume for measured wastewater. |
| `pad_dry_mass` | microfiber_pad; retired_microfiber_pad | Mass | kg | Record dry pad input and retired textile on a documented dry basis. Retain pad model and service/use history so differing materials or lifetimes are visible. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Installed, intact, accessible hard floor suitable for routine damp mopping of ordinary soil, on a documented office or indoor common-area work order |
| starting_condition_role | Client-owned floor and pre-existing soil define the starting condition; the flooring is neither consumed nor delivered by the service |
| product_classification_scope | Narrower service within CPC 3.0 85330 |
| recursive_input_rule | When a subcontractor performs the same work, use the verified service bundle or its foreground decomposition once. Reconcile covered events and supporting inputs at the handoff. |
| upstream_dataset_requirement | Link the as-supplied formulation, tap water, pad and tool manufacture, attributable energy and transport, packaging and waste treatment to compatible datasets. Record supplier coverage and gaps. |
| disclosure | State the area and acceptance boundary, materials and soil, delivery schedule, client-supplied inputs, pad care route, waste destinations, and treatment of shared assets and mobilization. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `eligible_route` | service | Apply only to eligible floors and the separately evidenced scheduled manual damp-mop task. Include in-task manual loose-soil pickup, preparation, application, drying, corrections, equipment rinsing and pad care. Standalone dry tasks and all Section 1 exclusions remain separate. | `unsd-cpc-3-notes-2025`, `ny-ogs-floor-care-2021`, `polk-janitorial-24-610` |
| `contract_service` | service | Record the customer work order and acceptance. Ownership does not determine inclusion: account for resources consumed by this task even when the client supplies them. Separate ordinary office utilities, floor production and other building operations from attributable cleaning resources. | `wa-des-janitorial-24723`, `polk-janitorial-24-610` |
| `close_treatment` | mop; pad_care | Follow discarded solution, bucket rinse and pad-wash effluent to the documented receiving drain or collection and treatment route. Include applicable downstream treatment and keep any observed direct environmental release distinct. A treatment transfer is a waste exchange. Never infer sewer connection, complete removal or an elementary emission from a water fill. | `ny-ogs-floor-care-2021`, `eu-indoor-cleaning-2018` |
| `include_support` | mop; pad_care | Include task-attributable supply transport and contractor mobilization, durable assets, packaging and other foreground support when present. Keep actual utilities, material types, waste streams and evidenced releases separate. For external pad washing, use either a matching supplier process with declared coverage or a verified foreground breakdown. | `wa-des-janitorial-24723`, `polk-janitorial-24-610`, `eu-indoor-cleaning-2018` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `mop` | Scheduled manual damp mopping and inspection | required | Every covered service event | Record actual preparation, solution batches, mopping, drying, corrective work, bucket cleanup and acceptance | accepted_floor_clean |
| `pad_care` | Wash, rinse and dry reusable microfiber pads | required | Care linked to pads used by the covered service, including an attributable share of shared loads | Capture actual manual treatment or laundry resources and discharge, or link a substantiated purchased service | accepted_floor_clean |

Add separate rows when actual records show other foreground exchanges. Examples include a specific mop-frame assembly, bucket, dry-pickup tool, protective item, packaging material, vehicle fuel, energy carrier or an identified direct release. Name and measure each specific exchange, apply the recorded attribution, state its upstream coverage and tie it to the schedule or load. If pads are sent to external laundry, represent the measured supplier service or the constituent process exchanges once. Do not drop supplier gaps or treat optional paths as zero without records.

### Process: Scheduled manual damp mopping and inspection (`mop`)

#### Inputs

##### Product flows

###### Tap water (`mop_water`)

Meter or measure actual fresh water withdrawn for floor-solution batches, corrective floor rinse and bucket washing. Track these uses separately within the batch log.

- Selected flow: Tap water
- Flow property / unit: Volume / L
- Amount rule: Attributable amount per reference flow under the collection and calculation rules
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_mop`
- Sources: `ny-ogs-floor-care-2021`

###### Dilutable liquid hard-floor cleaner (`mop_product`)

Sum actual as-supplied doses of the identified floor-cleaner formulation and keep the label and recorded dispenser setting. Add a separate exchange if equipment washing uses a different formulation.

- Selected flow: Dilutable liquid hard-floor cleaner
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow under the collection and calculation rules
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_mop`
- Sources: `ny-ogs-floor-care-2021`, `eu-indoor-cleaning-2018`

###### Reusable flat microfiber mop pad (`microfiber_pad`)

Attribute dry pad manufacture or replacement from actual pad use and verified life by type. Internal return of a used or cleaned pad is a stock movement.

- Selected flow: Reusable flat microfiber mop pad
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow under the collection and calculation rules
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_pads`
- Sources: `ny-ogs-floor-care-2021`, `eu-indoor-cleaning-2018`

#### Outputs

##### Product flows

###### Accepted manual damp-mopping service for interior hard flooring (`accepted_floor_clean`)

Deliver one square metre of unique net floor area accepted for one scheduled clean.

- Selected flow: Accepted manual damp-mopping service for interior hard flooring
- Flow property / unit: Area / m2
- Amount rule: 1 m2
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_area`
- Sources: `wa-des-janitorial-24723`, `polk-janitorial-24-610`

##### Waste flows

###### Collected floor sweepings (`floor_sweepings`)

Record the net collected solid waste from integral manual dry preparation when it occurs, and its destination. Exclude waste from unrelated bins and any soil already included in effluent.

- Selected flow: Collected floor sweepings
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow under the collection and calculation rules
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_mop`
- Sources: `ny-ogs-floor-care-2021`

###### Spent hard-floor mopping liquor (`mop_effluent`)

Measure discarded wet-mopping liquid, including floor correction rinse and bucket rinse if they join the same recorded stream. Track separate receiving routes as distinct exchanges.

- Selected flow: Spent hard-floor mopping liquor
- Flow property / unit: Volume / L
- Amount rule: Attributable amount per reference flow under the collection and calculation rules
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_mop`
- Sources: `ny-ogs-floor-care-2021`

###### Discarded microfiber mop pad (`retired_microfiber_pad`)

Use dry material basis, retired-pad condition and documented destination. Attribute observed retirement by type and deployed share. Keep residual water or contamination separately evidenced if it changes disposal mass or route.

- Selected flow: Discarded microfiber mop pad
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow under the collection and calculation rules
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_pads`
- Sources: `ny-ogs-floor-care-2021`, `eu-indoor-cleaning-2018`

### Process: Reusable microfiber pad care (`pad_care`)

#### Inputs

##### Product flows

###### Tap water for pad washing (`care_water`)

Meter or measure wash and rinse fills per actual manual or machine load. Where pre-existing moisture stays on a used pad, account for it as an internal transfer.

- Selected flow: Tap water for pad washing
- Flow property / unit: Volume / L
- Amount rule: Attributable amount per reference flow under the collection and calculation rules
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_wash`
- Sources: `ny-ogs-floor-care-2021`

###### Liquid detergent for microfiber pad washing (`care_detergent`)

Measure actual as-supplied detergent per wash load when used. Use a distinct formulation-specific row when the recorded detergent differs from this flow.

- Selected flow: Liquid detergent for microfiber pad washing
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow under the collection and calculation rules
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_wash`
- Sources: `ny-ogs-floor-care-2021`, `eu-indoor-cleaning-2018`

###### Grid electricity (`care_electricity`)

Meter washer or dryer electricity for applicable equipment and cycles, including integral electric heat if already metered. Record an external heat carrier separately if used.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable amount per reference flow under the collection and calculation rules
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_wash`
- Sources: `eu-indoor-cleaning-2018`

###### Contract washing and drying of reusable microfiber pads (`laundry_service`)

Use accepted dry pad load sent for contracted washing and drying when this is the purchased exchange. Obtain the supplier's process coverage and allocate sharing by the evidenced load basis.

- Selected flow: Contract washing and drying of reusable microfiber pads
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow under the collection and calculation rules
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_wash`
- Sources: `eu-indoor-cleaning-2018`

#### Outputs

##### Waste flows

###### Spent microfiber mop-pad wash water (`care_effluent`)

Measure wash and rinse discharge when it is a foreground transfer and identify the real route and receiving treatment. A supplier model that already contains the transfer owns it.

- Selected flow: Spent microfiber mop-pad wash water
- Flow property / unit: Volume / L
- Amount rule: Attributable amount per reference flow under the collection and calculation rules
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_wash`
- Sources: `ny-ogs-floor-care-2021`, `eu-indoor-cleaning-2018`


## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `separate_jobs` | all processes | Subdivide using the work order, batch or meter first. Assign dedicated work and its actual corrective effort directly to the relevant task. Charge failed attempts ending in eventual acceptance once to that event. If a covered attempt never passes, keep its resources in the declared period for the same service stratum and record zero accepted area for it. Disclose such effort and keep unrelated tasks outside. A bundled bill alone gives no resource share. | `wa-des-janitorial-24723`, `polk-janitorial-24-610` |
| `shared_batches` | mop; pad_care | Use actual dispensed solution volume for common mop batches and documented dry pad load share for like items on the same wash settings. Use metered cycle splits for different settings or treatment intensities. For task-specific travel and durable equipment, use actual attributable trips, dedicated consumption or logged task-use share on a documented full trip or use-life basis. Record every co-user and the shared denominator. If no justified driver exists, retain an unresolved allocation gap. | `ny-ogs-floor-care-2021`, `eu-indoor-cleaning-2018` |
| `one_output` | accepted_floor_clean | The contract task delivers a single accepted cleaning service. Wastewater, sweepings and discarded pads are waste exchanges, with no assumed avoided-product or recycling credit. | `wa-des-janitorial-24723`, `ny-ogs-floor-care-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_area | mop | accepted_floor_clean | Survey, schedule, task and acceptance record | Site; surface and finish; initial soil; zone footprint; net exclusions; scheduled event key and date; inspection criterion and status; rework and release timestamps | Cross-check verified zone plans or field measurements with scheduled task log and purchaser sign-off or contract-recognized acceptance record | m2 | Each scheduled clean | Same explicit reporting window as the inventory, with identified linked care beyond the window | Eligible contract zones | per reference flow | Revision-controlled plan, traceable event and inspection, linked deficiency closure |
| cp_mop | mop | mop water, formulation, sweepings and mopping discharge | Meter, batch log and treatment records | Event and batch IDs; fresh water by use; actual product mass or volume and density; dosing convention; aliquots by task; waste quantities; hold-up; receiving route and service ID | Observe fills and doses or reconcile dispensing meters and product stock; weigh collected sweepings and measure each liquid transfer independently using a meter or verified vessel | L; kg | Each batch, collection or discharge | Same service events as cp_area, including attributable rework and cleanup | Contractor service site, including client-supplied utilities | per reference flow | Unit and meter checks, product label, dispenser log, treatment receipt or verified drain |
| cp_pads | mop | microfiber_pad; retired_microfiber_pad | Pad use and stock records | Pad type, dry mass, assignment and deployment counts; acquisition and retirement dates; retired dry mass; transfer destination; relevant tool-use logs | Inspect measured dry weights and tracking records for same-specification comparable pad cohorts from acquisition to retirement; capture asset use for other durable tools separately | kg; deployments | Each pad deployment and retirement, linked to stock records | Current service events and verified cohort history | Eligible task and documented pad pool | per reference flow | Stock reconciliation, observed deployment life, retirement and treatment records |
| cp_wash | pad_care | pad-care inputs and discharge | Wash load, utility, dose and discharge records, or supplier inventory | Load IDs; linked task and pad IDs; in-scope and total dry load; manual/machine route; settings; fresh fills; actual wash dose; electricity; discharge and treatment route; carryover moisture; missing supplier coverage | Weigh dry loads and track each cycle or soak; meter water and applicable electricity, measure doses and discharge, or verify a supplier inventory with the same boundary | kg; L; kWh | Each actual load | Same service-event attribution, including identified care completed outside the reporting window | Actual wash site or supplier and receiving treatment | per reference flow | Load ticket, cycle/meter record and supplier process coverage or drainage evidence |
| cp_support | mop | Other actual support exchanges | Delivery, trip, equipment and treatment records | Task and shared event IDs; actual product and provider coverage; packaging material and destination; total and attributable distance or carrier activity; asset model, attributable uses and verified life; native units | Inspect delivery, dispatch and equipment logs, verify existing supplier coverage, and assign each real exchange to its process | Native exchange unit | Each support event or verified shared split | Same service events and linked support | Real supplier, service site or receiver | per reference flow | Dispatch record, shared users, asset acquisition and retirement, and supplier boundary |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `unique_event_area` | accepted_floor_clean | A = sum of accepted unique net areas within each event, then across eligible events. Within an event, union overlapping footprints and link all correction passes to the original event. | cp_area | accepted m2 across declared events | `wa-des-janitorial-24723`, `polk-janitorial-24-610` |
| `dose_conversion` | mop_product; care_detergent | Prefer the weighed net as-supplied dose. Otherwise mass in kg equals dose in L times density in kg/L. Use dispenser logs and verify whether a stated dose ratio uses water or final mixture as its denominator. Multiply a verified dose per litre of water or per litre of finished solution by the corresponding actual volume. Check units and retain the observed dose verification. Treat fresh water separately. | cp_mop; cp_wash | kg as supplied per batch or wash load | `ny-ogs-floor-care-2021`, `eu-indoor-cleaning-2018` |
| `load_attribution` | care_water; care_detergent; care_electricity; laundry_service; care_effluent | For documented homogeneous shared loads use the load quantity times attributable dry pad mass divided by total dry load mass. For a purchased service valued per dry kg, use the attributable dry mass without reapplying that share. For unlike settings or wash burdens use subdivision or measured differential use. | cp_wash | attributable quantity by wash exchange | `eu-indoor-cleaning-2018`, `ny-ogs-floor-care-2021` |
| `pad_attribution` | microfiber_pad; retired_microfiber_pad | For each comparable pad cohort, multiply observed cohort dry input mass and observed retired dry mass separately by the study's eligible pad deployments divided by all verified lifetime deployments for that cohort. Use a same-model and same-duty verified completed cohort for a representative lifetime when required. Keep early loss and damaged pads in the observed denominator and stock balance. Disclose representativeness and uncertainty of an incomplete or unmatched cohort. | cp_pads | attributable dry mass of pad supply and retirement separately | `eu-indoor-cleaning-2018`, `ny-ogs-floor-care-2021` |
| `shared_mop_solution` | mop_water; mop_product; mop_effluent | For a shared batch of the same formulation and concentration, allocate common inputs and heel by the volume each task actually draws divided by the total volume drawn by all tasks. Directly assign separately identifiable rinse and discarded liquid. Attribute a batch that was mixed but never drawn to the intended tasks if documented; otherwise keep an allocation gap. Account for the purchased formulation once without repurchasing its contained constituents in the model. | cp_mop | attributable batch inputs and shared residual liquid | `ny-ogs-floor-care-2021`, `eu-indoor-cleaning-2018` |
| `service_normalization` | all inventory rows | For each exchange total the observed attributable quantities of covered events and linked support, then divide by A per reference flow. Keep units of each exchange. A = 0 means the period has no defined reference inventory. | cp_area; cp_mop; cp_pads; cp_wash; cp_support | quantity of each exchange per reference flow |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_service` | service | Cover a coherent declared operating period and floor/soil/service stratum. Document scheduled and accepted area, missed work, failed or corrective attempts and resource use, and link each included zone-event to the acceptance scheme. | Work order, floor plan, clean log and sign-off or contract-recognized record |
| `quality_water` | mop; pad_care | Check recorded fills, transfers, discharge, retained liquid and evidenced evaporation on a consistent water basis. Document the contribution of product water if needed for the check, soil pickup and uncertainty instead of forcing an equality. Keep dose and concentration evidence separate from liquid fate. Explain material differences. | Bucket/utility measurements, label or SDS, charge and discharge records, route confirmation |
| `quality_attribution` | mop; pad_care | Show direct assignments and reproducible physical shares using measured site, task or supplier records. Record actual periods and routes, excluded service strata, data gaps and proxies. The public procurement and training documents establish process and record logic but supply no reusable intensity values for this unit. | Batch and pad logs, wash sheets, dispatch records, supplier inventory and background metadata |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `check_eligibility` | service | Require separately identified manual damp-mop work and the declared qualifying surface and operating scope, an eligible positive accepted area, and complete scope qualifiers. Nominal contract area, visit count and a generic janitorial invoice are insufficient. | `unsd-cpc-3-notes-2025`, `wa-des-janitorial-24723`, `polk-janitorial-24-610` |
| `check_denominator` | accepted_floor_clean | Require one accepted zone-event area only once for every scheduled clean, independently of swaths, attempts or faults. Confirm that collection and allocation use the same site, event, acceptance and temporal bases. | `wa-des-janitorial-24723`, `polk-janitorial-24-610` |
| `check_dose_and_water` | mop; pad_care | Require traceable input/product and independent discharge quantities and route, reconcile water storage and carryover, and flag unresolved dosing, material balance or treatment gaps. Do not copy batch water to wastewater by assumption. | `ny-ogs-floor-care-2021`, `eu-indoor-cleaning-2018` |
| `check_reuse` | mop; pad_care | Check pad application and care links, recorded use life and actual allocations; avoid counting internal pad circulation as new purchases or duplicating bought laundry and internal burdens. Flag undocumented care or unattributed shared resources before study use. | `ny-ogs-floor-care-2021`, `eu-indoor-cleaning-2018` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Model separately evidenced routine custodial mopping in an office operations study |
| allowed_use | Match manual damp-mop route, accepted net area per scheduled clean, starting condition, actual scope and representative time/geography |
| excluded_use | Whole janitorial contracts, aggregate building use, other floor-care routes, clinical efficacy, antimicrobial, certification or environmental superiority claims |
| required_metadata | Required reference qualifiers, event and site coverage, background links, care/disposal route and allocation basis |
| required_quality_disclosure | Deduplicated acceptance coverage, actual product dosages and quantities, wash cycle and pad life, waste route, sources and all missing data or proxies |
| update_trigger | Change to floor/soil or operations mix, product/dosing, pad or laundry route, acceptance boundary, attribution, or receiving treatment |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc-3-notes-2025 | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 449](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=449) | Scope of general cleaning and neighboring services, including the separate window-cleaning subclass |
| wa-des-janitorial-24723 | standard | [Washington Department of Enterprise Services, awarded Contract 24723 for Janitorial Services, 2024, section 8 and Exhibit A, Category 1, item 1.5](https://apps.des.wa.gov/contracting/24723ContractAeonConstruction.pdf) | Evidence of procured damp-mopping task, quality and inspections, acceptance and correction |
| polk-janitorial-24-610 | standard | [Polk County, Bid 24-610 Janitorial Services, 2024, pp. 55–56 and 71–73](https://www.polkfl.gov/wp-content/uploads/2024/08/Bid-24-610-Bid-Package.pdf) | Microfiber option for damp mopping, task quality, scheduled work and deficiency inspection |
| ny-ogs-floor-care-2021 | handbook | [New York State Office of General Services, Floor Care and Maintenance Training Manual, 2021, sections 2-13 to 2-15 and 2-18 to 2-21](https://ogs.ny.gov/green-cleaning/floor-care-and-maintenance-training-manual) | Dilution, wet microfiber use, floor corrective rinse, pad wash and rinse, bucket cleanup |
| eu-indoor-cleaning-2018 | standard | [Commission Decision (EU) 2018/680, Annex criteria M2–M4 and O10](https://eur-lex.europa.eu/eli/dec/2018/680/oj) | Examples of documented dosing, reusable accessory records and laundry scope |
| jrc-ilcd-area | dataset | [European Commission JRC, ILCD area property](https://eplca.jrc.ec.europa.eu/EF-SDP/datasetdetail/flowproperty.xhtml?uuid=93a60a56-a3c8-19da-a746-0800200c9a66) and [units of area](https://eplca.jrc.ec.europa.eu/EF-node/datasetdetail/unitgroup.xhtml?uuid=93a60a57-a3c8-18da-a746-0800200c9a66) | Area property and m2 unit for the reference flow |
