---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.fruit-and-vegetables-processing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll manufacture of frozen diced carrots

## 1. Scope and Applicability

Use this PCR for paid factory conversion of fresh raw carrots supplied by a grower or other commissioning customer. The customer retains title to the carrots and conforming frozen output. The processor takes custody and earns a conversion fee. Verify one site and line using intake washing and grading, steam peeling, trimming and dicing, hot-water blanching, chilled-water cooling and draining, and a continuous mechanical blast freezer. This route uses purchased steam for peeling and indirect heating of the blanch bath and a closed ammonia refrigeration system for the cooling and freezer duty. The product is plain, unglazed, frozen diced carrots transferred in tared reusable bulk containers at documented first acceptance. Use the equipment and contract records to establish actual route, product specification and release criteria. The JRC BREF documents the operations and the Codex carrot annex distinguishes diced from other styles.

The fee and ownership facts place this route within CPC 3.0 88130 under Division 88. Primary-market preparation such as standalone sorting or grading is a different activity (86111), as is packaging already-frozen goods alone (85400). Exclude cultivation and harvest, own-account sale of fresh or frozen produce, other vegetable products or carrot cuts, canning, drying, freezing without the specified blanching and cooling route, and post-release cold storage, haulage and distribution.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.fruit-and-vegetables-processing-services |
| classification_refs | CPC 3.0 `88130`, narrower route within fruit and vegetables processing services (`unsd-cpc3-fruit-vegetable-services-2025`) |
| covered_products | Paid conversion of customer-owned fresh carrots to plain frozen diced carrots through first accepted factory release |
| excluded_products | Crop production, primary-market sorting alone, standalone packaging, own-account goods, other cuts and products, alternative preservation and freezing routes, and separate downstream cold-chain services |
| representative_product | One contracted grade of blanched, unglazed frozen diced carrots in a tared reusable bulk container |
| production_route | Accepted intake → washing and grading → steam peeling, trimming and dicing → hot-water blanching → chilled-water cooling and draining → mechanical blast freezing → first documented acceptance and release |
| market_state | Completed factory conversion service, with frozen carrots still owned by the customer and documented at the contracted state and temperature |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed toll manufacturing service for frozen diced carrots |
| How much | Service corresponding to 1 kg net frozen diced carrots physically measured and accepted at first factory release |
| How well | Accepted under the documented contract grade, dice specification, frozen state and release-temperature criterion using the contract's verified measurement and sign-off |
| How long or cycle | From documented acceptance of raw carrots into factory custody through first accepted release, including attributable pre-release holding, retesting and rework |
| reference_flow_link | `carrot_toll_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll manufacturing service for frozen diced carrots |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Fee and ownership terms, intake and release points, site and line, contract grade and dice specification, frozen condition and measured release temperature, unique lot IDs and reporting period, scale and tare basis, acceptance status, input and residual custody, water and refrigeration configuration, allocation and treatment responsibility |

The measured mass scales the service. Record the physical carrot transfer separately for custody and balance. In dataset metadata or process documentation, bind each first release to its contract specification, measurement method and acceptance record.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `net_accepted_carrots` | Service reference, carrot release and normalization | Mass | kg | Use 1 kg reference flow per 1 kg of net accepted frozen carrots at first release. From calibrated gross weights deduct verified matching container tare and separately quantified foreign ice or surface water when present and separable under the verified method. Keep inherent carrot moisture and ice in the as-released basis. Exclude held, rejected and duplicate release entries. If net mass cannot be substantiated, keep the affected lot unresolved. |
| `carrot_mass_basis` | Raw carrots, output, residues and stocks | Mass | kg and wet-basis mass fraction | Use matched as-weighed net masses and record state and sample time. Account separately for moisture exchange, carryover and solids in drain streams using site measurements where necessary to resolve the balance. Where a dry-matter check is used, calculate dry matter as wet mass times one minus the measured wet-basis moisture fraction. Keep dry matter as a diagnostic. |
| `utility_units` | Electricity, delivered steam heat, liquid water and refrigerant | Energy, volume and mass | kWh, MJ, m3, kg | Keep electricity meter readings in kWh or convert using 1 kWh = 3.6 MJ. Determine delivered steam heat from a verified heat meter or steam mass and applicable enthalpy difference at the documented supply and return or discharge conditions. Apply measured temperature and density when converting water volumes to mass for balancing. Record refrigerant in kg by substance and fate. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented receipt and acceptance of identifiable customer-owned fresh raw carrot lots into factory custody |
| starting_condition_role | Customer material transfer and physical starting condition of the fee-based conversion |
| product_classification_scope | Toll manufacture of plain frozen diced carrots on the specified factory route through measured first accepted release |
| recursive_input_rule | Link conversion once by accepted net mass. Reconcile and cancel intra-cohort transfers and rework when consolidating the service. |
| upstream_dataset_requirement | Assign cultivation, upstream conditioning and off-site inbound carriage to the customer material chain. Include attributable operator supplies and residual treatment under the documented responsibility boundary. |
| disclosure | Describe contract and title, assigned lots, intake and release gates, route and matched data window, pre-release storage, meter and discharge boundaries, residual fates, and unresolved coverage. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_contract_gate` | Contract and lot ledger | Start at accepted factory intake of raw carrots. Stop at first documented acceptance of measured conforming frozen dice at the site's release point. Tie fee, title, lot IDs, scale and release records to this handover. Include attributable factory intake holding and pre-release frozen holding. Assign post-release cold storage, carriage, retail and use to separate downstream activity. | `unsd-cpc3-fruit-vegetable-services-2025`; `codex-quick-frozen-vegetables-2022` |
| `boundary_route_support` | Line and supporting operations | Include preparation, steam peeling, dicing, blanching, cooling, draining, blast freezing, release weighing, line and container cleaning, start-up, standby, defrost, attributable rework and onsite residual handling. Capture refrigeration and treatment across the meter and custody boundaries. Add specific evidenced exchanges for any site-specific inputs or releases within this configuration. | `jrc-fdm-bref-2019` |
| `boundary_customer_link` | Customer model and plant service inventory | Reconcile accepted raw-carrot transfers, unused returns, and released carrots as custody quantities. Link cultivation and inbound supply for the actual material consumed in the customer's model and link conversion once at the measured accepted mass. Add covered treatment once under its documented operator or customer responsibility. | `unsd-cpc3-fruit-vegetable-services-2025`; `jrc-fdm-bref-2019` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `carrot_prep` | Receipt, washing, steam peeling and dicing | required | Every covered cohort | Establish custody, prepare dice, segregate residues | kg net raw carrots |
| `thermal_prep` | Hot-water blanching and chilled-water cooling | required | Every covered cohort | Track water, steam and drained dice | kg drained dice and m3 water |
| `cold_release` | Mechanical freezing, holding and release | required | Every covered cohort | Verify frozen state and unique accepted release | 1 kg reference flow |
| `factory_support` | Utilities, cleaning and residual handling | required | Actual attributable factory activity | Attribute shared heat, water, electricity and discharge | Per 1 kg reference flow |

Keep internal tagged lots, reusable tote issues/returns and measured tare in the stage ledger. Consolidate internal transfers, including process-water recirculation, before reporting the service. When the site has a separate water supply or discharge stream, chemical input, fuel, material or elementary release, identify it individually and add one named exchange per actual substance or treatment route. Segregate water transferred for treatment from direct releases to the environment. For direct releases, quantify each measured pollutant against its matching flow and receiving compartment.

### Process: Receipt, washing, steam peeling and dicing (`carrot_prep`)

#### Inputs

##### Product flows

###### Fresh raw carrots (`raw_customer_carrots`)

Weigh accepted incoming carrot lots net of their containers and track material issued and unused raw returns.

- Selected flow: Fresh raw carrots
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or calculated amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-fruit-vegetable-services-2025`; `jrc-fdm-bref-2019`

###### Potable water for carrot washing (`wash_water`)

Use the actual external water supplied to the wash circuit. Track recycled water separately within the water balance.

- Selected flow: Potable water for carrot washing
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured or calculated amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

#### Outputs

##### Product flows

###### Unused fresh raw carrots (`unused_raw_carrots_returned`)

Record unused carrots returned to the owner by lot. Record their accepted intake separately and remove the return from consumed feed.

- Selected flow: Unused fresh raw carrots
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or calculated amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-fruit-vegetable-services-2025`

###### Wet carrot peels released as a usable material (`released_carrot_peels`)

Use only for separately weighed peel lots with confirmed use, recipient and custody. Keep this mass separate from peel waste.

- Selected flow: Wet carrot peels released as a usable material
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or calculated amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

##### Waste flows

###### Waste wet carrot peels (`discarded_carrot_peels`)

Use for segregated peel sent to treatment. Record wet mass and destination and identify peel entrained in water separately in the balance.

- Selected flow: Waste wet carrot peels
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or calculated amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Waste raw carrot trim (`discarded_carrot_trim`)

Weigh discarded trimmings segregated during raw carrot preparation. Record the treatment destination.

- Selected flow: Waste raw carrot trim
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or calculated amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Waste raw carrot dice (`discarded_raw_dice`)

Record off-spec raw dice discarded at preparation. Retain rework records for dice returned to the line separately.

- Selected flow: Waste raw carrot dice
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or calculated amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Sediment screened from carrot washing (`wash_screenings`)

Record weighed mineral sediment removed from the washing circuit as a separate waste when separately collected.

- Selected flow: Sediment screened from carrot washing
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or calculated amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

### Process: Hot-water blanching and chilled-water cooling (`thermal_prep`)

#### Inputs

##### Product flows

###### Potable make-up water for hot-water blanching (`blanch_water`)

Measure external bath fill and make-up within the matched window. Internal recirculation adds no external intake.

- Selected flow: Potable make-up water for hot-water blanching
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured or calculated amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Potable make-up water for contact cooling (`cooling_water`)

Record water entering the product-contact cooling circuit separately from blanch and refrigeration-system water.

- Selected flow: Potable make-up water for contact cooling
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured or calculated amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

### Process: Mechanical freezing, holding and release (`cold_release`)

#### Inputs

##### Product flows

###### Anhydrous ammonia refrigerant (`ammonia_makeup`)

Use maintenance and charge records for actual ammonia added and any charge change. Separate initial charge and recovered quantities from routine losses.

- Selected flow: Anhydrous ammonia refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or calculated amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

#### Outputs

##### Product flows

###### Toll manufacturing service for frozen diced carrots (`carrot_toll_service`)

The only reference output reflects one kilogram of unique net carrots accepted at first release. The fee and title records identify the service.

- Selected flow: Toll manufacturing service for frozen diced carrots
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-fruit-vegetable-services-2025`; `codex-quick-frozen-vegetables-2022`

###### Accepted frozen diced carrots (`frozen_diced_carrots_transfer`)

Record the physical custody handover of the frozen carrots at the verified net release mass. Use this line for material balance and customer handover.

- Selected flow: Accepted frozen diced carrots
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or calculated amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-fruit-vegetable-services-2025`; `codex-quick-frozen-vegetables-2022`

##### Waste flows

###### Waste frozen diced carrots (`discarded_frozen_dice`)

Weigh frozen dice rejected before release and sent to treatment. Keep temporarily held lots and successful internal rework in their own ledger states.

- Selected flow: Waste frozen diced carrots
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or calculated amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

##### Elementary flows

###### Ammonia to air (`ammonia_to_air`)

Report only evidenced emissions to that compartment. Reconcile charge changes and recovered quantities before interpreting a loss as an environmental release.

- Selected flow: Ammonia to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or calculated amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

### Process: Utilities, cleaning and residual handling (`factory_support`)

#### Inputs

##### Product flows

###### Grid electricity (`grid_electricity`)

Use the compatible supply meter boundary and track attributable line drives, pumps, compressor loads, fans, defrost, cold holding and sanitation. Confirm region, voltage and supplier.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured or calculated amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Purchased steam heat (`purchased_steam_heat`)

Partition plant-gate heat readings between peeling, the blanch-bath heat exchanger and other documented users. Count the purchased heat once and keep condensate flows in the water ledger.

- Selected flow: Purchased steam heat
- Flow property / unit: Energy / MJ
- Amount rule: Attributable measured or calculated amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Potable water for sanitation (`sanitation_water`)

Measure attributable line and reusable container cleaning water separately from contact water used in processing.

- Selected flow: Potable water for sanitation
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured or calculated amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Aqueous sodium hydroxide cleaning solution (`sanitation_sodium_hydroxide_solution`)

Use this input when purchase and issue records identify aqueous sodium hydroxide cleaning solution supplied for in-scope line or reusable-container sanitation. Verify the actual product, lot and strength using supplier documentation. Record the net as-supplied solution mass. Keep its carrier water within the supplied product and count added site water separately in the applicable water ledger. Classify any other separately issued cleaner by its documented formulation.

- Selected flow: Aqueous sodium hydroxide cleaning solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable net as-supplied cleaning solution mass (kg) divided by the matched first accepted net frozen diced carrot mass (kg).
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-fdm-bref-2019`

#### Outputs

##### Waste flows

###### Carrot processing wastewater to treatment (`vegetable_wastewater_to_treatment`)

Measure each contributing wash, peel, blanch, cooling purge, defrost or sanitation stream at its actual routing point when practicable. Aggregate only where records confirm the same treatment interface and responsibility.

- Selected flow: Carrot processing wastewater to treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured or calculated amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_shared_utilities` | Shared steam, electricity, water and treatment | Use direct submetering and subdivision first. Allocate the remaining shared quantity using a documented physical driver over all loads in the same interval. Use measured thermal duty for shared refrigeration where available. A time-based proxy requires comparable load modes and documented standby and defrost attribution. Reconcile all shares to the supplier meter and report unallocated quantities and uncertainty. | `jrc-fdm-bref-2019`; `eu-pef-method-2021` |
| `allocation_rework_and_waste` | Service, physical handover and process losses | Use one paid service reference. The customer handover supplies a material balance, so it receives no second share of service resources. Keep all attributable rejected production, repeat processing and treatment in the cohort burden. Count successful internal rework once at first acceptance and cancel its internal transfers on consolidation. | `unsd-cpc3-fruit-vegetable-services-2025`; `eu-pef-method-2021` |
| `allocation_peel_disposition` | Carrot peel and raw trim | Distinguish treatment-bound waste from material with verified separate useful function, acceptance and destination. If there is a co-function, subdivide recovery operations first. Justify any shared allocation with the study's method, a relevant physical relationship and a sensitivity check. A waste transfer or possible use alone establishes no co-function or credit. No default share or avoided burden applies. | `jrc-fdm-bref-2019`; `eu-pef-method-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_intake_carrots` | `carrot_prep` | Customer feed, stocks and returns | Intake and custody ledger | Contract ID, title, lot, timestamps, gross and tare, opening and closing stock, issues and unused returns | Match calibrated scale slips to the contract, inventory and production genealogy | kg | Each lot and stock reconciliation | Same production and release cohort with opening and closing cutoffs | Assigned intake gate and line | Sum matched accepted intake, returns and stock changes by lot | Signed custody event, scale and tare checks |
| `cp_release_carrots` | `cold_release` | Accepted net mass | First release record | Unique lot and release event, contract grade and measured dice state and temperature, scale ID, gross mass, verified tote tare, separable foreign ice or water, decision and time | Measure net frozen mass and verify the lot against the actual release criteria and sign-off. Trace splits, merges and repeated checks. | kg | Each release event | Same cohort through first documented acceptance | Line release point before downstream storage | Sum positive verified net mass for unique first accepted releases | Scale and temperature-instrument checks, contract revision, lot genealogy and signed release |
| `cp_carrot_residues` | `carrot_prep` | Solids, rejects, rework and dispositions | Stage and residual ledger | Lot, stage, feed/intermediate/output mass, moisture evidence, stocks, peels, trim, rejects, rework/return ID, destination and custody | Join stage weights, applicable moisture tests, stock records, and treatment or acceptance receipts by lot and fate | kg and wet-basis mass fraction | Each stage, rework, stock assessment and transfer | Start through matched release and evidence for attributable residual transfers | Preparation, cooling/freezing and documented residual handover | Retain stage transfers for balance; cancel internal movements on consolidation and sum external fates separately | Calibrated weights, test method and destination receipts |
| `cp_process_water` | `factory_support` | Supply, use and discharge | Meter, drain and treatment ledger | Meter and drain IDs, interval and volume, supply and use, steam water/condensate, recirculation and purge, defrost, effluent type, sampling and destination | Read supply and drain meters or use verified tank or mass records. Match any measured effluent constituent to flow during representative sampling. Reconcile actual onsite treatment, sewer or direct discharge. | m3, kg and as-measured concentration | Per batch or meter interval and at documented sampling | Matched production and shared intervals, including cleaning and defrost | Wash, peel, blanch, cooling, freezing, sanitation and treatment interfaces | Sum external inputs and output destinations separately. Cancel recirculation and avoid counting combined drains and their feeds twice. | Meter bounds, water balance, sampling method and discharge records |
| `cp_sanitation_chemicals` | `factory_support` | Sanitation chemical supply, reuse and fate | Issue, stock and cleaning ledger | Cleaned line or container ID, beneficiary lots, dates, product ID and lot, as-supplied quantity and documented strength basis, opening/closing stock, returns, reused solution, receiving drain, recovered or separately transferred quantity and destination | Join supplier evidence and actual issue/return or inventory records to completed cleaning and affected lots. Trace reuse and destination by cleaning event and verify conversion data if purchase and issue units differ. | kg as supplied, with original measurement unit retained | Per cleaning issue, reuse or transfer and matched stock closure | Same sanitation and shared-load interval assigned to accepted cohorts | Declared production line and reusable containers through actual drain or waste handover | Track each separately supplied formulation and destination. Allocate shared cleaning over the actual benefited loads on a documented physical basis. | Supplier specification or safety data sheet, weighed issues or verified density, stock and drainage/transfer evidence |
| `cp_plant_energy` | `factory_support` | Electricity, purchased steam heat and shared duty | Utility and operating ledger | Meter IDs, readings and intervals, steam/return conditions, custody delivery point, stage duty and occupied time by mode, loaded and idle intervals, defrost and pre-release holding | Align submeter and utility records with operating records and reconcile the residual to measured total supply | kWh and MJ | Batch or meter interval and each mode change | Matched cohort plus shared meter windows and attributable downtime | Selected line, steam interface and refrigeration plant | Assign direct quantities by stage and allocate shared quantities using the documented physical driver | Calibrations, supplier statements and reconciliation to total utility |
| `cp_refrigerant_charge` | `cold_release` | Refrigerant and releases | Refrigeration circuit ledger | Circuit ID, refrigerant, dated opening and closing charge, additions, recovery, transfer, measured or evidenced release, location and affected loads | Reconcile service logs, weighed refrigerant quantities and recovery receipts by circuit. Link any supported release to the actual compartment. | kg | Each service event and reporting-period closure | Shared system window overlapping the matched release cohort | Verified ammonia refrigeration equipment | Allocate documented additions and releases to the cohort after matching circuit coverage; retain unaccounted charge separately | Charge and service records, custody receipt and source evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_net` | `carrot_toll_service`, `frozen_diced_carrots_transfer` | Sum gross mass less matching tare and separately verified non-carrot ice or water, over unique first-accepted releases in the cohort. Keep the temperature and acceptance evidence with each term. | Gross and tare records, correction weights, accepted release events | Total net accepted frozen carrot mass in kg | `codex-quick-frozen-vegetables-2022` |
| `calc_carrot_yield` | Raw intake, accepted output and residues | Raw feed consumed is matched intake plus opening raw stock less unused returns and closing raw stock. Adjust the processed-carrot balance for changes in in-process and finished stocks using lot genealogy. Divide accepted mass by matched consumed raw feed to report wet-mass yield for fully reconciled cohorts. Reconcile peel, trim, rejects, solids lost to water, moisture changes and stock corrections. Investigate a residual outside documented measurement uncertainty. | Intake, accepted mass, stage weights, residues, moisture and stock records | Wet-mass yield and carrot balance with disclosed differences | `jrc-fdm-bref-2019` |
| `calc_water_ledger` | Water, steam condensate and wastewater | Balance external water and condensate attributable to the boundary against net discharge, evaporation, carried moisture and inventory change. Use separate subprocess records for wash, blanch, cooling and sanitation. Where a pollutant load is quantified, multiply the flow-matched concentration by discharge volume with explicit conversion and assign it to its actual treatment or release path. | Meter readings, steam and condensate records, product and residue moisture, sample concentration and effluent volume | Attributable external water, routed wastewater and supported constituent loads | `jrc-fdm-bref-2019` |
| `reconcile_sanitation_supply` | Externally supplied cleaning product and spent solution | Use reconciled actual issue less unused returns and unconsumed carryover, or use opening stock plus receipts less unused returns to supplier and closing stock. Separate non-cohort use and identify documented losses. Count the cohort-attributable supply loss once with its documented fate, and assign shared use over the actual benefited loads. Count internal recirculation or reuse once at the external supply interface. Convert volume to mass with verified density for the supplied product at the documented conditions when needed. Trace recovery, separate transfer and drain discharge as distinct actual destinations. Use matched outlet measurement for any discharge load under the water-ledger rule. | Product identity, actual issues or receipts, returns, stock and carryover, verified density if needed, cleaning/use records and destination evidence | Attributable net kg of supplied product for first-release normalization, with disposition recorded separately | `jrc-fdm-bref-2019` |
| `calc_shared_load` | Unsubmetered portion of an attributable utility or release | After subtracting directly measured assignments, multiply the shared residual by the cohort's documented driver divided by the driver total across all loads in the same meter window. Preserve idle load and noncovered process shares. | Shared residual, meter interval and measured or justified driver by load | Cohort utility or release quantity and reconciled allocated total | `jrc-fdm-bref-2019`; `eu-pef-method-2021` |
| `calc_reference_intensity` | Non-reference exchanges | Divide the attributable quantity for the matched cohort by the sum of verified net kg accepted at first release. Use the cohort ratio of sums. Require a positive denominator; where there is zero acceptance, retain the burden and resolve its attribution before calculating intensity. | Attributable quantity by exchange and total net accepted frozen carrot mass | Exchange amount per 1 kg reference flow | `eu-pef-method-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_cohort` | Contracted route and release | Use a single identifiable line and contract grade. Trace accepted release back through the actual production, rework and utility windows with matched cohort boundaries. Explain stock carryover rather than dividing one period's operation by a different period's release. | Contract, dated lot genealogy, release evidence and reconciled period registers |
| `quality_causal_attribution` | Material, utility and discharge balances | Preserve measured values, method, site and uncertainty. A generic literature figure does not establish a site quantity. Distinguish measured zero, not applicable and missing evidence, including for refrigerant and wastewater. | Calibration, meter and load reconciliation, time-matched sampling, and stated data gaps |
| `quality_flow_binding` | Native service and each applicable exchange | Verify individual flow identity against its function or material, flow property, unit, geography and state or receiving compartment before native linkage. | Direct-read flow and measurement support records |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_fee_title_route` | Applicability, title, line and endpoints | Require documented service fee and customer ownership of raw and processed carrots, accepted factory intake, and evidence of the stated site route and release. Exclude jobs whose route, title or gate differs from scope. | `unsd-cpc3-fruit-vegetable-services-2025`; `jrc-fdm-bref-2019` |
| `validate_unique_denominator` | Reference flow, first release and matched calculation | Check a single reference link and positive measured net accepted kg for the same identified lots used for the attributed numerators. Require tare, contracted dice grade and measured release temperature/state with signed acceptance. Challenge replayed, held, rejected and unresolved lots. | `codex-quick-frozen-vegetables-2022`; `eu-pef-method-2021` |
| `validate_sanitation_source` | Sanitation chemicals and spent solution | Verify the actual formulation, measured basis and beneficiary interval of every counted supply. Reconcile issue, stock, unused return, reuse, documented loss and destination. Record unresolved differences and missing outlet evidence explicitly. Establish chemical identity and quantity at the measured outlet before recording the corresponding direct release. Use one treatment or discharge path for each spent quantity. | `jrc-fdm-bref-2019` |
| `validate_balances_and_fates` | Material, water, energy, refrigerant and rejects | Reconcile stocks, measured state, retained moisture, reject/rework history, each residual destination, water routing and utility/charge balance. Investigate unexplained differences against site measurement uncertainty. Require evidence for any transition from waste to useful material or from charge loss to elementary release. | `jrc-fdm-bref-2019`; `eu-pef-method-2021` |
| `validate_linkage_and_completeness` | Downstream assembly and open evidence items | Check single service linkage and one count of material supply and treatment. Require native identity compatibility and compatible site records before claiming a complete dataset. Document each unresolved flow, missing quantity, omission or proxy and its coverage effect. | `unsd-cpc3-fruit-vegetable-services-2025`; `eu-pef-method-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` or `background_dataset` for matching factory toll conversion |
| downstream_use | Link once per measured net kg of accepted frozen diced carrots in the customer's model, with upstream material production, external transport and treatment responsibilities reconciled separately. |
| allowed_use | Same release definition and comparable measured contract grade, route, geography, electricity, steam, refrigeration and water-treatment configuration, with disclosed uncertainty |
| excluded_use | Whole frozen carrot product footprint, own-account manufacture, cultivation, grading-only service, canning or other preservation routes, packaging-only contracts, and post-release cold-chain operations |
| required_metadata | Contract, ownership, site, line, production and release windows, grade, measured release condition, reference mass and custody, steam and refrigeration technology, treatment boundaries and shared-utility drivers |
| required_quality_disclosure | Measurement coverage and tolerance, material and water losses and yield, reworked and rejected quantities, verified fates, allocation, unconfirmed native identities, and gaps in site figures |
| update_trigger | Changes in ownership, customer specification, route, energy, refrigerant, release gate, residual or wastewater disposition, allocation driver or quantitative evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-fruit-vegetable-services-2025 | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 473–474, subclasses 86111 and 85400](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 fee and title criteria, subclass 88130 and separation from primary-market preparation and packing-only services |
| jrc-fdm-bref-2019 | official_guidance | [European Commission JRC, Food, Drink and Milk Industries BREF, JRC118627, §2.3.3.2.4 (printed p. 23), §§8.2.1–8.2.2, 8.2.12, 8.3.5.3 and 19.2.6.1](https://publications.jrc.ec.europa.eu/repository/handle/JRC118627) | Carrot preparation, frozen vegetable route, stage energy, water and peeling residuals, and mechanical blast freezing. Published figures describe different equipment and boundaries and supply no service intensity. Section 2.3.3.2.4 identifies sodium hydroxide as a possible cleaning chemical for food processing equipment. |
| codex-quick-frozen-vegetables-2022 | standard | [Codex Alimentarius CXS 320-2015, amended 2022, Annex on Carrots §§1.1 and 1.2.2(i)](https://www.fao.org/fao-who-codexalimentarius/sh-proxy/en/?lnk=1&url=https%253A%252F%252Fworkspace.fao.org%252Fsites%252Fcodex%252FStandards%252FCXS%2B320-2015%252FCXS_320e.pdf) | Carrot product identity and distinction of diced style. Used as product description context. The actual contract and site measurements establish acceptance and release. |
| eu-pef-method-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I §§3.2.1, 4.5 and 4.6](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02021H2279-20211230) | Functional unit and reference flow, subdivision and physical allocation, and primary site evidence principles |
