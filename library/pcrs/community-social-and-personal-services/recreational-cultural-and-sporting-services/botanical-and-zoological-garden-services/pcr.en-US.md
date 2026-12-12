---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.botanical-and-zoological-garden-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Public visiting at a tropical botanical display greenhouse

## 1. Scope and Applicability

The operator provides an admitted visit to a designated, existing, fixed indoor tropical display greenhouse in a botanical garden. The ordinary public visits the living collection using the designated circulation route and its usual interpretation. The service includes readiness, actual greenhouse entry, safe access to the declared display, and operating, caring for and resetting the accessible room. Greenhouse structure may use glass or another verified enclosure. This is a physical garden operation, with both the visitor-use and ongoing display-plant requirements accounted for.

The UN explanatory notes include botanical garden operation, visitor access, conservation and maintenance within this subclass, and separately classify nature reserves. Eden's Rainforest Biome describes a real enclosed public display. Eden's general tickets cover several buildings and experiences and permit repeat access; their status alone cannot establish entry to this greenhouse. The operator's May 2024 note reports actual geoheat serving both Biomes, a plant nursery, education and offices. Its 2010/11 report identifies rainwater for rainforest irrigation and humidification; the accompanying water table covers several sources and site uses. Its horticulture material distinguishes living collection maintenance from nursery operations, and its architecture case identifies ETFE enclosure cushions. Visitation, water, heat and conservation are matched to actual site conditions and responsibilities. No case value, historic use mix or design rating is adopted as a default. [unsd-cpc-botanical-visits, eden-rainforest-display, eden-general-access, eden-geothermal-supply, eden-historic-water, eden-living-landscapes, eden-nursery, eden-envelope]

The ordinary managed walk excludes independently purchased enhanced tours, visitor travel, online attendance, catering and plant sales, visits only to outdoor gardens or another habitat, zoological and aquarium services, reserve access, public crop production and non-public propagation/research services as outputs. Some ordinary specimen care and maintaining its necessary climate outside visitor hours enable the public display and belong to its inventory; dedicated research, off-display collections, crop or retail plants and independent education require a boundary split. A propagated display plant is assigned once through its actual supply and use. Assign only the nursery output physically supplied to the visited display. At sites with incidental fauna, separately attribute animal-specific care, feeding or separately sold viewing where it occurs. The reference visit is for the living plant display.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.botanical-and-zoological-garden-services |
| classification_refs | CPC 3.0 96421 Botanical and zoological garden services, narrower candidate scope |
| covered_products | Operator-provided public access to the living collection of one designated indoor tropical botanical display greenhouse |
| excluded_products | Whole-garden visit with no component entry proof, outdoor-only garden visits, trees or plants as retail goods, independent nursery or research, zoological or aquarium operations, reserve access and standalone tours |
| representative_product | One verified admitted visitor with actual access to the declared, usable greenhouse display |
| production_route | Display conditioning and readiness, physical admission and site circulation, upkeep and opening/closing operations, resource and residual tracking |
| market_state | Actual delivered public greenhouse visit with the ordinary operative route and covered display |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Make the specified living plant display safely available to one admitted visitor in the defined indoor tropical greenhouse and documented operating conditions |
| How much | One delivered admitted visit to that specified greenhouse |
| How well | Actual entry and use are attributable to the declared public route while it is open and operable, with available access, an identifiable living display, ordinary interpretation and verified site admission controls. Declare any curtailed access and the accepted route before including it. Log closures and rejected admissions. |
| How long or cycle | Track an individual visit from physical greenhouse admission through departure, with readiness, pre-opening, out-of-hours plant support and reset attributed over the matched operating period. Retain verified inclusion of sampled exit patterns and same-visit re-entry. |
| reference_flow_link | accepted_greenhouse_visit |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered admitted tropical botanical display greenhouse visit |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Site and designated enclosure, accessible route and display class, public cohort and visit-window definition, entry evidence and directional/re-entry controls, admission and closure status, temperature and humidity ranges observed on the site, exact resource measurement and elapsed periods, shared water and energy branches, beneficiaries of plant maintenance, material and residual routes and uncertainty |

Count one physically admitted visit per unique person and declared same-visit window. Record return walks within that window once. A new visit in another independently eligible window can count with evidence. A tourist group is the number actually admitted, not one booking; staff, research workers, unattended ticket holders, visitors to other plant houses and unverified counter passes do not qualify. Validate sensor direction/multiple passes with sampled observation or direct admissions. Do not use a site-wide ticket volume or recommended visit duration as the denominator. Report dwell time and exposed zone as comparisons, not further output.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_greenhouse_visits | accepted_greenhouse_visit | Number of items | item | Reconcile actual physical accesses for unique qualifying visit windows. Require evidence of the usable public route and actual visit status. Correct for double counting, staff passages and failed access. |
| measure_site_energy | geothermal_heat, grid_climate, grid_irrigation, grid_humid_mist, grid_public_route, grid_shared_site | Energy | kWh as listed, MJ for delivered heat | Use paired actual measures over matching periods. Preserve heat at delivery and mains electricity as different carriers; distinguish power kW, plant design capacity and energy kWh/MJ. |
| water_ledger_units | supply_rainwater, supply_mains_display_water, supply_mains_route_water, sewer_drainage, evaporated_display_water | Volume or mass as listed | m3 or kg as listed | Reconcile reservoir/medium changes, net dispensed or drained volume, actual losses and water recipient on a matching interval. Convert measured volume to mass once by actual or supported density if needed. Internal recovered water recirculation is counted only in pumping/treatment at this gate. |
| solid_material_units | media_peatfree, npk_display_feed, spent_growth_medium, green_prunings | Mass | kg | Keep actual product formulation, as-used or as-collected moisture and scope. Tare waste containers and record what is retained, returned, transferred or disposed. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Existing botanical display enclosure and a defined public route served by an operator, with connections, living plant inventory, controls and measured operating periods. |
| starting_condition_role | The existing living display and space are service-enabling stock. Restoration, long-term collections and plant propagation that serve other functions are separately assigned. |
| product_classification_scope | Actual public admission and ongoing tropical botanical greenhouse display operation |
| recursive_input_rule | Connect site/provider utilities, horticultural inputs, attributable living stock, controlled climate, collection/treatment systems and capital goods. Track internal recirculation and joint provider processes once. |
| upstream_dataset_requirement | Match actual supply/cargo and resource region, delivery heat/pumping boundary, watering/plant products, verified building envelope configuration, maintenance periods and waste recipient. |
| disclosure | State cohort, opening extent, actual admission evidence, operative and closed hours, plant-care beneficiaries, onsite/externally supplied sources, reservoirs and environmental routes, allocation and gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_public_visit | open_and_visit | Begin attributable operating work with display readiness/pre-opening activity and count visits only through actual access to usable display. Record verification of physical entries, closures or restricted parts, ordinary condition and exit window. A park pass, paid add-on or greenhouse marketing description is insufficient to infer entries. | unsd-cpc-botanical-visits, eden-rainforest-display, eden-general-access |
| boundary_heat | control_climate, share_assets | Separate actual delivered heat from external or shared plants, electrical fans/control and onsite backup. Meter across supply and zone interfaces with actual time and plant origins; exclude retail, offices, education and other non-study served spaces from the eligible measured share. Avoid charging generation and delivered heat twice. | eden-geothermal-supply, pef-physical-allocation |
| boundary_living_collections | control_climate, care_display | Attribute routine conditioning, preparation, plant care and replacement linked to the visited display even when outside visitor hours. Record independent research, nursery, conservation collections and actual shared activities. Subdivide by responsible areas, species batches or interventions, then allocate any physically joint resource supported by feeder/zone or documented growing-unit measurements. Unknown shares remain unresolved. | eden-living-landscapes, eden-nursery, pef-physical-allocation |
| boundary_water | care_display, control_climate | Record metered actual rain, mains or other water, treatment, delivery and end fate. Isolate humidification and soil irrigation, drains, storage and recirculation. Link wastewater and waste treatment by observed recipient; measure or estimate actual water vapor and other relevant direct releases on documented physical balances. No source mandates current rainwater use or zero environmental burden. | eden-historic-water, eden-living-landscapes |
| boundary_assets | share_assets | Include attributable plant stock, building systems, configured enclosure and lifecycle treatment on agreed study scope. Active research-only stock, retail products, long-term conservation-only programmes, commercial nursery outputs, other visitor amenities and independent maintenance not supporting this display remain separate. Justify any base building fabric cutoff. | unsd-cpc-botanical-visits, eden-envelope, eden-nursery, pef-physical-allocation |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `open_and_visit` | Greenhouse opening, physical admission and visit | required | Confirm readiness and operating conditions, actual qualifying entrance and exit, and track partial restrictions and rejected access. | reference visitor service | per reference flow |
| `control_climate` | Display climate control and humidification | required | Meter actual independently supplied heat and relevant mechanical/electrical climate services, including plant support out of hours and shared beneficiary controls. | environmental conditions and heat/water support | per reference flow |
| `care_display` | Living display care, watering and separate residuals | required | Track actual supply, use, plant stock and wastewater/material disposition in the facilitated display. Identify separate nursery, exhibition, research and general site uses. | living stock and consumable care | per reference flow |
| `share_assets` | Capital, shared circulation and supplied-site support | required | Reconcile shared circuit/utility beneficiaries and actual plant and equipment life and lifecycle waste boundaries. | shared service and long-lived assets | per reference flow |

The cards specify representative exchanges. Include each exchange when its stated conditions occur. Verify its actual supplier or recipient.

### Process: Greenhouse opening, physical admission and visit (`open_and_visit`)

#### Inputs

##### Product flows

###### Delivered grid electricity for greenhouse public access and circulation (`grid_public_route`)

Meter actual gate, accessible circulation, path lighting and display assistance equipment when covered. Partition public access from unrelated site events or other visit routes and reconcile the common circuits.

- Selected flow: Delivered grid electricity for greenhouse public access and circulation
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_route_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_route_power`
- Sources: `eden-rainforest-display`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

###### Delivered admitted tropical botanical display greenhouse visit (`accepted_greenhouse_visit`)

Count one verified delivered visit per admitted visitor and eligible same-visit window. Show actual designated enclosure access and ordinarily usable route. Remove staff/research trips, repeated passages and no-shows. A site ticket screen alone is insufficient.

- Selected flow: Delivered admitted tropical botanical display greenhouse visit
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_visits`
- Sources: `unsd-cpc-botanical-visits`; `eden-rainforest-display`; `eden-general-access`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Display climate control and humidification (`control_climate`)

#### Inputs

##### Product flows

###### Geothermal heat supplied to the botanical display greenhouse (`geothermal_heat`)

Record actual delivered geothermal heat where present, using the supply/return meter at the operator's interface or a verified share of the supplying network. A producer's well output, heat loss, transport and metered system acquisition must be reconciled. Do not combine the same supplier operation with separate boiler or plant energy already included.

- Selected flow: Geothermal heat supplied to the botanical display greenhouse
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per reference flow from cp_geo.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_geo`
- Sources: `eden-geothermal-supply`

###### Delivered grid electricity for greenhouse mechanical climate control (`grid_climate`)

Measure actual fans, pumps, controls, heat pumps and cooling when used. Include necessary out-of-hours plant protection apportioned by served zone; keep electrical scope outside purchased heat components already modelled.

- Selected flow: Delivered grid electricity for greenhouse mechanical climate control
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_climate.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_climate`
- Sources: `eden-geothermal-supply`; `eden-living-landscapes`

###### Delivered grid electricity for powered greenhouse humidification mist (`grid_humid_mist`)

Include measured humidifier/nozzle pressure supply where separately powered and not already in climate or irrigation power. Keep supplied water quantity separate from power. Capture actual humidity control during opening and plant care cycles.

- Selected flow: Delivered grid electricity for powered greenhouse humidification mist
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_mist.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mist`
- Sources: `eden-historic-water`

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

###### Water evaporated from greenhouse display to air (`evaporated_display_water`)

Include when actually emitted to air across the declared boundary. Estimate only with documented compatible water balance and evidence covering humidifier loss, planting evapotranspiration and any other inflow/outflow. Separate internal condensation and returned water from actual released vapour.

- Selected flow: Water evaporated from greenhouse display to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_vapour.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_vapour`
- Sources: `eden-historic-water`

### Process: Living display care, watering and separate residuals (`care_display`)

#### Inputs

##### Product flows

###### Site-collected rainwater supplied to greenhouse irrigation and mist (`supply_rainwater`)

Use when harvested rainwater is actually sent to this greenhouse. Meter the supplied share, use separate branch records for irrigation and humidification, keep groundwater and mains distinct, and link collection/storage/treatment energy if applicable. Internal recovered water is reconciled without entering as fresh supply.

- Selected flow: Site-collected rainwater supplied to greenhouse irrigation and mist
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from cp_rain.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rain`
- Sources: `eden-historic-water`

###### Mains water supplied for greenhouse display plant care (`supply_mains_display_water`)

Where potable mains supplies plant areas or humidification, record actual draw and verify its separate metered boundary. Keep any treated or non-potable source in a physically distinct row.

- Selected flow: Mains water supplied for greenhouse display plant care
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from cp_mains_plants.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mains_plants`
- Sources: `eden-living-landscapes`

###### Mains water for public greenhouse route cleaning (`supply_mains_route_water`)

Use only for actual potable supply used to clean this public route or required included fixtures. Attribute using measured event and service areas. Do not include outside food, retail and general amenities' uses.

- Selected flow: Mains water for public greenhouse route cleaning
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from cp_mains_route.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mains_route`

###### Delivered grid electricity for greenhouse irrigation pumping (`grid_irrigation`)

Record actual pump and related treatment power in the declared greenhouse's irrigation scope only, including internal recirculation electricity. Exclude power already modelled by source capture or humidification provider boundary.

- Selected flow: Delivered grid electricity for greenhouse irrigation pumping
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_watering.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_watering`
- Sources: `eden-historic-water`; `eden-living-landscapes`

###### Living potted tropical display plant transferred to the greenhouse (`display_tropical_plant`)

Use actual supplied eligible specimens where procured or transferred in, with species or size class and linked previous propagation burden. Distinguish borrowed/reused plants and in-house transfers. Attribute repeated display service over documented plant service life and include external facilities where used for this stock only.

- Selected flow: Living potted tropical display plant transferred to the greenhouse
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_living_plants.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_living_plants`
- Sources: `eden-nursery`; `eden-living-landscapes`

###### Peat-free growing medium for greenhouse display (`media_peatfree`)

Include the actual supplied formulation and net used stock only when matched to this media type. Track replacement/retained stock and pot media already contained in a purchased plant so no resource is counted twice.

- Selected flow: Peat-free growing medium for greenhouse display
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_soil_media.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_soil_media`
- Sources: `eden-nursery`; `eden-living-landscapes`

###### Granular compound NPK fertilizer for botanical display plants (`npk_display_feed`)

Use only when the actual formulation is identified and applied. Record net formulated product mass, not combined added active nutrient mass, and actual supplement records. Separate all other formulations if used.

- Selected flow: Granular compound NPK fertilizer for botanical display plants
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_plant_feed.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_plant_feed`
- Sources: `eden-living-landscapes`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

###### Greenhouse wastewater transferred to sanitary sewer (`sewer_drainage`)

Record wastewater actually draining to the sewer. Separate treated reuse, retention, overflow, separately treated effluent and other actual drainage pathways. Determine delivered volume plus any evidenced constituents; a site water-use total does not establish an outlet.

- Selected flow: Greenhouse wastewater transferred to sanitary sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from cp_drain.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_drain`
- Sources: `eden-historic-water`

###### Separately collected horticultural plant clippings from the greenhouse (`green_prunings`)

Use only for actual collected vegetation after removal, and document wet/dry condition and verified handler. Distinguish actual internal mulching or continued retained live stock. No automatic credit for composting or temporary carbon uptake.

- Selected flow: Separately collected horticultural plant clippings from the greenhouse
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_prunings.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_prunings`
- Sources: `eden-living-landscapes`

###### Spent greenhouse growing medium transferred to a waste handler (`spent_growth_medium`)

Count net actual exhausted medium on disposal. Track still-used and recovered/returned amounts separately. Where mixed with pruning debris, model one real mixed outbound flow and no duplicate separated fractions.

- Selected flow: Spent greenhouse growing medium transferred to a waste handler
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_spent_media.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_spent_media`
- Sources: `eden-living-landscapes`

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Capital, shared circulation and supplied-site support (`share_assets`)

#### Inputs

##### Product flows

###### Delivered grid electricity for attributable shared botanical garden functions (`grid_shared_site`)

Subtract all directly assigned venue and other-user circuits from the utility total. Attribute only measured or evidenced common services enabling the studied greenhouse. Note actual receipt desk, common path and ticket infrastructure loads and all other beneficiaries.

- Selected flow: Delivered grid electricity for attributable shared botanical garden functions
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_shared.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_shared`
- Sources: `pef-physical-allocation`

###### Installed ETFE cushion for a botanical display enclosure (`etfe_cushion_asset`)

Apply when actual enclosed shell includes an identified ETFE cushion. Tag envelope area and life, repair and replacement configuration. Use wear/covered service opportunity over matching useful life, then allocate actual greenhouse share. Use corresponding verified other material configurations separately.

- Selected flow: Installed ETFE cushion for a botanical display enclosure
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_envelope_life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_envelope_life`
- Sources: `eden-envelope`; `pef-physical-allocation`

###### Installed greenhouse ventilation fan (`ventilation_asset`)

Attribute actual installed powered ventilation equipment by documented service-duty share and full comparable life. Match region and actual impeller/motor package, repairs and treatment. Ventilation that uses opening panels alone adds no fan asset without proof.

- Selected flow: Installed greenhouse ventilation fan
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_fan_life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_fan_life`
- Sources: `eden-living-landscapes`; `pef-physical-allocation`

###### Standalone pump installed for display greenhouse irrigation (`garden_pump_asset`)

Use actual pump life and documented operating time or measured volume-through-life for the same duty. Avoid a duplicate with supplier rainwater system if that equipment is covered in source profile.

- Selected flow: Standalone pump installed for display greenhouse irrigation
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_pump_life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pump_life`
- Sources: `eden-living-landscapes`; `pef-physical-allocation`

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

## 7. Allocation and Multifunctionality

| rule_id | Applies to | Rule | Evidence | source_ids |
| --- | --- | --- | --- | --- |
| allocate_subdivide | open_and_visit, control_climate, care_display, share_assets | Subdivide public access, plant-display maintenance and separate services by measured feeder, valve, responsible work order and stock batch before sharing common burdens. Keep the metered total and inventory assignments for every participating function. If a physical driver cannot represent the actual common process and its beneficiaries, identify the amount as unallocated and hold the affected comparison. | Matched submeter and work records, stock batches and all-beneficiary ledger | pef-physical-allocation |
| allocate_delivered_heat | geothermal_heat, grid_climate | Attribute direct heat and electrical branches first. Split common heat by net energy delivered over matched time to the rooms, both greenhouses where relevant, nursery, education and offices. Account for shared distribution losses on a documented network basis. For unmatched branches use a tested physical heat-demand model that reflects actual supplied flow, temperatures, schedules and restrictions. Shared staff/visitor counts or ticket revenue do not determine climate plant heat. | Supply and return enthalpy, zone delivery meters, zone operating schedule, network losses and attribution reconciliation | eden-geothermal-supply, pef-physical-allocation |
| allocate_display_care | care_display, display_tropical_plant, supply_rainwater | Assign watering, canopy maintenance, environmental protection and replacement to the live display where those operations maintain its public service, including necessary closed hours. Separate independently managed research, conservation holdings, nursery production, crop/retail stock and off-display work. For remaining truly shared work use measured delivered volumes, served growing-space by time under matched care needs, or disjoint logged work units appropriate to the input. Allocate actual nursery activities only through transferred batches, accounting for growing requirements and output to all destinations. | Water branch volumes, bed schedules, plant labels, destination transfers, order records and allocation checks | unsd-cpc-botanical-visits, eden-living-landscapes, eden-nursery, pef-physical-allocation |
| allocate_gate_and_care_assets | grid_shared_site, etfe_cushion_asset, ventilation_asset, garden_pump_asset | Preserve direct service-zone and equipment attribution first. For genuinely shared loads use actual metered duties, comparable lit route area-time, or measured traffic only where it drives that load. Split plant equipment or fabric by physically served area, air flow, hydraulic duty or another evidenced lifetime basis. If visitor operation and unrelated plant functions share the same space, tag the service duty or duration separately before applying a common physical driver. | Operating modes, body/submeter register, plant specifications, verified useful duty and all-use denominator | eden-envelope, eden-geothermal-supply, pef-physical-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Use a matched site, enclosure and operating-period key on admissions, plant interventions, meters, transfers and residual records. Use operating and plant support periods that include seasonal care. Disclose opening pattern, weather, observed environmental and access conditions, and any persistent restriction. Treat quantity not yet confirmed as a data gap. Use separately documented zero activity only where the branch or event is demonstrably absent.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_route_power` | `open_and_visit` | Delivered grid electricity for greenhouse public access and circulation | route circuit and open status logs | Enclosure and entrance, labelled circuit, demand, occupancy time, warm-up or reset, scope of interactive utilities | Meter actual route loads across eligible use and necessary setup/reset. Split general ticket desks, independent features and special tours. | kWh | Per opening cycle and recorded circuit interval | Matched actual public access and related idle/reset | Designated enclosure/route and assigned operations | per reference flow | As-operated routine, circuit map and meter receipt |
| `cp_visits` | `open_and_visit` | Delivered admitted tropical botanical display greenhouse visit | controlled gate, direction and visit reconciliation | Visitor anonymized event, route, time and direction, role, group entrants, route availability, repeated entry and evidence coverage | Count actual verified entry/use and link to permitted route window/log of conditions. For counter-based totals, record two-way calibration and observed ordinary visits, and explain classification and uncertainty. Reject unsupported counts. | item | Per public access slot or sampled confirmed visitor window | Opening changes, closed/restricted periods and normal visits | Physical entry to named greenhouse only | per reference flow | Observed count, gate and personnel reconciliation, route status |
| `cp_geo` | `control_climate` | Geothermal heat supplied to the botanical display greenhouse | supplier heat interface and zone metering | Measured MJ or conversion basis, heat source, timestamps, supply and return if applicable, actual beneficiary feeds | Read net boundary heat meter, independently measure zone shares or prove physical split against plant deliveries and actual users. Separate external producer and utility obligations. | MJ | Per synchronized meter/delivery interval | Include relevant seasons, store changes, open/closed climate | Building heat interface with all linked users | per reference flow | Heat meter calibration, supplier receipts, topology and shares |
| `cp_climate` | `control_climate` | Delivered grid electricity for greenhouse mechanical climate control | electrical and environmental control metering | Circuit, device, control target, served zone, weather, operation and standby, supply interface | Measure actual auxiliary electricity and justify physical attribution of real mixed plant and other control duty. Separate provided heat and each co-user. | kWh | Per meter period and physical setpoint observations | Actual heating/cooling, closed operation and cycle changes | Scope of named in-use greenhouse circuit/zone | per reference flow | Controller/thermohygrometer checks, topology and utility relevance |
| `cp_mist` | `control_climate` | Delivered grid electricity for powered greenhouse humidification mist | humidifier and pump circuit ledger | Meter, duty, activated equipment, humidification zone/targets, supply water and meter scope | Submeter actual mechanical humidifier operation and verify scopes against air and water pumps. Log actual control states and supplier coverage. | kWh | Per active and inactive humidification cycle | Weather and open/closed seasonal variation | Installed humidification device and supply | per reference flow | Actual metered function, control logs and scope exclusion |
| `cp_vapour` | `control_climate` | Water evaporated from greenhouse display to air | water balance and boundary air transfer observations | Gross source, condensed/returned water, substrate moisture and tank stocks, other water routes, environmental evidence | Use measured vapour exchange or an evidence-backed physical water balance with supported air and inventory changes. Keep residual uncertainty explicit. Report actual water body/air recipient where relevant. | kg | Per representative control and water observation cycle | Matching climatic and reservoir conditions | Specific greenhouse outer air interface | per reference flow | Paired water/climate measurement evidence and justified conversion |
| `cp_rain` | `care_display` | Site-collected rainwater supplied to greenhouse irrigation and mist | water source and supplied meter | Tank/inlet/outlet, captured and supplied water, treatment, humidity/irrigation, recirculation, stock | Measure true net harvested supply and branches. Reconcile other user withdrawals, recoveries and actual delivery energy where within scope. | m3 | Per metered supply interval | All representative seasons and closure support | Site rainwater to eligible display/agreed branches only | per reference flow | Meter and tank balance, actual water origins and branching |
| `cp_mains_plants` | `care_display` | Mains water supplied for greenhouse display plant care | meter and irrigation/mist activity | Source, pipe/meter, actual charge, recirculation and use areas | Meter net potable source feeding display. Split separately actual water demand and supply paths and compare against utility totals. | m3 | Per supply event or meter period | Actual same demand/utility period | Separate plant care supply only | per reference flow | Dated calibrated reading, supply proof and branch map |
| `cp_mains_route` | `care_display` | Mains water for public greenhouse route cleaning | route-cleaning water use | Water source, fixtures/area, cleaning runs, timed draw and meter | Directly meter water to eligible cleaning or use onsite documented flow and duration with validation. Exclude additive uses outside declared route. | m3 | Per cleaning run or meter period | Matched reset and public access use periods | Named enclosure route cleaning points | per reference flow | Draw test, cleaning area and verified allocations |
| `cp_watering` | `care_display` | Delivered grid electricity for greenhouse irrigation pumping | pump energy, irrigation and circulation log | Pump/device and status, water batches, controls, assigned resource scope, metered duty | Use actual pump/treatment readings and test allocation against measured branch operation. Reconcile reused water pump loads separately from fresh source supply. | kWh | Per irrigation cycle or circuit window | Matched water and mechanical observation cycles | Irrigation supply and supporting plant | per reference flow | Calibrated meter, operation cycle and no duplicated load |
| `cp_living_plants` | `care_display` | Living potted tropical display plant transferred to the greenhouse | specimen procurement, transfer and life ledger | Batch/specimen, supplier, propagation and location, size, life and actual display uses | Identify actual procured or transferred stock and assign retained plant lifecycle demand to this display once. Reconcile nursery handoff and off-display uses. | item | Per specimen/batch transfer and periodic asset check | Datasets, stocks and supported life cycle | Plants actually used by eligible display | per reference flow | Plant accession records, nursery inventory and life evidence |
| `cp_soil_media` | `care_display` | Peat-free growing medium for greenhouse display | growing media purchase and used quantity | Stock, composition, used or held as wet/dry, packaging and previous nursery plant transfer | Determine actual net used media through tared weighing, preserving stock changes and subtracting any duplicate already in plant supply. | kg | Per potting/replacement batch | Actual work generating replenishment and later retained media | Only actual eligible greenhouse display inputs | per reference flow | Supplier formulation, batch weights, plant boundary and return |
| `cp_plant_feed` | `care_display` | Granular compound NPK fertilizer for botanical display plants | actual feed label and net issue ledger | Formulation, application record, concentration, crop/bed, net mass and leftover | Weigh actual formulated product net of packaging and record bed allocation. Link elemental nutrient loads and fate if salient by documented conditions. | kg | Per application batch | Relevant cultivation cycle and carryover | Display-only actual fertilizers selected | per reference flow | Supplier label, calibrated balance and verified application |
| `cp_drain` | `care_display` | Greenhouse wastewater transferred to sanitary sewer | drain metering and sewer confirmation | Outlet, physical volume, treatment provider, other irrigation drain fate, condensate and storage | Measure actual outbound sewer discharge or establish compatible physical balance with route confirmation. Keep direct environmental flow independent when applicable. | m3 | Per actual collection/discharge period | Matching supply, storage and operation durations | Verified sewer outlet serving eligible display | per reference flow | Outlet map, metering and actual receiver |
| `cp_prunings` | `care_display` | Separately collected horticultural plant clippings from the greenhouse | net green material collection and treatment | Origin batch, storage and moisture, disposed or composted, transfer weight and handler | Weigh actual separate pruning waste net of container. Reconcile in-place mulch, storage and downstream receiver or actual internal treatment. | kg | Per collection and actual shipment | Care, retained stock and removal event windows | Greenhouse display prunings actually collected | per reference flow | Tare records and waste management route |
| `cp_spent_media` | `care_display` | Spent greenhouse growing medium transferred to a waste handler | exhausted media and treatment tracking | Media type/mass/moisture, retained or emptied share, actual receiver and mixing | Take tared mass for physically isolated waste batch. Keep mixed treatment on one linked route and record reuse and retained quantity separately. | kg | Per media replacement or pickup | Actual media cycle and waste transfer | Attributable display bed or container medium | per reference flow | Procurement and mass-balance records, disposal receipt |
| `cp_shared` | `share_assets` | Delivered grid electricity for attributable shared botanical garden functions | site meter and physical beneficiary allocation | Site and co-use boundaries, measured shares already direct, common demand and accepted beneficiary windows | Balance all meter branches including other spaces, then identify supporting common activities and validate resource relationship over same window. | kWh | Per site meter interval and event window | Normal service, closed plant-support and other simultaneous activity | Only real public display common support | per reference flow | Main/branch reconciliation and physical driver evidence |
| `cp_envelope_life` | `share_assets` | Installed ETFE cushion for a botanical display enclosure | enclosure inventory and condition history | Enclosure material and ID, coverage, installation, technical life, renewal and actual conditions | Track actual structure, documented lifespan and shared service. Verify covered fraction and separately recorded replacement/end-of-life. | item | Per installation, maintenance or replacement | Actual environmental and compatibility history through life | Specific greenhouse cover, no blanket material assumptions | per reference flow | Supplier/bill/condition and retirement evidence |
| `cp_fan_life` | `share_assets` | Installed greenhouse ventilation fan | ventilation asset register and duty | Fan assembly, associated zones, maintained hours/load, installation/services, retirement | Use observed fan service and retained model life records on same duty basis. Apply documented shares and avoid component/disposal duplicates. | item | Per checked asset duty and renewal | Assigned participating use and life | Installed mechanical ventilation equipment actually used | per reference flow | Asset ID, roster and maintenance records |
| `cp_pump_life` | `share_assets` | Standalone pump installed for display greenhouse irrigation | pumping asset and availability history | Unit model, active duties, compatible lifetime support, supplier and overlapping installation | Record actual water service against pump physical use and useful life. Reconcile any supplier assembly or prior burden already modelled. | item | Per observation and repair/replacement | Complete documented lives or disclosed comparable scenario | Standalone site pumps for qualifying enclosure | per reference flow | Pump supply record, duty, repair and retirement |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| eligible_visits | accepted_greenhouse_visit | Let N equal the integer count of whole eligible visitor windows in the reconciled reporting period. Count only each verified eligible visitor and visit window with admission to the usable display. Require N greater than zero for normalization. | Matched entry and exit logs, sampling checks, closure and failure log, unique person-window criteria | N completed visits | unsd-cpc-botanical-visits, eden-rainforest-display, eden-general-access |
| normalization | all inventory rows | Calculate each separately attributable foreground and linked provider quantity divided by N. Include direct and justified allocated readiness, committed failures and routine care that support the same eligible service over the representative window. Reconcile atypical closed periods to the supported service over an explicitly matched period where justified, or separate their evidenced functions. With no eligible visits and no verified matched delivery window, report the held activity or separate function without a per-visit result. | Exchange ledger, eligible visits, near-term readiness and continuing care, closure decisions, physical attribution | Actual quantity per delivered visit | pef-physical-allocation |
| joint_reconciliation | geothermal_heat, grid_climate, grid_humid_mist, grid_irrigation, grid_public_route, grid_shared_site | Subtract directly assigned and otherwise isolated loads from a compatible measured total. Multiply the physically common remainder by eligible driver units divided by all user units on the identical measurement and time basis. Require a positive total driver and reconcile direct, allocated, excluded and unresolved amounts. For hot-water networks, derive net delivered energy from measured flow and supply/return conditions on compatible intervals. Record onsite fuel or bought alternatives separately where used. | Actual heat and electrical meters, loading intervals, interacting zones and beneficiaries, temperature/flow, boundary assumptions tested | Net delivered heat by source and disjoint device/site electricity | eden-geothermal-supply, pef-physical-allocation |
| water_stock_fate | supply_rainwater, supply_mains_display_water, supply_mains_route_water, sewer_drainage, evaporated_display_water | Reconcile external water and liquid inputs plus opening tank and relevant plant/substrate water with actual sewer volume, direct discharge by receiving environment where present, moisture exported in removed stock, verified net vapour release, and closing stock. Register physically distinct groundwater, water treatment and actual relevant aqueous contaminant exchanges if present. Treat onsite rainwater as a supplied product only from a separately delimited collection/supply process. Reconcile that linked process with the site's intake and collection energy, with the resource basis stated once. Water re-circulated internally or condensed and returned is neither a new input nor a direct release. Never force a missing balance residual into a specific release. Match wastewater foreground to its actual operator and remove overlapping treatment inventory. | Metered source/circulation/drain flows, opening and closing stocks, spray/evaporation evidence, moisture studies, treatment and recipient verification | Net measured intake, distinct actual residual transfers/releases and balance closure or documented uncertainty | eden-historic-water, pef-physical-allocation |
| lifetime_shares | display_tropical_plant, etfe_cushion_asset, ventilation_asset, garden_pump_asset | Multiply each verified supplying or capital item burden by its eligible contribution in the covered period divided by that same item's supported total lifetime contribution on the same basis. Use display specimen-days, equivalent covered area-time or actual duty for each applicable item. Check positive lifetime denominator, actual transfers and life evidence. Keep lifetime production/treatment coverage consistent with links and assign each upstream purchase or internally propagated replacement, and each end-of-life route, once. | Supplier/plant accession files, flow history, beginning and ending stock, component bill, duty and replacement cases | Life-attributed plant or equipment fraction per study period | eden-nursery, eden-envelope, pef-physical-allocation |
| materials_residuals | media_peatfree, npk_display_feed, green_prunings, spent_growth_medium | Reconcile kept, newly added, internally reused and externally removed stock with actual recipient and treatment. Keep materials, removed biomass/water and direct environmental releases distinct. If composition indicates actual material emissions across environmental boundaries, identify the discharged substance and inventory basis separately with evidence. No default biogenic removal, fertiliser loss, composting share or avoided-treatment credit can substitute for it. | Product/stock records, tare and data basis, measurement of relevant emissions, documented destination | Actual per-period material intake and residual exchanges before normalization | eden-living-landscapes, pef-physical-allocation |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| visits_and_display | admitted cohort and enclosure | Retain the declared entry and eligible route, operating envelope, actual opportunity to use the living display, reasons for closure or denial, and the uniqueness validation. Compare counting controls against observed traffic and disclose error and missing days. | Route plan, opening/closure records, calibrated admissions or sampling, days and condition coverage |
| representative_period | care, environment and utilities | Demonstrate covered seasons, open and out-of-hours plant support, utility/window alignment and unusual operating restrictions. Record actual microclimate and route settings and account for absent or supplemental water and heat sources. | Climate control records and observations, separate actual utility and operator logs, local season data |
| living_collections_and_assets | plants and durable stock | Distinguish display from independent conservation, nursery destinations and site work. Document condition, species/size when material, process-aligned stock/lifetime, inter-zone duties, maintained boundaries and asset scope. Reconcile stock and replacements. | Work plans, transfers, life and weather impacts, inventory/maintenance records and documented cutoff |
| residuals | direct and upstream water/material effects | Identify actual transfer destination, water source, onsite and external treatment boundary and applicable environment releases. State verified missing identity, less certain quantities and unresolved balances. | Matched meters, samples, physical checks, waste tickets and operator evidence |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_visit_boundary | open_and_visit, accepted_greenhouse_visit | Verify actual usable designated indoor live plant display access and documented count controls, with no ticket-holder shortcut. Reject counts of whole-garden sales without verified greenhouse allocation, duplicates, separate guided products, closures, non-qualifying restrictions and staff movements. | unsd-cpc-botanical-visits, eden-rainforest-display, eden-general-access |
| verify_plant_beneficiaries | care_display, display_tropical_plant, share_assets | Verify plant-stock transactions, normal closed-hours supported display care and positive equivalent lifetime duty. Separately evidence any independent conservation, research, retail production and nursery output serving other facilities. Where inseparable, hold unsupported attribution. | eden-nursery, eden-living-landscapes, eden-envelope, pef-physical-allocation |
| verify_heat_delivery | geothermal_heat, grid_climate, grid_shared_site | Validate unique output and power meter boundaries, fuel types, delivered heat and all recipients on the matched operating period. Check that common utility losses and provider overlaps are reconciled. No operator headline savings, design figures or temperature advice substitute for actual resource evidence. | eden-geothermal-supply, eden-rainforest-display, pef-physical-allocation |
| verify_water_recipient | supply_rainwater, supply_mains_display_water, supply_mains_route_water, evaporated_display_water, sewer_drainage, green_prunings, spent_growth_medium | Verify actual source-specific supplies, recirculation, tank and media changes, sewer connection/treatment or actual air/water environmental recipient. Preserve physical bases and any measured emissions. Waste onsite treatment and exported waste treatment are separate. A historic site table or unidentified mass-balance difference does not establish a greenhouse source mix or discharge. | eden-historic-water, eden-living-landscapes, pef-physical-allocation |
| verify_comparability | results | Require stated and comparable enclosure and plant display type, visitor accessibility and interpretation, seasonal and conditioning scope, operational state, eligible visitors and allocable common services before comparison. Disclose actual visit duration and service conditions as qualifiers when available. | unsd-cpc-botanical-visits, eden-rainforest-display, eden-general-access, pef-physical-allocation |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Destination-operated tropical greenhouse living plant display and actual public admission |
| downstream_use | Model an independently identified visit element in a defined study, or compare compatible display visits under stated conditions |
| allowed_use | Same or comparable enclosure, living exhibit, admission, time boundary and service condition with supported physical flows |
| excluded_use | Generic zoo or reserve, whole-garden ticket, plant nursery sales, unrelated conservation/research, premium attractions or travel footprint |
| required_metadata | Site/enclosure, declared public route, count period and evidence, actual envelope/climate and water, plant beneficiaries, meter boundaries, lifecycle scope and treatment |
| required_quality_disclosure | Missing actual activity and identities, meter/counter quality, allocating criteria and all-beneficiary coverage, unmatched data, time and season conditions |
| update_trigger | Substantial change in measured access, enclosure or living display, provider, irrigation/climate system, conservation use or study scope |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-botanical-visits | official_guidance | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, PDF p. 527 (96421–96422). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Operations, access/visiting and conservation or maintenance in garden services and separate reserve activity. |
| eden-rainforest-display | literature | Eden Project, “Rainforest Biome”, Inside the Biome and accessibility/visitor conditions. https://www.edenproject.com/whats-here/rainforest-biome | Actual indoor public botanical walk, living collection and designated optional route conditions. Visitor guidance is no universal thermal target or actual count. |
| eden-general-access | literature | Eden Project, “Book”, admission and Rainforest Biome add-on terms. https://www.edenproject.com/book | Whole-site admission and optional premium activity. Does not establish actual component-level admissions or public aggregate thresholds. |
| eden-geothermal-supply | literature | Eden Project, “Geothermal energy heats the Eden Project in UK first since 1986”, 22 May 2024, first winter and network recipients. https://www.edenproject.com/media-relations/geothermal-energy-heats-the-eden-project-in-uk-first-since-1986 | Actual delivered heat from one system to multiple separately named beneficiaries. No fuel or emissions defaults or transferable network share. |
| eden-historic-water | literature | Eden Project, Sustainability Report 2010/11, PDF p. 32, water sources and use. https://www.edenproject.com/sites/default/files/2021-06/eden-project-sustainability-report-2010-11.pdf | Historic operation used rainwater for display planting irrigation and humidification. Site-level values and historic sourcing are not current flow quantities. |
| eden-living-landscapes | literature | Eden Project, Director of Horticulture recruitment pack, November 2024, PDF p. 14, horticultural area and role responsibilities. https://www.edenproject.com/sites/default/files/2024-11/Director%20of%20Horticulture%20Nov%202024%20Final.pdf | Identifies plant husbandry and separate operating systems/areas at one organisation. No step frequency, growth material/fertiliser recipe or consumption factor. |
| eden-nursery | literature | Eden Project, “Growing Point plant nursery”, heat and nursery different output uses. https://www.edenproject.com/projects/nature-and-conservation/growing-point-plant-nursery | Replenishment and transfers to multiple garden locations and other uses. No delivered display share or service life inferred. |
| eden-envelope | literature | Eden Project, “Architecture”, the Biomes and enclosure specification. https://www.edenproject.com/about-us/architecture | Actual ETFE enclosure example for capital inventory applicability. No mandatory material, quantity or useful life. |
| pef-physical-allocation | method_factor | European Commission Recommendation (EU) 2021/2279 corrected consolidated version, Annex I §4.5, PDF pp. 87–88. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Subdivide joint production first and use defensible physical relationships for remaining multiple served functions. |
