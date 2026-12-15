---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.executive-and-legislative-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Administration of an in-person legislative plenary sitting

## 1. Scope and Applicability

Use this PCR for the attributional inventory of the administrative service that enables one chamber of a public legislature to conduct an in-person plenary sitting and deliver its required official record. It covers agenda preparation for that sitting, chamber readiness and support from opening to adjournment, and record production through the official handoff defined in `sb_handoff`. The content and consequences of legislation, constituency work, committee or parallel hall sittings, chamber tours, executive administration, tax collection and government statistical production are outside this scope.

Journals No. 362 of the House of Commons of Canada records the plenary sitting of 30 November 2018, including its opening, the Clerk’s notification and the acting presiding officer taking the chair, tabled business and adjournment. The Journal establishes that the sitting took place and an official record exists. Use the chamber’s issue or filing record to establish the handoff time. The UK House of Commons Administration Annual Report and Accounts 2024–25 provides separate estate-level context. Collect sitting and resource data for the actual study site. See `ca-commons-sitting-362` and `uk-commons-accounts-2025`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.executive-and-legislative-services |
| classification_refs | CPC 3.0 91111, narrower legislative administration scope (`unsd-cpc3-2025`) |
| covered_products | Administrative delivery of a completed in-person plenary sitting of one legislative chamber, with the official handoff of its required record |
| excluded_products | Separate committee or parallel hall business, remote-only or hybrid sittings, executive administration, financial and fiscal services, overall planning and statistical services, elections, public tours, legislative outcomes, and standalone publication and broadcasting services |
| representative_product | Completed in-person legislative plenary sitting administration |
| production_route | Docket and chamber preparation → supported in-person proceedings → official record approval and handoff under `sb_handoff` |
| market_state | Delivered public service with one identifiable completed sitting and documented handoff of the chamber’s required official record under `sb_handoff` |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Administer one in-person plenary sitting of the declared legislative chamber and deliver its required official record |
| How much | 1 completed sitting |
| How well | The sitting has an official opening and close, and the approved record has reached official handoff under the chamber’s standing procedure as defined in `sb_handoff` |
| How long or cycle | From attributable preparation through the official record handoff under `sb_handoff`. Record elapsed opening-to-close time, suspension intervals, active proceedings and attributable setup and closeout separately |
| reference_flow_link | sitting_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed in-person legislative plenary sitting administration |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | jurisdiction and chamber; venue and conditioned zones; sitting identifier and local time zone; sitting type and operating mode; opening, suspension and closing times; preparation and closeout windows; declared occupancy and active duration profile; required record and language; applicable standing procedure, handoff route and timestamp; production and distribution handoff; accounting period and seasonal coverage; shared plant, digital, asset and supplier boundary |

Use one stable chamber-and-sitting identifier. A suspension and reopening under the same official identifier, the midnight boundary, a correction, the number of divisions or votes, and multiple formats of an official record each leave the sitting count unchanged. A cancelled sitting gives zero completed service. Retain actual preparation resources from cancellations in the applicable readiness pool if they serve the same eligible service class. A period or stratum offering only cancelled sittings has no computable per-sitting inventory.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_count` | reference product | Number of items | item | Count unique completed sittings with a verified official record handoff under `sb_handoff` using cp_register. The unit item represents one Item(s) in the referenced unit group. Compare duration and function within like strata. Hours, participants, speeches and pages are explanatory drivers. |
| `energy_meter_basis` | electricity, gas and purchased heat | Energy | kWh | Preserve meter interval and import direction. Convert electrical or thermal MJ to kWh by dividing by 3.6 when needed. Convert gas billing volume only with the supplier’s applicable corrected volume and calorific-value convention. Keep higher and lower heating values consistent with any emission factor. |
| `water_and_waste_basis` | water and wastewater, solid waste | Volume or mass as specified by exchange | m3 or kg | Record water and sewer exchanges on a volume basis and solid waste at measured net wet mass. Reconcile sewer volume with recorded uses, losses and discharges. Derive paper mass from sheets only with the verified dimensions and grammage for the actual stock. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified public chamber has an authorised calendar, a planned legislative agenda and allocated venue support |
| starting_condition_role | Provider prepares and delivers the sitting with a verifiable administrative docket and official record |
| product_classification_scope | In-person plenary sitting administration for one legislative chamber |
| recursive_input_rule | Treat contracted sitting support as a compatible upstream service or split it into physical inputs. Count the actual contracted function once. Previous sittings and their outcomes are context. |
| upstream_dataset_requirement | Match electricity, fuels, water, materials, supplier services, waste treatment, and capital manufacture, installation, replacements and retirement to their actual interfaces, geography, period and technology |
| disclosure | Distinguish direct collection, attributed shared operations, supplier life-cycle inventory, and capital scenarios. Describe responsibility, missing stages, actual treatment routes and coverage before downstream use. |

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| `sb_chamber_cycle` | Administrative delivery | Include agenda and division preparation, clerk and presiding support, chamber setup and restoration, dedicated access control and cleaning, actual legislative proceedings, recording or interpretation when required, editing, quality check and official record handoff under `sb_handoff`. Include resource use during suspensions while the chamber remains reserved. Identify actual preheating and cooldown by operating records. | `ca-commons-sitting-362`, `uk-commons-accounts-2025` |
| `sb_handoff` | Official record | End delivery at the first authorised release of the approved record when the chamber’s standing procedure requires release for delivery. End at the first formal filing of the approved record when that procedure designates filing itself as completed delivery. Use the documented time of the applicable event. Include editing, failed render or delivery attempts and attributable staging through handoff. Report post-handoff audience streaming, downloads, long-term archive access and separate onward distribution outside the boundary. Include an audio or video feed only where required for administration or official record production up to the controlled handoff. | `ca-commons-sitting-362`, `uk-commons-accounts-2025` |
| `sb_support` | Estate and support services | Include the attributable electricity, heating, cooling, ventilation, sanitary water and waste, event-specific logistics ordered by the provider, and sitting-specific paid support. Separate independent tenant, tourism, commercial catering, member travel to attend, commuting, parallel legislative and executive activities. Split shared seats, rooms, utility plants and digital infrastructure by their own service drivers. | `uk-commons-accounts-2025`, `eu-jrc-ilcd-2010` |
| `sb_whole_life` | Capital and treatments | Include attributable building, fit-out and installed or rented equipment production, installation, actual or projected refurbishment and replacement, and end-of-life treatment. Link water supply, sewer and waste treatment to recorded routes. Classify a result with missing material lifecycle burdens or unverifiable attributable supplier activity as a partial inventory with explicit gaps. | `uk-commons-accounts-2025`, `eu-jrc-ilcd-2010` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `prepare_sitting` | Docket and sitting preparation | required | Identifiable preparatory work and the relevant service readiness pool | Legislative preparation | 1 completed sitting |
| `run_chamber` | Chamber operations | required | Actual chamber opening through adjournment and related setup and restoration | Legislative proceedings and facilities | 1 completed sitting |
| `issue_record` | Official record preparation and handoff | required | Actual capture, editing, staging and official handoff under `sb_handoff` | Official record delivery and reference output | 1 completed sitting |
| `supply_capital` | Building and equipment life cycle | required | Assets necessary to deliver the eligible service, including shared or leased assets | Attributed capital inputs and retirement | 1 completed sitting |

Assign each physical record to one process and one exchange ledger entry. Keep electricity at the delivered supply point and reconcile process scopes to the parent meter. A retired asset is handled in its consistently bounded asset dataset or as separately linked waste treatment, with no duplicate treatment. For other actual carriers, refrigerants, materials, pollutants and waste routes, add one exchange per specific physical flow and receiving compartment or treatment. Trace all material supplier inputs with a boundary-compatible service inventory or subdivided physical records. The conditional cards below identify typical concrete exchanges and do not set default quantities.

### Process: Docket and sitting preparation (`prepare_sitting`)

#### Inputs

##### Product flows

###### Grid electricity (`preparation_electricity`)

Attribute electricity for agenda, procedural drafting and notice preparation, including supporting workstations and room load when the network or room is scheduled for this sitting.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Collection-protocol attribution and positive completed-sitting denominator
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_preparation`
- Sources: `uk-commons-accounts-2025`
- Range: Provisional endpoint-mode energy screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: .015
  - Upper: .12
  - Unit: kWh/h
  - Basis: Per active device-hour for one document-preparation notebook or notebook plus one display. The screen assumes 15–120 W at the plug for the chosen setup. Multiply by observed hours of each device and replace with matched plug measurements or calibrated mode readings. Treat room HVAC, charging counted at another meter and standby separately.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Uncoated office printing paper (`agenda_paper`)

Count actual paper mass for docket and division papers, including spoiled copies. Reconcile common print runs by attributable sheets and paper grade. Use the specified at-plant product for compatible uncoated copy stock and record delivery only for stages outside that product boundary. Identify other stock separately by its grade.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Collection-protocol attribution and positive completed-sitting denominator
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_print`
- Sources: `uk-commons-accounts-2025`

###### Black dry printing toner (`agenda_toner`)

Include when the docket is printed with black dry toner. Use cartridge issue and residual records with job-specific consumption or documented coverage. Apply a separate physical flow if a different toner is used.

- Selected flow: Black dry printing toner
- Flow property / unit: Mass / kg
- Amount rule: Collection-protocol attribution and positive completed-sitting denominator
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_print`
- Sources: `uk-commons-accounts-2025`

#### Outputs

##### Waste flows

###### Discarded office printing paper (`docket_waste_paper`)

Weigh discarded docket paper by actual route, including controlled shredding and final treatment when required. Do not enter delivered copies as discarded before the transfer is measured.

- Selected flow: Discarded office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Collection-protocol attribution and positive completed-sitting denominator
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_docket_waste`
- Sources: `uk-commons-accounts-2025`
- Range: Provisional sheet-mass conversion screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: Per counted dry A4 uncoated office sheet (whole-sheet equivalent for documented offcuts). The provisional grade span is 70–100 g/m² over 0.210 × 0.297 m, yielding 4.36–6.24 g per sheet after outward rounding. Quantify other formats, retained outputs and tare separately and prefer net weighed mass or actual paper specification.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


### Process: Chamber operations (`run_chamber`)

#### Inputs

##### Product flows

###### Grid electricity (`chamber_electricity`)

Capture chamber lighting, ventilation, access control, voting and audiovisual equipment, and any supplied electric cooling within the allocated power boundary. Isolate record-production loads or use one clearly labelled parent electricity pool.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Collection-protocol attribution and positive completed-sitting denominator
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_chamber_energy`
- Sources: `uk-commons-accounts-2025`
- Range: Residual meter reconciliation for the assigned electricity share
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Attributed residual kWh for sitting preparations, reserved chamber intervals and cooldown on the common lighting and ventilation meter divided by independently metered parent kWh less all directly assigned kWh on the same meter, boundary and intervals. The divisor must be positive. Preserve unassigned uses and check that every allocation and remainder closes within meter uncertainty before adding separately metered loads.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-jrc-ilcd-2010`


###### Natural gas (`boiler_natural_gas`)

Include fuel for controlled boilers when physically attributable. Use zone heat delivery to split common boiler input, including the apportioned distribution loss, and preserve separate fuel and stack ledgers.

- Selected flow: Natural gas
- Flow property / unit: Energy / kWh
- Amount rule: Collection-protocol attribution and positive completed-sitting denominator
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_chamber_energy`
- Sources: `uk-commons-accounts-2025`

###### District heat supplied as hot water (`purchased_hot_water_heat`)

Include only metered purchased heat delivered to attributed zones. Keep the utility's combustion outside the direct stack ledger and count its life-cycle inventory through the purchased supply.

- Selected flow: District heat supplied as hot water
- Flow property / unit: Energy / kWh
- Amount rule: Collection-protocol attribution and positive completed-sitting denominator
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_chamber_energy`
- Sources: `uk-commons-accounts-2025`

###### Mains potable water (`chamber_potable_water`)

Collect the attributed sanitary, cleaning and operation mains-water supply. Split reused water or direct abstraction into its own exchange with the correct source and accounting.

- Selected flow: Mains potable water
- Flow property / unit: Volume / m3
- Amount rule: Collection-protocol attribution and positive completed-sitting denominator
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water`
- Sources: `uk-commons-accounts-2025`
- Range: Provisional sanitary fixture water screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.0045
  - Upper: 0.012
  - Unit: m³/visit
  - Basis: Per sanitation visit using one flush and one handwash at conventional plumbed fixtures in the attributable plenary chamber facilities. For screening, assume 4–9 L per flush plus 0.5–3 L of basin draw. Multiply by recorded attributable fixture uses and sum separate cleaning and drinking water. Use measured fixture volumes in preference to this provisional range.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Neutral liquid surface detergent (`chamber_cleaner`)

Include if used to prepare or restore the chamber. Quantify the supplied formulation from dilution and issue records. For other formulations use separately specified product identities.

- Selected flow: Neutral liquid surface detergent
- Flow property / unit: Mass / kg
- Amount rule: Collection-protocol attribution and positive completed-sitting denominator
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cleaning`
- Sources: `uk-commons-accounts-2025`

###### R-134a refrigerant (`r134a_recharge`)

Record actual R-134a top-up delivered to a controlled cooling system if that refrigerant is installed. New initial charge from asset installation belongs with that asset's inventory. Use the specified at-plant product for 1,1,1,2-tetrafluoroethane on a kg basis. Account separately for delivery or packaging when outside the linked supply boundary. Determine the direct air release independently through the circuit balance and record any recovered refrigerant through its actual route.

- Selected flow: refrigerant, R134a (tetrafluoroethane) `210b4222-adda-4097-9e79-f2c9a6c172e4`
- Flow property / unit: Mass / kg
- Amount rule: Collection-protocol attribution and positive completed-sitting denominator
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerant`
- Sources: `uk-commons-accounts-2025`

###### Passenger rail transport (`chamber_staff_trip`)

Include only actual rail journeys specifically procured by the provider to deliver the sitting, such as required technician travel. Use actual passenger distance. Separate other travel modes and exclude attendance and commuting.

- Selected flow: Passenger rail transport
- Flow property / unit: Passenger distance / pkm
- Amount rule: Collection-protocol attribution and positive completed-sitting denominator
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_logistics`
- Sources: `uk-commons-accounts-2025`

#### Outputs

##### Waste flows

###### Sanitary wastewater to municipal sewer (`chamber_sewer_water`)

Use measured or reconciled sewer volume and the receiving treatment route. Distinguish direct discharge to the environment if present. Do not equate freshwater intake and sewer discharge without a water balance.

- Selected flow: Sanitary wastewater to municipal sewer
- Flow property / unit: Volume / m3
- Amount rule: Collection-protocol attribution and positive completed-sitting denominator
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water`
- Sources: `uk-commons-accounts-2025`
- Range: Single-outlet measured water balance QA
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m³/m³
  - Basis: Actual sewer outflow for the served chamber and auxiliary cleaning/sanitation zones divided by verified positive total liquid inflow plus measured net depletion of liquid storage, all on matched site, time and allocation scopes. Include every water source and carrier liquid. Track other exits and uncertainty. With no complete balance, use the actual discharge record and omit the ratio.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-jrc-ilcd-2010`


###### Residual municipal solid waste (`chamber_residual_waste`)

Weigh the attributed residual stream and link its actual collection and destination. Separately sorted material or hazardous waste uses separate exchanges. Use this flow for the residual municipal stream only where the receiving process accepts the same mass-based exchange and composition class at its plant boundary. Include collection and transfer once between the facility and receiving plant.

- Selected flow: Municipal solid waste `67370179-9b96-478a-b82c-51b9c10cb126`
- Flow property / unit: Mass / kg
- Amount rule: Collection-protocol attribution and positive completed-sitting denominator
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `uk-commons-accounts-2025`

##### Elementary flows

###### Fossil carbon dioxide to air (`boiler_co2`)

Include direct fossil CO2 for attributed controlled combustion. Use specific measurements or a matching fuel-combustion factor and retain the calculation basis. Use the listed exchange for emissions to air when the inventory supports no finer receiving compartment. Where the actual release environment supports a finer air compartment, use the corresponding verified fossil CO₂ exchange. Reconcile the other material combustion species to the complete combustion inventory.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Collection-protocol attribution and positive completed-sitting denominator
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stack`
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


###### Fossil methane to air (`boiler_ch4`)

Use the applicable direct CH4 measurement or documented fuel- and plant-specific combustion factor. Where absent obtain evidence for the missing exchange. Use this fossil methane exchange for the portion attributable to verified fossil fuel. For blended fuels, verify and separately account for non-fossil methane using the applicable factor and flow. Use the specified exchange only for a direct release to non-long-term air when no finer receiving compartment is supported. Select the corresponding verified exchange when the release can be assigned to a finer compartment.

- Selected flow: methane (fossil) `08a91e70-3ddc-11dd-9610-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Collection-protocol attribution and positive completed-sitting denominator
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stack`
- Sources: `uk-commons-accounts-2025`
- Range: IPCC Tier 1 CH₄ factor uncertainty for natural gas
  - Range role: Uncertainty range (`uncertainty_range`)
  - Lower: 1.5
  - Upper: 15
  - Unit: kg/TJ
  - Basis: Per TJ of net calorific fuel input for the matching IPCC commercial/institutional stationary combustion category (natural gas, Table 2.4). Convert measured fuel energy to TJ on the same net calorific basis. Use matched direct measurements or equipment-specific factors when available. For fossil-specific flows isolate the documented fossil fuel portion and account for other shares separately.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-2006`


###### Dinitrogen monoxide to air (`boiler_n2o`)

Use the applicable direct N2O measurement or documented fuel- and plant-specific combustion factor. Report substance mass rather than CO2-equivalent. Use the specified exchange only for a direct release to non-long-term air when no finer receiving compartment is supported. Select the corresponding verified exchange when the release can be assigned to a finer compartment.

- Selected flow: nitrous oxide `08a91e70-3ddc-11dd-94c3-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Collection-protocol attribution and positive completed-sitting denominator
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stack`
- Sources: `uk-commons-accounts-2025`
- Range: IPCC Tier 1 N₂O factor uncertainty for natural gas
  - Range role: Uncertainty range (`uncertainty_range`)
  - Lower: 0.03
  - Upper: 0.3
  - Unit: kg/TJ
  - Basis: Per TJ of net calorific fuel input for the matching IPCC commercial/institutional stationary combustion category (natural gas, Table 2.4). Convert measured fuel energy to TJ on the same net calorific basis. Use matched direct measurements or equipment-specific factors when available. For fossil-specific flows isolate the documented fossil fuel portion and account for other shares separately.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-2006`


###### Nitrogen oxides to air expressed as nitrogen dioxide (`boiler_nox`)

Include the direct NOx flow on the stated NO2 mass convention when documented. If source records instead resolve separate nitrogen oxide species, model those species on their own reported convention and avoid double counting.

- Selected flow: Nitrogen oxides to air expressed as nitrogen dioxide
- Flow property / unit: Mass / kg
- Amount rule: Collection-protocol attribution and positive completed-sitting denominator
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stack`
- Sources: `uk-commons-accounts-2025`

###### R-134a to air (`r134a_air`)

Calculate only for an installed R-134a circuit from the circuit's charge balance plus documented adjustments. Top-up is an input and is not necessarily identical to emissions in the same period. Use the specified exchange only for a direct release to non-long-term air when no finer receiving compartment is supported. Select the corresponding verified exchange when the release can be assigned to a finer compartment.

- Selected flow: HFC-134a `fe0acd60-3ddc-11dd-a6d2-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Collection-protocol attribution and positive completed-sitting denominator
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerant`
- Sources: `uk-commons-accounts-2025`


### Process: Official record preparation and handoff (`issue_record`)

#### Inputs

##### Product flows

###### Grid electricity (`record_electricity`)

Include the segregated capture, edit, render, check and storage load up to official handoff, with attributed cooling. Prevent overlap with chamber electricity and the hosting supplier.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Collection-protocol attribution and positive completed-sitting denominator
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_record_energy`
- Sources: `uk-commons-accounts-2025`

###### Managed digital record hosting before official handoff (`record_hosting`)

Include only actual outsourced staging through official handoff under `sb_handoff`. One contract unit represents a declared staging job with an explicit retention window, compute and storage scope and energy/asset coverage. Require use-linked supplier inventory or subdivided activity data.

- Selected flow: Managed digital record hosting before official handoff
- Flow property / unit: Number of items / item
- Amount rule: Collection-protocol attribution and positive completed-sitting denominator
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosting`
- Sources: `uk-commons-accounts-2025`

#### Outputs

##### Product flows

###### Completed in-person legislative plenary sitting administration (`sitting_service`)

Count one service output for each unique completed sitting at the official handoff under `sb_handoff`. Link the documented handoff to the sitting register. Subsequent copies and multi-format releases remain parts of the same output.

- Selected flow: Completed in-person legislative plenary sitting administration
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_register`
- Sources: `ca-commons-sitting-362`


### Process: Building and equipment life cycle (`supply_capital`)

#### Inputs

##### Product flows

###### Legislative chamber building structure (`capital_structure`)

Use a documented life-cycle amount for one identified structure or subsystem, then assign its attributable reference share. Keep structure and separately supplied fit-out inventories disjoint.

- Selected flow: Legislative chamber building structure
- Flow property / unit: Number of items / item
- Amount rule: Full-life cohort share divided by the positive completed-sitting count
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `uk-commons-accounts-2025`, `eu-jrc-ilcd-2010`

###### Air-handling unit (`capital_air_handler`)

Include installation, maintenance, replaced units and retirement for the actual system where these are not in the structure dataset. Reconcile all served zones and idle capacity.

- Selected flow: Air-handling unit
- Flow property / unit: Number of items / item
- Amount rule: Full-life cohort share divided by the positive completed-sitting count
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `uk-commons-accounts-2025`, `eu-jrc-ilcd-2010`

###### Digital audio mixing console (`capital_console`)

Allocate the inventory of each applicable console over actual or evidenced lifetime uses, including unrelated shows or rooms. Take operating energy from the process meters.

- Selected flow: Digital audio mixing console
- Flow property / unit: Number of items / item
- Amount rule: Full-life cohort share divided by the positive completed-sitting count
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `uk-commons-accounts-2025`, `eu-jrc-ilcd-2010`

###### Rack server (`capital_record_server`)

Include own-operated rack server assets used for capture and official staging, with same-pool allocation. For externally hosted workloads, exclude a duplicated server and require supplier boundary disclosure.

- Selected flow: Rack server
- Flow property / unit: Number of items / item
- Amount rule: Full-life cohort share divided by the positive completed-sitting count
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `uk-commons-accounts-2025`, `eu-jrc-ilcd-2010`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| `alloc_direct_first` | Operating inventories | Use meter or work-order subdivision first. Tag raw intervals, materials, transfers and service events by chamber and role. Deduct directly assigned quantities from each matched parent pool before splitting its remainder. Never add an attributed child load to the same parent load. Account for every balance with the meter's or record's documented uncertainty. | `eu-jrc-ilcd-2010`, `uk-commons-accounts-2025` |
| `alloc_variable` | Common building and digital pools | Partition by matching site, zone, period and operating regime. Allocate variable cooling and heating by measured delivered thermal energy or a calibrated load model. For common lighting or ventilation use controlled zone power or energy weighted by enabled intervals. Use person-hours of all users only for occupancy-driven water or sanitary services after checking the relationship with metering. Use measured workload energy, or calibrated resource-time and cooling for digital shared processing. Count each denominator across all beneficiary uses, including other chambers, committees and visitors where served. | `eu-jrc-ilcd-2010`, `uk-commons-accounts-2025` |
| `alloc_readiness` | Standing load and unsuccessful work | Keep background plant demand, protective conditioning, shutdown periods and common staging in explicitly identified pools. Assign standing load by evidenced reserved service capacity or load responsibility, with all other uses and unassigned idle capacity retained in the parent reconciliation. For dedicated readiness assigned to this service class, spread its measured load, including eligible cancellations, across the completed sittings in the covered class. Keep unrelated idle load outside the sitting numerator with a documented disposition. | `eu-jrc-ilcd-2010`, `uk-commons-accounts-2025` |
| `alloc_capital` | Construction, fit-out, equipment and replacement | For each distinct asset cohort and life-cycle component, use the expected full supported service life with observed elapsed use and evidenced remaining use. Follow capacity reserved over time for dedicated or shared zones and workload/capacity time for equipment; separate service classes, non-plenary uses and unassigned idle capacity. Document any allocation of idle shares to beneficiaries and keep a balancing remainder for outside uses. Reconcile all assigned shares plus that remainder to 1 over the complete useful life, including previous, current and future periods. Apply independent service lives to replacements and prevent overlap with maintenance, purchased services and waste treatment. | `eu-jrc-ilcd-2010`, `uk-commons-accounts-2025` |
| `alloc_no_credits` | Output and discards | Report one reference service. Agendas, records, decision notices and vote counts inside the boundary are components of that service. Keep purchased provider outputs and separately sold services distinct. Record recovered paper and other discards as routed waste with treatment once. No default revenue allocation, avoided-production credit or monetary share is allowed for the target service. | `eu-jrc-ilcd-2010`, `ca-commons-sitting-362` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_register` | `issue_record` | Completed service, eligibility and timing | Sitting register and official handoff record | chamber and event ID, mode, venue, status, zone schedule, opening/suspension/close, staffing/occupancy profile, timezone, approved record version, applicable standing procedure, handoff route and timestamp | Join the official minutes to the authorised release or qualifying filing record by chamber and sitting ID. Check the event against `sb_handoff`. Mark late handoffs, corrections and cancellations and reconcile the count. | item, min, persons | Every scheduled sitting and closure | Full accounting window, including recess and the linked preparation and handoff tails | One declared chamber, alternate venues identified | per declared reference flow | Register and official record, time and season reconciliation, exception ledger |
| `cp_preparation` | `prepare_sitting` | Preparation power | Meter log linked with work and room bookings | meter hierarchy, intervals, kWh, event ID, occupied and reserved rooms, device use, cancellation status | Subdivide direct load and allocate only the relevant shared pool to work orders, using actual usage and consistently logged idle state. | kWh | At available meter interval / per job | Same handoff-linked cohort | Preparation workrooms and assigned devices | per declared reference flow | Time-matched instruments, bookings and parent reconciliation |
| `cp_print` | `prepare_sitting` | Paper and toner | Print and stock ledger | paper grade, sheet count, dimensions, grammage, failed copies, job allocation, cartridge mass and remaining toner | Use measured stock/consumption or grade-specific count-to-mass. For toner document attributable use and reconcile common cartridges. | kg | Every in-scope print run; stock period close | Same handoff-linked cohort | Allocated print locations or supplier | per declared reference flow | Mass or batch specifications, test records and stock balance |
| `cp_chamber_energy` | `run_chamber` | Power, fuel, delivered heat | Utility meters, closed invoices, building controls | parent and child meter IDs, sourcing and voltage, timestamps/time zone, kWh or gas volume/pressure and heat value, inlet and output heat, control schedule, served zones, idle state | Reconcile local instruments to invoices at a common boundary. Separate bought heat, controlled fuel and electricity. Attribute direct and residual uses with plant conditions, preheat and cooldown. | kWh | Meter interval and invoice close | Covered service, preparations/closeout and idle periods | Chamber, served auxiliary spaces and shared plant | per declared reference flow | Meter hierarchy and calibration, supplier basis, zone and period closure |
| `cp_water` | `run_chamber` | Potable water and sanitary wastewater | Meter, service bill and water balance | water source, supply and sewer intervals, volume, cleaning use, losses, actual occupancy and discharge route | Use supply and sewer records with same-coverage balance. Separate outside use, evaporation, any retention or alternate discharge, and document uncertainty. | m3 | Meter interval or billing period with work/occupancy logs | Same cohort with invoice reconciliation | Served facilities and treatment interface | per declared reference flow | Calibration, sewer route, flow-balance reconciliation and justified occupancy proxy |
| `cp_cleaning` | `run_chamber` | Surface detergent | Work order and stock issue | zone, formulation, supplied concentration, issue and returned quantity, cleaning schedule | Quantify actual product consumed and reconcile shared stock to dosed work orders. | kg | Each order or stock cycle | Setup and restoration for included service and related readiness | Chamber and allocated support spaces | per declared reference flow | Product data sheet and dosage or stock records |
| `cp_refrigerant` | `run_chamber` | Recharge and direct refrigerant release | Circuit inventory and technician log | circuit ID, species, installed/opening and closing charges, installed transfers, recharge, recovered mass, retirement and served locations | Reconcile each species across the same circuit and period. Document separately new asset charge and recovered material routed to treatment. | kg | Each intervention and inventory close | Same asset period as allocations | Controlled refrigeration circuit and beneficiaries | per declared reference flow | Equipment identity, technician readings and recovery records |
| `cp_logistics` | `run_chamber` | In-scope passenger transport | Provider contracts and actual journeys | purpose, link to event, carrier, mode, occupancy, route length, passenger or load amount | Verify ordered event-specific actual trips, convert passenger journeys to passenger-kilometres, and add separate activity rows for other verified transport modes or freight. | pkm | Each actual trip | Same handoff-linked cohort | Ordered supporting activities and observed routes | per declared reference flow | Route evidence and exclusion of attendance and commuting |
| `cp_docket_waste` | `prepare_sitting` | Docket paper discard | Weigh ticket and security destruction statement | origin, paper grade, disposal mass, destruction where applicable, receiving treatment | Segregate and weigh printed office paper at transfer, log actual treatment and reconcile the completed cohort. | kg | At transfer | Same cohort and documented handling lag | Preparation site and receiving contractor | per declared reference flow | Weigh ticket, contractor record and event or print job trace |
| `cp_waste` | `run_chamber` | Operating solid waste | Scale slips and treatment manifests | origin process, bin destination, waste type, net mass, transport and facility, actual route | Deduct tare, log route per stream, and link chamber bins to attributable quantities. If collection is shared use composition checks and causal measured drivers. | kg | Each transfer and monthly closure | Same cohort and documented handling lag | Chamber facilities and treatment interface | per declared reference flow | Weigh tickets, contractor records and date/route reconciliation |
| `cp_stack` | `run_chamber` | Individual controlled combustion emissions | Stack monitoring or site-specific calculation | species, plant, kg or factor, factor basis, fuel quantity, heating value convention, effective period and compartment | Assign stack records to correlated fuel and plant pool, or multiply measured attributable fuel by the matched physical emission factor. Keep factors traceable and report fossil and biogenic species independently where applicable. | kg | Each monitoring or fuel interval; factor on change | Matched fuel period and duty range | Controlled combustion and air compartment | per declared reference flow | Measurement checks, factor citation and version, duplicate check against fuel background |
| `cp_record_energy` | `issue_record` | Record production power | Device or circuit meters, render and job logs | meter IDs, work durations, processing and storage scope, peak and idle power, usage and cooling, official handoff cut-off | Assign measured capture, editing and staging load to accepted record chain, including retries. Calibrate time-weighted proxy where needed. Reconcile excluded external hosting and chamber imports. | kWh | Meter interval and every record job | From capture through official handoff | Local recording, editing and hosting interfaces | per declared reference flow | Meter calibration, log and platform reconciliation |
| `cp_hosting` | `issue_record` | Outsourced staging | Work order, supplier activity and bounded inventory | job and service ID, site, compute load, storage and time, study period, cooling and equipment coverage, cut-off and overlap | Link the attributable service amount to physical activities and the supplied inventory. If boundaries cannot be verified, carry an explicit material coverage gap. | item, CPU-h, GB-h | Each contracted record job | Actual attributable staging through official handoff | Supplier site and customer delivery point | per declared reference flow | Contract and matched activity, power and capital coverage |
| `cp_assets` | `supply_capital` | Capital life-cycle share | Asset register, procurement bills and life-cycle inventory | asset ID, subsystem boundary, construction, commissioning, replacement, maintenance and retirement route, useful life, observed and planned use and capacity, idle, geography | Reconcile disjoint component ledgers over entire expected life. Use procurement inventory, verified supplier or engineering estimate. Separate related pools by capacity-hours or validated use driver, also for rented equipment. | item, m2-h or device-h | At asset installation, refurbishment, retirement and annual review | Lifetime with a reconciled current service cohort | Owned, hired and supplier asset interface | per declared reference flow | Dates, asset inventory, coverage mapping, full-life use ledger and lifetime sensitivity |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_sitting` | all inventory rows | Choose a chamber, eligible service stratum and covered cohort. Count N unique completed sittings under cp_register, each linked to its verified official record handoff under `sb_handoff`. For each exchange pool, let A be the period total assigned solely to the N eligible sittings after matching direct, shared and readiness components. Inventory amount = A divided by N in the exchange's physical unit per sitting. Use the same completed cohort for numerator and denominator, even if related resource use spans a period boundary. For the linked reference output report 1 item. | cp_register, matched physical totals, allocation shares | Quantity per sitting | `ca-commons-sitting-362`, `eu-jrc-ilcd-2010` |
| `split_pool` | Shared utility, record and support pools | Remaining pool = parent amount minus sum of matched direct quantities. Allocate the remainder as remaining pool times beneficiary driver divided by the total driver over all uses in that same pool. Add the sitting stratum's direct share only once. Report idle/fallback separately, and verify all direct, allocated and documented outside quantities sum to the parent. A driver denominator must be strictly positive and fit the purpose. | parent, matched child amounts, beneficiary drivers, calibrated intervals | Attributed physical amount | `eu-jrc-ilcd-2010`, `uk-commons-accounts-2025` |
| `allocate_asset` | capital_structure, capital_air_handler, capital_console, capital_record_server | For each asset component, denominator L is the full-life driver across prior, current and forecast beneficiaries plus explicit unassigned share in the same units. Assign B, the current eligible cohort driver, over L and apply that share to the full life-cycle inventory of one asset component. Divide the cohort share by N under normalize_sitting. Check that all lifetime share numerators sum to L. Reconcile each component and replacement separately. Forecast consistent future activity and compare alternative supported lives and utilization. | cp_assets, lifetime and current cohort drivers, cp_register | Life-cycle component amount per sitting | `eu-jrc-ilcd-2010`, `uk-commons-accounts-2025` |
| `compute_refrigerant` | r134a_air | Direct release is opening in-service charge plus incoming charge minus closing in-service charge, recovered material and documented non-emission transfers. Use only installed-system records within the same period and include removal or installation transitions consistently with capital records. Allocate by a justified cooling-system driver for the reporting cohort before dividing by completed sittings. | cp_refrigerant, charge and recovery logs, cooling allocation | kg R-134a to air per sitting | `uk-commons-accounts-2025`, `eu-jrc-ilcd-2010` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_register` | Count and function | Support each output with the official chamber register, applicable standing procedure and documented handoff under `sb_handoff`. Declare gaps, include qualifying short sittings, and separate hybrid meetings by eligibility. | Register, standing procedure, handoff record and event linkage |
| `dq_period` | Readiness, inventory and normalization | Cover a representative operating period including sitting and non-sitting conditions and seasonal heating and cooling if a representative average is requested. State the sampling frame and separate strata when needed, use observed stratum counts for weighted aggregation, and retain accounting windows, receipt timing and scope. | Service calendar, energy and operations coverage, period ledger, sensitivity calculation |
| `dq_gap` | Missing and conditional quantities | Use zero only for evidenced measured zero or evidenced absence. Flag missing measurements, unsupported upstream identities or proxies, unresolved residuals and capital scenarios. There is no cross-site event resource default. If all or part of a material exchange lacks evidence, disclose the gap and report partial coverage. | Bill reconciliation, absence basis, scenario evidence, proxy uncertainty and gap register |

## 9. Validation Rules

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| `val_count` | Reference output and denominator | Reject zero or missing completed count, ambiguous chamber and date/time zone, unverified official record handoff under `sb_handoff`, duplicate sittings, unlinked resource periods and hybrid or other out-of-scope outputs. Detect an unresolved shared record spanning facilities before counting it. Distinguish custody of the written record from downstream distribution. | `ca-commons-sitting-362` |
| `val_closure` | Utilities, operations and allocation | Reject material mismatches between child and parent, negative residuals or flows presented as valid without investigated correction, time-zone or meter overlap, a missing driver with a material shared pool, and allocation driven by total parliamentary budgets or annual estate totals divided solely by chamber sittings. Reconcile occupied, reserved and idle conditions across all beneficiaries, direct quantities and documented exclusions. | `uk-commons-accounts-2025`, `eu-jrc-ilcd-2010` |
| `val_asset` | Whole-life status | Reject a claim of complete lifecycle inventory if material components or supplier stages, expected life and utilization evidence, retirement or replacement boundary, or lifetime share reconciliation is absent. Reject non-finite, negative or above-one shares and a material overlap with other assets, supplier inventories or waste processing. Maintain a documented tolerance grounded in recorded uncertainty without leaving a material residual. | `uk-commons-accounts-2025`, `eu-jrc-ilcd-2010` |
| `val_flows` | Physical flow and treatment | Reject corporate impact totals as physical exchanges and unreconciled energy, water or refrigerant balances. Check the heating basis, electrical delivery geography, gas stack species, water intake and wastewater route, mass and treatment of individual waste streams, and the traceable supplier and treatment boundaries. Require disjoint sources for controlled emissions and background factors. | `uk-commons-accounts-2025`, `eu-jrc-ilcd-2010` |
| `val_comparison` | Comparative use | Compare only declared equivalent administrative functions, record scope, operating mode, chamber venue, duration and occupancy strata, utility seasonality and ancillary services, boundary and capital coverage. Document remaining differences and their influence. The inventory cannot establish comparative performance of policies, elected members or legislative outcomes. | `ca-commons-sitting-362`, `uk-commons-accounts-2025` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Legislative administration service accounting, facility operation scenarios, and procurement or redesign of comparable chamber service configurations |
| allowed_use | Use the one-sitting attribution within the declared chamber and operational strata, keeping qualified partial inventories explicit |
| excluded_use | Whole parliamentary-estate or national government footprint, political outcome appraisal, policy effects, independent broadcast, separate committees, and extrapolation to remote or hybrid operation |
| required_metadata | Declared reference, identifiers, regime and cohort, process boundaries, facility and supplier interfaces, inventories and period, measurement and allocations, treatment and capital lifespan evidence |
| required_quality_disclosure | Reconciliation and exclusions, disabled or missing flows, supplier stages, quality and uncertainty of proxy meters and capital life and utilization, positive count and comparable service limitations |
| update_trigger | New venue or plant service, changes in sitting mode, required official record, handoff procedure or publishing interfaces, energy supplier, shared capacity, outsourced scope or relevant equipment changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `unsd-cpc3-2025` | official_guidance | UN Statistics Division, CPC Ver. 3.0 Explanatory Notes, 30 June 2025, pp. 489–490, subclass 91111 and neighbours. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification of the delivered administrative service and sibling boundaries |
| `ca-commons-sitting-362` | literature | House of Commons of Canada, Journals No. 362, 42nd Parliament, 1st Session, 30 November 2018, opening proceedings and Adjournment. https://www.ourcommons.ca/documentviewer/en/42-1/house/sitting-362/journals | Observed plenary, Clerk and acting presiding officer, tabled business and adjournment, and existence of an official record. No first-publication time or facilities data. |
| `uk-commons-accounts-2025` | literature | UK House of Commons Administration Annual Report and Accounts 2024–25, HC 1190, pp. 39–46 and 63–64. https://www.parliament.uk/globalassets/documents/commons-expenditure/admin-annual-accounts/administration_annual_report_and_accounts_2024-25_a.pdf | Chamber support roles and estate-wide environmental observations. These provide no per-sitting quantities or default treatments. |
| `eu-jrc-ilcd-2010` | handbook | European Commission JRC, ILCD Handbook, General Guide for Life Cycle Assessment, first edition 2010, §§7.9.2–7.9.3. https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf | Subdivision then causally justified allocation. Specific chamber drivers and lifetime ledgers are PCR rules. |
| epa-ghg-hub-2024 | method_factor | [U.S. EPA Emission Factors for Greenhouse Gas Inventories, 5 June 2024](https://www.epa.gov/system/files/documents/2024-02/ghg-emission-factors-hub-2024.pdf) | Table 1 illustrates stationary-combustion gas-specific factors and their fuel or higher-heating-value basis. Select a factor for the actual jurisdiction, fuel blend, equipment and period. Report fossil CO₂ by mass and retain the underlying source and conversions. |
| `ipcc-energy-2006` | method_factor | IPCC 2006 Guidelines for National Greenhouse Gas Inventories, Volume 2 Energy, Tables 2.4 and 3.2.1. [Preserved full-volume copy](https://beta.ghg.inergy.vn/upload/others/2025/03/27/Vol%202%20-%20IPCC%202006%20-%20Energy%20-%20B%E1%BA%A3n%20%C4%91%E1%BA%A7y%20%C4%91%E1%BB%A7-ed024a64-eec2-4c39-a541-15fe744889cd.pdf) | Published Tier 1 factor uncertainties for applicable fuel classes on a net calorific basis. The factor intervals are per unit of fuel energy. |
