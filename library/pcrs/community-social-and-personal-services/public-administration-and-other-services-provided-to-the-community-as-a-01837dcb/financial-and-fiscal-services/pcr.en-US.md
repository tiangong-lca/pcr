---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.financial-and-fiscal-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Public acceptance of original individual income tax e-returns

## 1. Scope and Applicability

This PCR covers the receipt-level electronic filing service operated by a public revenue authority for an original individual income tax return. An original return is distinct from an amended return. Count a qualifying original return whether it is accepted on its first transmission or after a linked retransmission following rejection. The service begins when the original submission reaches the authority's declared filing endpoint and includes any attributable linked retries. It ends for a completed return when the authority first makes a standard return-level acceptance acknowledgment available to the authorized submitter. Include the authority's intake and initial checks, return-level validation against the applicable format and filing rules, and generation and availability of the acknowledgment. This flow represents government administration of a tax scheme under CPC 3.0 subclass 91112.

The US Internal Revenue Service's Modernized e-File service for the Form 1040 family illustrates this boundary. IRS Publication 4164 distinguishes transmission receipts from return-level acknowledgment and distinguishes standard acceptance, rejection, and exception status. Local form names, endpoint design, and timings may differ. Use this PCR only where the public authority documents an equivalent route and outcome. A standard accepted acknowledgment covers admission for processing. Tax assessment, account posting, payment or refund, audits, appeals, exception adjudication, and statutory records retention after the modeled endpoint are outside scope. Exclude return preparation and transmission before the authority's endpoint, paper filing, amended returns, extensions, and nonindividual returns.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.financial-and-fiscal-services |
| classification_refs | CPC 3.0 91112 Financial and fiscal services (narrower scope) |
| covered_products | Public acceptance of an original individual income tax return submitted electronically, including a qualifying original return accepted after retransmission |
| excluded_products | Taxpayer or commercial preparation, private financial and payment services, legislative administration, planning or statistical services, amended returns, and all other tax operations outside the declared route |
| representative_product | Original individual electronic return with its first standard acceptance acknowledgment |
| production_route | Authority endpoint receipt, submission and return validation, and issue of the return-level acknowledgment |
| market_state | Completed non-market statutory filing acceptance service |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Public electronic acceptance for processing of one original individual income tax return |
| How much | One unique return accepted on the standard route |
| How well | Authority format and filing checks completed, with the first auditably available return-level acknowledgment carrying standard accepted status |
| How long or cycle | From the earliest documented arrival linked to the original return at the authority's declared endpoint to first availability of its standard accepted acknowledgment, including linked retransmissions. Declare the applicable service timing criteria and measured turnaround for the modeled route. |
| reference_flow_link | `accepted_return` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Public acceptance of an original individual income tax e-return |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | authority and jurisdiction; supported form family and tax period; original individual electronic filing route and rule version; receipt endpoint and first standard acknowledgment event; completion window and time zone; processing and hosting locations; applicable timing criteria and observed turnaround; route coverage and outcome mix including noncompleting workload |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_count | reference product | Number of accepted returns | item | Count one uniquely matched original return at the first available standard accepted acknowledgment. If an earlier attempt was rejected, link its retransmission to the same qualifying original return and count that return once upon acceptance. A transmission or batch can carry multiple returns. Receipts, repeated downloads, duplicate submissions, rejected outcomes and exception outcomes contribute no additional units. |
| aligned_measurement | all inventory rows | Exchange-specific physical quantity | row unit | Retain native meter, equipment, supplier and waste units with any documented conversion. Normalize the included quantity per reference flow using the same population and reporting boundary for numerator and denominator. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Original individual income tax submissions arrive at the revenue authority or its designated contractor's declared electronic receipt endpoint. Document the earliest durable receipt or separately logged gateway event, including measurable unsuccessful arrivals. Link retransmissions to the original return where the authority’s records establish continuity. |
| starting_condition_role | Authority-side starting event for the filing route and a separate workload record for inbound traffic and transmission-level failures |
| product_classification_scope | Operational public taxation service within CPC 3.0 subclass 91112. Executive and legislative administration and whole-of-government planning or statistical outputs are outside the declared service. |
| recursive_input_rule | A purchased delegated intake or validation service for this route is an intermediate. Link one verified provider inventory at the handoff, or subdivide the provider process and collect its exchanges. Apply the completed return count once for the entire route. |
| upstream_dataset_requirement | Link representative supply and treatment inventories for purchased energy, water, transport, consumables, deployed equipment and facility shares, wastes and contracted services. Preserve site, period, route, coverage and life-cycle stage metadata for each link. |
| disclosure | Record the receipt and acknowledgment event definitions, route and reporting window, hosting and networks, in-scope human support, reserve sites, provider coverage, capital scope, and boundaries at excluded preparation and further tax processing. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| fiscal_boundary | service | Trace authority-controlled endpoint reception, validation queues and execution, acknowledgment generation and publication, and their required signing, monitoring and security functions. Include participating contracted facilities and networks from the same handoff. For a completed original return, stop at first availability of its standard accepted acknowledgment. Include attributable earlier rejection and retransmission activity within the declared route. Account for shared infrastructure and managed use during that boundary. | irs-mef-4164-2025, itu-l1410-2024 |
| infrastructure_boundary | hosted and operator infrastructure | Include attributable data-centre IT electricity, cooling and power losses, backup power and testing, standby and failover capacity, storage and internal traffic, operator workstations and facilities, applicable consumables and releases, and the attributable manufacture, maintenance and end-of-life of equipment and facilities. Include required route development and maintenance, test environments and attributable logistics or duty travel. Track direct and supplier-managed resources using the same coverage map. | itu-l1410-2024 |
| separate_later_use | all stages | Subdivide later posting, payment, assessment, refunds, enforcement and long-term retention if they share the application or assets. Receipt-level format and filing validation remains inside the boundary. Apply the declared first availability event consistently even if a submitter retrieves the acknowledgment later. | irs-mef-4164-2025, itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| intake | Authority gateway intake | required | All covered electronic submissions | Receive, authenticate, log, unpack and route transmissions, and record gateway errors and return candidates | Transmission attempts, bytes and candidate returns by class and interval |
| validate | Receipt-level return validation | required | All return candidates in the covered route | Execute format and filing rules, queue and recover failures, and write outcome records | Attempt counts, compute time and transient storage occupancy by class and interval |
| acknowledge | Return acknowledgment | required | Each completed validation outcome | Publish acknowledgment or negative status at the authorized endpoint and record first availability | One accepted return per reference flow, with separate outcomes and retry counts for workload |
| hosting | Hosting, storage and network operations | required | All authority-controlled or contracted operations serving the route | Account for allocated physical host, network and standby operations for the three transaction stages, including pre-acknowledgment log and storage workloads | Host and network inventory per reference flow |
| support | Route operations and development support | required | Support required to deliver and maintain the route | Account for attributable staffed incident review, software development and maintenance, offices, operator equipment and consumables | Traceable staff work hours and support inventory per reference flow |
| capital | Equipment and facility life cycle | required | Assets support an in-scope process | Link lifetime manufacture or construction, installation, replacement, maintenance and retirement for each asset or supplier-covered asset pool | Assigned fraction of each service-bearing asset per reference flow |

The first three processes are measured workloads. Their physical electricity, cooling, water, equipment and network exchanges are recorded once under hosting, support or capital, as applicable. Use gateway and application stage tags to allocate shared resources. Count transfers between stages in the workload ledger without treating them as additional delivered services.

The cards specify separate flows for recurrent configurations. For actual equipment, heating sources, refrigerants, materials, contracted transport, waste and elementary releases, add a card per distinct exchange in the proper process, direction and type. Record fuel and each gas emitted by onsite combustion separately. Split each releasable constituent of a leaked refrigerant blend according to verified composition. Use the actual receiving compartment for elementary releases and the documented waste treatment route. An absent card is not evidence of an absent flow. For conditional flows retain site evidence of non-applicability or collect the exchange. Apply the same data collection and allocation rules to additions.

### Process: Authority gateway intake (`intake`)

The intake records provide transmission counts and bytes by route and distinguish rejected transmissions from received files containing one or more returns.

### Process: Receipt-level return validation (`validate`)

The validation records distinguish processed attempts from distinct original returns and separate workloads for amended returns and other excluded routes. Link rejected attempts and their retransmissions where records establish the same original return. Track attempts that never complete as a workload without a reference output.

### Process: Return acknowledgment (`acknowledge`)

Use the authority's first-availability record for the standard accepted acknowledgment for each original return. A publication retry serves the same return.

#### Outputs

##### Product flows

###### Public acceptance of an original individual income tax e-return (`accepted_return`)

The authority has made the first standard acceptance acknowledgment available for one unique original return, including an original return with a linked, previously rejected attempt.

- Selected flow: Public acceptance of an original individual income tax e-return
- Flow property / unit: Count / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_outcomes`
- Sources: `irs-mef-4164-2025`

### Process: Hosting, storage and network operations (`hosting`)

Use the applicable site and provider records for each exchange, then assign each attributable total to the declared completed service.

#### Inputs

##### Product flows

###### Grid electricity (`host_grid_power`)

Electricity supplied to the hosting meter boundary powers processing, storage, cooling and standby.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Allocated grid-meter consumption including attributable cooling and power-system losses. Subtract separate site generation and other metered pools from any overlapping total.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `itu-l1410-2024`
- Range: Provisional all-electric hosting PUE screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 1.15
  - Upper: 2.5
  - Unit: kWh/kWh
  - Basis: Provisional facility/IT power-use effectiveness screen for an all-electric grid-supplied host with all local generation off during the sampling interval. Assume 0.15–1.50 kWh of harmonised cooling, power-train and other overhead per measured kWh of IT electricity. Compute once from the two metered quantities using aligned facility and IT periods. Mixed generation or unavailable meters require their own energy reconciliation.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Diesel fuel (`host_diesel`)

Standby generator fuel enters the host's onsite power system.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: If diesel backup supplies the site, use fuel burned during tests and duty as derived from delivery, stocks and run logs. Record generator output as internal electricity.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `itu-l1410-2024`

###### Potable mains water (`host_cooling_water`)

Mains water enters cooling equipment as make-up water.

- Selected flow: Potable mains water
- Flow property / unit: Volume / m³
- Amount rule: If used, allocate metered mains water entering the cooling make-up boundary. Reconcile consumption, blowdown and other measured losses.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `itu-l1410-2024`

###### Managed packet data transmission (`host_network`)

A supplier provides in-scope managed packet transmission, from the declared handoff onward.

- Selected flow: Managed packet data transmission
- Flow property / unit: Data quantity / GB
- Amount rule: For contracted packet links inside the handoff, use allocated traffic measured on the covered links. Link the provider profile for those segments and disclose reserved-capacity contributions and excluded overlaps.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_network`
- Sources: `itu-l1410-2024`

###### HFC-134a refrigerant (`host_refrigerant_charge`)

This refrigerant enters the cooling equipment during attributable service events. Use the specified at-plant product for 1,1,1,2-tetrafluoroethane on a kg basis. Account separately for delivery or packaging when outside the linked supply boundary. Determine the direct air release independently through the circuit balance and record any recovered refrigerant through its actual route.

- Selected flow: refrigerant, R134a (tetrafluoroethane) `210b4222-adda-4097-9e79-f2c9a6c172e4`
- Flow property / unit: Mass / kg
- Amount rule: If installed, record purchased HFC-134a transferred into attributable cooling equipment. Distinguish initial charge already in capital inventory from maintenance charge and reconcile additions, recovery, retained mass and losses.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Cooling tower blowdown to wastewater treatment (`host_blowdown`)

Cooling tower blowdown leaves the site for wastewater treatment.

- Selected flow: Cooling tower blowdown to wastewater treatment
- Flow property / unit: Volume / m³
- Amount rule: If sent to treatment, allocate the measured blowdown volume crossing the site boundary and record its destination. Direct environmental discharge requires a separate inventory by released constituent and medium.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `itu-l1410-2024`
- Range: Provisional evaporative tower bleed screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.14
  - Upper: 0.5
  - Unit: m³/m³
  - Basis: Per measured positive m³ of makeup for an evaporative cooling tower where concentration cycles C are provisionally 2–7 and drift and storage change are negligible over the matched meter period. The steady volume and solute balance gives B/M ≈ 1/C. Recalculate using measured conductivity, drift, storage and all makeup sources; never apply this as a cap for a different cooling system.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Recovered HFC-134a sent for treatment (`host_refrigerant_recovery`)

Recovered HFC-134a leaves for contracted treatment.

- Selected flow: Recovered HFC-134a sent for treatment
- Flow property / unit: Mass / kg
- Amount rule: If HFC-134a is recovered and handed to a waste operator, use weighed cylinder records and treatment manifests. Reused material kept on site stays in the charge balance.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `itu-l1410-2024`

##### Elementary flows

###### Fossil carbon dioxide to air (`host_diesel_co2`)

Diesel combustion releases fossil carbon dioxide at the generator exhaust. Use the listed exchange for emissions to air when the inventory supports no finer receiving compartment. Where the actual release environment supports a finer air compartment, use the corresponding verified fossil CO₂ exchange. Reconcile the other material combustion species to the complete combustion inventory.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: If diesel is burned onsite, use measured fossil carbon dioxide or estimate from allocated fuel burned and a documented fuel-specific factor.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `epa-ghg-hub-2024`
- Range: IPCC Tier 1 CO₂ factor uncertainty for gas/diesel oil
  - Range role: Uncertainty range (`uncertainty_range`)
  - Lower: 72600
  - Upper: 74800
  - Unit: kg/TJ
  - Basis: Per TJ of net calorific fuel input for the matching IPCC commercial/institutional stationary combustion category (gas/diesel oil, Table 2.4). Convert measured fuel energy to TJ on the same net calorific basis. Use matched direct measurements or equipment-specific factors when available. For fossil-specific flows isolate the documented fossil fuel portion and account for other shares separately.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-2006`


###### Fossil methane to air (`host_diesel_ch4`)

Diesel combustion can release methane from the generator exhaust. Use this fossil methane exchange for the portion attributable to verified fossil fuel. For blended fuels, verify and separately account for non-fossil methane using the applicable factor and flow. Use the specified exchange only for a direct release to non-long-term air when no finer receiving compartment is supported. Select the corresponding verified exchange when the release can be assigned to a finer compartment.

- Selected flow: methane (fossil) `08a91e70-3ddc-11dd-9610-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: If diesel is burned onsite, use measured methane or estimate from allocated fuel burned and a documented factor for that equipment.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `itu-l1410-2024`
- Range: IPCC Tier 1 CH₄ factor uncertainty for gas/diesel oil
  - Range role: Uncertainty range (`uncertainty_range`)
  - Lower: 3
  - Upper: 30
  - Unit: kg/TJ
  - Basis: Per TJ of net calorific fuel input for the matching IPCC commercial/institutional stationary combustion category (gas/diesel oil, Table 2.4). Convert measured fuel energy to TJ on the same net calorific basis. Use matched direct measurements or equipment-specific factors when available. For fossil-specific flows isolate the documented fossil fuel portion and account for other shares separately.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-2006`


###### Nitrous oxide to air (`host_diesel_n2o`)

Diesel combustion can release nitrous oxide from the generator exhaust. Use the specified exchange only for a direct release to non-long-term air when no finer receiving compartment is supported. Select the corresponding verified exchange when the release can be assigned to a finer compartment.

- Selected flow: nitrous oxide `08a91e70-3ddc-11dd-94c3-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: If diesel is burned onsite, use measured nitrous oxide or estimate from allocated fuel burned and a documented factor for that equipment.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `itu-l1410-2024`
- Range: IPCC Tier 1 N₂O factor uncertainty for gas/diesel oil
  - Range role: Uncertainty range (`uncertainty_range`)
  - Lower: 0.2
  - Upper: 2
  - Unit: kg/TJ
  - Basis: Per TJ of net calorific fuel input for the matching IPCC commercial/institutional stationary combustion category (gas/diesel oil, Table 2.4). Convert measured fuel energy to TJ on the same net calorific basis. Use matched direct measurements or equipment-specific factors when available. For fossil-specific flows isolate the documented fossil fuel portion and account for other shares separately.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-2006`


###### HFC-134a to air (`host_hfc134a_air`)

Loss from the specified refrigerant circuit is a direct atmospheric release. Use the specified exchange only for a direct release to non-long-term air when no finer receiving compartment is supported. Select the corresponding verified exchange when the release can be assigned to a finer compartment.

- Selected flow: HFC-134a `fe0acd60-3ddc-11dd-a6d2-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: If this refrigerant is present, use documented losses during in-scope cooling operation and service. Reconcile original charge, additions, recovery and retained mass for the same equipment.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `itu-l1410-2024`

### Process: Route operations and development support (`support`)

Trace operational handling and development to the filing route and its use of shared workplace supplies and facilities.

#### Inputs

##### Product flows

###### Grid electricity (`support_grid_power`)

Shared office and development electricity serves staffed operation of the fiscal route.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use metered electricity assigned to operators' workplaces, development, testing and staffed handling. Remove any host or network loads already included elsewhere.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `itu-l1410-2024`
- Range: Residual meter reconciliation for the assigned electricity share
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Attributed residual kWh for shared staffed fiscal support workspaces for filing operations and software development divided by independently metered parent kWh less all directly assigned kWh on the same meter, boundary and intervals. The divisor must be positive. Preserve unassigned uses and check that every allocation and remainder closes within meter uncertainty before adding separately metered loads.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `itu-l1410-2024`


###### District heat (`support_district_heat`)

Purchased district heat supplies occupied support workplaces.

- Selected flow: District heat
- Flow property / unit: Energy / kWh
- Amount rule: If metered district heat supplies occupied support space, retain billed thermal energy and the allocation by relevant occupied area and time.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `itu-l1410-2024`

###### Potable mains water (`support_potable_water`)

Mains water enters the support building for the relevant occupancy.

- Selected flow: Potable mains water
- Flow property / unit: Volume / m³
- Amount rule: Allocate metered mains supply to the authority or contractor occupancy and activity serving the filing route.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `itu-l1410-2024`
- Range: Provisional sanitary fixture water screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.0045
  - Upper: 0.012
  - Unit: m³/visit
  - Basis: Per sanitation visit using one flush and one handwash at conventional plumbed fixtures in the staffed fiscal-service facilities. For screening, assume 4–9 L per flush plus 0.5–3 L of basin draw. Multiply by recorded attributable fixture uses and sum separate cleaning and drinking water. Use measured fixture volumes in preference to this provisional range.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Uncoated office printing paper (`support_office_paper`)

Route operators may consume uncoated office paper before the modeled endpoint. Use the specified at-plant product for compatible uncoated copy stock and record delivery only for stages outside that product boundary. Identify other stock separately by its grade.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: When used for the covered route, calculate mass consumed from store issue and stock records with a documented sheet mass if needed.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `itu-l1410-2024`

###### Passenger transport by electric train (`support_passenger_rail`)

A rail operator supplies transport for attributable duty travel.

- Selected flow: Passenger transport by electric train
- Flow property / unit: Transport service / passenger-km
- Amount rule: If needed for route duties, multiply documented electric train distance by the passengers in scope. Separate other modes and private travel.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Sanitary wastewater sent to municipal treatment (`support_sanitary_wastewater`)

Operations workplaces transfer attributable sanitary wastewater for municipal treatment.

- Selected flow: Sanitary wastewater sent to municipal treatment
- Flow property / unit: Volume / m³
- Amount rule: Account for attributable sanitary wastewater to the treatment handoff from discharge metering or a documented water balance.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `itu-l1410-2024`
- Range: Single-outlet measured water balance QA
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m³/m³
  - Basis: Actual sewer outflow for the staffed support facility excluding cooling-system wastewater divided by verified positive total liquid inflow plus measured net depletion of liquid storage, all on matched site, time and allocation scopes. Include every water source and carrier liquid. Track other exits and uncertainty. With no complete balance, use the actual discharge record and omit the ratio.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `itu-l1410-2024`


###### Discarded office printing paper (`support_waste_paper`)

Discarded office paper leaves for separately documented treatment.

- Selected flow: Discarded office printing paper
- Flow property / unit: Mass / kg
- Amount rule: If office paper is discarded, determine its attributable mass from sorted collection and handover records. Link actual treatment.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `itu-l1410-2024`
- Range: Provisional sheet-mass conversion screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: Per counted dry A4 uncoated office sheet (whole-sheet equivalent for documented offcuts). The provisional grade span is 70–100 g/m² over 0.210 × 0.297 m, yielding 4.36–6.24 g per sheet after outward rounding. Quantify other formats, retained outputs and tare separately and prefer net weighed mass or actual paper specification.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


### Process: Equipment and facility life cycle (`capital`)

Use actual asset and treatment scope. Each row represents an attributable lifetime fraction of that single asset or a share of its retirement flow.

#### Inputs

##### Product flows

###### Rack-mounted computing server (`capital_server`)

Server production and other nonoverlapping asset life-cycle stages support the authority workload.

- Selected flow: Rack-mounted computing server
- Flow property / unit: Count / item
- Amount rule: Allocate installed servers by reconciled lifetime service share. Use a matching configuration and remove profile components accounted for in separate assets.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Data centre hard disk drive (`capital_drive`)

A separately inventoried mechanical drive supports temporary data storage.

- Selected flow: Data centre hard disk drive
- Flow property / unit: Count / item
- Amount rule: If inventoried separately, allocate individual hard disk drives using asset records and reconciled lifetime storage duty. Omit overlap with a complete server or storage appliance profile.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Ethernet network switch (`capital_switch`)

Authority-controlled Ethernet switching supports traffic within the service boundary.

- Selected flow: Ethernet network switch
- Flow property / unit: Count / item
- Amount rule: Allocate authority-side switches using reconciled lifetime traffic or reserved capacity where representative. Exclude equipment already covered by the network profile.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Sealed lead-acid UPS battery (`capital_ups_battery`)

A separately inventoried lead-acid battery supports continuity during power interruptions.

- Selected flow: Sealed lead-acid UPS battery
- Flow property / unit: Count / item
- Amount rule: If installed, allocate sealed lead-acid UPS battery units including replacements over modeled service lives. Exclude units already covered in a complete UPS system profile.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Water-cooled electric chiller (`capital_chiller`)

A water-cooled electric chiller serves the installed host cooling system.

- Selected flow: Water-cooled electric chiller
- Flow property / unit: Count / item
- Amount rule: For this installed configuration, allocate the chiller using its reconciled lifetime duty or reserved cooling capacity. Exclude operating electricity and maintenance already separately modeled.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Stationary diesel generator set (`capital_generator`)

The installed generator provides standby capacity to hosting equipment.

- Selected flow: Stationary diesel generator set
- Flow property / unit: Count / item
- Amount rule: If used at a covered facility, allocate the installed generator's separately modeled manufacture, maintenance and retirement by reconciled lifetime service reservation. Account for operating fuel under hosting.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Operator notebook computer (`capital_laptop`)

Operator and developer notebook computers support the filing application.

- Selected flow: Operator notebook computer
- Flow property / unit: Count / item
- Amount rule: For operator or developer use, allocate matching notebook equipment phases using documented lifetime activity share. Count operating electricity under support.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Constructed data centre floor space (`capital_dc_floor`)

Data centre floor space houses attributable servers, network and support systems.

- Selected flow: Constructed data centre floor space
- Flow property / unit: Area / m²
- Amount rule: Allocate relevant construction, maintenance and end-of-life of the identified floor area over the facility service life. Reconcile shared capacity and remove any bundled infrastructure already covered.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Constructed office floor space (`capital_office_floor`)

Office floor space houses the relevant operations and software staff.

- Selected flow: Constructed office floor space
- Flow property / unit: Area / m²
- Amount rule: Use occupied area-hours over building life for representative support functions and exclude equipment, energy or other separately inventoried exchanges.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Discarded rack-mounted server (`capital_waste_server`)

Retired server units leave for a separately modeled waste treatment route.

- Selected flow: Discarded rack-mounted server
- Flow property / unit: Mass / kg
- Amount rule: If retirement is separately inventoried, use verified masses and treat discarded servers according to actual consignment. Include the reconciled retirement share once and exclude intact reuse distinguished in the asset ledger.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Spent sealed lead-acid UPS battery (`capital_waste_battery`)

Spent lead-acid UPS batteries leave for independently documented waste treatment.

- Selected flow: Spent sealed lead-acid UPS battery
- Flow property / unit: Mass / kg
- Amount rule: For separate waste accounting, use the actual mass and treatment consignment of installed lead-acid batteries after replacement. Remove treatment already included in a cradle-to-retirement profile.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| attempt_allocation | intake, validation and acknowledgment | Assign directly tagged activity to its route whenever traceable. Include attributable in-route resubmissions, rejected attempts and duplicate traffic, including attempts that never yield an accepted return. Keep rejected and retransmitted attempts in the same original-return lineage when supported by records, and track amended filings in their separate route. For traffic with unknown route identity, retain an explicit unresolved pool. Allocate shared pre-routing traffic only with a documented causal activity split and uncertainty, and reject a material unresolvable share. Route specialized exception adjudication separately when it begins. A negative or exception result produces no reference output. | irs-mef-4164-2025, itu-l1410-2024 |
| pool_allocation | shared operational resources | Submeter or subdivide first. For each residual interval and meter boundary subtract directly assigned quantities before allocating. For variable loads prefer measured workload energy, metered compute or storage use, and measured packet traffic or verified access time for networks as applicable. Use committed capacity-time or identified reservation for baseline and standby loads, including idle intervals. Allocate cooling or UPS losses against synchronized IT load when the relationship is verified, with a separate baseline driver if needed. For shared offices use occupied area-hours or staff-hours tied to the relevant activity. Use transaction count for a shared workload pool only after showing comparable transactions and load relation. | itu-l1410-2024 |
| asset_allocation | facilities and equipment | Allocate the physical life-cycle quantity of each asset or homogeneous asset cohort across all users and its entire service life. Use a demand-relevant lifetime driver such as reserved equipment-capacity-hours or occupied area-hours, with observed history and a documented estimate of future use. Include transferred second-life service if it is included in the asset lifetime model. Account for dedicated reserves and assign unreserved idle periods to their documented beneficiaries or expose a separate residual with a defensible disposition. Reconcile in-window, other-period and other-service shares to the lifetime total. Treat replacement assets and decommissioning once, and keep operating exchanges and separately modeled maintenance out of duplicated asset datasets. | itu-l1410-2024 |
| separate_products | filing route and shared pools | The completed service is the single product. Receipts, acknowledgments already counted, rejected results, taxes owed or received, and refunds are not additional product outputs or allocation drivers. Treat distinct public services as other recipients of shared physical burdens. Route discarded assets and materials to actual treatment, and document any reuse accounting consistently with the linked inventory. | irs-mef-4164-2025, itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_gateway | intake | Receipt and ingress workload | gateway event ledger | coded batch and attempt identifiers, route tag, timestamp and time zone, transfer bytes, transmission status, declared form mix | Reconcile gateway and intake queue records, including failures before per-return logging. Keep identifier linkage inside the authority. | attempts and bytes | Each attempt | Study window and needed edge intervals | All participating authority and delegated intake endpoints | per reference flow | Route totals reconciled to ingress, with unknown batches separately identified |
| cp_validate | validate | Validation and transient storage workload | job and queue ledger | coded return and attempt identifiers, original or amended return type, form and tax period, rule version, outcome, node, run or queue time, compute time, occupied byte-hours and failover tag | Join gateway candidates to application jobs and terminal statuses. Retain rerun and recovery workloads separately for reconciliation. | attempts, compute-hours, byte-hours | Each event and metering interval | Same window and edge intervals as cp_gateway | All primary and failover runtime sites | per reference flow | Completed, rejected, exception, duplicate and pending records reconcile to inputs after job-level deduplication |
| cp_outcomes | acknowledge | Unique standard acceptances | authority acknowledgment ledger | pseudonymous return lineage, attempt and acknowledgment event identifiers, original or amended return type, form family, status, timestamp and time zone, authority rule set and first-availability signal | Reconcile application outcomes with authorized publication logs. Link earlier rejected attempts and retransmissions within the same original-return lineage. Count the earliest available standard accepted acknowledgment per qualifying original return across channels and retries. Separate amended returns. Export only aggregate counts and secured audit references. | item | Each acknowledgment event | Same window, with an edge ledger for prior acceptance and work that crosses the endpoint cut | All participating publication endpoints under the same declared authority | per reference flow | Outcome totals, deduplication checks, and first-availability and cross-window reconciliation |
| cp_site | hosting | Operational electricity, fuels, water and direct releases | interval meters, equipment, fuel and maintenance logs | site zone, equipment and dependency identifiers, meter hierarchy, energy and water units, fuel purchase and stocks, generator run and fuel records, refrigerant type and service balances, wastewater destination, driver values for all services | Reconcile synchronized utility and equipment meters to bills; derive direct releases from measured records, mass balance or documented physical factors for actual fuel and equipment; account separately for standby, peak, normal and recovery loads. | kWh, kg, m³ and native units | Corresponding meter intervals and each service or fuel event | Same window as outcomes; account for boundary-crossing work and seasonal variation | Primary, redundant and contracted hosts, associated cooling and electrical infrastructure | per reference flow | Meter map and balances, regional energy origin, quantities by source pool, evidence for loss and release estimates |
| cp_network | hosting | Contracted authority-side managed network service | provider coverage and usage records | segment and handoff, in/out bytes and access time, location, timestamps, reserve share, upstream dataset boundary and unit | Match network telemetry with provider records. Include only required links after the declared receipt handoff, including outbound delivery to the authority's publication endpoint. Remove overlaps with site equipment and electricity already counted. | GB, access hours and supplier unit | Periodic, with peak, ordinary and failover coverage | Same reported window, aligned to provider periods with an explained adjustment | Authority or contractor-controlled network segments | per reference flow | Segment reconciliation and provider-confirmed asset and energy scope |
| cp_support | support | Staffed service support and development | work tickets, space and energy meters, purchasing, travel and waste records | activity, staff-hours, occupied area-hours, site, electricity and heat, water, trip mode and distance, consumed material mass, waste stream and route | Trace work tickets to the filing service and apportion office loads with synchronized activity and occupancy. Reconcile purchased materials to consumption and waste to handover. Keep development or maintenance allocations tied to supported release or service-period beneficiaries. | hours, m²-hours, kWh, kg, m³, passenger-km | Per event and utility interval | Observed window and documented service share for development outside it | Authority and delegated operator workplaces and in-scope duty travel | per reference flow | Timesheet and functional activity reconciliation, utility, travel and waste records |
| cp_assets | capital | Lifetime equipment and facilities | asset register, facility drawings, measured waste transfer records and supplier life-cycle inventories | asset type, quantity and configuration, installed and retired dates, ownership and locations, replacements and repair events, lifetime and driver ledger covering every service and period, profile-stage coverage, net measured mass by retired server and spent lead-acid UPS battery consignment, actual treatment route and intact reuse disposition | Match inventory and service ownership by asset or homogeneous cohort. Estimate future service using documented lifetime and demand evidence, reconcile all shares and update on material changes. Link representative production, maintenance and retirement inventories without overlapping operational rows. Where retirement is accounted for separately, match each weighed server and battery consignment to its treatment receipt, record net transferred mass in kg by waste stream and keep intact reuse in the asset ledger. | item, m², kg for separate waste transfers, and asset-specific driver units | On acquisition, reallocation, repair, replacement and retirement, with interval usage review | Whole modeled lifetime and identified in-window service share | All dedicated and shared supplier or authority sites and assets | per reference flow | Asset balance, measured use versus forecast, stage coverage, weight and treatment transfer records, and evidence supporting any idle residual |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_completions | accepted_return | N is the count of distinct qualifying original returns whose first standard accepted acknowledgment availability falls in the declared reporting window. Link rejected attempts and retransmissions belonging to the same original return, with one output at its first standard acceptance. Resolve prior completions, replays and pending outcomes in the edge ledger. | cp_gateway, cp_validate, cp_outcomes | N in item | irs-mef-4164-2025 |
| distribute_pool | shared operating exchanges | For each interval and atomic exchange, K is the metered pool, D the sum of measured directly assigned quantities, and d the causal driver. The amount assigned to service s is its direct amount plus (K − D) × d_s / sum(d_all). Include all users of the same residual meter scope. When no residual exists, use the direct amount. Attribute reserve and off-peak base loads with their own driver, and keep any named, explained residual visible in the reconciliation. | cp_site, cp_network, cp_support, cp_gateway, cp_validate | In-scope quantity by exchange, pool and interval | itu-l1410-2024 |
| distribute_asset | lifetime exchanges | For asset a with life-cycle inventory L_a for the modeled cohort, multiply by H_a,in / H_a,life using the same driver for both. H_a,in is the covered service's share in the measured period and H_a,life is the reconciled total across all services, all periods and explicitly accounted residuals. Document retirements, forecast assumptions and sensitivities. For an asset-count input, multiply the fraction by the physical asset count represented by the life-cycle inventory. | cp_assets, cp_site, cp_support | Period-attributable physical asset or life-cycle exchange quantity | itu-l1410-2024 |
| normalize_service | all non-reference exchanges | Sum the included allocated quantity for each exchange and divide by N. Carry directly traceable workload to the window when its outcome is issued, including closed unsuccessful attempts. Carry traceable work still pending at the cutoff as work in progress. Keep shared site operations and reserved capacity in the period in which they are measured. Keep confirmed in-route activity that cannot be linked to an outcome, such as some gateway rejections, in the window when it occurred. Reconcile by original meter interval, opening and closing in-progress work, and outcome period. Disclose material cross-period effects and sensitivities. Reject N ≤ 0 or a material unexplained imbalance. Preserve numerator units and use only documented dimensional conversions. | cp_outcomes, cp_site, cp_network, cp_support, cp_assets, cp_gateway, cp_validate | Exchange quantity per reference flow | irs-mef-4164-2025, itu-l1410-2024 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| cohort_integrity | reference count and route workloads | Demonstrate reproducible junctions between gateway, job and acknowledgment logs, metric separation by form and authority, and closure of pending, exception, duplicate and final rejection totals. Disclose outcome mix and network or compute activity during peak filing, ordinary and standby intervals, including any unobserved period. | Timestamp reconciliation and aggregated outcome tables with retained lineage evidence |
| inventory_coverage | sites and suppliers | Reconcile geography and ownership across inbound endpoint, hosting, support, backups, and outbound acknowledgment. Distinguish measured, allocated, estimated, verified absent and unresolved exchanges. Use aligned supplier coverage and meter boundaries to check completeness and avoid double counts. | Supplier coverage statements, meter tree, equipment/asset register, absence evidence and uncertainty analysis |
| privacy_quality | foreground data | Keep tax return content and taxpayer identifiers in their authorized custody. Publish aggregated workload and outcomes, boundary definitions and auditable pseudonymous or aggregate verification evidence. | Access-limited source audit and aggregate reconciliation |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| reject_wrong_output | reference flow | Reject when the service is not assigned to a public revenue authority or authorized operator, lacks proof of an equivalent original individual e-file route, or counts unvalidated transmissions, duplicate or later downloads, rejected or exception outcomes, amended returns, or other forms as the reference output. | irs-mef-4164-2025, unsd-cpc3-2025 |
| reject_inconsistent_window | service records | Reject N ≤ 0, mixed or missing windows, unaligned stage records, unresolved material unknown-route workload, missing peak or standby coverage for the claimed period, and materially unreconciled boundary work. Check dates, status and returns against the authority's authoritative definitions. | irs-mef-4164-2025, itu-l1410-2024 |
| reject_bad_inventory | physical exchanges | Reject missing material direct or supplier exchanges, unspecified unit conversions, unverified absent flows, negative quantities without an explained balance or an explicitly documented treatment credit, or meter and service inventory overlap. Reject positive residual pools with no defensible driver and any asset ledger with nonpositive lifetime denominator or shares unmatched to the entire asset total. | itu-l1410-2024 |
| reject_false_comparison | downstream claims | Compare datasets only with equivalent acceptance endpoint, rule and form scope, geography/time representation, and documented treatment of attempts, standby, providers and capital. Reject interpretation as whole return completion or avoided taxpayer activity. | irs-mef-4164-2025, itu-l1410-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Provider-side inventory for a public original individual electronic tax return intake and receipt-level acceptance activity |
| allowed_use | Join once to a larger tax-administration model at the declared authoritative start and end events, with comparable functional and coverage qualifiers |
| excluded_use | Taxpayer preparation, paper filing, amended returns, full fiscal administration, tax posting or settlement, refund, exception adjudication, audit and government policy; individual return-level inference or claims of avoided burden |
| required_metadata | Authority and jurisdiction, tax period, form scope and original/amended routing, endpoint, event and status definitions, timing coverage, hosting/service geography, N and outcome mix, reference unit and linked inventory stage boundaries |
| required_quality_disclosure | Peak and off-peak representation, exclusions and omissions, measurements versus estimates, outsourced coverage, resource units, allocation drivers, capital lifetimes, sensitivities and residuals |
| update_trigger | Changes to filing rules, eligible scope, acknowledgment semantics, authority or supplier boundary, platform/hosting, seasonal workload, physical allocation, or asset life assumptions |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 489, subclasses 91111–91113. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification of operational taxation and separation of neighbouring administrative outputs |
| irs-mef-4164-2025 | official_guidance | US Internal Revenue Service, Publication 4164, Rev. December 2025, §§5.5–5.6 and §6, pp. 168, 171–172. https://www.irs.gov/pub/irs-pdf/p4164.pdf | Observed filing route, standard acceptance, separate transmission and return acknowledgments, and cut before subsequent processing |
| itu-l1410-2024 | standard | ITU-T Recommendation L.1410 (11/2024), §§7.2.3.3–7.2.3.5, 7.2.4 and 7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT service, networks, data centre and operator scope, physical allocation and overlap controls. This PCR specifies its own fiscal stages, outcome rule and allocation drivers. |
| epa-ghg-hub-2024 | method_factor | [U.S. EPA Emission Factors for Greenhouse Gas Inventories, 5 June 2024](https://www.epa.gov/system/files/documents/2024-02/ghg-emission-factors-hub-2024.pdf) | Table 1 illustrates stationary-combustion gas-specific factors and their fuel or higher-heating-value basis. Select a factor for the actual jurisdiction, fuel blend, equipment and period. Report fossil CO₂ by mass and retain the underlying source and conversions. |
| `ipcc-energy-2006` | method_factor | IPCC 2006 Guidelines for National Greenhouse Gas Inventories, Volume 2 Energy, Tables 2.4 and 3.2.1. [Preserved full-volume copy](https://beta.ghg.inergy.vn/upload/others/2025/03/27/Vol%202%20-%20IPCC%202006%20-%20Energy%20-%20B%E1%BA%A3n%20%C4%91%E1%BA%A7y%20%C4%91%E1%BB%A7-ed024a64-eec2-4c39-a541-15fe744889cd.pdf) | Published Tier 1 factor uncertainties for applicable fuel classes on a net calorific basis. The factor intervals are per unit of fuel energy. |
