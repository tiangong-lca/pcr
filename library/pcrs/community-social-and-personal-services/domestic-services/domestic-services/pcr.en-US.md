---
pcr_id: pcr.community-social-and-personal-services.domestic-services.domestic-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Household-employed washing and line drying

## 1. Scope and Applicability

Apply this PCR to a private household that directly employs personnel to wash its own normally soiled, washable cotton clothing and linens in the home. The route uses a front-loading electric washer supplied with municipal cold water, a formulated liquid laundry detergent, a sanitary sewer connection and passive outdoor line drying. Include sorting, loading, washing, rinsing, spinning, line drying, folding and return for household use. Employment records establish who provides the service. Load, utility and acceptance records establish the physical service delivered. A manufacturer's manual confirms a compatible cold-mains-only front-loader. A cold wash programme on a model with multiple feeds is insufficient to verify actual external hot-water use. [Sources: `unsd-cpc3-domestic-2025`; `ca-edd-household-employer`; `us-dol-domestic-laundry`; `ornl-bern-washer-1998`; `bosch-wak24270za-cold-feed`]

The domestic-services subclass covers multiple household-employment functions. This PCR covers only the stated laundry route. Independent on-site or off-site laundry contractors, laundromats and agency staff employed and directed by the agency fall outside the scope. Textile cleaning supplied by an independent unit follows its principal product, such as other textile cleaning services for households. Unpaid washing by household members is outside the service output but belongs in the all-user allocation ledger when equipment is shared. Exclude commercial loads, childcare, ironing, powered drying, external hot-water feed, disinfection, healthcare linen, septic systems and mixed loads containing out-of-scope items. [Source: `unsd-cpc3-domestic-2025`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.domestic-services.domestic-services |
| classification_refs | CPC 3.0 98000, Domestic services; narrower household-employed laundry subset |
| covered_products | Directly employed in-home machine washing and passive outdoor line drying of household-owned cotton clothing and linens |
| excluded_products | Independent textile cleaning, unpaid household production, disinfection, powered drying and other household duties or laundry routes |
| representative_product | Accepted washing and line-drying service for ordinary washable cotton clothing and linens returned ready for household use |
| production_route | Accept and sort used textiles → cold-water-fed front-loader wash, rinse and spin → outdoor line dry → fold, inspect and return |
| market_state | Completed service under a direct household employment relationship, evidenced by household acceptance and return |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Wash, passively line dry and return the household's ordinary washable cotton clothing and linens ready for use |
| How much | 1 kg of accepted dry textile mass measured at return |
| How well | Match the original item set, remove the agreed ordinary visible soil, leave no visible detergent residue and achieve the declared stable dry mass condition without damage attributable to the service |
| How long or cycle | From acceptance of the soiled items to their dry return and acceptance, including any attributable waits and rework; declare actual elapsed time |
| reference_flow_link | `accepted_laundry_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted household cotton washing and line-drying service |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` (accepted dry textile mass) |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Household-employer status and work assignment; household and site; observation period; textile articles and composition; ordinary soil class; washer model; batch mass and loading; wash/rinse/spin settings; water source and external hot-feed status; detergent formulation and dose; outdoor drying conditions and elapsed time; accepted stable dry mass protocol; acceptance and return and rework counts; electricity supply; wastewater destination; equipment-sharing and actual provider coverage |

The mass is measured on the clean dry articles at handover and excludes baskets and other carriers. For comparisons, match the textile mix, initial soil, accepted cleanliness and dry endpoint and turnaround. Record paid hours as employment and scheduling evidence. They do not measure delivered textile mass or establish comparable environmental performance.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `dry_textile_mass` | reference product | Mass | kg | Weigh the tared accepted textiles under the declared conditioning and repeat-weigh criterion using cp_accept. Exclude wet mass, tare, missing or rejected items. |
| `detergent_mass` | wash_detergent | Mass | kg | Measure as-dosed formulated product. Convert a recorded volume only with a product-specific verified density at the stated conditions. Do not substitute active ingredient mass. |
| `washer_energy_basis` | wash_electricity | Energy | kWh | Collect the measured appliance energy and assigned support energy on the same scope; internal heating is in the plug reading. Convert kWh to MJ by multiplying by 3.6 if required by the linked flow. |
| `sewer_quantity` | wash_effluent | Volume | L | Meter discharge; convert mass to volume only with a documented density, or use a documented and reconciled water balance. Record the sewer destination and distinguish evaporated or retained water. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Household-owned, previously used washable cotton clothing and linens arrive at the home's sorting point with the employment relationship and intended use recorded |
| starting_condition_role | foreground_start |
| product_classification_scope | In-home laundry work produced by a private household as employer, limited to the declared route |
| recursive_input_rule | Treat existing textiles as a custody input at service entry; trace the upstream production of consumed supplies, delivered electricity and water, and attributable dedicated and shared laundry assets |
| upstream_dataset_requirement | Link geography- and route-matched inventories for electricity, water supply, detergent and packaging, equipment and actual support and transport; link downstream collection and treatment for the documented discharge and waste destinations |
| disclosure | State acceptance and handover endpoints, employment evidence, load linkage, energy and water boundaries, upstream and treatment coverage, asset and journey shares, and exclusions and missing data |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_employer` | service eligibility | Verify that the household is the employer and directs the laundry work. Agency referral can be compatible when the household is the actual employer. Independently provided textile cleaning remains a separate service even if performed in the same home. | unsd-cpc3-domestic-2025; ca-edd-household-employer |
| `boundary_sequence` | all foreground stages | Include receipt, preparation, laundering, outdoor line drying, verification and return. Include attributable attempts, rewash, routine washer cleaning and maintenance, installation shares and service-dedicated travel actually used. Track starting stock and unfinished articles across periods. Subsequent use and soiling are outside the service. | us-dol-domestic-laundry; ornl-bern-washer-1998 |
| `boundary_textiles` | intake and handover | Track existing textiles in custody and their return or loss. Their pre-existing manufacture belongs to the textile life cycle; this service conveys no new textile manufacture or disposal credit. Record any service-caused damage and actual discard and treatment; disclose any replacement outside the service model. | eu-pef-annex-i |
| `boundary_utilities` | washer operation and drying | Assign metered power, mains water and sewer discharge. Distinguish internal electric water heating from supplied hot water, and discharged wastewater from water removed during line drying. Include collection, treatment and packaging disposal once; onsite direct release of raw effluent is outside this route. | ornl-bern-washer-1998; bosch-wak24270za-cold-feed; eu-pef-annex-i |
| `boundary_actual_exchanges` | included assets, supplies and support | Screen washer, basket, clothesline and pegs for installation, maintenance and retirement. Screen the real purchase, transport, residue and release paths; name additional exchanges individually. Include only service-attributable portions of shared facility utilities and trips. Household living, personal consumption and general building use outside the service have no automatic share. | eu-pef-annex-i |

## 6. Process Inventory Structure

The cards identify individual exchanges. Conditional examples apply only when supported by records. Use one exchange for each actual detergent formulation, packaging material, repair component, transport mode and material residue beyond those shown. Use matched foreground/provider boundaries to prevent double counting. The textile input records custody; internal sorted, wet and dried states use the same batch ledger. The quantitative output represents a service, with textile mass as its measure.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| intake | Receive, sort and identify household textiles | required | Direct household employment and eligible textile intake | foreground_production | per 1 kg reference flow |
| wash | Dose, wash, rinse and spin | required | Actual electric front-loading washer with municipal cold feed and sanitary sewer | foreground_production | per 1 kg reference flow |
| handover | Line dry, inspect, fold and return | required | Outdoor passive drying and accepted dry handover | foreground_production | per 1 kg reference flow |
| support | Attribute laundry equipment, journeys and material treatment | conditional | Asset, travel, packaging and residue records for actual support; equipment share applies whenever an asset is used | foreground_support | per 1 kg reference flow |

### Process: Receive, sort and identify household textiles (`intake`)

#### Inputs

##### Product flows

###### Household-owned used cotton textiles (`intake_textiles`)

The physical custody input is the household's existing cotton articles, registered by batch and article. Track intake moisture and tare; carry no new manufacture into this custody exchange.

- Selected flow: Household-owned used cotton textiles
- Flow property / unit: Mass / kg
- Amount rule: Attributable tared intake mass with stated moisture condition per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_intake`
- Sources: `ornl-bern-washer-1998`

### Process: Dose, wash, rinse and spin (`wash`)

#### Inputs

##### Product flows

###### Low-voltage grid electricity (`wash_electricity`)

Include electricity for wash, rinse and spin, built-in heating, laundry-specific standby and metered support with the same supply. Use separate supply rows when their grid/provider identity differs.

- Selected flow: Low-voltage grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered electricity including repeats and washer care per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power`
- Sources: `ornl-bern-washer-1998`

###### Municipal potable tap water (`wash_mains_water`)

The washer draws municipal potable water at the point of delivery. Include all eligible wash, rinse and care-cycle draws. Heat added by the appliance is counted in electricity.

- Selected flow: Municipal potable tap water
- Flow property / unit: Volume / L
- Amount rule: Attributable metered inlet volume per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water_wash`
- Sources: `ornl-bern-washer-1998`

###### Formulated liquid laundry detergent (`wash_detergent`)

Meter or weigh the formulation actually dispensed, including rewash and spills attributable to the service. Keep different formulations and any additional named maintenance chemicals in separate exchanges.

- Selected flow: Formulated liquid laundry detergent
- Flow property / unit: Mass / kg
- Amount rule: Actual formulated product mass by formulation, including specifically reconciled losses per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supply_wash`
- Sources: `ornl-bern-washer-1998`

#### Outputs

##### Waste flows

###### Household laundry wastewater to sanitary sewer (`wash_effluent`)

Connect the wash and rinse wastewater to the verified sewer and treatment route. Record relevant detergent and released fibre loads when measured; these remain in the wastewater passed to treatment. Sediment or lint physically caught and discarded has its own waste exchange.

- Selected flow: Household laundry wastewater to sanitary sewer
- Flow property / unit: Volume / L
- Amount rule: Meter the actual drain volume or derive it from the reconciled water balance per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water_wash`
- Sources: `ornl-bern-washer-1998`

###### Discarded captured cotton lint (`captured_cotton_lint`)

Include when lint is physically captured in a filter or trap and sent to a documented waste route. Use a composition-specific additional row if the captured material differs. Keep lint carried by sewer discharge in the wastewater pathway.

- Selected flow: Discarded captured cotton lint
- Flow property / unit: Mass / kg
- Amount rule: Measured separately collected mass with moisture state and destination per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supply_wash`
- Sources: `ornl-bern-washer-1998`

### Process: Line dry, inspect, fold and return (`handover`)

#### Outputs

##### Product flows

###### Accepted household cotton washing and line-drying service (`accepted_laundry_service`)

Record service delivery on the tared dry mass of eligible textiles, which remain household property. One verified handover record per lot establishes service output.

- Selected flow: Accepted household cotton washing and line-drying service
- Flow property / unit: Mass of textiles serviced / kg
- Amount rule: 1 kg
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_accept`
- Sources: `ornl-bern-washer-1998`

##### Elementary flows

###### Water vapour released to outdoor air (`drying_vapour`)

Use the actual moisture loss from outdoor line drying and verified compartment. Separately trace drips, rain input, retained moisture and any actual non-water species. Keep water loss and litre quantities linked through the water balance; no universal evaporation factor.

- Selected flow: Water vapour released to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Supported mass released to outdoor air per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water_handover`
- Sources: `ornl-bern-washer-1998`

### Process: Attribute laundry equipment, journeys and material treatment (`support`)

#### Inputs

##### Product flows

###### Passenger travel by petrol car (`laundry_car_trip`)

Conditional exchange for actual service-attributable passenger travel by petrol car. Document occupancy and use a different verified row for other modes or fuel types. Record the non-motorised or no-trip case without imputing vehicle travel.

- Selected flow: Passenger travel by petrol car
- Flow property / unit: Passenger distance / passenger·km
- Amount rule: Attributable actual passenger-distance after journey reconciliation per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_trip`
- Sources: `eu-pef-annex-i`

###### Front-loading electric household washing machine (`washer_share`)

Link one matched durable product equivalent based on measured eligible cycles, including repeats and wear-sensitive subdivision. Include relevant installation and shared maintenance without duplicating separately linked retirement.

- Selected flow: Front-loading electric household washing machine
- Flow property / unit: Item count / item
- Amount rule: Supported lifetime share of the actual asset, expressed per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `eu-pef-annex-i`

###### Reusable rigid laundry basket (`basket_share`)

Link one matched durable product equivalent based on attributed basket trips. Include relevant installation and shared maintenance without duplicating separately linked retirement.

- Selected flow: Reusable rigid laundry basket
- Flow property / unit: Item count / item
- Amount rule: Supported lifetime share of the actual asset, expressed per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `eu-pef-annex-i`

###### Outdoor laundry clothesline (`line_share`)

Link one matched durable product equivalent based on attributed occupied length-time. Include relevant installation and shared maintenance without duplicating separately linked retirement.

- Selected flow: Outdoor laundry clothesline
- Flow property / unit: Item count / item
- Amount rule: Supported lifetime share of the actual asset, expressed per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `eu-pef-annex-i`

###### Reusable clothes peg (`peg_share`)

Link one matched durable product equivalent based on attributed peg use events. Include relevant installation and shared maintenance without duplicating separately linked retirement.

- Selected flow: Reusable clothes peg
- Flow property / unit: Item count / item
- Amount rule: Supported lifetime share of the actual asset, expressed per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `eu-pef-annex-i`

#### Outputs

##### Waste flows

###### Discarded front-loading electric household washing machine (`retired_washer`)

Represent the verified retirement route with its attributable share only when treatment is outside the selected asset inventory. For a live asset document the evidence and uncertainty for its expected route; reconcile at retirement.

- Selected flow: Discarded front-loading electric household washing machine
- Flow property / unit: Item count / item
- Amount rule: Supported allocated retired item equivalents, expressed per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `eu-pef-annex-i`

###### Discarded reusable rigid laundry basket (`retired_basket`)

Represent the verified retirement route with its attributable share only when treatment is outside the selected asset inventory. For a live asset document the evidence and uncertainty for its expected route; reconcile at retirement.

- Selected flow: Discarded reusable rigid laundry basket
- Flow property / unit: Item count / item
- Amount rule: Supported allocated retired item equivalents, expressed per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `eu-pef-annex-i`

###### Discarded outdoor laundry clothesline (`retired_line`)

Represent the verified retirement route with its attributable share only when treatment is outside the selected asset inventory. For a live asset document the evidence and uncertainty for its expected route; reconcile at retirement.

- Selected flow: Discarded outdoor laundry clothesline
- Flow property / unit: Item count / item
- Amount rule: Supported allocated retired item equivalents, expressed per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `eu-pef-annex-i`

###### Discarded reusable clothes peg (`retired_peg`)

Represent the verified retirement route with its attributable share only when treatment is outside the selected asset inventory. For a live asset document the evidence and uncertainty for its expected route; reconcile at retirement.

- Selected flow: Discarded reusable clothes peg
- Flow property / unit: Item count / item
- Amount rule: Supported allocated retired item equivalents, expressed per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `eu-pef-annex-i`

###### Discarded HDPE detergent bottle body (`waste_bottle`)

Add only when the actual detergent pack has an HDPE body. Link separately measured components, such as the cap, and use the documented municipal treatment path. Count supplier-included packaging treatment once.

- Selected flow: Discarded HDPE detergent bottle body
- Flow property / unit: Mass / kg
- Amount rule: Measured body mass allocated by actual formulated detergent consumed per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supply_support`
- Sources: `eu-pef-annex-i`

###### Damaged discarded cotton household textile (`waste_textile`)

Use only for household cotton textiles discarded following documented service-caused damage. Maintain the item disposition and actual waste routing; remove discarded textile mass from the accepted output.

- Selected flow: Damaged discarded cotton household textile
- Flow property / unit: Mass / kg
- Amount rule: Measured tared discarded mass at stated moisture per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supply_support`
- Sources: `eu-pef-annex-i`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocation_cycles` | electricity, water, detergent and discharges | Subdivide by appliance, load and site before allocating. Identify eligible paid-work cycles separately from unpaid household cycles and other services. Exclude mixed ineligible loads from the eligible dataset; trace all assigned and unassigned activity. Use measured power and recorded occupancy time for shared standby where justified, and separate volume or dosing records for shared support. Reconcile whole-meter and stock totals including non-study use. | eu-pef-annex-i; ornl-bern-washer-1998 |
| `allocation_acceptance` | accepted return and rework | Assign all initial, failed and repeat attempts for eligible work to its accepted service pool, with documented dispositions for unresolved or discarded textiles. Count accepted mass once on final return. Preserve failed-load burdens even if the window closes before completion; use linked cohort accounting or explicit opening and closing balances. Treat constituent textiles and sewer waste as custody items and residues without a co-product credit. | eu-pef-annex-i |
| `allocation_assets` | each washer, basket, clothesline and peg | Directly trace dedicated maintenance where possible. For indivisible manufacture, installation, shared maintenance and retirement, use actual active washer cycles, basket trips, clothesline occupied length-time and peg use events as asset-specific drivers. Substantiate their physical relationship, including differences in cycle wear, and adjust or subdivide when unequal use would distort the share. For each asset and burden ledger, divide eligible driver units by the supported lifetime driver total across eligible, other, idle/reserved capacity where physically relevant, and historic use. Record allocation across every use and period, with past assigned, current assigned and remaining shares summing to 1. At retirement reconcile final realized allocation across all users and periods. Disclose and test expected-life assumptions, retain signed adjustments and do not reset the fraction by study or owner. | eu-pef-annex-i |
| `allocation_journeys` | attributable journeys | Attribute dedicated trip distance directly. Split linked multi-stop routes using the documented service-induced distance and occupancy relevant to the transport inventory, and reconcile all use with the whole route. For unresolved material shared journeys, retain an explicit gap and quantify sensitivity when evidence permits. Do not substitute wages, revenues or paid hours. | eu-pef-annex-i |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake | intake | intake_textiles | Employment and custody ledger | pseudonymous site and work assignment; employer relationship; batch and item IDs; composition; soil; intake mass, moisture and tare; opening/closing status | Verify household employment and assignment; weigh the eligible batch and retain item IDs across sorting and return; separate mixed and ineligible batches | kg | each intake and route exception | same cohort from receipt through final disposition | private household at point of intake | per 1 kg reference flow | work assignment or payroll record; item reconciliation; valid tare |
| cp_accept | handover | accepted_laundry_service | Handover and acceptance ledger | batch and item IDs; scale and tare; two or more dry weighings; spacing; temperature and humidity; stated stability limit; acceptance checklist/result and return date; rework link | Declare comparable conditioning and drying endpoints; repeat tared weighing at the documented interval until the difference is within the justified tolerance and no dampness remains; verify all items, visible soil, residue and damage against the agreed criteria; count each accepted lot once | kg | each accepted return and each reject | full receipt-through-return cohort and outstanding items | handover at the same household | per 1 kg reference flow | traceable scale and repeat readings; documented acceptance; unsuccessful first passes linked |
| cp_power | wash | wash_electricity | Appliance and support metering | appliance ID; timestamp; register; units; mode; cycles/settings; active, internal heat, standby and cleaning; overlapping use; supply | Submeter intervals, calibrate meter and reconcile active, standby and support totals with batch and site records; avoid adding a separate heater to a plug reading that contains internal heating Link any attributable support activity to the appliance and site meter scope using meter and time keys. Close the appliance, support and unrelated shares to the source reading. If support has a distinct measured exchange, add a separate flow and stage protocol without duplicating appliance electricity. | kWh | every cycle and eligible support interval | full cohort plus all-use intervals for allocation | washer supply and separately measured service points | per 1 kg reference flow | calibration; meter trace; interval and allocation checks |
| cp_water_wash | wash | wash_mains_water; wash_effluent | Wash supply and effluent meter log | Custody lot, washer and meter IDs, metered mains inflow and effluent, programme and rinse, rewash, measured postspin textile load mass and tare | Measure washer supply and actual effluent, recording the water retained in the postspin textiles as an internal transfer to handover. Close inflow and discharge including retained moisture and residues. Do not use wash-throughput mass as service acceptance. | L; kg | For each batch, record supply and drainage for every wash, rinse and rewash cycle, and weigh at each post-spin transfer. Where continuous monitoring is impracticable, document representative measurement by programme, load and cycle type. | From intake and sorting of the matched cohort, including its initial textile moisture, through all contributing wash and support cycles to the post-spin handoff to line drying | Actual household washer mains inlet and drain measuring points, sorting and post-spin weighing stations, and the verified municipal sewer connection | per 1 kg reference flow | Calibrated water meters and scales, timed and tared readings by lot, programme and cycle, and verified sewer connection or provider proof. Apply a documented balance tolerance and match inflow, actual drainage, residues and retained moisture to the same batch and drying record. |
| cp_water_handover | handover | drying_vapour | Line drying and moisture balance log | Custody lot, actual drying interval and conditions, postspin and endpoint mass/tare, observed rain, drips, drainage and interruptions | Match incoming postspin moisture with actual drying and measured endpoint. Separate evaporated, drained and reintroduced rainwater by evidence, reconcile to the washer record and keep acceptance and its denominator in cp_accept. | kg; h | For each load, take paired measurements at post-spin receipt and the dry endpoint, and note every drying interval and material rain, drip or interruption. If sampled, document the representative weather and load conditions. | From receipt of the same washed batch through its actual outdoor drying spans and pauses to the dry endpoint, retaining repeated drying after rewash or rewetting | Actual household post-spin sorting and weighing point, the outdoor line, any observed drip or drainage point, and the endpoint weighing station | per 1 kg reference flow | Calibrated scale and paired tared readings with timestamps, lot and weather or interruption records, and evidence for drip, rain or solid-mass corrections. Reconcile to the washer-side record within the declared water balance tolerance and link the dry endpoint to cp_accept. |
| cp_supply_wash | wash | wash_detergent; captured_cotton_lint | Detergent dosing and lint collection log | Load, programme and stock lot IDs, formulation and measured dose plus rewash amount, confirmed captured lint mass/basis and lot | Measure actual issued dosage and captured lint separately by wash. Reconcile stock withdrawals and saved residues, link disposal by same waste-lot ID and avoid adding the measured dose as unusable packaging. | kg | At each detergent dose, including additional doses during rewash, and each removal or transfer of captured lint | For the matched wash cohort from stock receipt or opening balance through dosing and lint collection to reconciliation of any returned detergent or retained residues, using linked stock periods where necessary | Actual household detergent store, washer dosing point, lint capture and tared weighing station, and the transfer point for the captured residue | per 1 kg reference flow | Labelled formulation and stock lot, measured dose record and verified density if converting volume, stock issue/return reconciliation, tared lint readings with declared wet or dry basis, and waste-lot linkage to the actual collection or destination record |
| cp_supply_support | support | waste_bottle; waste_textile | Discarded container and textile custody record | Household stock, load and waste-lot IDs, bottle and textile composition, tared net kg, returns and reuse, actual receiving or municipal route | Weigh actual separately discarded bottles and textiles, reconciling stock issue and custody balance with wash and affected lots. Distinguish returned or usable articles from verified discards; avoid duplicating captured lint or treatment already covered by another exchange. | kg; item | At each bottle or textile return, reuse, discard or actual transfer to a collector, with stock reconciled at the close of each linked period | From household stock receipt or opening balance and issue to the matched cohort through return to usable stock or actual discard and handoff, including unresolved carryover | Actual household storage and waste segregation or weighing points and the verified collector, municipal handoff or receiving point | per 1 kg reference flow | Dated material and custody records for each stock or waste lot, composition and component identification, tared net weights with wet or dry basis where applicable, stock reconciliation and collector or receiving evidence. Check matching wash records for the same lot to avoid duplicate packaging, lint or treatment. |
| cp_asset | support | washer_share; basket_share; line_share; peg_share; retired_washer; retired_basket; retired_line; retired_peg | Asset usage and retirement ledger | persistent asset ID; model and configuration; manufacture/installation datasets; actual driver units by all users; prior, assigned and remaining fractions; expected/actual lifetime activity; repairs; retirement and route | Inspect asset, purchase, use and repair records. Match asset-specific drivers and comparable physical use to evidence for lifetime totals. Retain asset versions and reconciliation across observation periods and owners. Verify retirement route; revise earlier estimates when actual retirement is known | item; cycle; trip; m·h; peg use | each use event, repair and retirement or ledger revision | entire documented asset life or evidence-backed expected life with sensitivity and reconciliation | home, prior use when known, installation and retirement providers | per 1 kg reference flow | asset identity, dated and itemized activity and service life evidence; cumulative share and treatment checks |
| cp_trip | support | laundry_car_trip | Journey and provider ledger | mode, fuel, route, purpose, distance, occupancy, linked errands, seats assigned, provider and coverage | Record dedicated or incremental travel; reconcile passenger-distance against occupancy and route; select the provider inventory matching fuel, geography and actual coverage | passenger·km | each attributable trip | study cohort, including attributable procurement and travel to work | actual origin, destination and intermediate stops | per 1 kg reference flow | trip log and route evidence; no duplicated provider distance |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_laundry` | all inventory rows | Divide each attributable exchange total by the summed tared accepted dry kg of the same service cohort. Include eligible failed and repeat activity in the numerator, and count handover once. Calculate each actual stratum separately; for a combined comparable dataset use a ratio of sums, not an unweighted average of per-load ratios. Reference output is 1 kg. | cp_accept; all attributed exchange totals | exchange amount per 1 kg reference flow | ornl-bern-washer-1998 |
| `reconcile_water` | wash_mains_water; wash_effluent; drying_vapour | Reconcile feed water, inlet textile moisture and any material water in detergent against sewer outflow, dry-return textile moisture, atmospheric loss and separately tracked drips, residues or other destinations. Estimate line evaporation from paired post-spin and final-scale masses only after accounting for drips, rain inputs and changes in dry solids; use a documented density to bridge mass and volume. An incomplete balance cannot establish discharge or evaporation. | cp_water_wash; cp_water_handover; cp_intake; cp_accept; cp_supply_wash; cp_supply_support | accountable water quantities by destination per 1 kg reference flow | ornl-bern-washer-1998 |
| `apportion_assets` | washer_share; basket_share; line_share; peg_share; retired_washer; retired_basket; retired_line; retired_peg | Multiply each asset-level life-cycle burden or retired item count by its attributable supported lifetime share, then normalize. For a period-only record, apportion only the evidenced lifetime fraction attributed to that period. Sum historic, current and unassigned future fractions to 1; true up on retirement without resetting historical fractions. Count retirement only once, either in the selected asset inventory or in a separately linked treatment exchange. | cp_asset; cp_accept | attributable item equivalents per 1 kg reference flow | eu-pef-annex-i |
| `reconcile_supply` | wash_detergent; waste_bottle; waste_textile; captured_cotton_lint | Reconcile issued minus returned stock and measured dosing, residuals and actual waste. Allocate detergent packaging by actual packaged sale unit and measured attributed consumption; assign each package component separately and prevent duplicate waste linkage. Material left in sewer-bound effluent remains in the wastewater pathway. | cp_supply_wash; cp_supply_support; cp_water_wash; cp_water_handover | individually reconciled exchange amounts per 1 kg reference flow | eu-pef-annex-i |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_cohort` | accepted service | Reconcile all in-scope attempts and processed batches to accepted, outstanding, rejected or discarded status. Retain actual cohort boundaries and record programme, loading, ambient drying conditions and service quality. | cp_intake; cp_accept; cp_power |
| `quality_meters` | water and energy | Check calibration, timestamp alignment and tolerances. If sampling is used, cover the observed load sizes, settings, rework, weather, seasons and machine types represented and retain the basis and uncertainty. Meter absolute flows before normalizing. | cp_power; cp_water_wash; cp_water_handover |
| `quality_background` | supplies, waste, travel and assets | Record upstream version, geography, coverage and foreground overlap, actual sewer and waste route, and missing flows. Historic home data supports collection design and route plausibility; it supplies no adopted rates. No undocumented default lifetime, detergent dose, water factor or trip distance. | cp_supply_wash; cp_supply_support; cp_asset; cp_trip; ornl-bern-washer-1998; eu-pef-annex-i |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_eligibility` | employment and route | Reject an independent contractor, agency-employed service, unpaid household run, ineligible mixed load, external hot-feed route, powered drying or unsupported sewer destination. Missing employer or route evidence means eligibility is unresolved. | unsd-cpc3-domestic-2025; ca-edd-household-employer |
| `validate_reference` | accepted_laundry_service | Require the reference row, 1 kg accepted dry textile mass, actual qualifying handover, all required qualifiers and a strictly positive verified cohort denominator. Reject paid hours, machine capacity, item count, wet mass, duplicated output and acceptance without the stipulated inspection. | ornl-bern-washer-1998 |
| `validate_rework` | all collected exchanges | Verify cohort reconciliation and retain failed and repeat activity. Return incomplete work for correction if there are unlinked open items, unexplained rejections or missing material operating records. Missing data must remain explicitly unresolved. | ornl-bern-washer-1998; eu-pef-annex-i |
| `validate_water` | liquid and air pathways | Reject entering full inlet water as sewer discharge when water loss or retention is known; reject undifferentiated raw effluent as an elementary emission to freshwater. Reconcile water destinations and treat only verified outdoor evaporation as water released to air. Require separate measured identity and quantity for a directly emitted constituent when observed; keep untreated constituents in the sewer flow before treatment. | ornl-bern-washer-1998 |
| `validate_allocation` | shared equipment, utilities and travel | Reject repeated full machine burdens, unreconciled fractions, default lifetimes without evidence, or allocation by pay or work hours alone. Require observed or supported denominators and reconcile every asset's whole ledger and all shared meters and journeys. | eu-pef-annex-i |
| `validate_completeness` | life-cycle reuse | Require actual supply, treatment, asset and travel coverage; isolate missing or mismatched identities, locations, units, dataset routes and providers. Withhold a complete life-cycle dataset claim when a material link or attribution is missing. A valid inventory does not establish hygiene, regulatory compliance or comparative equivalence. | eu-pef-annex-i |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | household_employed_laundry_service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Model the declared laundry service or link it once to repeated textile use in a household scenario with matching service quality, water and electricity supply, drying route, scope and geography |
| excluded_use | Generic domestic-worker hours, childcare, commercial laundry, other textile or drying routes, manufacture of the washed item, sanitation claims and comparisons based on mass alone |
| required_metadata | All reference qualifiers; batch, site and date boundaries; measured and estimated fractions; accepted dry endpoint; supply and disposal datasets; actual allocation and asset ledgers |
| required_quality_disclosure | Failed/rewash and open-cohort accounting; route and sampling limits; upstream/treatment gaps; allocation and lifetime sensitivities; departure from comparable textile composition, soil, finishing or turnaround |
| update_trigger | Change of employer model, machine or loading, programmes, utilities, formulation, wastewater destination, drying or handover method, asset or provider mix, or service population |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-domestic-2025 | official_guidance | UNSD, CPC Ver. 3.0 Explanatory Notes, 30 June 2025, PDF pp. 531 and 534, subclasses 97130 and 98000. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Distinguishes household-employer production and independent textile cleaning; no technical or inventory factors |
| ca-edd-household-employer | official_guidance | California Employment Development Department, Household Employer, “What Is a Household Employer?” and “Who Qualifies as a Household Employee?”. https://edd.ca.gov/en/payroll_taxes/household_employer/ | Primary public example listing laundry workers among household employees and workers provided by independent businesses separately; California example, not jurisdiction-independent legal advice |
| us-dol-domestic-laundry | official_guidance | U.S. Department of Labor, Dictionary of Occupational Titles, “Launderers, Private Family”, occupation 302.685-010. https://www.dol.gov/agencies/oalj/PUBLIC/DOT/REFERENCES/DOT03A | Domestic machine laundry operations: sorting, setting and washing, measuring detergent, and folding; reports powered drying and ironing too, which are excluded here |
| ornl-bern-washer-1998 | literature | J. J. Tomlinson and D. T. Rizy, Bern H-Axis Clothes Washer Study, ORNL/M-6382, 1998, sections 3.5–3.6 and 4.10–4.11, Figures 3.9, 4.14 and 5.8, and Appendix C. https://www.energystar.gov/ia/partners/manuf_res/bernstudy.pdf | Household field evidence of metering, tare, load logs and clothesline-only drying; historical study with mixed routes, reported drying choice and partly model-estimated energy; no adopted consumption factors or employment evidence |
| eu-pef-annex-i | official_guidance | European Commission, Recommendation (EU) 2021/2279, corrected Annex I, sections 4.2, 4.5 and 4.6.5. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Life-cycle boundary, collection quality and preference for subdivision and causal physical allocation; asset drivers and site rules here are explicit methodological choices |
| bosch-wak24270za-cold-feed | handbook | Bosch WAK24270ZA Instruction Manual and Installation Instructions, 9001287718 A, p. 33, “Water inlet”. https://media3.bosch-home.com/Documents/9001287718_A.pdf ; matching front-loader product designation https://www.bosch-home.com/za/en/product/WAK24270ZA | One compatible model specified for cold mains water only; no default inventory quantity, operations performance or market prevalence |
