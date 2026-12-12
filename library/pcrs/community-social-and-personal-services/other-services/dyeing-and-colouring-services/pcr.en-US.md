---
pcr_id: pcr.community-social-and-personal-services.other-services.dyeing-and-colouring-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Reactive re-dyeing of worn cotton garments

## 1. Scope and Applicability

This PCR covers a separately purchased service for re-dyeing a customer's previously worn, finished garment with a verified cotton shell. It covers whole-garment batch immersion in an aqueous fibre-reactive dye liquor with sodium chloride and sodium carbonate, followed by rinsing, warm wash-off, drying, and return of the garment to its owner or nominated recipient. It applies to same-shade restoration or a darker shade within the documented order. Verify cotton content, lining, threads, trims, finish, previous colour, accumulated residues, and damage from wear before accepting the order. Include styles with incidental non-cotton components only if the route leaves them serviceable and their appearance is explicitly accepted. Exclude mixed-fibre shells, colour stripping, lighter-shade conversion, selective printing or patterning, other dye classes, and work requiring garment reconstruction.

MITTAN separately offers a paid reactive re-dye route for worn garments of its own brand and describes colour discretion, unevenness, and potentially chargeable repeat work. This public offer establishes the service. It does not identify the supplier's formulation, fibre-specific batch settings, equipment, utility supply, or effluent treatment. Jacquard's cellulose immersion instructions and the JRC description of batch reactive dyeing support the sodium chloride and sodium carbonate route and wash-off sequence. Apply this method only where facility records confirm the selected route and treatment destination. Sources: `mittan-redye`; `jacquard-immersion`; `jrc-textiles`.

The frozen UN CPC 3.0 subclass 97150 covers garment and other textile-article dyeing outside their production. This PCR covers a narrower case. Exclude yarn and cloth dyeing and finishing (88213), all dyeing integrated into manufacture of new garments, leather and fur work (including the manufacturing services in 88231), and hair colouring (97210). Separately sold cleaning (97110, 97120 or 97130 as applicable), standalone pressing (97140), and separately sold repairs are distinct services. Preparation washing and wash-off caused by the dye job remain in this route. Source: `unsd-cpc3-dyeing`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.dyeing-and-colouring-services |
| classification_refs | CPC 3.0 97150, narrower. The frozen subclass includes non-production dyeing and colouring of apparel and other textile articles. |
| covered_products | Standalone whole-garment re-dyeing of previously worn cotton-shell apparel by aqueous reactive batch immersion with sodium chloride and sodium carbonate. |
| excluded_products | Manufacturing dyeing, yarn or cloth finishing, non-cotton shells, other dye or colour-removal routes, other textile articles, leather and fur, hair colouring, separately sold cleaning, pressing or repair. |
| representative_product | Completed restoration of an eligible faded cotton shirt to an agreed darker shade or shade range using a documented fibre-reactive bath and wash-off route. |
| production_route | Verify receipt and condition → compatible cleaning or wet-out → batch immersion and fixation → drain, rinse and wash-off → dry and check appearance and usefulness → return. Trace spent liquids and collected residues to treatment. |
| market_state | Completed, accepted and dry re-dyed garment physically returned to its owner or documented nominee at the declared handover point. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Re-dye and return eligible customer-owned cotton-shell garments at the declared operator handover point. |
| How much | Service for 1 kg of accepted and handed-back apparel, measured as net dry intake mass before any service wetting or treatment. |
| How well | Compare the dry article against the agreed shade target or outcome range using the recorded lighting and assessment convention. Check expected seams and trims, visible unevenness, stains, and service-related damage, shrinkage or distortion against order criteria and intake condition. Record any permitted exceptions. Where the order requires measurable colour difference or fastness, apply the agreed method and acceptance limits with an actual record. |
| How long or cycle | Complete the linked order from receipt and inspection to drying, quality release and actual handover. Include all attempts, attributable holding and preparation. Tie cross-period jobs to the final closed outcome. |
| reference_flow_link | `accepted_redye_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed reactive re-dyeing service for worn cotton garments |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Site and reporting period; order and item identifiers; prior wear and fibre and trim compatibility; dry intake mass and tare convention; starting shade and accepted outcome; batch recipe and chemistry; bath check and rinse sequence; drying and energy route; failed and repeat outcome; actual handover and open-order cutoffs; wastewater and solid-residue destination; attributable asset lifetime activity. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `service_mass` | completed service | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Weigh each dry unbagged garment before treatment, or subtract measured carrier tare. Record a consistent dryness or conditioning convention, calibrated scale and any repeat weighing. Keep permanent trims in the declared basis consistently. Never use wet delivery mass, nominal machine capacity or final weight in place of the intake value. |
| `bath_and_dose` | water, recipe and liquid residues | Mass | kg | Weigh each as-dosed named product and each bulk liquor, or convert metered volume using actual matched density. Record formulation, grade, physical form, relevant concentration and dissolving-water quantity. Express bath ratio as measured kg of liquor per kg of dry loaded garments, including the documented point in the process used for the ratio. Record pH, temperature and time at corresponding phases. |
| `water_load_basis` | aqueous waste and final treated effluent | Mass | kg | Match collected volumes to representative composition and periods. Report COD as oxygen equivalent, salts and measured substances on their named basis, and colour, pH and conductivity with the actual test and unit. Use colour, pH and conductivity as observations; retain separate evidence for a species concentration. |
| `energy_basis` | electricity, process-water heating and drying | Energy | MJ | Convert measured electricity at exactly 3.6 MJ/kWh. Where a separately metered heating utility is supplied, use its recorded net delivery, tracking supply/return states and matching thermal and water accounting. For on-site heating, inventory the actual energy source and count the delivered heat only as an internal activity. Include any actual fuel/device-specific direct emissions as separate named flows. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Used customer-owned cotton-shell garments received, identified and weighed before service preparation. |
| starting_condition_role | The garment remains in customer ownership and establishes custody and the reference basis. Original garment production and past use remain outside the service inventory. |
| product_classification_scope | Paid re-dye of existing finished cotton-shell clothing, outside apparel manufacturing. |
| recursive_input_rule | Repeated wet-out, re-dye, wash-off, drying and assessment for the same order remain in the route. Trace any eligible contracted dye shop by measured activity and custody records. |
| upstream_dataset_requirement | Link actual dye formulation and each auxiliary, water, energy, packaging, actual transport included in the service, asset supply and service water and residue treatments to compatible datasets. |
| disclosure | Report route eligibility, quality agreed and achieved, handover point, preparation/heat/dry conditions, ready and open stock, all attempts, treatment boundaries, allocation and uncertainty. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `custody_and_scope` | receipt through actual handover | Include causal intake inspection, preparation, sorting, staging, service packaging and any provider-controlled transfer between its intake, dyeing and declared handover locations. Declare the point and avoid mixing on-site and delivery offers. Customer travel before receipt and after handover is outside. Return the same garment. Account for rejected or damaged items still held or separately returned and trace any documented authorized disposition. Exclude downstream garment use and avoided garment manufacture from this inventory. | `unsd-cpc3-dyeing`; `mittan-redye`; `ilcd-allocation` |
| `reactive_and_wash_off` | bath, fixation, rinse, finishing | Separately capture preparation contact water, initial and added bath liquor, chemical dissolution and dosing, agitation and heating, actual dwell and fixation conditions, draining and wet carryover, rinse stages, warm surfactant wash-off, extraction, drying and vessel cleaning. Distinguish dissolved and hydrolysed dye from colour retained on garments. Keep verified internal liquid reuse and direct waste transfers on distinct ledgers. | `jacquard-immersion`; `jrc-textiles` |
| `aqueous_and_residue_fate` | water, concentrated leftovers and solids | Trace drained bath, wash-off, rinses and cleaning water to an identified treatment receiver. Log separately managed concentrates, lint, filter media and treatment sludge only where generated. If streams mix before transfer, retain substream observations and report the single combined exchange at that interface. Model actual transport, treatment, discharge and residue destination once. Where equalization, pH adjustment, biological treatment, coagulation, adsorption or oxidation is used, record the evidenced sequence, individually identified treatment inputs and solids or liquid exits. No dye removal or chloride removal follows solely from routing to biological treatment. Document incidents with quantity and actual compartment. Routine untreated discharge lacks an eligible treatment route. | `jrc-textiles` |
| `support_and_retirement` | shared utilities, packing and assets | Include the actual vessel, extractor, drying equipment and any dedicated collection or treatment equipment from supply and installation through recorded maintenance, replacement and retirement. Attribute real overheads such as heating, drying fans and lights where material. Separate actual water, energy, facility and packaging flows by identity. Include each material additional product, waste or emission with a measured basis or documented estimation method. | `jrc-textiles`; `ilcd-allocation` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `prepare` | Intake, shade assessment and preparation | required | Check each garment and document actual prewash or wet-out when used. | intake and foreground preparation | per reference flow |
| `dye` | Reactive batch immersion and fixation | required | Record the actual dye formulation, electrolyte, alkali, bath sequence and use by garment and attempt. | foreground colour application | per reference flow |
| `washoff` | Rinsing, wash-off and extraction | required | Record separate fills, the real heat and wash chemistry, and actual clothing and liquor carryover. | removal of loose dye | per reference flow |
| `release` | Drying, acceptance and custody release | required | Track the drying route, agreed and achieved condition, and handover or nonconforming disposition. | reference service output | per reference flow |
| `manage` | Treatment and route support | required | Trace each aqueous and solid exit, incidental releases, shared utility and actual asset supply. | environmental fate and capital | per reference flow |

Within a subdivided model match intermediate garment and wastewater transfers by stream, mass and event. Within one aggregate foreground process reconcile intermediate transfers internally. Model a facility's named product, measured waste stream or elementary exchange as one physical flow per applicable card.

### Process: Intake, shade assessment and preparation (`prepare`)

#### Inputs

##### Product flows

###### Received worn cotton-shell garment in customer custody (`received_cotton_garment`)

Trace uniquely identified article intake on the recorded dry-mass basis including unsuccessful work. Link to the customer and condition record without assigning upstream manufacture.

- Selected flow: Received worn cotton-shell garment in customer custody
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_orders.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_orders`
- Sources: `mittan-redye`; `unsd-cpc3-dyeing`

###### Supplied water for garment preparation (`prep_water`)

Meter actual wet-out and prewash water, including any preparation filling before the dye bath. Separate fresh supply from verified internal reuse.

- Selected flow: Supplied water for garment preparation
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_liquids.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_liquids`
- Sources: `jacquard-immersion`

###### Metered garment prewash detergent formulation (`prewash_detergent`)

Weigh the actual supplier product if used in preparation. Identify the trade grade, SDS and as-dosed mass. Use one row per actual formulation in this role.

- Selected flow: Metered garment prewash detergent formulation
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_chemistry.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_chemistry`
- Sources: `jacquard-immersion`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

#### Outputs

##### Product flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Waste flows

###### Spent garment-preparation water (`prewash_liquid`)

Measure drained prewash water excluding attached carryover into the dye bath. Record its connection to the separate or combined receiving stream.

- Selected flow: Spent garment-preparation water
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_liquids.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_liquids`
- Sources: `jacquard-immersion`; `jrc-textiles`

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

### Process: Reactive batch immersion and fixation (`dye`)

#### Inputs

##### Product flows

###### Commercial fibre-reactive dye formulation dosed to the batch (`reactive_dye_formulation`)

Create one row per identified supplier product or assayed single chemical. Retain each known colour-index identity, active share and agent grade where disclosed. For a proprietary mixture use the documented formulation supply basis and disclose undisclosed shares; never label the whole product as one active dye.

- Selected flow: Commercial fibre-reactive dye formulation dosed to the batch
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_chemistry.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_chemistry`
- Sources: `mittan-redye`; `jacquard-immersion`; `jrc-textiles`

###### Sodium chloride electrolyte dosed to the dye bath (`sodium_chloride`)

Measure separately added sodium chloride by grade and purity. For salt included in a supplier dye formulation keep it as an attribute unless the model uses a disaggregated formulation inventory in place of the product supply.

- Selected flow: Sodium chloride electrolyte dosed to the dye bath
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_chemistry.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_chemistry`
- Sources: `jacquard-immersion`; `jrc-textiles`

###### Sodium carbonate fixation alkali dosed to the dye bath (`sodium_carbonate`)

Measure dosing by actual product mass. Record hydration state or solution grade and concentration and convert to anhydrous active mass only for a stated chemistry balance. Retain staged dosing and pH evidence.

- Selected flow: Sodium carbonate fixation alkali dosed to the dye bath
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_chemistry.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_chemistry`
- Sources: `jacquard-immersion`; `jrc-textiles`

###### Supplied water for dye liquor and chemical dissolution (`bath_water`)

Record direct bath fill, separate dissolution water and actual top-up once, with fill time and temperature. Do not count an internal transfer from preparation as supply.

- Selected flow: Supplied water for dye liquor and chemical dissolution
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_liquids.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_liquids`
- Sources: `jacquard-immersion`; `jrc-textiles`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

#### Outputs

##### Product flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Waste flows

###### Drained spent reactive dye liquor (`spent_dyebath`)

Measure after final in-vessel bath and before mixing into rinse waste. Subtract only verified internal reuse, and record retained wet carryover to rinse separately. Trace the bulk waste route and characterize colour, conductivity and matched analyte loads.

- Selected flow: Drained spent reactive dye liquor
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_liquids.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_liquids`
- Sources: `jacquard-immersion`; `jrc-textiles`

###### Unapplied reactive dye stock solution sent to treatment (`leftover_dye_stock_solution`)

For a segregated concentrated remainder record wet mass, dye identity or formulation, retained inventory and final receiver. If deliberately included in a counted mixed treatment stream keep substream records and count one external transfer.

- Selected flow: Unapplied reactive dye stock solution sent to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_residues.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residues`
- Sources: `jrc-textiles`

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

### Process: Rinsing, wash-off and extraction (`washoff`)

#### Inputs

##### Product flows

###### Supplied water for rinsing and dye wash-off (`rinse_water`)

Measure each rinse and soap bath fill or verified combined meter allocation. Identify actual temperatures, any retained liquor or reused wash water and any separate extraction cycle.

- Selected flow: Supplied water for rinsing and dye wash-off
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_liquids.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_liquids`
- Sources: `jacquard-immersion`; `jrc-textiles`

###### Metered surfactant formulation for washing off loose dye (`washoff_surfactant`)

Record actual formulated product and its as-dosed amount during wash-off. Establish with batch sheets whether the chemical was used. For a different actual additive create a separate material row and verify process applicability.

- Selected flow: Metered surfactant formulation for washing off loose dye
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_chemistry.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_chemistry`
- Sources: `jacquard-immersion`; `jrc-textiles`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

#### Outputs

##### Product flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Waste flows

###### Spent warm surfactant wash-off liquor (`washoff_liquid`)

Measure the outgoing bulk soap-bath liquor and identify any separate routing. Wet fabric hold-up proceeds to following rinses; record representative dissolved residual dye and COD observations where material.

- Selected flow: Spent warm surfactant wash-off liquor
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_liquids.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_liquids`
- Sources: `jacquard-immersion`; `jrc-textiles`

###### Spent rinse and dewatering effluent (`rinse_wastewater`)

Record each rinsing or extracted liquid stream, combine only after physical mixing or documented treatment-compatibility. Exclude any separately measured wash-off liquor from this row.

- Selected flow: Spent rinse and dewatering effluent
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_liquids.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_liquids`
- Sources: `jacquard-immersion`; `jrc-textiles`

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

### Process: Drying, acceptance and custody release (`release`)

#### Inputs

##### Product flows

###### Electricity used for dewatering and drying equipment (`drying_electricity`)

Submeter actual dewatering and drying drives or allocated duty, including fans and site-controlled electric dryer heat. Allocate extracted-water handling under wash-off and electricity for that equipment once, even for combined equipment. For passive drying record the mode and measured allocation of any real support loads.

- Selected flow: Electricity used for dewatering and drying equipment
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per 1 kg reference flow from cp_utilities.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_utilities`
- Sources: `jacquard-immersion`; `ilcd-allocation`

###### Paper packaging supplied for garment handover (`paper_packaging`)

When used weigh the actual paper wrapping or bag and assign manufacture by evidence. Separately identify each other material, and attribute the lifecycle of any reusable hanger or carrier over measured uses.

- Selected flow: Paper packaging supplied for garment handover
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_residues.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residues`
- Sources: `mittan-redye`; `ilcd-allocation`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

#### Outputs

##### Product flows

###### Completed reactive re-dyeing service for worn cotton garments (`accepted_redye_service`)

Reference exchange. Count only unique accepted garments physically handed over, using their dry intake mass. A completed repeat contributes the article once. Record custody of every rejected or unclaimed article separately.

- Selected flow: Completed reactive re-dyeing service for worn cotton garments
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Generic (`generic`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_orders`
- Sources: `mittan-redye`; `unsd-cpc3-dyeing`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

### Process: Treatment and route support (`manage`)

#### Inputs

##### Product flows

###### Electricity for bath, rinse and shared service loads (`process_electricity`)

Count measured heaters, pumps, mixers, treatment and standby attributable to this service. Exclude separately metered drying and dewatering electricity already counted. Add separately identified fuel or purchased-heat flows if actually used, with corresponding supply-water or onsite fuel/combustion boundary.

- Selected flow: Electricity for bath, rinse and shared service loads
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per 1 kg reference flow from cp_utilities.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_utilities`
- Sources: `jacquard-immersion`; `jrc-textiles`; `ilcd-allocation`

###### Supplied water for equipment cleaning (`equipment_cleaning_water`)

Use actual water supplied for cleaning the dye vessel or associated equipment, excluding any same water already measured by a prewash or rinse meter.

- Selected flow: Supplied water for equipment cleaning
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_liquids.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_liquids`
- Sources: `jacquard-immersion`; `jrc-textiles`

###### Installed batch dye vessel asset share (`batch_dye_vessel_asset`)

Allocate installed supplier inventory or net dry vessel mass. Treat independently collected extractor, heater and dryer or racks as distinct assets; integrated constituents enter only once. Verify each causal lifetime driver.

- Selected flow: Installed batch dye vessel asset share
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_assets.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ilcd-allocation`; `jrc-textiles`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

#### Outputs

##### Product flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Waste flows

###### Dye equipment cleaning wastewater (`equipment_cleaning_wastewater`)

Log spent cleanout including start-up and shade changes. Track retained residues and receiver. If it is measured in combined site discharge use this observation for reconciliation rather than as a second external exchange.

- Selected flow: Dye equipment cleaning wastewater
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_liquids.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_liquids`
- Sources: `jacquard-immersion`; `jrc-textiles`

###### Combined dye-service wastewater sent to external treatment (`combined_trade_effluent`)

Use only when the dye shop actually transfers a combined trade effluent via the documented sewer or transfer route. Use the bulk quantity once at this interface. If incoming branches remain segregated or are treated in-house, represent their actual boundaries instead of this combined external row.

- Selected flow: Combined dye-service wastewater sent to external treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_liquids.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_liquids`
- Sources: `jrc-textiles`

###### Dye-service lint collected before discharge (`collected_dye_lint`)

Where screened lint is collected separately weigh net waste and record water fraction and recipient. No parallel discharge mass of the same collected solids.

- Selected flow: Dye-service lint collected before discharge
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_residues.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residues`
- Sources: `jrc-textiles`

###### Spent filter medium from dye-liquor or wastewater treatment (`spent_dye_filter_media`)

Where actually used and replaced, identify one actual medium per row, weigh discarded media including adhered liquor on a declared basis, and link to the receiver.

- Selected flow: Spent filter medium from dye-liquor or wastewater treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_residues.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residues`
- Sources: `jrc-textiles`

###### Dewatered sludge from on-site dye-service wastewater treatment (`onsite_treatment_sludge`)

Use for in-boundary treatment only when sludge is generated. Record wet quantity, solids and named relevant analytes separately and trace stabilization, hauling and destination. Do not duplicate sludge from a linked external treatment process.

- Selected flow: Dewatered sludge from on-site dye-service wastewater treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_residues.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residues`
- Sources: `jrc-textiles`

##### Elementary flows

###### Chloride released in final effluent to named receiving water (`treated_effluent_chloride`)

Use only at a verified treatment-to-environment interface within the modelled treatment boundary, with measured or demonstrated appropriate mass load and receiving compartment. Sewer transfer and purchased salt do not establish this load.

- Selected flow: Chloride released in final effluent to named receiving water
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_liquids.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_liquids`
- Sources: `jrc-textiles`

###### Chemical oxygen demand released in final effluent to named receiving water (`treated_effluent_cod`)

Use oxygen-equivalent mass at the actual treatment outlet if the downstream model has a matching COD flow. Record sampling basis and assess possible overlap with individually modelled organic species for each applied impact method. Colour and COD are not parent-dye concentration.

- Selected flow: Chemical oxygen demand released in final effluent to named receiving water
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_liquids.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_liquids`
- Sources: `jrc-textiles`

###### Identified parent reactive dye in final effluent to named receiving water (`treated_effluent_parent_dye`)

Instantiate separately per identified parent-dye species with a compatible flow and measured or validated prediction of actual final-outlet species load. A purchase identity or measured colour alone cannot establish the species or mass in the outlet.

- Selected flow: Identified parent reactive dye in final effluent to named receiving water
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_liquids.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_liquids`
- Sources: `jrc-textiles`

###### Identified reactive dye hydrolysis product in final effluent to named receiving water (`treated_effluent_hydrolysate`)

If applicable instantiate one row per identified hydrolysis product tied to actual final-outlet measurement or validated fate evidence. Report uncharacterized relevant fractions as gaps and never rename them as the unchanged input dye.

- Selected flow: Identified reactive dye hydrolysis product in final effluent to named receiving water
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_liquids.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_liquids`
- Sources: `jrc-textiles`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `shared_bath_and_site` | multi-order batches and shared resources | Subdivide by actual formulation additions, water fills, meters and work events. Within one homogeneous cotton load of the same treatment conditions, apportion remaining inseparable bath activity by measured dry mass loaded on that attempt. For materially different shades, compatible garments with different absorption, or partly separate phases, use separately measured processes or demonstrate a physical member-specific driver. For shared water use, heat, equipment, environmental controls, and support, first account for distinct meters and then use actual phases and load, volume, measured duty, or causal ventilation or occupied-area time. Include all facility services in shared totals even when outside this PCR. Reconcile to measured totals and disclose uncertainty. Rates and retail value cannot substitute for physical causation. | `jacquard-immersion`; `ilcd-allocation` |
| `rework_reuse_and_handover` | rework, failed attempts and internal reuse | Link each trial, affected order, wet reprocessing step, drying and waste quantity to its cause. Attribute unresolved, aborted or permanently rejected attempted jobs to the eligible service cohort before normalization. Track pending garments and related activity consistently across cutoff, then respect their final status. Once handed over, a uniquely accepted garment contributes its dry intake mass once. Reconcile reused liquid to its parent, destination and later purge. Keep the same active dye, water or residues from being counted once as new inputs and again as returns; assign replenishment and reuse handling where caused. Internal use, retained garment value and avoided replacement produce no market coproduct or credit. | `mittan-redye`; `jrc-textiles`; `ilcd-allocation` |
| `asset_lifetime_share` | vessels, extractors, drying plant, collection or treatment plant | For each asset allocate its installation, maintenance and end-of-life system to the applicable share of complete service-life activity. Match actual vessel duty or documented batch-volume hours, extractor or drying activity, and measured treatment throughput or duty if causally applicable. Include all uses, downtime and nonproduction phases where causally allocable, recorded past use and an evidenced forecast of remaining activity. Use one boundary and compatible lifetime denominator per asset, with nonoverlapping periods and maintenance events. Reconcile cumulative period and user shares to one at retirement. Record uncertainty and update estimates. Use actual installed mass or equipment-specific supply data. | `ilcd-allocation` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_orders` | release | received articles, attempts, acceptance and handover | intake weighing and order/quality record | item ID, ownership/custody, fibre and trim, prior treatment and conditions, shade goal, scale and tare, dry intake, batch links, time and reason for repeated or failed attempts, finishing, outcome, handover | Record each dry intake and link every attempted stage. At inspection record agreed versus achieved shade, integrity and fit checks, accepted exceptions and any required test. Close custody with actual returned, unsuccessful or uncollected status. Aggregate the unique dry intake kg of accepted returned items. | kg, item, date and time | every item, attempt and actual disposition | matched cohort or reporting-period closed outcomes plus open-order reconciliation | all actual sites in the declared service route | per 1 kg reference flow | calibration, garment description, condition and shade assessment record, handover log, invoices or equivalent custody trail. |
| `cp_chemistry` | dye | discrete dye and auxiliary inputs | scale or calibrated doser, supplier product and batch record | product ID, colour index or ingredient identity where available, lot, supplier safety or technical sheet, preparation concentration, salt grade, alkali form, bath target, dosing, phase, additions and balance stocks | Weigh inputs as dispensed. Verify coupled dilution, actual solvent water separately, active basis where disclosed, pH and temperatures at meaningful measured times, and addition sequence. Keep shifts across product and shade classes separate. Attribute quantities to same-cohort accepted intake kg including failures. | kg, L, °C, min, pH | each input, batch, and applicable hold/stock reconciliation | reporting cohort across preparation, dye and wash-off | exact product stock and batch equipment including support mixing | per 1 kg reference flow | calibrated instrument, signed batch sheet, supplier lot/identity or assay, uncertainty for private formulation. |
| `cp_liquids` | washoff | phase water, bath liquor, internal carryover and treatment transfers/final outlet | metering, calibrated weighing or density conversion, matched samples | stage and time, gross and tare or flow/volume, liquid density and temperature, quality measure and method, reused bath IDs, held mass, discharges, receiver, sample concentration and basis | Measure supply water and actual successive phase flows and liquid carried on the garment or remaining in equipment. Use wet-minus-dry measurements with solids changes accounted or a validated estimate. Match flow-weighted liquid sampling to actual discharges covering bath dumps and wash-off spikes. Confirm collection pathway, treatment and final receiver for modelled outlets. | kg, L, kg/L, mg/L, °C, colour, conductivity, pH | each phase or outlet interval with representative sampling | reconciled batch/site and receiving-treatment periods | all relevant meters, vessel drains, transfer/treatment interfaces | per 1 kg reference flow | paired flow and samples, analyses, destination proofs, detection limits, closures and uncertainty. |
| `cp_utilities` | manage | electricity, delivered or generated heat, fuel and associated environmental sources | submeter, duty log and bills/utility or emissions record | meter, interval, bath/rinse/dry phase, electricity, fuel or thermal delivery, water temperatures, supply and return basis, actual drying and standby, shared-use group, species and outlet | Collect compatible metered utility energy or calculate from matched measured flows and duty. Use the actual thermal generation boundary and attribute shared consumption with measured activities. Where a direct combustion or other material release exists substantiate species-specific mass or applicable device- and fuel-specific measurement/factor with its uncertainty. | MJ, kWh, kg, °C, min, matched emissions basis | matched phases and billing reconciliation | operating periods plus relevant standby and start-up | actual batch equipment, water heating, dryer, treatment and shared loads | per 1 kg reference flow | installed configuration and meter identification, matched logs and total bills, source evidence and uncertainty. |
| `cp_residues` | manage | residual stock solutions, lint, filter media, sludge, packing, transport and incidental loss | scale, treatment manifest, incident, utility and logistics record | product or residue ID, wet gross and tare, solids share, material identity, destination or compartment, transport mode and mass/distance, quantity held and transfer date | Reconcile retained material to actual shipments, packing issue and return, and incidental loss by actual material and receiving compartment. Test dye or solids content where needed. Match treatment assets or datasets and transport. | kg, L, km, kg·km | each generated lot or shipment and material use; each incident | matched cohort and closing stock intervals | collection areas, dispatch and actual handling/receiver | per 1 kg reference flow | scale calibration, field/dispatch record, receiving and treatment proof, test and uncertainty. |
| `cp_assets` | manage | complete asset share | installation, maintenance and measured service history | installed model and serial, dry mass or bill of materials, dates, life-use counters, users/routes, maintenance and renewal, remaining projected activity | Track directly linked physical duty by asset and all users, document assignment of idle or nonproduction events, establish matching past and remaining use. Exclude embedded assets counted in the installed machine and track separate replacement events. | kg, h, L, other documented activity basis | commissioning, work counters, period close, replacement and retirement | entire use and nonoverlapping subsets | actual installed vessels, other distinct equipment and appropriate site infrastructure | per 1 kg reference flow | supplier or measured installed inventory, commissioning and maintenance records, full-life activity and reconciliation. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_redye` | reference service and attributable exchanges | Divide each attributable exchange by summed net dry intake kg of the unique accepted handed-back articles in the same closure cohort. Include work for repeated and permanently failed attempts in that cohort burden. Where modelling a period cut use stable opening and closing open-order ledger and one transfer of its accumulated activity to the final outcome. Zero completed output precludes a finite normalized dataset. | cp_orders; attributable exchange and open-order balances | exchange per 1 kg accepted reference service | `mittan-redye`; `ilcd-allocation` |
| `batch_liquor_closure` | bath, rinse, wash-off and any reuse | Across each phase sum initial held liquor, measured external fills and solution water, and wet carryover or reuse delivered from other phases. Reconcile to discarded or transferred liquor, final equipment and garment hold-up, any measured evaporation, and the signed remaining water difference. Keep a consistent water or whole-liquor basis and record dissolved or suspended mass additions/removals when using a whole-liquor basis. Internal transfers cancel at the service boundary. | cp_liquids; cp_chemistry; cp_orders | phase-specific expenditure, transfer and closing quantities with residual and uncertainty | `jacquard-immersion`; `jrc-textiles` |
| `named_water_load` | treatment inlet transfers and final discharge | Multiply measured phase/outlet volume in L by its matching measured concentration in mg/L and divide by 1,000,000 to obtain kg on the stated analyte basis; sum only nonoverlapping measurement intervals. Bound non-detects using method limits and disclose sampling gaps. Compare measured chloride loads with known inputs and actual retained/other routes after background correction where appropriate. For dye, separate measured parent and hydrolysis products, the evidence of fixation on cotton, remaining unfixed carryout, liquid and solids pathways, and uncharacterized fractions. Use a conserved equivalent only with verified compositions, reaction basis and uncertainties. Keep colour, pH and conductivity as monitoring evidence. | cp_liquids; cp_chemistry; cp_residues | recorded bulk transfer and named analyte loads by interface and receiving compartment | `jrc-textiles`; `jacquard-immersion` |
| `asset_mass_or_inventory` | capital exchanges | Multiply the period activity caused by the eligible cohort over the asset's whole-life activity by the installed asset mass or compatible full lifecycle inventory, then apply the reference denominator. Reconcile cumulative attribution across users and periods on the same configuration. For a separately documented replacement use its installation and retirement boundaries once. | cp_assets; cp_orders; cp_utilities; cp_liquids | attributable equipment mass or compatible equipment inventory | `ilcd-allocation` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `traceable_garment_and_route` | reference, compatibility and release | Bind the actual fibre and trim check, original colour and care/condition to the commercial redye order, real bath recipe, dated accepted result and custody closure. Retain a record of all failed and repeat jobs. Where a method is contracted or measured retain its specimen, protocol and limit. | supplier fibre information or verification, intake record, batch link, shade/condition release record and handover. |
| `identifiable_liquid_fate` | chemistry and environmental coverage | Quantify concentrations on the same basis as the measured wet transfer. Verify actual receiving treatment and independently check any final environmental loads. Identify effect of formulation uncertainty, unknown species or transformation, sampling frequency and nondetects. Describe real disposition of residual dye mixture and solids. | matched composition, phase and outlet logs, receiving proof and analytical methods, uncertainty and sensitivity. |
| `causal_attribution` | pooled activity and lifetime | Bind to physical drivers and close across other uses, cumulative capital shares and periods. Maintain activity and inventory closure within stated metering bounds and explain substantive discrepancies. | phase meters, site reconciliations, documented duty, logs and equipment lifetime records. |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_redye_route` | service applicability | Reject manufacturing, unverified shell material, stripping or lighter-shade routes, untraceable formula or treatment, and technically incompatible processes. A generic product or operator listing cannot substitute for the actual recipe and facility evidence. | `unsd-cpc3-dyeing`; `mittan-redye`; `jacquard-immersion` |
| `validate_output` | service quantity and acceptance | Reject nonpositive, nonfinite or unverified accepted dry intake mass; duplicate released item IDs; absent actual handover or documented quality; a count or nameplate replacement for mass; and accounting that drops attributable failures or duplicates attempts. Separate unclaimed and unfinished garments. | `mittan-redye`; `ilcd-allocation` |
| `validate_exchange_closure` | site resources, bath and waste | Reject incompatible mass/volume conversion, unclosed liquids or stock with material unexplained discrepancy, dye active quantities derived from undifferentiated formulation mass or colour, wash-off double counts, unsupported decolourization or pollutant removal, and mixed and unmixed transfers counted over the same physical handoff. Material uncharacterized releases make the associated coverage incomplete. | `jacquard-immersion`; `jrc-textiles` |
| `validate_shared_and_comparison` | capital and comparable use | Reject inconsistent lifetime boundaries, unsupported physical weights, missing non-route uses and duplicated assets or shared support. Restrict comparisons to compatible article and original/shade outcomes, assessment conditions, coverage of repeated work and acceptance, heating, handover, waste treatment boundary and geography. No garment-life-extension or replacement offset enters the reference inventory. | `mittan-redye`; `jrc-textiles`; `ilcd-allocation` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Model an evidenced commercial cotton garment re-dye service stated by route, scope, facility, accepted quality and treatment data. |
| allowed_use | Process and product-system modelling for a matched post-use garment route with consistent measurement and actual custody and waste boundaries. |
| excluded_use | Unmatched production dyeing, unsourced process defaults, future wear outcomes or replacement credits, clean-only services, and universal quality or product claims. |
| required_metadata | All required reference qualifiers with documented order and recipe, actual treatment and analyte evidence, allocation and physical asset activity, region, site and period. |
| required_quality_disclosure | Declare substantive omissions or estimates, site-representative sampling, unresolved speciation, qualification of end-state measures, evidence cutoffs, and uncertainty. |
| update_trigger | Change in fibre or order criteria, bath chemistry or material identity, heating, wash-off, drying, treatment receiver, measured outlet, handover or equipment scope. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-dyeing | official_guidance | UN Statistics Division, Central Product Classification 3.0 Explanatory Notes, 30 June 2025, pp. 476 and 531–532. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 97150 covers non-production dyeing of apparel/textile articles and refers yarn/cloth dyeing to 88213; neighboring cleaning, pressing, leather/fur manufacture and hair colouring have distinct boundaries. |
| mittan-redye | dataset | MITTAN, Repair / Redye, Reactive dye and About re-dyeing, accessed 3 December 2026. https://mittan.asia/en/repair/ | Separately priced reactive re-dyeing of previously worn MITTAN apparel, darker colours and dyer-controlled final shade, compatibility and mottling limits, possibly chargeable repeat work. Specific bath chemistry, equipment and waste destinations are not disclosed. |
| jacquard-immersion | handbook | Jacquard Products, Procion MX Instructions, 6 August 2015, Immersion Dyeing Cellulose Fibers and Rinsing, pp. 2–3. https://store.jacquardproducts.com/cdn/shop/files/Procion_MX_Instructions.pdf?v=9714877878293284225 | Primary route example for cellulose immersion, preparation, salt, soda ash fixation, graded-temperature rinsing and surfactant wash-off. Manufacturer-specific example settings are not foreground defaults or MITTAN operating measurements. |
| jrc-textiles | official_guidance | European Commission JRC, Best Available Techniques Reference Document for the Textiles Industry, 2023, §§2.7.3.1, 2.7.8.1–2.7.8.2, 4.1.7.3–4.1.7.4 and 8.2.8, DOI 10.2760/355887. https://publications.jrc.ec.europa.eu/repository/handle/JRC131874 | Batch cellulose dye, salt and alkali roles, fixation vs hydrolysis, removal of unfixed dye, wastewater analytes, variable dye fate and treatment/residue pathways. The document addresses industrial plants; use for process mechanisms only. |
| ilcd-allocation | official_guidance | European Commission JRC, ILCD Handbook, General Guide for Life Cycle Assessment, detailed guidance, March 2010, §§7.9.2–7.9.3, printed pp. 255–257 and 263–268. https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf#page=275 | Supports subdivision and physical allocation for attributional modelling. Actual route driver and service-life closure require foreground records. |
