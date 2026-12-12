---
pcr_id: pcr.community-social-and-personal-services.other-services.hairdressing-and-barbers-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Dry single-length electric clipper haircut service

## 1. Scope and Applicability

A fixed-site barber provides a separately purchased dry haircut to one seated client. The barber uses one agreed nominal guard length and one blade setting for the scalp cut across the front, crown, sides and back. Edge cleanup around the ears and neckline may remove stray scalp hairs with the same clipper without changing the agreed field length or adding a shave. Agree the length and the parts of the scalp to be cut before starting. Record the clipper and guard combination, blade setting, starting hair length and coverage where they affect comparability. The haircut may require multiple passes. The cut, client review and hygienic station turnaround are all attributable to the service.

The UN explanatory notes include cutting, washing, styling, shaving, beard trimming and colouring in this subclass. BRUHN's Buzzer demonstrates a separately priced, barber-operated whole-head cut using one chosen guard, with a distinct beard package. The page establishes the type of cutting service. Verify the absence of bundled hair washing, wet preparation, drying and beard work from actual order and station records. Regional differences in hygiene schedules and waste handling are site conditions. The Wahl professional manual supports the presence of corded use, charging and blade lubrication in compatible equipment. The Ohio rules provide examples of clipper and attachment turnover plus cape contact and laundering requirements. Follow both the actual machine instructions and relevant local hygiene requirements. [unsd-cpc-ver3-explanatory-notes, bruhn-buzzer, wahl-professional-clipper-manual, ohio-equipment-sanitation, ohio-neck-protection]

This PCR covers a simple all-over cut with one agreed guarded length. Excluded services include full haircuts with separate scissor shaping, fades, bare-blade or razor shaves, beard and moustache work, shampoo-and-cut bundles, colouring, chemical treatment, styling-only services, cosmetic and nail treatments, wig production, clipper sales, household self-cutting and mobile appointments. A site may provide these other activities and keep their loads separate.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.hairdressing-and-barbers-services |
| classification_refs | CPC 3.0 97210 Hairdressing and barbers' services, narrower candidate scope |
| covered_products | Separately purchased fixed-site dry electric clipper scalp haircut at one agreed guarded length for one seated client |
| excluded_products | Wash or styling bundles, fades, scissors-only or scissor-shaped cuts, shaves, beard work, colour, cosmetics, retail, self-service and mobile work |
| representative_product | Accepted whole-scalp single-length electric clipper haircut service |
| production_route | Order and guard agreement, dry guarded cutting, final review and handover, station cleaning, reusable tool and cape turnaround, residuals and their actual treatment |
| market_state | Completed service released to the client at the barber station |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One completed dry single-length electric clipper haircut over the agreed scalp area of one seated client at a fixed barber station |
| How much | One accepted and released haircut service |
| How well | All agreed scalp zones receive the same nominal length using the recorded guard and blade setting. Check visible missed locks and uneven patches against the agreed finish and register the client's acceptance after any correction. Local wear, curl and technique may affect actual residual length. Apply any separately agreed length check as recorded. |
| How long or cycle | From attributable setup and intake through client acceptance and release, with required instrument, cape and station turnaround attributed to the session even when recorded after the client leaves |
| reference_flow_link | accepted_clipper_haircut |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted whole-scalp single-length electric clipper haircut service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Fixed site and study dates, paid service and dry route, scalp zones and starting hair length class, clipper model, nominal guard length in mm and blade setting, corded or charging mode, agreed finish and final acceptance, client release, recorded completion of associated turnaround, cape hygiene route, residual collection and treatment route, foreground data coverage |

Declare the qualifiers in dataset metadata or in the reference flow comment. One accepted service counts once even after a corrective pass. Keep guard settings and initial hair lengths distinct in a comparison when they change work or delivered quality. Keep price, minutes, mass of clippings and head count entering the shop out of the reference quantity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_accepted_cuts | accepted_clipper_haircut | Number of items | item | Count one only when the linked order shows dry scope, final client acceptance and release, and records connect the required turnaround to that order or its dated cohort. A corrective pass, booking or failed visit adds no output. |
| measure_wall_energy | cut_grid_power, hygiene_grid_power, laundry_grid_power, shared_grid_power | Energy | kWh | Use cumulative energy at the mains meter. For another energy unit use its explicit conversion once. A nameplate rating or battery capacity cannot stand in for actual wall energy. |
| distinguish_material_bases | paper_neck_strip, hair_clippings, mixed_cutting_waste, spent_neck_strip, cape_laundry_service | Mass | kg | Use actual net delivered or collected mass on the declared moisture and condition basis. Use clean dry cape equivalent for the purchased laundry workload and note wetting/contamination separately. Convert paper counts using weighed batches of the actual stock where used. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One client orders and arrives with dry, cuttable scalp hair for a specific single-length cut. Provider-side order preparation, setup and attributable supplies are included when used. |
| starting_condition_role | Client brings the scalp hair as an existing physical condition. Measure what becomes cut waste where collected. |
| product_classification_scope | Separately purchased fixed-site dry guarded scalp cutting |
| recursive_input_rule | Link electricity, water, actual supplied products and their packaging, reusable assets, laundering and disposal to applicable supplier or foreground processes. For shared support, put the same physical import or treatment on only one path. |
| upstream_dataset_requirement | Match the grid, utility region, delivered energy, item specifications, product formulation and packaging, actual asset model or justified substitute, and waste receiver route to the site and study interval. |
| disclosure | Record site and cohort, guard/zone conditions, hygiene practice, asset lives, waste boundary and all missing upstream data, cut-offs and exclusions. |

| rule_id | Applies to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_route | clipper_cut | Use a separately identifiable chargeable dry whole-scalp haircut. Confirm that client hair was neither washed nor wetted by the provider within this work order and that no other bundled treatment is counted. | unsd-cpc-ver3-explanatory-notes, bruhn-buzzer |
| boundary_delivery | clipper_cut, station_turnover | Start when order preparation or specific setup begins. Log final client acceptance and release. Include prep, corrective passes and required station reset accounting through the later of acceptance, release and attributed hygiene close-out. The physical release may precede reset. Treat batch cape washing, asset end-of-life and waste handling as attributable supporting processes linked by records even when they occur off site or later. | bruhn-buzzer, ohio-equipment-sanitation, ohio-neck-protection |
| boundary_hygiene | station_turnover, cape_laundry | Follow local and device-specific turnaround requirements for removal of clippings, cleaning and disinfection of applicable components, cape segregation and return of suitable equipment. The Ohio rules illustrate actual local practice. The Wahl manual prohibits soaking for the cited device. Match the permitted practice to the actual equipment at the study site. Allocate sanitation even when the service itself is dry. | ohio-equipment-sanitation, ohio-neck-protection, wahl-professional-clipper-manual |
| boundary_upstream_and_exclusions | study boundary | Include the foreground service, upstream supplies and energy and their transport, attributable equipment and the transport/treatment of wastes. Customer hair growth, home grooming, client travel to the fixed site, and staff commuting fall outside the gate. Specify any general building infrastructure cut-off separately and justify materiality. Meter attributable operation of onsite lighting, ventilation and other services. | pef-multifunctionality |
| boundary_incident | clipper_cut, station_turnover | Record and segregate abnormal or contaminated waste under the actual site protocol. Include used resources from a failed attempt on an eligible order, but close any incident-related waste as its documented distinct route. Seek case review if a quantitatively relevant route lies beyond the ordinary clean-hair scope. | ohio-equipment-sanitation |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `clipper_cut` | Dry clipper cutting and client acceptance | required | Record order scope, actual clipper duty, guard setting, corrective passes, acceptance and release. | reference service output | per reference flow |
| `station_turnover` | Instrument hygiene, station reset and waste routing | required | Attach reset and waste records to the service or a reconciled service cohort. | hygiene and residual management | per reference flow |
| `cape_laundry` | Reusable cape laundering | conditional | Include the actual share of on-site washable textile care or the verified equivalent delivered by a laundry. | reusable textile service support | per reference flow |
| `assets_support` | Reusable assets and shared operation | required | Include gear, furniture, replacement parts and allocated share of facility operation actually needed. | enabling equipment and utilities | per reference flow |

The cards specify representative exchanges. Include each exchange when its stated conditions occur. Verify its actual supplier or recipient.

### Process: Dry clipper cutting and client acceptance (`clipper_cut`)

#### Inputs

##### Product flows

###### Delivered grid electricity for clipper operation and charging (`cut_grid_power`)

Use when supplied by the grid. Meter power at the wall through corded operation, charging and associated idle periods. Battery discharge is an internal transfer. Include powered oil circulation in this meter total or split it to turnover once.

- Selected flow: Delivered grid electricity for clipper operation and charging
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_cut_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cut_power`
- Sources: `wahl-professional-clipper-manual`

###### Single-use paper neck strip (`paper_neck_strip`)

Include only if used as the cape barrier. Weigh the actual clean strips used or convert the count by measured net mass of matching strips. Model actual shipping packaging separately once.

- Selected flow: Single-use paper neck strip
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_strip_in.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_strip_in`
- Sources: `ohio-neck-protection`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

###### Accepted whole-scalp single-length electric clipper haircut service (`accepted_clipper_haircut`)

Count final client acceptance and release once per eligible work order. Link the required tool, cape and station records. The output is the delivered haircut service.

- Selected flow: Accepted whole-scalp single-length electric clipper haircut service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_orders`
- Sources: `bruhn-buzzer`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Instrument hygiene, station reset and waste routing (`station_turnover`)

#### Inputs

##### Product flows

###### Delivered grid electricity for station turnover (`hygiene_grid_power`)

Include separately attributed electrically powered cleaning and reset only if used and outside cut, laundry and premises electricity meters. Include the use and attributable standby of actual cleaning equipment.

- Selected flow: Delivered grid electricity for station turnover
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_hygiene_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hygiene_power`
- Sources: `ohio-equipment-sanitation`

###### Commercial clipper blade lubricating oil (`blade_oil`)

Use the actual oil formulation approved for the device. Weigh issued oil minus unused returns over a measured interval, and account for oil carried off by wipes or retained in the device. Do not assume a drop mass or dose.

- Selected flow: Commercial clipper blade lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_oil.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_oil`
- Sources: `wahl-professional-clipper-manual`

###### Ready-to-use aqueous clipper surface disinfectant (`clipper_disinfectant`)

Include this form only when actually used and approved per local and device requirements. Track applied formulation mass, excluding container mass. Represent any other formulation actually used in its own card and document composition and residual fate. Do not import a chemical use or dose from Ohio.

- Selected flow: Ready-to-use aqueous clipper surface disinfectant
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_disinfectant.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_disinfectant`
- Sources: `ohio-equipment-sanitation`

###### Liquid soap for staff hand hygiene (`liquid_hand_soap`)

Include actual issued liquid soap for the attributable hand cleaning cycle. Separate any other permitted hand hygiene formulations by product and track their physical fates.

- Selected flow: Liquid soap for staff hand hygiene
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_hand_soap.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hand_soap`

###### Utility tap water for hygiene and cleaning (`hygiene_water`)

Include actual station and handwash water from the utility when used, along with water associated with cleaning permitted detachable tools. Record any separate heating energy. Exclude cape wash water from this meter share.

- Selected flow: Utility tap water for hygiene and cleaning
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from cp_clean_water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_clean_water`
- Sources: `ohio-equipment-sanitation`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

###### Separately collected clean scalp hair clippings (`hair_clippings`)

Use only for hair held and weighed as its own stream at transfer. Record net as-collected mass, container tare, moisture basis, incident segregation and actual receiver. No avoided product credit for routine waste collection.

- Selected flow: Separately collected clean scalp hair clippings
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_hair.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hair`
- Sources: `ohio-equipment-sanitation`

###### Separately discarded used paper neck strip (`spent_neck_strip`)

When separately transferred, measure net used-strip waste mass at its collection moisture. Record disposal route and any difference from issued dry mass. A strip transferred in the mixed bin is already in that mixed mass.

- Selected flow: Separately discarded used paper neck strip
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_strip_out.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_strip_out`
- Sources: `ohio-neck-protection`

###### Mixed dry barber station sweepings to treatment (`mixed_cutting_waste`)

Use for the actual mixed bin material including any hair, strips, or wipes in that bin. Weigh the net mixed stream once. Record components and destination without adding each as another outbound exchange.

- Selected flow: Mixed dry barber station sweepings to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_mixed.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mixed`
- Sources: `ohio-equipment-sanitation`

###### Station hygiene wastewater to sewer (`hygiene_effluent`)

Include spent rinse and handwash water actually routed to sewer. Balance the measured volumes against retention, evaporation and separately transferred liquids. Do not assign disinfectant, oil or chemical residue to the sewer without evidence of that route.

- Selected flow: Station hygiene wastewater to sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from cp_clean_drain.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_clean_drain`

###### Separately collected spent clipper disinfectant solution (`spent_chemical`)

If offsite separate collection occurs, weigh the chemical waste and link the local transporter, waste classification and receiver. Treat any liquid actually routed elsewhere by its own route.

- Selected flow: Separately collected spent clipper disinfectant solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_spent_chemical.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_spent_chemical`
- Sources: `ohio-equipment-sanitation`

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Reusable cape laundering (`cape_laundry`)

#### Inputs

##### Product flows

###### Externally purchased reusable barber cape laundering service (`cape_laundry_service`)

Include the mass of outsourced cape throughput per reference on a clean dry textile basis and link supplier transport and washing and drying data. Where service inventory includes these burdens, do not count the same cycles as in-house laundry.

- Selected flow: Externally purchased reusable barber cape laundering service
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_laundry_vendor.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_laundry_vendor`
- Sources: `ohio-neck-protection`

###### Delivered grid electricity for in-house cape laundry (`laundry_grid_power`)

For on-site laundry, meter whole cycles including electric water heating and electric drying where used. Split any actual supplied non-electric heat by carrier. For air drying document the actual drying method and any metered mechanical airflow.

- Selected flow: Delivered grid electricity for in-house cape laundry
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_laundry_energy.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_laundry_energy`
- Sources: `ohio-neck-protection`

###### Utility tap water for in-house cape washing (`laundry_water`)

Use water actually drawn over the cycle when the cape wash occurs on site. Allocate the entire cycle among its actual contents using their recorded dry masses when technically comparable.

- Selected flow: Utility tap water for in-house cape washing
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from cp_laundry_water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_laundry_water`
- Sources: `ohio-neck-protection`

###### Laundry detergent as purchased for cape washing (`laundry_detergent`)

Record the actual purchased formulation and dispensed mass for in-house cycles. Convert dispensed volume by a documented product-specific density. Model other formulations by separate product rows.

- Selected flow: Laundry detergent as purchased for cape washing
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_laundry_dose.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_laundry_dose`
- Sources: `ohio-neck-protection`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

###### In-house cape laundry wastewater to sewer (`laundry_effluent`)

Record actual washwater reaching the sewer, including wash and rinse stages. Reconcile retained moisture, drying loss and other outlets. Account for chemicals and solids by observed fate if material.

- Selected flow: In-house cape laundry wastewater to sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from cp_laundry_drain.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_laundry_drain`

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Reusable assets and shared operation (`assets_support`)

#### Inputs

##### Product flows

###### Professional electric hair clipper as supplied (`clipper_asset`)

Use the documented fraction of a unit over actual attributable loaded time and compatible lifetime duty. Include factory bundled original accessories, blade and integrated battery in that unit as supplied. Document exclusions and count replacements separately.

- Selected flow: Professional electric hair clipper as supplied
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_clipper_life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_clipper_life`
- Sources: `wahl-professional-clipper-manual`; `pef-multifunctionality`

###### Replacement clipper guide comb (`replacement_guard`)

When procured outside the original kit, allocate each model by recorded uses to retirement or worn replacement. The guard for a job does not become a consumed piece per haircut.

- Selected flow: Replacement clipper guide comb
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_guard_life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_guard_life`
- Sources: `pef-multifunctionality`

###### Replacement clipper blade set (`replacement_blade`)

For separately purchased replacement blades, allocate actual blade operating time on the same loaded-duty basis as the documented blade life. Exclude the blade counted in the original kit from this replacement row.

- Selected flow: Replacement clipper blade set
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_blade_life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_blade_life`
- Sources: `wahl-professional-clipper-manual`; `pef-multifunctionality`

###### Reusable textile haircut cape (`cape_asset`)

Allocate manufacture by attributable cape uses over evidenced service life on the same use basis. Disclose actual washes and their share separately. Count retirement if not included in the asset profile.

- Selected flow: Reusable textile haircut cape
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_cape_life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cape_life`
- Sources: `ohio-neck-protection`; `pef-multifunctionality`

###### Dry-cut barber chair (`chair_asset`)

Allocate by occupied chair time and matched lifetime chair occupancy when used across services. Record separately any operating electricity if the actual chair consumes it.

- Selected flow: Dry-cut barber chair
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_chair_life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_chair_life`
- Sources: `pef-multifunctionality`

###### Delivered grid electricity for shared barber premises (`shared_grid_power`)

Include linked site utility residual after reconciling cut, wash and reset submeters. Subdivide by circuit or zone first, then document the actual service-related physical driver for the remaining loads.

- Selected flow: Delivered grid electricity for shared barber premises
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_site_energy.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_site_energy`
- Sources: `pef-multifunctionality`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

###### Retired professional electric hair clipper as an intact unit (`retired_clipper`)

Use only when the retirement exchange is outside the supplied capital inventory. Document intact condition, integral battery state, net mass and actual receiver. Link treatment for the actual return or electrical equipment stream; assess separate replacement batteries only from qualified repair records.

- Selected flow: Retired professional electric hair clipper as an intact unit
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_clipper_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_clipper_waste`
- Sources: `wahl-professional-clipper-manual`

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocate_orders | eligible work orders and closed cohorts | Assign measurements directly to an order when practical. Count one service only after the stated completion checks. A correction remains with its original work order. Assign resources from a failed or cancelled eligible order with actual prep or cutting to the same site, route and comparable cohort. Keep no-load cancellations in the activity register. Separate documented trials, training without a valid customer order and other service routes from this cohort. | pef-multifunctionality |
| allocate_shared | shared utilities, devices and atmosphere control | Subdivide circuits and zoned loads, then use the measured physical relation for any common remainder. For example, use occupied chair-minutes for comparable local task lighting or ventilated area-hours for a physically uniform shared air zone. Include attributable opening, reset and standby. Reconcile all assigned shares plus any disclosed unassigned balance to the meter or purchase total. A booking price or generic per-visit share cannot replace the physical driver. | pef-multifunctionality |
| allocate_charge | corded and cordless clips | Use measured wall draws, including losses and standby. Directly assign distinct sessions when possible. If several jobs share a charger cycle, allocate charge using measured device duty or a validated relationship between loaded time and battery draw for that device. For cross-period charging follow charge session IDs and the opening/closing battery state or select balanced rechargeable cohorts. Keep any unassignable amount explicit. | wahl-professional-clipper-manual, pef-multifunctionality |
| allocate_assets | clipper kit, replacement parts, chair and cape | Apply service load divided by comparable lifetime load for each asset class. Pair actual loaded clipper/replaceable blade time, use count for a guard or cape, and occupied time for a chair to complete life records on the same bases. Use retirement/service histories or inspectable rated duty matched to use and disclose scenario uncertainty for incomplete cohorts. Verify that equivalent units summed over the full life reconcile to assets introduced, including replacements and separate battery where documented. | wahl-professional-clipper-manual, ohio-neck-protection, pef-multifunctionality |
| allocate_cape | measured laundry loads and cape use | Record which hygiene cycles occur and which sessions (or matching pools) they support. For mixed but technically comparable textile loads, allocate resources of each wash/dry batch by net dry textile mass and link each cape's share to its observed uses since its last cycle. If treatments or load characteristics differ, subdivide by program or measure a validated physical driver. If laundry is purchased, use one supplier branch per batch and track inclusive transport and treatment. | ohio-neck-protection, pef-multifunctionality |
| allocate_waste | sweepings, cleaning and asset retirement | Trace net physical outputs to receivers and distinguish each fraction measured separately from actual mixed-bin transfer. Do not credit routine discarded hair or assume the receiving technology. A separately contracted hair recovery product or a marketed co-product requires different scope review and a partition that conserves total burdens. Record actual disposal routes even when treatment datasets remain unavailable. | ohio-equipment-sanitation, wahl-professional-clipper-manual, pef-multifunctionality |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Use reconciled site cohorts covering the order and correlated use, cleaning and restocking records. Preserve opening and closing work in progress, inventory and unresolved measured amounts. Where sample measurements support totals, report the sampled operating modes, temporal coverage, uncertainty, instrument limits and whether shared pool scaling has been validated against meters and invoices.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_cut_power` | `clipper_cut` | Delivered grid electricity for clipper operation and charging | meter and equipment logs | Outlet/device and session IDs, energy start and end, cord mode, runtime, charge state before and after | Log a calibrated mains submeter and bind intervals to tool/job records. Capture actual charge, standby and powered maintenance; reconcile shared charge periods. | kWh | Per session | Cover each clipper mode and charge crossover | Clipper outlet or charging circuit | per reference flow | Meter trace and job/reset link plus documented charge closure |
| `cp_strip_in` | `clipper_cut` | Single-use paper neck strip | material issuance and tared weighing | SKU, condition, issued, return, unit mass, paper composition, packaging | Weigh actual clean stock and reconcile issues less unopened returns or use matched lot weights for counts. | kg | Per job or batch issue | Matching closed cohort and stock periods | Dry cut chair station | per reference flow | Issue reconciliation, lot and scale calibration |
| `cp_orders` | `clipper_cut` | Accepted whole-scalp single-length electric clipper haircut service | work order and acceptance | Order ID, dry route, initial length class, target length and setting, zones, attempts, pass or fail, release, reset link, timestamps | Join anonymized intake, finish/acceptance, client release and reset sheets to one unique order. Segregate cancelled, failed and open orders. | item | Per order and close-out | Whole order through final close-out with carryover links | Eligible barber station and comparable route cohort | per reference flow | Dated acceptance, client release and reset record or cohort ID |
| `cp_hygiene_power` | `station_turnover` | Delivered grid electricity for station turnover | submeter and reset logs | Cleaning device, operating and standby interval, meter scope, matching cut/laundry meters | Take separate mains meter readings or subdivide the scoped circuit with synchronous device measurements ensuring no overlap. | kWh | Per reset or meter window | Complete shop resets plus utility reconciliation period | Reset device or circuit | per reference flow | Submeter trace, reset register and non-overlap check |
| `cp_oil` | `station_turnover` | Commercial clipper blade lubricating oil | inventory and dose by weighing | Oil SKU and form, before and after mass, dose events, unused return, excess wipe | Weigh dispensed or issued oil and reconcile net use for observed servicing interval. Record wipe removal and retained oil separately when material. | kg | Per recorded lubrication interval | Include batch maintenance and carries | Clipper equipment serviced | per reference flow | Formulation, weighed net consumption, service record |
| `cp_disinfectant` | `station_turnover` | Ready-to-use aqueous clipper surface disinfectant | formulation and net dispense record | Brand and label, active and concentration, kit applicability, actual dispensed mass, retained and transferred fractions | Weigh actual net formulation used; convert metered volume with product-specific density when needed. Verify permitted method and actual residual disposition. | kg | Per hygiene batch or dose sampling period | Full decontamination cycles represented | Scoped tools or contact surfaces | per reference flow | Label, device compatibility and meter/scale check |
| `cp_hand_soap` | `station_turnover` | Liquid soap for staff hand hygiene | consumable issue and bottle weights | Product and lot, bottle weights, attributable hygiene cycles, restocks and returns | Weigh matched before/after net contents or reconcile net stock used for the relevant handwash activity. | kg | Per shift or hygiene batch | Representative workload reconciled to actual use | Hygiene point serving eligible site stations | per reference flow | Bottle stock and observed attribution record |
| `cp_clean_water` | `station_turnover` | Utility tap water for hygiene and cleaning | utility draw metering | Supply source and meter, read interval, cleaning/handwash activities, separate laundry draw | Direct meter or time each auditable supply event with measured tap rate at the actual settings. Reconcile use and hot-water input. | m3 | Per activity or logged batch | Meter period matched to reset record | Staff hygiene and station equipment point | per reference flow | Meter check, water source and drainage log |
| `cp_hair` | `station_turnover` | Separately collected clean scalp hair clippings | net waste mass and transfer record | Hair stream ID, moisture, tare, net mass, receiver and incidents | Collect clean scalp hair separately and use a calibrated tared scale. Link net amount to a collection cohort and verified transfer. | kg | Per separate collection tote or pickup | Collection runs and opening/closing stock | Chair, floor and blade hair in separate stream | per reference flow | Photo or sort log and disposal receipt, if transfer occurred |
| `cp_strip_out` | `station_turnover` | Separately discarded used paper neck strip | net waste weight and receipt | Source strip lot, spent condition, tare, week and receiver | Weigh separately discarded strips by tared batch. Investigate additions such as moisture and any strips transferred as mixed waste. | kg | Per separately tracked waste batch | Matched waste and issue periods | Separate paper strip waste stream only | per reference flow | Bin ID, actual receipt and net scale record |
| `cp_mixed` | `station_turnover` | Mixed dry barber station sweepings to treatment | waste mass, composition and transfer | Container, mixed condition and composition, tare, receiver, destination | Use actual net mass of one mixed stream. Match constituent sorting estimates with bin sample and keep them as reconciliation records. | kg | Per collection or processor load | Collection and inventory periods | Eligible station mixed receptacle allocation | per reference flow | Weigh ticket, routing manifest and no duplicated constituents |
| `cp_clean_drain` | `station_turnover` | Station hygiene wastewater to sewer | wastewater volume and destination | Inlet, drain and other outlet, retained volume, sewer link, separate waste | Meter drain when available or reconcile flow measurements with documented losses, stocks and separate transfers. Confirm actual sewer route. | m3 | Per wash/reset cycle or water window | Repeat for relevant cleaning variants | Hygiene sewer outlet only | per reference flow | Balance, route confirmation and linked water window |
| `cp_spent_chemical` | `station_turnover` | Separately collected spent clipper disinfectant solution | hazard classification and transfer weight | Waste formulation, separation, tared mass, storage, transporter and receiver | Weigh actual separate spent disinfectant received by the documented service; reconcile chemical stock and other dispositions. | kg | Per batch handoff | Waste storage and pickup between measured cohorts | Separate liquid stream only | per reference flow | Weight, waste classification and receipt |
| `cp_laundry_vendor` | `cape_laundry` | Externally purchased reusable barber cape laundering service | supplier throughput and purchase record | Batch ID, cape count and net dry mass, processes included, transport, coverage | Link supplier delivery to return and salon uses. Confirm mass basis from dry measured cape mix and compare against supplier invoice scope. | kg | Per offsite batch | Corresponding return and cape use periods | External laundry service plus verified transport boundaries | per reference flow | Return log, matching invoice, supplier inventory and included processes |
| `cp_laundry_energy` | `cape_laundry` | Delivered grid electricity for in-house cape laundry | cycle meters and load logs | Wash/dry cycle, loads and dry mass, separate heating/drying energy, allocation | Submeter appliances through complete cycle including actual heating, drying and attributable standby. Assign physically and avoid the site residual counting it again. | kWh | Per in-house cycle | Include representative programs and drying settings | On-site wash and dry devices | per reference flow | Cycle logs, meter, matched textile mass and energy boundary |
| `cp_laundry_water` | `cape_laundry` | Utility tap water for in-house cape washing | cycle water meter and laundry log | Batch and program, cycle water, dry textile load, recirculation and separate meters | Measure net draw for actual on-site wash and rinse cycles and use the verified load allocation. | m3 | Per in-house cycle | Actual sampled programs and full cycle | On-site laundry supply inlet | per reference flow | Meter, wash cycle and linked cape batch |
| `cp_laundry_dose` | `cape_laundry` | Laundry detergent as purchased for cape washing | detergent consumption record | Product and concentration, dispensed mass or volume, density and dry textile load | Measure net dosing for actual batches, reconcile against stock and check product-specific volume conversions. | kg | Per in-house batch or verified dispenser interval | All documented wash modes represented | Actual on-site washing programs | per reference flow | Supplier label, density method and dose check |
| `cp_laundry_drain` | `cape_laundry` | In-house cape laundry wastewater to sewer | washwater and drainage log | Water draw, drain and outlet, dry load, retention and evaporation | Measure sewer-bound drain water or use a documented water balance matched to the actual wash and drying cycles. | m3 | Per in-house cycle or measured sample | Cover all main programs and disposal paths | On-site laundry drains | per reference flow | Matched water and discharge routing record |
| `cp_clipper_life` | `assets_support` | Professional electric hair clipper as supplied | asset and duty history | Serial, kit bill, purchase, loaded minutes, repairs, retirement, full-life minutes | Match equipment hours to orders and use compatible maintenance and retirement cohorts to determine lifetime load. | item | Per use, service event and retirement | Actual use history and life estimate period | Professional clipper kit serving eligible orders | per reference flow | Asset inventory, repair and cycle counts, avoided component overlap |
| `cp_guard_life` | `assets_support` | Replacement clipper guide comb | accessory issue and use history | Guard model, stage of purchase, uses, wear replacement and retirement | Use actual tracked deployments and lifetime uses for separately procured guard pieces outside the supplied unit. | item | Per use interval and replacement | Reconciled use count by model and operational life | Replacement guards across relevant stations | per reference flow | Purchasing and asset maintenance records |
| `cp_blade_life` | `assets_support` | Replacement clipper blade set | replacement blade and operating history | Blade model, original kit status, installation date, loaded time, replacement and disposal | Record actual loaded time after each separately purchased blade enters use. Match same duty basis to measured full life or transparent scenario. | item | Per install, use window and retirement | Life of installed blade and assigned jobs | Actual replacement assemblies | per reference flow | Purchase, installation report and retired blade records |
| `cp_cape_life` | `assets_support` | Reusable textile haircut cape | cape inventory and uses | Cape material and use events, cycles, losses, retirements, lifetime use count | Track the cape pool entering and leaving service. Match logged service uses and measured retirements on consistent conditions. | item | Per use and renewal cycle | Complete cape batch or disclosed life estimate | Reusable capes only | per reference flow | Tagged cape records and textile retirements |
| `cp_chair_life` | `assets_support` | Dry-cut barber chair | chair asset history and occupancy | Chair identification, occupancy across service types, repair, life and disposal | Record occupied chair-minutes for actual services and a consistent lifetime occupancy definition for the same furniture class. | item | Per service and asset review | Representative operation plus service life records | Actual service chairs in eligible premises | per reference flow | Schedule validated by usage, service repair and disposal |
| `cp_site_energy` | `assets_support` | Delivered grid electricity for shared barber premises | utility and shared physical driver logs | Invoice/circuit, coincident room loads, occupancy/area/time, submeter overlap and other activities | Reconcile whole-site imports to submetered loads, then measure a specific physical basis for the scoped shared residual. | kWh | Per bill period with supporting duty observation | Cover comparable shifts and seasonal facility load changes | Shared facility and circuit area | per reference flow | Invoices, calibrated submeter and reconciled productive shares |
| `cp_clipper_waste` | `assets_support` | Retired professional electric hair clipper as an intact unit | retirement and receiving certificate | Asset ID and net weight, attached battery condition and actual receiver | Match net weighed intact retirement to the circuit asset and actual receiver. Isolate duplicates included upstream. | kg | Per retirement event | Include actual histories or linked retirement scenario only with evidence | Equipment retirement outside supplied dataset boundary | per reference flow | Take-back certificate, asset audit and treatment contract |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| accepted_order_count | accepted_clipper_haircut | N is the number of unique closed, eligible orders with a verified accepted and released haircut in the cohort. A valid order is attributed to one cohort. A cohort with N at zero does not yield a normalized dataset. | Linked work order, accepted state, release and tracked turnaround | N accepted service items | bruhn-buzzer |
| exchange_per_service | all inventory rows | For a non-reference exchange divide the total directly assigned amount plus properly allocated shares in the closed cohort by N. Include documented compatible failed attempts. Keep excluded, unallocated and carried-over quantities separate, and cross-check the measured totals before allocation. | Attributable cohort exchange with unit and start/end records, N | Quantity per reference flow | pef-multifunctionality |
| shared_resource_fraction | cut_grid_power, hygiene_grid_power, laundry_grid_power, shared_grid_power | After direct subdivision, multiply each physically shared source total by the eligible recorded driver divided by the driver over every recipient in the same measured period. Use this share once for normalization. Require a positive driver total. | Measured residual and matched physical driver records | Eligible cohort energy and activity totals | pef-multifunctionality |
| equipment_life_fraction | clipper_asset, replacement_guard, replacement_blade, cape_asset, chair_asset | For each asset, divide recorded eligible duty by total lifetime duty on the same basis. Sum asset-equivalent portions across units and normalize over the closed cohort. Align end-of-life burdens to the asset lifetime treatment used and track whether already present upstream. | Recorded duty and compatible lifetime duty, asset bill, N | Asset unit equivalents per reference flow | wahl-professional-clipper-manual, pef-multifunctionality |
| divide_laundry_batch | cape_laundry_service, laundry_grid_power, laundry_water, laundry_detergent, laundry_effluent | Use the eligible dry textile mass divided by comparable total dry textile mass to split the quantities of that batch where appropriate. Attribute each cleaned cape's allocated load across its actual supported uses. Apply only one delivery branch to a given batch. | Batch totals, dry masses, laundry provenance and linked cape uses | Eligible batch quantities for service normalization | ohio-neck-protection, pef-multifunctionality |
| route_mass_and_water | hair_clippings, spent_neck_strip, mixed_cutting_waste, hygiene_effluent, laundry_effluent, spent_chemical | Verify opening stock plus recorded generation against closing stock, outbound transfer, documented retention and physical losses. Parameterize moisture basis and packaging tare. Material handled as mixed waste is included in just that measured transfer. Use the actual volume basis and record conversion density if a waste mass is available instead of volume. | Net weights, meter windows, actual routes, liquid retention and solids records | Verified amounts and treatment exchanges by route | ohio-equipment-sanitation, ohio-neck-protection |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_scope | service cohort | Build a comparable set by dry route, initial hair length class when material, agreed guard and blade setting, covered zones and finish. Keep case-specific schedules and charges out of engineering data. | Service schedule, work order and documented acceptance |
| quality_power | equipment and premises | Record grid region, delivered kWh, meter accuracy, supported duty cycles, charge crossovers and co-metering. Test both unmetered and shared-load sensitivity where relevant. Keep any residual unresolved until justified. | Utility invoice, meter calibration and test of charge and circuit overlap |
| quality_waste | all residuals | Keep net flow identities and observed conditions distinct by destination. Conduct short tared collection trials if mixed-bin numbers are all that exist. Disclose uncollected hair, differential moisture and any actual chemical emission or treatment gap without declaring these zero. | Weighing, component observations, shipping and wastewater records |
| quality_life | durable capital and recurring hygiene | Retain supplier scope and operational service/maintenance history. Verify original kit, replacements, repair and waste allocation. Keep actual laundry cycles distinguishable from asset manufacture. | Asset history, material labels, cycle records, life evidence and retirements |
| quality_coverage | all inventory | Characterize each applicable driver and exchange as measured, linked, evidenced zero, outside present route or missing. A blank is missing. Where actual consumables, heat, air emissions, effluent, purchases, packaging or transport are material and absent from the representative cards, add one atomic exchange for each documented physical flow and report the data gap until linked. | Measurement and procurement files, physical reconciliation and sensitivity check |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_output | accepted_clipper_haircut | Reject a normalized result without at least one unique eligible haircut that was accepted and released and has attributable reset evidence. Reject wash bundles, multiple guarded cut lengths, facial hair work and duplicate outputs. | unsd-cpc-ver3-explanatory-notes, bruhn-buzzer |
| verify_cohort | clipper_cut, station_turnover, cape_laundry | Reconcile openings and closings, failures, retries, completed service, cleaning and supplier batches. A pending acceptance or release yields no output yet. Establish one eventual cohort for each order and its loads. | pef-multifunctionality |
| verify_utility | cut_grid_power, hygiene_grid_power, laundry_grid_power, shared_grid_power | Require meter boundary, period, route and allocated shares. Confirm AC wall energy is counted once and battery discharge, site residual and laundry purchases do not duplicate energy. | wahl-professional-clipper-manual, pef-multifunctionality |
| verify_residuals | station_turnover, cape_laundry, assets_support | Confirm actual separate and mixed transfer balances and legitimate sewer/treatment outlets. Match actual products and permitted cleaning, waste class and disposal routes. Flag direct releases where fate or quantity remains unresolved. | ohio-equipment-sanitation, ohio-neck-protection, wahl-professional-clipper-manual |
| verify_lifetime | assets_support | Require nonnegative service portions, appropriate positive lifetime denominators, traceable kit boundaries and model-specific life data or disclosed scenario basis. Reconcile plausible retirement and prevent duplicate capital or life-end treatment. | wahl-professional-clipper-manual, pef-multifunctionality |
| verify_precision | exchange records and scenarios | Preserve uncertainty, missing cells and allocation remainder. Document comparisons only within equivalent service scope and coverage. Seek review where actual observations reveal significant unrepresented variants or losses. | pef-multifunctionality |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | One foreground dry single-length electric clipper haircut service, with linked supporting processes |
| downstream_use | Model a documented fixed-site barber operation and compare equivalent cuts with matched quality and system boundaries |
| allowed_use | Matching dry paid all-over service with traceable acceptance, release, hygienic close-out and documented site and upstream processes |
| excluded_use | Generic hairdressing average, a full wash/styling bundle, a separate beard shave, clipper manufacturing, retail or confirmed compliance claim |
| required_metadata | Reference flow qualifiers, activity and site period, physical drivers and allocation, waste routing, unresolved identity or measurement gaps |
| required_quality_disclosure | Meter and scale coverage, failed and open orders, equipment scope and life, laundry and treatment match, cut-offs and uncertainty |
| update_trigger | Change in the accepted service conditions, equipment and charging, hygiene/cape method, actual receiving route, or units and shared-load basis |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-ver3-explanatory-notes | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF p. 532, subclasses 97210 and 97220. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | CPC coverage of hair cuts, hair washing, styling, shaving, beard work and colouring and neighboring cosmetic services. |
| bruhn-buzzer | literature | BRUHN Barbershop, Buzzer, “What is included”, “What happens in the chair” and FAQ about beard visits. https://www.bruhn.nl/en/services/buzzer | One paid whole-head clipper case and separate beard offering. Verify actual dry condition and measures in each study. |
| wahl-professional-clipper-manual | handbook | Wahl Professional, Cord/Cordless Lithium-Ion Clipper, PDF p. 1, “Clipper Use”, “Charging the Battery”, “Blade Care and Oiling” and “Clipper Disposal and Recycling”. https://www.wahlpro.com/amfile/file/download/file/3381/product/4975/ | A compatible professional model family documents alternative mains and battery operation, blade lubrication and handling of integrated battery/clipper at retirement. No default energy, life or use rates. |
| ohio-equipment-sanitation | standard | Ohio Administrative Code Rule 4713-15-15, effective 30 May 2022, PDF p. 1, paragraphs (A), (D) and (E). https://codes.ohio.gov/assets/laws/administrative-code/authenticated/4713/0/15/4713-15-15_20220530.pdf | Local example of device-specific cleaning and removal of debris before disinfection of applicable equipment, attachments and cleaning tools. |
| ohio-neck-protection | standard | Ohio Administrative Code Rule 4713-15-05, effective 1 January 2026, PDF p. 1, operative paragraph. https://codes.ohio.gov/assets/laws/administrative-code/authenticated/4713/0/15/4713-15-05_20260101.pdf | Local example of draping, cape contact and laundering, and separate neck barriers. No laundry rate or prescription for other sites. |
| pef-multifunctionality | method_factor | European Commission Recommendation (EU) 2021/2279, corrected consolidated text, Annex I §4.5, PDF pp. 87–88. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Subdivision and physical allocation hierarchy. Site-specific haircut, equipment and laundry drivers must be substantiated separately. |
