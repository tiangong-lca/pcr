---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.other-overall-government-public-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Election Day polling-place operation with paper ballots

## 1. Scope and Applicability

This PCR covers the administrative service of operating one staffed, in-person Election Day polling place that uses paper ballots and on-site precinct scanning. An election authority or its appointed operator stages the site and its equipment, provides check-in, access assistance, ballot issuance and receipt during the assigned hours, closes and reconciles records, and hands the required materials and records to the first designated receiving point. Include routine in-scope replacement, accessibility and provisional handling, regardless of how ballots are ultimately adjudicated. The service provides access over scheduled hours and has a bounded operational cycle even with low or zero turnout.

The US Election Assistance Commission's Election Management Guidelines document this sequence. The Duval County, Florida, 2024 Handbook for Precinct Managers describes local procedures for setup, equipment delivery, staffed operations, closing and first handover at a designated receiving point. Establish completion of a specific session using its service, closeout and accepted-handover records under cp_close. Apply the method only to a documented equivalent service. Exclude pre-election voter registration and list compilation, election-wide jurisdiction planning and ballot design, campaign activities, voter travel and voting choices, remote voting, standalone early or mail ballot operations, central canvassing, certification, recounts and later records retention. Include physical printing of the assigned ballots and their preparatory stock handling through the product or production inventory used for the service.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.other-overall-government-public-services |
| classification_refs | CPC 3.0 91119 Other overall government public services (narrower scope) |
| covered_products | Public operation of an Election Day in-person polling place using paper ballots and precinct-level scanning |
| excluded_products | Executive or legislative administration, fiscal administration, overall planning or statistical services, public R&D administration, and all other electoral outputs outside the specified polling-place operation |
| representative_product | One commissioned and documented Election Day polling-place session through accepted administrative handover |
| production_route | Site-specific staging and transport, staffed venue operation, precinct reconciliation and delivery to the designated receiving point |
| market_state | Completed non-market election administration service |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Operate a staffed, accessible in-person paper-ballot polling place with on-site precinct scanning and a documented closeout |
| How much | One completed authority-designated polling-place session for one Election Day event |
| How well | Open through the assigned voter service hours under the declared access and staffing standard, with the applicable accommodations, closeout reconciliation and accepted first handover documented |
| How long or cycle | From first event-specific setup or consignment to accepted handover. Declare opening and closing hours, setup, active service, local closure, cleanup and transfer time, including documented interruption and recovery. |
| reference_flow_link | `polling_session` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed Election Day paper-ballot polling-place session |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | election authority and jurisdiction; event date and assigned venue grouping; covered precincts and configured service capacity; assigned and actual public service hours and interruptions; paper ballot configuration and scanner route; accessibility provision and staffing scope; opening and closing evidence and first accepted handover; venue and allocation boundary including occupancy and aggregate throughput |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| session_count | reference product | Number of completed sessions | item | Count one service per authority, designated reporting unit, event and completed service window. Several assigned precincts, check-in desks, scanners, operating shifts or contests served by one commissioned consolidated operation add no units. Co-located operations count separately only if each is independently commissioned and has its own complete service interval and closeout and receiving records. Retain links to the same venue and asset pools for physical allocation. |
| physical_basis | all non-reference exchanges | Exchange-specific physical quantity | row unit | Preserve measured physical units and document conversions. For paper item-to-mass conversions use measured sample mass or documented basis weight and sheet area for the exact stock and format. For freight retain per-leg load and distance. Normalize each attributable exchange per reference flow. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The election authority has designated the site, route, event date and scheduled service hours. Begin with first traceable event-specific staging of assigned assets and supplies or the first site-specific preparation, whichever begins earlier. Include pre-delivery preparation and testing tied to the session. |
| starting_condition_role | Assigns a discrete service scope and opens the event inventory before public opening |
| product_classification_scope | The public service of election-administering units within CPC 3.0 subclass 91119. It is neither legislative administration nor government financial, planning/statistical or R&D administration. |
| recursive_input_rule | Where setup, printing, venue provision, transport or equipment operation is delegated, use one documented supply inventory at the handoff or account for the underlying exchanges. Track each internal transfer and do not count an intermediate contract as an additional completed polling session. |
| upstream_dataset_requirement | Link supplies, equipment, facilities, maintenance, utilities, freight, business travel and documented waste treatment to matching inventories with declared stage and geographic coverage. |
| disclosure | Disclose session grouping, reserved and occupied spaces, equipment route, concurrency with other building functions, supplies inventory, attributable logistics and worker duty travel, route disruptions, and upstream supplier and downstream custody boundaries. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| service_cut | event | Include session-specific venue readiness, training share, assembly, testing, packing and delivery as appropriate. Include accessible entry, staffed check-in, ballot issue and scanner operation plus routine in-scope incident and provisional intake. Include local closure, supply and records reconciliation, cleanup, and return transport to the first authorized receiver. Confirm the reference service at the later of venue restoration and the last documented acceptance needed to complete first handover. Stop the custody leg at the first authorized receiver and exclude subsequent movement, central counting, certification and storage. Keep handover acceptance and local operational records separate from electoral result outcomes. | eac-emg-2023, duval-precinct-2024 |
| separate_use | co-located and later operations | Authorities may share buildings, staff support, equipment and stock among programs. Subdivide absentee, early-voting, canvass, certification, recount and post-handover storage activities when they share the same site or equipment. Exclude voter journeys and private or campaign activity. Include trips made on assigned duty to move staff, equipment or supplies after duty starts, with the modeled travel boundary declared. | eac-emg-2023, eu-pef-2021 |
| physical_scope | facilities, operating support and supplies | Include attributable setup and operating energy, backup power, common facilities, cleaning and sanitation, paper ballot supply, printing and general supplies, venue floor space, configured equipment and reuse over documented lifetimes. Include transport of supplies and equipment and relevant vendor-operated service shares. Link treatment only for waste actually generated in scope. Ballots and records handed over for legal retention are records in custody. Their printing burden belongs to serving the session, while later disposal and archive operation lie beyond this boundary. | eac-emg-2023, duval-precinct-2024, eu-pef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| stage | Stock staging and readiness | required | Sessions with site-specific preparation and election supplies | Arrange session-specific training, carry out readiness checks, assemble kits, prepare paper stocks and document starting balances | Session-specific stock mass, prep hours and storage use |
| move | Delivery and return logistics | required | Supplies, records or equipment move between in-scope points | Deliver equipment and consumables and account for return of supplies and custody records through accepted handover | Allocated transport by documented trip and load |
| operate | Polling-place operation | required | All staffed in-person sessions | Set up accessible stations, operate during voter service, support check-in, issuance, receipt and scanning, and maintain venue services | Energy, water, duty activity and recorded resources attributable to the session |
| close | Site closure and accepted handover | required | All sessions qualifying for reference output | Reconcile stock and aggregate service counts, restore venue and verify accepted handover | One completed polling session, with end-of-session stock and custody reconciliation |
| assets | Lifetime equipment and venue | required | Material reusable assets are used, held ready or stored for the service | Attribute equipment, furnishings, containers and building life-cycle exchanges through documented allocation and disjoint treatment scopes | Physical asset or facility fraction per reference flow |

Cards specify individual exchanges for observable configurations. Add other actual configurations and individual resources as separate cards at the appropriate stage. In particular, add each actual fuel, heat carrier, refrigerant supply and emission constituent, consumable, waste and direct release separately with its actual unit, relevant compartment and evidence. Separate combustion fuel from constituent-specific emissions. If a bulk service is used, document its components, specificity and covered stages at the handoff. Replace asset or utility rows only where verified supplier coverage supplies them. Record affirmative evidence where a process or exchange is absent or treat the scope as incomplete.

### Process: Stock staging and readiness (`stage`)

#### Inputs

##### Product flows

###### Printed paper ballot (`printed_ballot`)

For externally printed stock, use the reconciled event-assigned mass, including unusable dedicated reserves. In-house printed ballots are internal transfers. Use the associated paper, toner or ink, and electricity inputs.

- Selected flow: Printed paper ballot
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_staging`
- Sources: `eac-emg-2023`
- Range: Provisional sheet-mass conversion screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.005
  - Upper: 0.01183
  - Unit: kg/sheet
  - Basis: Per counted dry single-sheet US letter-size paper ballot (8.5 × 11 in). This conditional screen assumes paper of 83–196 g/m². The counted number includes delivered unused stock attributable to the declared compliant printing route. Quantify other formats, retained outputs and tare separately and prefer net weighed mass or actual paper specification.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Uncoated ballot stock paper (`ballot_stock`)

For internal printing on this stock, use the mass issued to the print run, including setup scrap. Track the separate electricity and toner or ink inputs.

- Selected flow: Uncoated ballot stock paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_staging`
- Sources: `eac-emg-2023`
- Range: Provisional sheet-mass conversion screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.005
  - Upper: 0.01183
  - Unit: kg/sheet
  - Basis: Per counted dry US letter-size ballot-stock sheet (8.5 × 11 in) fed to in-house printing. The provisional paper grade span is 83–196 g/m² over the stated area. Include attributable spoilage and track any print offcuts separately. Quantify other formats, retained outputs and tare separately and prefer net weighed mass or actual paper specification.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Printed paper check-in form (`printed_forms`)

For purchased forms use the issue and stock balance. Substitute the actual printing inputs when printed internally.

- Selected flow: Printed paper check-in form
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_staging`
- Sources: `duval-precinct-2024`

###### Paper provisional-ballot envelope (`provisional_envelope`)

When used, calculate the mass issued to the event and identify undamaged reusable stock and unusable event reserves separately.

- Selected flow: Paper provisional-ballot envelope
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_staging`
- Sources: `duval-precinct-2024`

###### Polypropylene closure seal (`seal_supply`)

When this seal is used, count consumed units against the issue and return ledger. Split different materials by actual configuration.

- Selected flow: Polypropylene closure seal
- Flow property / unit: Count / item
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_staging`
- Sources: `eac-emg-2023`

###### Black printer toner (`print_toner`)

Where used for internal printing, measure actual toner decrement for the event. Identify the disposable cartridge housing separately or document coverage by the supplier profile.

- Selected flow: Black printer toner
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_staging`
- Sources: `eu-pef-2021`

###### Grid electricity (`stage_grid`)

Submeter or allocate staging-zone electricity for storage, tests and in-house printing. Exclude energy already in purchased print or on-site operation profiles.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_venue`
- Sources: `eu-pef-2021`

### Process: Delivery and return logistics (`move`)

#### Inputs

##### Product flows

###### Freight transport by rigid diesel truck (`road_freight`)

If this provider mode applies, use actual loaded route distance and allocated payload tonnes. Use a matching load profile and verify its deadhead coverage before adding any separate leg.

- Selected flow: Freight transport by rigid diesel truck
- Flow property / unit: Freight transport / tonne-km
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `eu-pef-2021`

###### Passenger transport by petrol passenger car (`duty_car`)

For assigned staff duty trips supplied by this mode, use measured route distance and covered travelers. Exclude voter journeys and any trip already included through another mode of accounting.

- Selected flow: Passenger transport by petrol passenger car
- Flow property / unit: Passenger transport / passenger-km
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `eu-pef-2021`

### Process: Polling-place operation (`operate`)

#### Inputs

##### Product flows

###### Grid electricity (`venue_grid`)

Measure attributable electricity for devices, lighting and conditioning from setup through cleanup. Subtract dedicated assignments before apportioning common loads.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_venue`
- Sources: `eu-pef-2021`
- Range: Residual meter reconciliation for the assigned electricity share
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Attributed residual kWh for site electricity for the polling setup, voting and restoration window divided by independently metered parent kWh less all directly assigned kWh on the same meter, boundary and intervals. The divisor must be positive. Preserve unassigned uses and check that every allocation and remainder closes within meter uncertainty before adding separately metered loads.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`


###### District heat (`district_heat`)

If this supply serves the venue, use measured heat or allocate the billed thermal energy by heated area-hours with scope reconciliation.

- Selected flow: District heat
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_venue`
- Sources: `eu-pef-2021`

###### Natural gas (`venue_gas`)

If the venue burns this fuel, use the measured volume or energy and the billing calorific basis. Include constituent-specific combustion emissions separately.

- Selected flow: Natural gas
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_venue`
- Sources: `eu-pef-2021`

###### Potable mains water (`mains_water`)

Meter or allocate mains water for relevant sanitation and cleanup with documented use-volume or occupancy evidence.

- Selected flow: Potable mains water
- Flow property / unit: Volume / m³
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_venue`
- Sources: `eu-pef-2021`
- Range: Provisional sanitary fixture water screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.0045
  - Upper: 0.012
  - Unit: m³/visit
  - Basis: Per sanitation visit using one flush and one handwash at conventional plumbed fixtures in an Election Day staffed venue with a plumbed washroom. For screening, assume 4–9 L per flush plus 0.5–3 L of basin draw. Multiply by recorded attributable fixture uses and sum separate cleaning and drinking water. Use measured fixture volumes in preference to this provisional range.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Aqueous sodium hypochlorite cleaning solution (`cleaner`)

Where used, measure dispensed solution mass and concentration. Include dilution water once under the actual water source.

- Selected flow: Aqueous sodium hypochlorite cleaning solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_venue`
- Sources: `eu-pef-2021`

#### Outputs

##### Waste flows

###### Sanitary wastewater sent to municipal treatment (`site_wastewater`)

Use discharge measurement or a documented sanitation balance. Record the actual treatment handoff.

- Selected flow: Sanitary wastewater sent to municipal treatment
- Flow property / unit: Volume / m³
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_venue`
- Sources: `eu-pef-2021`
- Range: Single-outlet measured water balance QA
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m³/m³
  - Basis: Actual sewer outflow for polling site sanitation and cleanup divided by verified positive total liquid inflow plus measured net depletion of liquid storage, all on matched site, time and allocation scopes. Include every water source and carrier liquid. Track other exits and uncertainty. With no complete balance, use the actual discharge record and omit the ratio.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`


##### Elementary flows

###### Fossil carbon dioxide to air (`natural_gas_co2`)

For onsite gas combustion, measure direct fossil carbon dioxide or use the exact allocated fuel quantity and a verified applicable factor. Use the listed exchange for emissions to air when the inventory supports no finer receiving compartment. Where the actual release environment supports a finer air compartment, use the corresponding verified fossil CO₂ exchange. Reconcile the other material combustion species to the complete combustion inventory.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_venue`
- Sources: `epa-ghg-hub-2024`
- Range: IPCC Tier 1 CO₂ factor uncertainty for natural gas
  - Range role: Uncertainty range (`uncertainty_range`)
  - Lower: 54300
  - Upper: 58300
  - Unit: kg/TJ
  - Basis: Per TJ of net calorific fuel input for the matching IPCC commercial/institutional stationary combustion category (natural gas, Table 2.4). Convert measured fuel energy to TJ on the same net calorific basis. Use matched direct measurements or equipment-specific factors when available. For fossil-specific flows isolate the documented fossil fuel portion and account for other shares separately.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-2006`


###### Fossil methane to air (`natural_gas_ch4`)

For onsite gas combustion, derive direct methane from exhaust measurement or applicable fuel and equipment evidence. Use this fossil methane exchange for the portion attributable to verified fossil fuel. For blended fuels, verify and separately account for non-fossil methane using the applicable factor and flow. Use the specified exchange only for a direct release to non-long-term air when no finer receiving compartment is supported. Select the corresponding verified exchange when the release can be assigned to a finer compartment.

- Selected flow: methane (fossil) `08a91e70-3ddc-11dd-9610-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_venue`
- Sources: `eu-pef-2021`
- Range: IPCC Tier 1 CH₄ factor uncertainty for natural gas
  - Range role: Uncertainty range (`uncertainty_range`)
  - Lower: 1.5
  - Upper: 15
  - Unit: kg/TJ
  - Basis: Per TJ of net calorific fuel input for the matching IPCC commercial/institutional stationary combustion category (natural gas, Table 2.4). Convert measured fuel energy to TJ on the same net calorific basis. Use matched direct measurements or equipment-specific factors when available. For fossil-specific flows isolate the documented fossil fuel portion and account for other shares separately.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-2006`


###### Nitrous oxide to air (`natural_gas_n2o`)

For onsite gas combustion, derive direct nitrous oxide from the same measured or evidenced combustion scope. Use the specified exchange only for a direct release to non-long-term air when no finer receiving compartment is supported. Select the corresponding verified exchange when the release can be assigned to a finer compartment.

- Selected flow: nitrous oxide `08a91e70-3ddc-11dd-94c3-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_venue`
- Sources: `eu-pef-2021`
- Range: IPCC Tier 1 N₂O factor uncertainty for natural gas
  - Range role: Uncertainty range (`uncertainty_range`)
  - Lower: 0.03
  - Upper: 0.3
  - Unit: kg/TJ
  - Basis: Per TJ of net calorific fuel input for the matching IPCC commercial/institutional stationary combustion category (natural gas, Table 2.4). Convert measured fuel energy to TJ on the same net calorific basis. Use matched direct measurements or equipment-specific factors when available. For fossil-specific flows isolate the documented fossil fuel portion and account for other shares separately.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-2006`


### Process: Site closure and accepted handover (`close`)

#### Outputs

##### Product flows

###### Completed Election Day paper-ballot polling-place session (`polling_session`)

The required public service window, site closeout, restoration and first accepted handover are documented.

- Selected flow: Completed Election Day paper-ballot polling-place session
- Flow property / unit: Count / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_close`
- Sources: `eac-emg-2023`

##### Waste flows

###### Discarded uncoated office paper (`ordinary_paper_waste`)

If disposed in scope, use measured paper mass at treatment handoff. Exclude ballots and official records in custody.

- Selected flow: Discarded uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_close`
- Sources: `eu-pef-2021`
- Range: Provisional sheet-mass conversion screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: Per counted dry A4 uncoated office sheet (whole-sheet equivalent for documented offcuts). The provisional grade span is 70–100 g/m² over 0.210 × 0.297 m, yielding 4.36–6.24 g per sheet after outward rounding. Quantify other formats, retained outputs and tare separately and prefer net weighed mass or actual paper specification.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Discarded corrugated cardboard (`corrugated_waste`)

Measure discarded delivery-box cardboard at the waste handoff. Record intact packaging transferred for reuse separately.

- Selected flow: Discarded corrugated cardboard
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_close`
- Sources: `eu-pef-2021`

### Process: Lifetime equipment and venue (`assets`)

#### Inputs

##### Product flows

###### Precinct optical paper-ballot scanner (`precinct_scanner`)

Use the matched device inventory and documented lifetime deployment or capacity share, including event readiness. Count operating electricity under venue loads.

- Selected flow: Precinct optical paper-ballot scanner
- Flow property / unit: Count / item
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`

###### Electronic pollbook tablet (`pollbook_tablet`)

Allocate the verified check-in device by lifetime use or reservation. Exclude stages already included by an equipment rental profile.

- Selected flow: Electronic pollbook tablet
- Flow property / unit: Count / item
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `duval-precinct-2024`

###### Accessible paper-ballot marking terminal (`marking_device`)

If used, allocate verified accessibility terminal readiness across its total life. Include capacity even when actual use is low.

- Selected flow: Accessible paper-ballot marking terminal
- Flow property / unit: Count / item
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`

###### Portable privacy voting booth (`portable_booth`)

Allocate verified booth production and treatment across the deployment and effective availability for all beneficiaries. Keep unrelated furniture separate.

- Selected flow: Portable privacy voting booth
- Flow property / unit: Count / item
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`

###### Reusable physical ballot box (`ballot_box`)

For a separate deployed box, use documented lifetime use and readiness. Exclude an integrated box covered in a complete scanner inventory.

- Selected flow: Reusable physical ballot box
- Flow property / unit: Count / item
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`

###### Constructed polling venue floor area (`venue_building`)

Use occupied area and time to assign material venue share. Apply the building's complete life and avoid overlap with operating utilities and already inventoried assets.

- Selected flow: Constructed polling venue floor area
- Flow property / unit: Area / m²
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`

#### Outputs

##### Waste flows

###### Discarded precinct optical paper-ballot scanner (`discarded_scanner`)

Where separate retirement treatment is used, apply the verified mass and reconciled lifetime retirement share. Remove treatment covered by the equipment profile.

- Selected flow: Discarded precinct optical paper-ballot scanner
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from the collection protocol per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| one_session | services and records | The reference product is the completed polling-place session. Multiple races, voters, ballots, scanner counts and closing records are activity or reconciliation quantities. Reserve material dedicated to the session remains in its inventory when unusable elsewhere, even if unopened. Transfer reusable stock only where receiving stock records establish another destination and keep a single charge for its production; local handling and freight remain attributable to their respective use. | eac-emg-2023, duval-precinct-2024, eu-pef-2021 |
| operate_split | utilities, venue and staff support | Use direct metering or traced records before physical allocation. Assign room and equipment time to polling, other concurrent services and idle support. Prefer metered circuit and conditioned-zone energy, or justified equipment runtime for assigned loads. For residual zone HVAC use measured conditioned area-hours with zone or temperature adjustment if required to represent load. Use measured volume or attributable occupancy and use for sanitation. Allocate shared training by actual staff-hours supporting all covered assignments. Assign reserved support to the beneficiary requiring reservation. | eu-pef-2021, duval-precinct-2024 |
| freight_split | inbound and return transport | For a dedicated trip assign all loaded and causally connected empty legs. Within each shared leg use measured payload mass, occupied volume or capacity slots according to the documented limiting constraint. Charge shared stops and attributable deadhead across the shipments they serve, with actual return journeys recorded. Do not combine a tonne-kilometre background with the same fleet fuel, vehicle and emissions. Assign passenger duties separately unless already represented in the same recorded vehicle trip. | eu-pef-2021, eac-emg-2023 |
| asset_split | reusable goods and facilities | For each device, container, booth or facility pool, reconcile asset inventory and a consistent driver to the entire modeled service life. Include setup/test use, genuine availability reserved for the election, operation, cleaning, idle periods and any documented redeployment, using asset-appropriate capacity-hours, assigned deployment time or attributable occupied area-hours. Allocate shared storage by occupied volume-days to the assets it holds and then to their service recipients. Document expected future placements and alternative life scenarios. Track operations separately from asset production, installed equipment maintenance and retirement, and reconcile replacement or retirement once across original and subsequent users. | eu-pef-2021, eac-emg-2023 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_staging | stage | Supplies and readiness | stock, printer, training and dispatch records | event and venue key, stock kind, opening stock, receipts, sheets issued, closure-seal material and item counts issued, used, spoiled and returned, replacement and spoilage categories, format, measured sheet mass or basis weight and area, returns, destination, staging and trainee time, storage occupancy | Reconcile store issue, assigned printed stock and receipt records to closing inventory. Use measured paper mass or documented exact format conversion. Reconcile the count of consumed polypropylene closure seals against the event’s issue and return ledger, separating other seal materials. Trace material disposed, retained or transferred separately and assign training and storage resource shares. | kg, sheets, items for seals, hours and m³-days | Per issue, event preparation stage and stock movement | From earliest event-specific staging up to return receipts | Stock facility, printer or direct supplier, venue and relevant training sites | per reference flow | Paper and consumable mass reconciliation, dated seal issue and return tallies, and dated records for any transfer to a later use |
| cp_transport | move | Freight and duty transport | trip sheets, provider receipts and fleet record | event, vehicle and fuel or power type, leg route and length, load by assigned site, constraining capacity, empty leg and reason, passenger count and duty, fuel or energy if modeled directly | Reconcile delivery and return route logs to site and receiving rosters. Record empty legs, shared journey allocations and overlaps. Link matching freight dataset when using tonne-kilometre. For direct fleet, measure physical fuel or electricity and account for emissions where generated. | km, t, tonne-km, passenger-km and fuel or energy unit | Per leg or dedicated event trip | Preparation, polling support and first handover | Supply point, venue and designated receiver with all in-scope legs | per reference flow | Route, payload and mode evidence, including deadhead and vehicle coverage disclosures |
| cp_venue | operate | Electricity, utilities and cleaning | meters, site and maintenance records | conditioned areas and zone schedule, circuit and power source, equipment hours, temperature when used as driver, metered electricity and heat, water, cleaning product use, refrigerant type and balance, wastewater service and zone occupancy | Record event-start and end or interval meters. Remove overlapping dedicated uses, apportion common services against applicable physical drivers, and substantiate any emissions and treatment flows. Confirm venue/landlord coverage for every active, setup and cleanup zone. | kWh, m³, kg, m²-hours and documented original units | Each deployment, utility interval and maintenance event | Setup, schedule, extensions, closure and cleanup with corresponding shared totals | Active polling rooms, support, shared venues and site preparation and staging spaces | per reference flow | Meter hierarchy and energy reconciliation, occupancy or zone drawings and provider utility scope |
| cp_close | close | Completed polling service, stock and waste | independent service and receipt records | event/venue/reporting unit, opening and closing times, authorized service window, configured hours and service stations, aggregate disposition counts, breakdown of ballots supplied and reconciled, records pending, accepted handover, cleanup waste mass and destination | Use signed closeout and intake acknowledgments to count distinct sessions. Reconcile stock across each disposition, check-in and scanner aggregates where comparable, eligible exceptions, and transfers or waste. Retain only evidence compatible with ballot secrecy. | item, hours, sheets and kg | Per onsite closure, handover and waste custody event | From opening through last first-receiver acceptance and restoration | Designated site and authorized first receiver | per reference flow | Deduplicated event register, recorded resolutions, aggregate stock ledger and waste receipt |
| cp_assets | assets | Equipment and facility life cycle | asset, rental, maintenance, building, retirement and weighed waste transfer records | configuration, service dates and asset count or floor area, installation and replacement, per-period usage or held capacity across all users, floor or storage occupancy, supplier profile stages, annual use history, remaining life, actual end destination, and net discarded-scanner mass and receiving treatment record for separate transfers | Verify deployable units, use history, documented future use and available periods against asset or facility scope. Include reserve and idle stock through the complete allocation ledger. Isolate production, service and disposal stages from already counted utilities, repairs, returns or treatment. When the scanner retirement treatment is separate, match the net discarded-scanner mass in kg to the dated waste transfer and treatment receipt, then apply the reconciled lifetime share. | item, m², kg for separate waste transfers, hours, capacity-hours or area-hours | Per dispatch, repair, reassignment and retirement, with regular inventory | Entire modeled life with an isolated study event share | Dedicated and shared election stock, rentals and venue infrastructure | per reference flow | Physical count balance, useful-life evidence, actual plus estimated shares, dated scanner weighing and treatment transfer records, and nonoverlap of supplier profiles |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_poll_sessions | polling_session | N is the count of unique, fully delivered authority × reporting unit × election event × controlled schedule keys with documented service coverage, closeout and accepted first handover. Relocations or shift handoffs under one recognized service lineage add no session. Reconcile planned, completed, transferred and canceled sessions. Transfer reusable inventory to its documented recipient with a single upstream production charge. Attribute traced preparation and return journeys from a replaced setup to its documented substitute where required to deliver that operation. Record remaining preparation, decommissioning, treatment and transport of canceled or prepared-but-unopened sites as a separately reconciled residual with zero reference items. Reject zero or unknown N. | cp_close, cp_staging | N in item | eac-emg-2023, duval-precinct-2024 |
| material_balance | each stock line | For each ballot format or consumable, reconcile starting stock plus received quantities to mutually exclusive dispositions at the boundary. Distinguish controlled retained records, unused retained stock, verified transfer for reuse, waste sent to treatment, and explained residuals. Record spoiled status separately from final disposition so a spoiled item can enter the balance only once. Apply mass conversions separately by format using measured item mass or area × basis weight in consistent units. Do not record items in official custody as waste. | cp_staging, cp_close | Reconciled attributable mass for each atomic stock or waste flow | eac-emg-2023, duval-precinct-2024 |
| allocation_by_driver | common flows and asset life phases | Allocate each common pool Q after subtracting already assigned quantities using the service driver divided by the same-scope sum across all users. For each equipment or facility asset a multiply its modeled lifetime inventory by D_a,session / D_a,life using the same driver and asset scope. Show separately session, other service, other period and assigned idle shares. Their sum must equal the lifetime denominator. Expose any portion without a defensible driver and reject material unexplained shares. | cp_venue, cp_transport, cp_assets, cp_staging | Attributable physical quantities by flow and period | eu-pef-2021 |
| freight_quantity | road_freight, duty_car | Sum attributable tonnes × loaded km by compatible vehicle type. Use the documented load or occupied capacity share per leg, then retain its conversion to physical tonnes. Record credited or charged empty km separately. Quantify an attributable empty leg using a matching provider vehicle-km or direct vehicle inventory if it is outside the load-profile coverage, never as a zero-mass freight product or duplicate vehicle burden. Passenger-km uses covered travellers × route km. | cp_transport | Freight tonne-km, separately accounted empty movements and duty passenger-km | eu-pef-2021 |
| scale_session | all non-reference exchanges | Sum the directly measured plus allocated quantities attributable to the completed session or comparable disclosed group. Divide by its N per separate exchange. If capacity and technology differ materially, first stratify cohorts. If documents span election cycles, use activity and stock bridges to avoid both omission and repeated assignment. Preserve original units and retain excluded activity totals separately. | cp_staging, cp_transport, cp_venue, cp_close, cp_assets | Exchange quantity per reference flow | eu-pef-2021, eac-emg-2023 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| official_sessions | reference data | Demonstrate matching start, end, site and receiving evidence. Distinguish scheduled and actual hours, setup and cleanup, accessibility requirements, equipment and staffing configuration, aggregate demand and interruptions. | Venue and independent receiver acknowledgments and event summary |
| resource_trace | inventory | Reconcile venue and travel emissions, utility, supplier, stock and treatment boundaries with measured or documented physical evidence. Retain any unit conversion, measured or estimated classification and uncertainty. | Allocation ledger, meter and transport receipts, material balance, supplier and end-of-life evidence |
| aggregate_only | evidence retained or shared | Keep all individual check-in entries, ballot contents and choices under appropriate authority and out of the inventory package. Use only aggregate throughput, counters, asset qualification and stock disposition evidence. | Aggregated counts and auditable custody references without voter-ballot linkage |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| reject_wrong_service | reference flow | Reject an uncommissioned service, missing closeout acceptance, incomplete assigned service window or unaccounted interruption, or a different technology/route. Reject counting a ballot, voter, contest, day of preparation, shared desk or reassigned venue as a distinct complete session. | unsd-cpc3-2025, eac-emg-2023, duval-precinct-2024 |
| reject_missing_mass | supplies and movements | Reject unexplained inventory deficits, stock mass conversions using unsupported formats, missing dedicated stock or committed logistics, package and equipment overlap with supplier datasets, disputed treatment scope, or records in lawful custody classified as disposed. | eac-emg-2023, eu-pef-2021 |
| reject_incomplete_alloc | allocation and service group | Reject positive residual pools with an unsupported or zero causal denominator, unreconciled loaded/empty vehicle legs, unassigned material standby or lifetime shares, modelled quantities lacking evidence, and N ≤ 0. Do not compare groups with incompatible authority service scope, route, scheduled hours, access provision or resource coverage. | eu-pef-2021 |
| reject_individual_records | published evidence | Reject data packages containing voter-identifying, individual ballot or choice-linked records. Treat turnout, raw ballot supplies and station deployment as operational context, independent of vote content, election integrity determinations or outcomes. | eac-emg-2023, duval-precinct-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Public provider-side inventory for a completed Election Day paper-ballot polling-place session |
| allowed_use | Join once at the documented administrative transfer boundary in a wider election-service model and compare equivalent accessibility, time, technology and service profiles |
| excluded_use | Voter behavior or individual footprint, candidate or result evaluation, authority-wide operations, postal or remote voting, central canvass, certification, later archiving |
| required_metadata | Authority, schedule and window, counting key and N, route and site mix, accommodations, turnaround, completion and acknowledgement evidence, physical stock, asset, transport and allocation boundaries |
| required_quality_disclosure | Noncoverage and excluded activity, observed and estimated components, asset service-life assumptions, venue and logistics shares, seasonal/event qualifications, throughput and disruption summary |
| update_trigger | Change in prescribed polling operation, polling hours or coverage, site or scanner technology, accessibility provision, utility, per-session provisioning, vendor scope, shared freight or capital allocation |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 489–490, subclasses 91111–91119. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Government administration of elections and scope separation from the four preceding subclasses |
| eac-emg-2023 | official_guidance | US Election Assistance Commission, Election Management Guidelines, ch. 16, pp. 121–123, Polling Place Supplies and Equipment and Canvass and Post-Election Review of Supplies. https://www.eac.gov/sites/default/files/electionofficials/EMG/EAC_Election_Management_Guidelines_508.pdf | Supply and equipment documentation, paper ballot issue and closeout trace, receiving boundary versus central electoral functions |
| duval-precinct-2024 | official_guidance | Duval County Supervisor of Elections, Handbook for Precinct Managers, 2024, Appendix A of ESC-0353-24, ch. 1 and Election Day sequence, handbook p. 6, PDF p. 62. https://www.eac.gov/sites/default/files/2025-04/PWT_LMS_Duval_FL_2024.pdf | Prescribed local procedures for site setup, staffing, equipment provisioning, closing reconciliation and first handover |
| eu-pef-2021 | official_guidance | European Commission, Recommendation (EU) 2021/2279 corrected Annex I, §§3.2.1, 4.4.3–4.4.4 and 4.5. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Functional unit description, explicit capital relevance and assumptions, priority of subdivision and physical allocation |
| epa-ghg-hub-2024 | method_factor | [U.S. EPA Emission Factors for Greenhouse Gas Inventories, 5 June 2024](https://www.epa.gov/system/files/documents/2024-02/ghg-emission-factors-hub-2024.pdf) | Table 1 illustrates stationary-combustion gas-specific factors and their fuel or higher-heating-value basis. Select a factor for the actual jurisdiction, fuel blend, equipment and period. Report fossil CO₂ by mass and retain the underlying source and conversions. |
| `ipcc-energy-2006` | method_factor | IPCC 2006 Guidelines for National Greenhouse Gas Inventories, Volume 2 Energy, Tables 2.4 and 3.2.1. [Preserved full-volume copy](https://beta.ghg.inergy.vn/upload/others/2025/03/27/Vol%202%20-%20IPCC%202006%20-%20Energy%20-%20B%E1%BA%A3n%20%C4%91%E1%BA%A7y%20%C4%91%E1%BB%A7-ed024a64-eec2-4c39-a541-15fe744889cd.pdf) | Published Tier 1 factor uncertainties for applicable fuel classes on a net calorific basis. The factor intervals are per unit of fuel energy. |
