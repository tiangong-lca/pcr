---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-recreation-and-amusement-services-n-e-c
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Managed public oceanfront beach visit

## 1. Scope and Applicability

The provider operates public recreational access to a designated, managed oceanfront bathing-beach segment during a declared open and staffed service window. The activity covers readiness, actual physical access to the usable beach, ordinary in-boundary visitor operations and attributable restoration to readiness. The guard coverage and restricted water areas are service conditions. An admitted person's eligible visit does not require entering the water. Other shoreline recreation and the operator's capacity to provide the declared bathing-beach conditions remain distinct.

The UN notes explicitly include recreation park and beach services in 96990. Seaside Heights Borough describes an actual managed oceanfront segment, protected swimming areas and seasonal lifeguard operation. Its access information offers day, week and season credentials and qualifying free access. Its Beach Operations page identifies on-beach waste receptacles. Public Works identifies Beachfront Maintenance separately from Boardwalk Maintenance, Building Maintenance, Sanitation/Recycling and other municipal functions. These sources establish what the operator offers. They do not provide measured admissions, operational allocations, equipment type or rates for the study. [unsd-cpc-recreation-beach, seaside-designated-beach, seaside-beach-access, seaside-beach-operations, seaside-public-works]

The method excludes standalone parking or transport, boardwalk-only recreation and amusement, food and retail, club or sport facility admission, instruction, guided events and independent reserve access or conservation. In-scope preparation and cleaning serve the same managed beach access during the matched period. Attribute real shared cleaning, access corridors and amenities only where they support that access. Independently procured manual litter collection remains a supplier input with its own accepted area and custody terms, as in the library's Manual litter collection on visitor beaches method where applicable. Beach nourishment, dune works, remediation and storm reconstruction remain separate unless a documented operational component demonstrably supplies the covered access function. [unsd-cpc-recreation-beach, seaside-public-works, pef-physical-allocation]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-recreation-and-amusement-services-n-e-c |
| classification_refs | CPC 3.0 96990 Other recreation and amusement services n.e.c., narrower candidate scope |
| covered_products | Managed public recreation access to one designated oceanfront bathing-beach segment during a qualified open, staffed service window |
| excluded_products | Only boardwalk/shopping, independent parking and transport, nature reserve and conservation, amusement park, sports facility access or lessons, unstaffed and unmanaged beach access |
| representative_product | One actual qualified visitor access on one identified date within the declared local service window |
| production_route | Prepare designated zone, manage actual entry and public use, provide documented operating amenities and guard duty, collect and transfer residuals |
| market_state | Verified eligible access to the usable operated segment, with admission and service conditions recorded |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide actual eligible admission to the designated and managed usable oceanfront beach zone and its declared staffed recreational access conditions |
| How much | One delivered visit by one qualified admitted person per declared local visit-day window in that segment |
| How well | Require actual physical access, usable declared service segment and operation within the guard and access conditions. Verify direction, eligibility, segment and duplicates. Paid and free eligible visitors are counted on the same physical basis. |
| How long or cycle | An individual visit runs from first qualifying actual entry through departure within the declared local visit-day window. Same-window re-entry is part of that visit. Readiness, scoped guard duties, daily cleanup and residual handoff align to the matched operating period with traceable interim stocks. |
| reference_flow_link | qualified_beach_visit |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered managed public oceanfront beach visit |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Operator and mapped beach segment, recorded local visit-day window, direction and deduplication method, actual paid and free access coverage, guard and water access conditions, weather and closure status, opening and readiness periods, shared asset and amenity boundaries, water waste and recipient conditions, visit-count and inventory uncertainty |

Count the first eligible physical access in a declared local date-based visit window and segment once per person. An individual present when the guarded service starts qualifies only if the operator verifies their actual in-segment presence and recognizes their eligible access in that window. A person with an eligible seasonal or multiday credential can contribute in different qualified windows only where actual access is verified. A day credential sold or validated solely by payment, a free entitlement, a scan without directional support, a rejected entry, an employee passage, and presence only on the boardwalk do not qualify. Include actual eligible free admissions with audited coverage. Count returns in the same window once even across entrances. Reconcile observed entries and exits with denied or reversed direction, sampling or an auditable non-identifying matching method, including counter-only biases. Close the count using actual operating records. Keep unmatched or absent visitor coverage explicit rather than assigning generic attendance from pass sales.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_actual_beach_visits | qualified_beach_visit | Number of items | item | Reconcile each eligible person with a local visit-day and operated segment, using actual attendance evidence after deduplication. Recorded guard, open/closed and restricted use conditions qualify the count. |
| track_utility_branches | gate_grid, guard_radio_grid, amenity_grid, amenity_mains_water, amenity_sewer_wastewater | Energy or volume as listed | kWh or m3 as listed | Use same-period nonoverlapping measures, including actual potable water and sewer or verified alternate outlet. Use served fixtures and actual operation to distinguish beach access, boardwalk and municipal services. |
| track_assets_and_badges | access_kiosk_asset, guard_radio_asset, beach_bin_asset, paper_access_wristband | Number of items or mass as listed | item or kg as listed | Distinguish actual durable asset duty shares from issued expendable tags. Record actual stock, material and quality and outcomes without equating supplies issued to visits. |
| track_cleaning_activity | groomer_diesel, outsourced_manual_litter_service | Volume or area as listed | L or m2 as listed | Use actual fuel and task duty or a verified linked service on an accepted cleaned-area basis. Keep separately purchased and own-operation coverage disjoint. |
| track_material_stock_and_residuals | amenity_cleaner, bin_liner, mixed_beach_waste, separated_pet_beach_waste, contracted_waste_transport | Mass or freight transport performance as listed | kg or tkm as listed | Reconcile actual supplied, held, moved and treated quantities on the documented wet/tare and recipient basis. Count transport separately only on the matched supplier boundary. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Existing managed coastal recreational segment with mapped gates, access routes, actual planned service windows and defined operations authority |
| starting_condition_role | Beach and public facilities support the delivered service. Their attributable preparation, daily operating burden and verified lifecycle portion are included under the declared scope. |
| product_classification_scope | Public managed recreational visit to one designated staffed oceanfront bathing-beach segment |
| recursive_input_rule | Link actual management, lifeguard, access and amenity supplies, cleaning and actual disposal or recovery at the responsible custody and provider boundary once. |
| upstream_dataset_requirement | Match local utility source and region, actual service and provision, asset life, fuel/feedstock, waste transfer or treatment and source-based limitations. |
| disclosure | Declare operating and staffing windows, restrictions, mapped segments and surrounding shared users, visit verification evidence and quality, assets and utility scope, waste fate and unresolved activities. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_staffed_access | open_and_admit, qualified_beach_visit, maintain_guarded_zone | Identify actual staffed period for the declared usable managed zone and evidence real access. Distinguish valid credentials from use and actual free entry. An operator-wide suspension of ordinary bathing access or no guard service lies outside the declared staffed route. Restricted subareas qualify only if an independently usable equivalent segment and matched conditions are declared. | unsd-cpc-recreation-beach, seaside-designated-beach, seaside-beach-access |
| boundary_operator_readiness | open_and_admit, maintain_guarded_zone | Include actual pre-opening preparation and ordinary attributable post-use resetting even outside public entry hours. Separate standalone repairs, erosion or habitat works, independent lifeguard contracts for other zones, parking and adjacent services. Measure common support only once at actual operational boundaries. | seaside-designated-beach, seaside-public-works, pef-physical-allocation |
| boundary_shared_amenities | serve_beach_amenities, amenity_grid, amenity_mains_water, amenity_sewer_wastewater | Use actual operator-supplied and documented attributable stations, toilets, showers or powered beach-access facilities when present. Distinguish the designated service from boardwalk guest, stores and other users. Divide pools by actual benefit or disjoint meters, retaining unassigned scope. | seaside-public-works, seaside-designated-beach, pef-physical-allocation |
| boundary_residual_and_sanitation | collect_and_transfer, groomer_diesel, outsourced_manual_litter_service, mixed_beach_waste, contracted_waste_transport | Track actual service-specific litter collection and ordinary readying, identified waste streams and the physical trading and receiving boundary. Split boardwalk and townwide sanitation, natural coastal material and independent engineering/incident work. A separately supplied hand-collection service and downstream waste transfer/treatment are distinct activities. Remove overlap in packages and direct resources. | seaside-beach-operations, seaside-public-works, pef-physical-allocation |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `open_and_admit` | Open, admit and verify actual managed beach visits | required | Operate the declared staffed visit window and record actual eligible and distinct physical access. Include actual site readiness and access management. | reference public access and visitor management | per reference flow |
| `maintain_guarded_zone` | Operate protected recreation support and maintain the actual beach | required | Record actual guard/recreation support and assigned pre-opening, ordinary cleaning or restoration duty. Subdivide contractor and municipal operations. | staffed operating conditions and maintenance | per reference flow |
| `serve_beach_amenities` | Supply identifiable beach visitor amenities | conditional | Include actually serving amenities with verified coverage of other shared and dedicated users. Match utility and sanitation boundaries. | amenities and utility attribution | per reference flow |
| `collect_and_transfer` | Collect, separate and transfer ordinary beach residuals | required | Track actual designated ordinary residuals and receiving routes or carry documented stock forward. Separate other city operation and later treatment. | waste and material routing | per reference flow |

The cards specify representative exchanges. Include each exchange when its stated conditions occur. Verify its actual supplier or recipient.

### Process: Open, admit and verify actual managed beach visits (`open_and_admit`)

#### Inputs

##### Product flows

###### Delivered grid electricity for managed beach access equipment (`gate_grid`)

Meter actual gate lighting, scanning or cashier equipment if used, including relevant powered preparation. Subdivide neighboring boardwalk activities and attached public lighting. Exclude already included bundled service power.

- Selected flow: Delivered grid electricity for managed beach access equipment
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_gate_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_gate_power`
- Sources: `seaside-beach-access`

###### Paper wristband issued for managed beach access (`paper_access_wristband`)

Use when actual purchasing and issue material identify a paper wristband. Record actual issued net stock and rejects. Keep longer validity and free eligibility independent of physical issue or visitor count. Other material tags require the actual corresponding exchange.

- Selected flow: Paper wristband issued for managed beach access
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_bands.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_bands`
- Sources: `seaside-beach-access`

###### Portable admission kiosk used for managed beach access (`access_kiosk_asset`)

Assign the actual identified kiosk on a supported lifetime duty basis including used readiness. Do not assume capital item type, duration, configuration, component masses or coverage from the access policy.

- Selected flow: Portable admission kiosk used for managed beach access
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_kiosk.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_kiosk`
- Sources: `seaside-beach-access`; `pef-physical-allocation`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

###### Delivered managed public oceanfront beach visit (`qualified_beach_visit`)

One verified eligible person accessing the declared usable managed beach in a defined local date/window. Reconciliation includes real free admissions and same-window duplicate correction. Confirm actual guarded operation and scope condition.

- Selected flow: Delivered managed public oceanfront beach visit
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_visits`
- Sources: `unsd-cpc-recreation-beach`; `seaside-beach-access`; `seaside-designated-beach`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Operate protected recreation support and maintain the actual beach (`maintain_guarded_zone`)

#### Inputs

##### Product flows

###### Delivered grid electricity for lifeguard radio charging (`guard_radio_grid`)

Use actual disjoint radio charger energy when independently recorded. Include measured charging supporting the declared service across occupied and idle periods and isolate shared site power. Record mode/other vehicle or renewable charging if applicable and material.

- Selected flow: Delivered grid electricity for lifeguard radio charging
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_radio_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_radio_power`
- Sources: `seaside-designated-beach`

###### Portable lifeguard radio used in the managed beach zone (`guard_radio_asset`)

Use identified radios, batteries and original equipment boundary with measured comparable active support or validated availability over life. Record actual reuse and retirement outside already supplied assembly or contracts.

- Selected flow: Portable lifeguard radio used in the managed beach zone
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_radio_asset.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_radio_asset`
- Sources: `seaside-designated-beach`; `pef-physical-allocation`

###### Diesel supplied for documented beach grooming activity (`groomer_diesel`)

Use for actual diesel-fuelled equipment and attributable work only. Retain fuel receipts and task-specific engine duty, distinct vehicular mobilisation and actual other uses. Add actual applicable on-site combustion exchanges consistently with upstream diesel coverage. Other fuels or electricity use actual separate flows.

- Selected flow: Diesel supplied for documented beach grooming activity
- Flow property / unit: Volume / L
- Amount rule: Attributable quantity per reference flow from cp_groomer.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_groomer`
- Sources: `seaside-public-works`

###### Contracted manual surface litter collection on the designated beach (`outsourced_manual_litter_service`)

Use when an independently contracted service actually supplies accepted eligible cleaned area. Link matched scope ending at actual custody handoff. Exclude contractor's labour-related supplies and fuel already included. Identify downstream treatment responsibility separately.

- Selected flow: Contracted manual surface litter collection on the designated beach
- Flow property / unit: Area / m2
- Amount rule: Attributable quantity per reference flow from cp_manual_clean.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_manual_clean`
- Sources: `seaside-beach-operations`; `seaside-public-works`; `pef-physical-allocation`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Supply identifiable beach visitor amenities (`serve_beach_amenities`)

#### Inputs

##### Product flows

###### Delivered grid electricity for beach visitor amenity provision (`amenity_grid`)

Use actual provided fixtures or service rooms only. Meter lighting, mechanical plant or actual electrically heated water when used within this branch. Other utility carriers are separate. No extra allowance if the same fixtures appear in gate or boardwalk accounts.

- Selected flow: Delivered grid electricity for beach visitor amenity provision
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_amenity_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_amenity_power`
- Sources: `seaside-public-works`; `pef-physical-allocation`

###### Mains water supplied to beach visitor amenity fixtures (`amenity_mains_water`)

Measure net delivered potable supply serving actual beach showers, washrooms or cleaning where present. Separate non-potable sources, irrigation, retention and other users. Beach seawater is not assumed as supplied utility.

- Selected flow: Mains water supplied to beach visitor amenity fixtures
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from cp_water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water`
- Sources: `seaside-public-works`; `pef-physical-allocation`

###### Multi-surface cleaning detergent supplied for beach visitor amenities (`amenity_cleaner`)

Use only actual packaged detergent stock and application scope with verified net product mass. Record active formulation/dilution where needed and count dilution water once. Verify distinct surface or cleaning provider activity.

- Selected flow: Multi-surface cleaning detergent supplied for beach visitor amenities
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_detergent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_detergent`
- Sources: `seaside-public-works`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

###### Wastewater from visitor beach amenities transferred to sanitary sewer (`amenity_sewer_wastewater`)

Only actual wastewater transferred to the documented sewer/operator. Separate measured non-sewer drainage, evapotranspiration, reused water or tank stock and add distinctly identified true direct releases only if confirmed and material.

- Selected flow: Wastewater from visitor beach amenities transferred to sanitary sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from cp_sewer.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_sewer`
- Sources: `seaside-public-works`; `pef-physical-allocation`

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Collect, separate and transfer ordinary beach residuals (`collect_and_transfer`)

#### Inputs

##### Product flows

###### Durable litter receptacle serving the public beach (`beach_bin_asset`)

Apply actual identifiable container and use/life share for the beach. Record shared collection zones, actual replacements and treatment or reuse. Keep separate liner material and treatment boundaries distinct.

- Selected flow: Durable litter receptacle serving the public beach
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_bin.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_bin`
- Sources: `seaside-beach-operations`; `pef-physical-allocation`

###### Polyethylene liner used in beach litter collection (`bin_liner`)

Use only identified liner composition and net actually consumed stock and tare. Distinguish one-off disposal from reusable container operations. Do not duplicate contractor-supplied liners.

- Selected flow: Polyethylene liner used in beach litter collection
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_liner.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_liner`
- Sources: `seaside-beach-operations`

###### Contracted truck freight transport for attributable beach waste (`contracted_waste_transport`)

Use when the physically linked external transport is separate from already supplied waste collection or treatment and supplier unit matches tonne-km. Record actual beach payload and travel including scoped return where applied. If weighed payload and distance are unavailable, leave the activity unresolved or adopt a verified compatible basis.

- Selected flow: Contracted truck freight transport for attributable beach waste
- Flow property / unit: Freight transport performance / tkm
- Amount rule: Attributable quantity per reference flow from cp_waste_transport.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste_transport`
- Sources: `seaside-public-works`; `pef-physical-allocation`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

###### Mixed municipal solid waste collected from the managed beach (`mixed_beach_waste`)

Use net measured mixed beach-origin collection under declared wet/dry basis and evidenced actual recipient. Segregate boardwalk or townwide portions and document entrained water, sand or natural debris. Assign collection responsibility without inferring waste origin or virgin material supply.

- Selected flow: Mixed municipal solid waste collected from the managed beach
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_mixed_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mixed_waste`
- Sources: `seaside-beach-operations`; `seaside-public-works`

###### Separately collected PET bottle waste from the public beach (`separated_pet_beach_waste`)

Apply only to actual verified PET bottle stream and separated receipt. Keep caps, unsegregated material and other waste classes distinct if actually separated. If recombined into the mixed stream at handoff, model one physical outbound stream.

- Selected flow: Separately collected PET bottle waste from the public beach
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_pet_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pet_waste`
- Sources: `seaside-beach-operations`; `seaside-public-works`

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

## 7. Allocation and Multifunctionality

| rule_id | Applies to | Rule | Evidence | source_ids |
| --- | --- | --- | --- | --- |
| subdivide_operator_and_neighbors | open_and_admit, maintain_guarded_zone, serve_beach_amenities, collect_and_transfer | Directly assign actual beach-access work before splitting common tasks. Subdivide by affected segment, receiver, compound/vehicle task, fixture and contract. Keep non-beach operating units and ticketed or independent products separate from actual beach access. Document what the operator holds and what service was actually purchased. | Actual municipal unit functions plus named meters, contract, operating log and scope reconciliation | seaside-public-works, seaside-designated-beach, pef-physical-allocation |
| allocate_power_water_amenities | gate_grid, guard_radio_grid, amenity_grid, amenity_mains_water, amenity_sewer_wastewater | Use disjoint metered draw or service-zone use first. Allocate common remainder with physically validated demand under a homogeneous fixture and time/mode. Examples include actual metered fixture volume, lamp-zone duty or documented climate/occupancy driver with established causal relation. Include boardwalk and other beneficiaries in the full compatible positive denominator. Leave unsupported remainders unresolved. | Verified disjoint physical totals, matched fixtures or service zones, actual user groups, measured loads and resource balance | seaside-public-works, pef-physical-allocation |
| allocate_cleaning_and_materials | groomer_diesel, outsourced_manual_litter_service, amenity_cleaner, bin_liner, mixed_beach_waste, separated_pet_beach_waste, contracted_waste_transport | Physically partition fleet energy and materials from the rest of the municipality by verified task, work/collection zone, payload or measured duty as applicable. Separate purchased accepted handwork, power-driven site work and independent sanitation. Only the physically received actual waste stream and one linked treatment pathway belong under the declared handoff. Record incidental natural material when separated. | Fleet tasks/receipts, service-area acceptance and boundary, verified waste source zone, actual mass/transport/receiving records | seaside-beach-operations, seaside-public-works, pef-physical-allocation |
| allocate_durable_items | access_kiosk_asset, guard_radio_asset, beach_bin_asset | Assign durable items on actual eligible duty divided by positive whole-life use on an equivalent supported basis, with usual required readiness where measured. Match all-function use and avoid lifetime or component double-counting. Use actual operational life and demonstrated retirements rather than one year's visits or declared maximum service. | Asset register, evidence of verified life and actual supported duties, coverage of retirement and maintenance | seaside-designated-beach, seaside-public-works, pef-physical-allocation |
| align_day_and_failed_access | open_and_admit, maintain_guarded_zone, qualified_beach_visit, collect_and_transfer | Include actual linked preparation and common open-period service for the quantified visitor cohort, including normal cleaning and rejected entry or failed work. Keep dedicated suspended periods with zero service separate unless the work demonstrably served a subsequent covered period. Retain incomplete or delayed handoffs without assigning unconfirmed new waste exchanges. | Actual admissions, guard and closure logs, readiness/time linkage and residual/held stock evidence | seaside-designated-beach, seaside-beach-access, pef-physical-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Match actual beach segment, local visit-day windows, operated visitor conditions and closed resources to a common reporting cohort. Retain proof of physical coverage by gates and time periods and reconcile simultaneous boardwalk and other facilities. Record inactivity, actual supported zero and missing measurements separately. Align water and waste amounts using the actual operator/provider interfaces.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_gate_power` | `open_and_admit` | Delivered grid electricity for managed beach access equipment | Entrance/booth circuit records | Meter and circuits, actual day/window, device scope, recorded kWh, connected non-beach loads | Use disjoint gate activity and necessary readiness. Use compatible device/load-time records only if matched to the observed total when splitting shared circuits. | kWh | Per operated window or meter period | Preparation and open service to routine reset | Beach-side equipment or scoped access facilities | per reference flow | Calibrated meter and disjoint power scope |
| `cp_bands` | `open_and_admit` | Paper wristband issued for managed beach access | Issue and stock record | Actual material and issue/return/reject count, tare or net dry weight and seasonal validity role | Reconcile shifted stock, distinct material and actual consumed quantity. Do not estimate visits from records of issue or charging. | kg | Per issue or reconciliation period | Actual support across matched admission windows | Designated admission stock, including portable terminal holders | per reference flow | Check supplier material, matched count/weight and inventory |
| `cp_kiosk` | `open_and_admit` | Portable admission kiosk used for managed beach access | Asset and service-window record | Identified kiosk, asset boundary, placement, life evidence, served hours/period and other users | Link actual device readiness and operating use to physically matching full life duty. Verify same support structure and actual replacement by actual asset ID. | item | By season or related reported duty | Actual management period and full comparably measured asset life | Actual supplied kiosk or comparable documented active station | per reference flow | Asset records, purpose allocation and life/retirement evidence |
| `cp_visits` | `open_and_admit` | Delivered managed public oceanfront beach visit | Directional entry and scoped service record | Segment, date/window, closures, guard condition, credential/free cohort, identity-safe first/return direction and safeguards | Reconcile all active gates and actual observed people, including paid, free, re-entry and staff. Test error across entrance directions, days and event conditions against independent site or approved trace. Use aggregate evidence without publishing personal identifiers. | item | By occupied window and close of each counted operating period | Actual staffed usable windows in matched eligible visits | Mapped touchpoints and operated beach zone | per reference flow | Coverage of free/paid and corrected re-entry and reversed directions, with staff and closures verified |
| `cp_radio_power` | `maintain_guarded_zone` | Delivered grid electricity for lifeguard radio charging | Actual guard device electricity log | Chargers, measured kWh, radio charging window, non-beach shares and connected device list | Meter actual authorized charging support and distinguish from common access/station electricity. Use documented operational portions and carrier. | kWh | By charger meter interval and service shift | Eligible season or active routine support | Disjoint guard service charger bank and linked duties | per reference flow | Calibration and real operation sources with no duplicate facility power |
| `cp_radio_asset` | `maintain_guarded_zone` | Portable lifeguard radio used in the managed beach zone | Portable radio duty and life log | Asset and battery/charger supply coverage, duty hours or comparable days and all users, dates and condition | Document use and actual matched equipment technical life. Account standby with evidence and treat separately supplied battery replacement or actual retirement exactly once. | item | Per use block or replacement action | Real seasonal and shared duty throughout useful life | Operated portable guard equipment | per reference flow | Asset ID, life and component or worn/unworn scope evidence |
| `cp_groomer` | `maintain_guarded_zone` | Diesel supplied for documented beach grooming activity | Fuel and beach tasks fleet ledger | Fuel issued/burned, equipment ID, beach work geometry, mode, fuel use and other fleet operation | Use fuel at verified work duty and route. Reconcile refills and physical stock and separately record own-site combustion on matched activity basis. Check shared equipment and mass/volume conversion when needed. | L | Per task/shift with fuel and fleet reconciliation | Served beach maintenance window and actual deadhead support | Assigned vehicle fuel and service task | per reference flow | Matched duties, fuel slip/stock and district or citywide split |
| `cp_manual_clean` | `maintain_guarded_zone` | Contracted manual surface litter collection on the designated beach | Contracted accepted worked area record | Actual sector geometry and coverage, acceptance, pickup and custody boundaries, supplied contractor activity and recipients | Use only accepted distinct footprint where purchased, scope matches task and material handoff. Deduct unworked and overlapping segments, observe recorded stock effects. | m2 | Per contracted service event and signed handoff | Actually worked mapped time and defined support | Designated portion independent of boardwalk/sanitation tasks | per reference flow | Accepted geometry and actual supply scope with no re-counted downstream transport or inputs |
| `cp_amenity_power` | `serve_beach_amenities` | Delivered grid electricity for beach visitor amenity provision | Amenity submeter and shared room ledger | Meter class, disjoint kWh, served fixtures/areas, duration using beach/boardwalk, energy provision scope | Measure actual fixtures by branch. Subdivide other rooms/users. Document physically valid site load/time driver and short openings or extensive proportional uncertainty. | kWh | Per operating session and meter interval | Actual operation and required ready or clean use | Dedicated and shared attraction amenities | per reference flow | Meter and complete shared users, carrier type and supply scope |
| `cp_water` | `serve_beach_amenities` | Mains water supplied to beach visitor amenity fixtures | Potable source and net use log | Supply type, meter, m3 and time served, fixture allocation and internal capture or storage | Use measured actual net supply and separately actual external supplements. Split fixture zones and qualify distinct uses with measure or verified volume basis. | m3 | By metered supply interval | Opened facility duty and related cleaning through close | Real beach amenity utility source region | per reference flow | Meter/source and withdrawal/residual reconciliation |
| `cp_detergent` | `serve_beach_amenities` | Multi-surface cleaning detergent supplied for beach visitor amenities | Product stock and application log | Confirmed composition, purchase and net issued mass, mixing scope and cleaning zone | Reconcile actual container and product mass and used stock over window. Retain arrived or returned material and supplier overlap. Count dilution water separately once. | kg | Each issue or batch | Beach facilities and real attributed hygiene tasks | Actual operator or documented third-party duty | per reference flow | Verified formulation, mass basis and designated facility use |
| `cp_sewer` | `serve_beach_amenities` | Wastewater from visitor beach amenities transferred to sanitary sewer | Wastewater volume and recipient log | Outlet map, drains volume, retention/reuse, destination and effluent basis | Check actual outlet, material flow route plus linked treatment. Reconcile independently with water balance without automatically setting sewer amount equal to supply. | m3 | Per outlet measurement or receiving period | Within matched water-use/delayed transfer | Actual sewer receiving interface and separated drainage | per reference flow | Receiving municipality or treatment evidence and actual outlet amount |
| `cp_bin` | `collect_and_transfer` | Durable litter receptacle serving the public beach | Receptacle asset ledger with service-user scopes | Actual unit ID/material, deployment dates, maintenance/replacement, scope and life | Record actual container and supported use life. Subdivide shared paths or use logged serviced locations and interval. Check vendor repair and final fate boundaries. | item | Per season/device replacement or movement | Affected beaches and entire comparable operating life | Actual beach-side waste receptacle | per reference flow | Actual deployment and measured counts/share and life scope |
| `cp_liner` | `collect_and_transfer` | Polyethylene liner used in beach litter collection | Stock issue and pickup log | Verified material, issued mass/count, unit tare, unused/returned stock and allocated collection scope | Use net actual issue after checking remaining and split mixed purpose collections. Document if material remained in outgoing waste mass and if included in purchased services. | kg | Each restocking or collection interval | Declared operated beach and supported collection | Accessible beach bins and attributable manual effort | per reference flow | Stock balance, material and no dual accounting of same bag |
| `cp_mixed_waste` | `collect_and_transfer` | Mixed municipal solid waste collected from the managed beach | Weigh and transfer record by receiving stream | Zone of collection, gross and tare, actual wetness and foreign matter, stock, recipient and fate | Reconcile mixed but attributable container or site rows. Separate boardwalk and independently supported municipal activity. Reject assumed disposal or composition without evidence. | kg | Per collected stream or actual receiving event | From served window through known transfer or next stock period | Mapped collection responsibility and verified receiver | per reference flow | Witnessed or documented receiving weights and catch identity uncertainty |
| `cp_pet_waste` | `collect_and_transfer` | Separately collected PET bottle waste from the public beach | Segregated PET material and acceptance record | Verified polymer/device type, weighed net mass, stock mix, actual distinct receiving stream | Reconcile separation, receipt and eventual actual processing plans. Use mixed stream instead if combination later established before the transfer boundary. | kg | Per separate material transfer | Initial use and operated collection up to separate receipt | Actual designated beach collection and receiver scope | per reference flow | Verified material identity and documented collection and recovery process |
| `cp_waste_transport` | `collect_and_transfer` | Contracted truck freight transport for attributable beach waste | Freight duty and material custody record | Provider unit, route, actual tonnes by leg, empty return convention and same/different treatment scope | Multiply verified carried eligible mass by matched driven distance when provider uses same tkm basis. Document pooled loads and route. No separate vehicle fuel already included. | tkm | Per verified transport leg and closeout | Receipt at beach to actual treatment, with holding if any | Verified logistics service outside bundled disposal | per reference flow | Weigh ticket, route and external treatment and duplication check |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| compute_eligible_visits | qualified_beach_visit | N is the distinct eligible person-segment-date visit-day count in the reconciled staffed operating cohort. For a census retain deduplicated validated counts. If estimates are required, use a documented sampling design with observed qualifying entries, actual all-gate temporal/credential coverage and direction, rejection and same-window re-entry corrections. Report the estimated denominator and uncertainty without equating sold passes to visits. Require N greater than zero and hold the result if coverage cannot support it. | Directed entry/exit tally or verified visit channel, staff and closure schedule, eligibility and capacity, re-entry and sampling validation | Positive actual visitor-day count or qualified estimate for a matched boundary | unsd-cpc-recreation-beach, seaside-beach-access, seaside-designated-beach |
| normalize_eligible_visits | all inventory rows | Divide each closed-period directly attributable and resolved shared exchange by N. Include operating/readiness and reset quantities attributable to the same service period. Separate unsupported, excluded and pending activity. If no valid visits occurred, report actual activity without a per-visit result. Transfer documented actual work to another cohort only when it demonstrably supports that cohort and has no duplicated resource assignment. | Visitor denominator, measured direct and allocated quantities, scope coverage and closure | Actual material exchange amounts per managed visit | pef-physical-allocation |
| reconcile_energy_water | gate_grid, guard_radio_grid, amenity_grid, amenity_mains_water, amenity_sewer_wastewater | Subtract independent and directly attributed amounts from measured totals on compatible windows. Multiply the common physical remainder by eligible demand divided by positive total physically applicable demand. Reconcile actual water supply plus opening stock with actual sewage, direct drainage, reuse destination, other measured losses and closing stock. Internal reuse moves between stages and does not provide a new supply. Do not force unmeasured balances into a discharge category. | Electricity and water quantities, facility scope and eligible share covering all users, actual sewer/other receiving evidence | Net uniquely attributable resource and actual residual quantities | seaside-public-works, pef-physical-allocation |
| reconcile_litter_and_logistics | groomer_diesel, outsourced_manual_litter_service, paper_access_wristband, amenity_cleaner, bin_liner, mixed_beach_waste, separated_pet_beach_waste, contracted_waste_transport | Reconcile actual supplies, use and transfers against stocks. Beach waste received or collected plus opening stock equals net delivered transfer plus closing stock and documented separation changes on consistent moisture basis, with imbalance reported. Track only tared actual receiving and transport quantities. Separate offsite handling, PET from mixed streams at actual interface, and distinguish incidental entrained natural materials/sand. Use fuel directly tied to actual beach work and account once for in-scope own equipment combustion. For separate freight on compatible basis, sum actual measured beach tonnes times distance per covered leg with supported empty-return treatment. | Weights, actual work and timing, observed task fuel, actual bay or receptacle separation and measured route, received custody plus stored balance | Actual attributed materials and residues with duplicate-free disposal and transport quantity | seaside-beach-operations, seaside-public-works, pef-physical-allocation |
| calculate_durable_item_share | access_kiosk_asset, guard_radio_asset, beach_bin_asset | For each actually installed or provided asset multiply its unit inventory by the actual eligible same-basis duty divided by a supported positive total lifetime duty covering all uses. Use only verified functioning duty or physically supported availability for the equivalent capacity. Preserve owned versus separately supplied models and retirement/reuse pathways. | Asset ID and configuration, service duty or equivalent life measure, repairs and actual final route | Attributable asset item share prior to N normalization | seaside-designated-beach, seaside-public-works, pef-physical-allocation |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_access | actual visit-day denominator | Require actual zone check, operative guard/open conditions, dates and mapped entry coverage, with heterogeneous gate documentation tested against observed eligibility, re-entry and free admissions. Keep individual entry records in authorized local sources. | Directional and closure records, verified presence, count controls and audits, observational uncertainty |
| quality_operator_and_services | operator and beneficiary duties | Identify who provides beachfront, boardwalk, amenity, fleet and waste roles. Document any mismatched duty windows, independent paid providers and exact overlap. Verify service restrictions and seasonal comparisons. | Work responsibilities, contracts, actual usage and site-duty plan, guard and weather/service changes |
| quality_material_and_recipient | utility inputs, waste and infrastructure | Track actual electrical and fuel scope, supplied water, cleaner and tag materials, actual waste stocks and custody and device life. Clarify mixed wet waste, uncertain origins, recycling and flow identities. Supported zeros differ from missing balances. | Site and supplier measurements, treatment documentation, actual material stocks and calibration |
| quality_representativeness | result conditions | Report operating interval, closed/suspended scope, work provided before and after visiting, actual included activities, measured shared users and sensitivity to alternate coverage/count assumptions. | Logs, weather record, path map, guarded operation and distributed volume, incompatible strata note |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_visit_gate | open_and_admit, maintain_guarded_zone, qualified_beach_visit | Verify participant actually received access to the nominated usable zone during a qualifying staffed operation. Keep paid and verified free arrivals, eliminate repeated returns and staff or transit, and require actual operating evidence for restrictions. Credentials, aggregate sales, uncorrected access devices and boardwalk-wide counts do not establish N. | seaside-beach-access, seaside-designated-beach, unsd-cpc-recreation-beach |
| verify_disjoint_activities | open_and_admit, maintain_guarded_zone, serve_beach_amenities, collect_and_transfer | Verify same-period resource coverage and all served parties despite mixed municipal responsibilities. Check operator/procurement/life overlaps and any linked manual cleaning, fuel and fleet work. Keep ordinary opening support and separate works or public services distinct. | seaside-public-works, seaside-beach-operations, pef-physical-allocation |
| verify_received_destinations | amenity_sewer_wastewater, mixed_beach_waste, separated_pet_beach_waste, contracted_waste_transport | Verify actual receiving facilities and measured disjoint transfers, reconcile water and retained stocks, route or classify each real mixed or separated stream once. Avoid duplicate transport or treatment at municipal/supplier interfaces, unsupported discharge and automatic avoided waste or recycling credits. | seaside-beach-operations, seaside-public-works, pef-physical-allocation |
| verify_comparable_operations | results | Require compatible declared mapped zone, seasonal and guarded operation, reference window and denominator quality, surface/site conditions and operating scope including restrictions and service separation. Disclose physical fixture and other-user differences and actual exclusions. | seaside-designated-beach, seaside-beach-access, seaside-public-works, pef-physical-allocation |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Operating-party foreground managed public visits to a designated staffed oceanfront bathing beach |
| downstream_use | Isolate actual managed public beach access in a study or compare compatible qualifying visits under declared conditions |
| allowed_use | Qualified managed open staffed coastal recreation with a validated reference count and demonstrably separated measured operating loads |
| excluded_use | Whole resort or municipality, admission product alone, sports/amusement/retail, nature reserve, education or bare coastal service |
| required_metadata | Boundary map, actual guard/open evidence, measured count/duplicates/free coverage, physical operating and maintenance loads and actual waste/liquid routing |
| required_quality_disclosure | Unmeasured visit strata or provider scope, measurement gaps, closures and re-opening loads, site conditions, supported assets or waste uncertainty |
| update_trigger | Changed service site/guard status, access form, fixture, maintenance or provider responsibility, waste service, closure regime or better controlled data |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-recreation-beach | official_guidance | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, PDF p. 530 (96990), pp. 527–529 (96422, 96520, 96910). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Includes recreation park and beach services and distinct natural reserve, sport facility and amusement operations. |
| seaside-beach-access | literature | Borough of Seaside Heights, Beach Fees/Rules, Staff, Beach Fees and concession/free admission. https://www.seaside-heightsnj.org/247/Beach-Fees-Rules | Operator admits paid and qualifying free visitors under varied terms. No physical count, badge material, energy or measured visitation rate inferred. |
| seaside-beach-operations | literature | Borough of Seaside Heights, Beach Operations, Steps to Maintain Beach Cleanliness. https://www.seaside-heightsnj.org/248/Beach-Operations | Operated beach receptacles and attendant responsibilities. No inferred waste collection equipment, quantities, measured composition or receiving destinations. |
| seaside-public-works | literature | Borough of Seaside Heights, Public Works, Duties and unit groups. https://seaside-heightsnj.org/178/Public-Works | Beachfront maintenance, boardwalk, building, sanitation/recycling and other municipal duties distinguished. No quotas or actual plant conditions presumed. |
| seaside-designated-beach | literature | Borough of Seaside Heights, Know Your Beach, beach extent and lifeguard/protected swimming conditions. https://www.seaside-heightsnj.org/250/Know-Your-Beach | Actually operated designated stretch, seasonal lifeguard service and conditional protected areas. Use day-level evidence for actual availability. |
| pef-physical-allocation | method_factor | European Commission Recommendation (EU) 2021/2279 corrected consolidated text, Annex I §4.5, PDF pp. 87–88. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Subdivide first, attribute remaining shared resources using relevant observed physical relationships. |
