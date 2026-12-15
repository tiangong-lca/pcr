---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-health-care
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Public regulatory inspection of a hospital emergency department

## 1. Scope and Applicability

This PCR covers an authorized public health-care regulator's on-site inspection of one hospital location's urgent and emergency care service through the first authorized publication of its completed inspection findings. The service starts at case-specific scoping and evidence preparation after the regulator opens the case. It covers evidence requests, site visits to observe the service and premises, interviews and review of existing institutional records, off-site evaluation, internal report checks, the prepublication factual-accuracy process, and first official issue. Include necessary revisit, clarification or rework that belongs to the same case. The reference product is completed public oversight of the emergency department under a declared inspection scope.

The Care Quality Commission's 2024 Royal Stoke University Hospital urgent and emergency services assessment LAP-01374 illustrates the boundary. The regulator reports an initial visit and a follow-up visit within the same inspection, conversations with staff and service users, and review of existing records before its findings were published. This case illustrates occurrence and stages. Local assessment protocols, service coverage and regulatory outcomes vary. Apply this PCR only when an equivalent public inspection route and completed report can be traced.

Exclude patient care, ambulance operations, tests or sampling undertaken as separately commissioned laboratory services, and provider work that would have occurred without the inspection. Exclude ongoing provider quality administration, private accreditation, drug or device research, maternity or sickness benefit administration, unrelated hospital departments, desk-only assessments, regulator-wide policy, subsequent remediation, post-publication appeals and enforcement. When administrative inspection refers to a test result, include inspection-specific retrieval and evaluation of the result in scope and link any different service separately.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-health-care |
| classification_refs | CPC 3.0 91122 Public administrative services related to health care (narrower scope) |
| covered_products | On-site public regulatory oversight of one hospital location's urgent and emergency care department through first official completed findings |
| excluded_products | Clinical care, laboratory analysis, hospital internal audit, private certification, insurance and social security benefits, drug research and later enforcement |
| representative_product | A completed hospital emergency department inspection resulting in a first authorized service-level report |
| production_route | Assigned case, regulator evidence request, on-site inspection, off-site evaluation, provider factual-accuracy phase, and authorized report publication |
| market_state | Completed statutory non-market oversight service |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the public authority's documented on-site inspection of a hospital emergency department and issue its first authorized completed findings |
| How much | One independently scoped and completed inspection case for one emergency department at one hospital location |
| How well | Complete the declared evidence and site scope, accountable regulatory review, applicable prepublication factual-accuracy handling, and verifiable publication of the case findings |
| How long or cycle | From documented case opening and first case-specific work through first official publication. Declare the preparation interval, visit dates, time on site, factual-accuracy window, approved publication date and any interruption. |
| reference_flow_link | `inspection_case` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed public regulatory inspection of a hospital emergency department |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | public authority and jurisdiction; in-scope location and emergency department service boundary; trigger and inspection framework version; declared assessment questions and evidence coverage; site visits and case-specific staff or specialist hours; case milestones for opening and factual-accuracy status and first final publication; allocation and reporting period; administrative support and supplier coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| inspect_count | reference product | Number of completed inspection cases | item | Count one unique commissioned case for the documented department and location at first authorization and publication. Visits, shifts, evidence categories, findings, ratings, separate web pages, draft rounds, reissued copies and hospital summaries add no outputs. |
| normalize_physical | all physical exchanges | Exchange-specific physical quantity | row unit | Log material and utility quantities, passenger distance, metered device use and asset quantities in the native physical unit with a documented conversion. Normalize the attributed amounts per reference flow. Work hours and bytes are measured allocation drivers, not environmental results or substitute reference outputs. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Public inspection authority identifies a named hospital location, emergency department boundary, case and trigger, and authorizes its first case-specific preparation. |
| starting_condition_role | Separates case-specific oversight from prior routine surveillance, clinical record production and policy work |
| product_classification_scope | Inspection of health-care services by an authorized public administrative body under CPC 3.0 subclass 91122 |
| recursive_input_rule | For subcontracted specialist evidence review, translation, travel or digital report production, bind one verified supplier inventory to the case, or inventory its physical inputs separately. Where another public inspection report is reused, attribute only retrieval and use unless an explicitly shared source activity is being allocated. |
| upstream_dataset_requirement | Link traceable travel, site and office energy, consumables, contracted computing and equipment and facility life-cycle datasets. Match technology, geography, time, treatment route and supplier coverage. |
| disclosure | Disclose assessment and clinical boundary, visit evidence, authorization and publication chain, host facility support, remote administration, all suppliers, official travel, and included capital life phases and allocation drivers. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| case_cycle | regulatory scope | Attribute planning, evidence retrieval, visit preparation and official travel, inspections and associated meetings, synthesis, formal factual-accuracy handling and first report issue to the case. Include each revisit before publication under the same case when the scope and findings are unchanged in identity. Separate later reinspection, enforcement, new case authorization, appeal and correction after first official issue. | cqc-evidence, cqc-reporting, cqc-accuracy, cqc-royal-stoke-2024 |
| clinical_separation | inspected provider | Include additional record extraction, escort, working space, interview or call time and fact-checking resources caused by this inspection where attributable. Clinical care activities and routine resource use continue as a separate system even when observed. Meter or subdivide inspected-site administrative loads. For shared spaces with documented attributable resource use, reassign only the relevant share and record any overlap with a clinical background dataset. Do not allocate treatment burdens based on beds or patients inspected. | cqc-evidence, eu-pef-2021 |
| resource_coverage | regulator, host and contracted support | Include journey legs and attributable overnight stays, utility consumption and required protective supplies for case activity, attributable shared office and secure evidence/review systems, printing if used, and device, facility and equipment life-cycle shares. Include treatment of actual case-generated wastes. Use the same scope and exact acquisition-through-issue window for regulator and supplier inventories, with retirement allocated over documented asset lives. | cqc-sustainability-2025, eu-pef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare | Regulatory scoping and evidence preparation | required | Each commissioned inspection case | Establish scope, plan visits, assign reviewer work, gather existing evidence and schedule hospital contacts | Case-assigned evidence and support work, printing and venue use |
| visit | Emergency-department visit and case travel | required | At least one in-person visit under the commissioned case | Record premises observation, interviews and access to records, including necessary officially delegated staff journeys and site-specific support | Visit events, mode-specific transport and occupied or metered visit resources |
| decide | Evaluation, factual accuracy and publication | required | Case has completed findings and is officially issued | Reconcile evidence, prepare draft, review for quality, process case-linked provider corrections, authorize and first publish | First completed authorized report for one case |
| system | Office, evidence and digital delivery resources | required | Case-dependent utilities and relevant shared supporting operations | Attribute regulator, hospital administrative support, home-office where evidenced, evidence-hosting and publication loads | Measured and allocated resource loads per reference flow |
| assets | Case equipment and facility life cycle | required | Material assets are deployed, shared or contracted to provide administration | Attribute external and owned device, furniture, equipment and facility life cycle without duplicating vendor stages | In-scope asset partition with full-life denominator |

The first three processes carry workflow records. Physical exchanges such as common metered utilities, endpoint devices, digital services and related treatment are assigned within the process map once. Each inventory card identifies a distinct exchange. Add actual site, fuel, water, materials, each refrigerant constituent, transportation mode, or waste and direct emission as separate precise exchanges when present. Verify the actual fuel basis, waste class, environmental compartment, handling and treatment route. Any product supplies required to enter the premises belong to the case only if actually consumed or allocated. Segregate case waste according to actual custody and contamination classification. An inspector's presence in a clinical area does not turn all case materials into clinical waste.

### Process: Regulatory scoping and evidence preparation (`prepare`)

#### Inputs

##### Product flows

###### Uncoated office printing paper (`office_paper`)

Where the case requires paper evidence worksheets or printing, capture weighed mass or case print records and validated sheet mass. Exclude pre-existing clinical files. Use the specified at-plant product for compatible uncoated copy stock and record delivery only for stages outside that product boundary. Identify other stock separately by its grade.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_case`
- Sources: `cqc-sustainability-2025`

###### Black printer toner (`printer_toner`)

For case-attributable printing with this toner, use measured consumption or a documented printer-level cartridge use share. Treat hardware and housing separately where not included in a vendor profile.

- Selected flow: Black printer toner
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_case`
- Sources: `cqc-sustainability-2025`

### Process: Emergency-department visit and case travel (`visit`)

#### Inputs

##### Product flows

###### Passenger transport by electric train (`rail_passenger`)

Use the actual powered rail mode, covered travellers and distance of directly assigned or allocated legs. Use a different rail exchange for other traction.

- Selected flow: Passenger transport by electric train
- Flow property / unit: Passenger transport / passenger-km
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `cqc-sustainability-2025`

###### Passenger transport by petrol passenger car (`car_passenger`)

If petrol-car travel is represented as a passenger service, apply observed leg kilometres × attributed passengers. Exclude the same journey from any direct vehicle inventory.

- Selected flow: Passenger transport by petrol passenger car
- Flow property / unit: Passenger transport / passenger-km
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `cqc-sustainability-2025`

###### Hotel room accommodation (`hotel_stay`)

If a case-specific journey requires overnight lodging, allocate actual rooms and nights. Use one supplier profile including its declared energy and utility scope.

- Selected flow: Hotel room accommodation
- Flow property / unit: Accommodation / room-night
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `eu-pef-2021`

###### Disposable nitrile glove (`disposable_glove`)

Where a site access requirement results in direct use, count actual individually issued and used nitrile gloves. Convert package issuance to individual units using the logged package size.

- Selected flow: Disposable nitrile glove
- Flow property / unit: Count / item
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `eu-pef-2021`

###### Disposable polypropylene face mask (`disposable_mask`)

If this mask is actually used by inspection personnel in the scope, use verified counts from the visit. Identify alternative safety supply configurations individually.

- Selected flow: Disposable polypropylene face mask
- Flow property / unit: Count / item
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `eu-pef-2021`

#### Outputs

##### Waste flows

###### Discarded nitrile glove (`used_nitrile_glove`)

If discarded in scope, document the actual waste classification and receiving treatment, and use weighed mass or verified item mass. Do not apply a single route to differing contamination classes.

- Selected flow: Discarded nitrile glove
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `eu-pef-2021`
- Range: Provisional glove mass conversion screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.002
  - Upper: 0.012
  - Unit: kg/item
  - Basis: Per single discarded standard disposable nitrile examination glove, after removing any container tare. Provisional 2–12 g dry mass per glove covers lightweight through thicker examination stock. Use measured discarded mass if wet or contaminated and record the actual permitted route.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Discarded polypropylene face mask (`used_polypropylene_mask`)

Where this flow is generated, use the actual mass and verified receiving route for case waste. Distinguish site bulk waste from inspection-attributed additions.

- Selected flow: Discarded polypropylene face mask
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `eu-pef-2021`
- Range: Provisional mask mass conversion screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.002
  - Upper: 0.006
  - Unit: kg/item
  - Basis: Per single dry discarded flat polypropylene procedure mask. The assumed range is 2–6 g for a light disposable pleated mask. Measure the actual discard for different masks, moisture or soiling and retain the verified waste route.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


### Process: Evaluation, factual accuracy and publication (`decide`)

#### Outputs

##### Product flows

###### Completed public regulatory inspection of a hospital emergency department (`inspection_case`)

The case findings have undergone their required fact and approval controls and the regulator has released the first authorized case findings for the declared department.

- Selected flow: Completed public regulatory inspection of a hospital emergency department
- Flow property / unit: Count / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_publish`
- Sources: `cqc-reporting`

### Process: Office, evidence and digital delivery resources (`system`)

#### Inputs

##### Product flows

###### Grid electricity (`regulator_grid`)

Use regulator work-place energy associated with case scoping, evidence review, digital report drafting and approval. Exclude separately metered network hosting and host hospital electricity.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_system`
- Sources: `cqc-sustainability-2025`
- Range: Provisional endpoint-mode energy screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: .015
  - Upper: .15
  - Unit: kWh/h
  - Basis: Per active device-hour for one regulator notebook or desktop plus at most one display. The screen assumes 15–150 W for the endpoint in scoping, review and drafting. Multiply by observed hours of each device and replace with matched plug measurements or calibrated mode readings. Treat room HVAC, charging counted at another meter and standby separately.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Grid electricity (`host_grid`)

Meter or allocate the electricity in rooms and equipment used specifically for the visit, record retrieval and response. Maintain the share separately from clinical operation and regulator offices.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_system`
- Sources: `eu-pef-2021`

###### Purchased district heat (`site_heat`)

If relevant to the attributable offices or site support spaces, assign the metered purchased heat by defensible heat load and period. Avoid overlap with electricity heating and landlord profiles.

- Selected flow: Purchased district heat
- Flow property / unit: Energy / kWh
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_system`
- Sources: `eu-pef-2021`

###### Natural gas (`site_gas`)

If natural gas is burned onsite to serve attributable rooms, assign only the appropriate metered fuel share on the documented calorific basis. Inventory the direct emissions by constituent.

- Selected flow: Natural gas
- Flow property / unit: Energy / kWh
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_system`
- Sources: `eu-pef-2021`

###### Potable mains water (`office_water`)

Separate the attributable regulator/host administrative water from care activity and other occupancies using meter or physical-use evidence. Include the occupied site and office intervals.

- Selected flow: Potable mains water
- Flow property / unit: Volume / m³
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_system`
- Sources: `eu-pef-2021`
- Range: Provisional sanitary fixture water screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.0045
  - Upper: 0.012
  - Unit: m³/visit
  - Basis: Per sanitation visit using one flush and one handwash at conventional plumbed fixtures in the matched administrative spaces outside clinical operations. For screening, assume 4–9 L per flush plus 0.5–3 L of basin draw. Multiply by recorded attributable fixture uses and sum separate cleaning and drinking water. Use measured fixture volumes in preference to this provisional range.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Managed digital evidence storage service (`evidence_storage`)

Where separately outsourced, use measured case-attributable storage volume over time from the supplier, with powered redundancy and covered hosting utilities and assets declared. Keep storage after first issue outside this operational row.

- Selected flow: Managed digital evidence storage service
- Flow property / unit: Data capacity × time / GB-hours
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_system`
- Sources: `cqc-sustainability-2025`

###### Managed packet data transmission (`packet_transport`)

If a separate provider service is used, measure the allocated case transfer volume in identified network segments from retrieval to publication. Include provider scope only once where bundled with hosting.

- Selected flow: Managed packet data transmission
- Flow property / unit: Data quantity / GB
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_system`
- Sources: `cqc-sustainability-2025`

#### Outputs

##### Waste flows

###### Discarded office printing paper (`discarded_office_paper`)

Track nonclinical case paper actually sent to treatment during the boundary. Record the actual permitted route, including confidential destruction when documented. Exclude legal archives and records merely transferred.

- Selected flow: Discarded office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_system`
- Sources: `cqc-sustainability-2025`
- Range: Provisional sheet-mass conversion screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: Per counted dry A4 uncoated office sheet (whole-sheet equivalent for documented offcuts). The provisional grade span is 70–100 g/m² over 0.210 × 0.297 m, yielding 4.36–6.24 g per sheet after outward rounding. Quantify other formats, retained outputs and tare separately and prefer net weighed mass or actual paper specification.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Sanitary wastewater sent to municipal treatment (`administrative_wastewater`)

Use actual allocated discharge volume to municipal treatment based on metering or a documented water balance. Distinguish hospital laboratory and clinical effluents.

- Selected flow: Sanitary wastewater sent to municipal treatment
- Flow property / unit: Volume / m³
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_system`
- Sources: `eu-pef-2021`
- Range: Single-outlet measured water balance QA
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m³/m³
  - Basis: Actual sewer outflow for inspection-attributed administrative discharge boundary excluding all clinical systems divided by verified positive total liquid inflow plus measured net depletion of liquid storage, all on matched site, time and allocation scopes. Include every water source and carrier liquid. Track other exits and uncertainty. With no complete balance, use the actual discharge record and omit the ratio.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`


##### Elementary flows

###### Fossil carbon dioxide to air (`gas_co2`)

Where attributable natural gas is burned onsite, use measured stack mass or calculate from fuel use and a verified fuel-specific factor. Use the listed exchange for emissions to air when the inventory supports no finer receiving compartment. Where the actual release environment supports a finer air compartment, use the corresponding verified fossil CO₂ exchange. Reconcile the other material combustion species to the complete combustion inventory.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_system`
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


###### Fossil methane to air (`gas_ch4`)

When onsite natural gas combustion is attributable to the case, measure or derive methane from actual fuel and a suitable equipment-specific factor. Use this fossil methane exchange for the portion attributable to verified fossil fuel. For blended fuels, verify and separately account for non-fossil methane using the applicable factor and flow. Use the specified exchange only for a direct release to non-long-term air when no finer receiving compartment is supported. Select the corresponding verified exchange when the release can be assigned to a finer compartment.

- Selected flow: methane (fossil) `08a91e70-3ddc-11dd-9610-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_system`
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


###### Nitrous oxide to air (`gas_n2o`)

Use actual fuel and a versioned, applicable equipment factor or direct measurement of the attributed combustion nitrous oxide. Use the specified exchange only for a direct release to non-long-term air when no finer receiving compartment is supported. Select the corresponding verified exchange when the release can be assigned to a finer compartment.

- Selected flow: nitrous oxide `08a91e70-3ddc-11dd-94c3-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_system`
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


### Process: Case equipment and facility life cycle (`assets`)

#### Inputs

##### Product flows

###### Regulatory staff notebook computer (`work_laptop`)

Allocate the equipment's documented life to all case and other work-device hours. Separate electricity and refurbishment already present in other profiles.

- Selected flow: Regulatory staff notebook computer
- Flow property / unit: Count / item
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `cqc-sustainability-2025`

###### Regulatory staff smartphone (`case_smartphone`)

If used for case evidence capture or essential case communications, allocate physical lifetime share via observed or verified reserve-time use. Keep private activity separate.

- Selected flow: Regulatory staff smartphone
- Flow property / unit: Count / item
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `cqc-sustainability-2025`

###### Office document scanner (`document_scanner`)

If allocated separately for preparing existing records, use asset deployment hours and avoid overlap with a multifunction device or outsourcing profile.

- Selected flow: Office document scanner
- Flow property / unit: Count / item
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `cqc-sustainability-2025`

###### Constructed administrative office floor area (`office_building`)

Use occupied or assigned area-hours over documented building life for regulatory workspace or hospital administrative support. Exclude the care-provision estate unless a documented share of the same room is assigned to this administrative use with an overlap adjustment.

- Selected flow: Constructed administrative office floor area
- Flow property / unit: Area / m²
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `eu-pef-2021`

#### Outputs

##### Waste flows

###### Discarded notebook computer (`discarded_notebook`)

Where the verified retirement route is separate from the equipment profile, use waste receipt and device mass with the same lifetime case share. Devices returned for reuse are tracked in a separate physical stock ledger.

- Selected flow: Discarded notebook computer
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow from the collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `cqc-sustainability-2025`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| reported_service | case outcome | Publish a single reference product for the traced case. Rated or unrated findings, interim feedback and visits are evidence of work. A location-level summary produced from the same case is not a distinct inspection. Include attributable case-linked unsuccessful visit attempts and prepublication rework. When a case is canceled, trace preparation carried into a successor to that successor and reconcile any remaining no-output work separately. | cqc-royal-stoke-2024, cqc-reporting |
| trip_share | inspector and specialist travel | Use direct assignment for case-specific trips and accommodation. For a tour serving multiple locations or programmes record the visited case and each travel leg, vehicle or fare mode, passenger-distance, schedule and destination. Subdivide attributable detours and destination-specific legs first. Allocate shared journey legs to the actual case duties they serve, using the passenger-distance attributable to each case or documented participant duty-hours across destinations for an indivisible shared leg. Reconcile all passengers, legs, empty movements where scoped and overlapping supplied services. Exclude private segments and ordinary commuting outside case assignment. | cqc-sustainability-2025, eu-pef-2021 |
| premises_and_digital | utilities, work and secure evidence systems | Use direct meter or work trace first. For residuals use synchronized conditioned area-hours, testable workspace demand and equipment runtime, or logged activity for each occupied office and hospital zone. Separate clinical use, landlords and unrelated office work. Assign secure evidence viewing, transfer and hosting by measured workload units such as transfer bytes or storage-hours where physically explanatory. Assign compute or reserve loads on resource-time and include shared idle where causally required. Show separately case working time and periods of mere case elapsed time. | cqc-sustainability-2025, eu-pef-2021 |
| embodied_life | capital and shared infrastructure | Attribute the relevant manufacture, maintenance and retirement or construction share over the complete documented service life of each asset or cohort. Use a physical driver such as work-device-hours, reserved compute-capacity-hours or applicable building area-hours with the same scope in numerator and denominator. Reconcile prior use, current case use, other services, other periods, future use and idle reserve beneficiaries or named residuals. Justify the service life and future activity, and disclose sensitivity. Keep operations and separately assigned replacements, rentals and waste treatment out of bundled asset stages. | cqc-sustainability-2025, eu-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | prepare | Scope and case activity | authority workflow ledger and activity records | coded case and location, planned coverage, trigger, framework, assigned specialists, record request, approved visit and resulting evidence tasks, work hours, cancellation and rework state, printed sheets by exact stock format, sample mass or verified area and basis weight, toner mass change and printer job share where used | Link case authorization to assignments, case-specific print jobs and hospital records-handling support without exporting clinical content. Verify paper mass from the exact stock and toner from a measured stock change or justified printer activity share. Separate actual work from elapsed time. | cases, staff-hours, printed sheets and kg | On activation and each recorded case activity | Authorization to first final publication, with attributable predecessor transfer | Regulator and host institution's case administration with documented vendors | per reference flow | Role, date and location reconciliations, predecessor and case scope decisions |
| cp_travel | visit | Mode-specific travel and duty lodging | departmental trip logs and supplier records | case key, assigned team, trip date and leg, start and end, actual mode and vehicle or service type, recorded km, participants, accommodation service, duties served | Reconcile trip and booking records with observed visits. Retain round-trip and shared-leg evidence without duplicate travel charges. Distinguish passenger-km, rooms and any travel ancillary inventory. | passenger-km, room-night and vehicle or fuel unit | Every visit or case journey | Case-specific preparation, field assessment and pre-issue revisit | Regulator, accompanied assigned persons and vendors serving the health-care site | per reference flow | Reconciled traveller and trip totals, verified mode, duty share and vendor boundaries |
| cp_site | visit | Inspection supplies, support and case waste | issue logs, host support logs, room and waste records | relevant activity, consumed item and quantity, packaging, occupied zone, attributable time, documented cleaning or sanitation resources, waste type and reason, actual custody and treatment | Record resources actually charged, used or caused by the visit. Clinical materials and existing records are separate. Link the occupancy or utility share to measured zones and time. Weigh or document actual issued and disposed supplies when applicable. | item, kg, m³ and area-hours | Per visit, support event or waste handoff | Same activity and site interval as cp_case | Regulatory meeting and inspection resources at the hospital | per reference flow | Issue and use reconciliation, site confirmation, additional resource justification and treatment evidence |
| cp_publish | decide | Verified first completion | workflow and release records | coded case, regulator, location and scope, evidence closure, factual review status, report approval, first publication time, report coordinate, separate summary and republished copy flags | Match the authorized case to its initial official published findings. Capture factual-accuracy issues and sign-off completion as metadata and deduplicate versions and content renderings. | item | Per official issuance | Completed outputs in the reporting cohort with source case lineage | Issuing regulator and its authorized publication service | per reference flow | Approval and publication records, site/department match, count bridge across canceled, waiting and completed cases |
| cp_system | system | Case-specific/allocated energy, offices and digital resources | submeters, energy bills, device logs, private usage records, supplier activity and treatment reports | facility, room, actual occupancy, meter topology, unit and timestamp, power and utility source, monitored bytes and duration, reserved capacity, foreground supplies and waste, supplier stage scope | Reconcile site schedules and meter intervals. Require activity evidence and supplier overlap checks before assigning shared utilities, digital or building resources. Distinguish case paper consumed from archived records and separate digitization loads where incurred. | kWh, m³, kg, occupied area-hours, GB, resource-hours and exact supplier units | Per occupied interval, project ledger cycle and release | Active work and relevant common load intervals from opening to issue | Regulator/host offices, authorized remote workplace and contracted network/hosting | per reference flow | Meter tree, utility records, workload shares by all covered services and supplier stage reconciliation |
| cp_capital | assets | Equipment and building life cycle | asset ledger, supplier and facility inventory, and weighed waste transfer records | asset id and type, quantity, configuration, site, lifetime history and assumptions, capacity and time used/reserved, physical conditions, other programmes and users, maintenance, replacement and retirement, including net discarded-notebook mass, waste consignment, treatment destination and intact reuse disposition | Confirm units and full-life stages against production and treatment profiles. Draw usage or capacity from observed and justified projected activity. Reconcile all beneficiary shares and time periods. Where retirement treatment is separate from the equipment profile, record the net discarded-notebook mass transferred in kg against a dated treatment receipt and apply the same lifetime case share. Record devices returned for reuse in the separate stock ledger. | item, m², kg for separate waste transfers, device-hours or area-hours and specific capacity-hours | At deployment and equipment change with periodic review | Entire modeled lifetime with current case or cohort isolated | Regulator, host and supplier assets servicing cases | per reference flow | Physical balance, lifetime assumptions, reconciled service shares, dated notebook weighing and treatment transfer records, and boundary of vendor operational dataset |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| distinct_inspections | inspection_case | N counts distinct commissioned inspection, authorized department scope and site keys that receive first publication of the completed findings in the cohort. Link earlier visits and draft work through the same case. A consolidated report can count distinct cases only with independently authorized scope, activity and final findings for each. Retain unmatched or canceled work in a case/status ledger. | cp_case, cp_publish | N in item | cqc-royal-stoke-2024, cqc-reporting |
| allocate_trips | contracted travel and visit physical inventory | Multiply observed distance by the covered traveler count for each case-attributed leg when a passenger-km model is used. Assign indivisible shared segments using the evidenced trip rule. Group only matching modes and avoid double charge with vehicle fuel or services. Count actual rooms × attributable nights on the visit ledger, avoiding double count of accommodation energy if included in the lodging profile. | cp_travel, cp_site | Passenger-km by mode and attributable accommodation room-nights | cqc-sustainability-2025, eu-pef-2021 |
| attribute_pools | shared resources | For each measured pool P remove direct assignments D first. Allocate (P − D) using case driver divided by the sum of equivalent driver units for all covered users and times. Keep defensibly assigned reserve and idle as their own share ledger, and name any unresolved residual. For assets multiply the modeled lifetime asset inventory by case driver / total lifetime driver, documenting history, future use, losses and remaining scope. Reject materially unreconciled amounts and nonpositive driver denominators for a positive pool. | cp_case, cp_site, cp_system, cp_capital | Allocated atomic use-stage and life-cycle quantities | cqc-sustainability-2025, eu-pef-2021 |
| normalize_case | all non-reference exchanges | Sum all attributed amounts for each separate exchange and divide by positive N in the same completion cohort. Bridge directly attributed work from its recorded calendar period to the first-issue cohort, preserving carryover and subtotals. Reconcile incomplete or canceled workload separately and include precursor work only once where traceable to a completed case. Give actual values in numerator units, supported conversions and observed uncertainty. | cp_case, cp_publish, cp_travel, cp_site, cp_system, cp_capital | Quantity by exchange per reference flow | cqc-reporting, eu-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| official_case | scope and completion | Show each site, authority, assessment and statement scope, site work and separate draft and published records. Cover ancillary vendor work and report activities that share more than one case. | Controlled case register, inspection logs and report authorization and publication trail |
| evidence_control | anonymized inventory records | Use de-identified case coordinates, activity totals and authorized report citations. Keep underlying patient material, nonpublic recordings and attributably identifiable statements out of datasets. Validate through the regulator's controlled checking process. | Retained administrative evidence ledger and approved aggregated disclosure |
| full_physical_trace | suppliers, facilities and assets | Reconcile distinct meter and supplier boundaries, physical activities and lifetime asset totals. Use declared data quality and uncertainty for missing fractions with justified evaluation. A material missing or unassignable scope makes the claimed completed inventory invalid. | Case activity report, linked stock, trip, utility and supplier evidence, native conversion records and full-life allocation ledger |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| reject_boundary | reference output | Reject desk-only work, no authorized public mandate, an unrelated clinical or laboratory service, patient encounter or regulatory benefit claim counted as output, a report draft or a case with no verified first official publication. Reject a repeat visit or later rendering counted as a new case without independent authority and scope. | unsd-cpc3-2025, cqc-evidence, cqc-reporting |
| reject_alloc | activities and physical inventory | Reject N ≤ 0, mixed or unmatched case periods, unassigned material activities or relevant travel legs, overlap between provider clinical services and attributable administrative resources, absent supplier coverage, unsupported numerical conversions, or lifetime denominator or shares that cannot be reconciled to the entire asset. | cqc-sustainability-2025, eu-pef-2021 |
| reject_confidential | source and claims | Reject using patient characteristics or clinical outcome as a denominator or public validation data. Reject comparisons with different location/service scope, site requirements or resource boundaries unless the difference is quantified and explicitly modeled. Keep findings independent of whether the inspection is treated as complete. | cqc-evidence, cqc-reporting |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Provider-side and directly induced administrative inventory for one disclosed public emergency department inspection case |
| allowed_use | Link the verified administrative service once as part of a public oversight study using compatible mandate, evidence and onsite coverage |
| excluded_use | Patient care footprint, public benefits, inspection scoring or clinical quality benchmark, private accreditation, clinical laboratory tests, subsequent enforcement and archive operation |
| required_metadata | Public authority, location and scope, framework and trigger, cohort, site and factual accuracy coverage, completed issue time and mechanism, N, travel and workspace geography, boundaries for evidence systems and host support |
| required_quality_disclosure | Included/omitted work, geographic and temporal scope, material vendor coverage, asset lifetimes, meter and activity choices, uncertainty and overlap controls |
| update_trigger | Change in public inspection framework, required evidence or factual-accuracy policy, travel and venue configuration, ICT hosting, use allocation, or case definition and closing process |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 490, subclass 91122 and exclusions. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Public health-care inspection classification and social-benefit exclusion |
| cqc-evidence | official_guidance | Care Quality Commission, How we gather evidence, May 2024, On-site activity and Methods we use to gather evidence. https://www.cqc.org.uk/guidance-regulation/providers/assessment/assessing-quality-and-performance/gather-evidence | Record requests, comparison of site and off-site activity, specialist engagement and observations |
| cqc-accuracy | official_guidance | Care Quality Commission, Factual accuracy check. https://www.cqc.org.uk/guidance-regulation/providers/assessment/assessing-quality-and-performance/factual-accuracy-check | Prepublication exchange and assessment review boundary |
| cqc-reporting | official_guidance | Care Quality Commission, How we publish our findings, July 2025. https://www.cqc.org.uk/guidance-regulation/providers/assessment/assessing-quality-and-performance/how-we-publish-our-findings | Public issue following factual review, service and location reporting scope |
| cqc-royal-stoke-2024 | official_guidance | Care Quality Commission, Royal Stoke University Hospital, urgent and emergency services, LAP-01374, published 12 December 2024. https://www.cqc.org.uk/location/RJE01/reports/LAP-01374/urgent-and-emergency-services | Actual multi-visit inspection and existing evidence evaluation, not an environmental inventory |
| cqc-sustainability-2025 | official_guidance | Care Quality Commission Annual Report and Accounts 2024/25, Our Sustainability, travel, office operation, waste and ICT. https://www.cqc.org.uk/system/files?file=2026-05%2F20260521_annualreport2425.pdf | Actual environmental resource categories and supplier coverage limits, without adopting authority-wide quantities |
| eu-pef-2021 | official_guidance | European Commission Recommendation (EU) 2021/2279 corrected Annex I §§3.2.1, 4.4.3–4.4.4 and 4.5. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Functional scope, transport data, capital relevance and documented physical allocation |
| epa-ghg-hub-2024 | method_factor | [U.S. EPA Emission Factors for Greenhouse Gas Inventories, 5 June 2024](https://www.epa.gov/system/files/documents/2024-02/ghg-emission-factors-hub-2024.pdf) | Table 1 illustrates stationary-combustion gas-specific factors and their fuel or higher-heating-value basis. Select a factor for the actual jurisdiction, fuel blend, equipment and period. Report fossil CO₂ by mass and retain the underlying source and conversions. |
| `ipcc-energy-2006` | method_factor | IPCC 2006 Guidelines for National Greenhouse Gas Inventories, Volume 2 Energy, Tables 2.4 and 3.2.1. [Preserved full-volume copy](https://beta.ghg.inergy.vn/upload/others/2025/03/27/Vol%202%20-%20IPCC%202006%20-%20Energy%20-%20B%E1%BA%A3n%20%C4%91%E1%BA%A7y%20%C4%91%E1%BB%A7-ed024a64-eec2-4c39-a541-15fe744889cd.pdf) | Published Tier 1 factor uncertainties for applicable fuel classes on a net calorific basis. The factor intervals are per unit of fuel energy. |
