---
pcr_id: pcr.community-social-and-personal-services.other-services.pressing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Standalone steam pressing of woven trousers

## 1. Scope and Applicability

This PCR covers separately ordered professional steam pressing of one clean, dry-as-received pair of ordinary woven trousers. The garment's care instruction must permit the chosen steam and contact treatment. A staff operator uses a professional steam iron and a heated vacuum table to remove undesired wrinkles and set or retain a crease only where specified. The scope includes a documented electrically generated steam supply or a compatible metered steam connection. Ajit's Laundry separately offers steam pressing and dry cleaning for trousers. White Collar Cleaners lists a press-only service for slacks and requires garments to arrive clean. These operator sources establish a service purchased separately. The equipment chain is supported by Electrolux Professional's FIT2A and FIT2B technical sheet; the operators' offerings alone do not identify their installed equipment. Sources: `unsd-cpc3-pressing`; `ajit-press-only`; `whitecollar-press-only`; `electrolux-fit2`.

Include receipt and condition recording, arrangement on the press surface, localized steam/contact passes, vacuum removal of surface moisture, cooling, checking, actual re-press where required, staging and physical handover at the declared outlet. Exclude the preceding wash or dry clean, spot removal, water-bath finishing, garment alteration, dyeing, pleat reconstruction, fusible-lining repair, permanent finishing, and household or self-service pressing. Pressing performed within a dry-cleaning or laundry order is part of that product system. Exclude damp or dirty incoming garments and eligible garments with missing care evidence until verified. Dedicated cabinets, mannequin finishers and standalone tumble drying fall outside this pressing route. Sources: `unsd-cpc3-pressing`; `ginetex-care`; `niosh-pressing`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.pressing-services |
| classification_refs | CPC 3.0 97140, narrower. The frozen notes include pressing of apparel and other textile articles. |
| covered_products | Standalone attended steam-contact pressing of steam-compatible clean dry woven trousers on a heated vacuum table, including its actual service handover. |
| excluded_products | Bundled cleaning finishes, laundering or solvent cleaning, spotting, upholstery, specialty or unsuitable garments, dry-only ironing and other garment finishing technologies. |
| representative_product | One customer's eligible woven trousers pressed to the recorded appearance, crease and condition and handed back once. |
| production_route | Separate press-only order and garment inspection → arrangement and steam/contact pressing → vacuum moisture removal and cooling → inspect or repeat → hold and hand over. |
| market_state | Independently agreed end condition reached and accepted trousers handed back to the customer or named collection agent. Garments still held are work in progress. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Restore the agreed surface appearance and shape of one eligible pair of trousers through standalone steam pressing. |
| How much | One pair of trousers is one garment and one service item. Count the pair as a whole regardless of legs, panels, passes, crease count, garment mass or invoice lines. |
| How well | At cooling and the actual release inspect waist, legs and hems against the agreed smoothing and crease pattern and recorded intake condition. Verify dryness by the recorded endpoint test and check for new gloss, marks, colour change, tramlines, distortion, print-through or damage. Include defect rework and record accepted intake defects and any residual limits. No cleaning or spot-removal performance is implied. |
| How long or cycle | One traceable garment order from physical receipt through documented handover. The record includes press setup, heated contact and vacuum time, repeat or rejected attempts and actual custodial holding period. Separate downstream transit beyond the declared handover. |
| reference_flow_link | `accepted_press_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed standalone steam pressing of one pair of woven trousers |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Separate press-only order and unique garment ID; site and reporting period; article construction and fibre class; clean dry receipt and care permission; specified crease and visible appearance; rejected intake and pre-existing defects; actual iron/vacuum configuration and steam source; selected garment-compatible treatment and measured duty; success and repeat history; dryness and integrity acceptance; actual custody end and handover; utility boundary and lifetime attribution. |

The unit alias item denotes one Item(s) in the Units of items group. A measured garment weight may help compare article classes or interpret surface moisture, but only accepted and handed-back pairs determine the reference count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `one_garment_basis` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each unique eligible pair at accepted physical handover once. Track components and service attempts by identity, with rollover of pending items. Neither the number of iron contacts nor a quoted bundle establishes the reference. |
| `steam_energy_basis` | steam and condensate measurement | Energy | MJ | Record mass and state at the actual supply and return boundaries. Convert gauge to absolute pressure for property calculations, differentiate liquid, saturated dry, wet and superheated states, and use steam quality when needed. Obtain specific enthalpies on the same reference convention using IAPWS-IF97 or an equivalent documented table; retain original values. Unit conversion is not a substitute for steam state evidence. |
| `electricity_and_water_basis` | utility meters and liquid transfers | Energy and mass | MJ and kg | Convert metered electricity exactly at 3.6 MJ per kWh. Retain actual water, drain and condensate volume or mass and measure or justify density at the applicable condition for conversion. Measure steam generation electricity separately when metered, or jointly with the iron and table under one bounded feed and divide only when there is demonstrated physical attribution. |
| `finish_state_basis` | garment condition | Item condition and phase state | item | Log before/after garment condition in compatible illumination and viewing position. Agree crease placement and feasible dryness criterion for the fibre and construction. If the criterion uses mass or moisture, retain a comparable conditioned measurement and method, including cooling and elapsed time. Heat, steam, and contact records alone cannot substantiate a successful finish. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer-owned ordinary woven trousers already clean, dry and cleared for the declared steam/contact process, checked at physical receipt. |
| starting_condition_role | Binds garment custody and care, crease request, baseline defects and item count. Upstream textile manufacture and prior cleaning remain outside the pressing service. |
| product_classification_scope | Separately supplied steam-contact garment pressing with thermal and vacuum conditioning and actual handover, independent of any cleaning process. |
| recursive_input_rule | Additional passes and correction attempts on the same trousers stay within the order. A job routed to a separate external finisher must be distinguished; this route requires the core pressing activity and primary utility data at the declared site. |
| upstream_dataset_requirement | Link actual electricity, purchased steam when used, external water makeup, material and treatment suppliers, relevant packaged or returned carriers, equipment manufacture and actual disposal. Identify external heat technology and heat/condensate cut. |
| disclosure | Site, period, garment and boundary evidence, steam topology and enthalpy convention, water fate, equipment and vacuum, custody and retry records, coverage, allocation and exclusions. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `standalone_service_cut` | all eligible orders | Trace the independent service line, initial clean condition and unique garment through the real site. Do not distribute cleaning burdens into the press-only order. Required press prep, handling, cooling, hanging and temporary custody up to actual handover stay inside. Site support and failed/repeated work belong to the relevant order cohort. Customer transport and separately modelled downstream transport fall outside this cut. | `unsd-cpc3-pressing`; `ajit-press-only`; `whitecollar-press-only` |
| `steam_supply_boundary` | electric generation and imported steam | Verify supply, actual hot/cold loops and drains. For internal electric generation account for measured grid electricity, makeup, actual auxiliary feeds, and the attributable discharge. Track internal steam and condensate at the equipment cut and cancel the matched transfers in the whole service. For purchased steam record the metered mass, thermodynamic state, supplier and proven return, then use one compatible upstream steam representation with that boundary. Record separate onsite device power and additional site water where present. Avoid adding underlying supplier fuel or water a second time. Unresolved origin, site heat not in the declared electric/purchased route and unsupported assumed condensate return are outside a complete result. | `electrolux-fit2`; `doe-condensate`; `iapws-if97` |
| `water_and_air_fate` | boiler, iron, vacuum and cooling | Reconcile boiler makeup, purchased steam, internal steam use, condensate reuse/return, fresh sprays, actual blowdown, changed stock, apparel moisture and evaporation with measured branches. Separate any actual held or discharged condensate from hypothetical return. Account for moist air where attributable water is evidenced; keep room airflow separate from emitted mass. Link sewer or collection treatment for drain water, boiler impurities or consumed chemicals with actual routing. A vacuum fan's airflow alone is not water evaporation. | `electrolux-fit2`; `doe-condensate` |
| `finish_and_asset_cut` | garment processing and enabling assets | Include actual soleplate heat, vacuum, any verified air actuator, cover/press cloth and consumed material, handling fixtures, lighting, ventilation and documented maintenance. Include attributable equipment and premises manufacture, installation, repair, replacement and retirement. Preserve repeat checking and failure burdens. Count each actual issued/replaced material atomically and add separate identified material and receiving-compartment exchanges if missing from the cards. Supplies and retirements inside an existing equipment inventory must not be counted a second time. | `niosh-pressing`; `electrolux-fit2`; `ginetex-care`; `ilcd-allocation` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `receive` | Standalone order intake and condition check | required | Verify garment identity, clean dry state, press-specific suitability and requested crease. | foreground preparation | per reference flow |
| `steam` | Steam supply and condensate boundary | required | Use metered internal electric generation or verified purchased supply with documented water and return. | foreground utilities | per reference flow |
| `press` | Steam-contact pressing, vacuum and cooling | required | Garment-compatible steam iron plus heated vacuum table; count actual repeat operations. | foreground garment treatment | per reference flow |
| `handover` | Finish inspection, held custody and handover | required | Link actual passed condition and physical handover; record failure and carryover. | reference service output | per reference flow |
| `assets` | Site support and equipment lifetime | required | Physically attribute utilities, enabling assets and maintenance for declared operation. | foreground capital and support | per reference flow |

Cards identify single exchanges; qualifying routes and actual operations determine which conditional rows are present. Distinct physical transfers that remain inside the same foreground scope are paired for reconciliation and cancel in its aggregate.

### Process: Standalone order intake and condition check (`receive`)

#### Inputs

##### Product flows

###### Customer-owned clean dry woven trousers (`customer_trousers`)

Count and identify incoming trousers and record condition, ownership, tags, agreed crease and any intake rejects. No clothing manufacture is assigned to this service.

- Selected flow: Customer-owned clean dry woven trousers
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_items.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_items`
- Sources: `unsd-cpc3-pressing`; `whitecollar-press-only`

###### Paper garment identification tag (`paper_job_tag`)

Weigh the paper tag actually used or obtain supplier net mass. Allocate reusable tags by actual use where relevant; other substrates and fasteners are separate.

- Selected flow: Paper garment identification tag
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_materials.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_materials`
- Sources: `niosh-pressing`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

#### Outputs

##### Product flows

###### Woven trousers cleared for steam pressing (`cleared_trousers_out`)

Transfer only garments cleared for the applicable steam/contact treatment, with the separate press-only job identifier and intake condition intact.

- Selected flow: Woven trousers cleared for steam pressing
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_items.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_items`
- Sources: `ginetex-care`; `whitecollar-press-only`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

### Process: Steam supply and condensate boundary (`steam`)

#### Inputs

##### Product flows

###### Delivered grid electricity (`boiler_power`)

Use metered electricity for actual standalone or integral electric steam generation when separately measured. If base feed is jointly metered with station power, represent it once in the combined station-power row and retain meter scope.

- Selected flow: Delivered grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per reference flow from cp_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_power`
- Sources: `electrolux-fit2`

###### Water supplied to the steam generator (`boiler_makeup`)

Count actual external makeup at its supply boundary and declare water source and conditioning. Recovered condensate feeding the same generator is a transfer, not additional extraction.

- Selected flow: Water supplied to the steam generator
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water`
- Sources: `electrolux-fit2`; `doe-condensate`

###### Sodium chloride for water softener regeneration (`softener_salt`)

Only for an actual onsite ion-exchange regenerator with identified salt use. Attribute recorded chemical and effluent; do not assume water pretreatment from installed steam equipment.

- Selected flow: Sodium chloride for water softener regeneration
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_materials.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_materials`
- Sources: `doe-condensate`

###### Purchased process steam delivered to the press route (`imported_steam`)

Measure gross steam supplied at the declared incoming boundary. Record return, state and net enthalpy for matching supplier data. If a provider dataset is quoted per net MJ, convert this same exchange for that link without adding a second heat input.

- Selected flow: Purchased process steam delivered to the press route
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water`
- Sources: `electrolux-fit2`; `doe-condensate`; `iapws-if97`

###### Steam-system condensate (`steam_reused_condensate`)

Measure liquid from the station returned to the steam subsystem before forwarding to the boiler, adding to storage or returning externally. Match press_condensate_out only at the declared internal cut.

- Selected flow: Steam-system condensate
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water`
- Sources: `doe-condensate`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

#### Outputs

##### Product flows

###### Steam delivered internally to the press station (`station_steam_out`)

Record metered or reconciled steam transmitted to the station. State, losses and allocation distinguish it from gross purchased steam or generation load.

- Selected flow: Steam delivered internally to the press station
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water`
- Sources: `electrolux-fit2`; `iapws-if97`

###### Steam-system condensate returned to the external supplier (`supplier_condensate`)

Only when physically exported back to the supplier. Record matching state and mass as an actual return and use supplier treatment of that return without a duplicate avoided-water or heat credit.

- Selected flow: Steam-system condensate returned to the external supplier
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water`
- Sources: `doe-condensate`; `iapws-if97`

##### Waste flows

###### Electric boiler blowdown water (`plant_blowdown`)

Measure direct blowdown or boiler drainage by route and identify the actual endpoint. Keep disconnected condensate drain separate.

- Selected flow: Electric boiler blowdown water
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water`
- Sources: `electrolux-fit2`; `doe-condensate`

###### Nonreturned ironing-system condensate to treatment (`discarded_condensate`)

Record condensate that was physically collected and goes to drain/treatment rather than the supplier or generator, with actual discharge and treatment boundary.

- Selected flow: Nonreturned ironing-system condensate to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water`
- Sources: `doe-condensate`

###### Spent sodium chloride regenerant solution (`softener_effluent`)

When an actual softener is regenerated and this stream occurs, capture measured collected/brine wastewater and route; include actual concentration diagnostics if needed.

- Selected flow: Spent sodium chloride regenerant solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water`
- Sources: `doe-condensate`

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

### Process: Steam-contact pressing, vacuum and cooling (`press`)

#### Inputs

##### Product flows

###### Woven trousers cleared for steam pressing (`cleared_trousers_in`)

Link physical items to cleared_trousers_out and maintain custody at all processing attempts. Do not treat repeats as additional received garments.

- Selected flow: Woven trousers cleared for steam pressing
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_items.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_items`
- Sources: `ginetex-care`; `niosh-pressing`

###### Steam delivered internally to the press station (`station_steam_in`)

Match station_steam_out at recorded meter and pressure/state boundary; trace point-of-contact injection separately from condensate-forming exchange.

- Selected flow: Steam delivered internally to the press station
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water`
- Sources: `electrolux-fit2`; `iapws-if97`

###### Delivered grid electricity (`station_electricity`)

Meter actual soleplate heater, table heater, vacuum fan, control and standby. Include the boiler on this row only when on the same unresolved common feed and omit duplicate submeter claim. Site compressor power stays separate if independently measured.

- Selected flow: Delivered grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per reference flow from cp_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_power`
- Sources: `electrolux-fit2`

###### Externally supplied compressed air (`purchased_compressed_air`)

Only for verified actuators using purchased air, measured or billed at declared pressure, temperature and volume basis. With on-site generation model the compressor inputs and keep the air internal.

- Selected flow: Externally supplied compressed air
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from cp_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_power`
- Sources: `electrolux-fit2`

###### Supplied tap water (`spray_water`)

Weigh or meter actual water used separately for local moistening or conditioning a press cloth. Garment must be clean and dry at intake. Equipment steam makeup is recorded separately.

- Selected flow: Supplied tap water
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water`
- Sources: `ginetex-care`

###### Cotton pressing cloth (`cotton_press_cloth`)

If the process uses a cotton cloth to protect the garment, attribute actual material over its recognised uses and incorporate verified cleaning/retirement. Other cloth identity requires its own row.

- Selected flow: Cotton pressing cloth
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_materials.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_materials`
- Sources: `ginetex-care`; `niosh-pressing`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

#### Outputs

##### Product flows

###### Steam-pressed woven trousers (`pressed_trousers_out`)

Transfer by unique garment ID after the actual attempts and physical cooling. Inspection and return confirmation occur in handover.

- Selected flow: Steam-pressed woven trousers
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_items.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_items`
- Sources: `niosh-pressing`; `electrolux-fit2`

###### Steam-system condensate (`press_condensate_out`)

Measure the liquid collected at the station and transferred to the steam subsystem. Match steam_reused_condensate while tracking any distinct direct local drain separately.

- Selected flow: Steam-system condensate
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water`
- Sources: `electrolux-fit2`; `doe-condensate`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

###### Water vapour to air (`press_water_vapour`)

Use independently reconciled net water removal at the equipment boundary or measured net moisture flux on the actual exhaust. Do not substitute exhaust volume, use room background as added vapour, or count condensate and retained garment water in this flow.

- Selected flow: Water vapour to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water`
- Sources: `electrolux-fit2`; `doe-condensate`

### Process: Finish inspection, held custody and handover (`handover`)

#### Inputs

##### Product flows

###### Steam-pressed woven trousers (`pressed_trousers_in`)

Match pressed_trousers_out. Verify cooled, dry, undamaged inspection outcome with custody state before adding the garment to actual handover.

- Selected flow: Steam-pressed woven trousers
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_items.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_items`
- Sources: `niosh-pressing`

###### Low-density polyethylene garment cover (`polyethylene_protective_sleeve`)

Include only actually supplied covers with verified polymer identity and net weight. Separate other polymers or secondary materials and document reusable issue/return.

- Selected flow: Low-density polyethylene garment cover
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_materials.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_materials`
- Sources: `niosh-pressing`

###### Steel wire garment hanger (`trouser_hanger`)

Measure actual hanger mass issued or attributable to observed custody use; for recovery and reuse reconcile lost, returned and retired items across actual cycles.

- Selected flow: Steel wire garment hanger
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_materials.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_materials`
- Sources: `niosh-pressing`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

#### Outputs

##### Product flows

###### Completed standalone steam pressing of one pair of woven trousers (`accepted_press_service`)

Reference amount 1 item: one accepted pair already physically handed back, with documented final appearance, crease and dryness.

- Selected flow: Completed standalone steam pressing of one pair of woven trousers
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Generic (`generic`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_items`
- Sources: `unsd-cpc3-pressing`; `ajit-press-only`; `whitecollar-press-only`

##### Waste flows

###### Discarded paper garment identification tag (`discarded_paper_tag`)

If discarded at the shop, account for weighed or substantiated per-unit paper residue and actual treatment; avoid counting tags leaving with the recipient as shop waste.

- Selected flow: Discarded paper garment identification tag
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_materials.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_materials`
- Sources: `niosh-pressing`

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

### Process: Site support and equipment lifetime (`assets`)

#### Inputs

##### Product flows

###### Delivered grid electricity (`site_support_power`)

Meter physically attributable lighting, shop ventilation, order equipment and any actual shared electrical plant after excluding separately measured process loads.

- Selected flow: Delivered grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per reference flow from cp_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_power`
- Sources: `ilcd-allocation`

###### Delivered grid electricity (`air_compressor_power`)

Where compressed air is generated on site, attribute measured compressor electricity and actual supply losses on matching airflow and duty, once. Do not also record purchased air for the same supply.

- Selected flow: Delivered grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per reference flow from cp_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_power`
- Sources: `electrolux-fit2`

###### Heated vacuum ironing table (`vacuum_table_asset`)

Use installed configured mass and reconciled lifetime activity share. Include supplied integrated generator, iron or vacuum assembly within this asset where part of its upstream inventory.

- Selected flow: Heated vacuum ironing table
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_assets.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `electrolux-fit2`; `ilcd-allocation`

###### Professional steam iron (`steam_iron_asset`)

Include a separately purchased or replacement iron only if the measured configuration or supplier asset coverage distinguishes it. Attribute actual lifetime pressing duty.

- Selected flow: Professional steam iron
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_assets.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `electrolux-fit2`; `ilcd-allocation`

###### Stand-alone electric steam generator (`external_electric_steam_gen_asset`)

Use actual separately installed facility asset, allocated by lifetime steam duty, where steam is generated on site. Exclude from this row if built into the table or modelled in purchased steam supply.

- Selected flow: Stand-alone electric steam generator
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_assets.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `electrolux-fit2`; `ilcd-allocation`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

#### Outputs

##### Product flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `attribute_at_point_of_use` | shop and process co-use | Subdivide by ticket, item, steam branch and access to equipment submetering. Assign steam supply, drain and loss where metered. For residual shared heat use net energy or consistently metered duty; for vacuum, plate heat and compressor use measured power/duty or airflow where physically applicable; for holding and shop energy use observed time, demand or occupied area when causal. Include cleaning, other garment types and standby or documented loss in the denominator where they share the pool. Show how all shares sum to the same metered quantities. Ticket price, total sale count and nominal device capacity are not causal allocation evidence. | `ilcd-allocation`; `electrolux-fit2`; `doe-condensate` |
| `one_service_and_no_credit` | garment custody, repeats and coproducts | The garment is returned to the owner and does not earn a new-textile co-product credit. Each press-only jacket or trouser order outside the accepted cohort retains its own resource trace. A failed adjustment, trial, re-press or aborted attempt consumes inputs; assign them to the service cohort causing them, even when it produces no accepted item. Internal condensate reduces measured makeup; no parallel avoided-water or heat credit. External return is an identified supplier interface and must be consistent with the selected upstream supply system. | `ilcd-allocation`; `doe-condensate` |
| `whole_life_asset_share` | table, iron, generator and supporting assets | Attribute each asset using its period-cohort driver divided by whole-life total driver of the same boundary and units. Examples are energized table or iron hours with evidenced relation to wear, delivered steam or generation duty for the generator, air volume for a separate compressor, and occupancy time or area for appropriate site components. Include use for outside garments, bundled cleaning and actual shared nonproduction, and distinguish directly attributed maintenance. Reconcile manufacturing/installation, repairs or component changes and retirement. Carry opening cumulative, current and documented remaining activity without overlap; sum all time and route shares to 1 at retirement and correct earlier estimates as actuals develop. Unsupported life estimates, lifetime denominator or nested inventory prevent a complete capital result. | `ilcd-allocation`; `electrolux-fit2` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_items` | handover | intake, attempts, condition and released service | custody ticket, process and inspection log | unique ticket and garment key, standalone service, owner/agent class, woven construction and care/steam permission, intake state and defects, requested crease, actual passes, selection and result, inspection, repeat and reject, release time and custodian | Verify garment identity at each station, custody records and physical return, and reconcile opening and held items across periods. Inspect final appearance and dry condition against intake and agreed protocol; retain repeat or failure records. Count each unique accepted and physically released pair once; normalize all attributed exchanges using the accepted cohort. | item, min and optional kg for observations | each garment and actual event | same operating interval and reconciled work-in-progress across cutoffs | declared site, accepted press-only article cohort and handover | per reference flow | Matched order, care label or verified garment specification, inspection condition and signed or digital handover evidence. |
| `cp_water` | steam | supply, condensate, water, discharge and vapour | flow, P/T and state log, supplier and drain record | meter IDs, physical boundary, origin and topology, steam mass, absolute pressure, temperature, dryness/quality if needed, condensate return mass and state, fresh makeup and spray, actual condensate route, boiler blowdown, stock change, substrate moisture and measured net exhaust humidity/air volume where used | Measure or reconcile at close-aligned boundaries, document property-table versions and range. Trace distinct waste exits and actual supplier return, ambient makeup and stock. Measure moisture change and evaporation directly or with a bounded reconciled balance to avoid assuming all unreturned steam is atmospheric. Allocate physically and divide matched totals by accepted items. | kg, MJ, m³, °C and kPa | each metered interval, return event and site stock closure; representative moisture test | common operating interval, including start, standby and repeats | each supply/return branch plus garment and air boundaries at site | per reference flow | Valid flow instruments, stable cut and states, evidence of condensate destination, non-overlap and balance with uncertainty. |
| `cp_power` | press | electricity, standby and optional air service | electrical submeter, pressure/time and supply records | meter/branch IDs, duty and device state, operating/idle time, actual measured kWh, compressed air volume/state if relevant, supplier provenance, shared shop bills | Map station, generator, heating plate, exhaust and compressor. Meter directly or trace evidence-tested division of the same inlet meter, then reconcile the whole. Keep purchased air distinct from onsite generation. Assign same-interval burdens per accepted item count. | kWh, MJ, min, m³, temperature and pressure | logged event/interval, report bills | same-period completion and matched operation | each machine, physically attributable service pool and facility boundary | per reference flow | Meter calibration, main/feed reconciliation and disclosed allocation drivers and uncertainty. |
| `cp_materials` | receive | press cloths and table covers, tags, chemicals and waste | receipt, weigh record and use/disposal log | verified material, gross plus tare, supplier and units, actual issues/reuse or cumulative uses, waste and actual transfer route, water treatment chemical and dose where applicable | Weigh or verify supplier net quantity. Reconcile purchases/inventory, customer issue, re-use, retirement and supplier scope. Treat each actual material and its corresponding residue separately. Allocate individually per accepted item. | kg, counts and use cycles | receipt, issued event, maintenance and removal | operating period and full life where reused | each garment station, facility support and actual treatment recipient | per reference flow | Paired issue/return quantity, material identity, actual chemical and waste documentation. |
| `cp_assets` | assets | physical equipment service life | asset ledger, duty counters, supplier configuration data | serial and configured mass, integrated parts, setup and retirement dates, repairs, matching lifetime and current drivers, opening cumulative and supported remaining loads, excluded uses and end-of-life route | Record whole configuration and separate replacement/interface boundaries. Use observed duty plus actual inventory and justified residual life for identical drivers. Reconcile full lifetime shares before allocating quantities and normalizing. | kg and physical activity unit | commissioning, each event, period close and retirement | whole life; each reporting period nonoverlapping | declared site and each press/shared asset | per reference flow | Installed configuration, documented allocation fraction and source, cumulative plus previously forecast reconciliation and scope consistency. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_item_normalization` | all inventory rows | Divide each matched route quantity by the count of unique accepted, physically returned trousers in the same site and service cohort. Reconcile hanging, unidentified, held, repeat and failed orders; transfer prior-period burdens for completed held items at the same cutoff. Treat representative cohort expansion as acceptable only with actual counts, coverage and uncertainty. | cp_items; matched activity and quantity records | Exchange quantity per reference flow | `ajit-press-only`; `whitecollar-press-only` |
| `supply_return_enthalpy` | imported steam, allocated internal heat | Calculate delivered stream enthalpy transfer by summing steam feed mass times its specific enthalpy and subtracting matched physical return liquid mass times its specific enthalpy at the same supply-system boundary and enthalpy datum. Convert kJ to MJ by dividing by 1,000. Record other transfers, heat distribution and stock change separately if needed to characterize useful pressing demand. The result can convert the single metered steam exchange for a compatible net-energy supplier dataset or allocate measured onsite generation; it cannot add a heat input to the mass-based steam link or to the electricity used to generate it. A return deduction requires actual return data. | cp_water; cp_power; source property method | Supply and return mass/state and consistent net enthalpy in MJ | `doe-condensate`; `iapws-if97` |
| `water_paths_balance` | equipment and site water | In one compatible interval compare purchased steam and fresh makeup or sprays plus opening equipment/garment water stocks with measured exported return, separately collected drains and blowdown, directly measured or evidenced net vapour, moisture carried out and closing stocks. Account for water retained in each transfer once. At the station reconcile supplied steam to collected return, net atmospheric removal and retained or drained water. Internal recycling cancels in a whole-site balance. Carry the signed unresolved residual with uncertainty and investigate; do not automatically assign it to water vapour or sewer. | cp_water; cp_items; cp_materials | Water and condensate quantities by actual source and exit | `doe-condensate`; `electrolux-fit2` |
| `asset_lifetime_normalization` | asset and repeated-use items | Multiply each matching equipment/material mass or supplier inventory by the attributable period use divided by the whole-life use under the same physically evidenced driver. Attribute actual repairs and any losses directly where observed, preserving complete lifetime closure across all users before dividing by accepted output count. | cp_assets; cp_materials; cp_power; cp_water | Service-attributable asset quantity and reconciled lifetime record | `ilcd-allocation` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `ticket_condition_match` | garment and reference output | Require one traceable intake and handover record per accepted garment with actual care, quality and custody evidence. Report actual rejection, reruns, damage and unresolved held items. Separate bundled cleaning, noncompatible garments, reported but unobserved collection and pre-existing defects. | Ticket chain, inspection criteria and actual acceptance, and matched endpoint and period. |
| `steam_meter_match` | heat and water | Document actual steam source and states, return and disposal paths and uncertainty. With common utility meters, substantiate apportioned duty with measured evidence. Mark unresolved meter boundaries or return, pressure basis, vapor mass or water fate as missing when material. Use supplier matching and reconciliation evidence. | Meter and thermodynamic basis, installed diagrams and actual return/discharge, independently checked coverage and no repeated allocation. |
| `assets_match` | capital and maintenance | Require total lifetime driver scope, counterpart actual equipment basis and normalized run/idle/standby policy. Check shared use, recorded repairs and issued or returned carriers. Disclose all estimations, missing quantities, data gaps and treatment destinations. | Asset serial, commissioning and retirement or supported forecast, activity ledger and physical evidence for use and treatment. |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `verify_independent_scope` | all data packages | Reject absent separate standalone order, unverified clean dry intake, ineligible care instructions, undocumented technology, or mixing services associated with washing or dry cleaning. Exclude other garment categories or unsupported external routes. | `unsd-cpc3-pressing`; `ajit-press-only`; `whitecollar-press-only`; `ginetex-care` |
| `verify_handback` | reference count and service outcome | Reject zero or nonfinite accepted count, duplicate garment outputs, unverified quality or physical handover, rejection treated as completed output, presence of untraced rework and allocation from unmatched reporting periods. Check ordered crease, surface, dryness, damage and custody. A completed press pass without final handover remains an incomplete order. | `whitecollar-press-only`; `ginetex-care`; `niosh-pressing` |
| `verify_steam_and_water` | site utilities and environmental outputs | Reject missing or incompatible mass/state boundary, duplicate source steam and net heat, duplicate generator power or upstream water, unsupported assumed condensate recovery or a plant return larger than its matched supply without a documented external crossing or stock explanation. Reject unexplained difference outside supported uncertainty, using measured stock and separate cleaning load attribution. Non-detect or unknown data must not become zero. | `electrolux-fit2`; `doe-condensate`; `iapws-if97` |
| `verify_asset_and_pool` | allocated sites and equipment | Reject mismatched lifetime driver or time windows, double deployment of embedded assets and repairs, unsupported negative or excess fractions, missing other recipients in an allocation denominator, and uncoupled accepted reference denominator. Confirm closure or identify an incomplete result. | `ilcd-allocation` |
| `verify_comparable_finish` | dataset comparisons | Compare only equivalent trouser construction, acceptable care and crease result, dryness, custody and packaging endpoint, and heat/water/asset coverage. A one-item count alone establishes neither same appearance nor comparable garment size. | `ginetex-care`; `electrolux-fit2` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Supply evidenced standalone professional steam pressing per actually handed-back pair of eligible woven trousers. |
| allowed_use | Foreground service modelling for matching garment construction, condition, press configuration, flow boundary and end state in the stated context. |
| excluded_use | Bundled cleaning finishes, other textile products, quality certification, assumed restoration or longevity benefit, or comparison without compatible equipment, utilities, treatment and custody coverage. |
| required_metadata | Site and period, source and types of steam supply and return, equipment, separately sold order and count, garment care, crease, observed condition and handover, retry limits, and actual allocation. |
| required_quality_disclosure | Missing or estimated exchanges, unresolved paths and uncertainty, treatment and supplier representativeness, actual meters and linked order coverage and asset life basis. |
| update_trigger | Change of garment type, agreed finish, custodian boundary, station, heat source or return system, observed repeat/damage, or changed asset or upstream supply conditions. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-pressing | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, printed p. 531, 97120, 97130 and 97140. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=531 | Classifies pressing of apparel/textiles separately from dry cleaning and other textile cleaning. The eligible item, service offer and equipment are a restricted subset. |
| ajit-press-only | dataset | Ajit's Laundry, Price List, “Gentlemen” and “Ladies” trouser line items under Steam Press and Dry Clean, accessed 3 December 2026. https://ajitslaundry.com/prices/ | Operator offers trouser steam pressing separately from dry cleaning. Prices, actual equipment and utility quantities do not define a representative inventory. |
| whitecollar-press-only | dataset | White Collar Cleaners, Press-Only Price List, p. 1, slacks row and clean-item condition, accessed 3 December 2026. https://www.whitecollarcleaner.com/assets/docs/white-collar-press-only-price-list.pdf | Independent press-only offering for clean slacks. The PCR treats transit beyond its declared site handover separately. Actual equipment and press quality must be measured at the site. |
| electrolux-fit2 | handbook | Electrolux Professional, Vacuum Ironing Tables FIT2A / FIT2B, 438913101EN, pp. 1–2, features, connections and configuration. https://tools.electroluxprofessional.com/Mirror/Doc/ELS/PDS/PS_438913101EN_FIT2A_FIT2B_EN.pdf?version=1751162229 | Primary technical description of heated vacuum surface, steam iron, alternative integral boiler or steam/condensate connection, drain and configuration-specific compressed air. Ratings and design features are not observed use. |
| ginetex-care | official_guidance | GINETEX, Care symbols, “Ironing care instructions and symbols,” accessed 3 December 2026. https://www.ginetex.net/GB/labelling/care-symbols.asp | Care-label-based temperature, steam restriction, pressure sensitivity and protective cloth. Use actual garment care instructions; no universal temperatures, times or quality thresholds are adopted. |
| niosh-pressing | literature | NIOSH, Control of health and safety hazards in commercial drycleaners, DHHS (NIOSH) 97-150, 1997, “Typical Drycleaning Process” (§ Pressing) and “Control of Ergonomic Risk Factors” (§ Pressing Operations and § Garment Bagging). https://archive.cdc.gov/www_cdc_gov/niosh/docs/97-150/default.html | Observed trouser and garment finishing workflows, hanging, steam contact, hand correction and handling. Physical operations only; the study is not proof of a standalone sale or representative use factors. |
| doe-condensate | official_guidance | U.S. Department of Energy, Steam Tip Sheet #8, Return Condensate to the Boiler, DOE/GO-102012-3410, January 2012, pp. 1–2. https://www.energy.gov/sites/prod/files/2014/05/f16/steam8_boiler.pdf | Evidence for retaining separate steam, condensate, makeup and associated energy boundaries. The illustrative feedwater basis, temperatures and savings do not set defaults. |
| iapws-if97 | standard | IAPWS R7-97(2012), Revised Release on the IAPWS Industrial Formulation 1997 for the Thermodynamic Properties of Water and Steam, Table of Quantities and §§3–8. https://iapws.org/public/documents/UWTF-/IF97-Rev.pdf | Defines applicable regions and calculation basis for specific enthalpy of delivered steam and condensate. Steam state, quality and boundary come from the actual route. |
| ilcd-allocation | official_guidance | European Commission JRC, ILCD Handbook General Guide for Life Cycle Assessment, detailed guidance, March 2010, §§7.9.2–7.9.3, printed pp. 255–257, 263–268. https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf#page=275 | Attributional subdivision before physical allocation. Site drivers and equipment lifetimes must be determined and reconciled from actual evidence. |
