---
schema_version: 1
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.fishing-services-on-resources-owned-by-others
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Contract fishing service through first accepted landing of whole chilled yellowfin tuna

## 1. Scope and Applicability

This PCR covers a separately remunerated full commercial fishing-vessel operation performed under contract for a distinct verified fishing rights holder. It applies to retrospective records for one declared authorized wild-capture marine fishery targeting yellowfin tuna (Thunnus albacares), one documented conventional diesel vessel operating class and one first shore-landing gate. The operator runs the unit on the rights holder's behalf. The rights holder owns the retained target catch through the first documented acceptance of whole chilled fish by the rights holder or its authorized receiver. Compare datasets only within the declared fishery, vessel class and whole chilled state unless a study separately establishes comparability.

UNSD describes CPC 3.0 subclass 86151 as fishing-unit operation furnished for a fee or under contract. South Africa's submission in IOTC Circular 2019-32 includes an executed agreement that distinguishes the rights holder, its agent and the vessel operator. Clauses 4–8 distinguish operator control of the vessel, title to the catch, landing and catch-record oversight, and the catching fee. A fee can be settled out of proceeds that the operator receives as sales agent for the rights holder. This historical agreement establishes the distinction between roles and payments. Each dataset requires its own authorization, title, commissioning, landing and acceptance evidence.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.fishing-services-on-resources-owned-by-others |
| classification_refs | CPC 3.0 86151, Fishing services on resources owned by others, narrower. UNSD Explanatory Notes, p. 464 |
| covered_products | Contract operation of the licensed commercial vessel for a distinct fishing rights holder through the first accepted shore landing of the holder's whole chilled yellowfin tuna |
| excluded_products | Bareboat or equipment hire, stand-alone licence or quota transactions, recreational charters, independent port work or catch sorting, scientific surveys, at-sea transshipment routes, own-account catch production or sale, wholesale, retail, aquaculture operation (86152), and post-landing transport, storage and processing |
| representative_product | Completed contract fishing service measured by net accepted whole chilled yellowfin tuna at first shore landing |
| production_route | Documented contracted voyage cohort from attributable vessel preparation through vessel operation, onboard chilling and first verified shore-landing acceptance |
| market_state | Whole intact, unprocessed, chilled yellowfin tuna at first acceptance, excluding added ice or water, containers and packaging from the mass |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the contracted full vessel operation and first shore-landing handoff on behalf of the fishing rights holder |
| How much | Service corresponding to 1 kg net accepted whole chilled yellowfin tuna |
| How well | The authorized receiver records acceptance of the identified whole chilled target lot against the contract specification at first landing using a traceable net weighing record |
| How long or cycle | One closed matched cohort of contracted voyages in the declared reporting period, from attributable preparation to landing acceptance or documented disposition. Include eligible voyages with zero accepted target catch within the positive-output cohort |
| reference_flow_link | completed_fishing_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract fishing service for first accepted landing of whole chilled yellowfin tuna |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Fishery and jurisdiction, rights holder and distinct operator, authorizations valid for the voyages, fee entitlement and settlement basis, vessel operating class and voyage cohort, target species, whole chilled state and acceptance specification, authorized receiver and first landing event, calibrated net mass basis, treatment of zero accepted target catch and unmatched fates |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_mass | completed_fishing_service | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use measured net accepted whole chilled target mass at first shore landing. Separate packaging, containers and added ice or water included in the gross reading. Keep already-net readings unchanged. Nominal live-weight equivalents, reported quota weights, ocean catch estimates and fish-sale weights cannot substitute for first-landing net acceptance. |
| compatible_reporting | resources, catch and all attributable exchanges | Preserve the measured property and distinguish actual, converted and estimated values | Original units and reported units | Reconcile catch quantities only on a compatible physical-state and unit basis. Retain counts or estimated weights as such if conversion is unavailable. Convert fuel volumes only with documented fuel-specific density and temperature basis. Retain the heating-value basis used with energy-based factors. |
| cohort_normalization | all inventory rows | Apply the positive common denominator and preserve the exchange property | Exchange unit per 1 kg reference flow | Normalize cohort totals once by the total net accepted target mass of the same closed voyage cohort. Include attributable use and recorded fates of voyages with zero accepted target mass. A cohort with zero accepted target mass has no intensity per kg. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An executed contract delegates full commercial operation of the identified vessel to the operator under the named holder's documented fishing entitlement and applicable voyage authorizations. The ledger opens when attributable voyage preparation begins. |
| starting_condition_role | Verified right and commissioning condition for a vessel service. The entitlement and fee are documentary facts. Wild catch enters independently as a resource where supported. |
| product_classification_scope | Fee or contract-based vessel operation in CPC 3.0 86151 for one declared fishery and class through measured first acceptance of whole chilled yellowfin tuna at shore. |
| recursive_input_rule | Trace internal voyage activity and lot movements within the same service once. Reject prior catch, externally supplied fish or transshipped lots as denominator substitutes. Any independently supplied service inside the boundary needs its own evidenced supplier link and disjoint burdens. |
| upstream_dataset_requirement | Identify geography and supply for the actual fuel, electricity, externally supplied ice and other material inputs. Link known treatment separately and document any existing wider model links. Account for fuel supply and vessel combustion once each. |
| disclosure | Declare the authorized fishery and class, contract and role evidence, voyage cohort and first landing, kept-out stages, fuel and cold inputs, catch and waste fates, allocation and the unresolved evidence. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_eligibility | executed service | Match the executed scope, fee or itemized settlement, entitlement and authorizations valid for the voyage, vessel operator control and retained catch title to the actual records. A quota payment, licence fee, bare hire invoice, landing slip or retail receipt by itself is inadequate. | `unsd-cpc-3-0-explanatory-notes-2025`, `iotc-vessel-charter-2019-32` |
| boundary_voyages | attributable contracted voyages | Include attributable preparation, vessel fuel and auxiliary use, onboard chilling and custody through first shore landing. Keep journeys with zero accepted target catch, documented rejects, their emissions and actual fates in the same closed cohort. End the service at the verified first landing and acceptance or recorded non-acceptance disposition. Place independent port services, transport, storage, sales and further processing outside the gate. | `iotc-vessel-charter-2019-32`, `fao-cwp-catch-landings` |
| boundary_fates | target and non-target organisms | Reconcile each observed species or identified taxon, originally recorded basis, condition, retained amount and final observed disposition. Show accepted, rejected, returned, released, discarded and unresolved fractions separately without counting an intermediate movement twice. Preserve a release as an observation at the time of release. Keep subsequent survival, mortality, unobserved catch and stock effects as separate evidence gaps when unmeasured. | `fao-cwp-catch-landings` |
| boundary_direct_energy | fuel and chilling | Record measured fuel consumption and direct emissions by actual source, and distinguish shore electricity and purchased ice from generation and chilling already inside the fuel boundary. Trace destinations of pre-gate waste and evidenced discharges separately. | `ipcc-mobile-combustion-2006`, `fao-cwp-catch-landings` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| contract_fishing_voyage | Contract fishing through first verified shore landing | required | Documented authorized full vessel operation on the rights holder's behalf and one closed cohort with positive accepted whole chilled yellowfin tuna mass | One unit process with preparation, vessel duties, chilling and handoff tagged separately in the evidence ledger | completed_fishing_service |

### Process: Contract fishing through first verified shore landing (`contract_fishing_voyage`)

Keep vessel, voyage, meter, lot, acceptance and disposition identifiers in the site ledgers. Record the gear configuration and onboard chilling equipment actually used. Bind the dataset to each underlying record with a stable evidence ID and a controlled-access source location or exact document digest. Distinguish measured quantities, documented zero, estimates with a stated method, and unobserved or unresolved quantities. Split additional actual supplies, measured fuels, refrigerant losses, emitted constituents, waste treatments and non-target resource exchanges into individually evidenced flows. Record incidental species and observations separately even when no defensible native flow or compatible measured mass is available. The sources establish no transferable consumption, catch, loss, discard or emission ranges for this service.

#### Inputs

##### Product flows

###### Marine gas oil (`marine_gas_oil_in`)

Use only for the fuel identified as marine gas oil in issue and supplier records. Reconcile actual burn and attributable noncombustion losses separately for propulsion and auxiliary duties, using metered use or verified bunkering and stock balances. Show other actual fuel grades individually.

- Selected flow: Marine gas oil
- Flow property / unit: Mass / kg
- Amount rule: Attributable burned fuel plus independently evidenced attributable unburned loss in kg, divided by positive net accepted target kg.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-mobile-combustion-2006`

###### Shore-supplied grid electricity (`shore_electricity_in`)

Include only measured electricity imported from the shore grid and attributed to the cohort before first acceptance. Metered onboard generator output is an internal use record of fuel, while non-grid supply needs its own actual supply identity.

- Selected flow: Shore-supplied grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-mobile-combustion-2006`

###### Externally supplied freshwater ice (`purchased_freshwater_ice_in`)

Include separately issued freshwater ice of verified external origin, across matching opening and closing stocks where applicable. Record onboard ice as an internal transfer and trace its actual water and energy supplies separately.

- Selected flow: Externally supplied freshwater ice
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fao-cwp-catch-landings`

###### Polyamide monofilament replacement fishing line (`nylon_monofilament_line_in`)

Record confirmed polyamide monofilament only for actual line replacement in included gear. Separate line from hooks, fittings and inventory already covered by a whole-gear link. Use an evidenced service-life share for line that remains in use across cohorts.

- Selected flow: Polyamide monofilament replacement fishing line
- Flow property / unit: Mass / kg
- Amount rule: Attributable replacement line kg divided by net accepted target kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vessel_materials`
- Sources: `fao-gear-materials`

###### Purchased frozen squid bait (`purchased_frozen_squid_bait_in`)

Use only for purchased frozen squid issued to actual included capture duty. Preserve the verified species and supplier origin for the native link, exclude external packaging, unused returns and carryover, and keep onboard-caught bait as a separate observed route.

- Selected flow: Purchased frozen squid bait
- Flow property / unit: Mass / kg
- Amount rule: Attributable net bait issued kg divided by net accepted target kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vessel_materials`
- Sources: `fao-gear-materials`; `noaa-longline-bait`

###### Marine engine lubricating oil (`marine_engine_lubricant_in`)

Use only for the actual verified lubricating oil grade committed to included engine service, with stock and unrelated uses removed. Keep separate from bunker fuel, hydraulic fluid and linked maintenance supply already counted.

- Selected flow: Marine engine lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Attributable net issued marine lubricating oil kg divided by net accepted target kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vessel_materials`
- Sources: `fao-imo-fishing-port-waste`

###### R-404A supply for onboard chilling equipment (`r404a_refrigerant_supply`)

Use for independently evidenced R-404A supplied to maintain the actual onboard chilling unit in scope. Verify exact grade and separately report recovered prior charge. Exclude internal transfers, unopened returns, stock carryover and material already covered by a linked equipment or maintenance inventory.

- Selected flow: R-404A supply for onboard chilling equipment
- Flow property / unit: Mass / kg
- Amount rule: Attributable net new R-404A supply kg divided by net accepted target kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vessel_refrigerant`
- Sources: `imo-marine-refrigerants`; `epa-fugitive-refrigerants`

##### Elementary flows

###### Wild yellowfin tuna biomass (`wild_yellowfin_resource_in`)

Record only an evidenced mass of wild yellowfin tuna under the verified resource-flow convention and documented receiving environment. Use the species and fate ledger to separate confirmed withdrawals from observations of release or condition with unresolved ultimate fate. Retain counts and uncertainties in the ledger where no defensible mass or native exchange is available.

- Selected flow: Wild yellowfin tuna biomass
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fao-cwp-catch-landings`

#### Outputs

##### Product flows

###### Contract fishing service for first accepted landing of whole chilled yellowfin tuna (`completed_fishing_service`)

Record one commissioned service as the quantitative reference. Its measure is the traceable net accepted whole chilled yellowfin tuna mass from the first landing on the holder's behalf.

- Selected flow: Contract fishing service for first accepted landing of whole chilled yellowfin tuna
- Flow property / unit: Mass / kg
- Amount rule: 1 kg.
- Value mode: Fixed reference quantity (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-0-explanatory-notes-2025`, `iotc-vessel-charter-2019-32`

###### Accepted whole chilled yellowfin tuna (`accepted_yellowfin_custody_out`)

Preserve the customer's physical transfer separately with the same declared first acceptance and measured net mass. It is the material delivered by the service, with no second burden or revenue share created by its parallel ledger entry.

- Selected flow: Accepted whole chilled yellowfin tuna
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `iotc-vessel-charter-2019-32`, `fao-cwp-catch-landings`

###### Returned off-specification whole chilled yellowfin tuna (`returned_yellowfin_custody_out`)

Use solely for a separately tracked physical return of off-specification target fish that has a documented non-waste recipient and continued use. Keep it outside the reference denominator and distinct from disposal or an unresolved hold.

- Selected flow: Returned off-specification whole chilled yellowfin tuna
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fao-cwp-catch-landings`

##### Waste flows

###### Rejected whole chilled yellowfin tuna sent to waste treatment (`landed_yellowfin_waste_out`)

Include only evidenced terrestrial waste handoffs of rejected target fish under the defined gate with independently recorded net mass and treatment recipient. Keep physical returns and releases at sea on their own paths.

- Selected flow: Rejected whole chilled yellowfin tuna sent to waste treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fao-cwp-catch-landings`

###### Spent polyamide monofilament delivered to a waste receiver (`spent_nylon_monofilament_line`)

Use for separately measured line that is withdrawn from eligible use and handed off under the declared vessel boundary. Exclude associated hooks and unrelated gear. Retain repaired or stored line as stock, and record lost gear separately from measured waste receipt.

- Selected flow: Spent polyamide monofilament delivered to a waste receiver
- Flow property / unit: Mass / kg
- Amount rule: Attributable terminal waste line kg divided by net accepted target kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vessel_materials`
- Sources: `fao-gear-materials`; `fao-imo-fishing-port-waste`

###### Separated waste marine engine lubricating oil (`spent_marine_engine_oil`)

Use for separately measured spent engine oil with verified eligible onboard origin and terminal port handoff by the existing gate. Exclude mixed bilge water and oil already removed with that bilge. Keep retained oil as stock and include independent treatment only by actual receiver link.

- Selected flow: Separated waste marine engine lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Attributable terminal spent engine oil kg divided by net accepted target kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vessel_materials`
- Sources: `fao-imo-fishing-port-waste`

###### Oily bilge water handed to a port waste receiver (`oily_bilge_water_transfer`)

Use for the actual separately recorded bilge mixture originating within the voyage scope and transferred to the recipient before or at the documented gate. Retained bilge stays in stock. This handoff supplies no measured marine discharge or oil fraction.

- Selected flow: Oily bilge water handed to a port waste receiver
- Flow property / unit: Mass / kg
- Amount rule: Attributable handed-off oily bilge water kg divided by net accepted target kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vessel_materials`
- Sources: `fao-imo-fishing-port-waste`

##### Elementary flows

###### Fossil carbon dioxide to air from vessel combustion (`fuel_co2_air`)

Use applicable direct measurements where available or a documented fuel-compatible calculation. Keep upstream fuel emissions outside this air exchange.

- Selected flow: Fossil carbon dioxide to air from vessel combustion
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-mobile-combustion-2006`

###### Methane to air from vessel combustion (`fuel_ch4_air`)

Account for measured or supported calculated methane by actual combustion source. Retain engine and factor applicability. A factor for another vessel class is inadequate without a compatibility demonstration.

- Selected flow: Methane to air from vessel combustion
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-mobile-combustion-2006`

###### Nitrous oxide to air from vessel combustion (`fuel_n2o_air`)

Account for measured or supported calculated nitrous oxide independently from methane and carbon dioxide. Preserve its underlying measured activity and factor units.

- Selected flow: Nitrous oxide to air from vessel combustion
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-mobile-combustion-2006`

###### R-404A from onboard chilling released to air (`r404a_refrigerant_release_air`)

Use for actual eligible airborne releases from a documented R-404A unit by measurement or closed material balance with verified charge and outgoing fates. Check compatibility of the emitted blend with native matching. If only individual gases are supported, use measured components disjointly and do not infer released composition from nominal charge proportions.

- Selected flow: R-404A from onboard chilling released to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable verified R-404A air release kg divided by net accepted target kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vessel_refrigerant`
- Sources: `imo-marine-refrigerants`; `epa-fugitive-refrigerants`

###### Carbon monoxide from vessel exhaust (`marine_exhaust_co`)

Use actual propulsion or auxiliary engine, controls and mode-specific exhaust evidence. Match transit, fishing duty, maneuvering and included landing activity without counting other sources.

- Selected flow: Carbon monoxide from vessel exhaust
- Flow property / unit: Mass / kg
- Amount rule: Attributable CO kg divided by net accepted target kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_direct_air`
- Sources: `epa-vessel-exhaust-2022`

###### Nitrogen oxides expressed as nitrogen dioxide from vessel exhaust (`marine_exhaust_nox`)

Use a documented NO2-equivalent aggregate only with verified native coverage and mass convention. Keep constituent NO or NO2 disjoint from aggregate coverage.

- Selected flow: Nitrogen oxides expressed as nitrogen dioxide from vessel exhaust
- Flow property / unit: Mass / kg
- Amount rule: Attributable NO2-equivalent NOx kg divided by net accepted target kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_direct_air`
- Sources: `epa-vessel-exhaust-2022`

###### Sulfur dioxide from vessel exhaust (`marine_exhaust_so2`)

Use matched gaseous SO2 measurement or actual burned fuel sulfur with compatible treatment of sulfur partition and controls. Separate particulate sulfate and do not infer actual sulfur from a limit.

- Selected flow: Sulfur dioxide from vessel exhaust
- Flow property / unit: Mass / kg
- Amount rule: Attributable gaseous SO2 kg divided by net accepted target kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_direct_air`
- Sources: `epa-vessel-exhaust-2022`

###### PM2.5 from vessel exhaust (`marine_exhaust_pm25`)

Use compatible primary exhaust aerodynamic PM2.5 with known filterable or condensable scope and fuel/control applicability. Keep PM10, sulfate and other constituents disjoint where coverage overlaps.

- Selected flow: PM2.5 from vessel exhaust
- Flow property / unit: Mass / kg
- Amount rule: Attributable exhaust PM2.5 kg divided by net accepted target kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_direct_air`
- Sources: `epa-vessel-exhaust-2022`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocation_direct | actual ship and shore duties | Assign dedicated fuel, shore electricity, ice and other exchanges directly using metered duty or attributable stock issues. Where meter scope is shared, subdivide before allocating. Use a measured physical driver relevant to that duty for any remaining share, such as independently metered equipment energy or documented operating intervals with measured load. Reconcile to the total and disclose any unassigned load. | `ipcc-mobile-combustion-2006` |
| allocation_no_double_count | fee, service and custody records | Treat the net accepted target mass and the linked physical handoff as one service delivery with one set of burdens. Keep the catching fee, client revenue and any licensing payments separate in evidence; these amounts are ineligible as physical drivers. Include the burdens of failed and zero-accepted voyages and attributable pre-acceptance work once. | `iotc-vessel-charter-2019-32`, `fao-cwp-catch-landings` |
| allocation_incidental | retained non-target catch and other separate outputs | First reconcile retained catch, recipient, title, actual use and whether it is a separable function. A custody record, release or waste transfer conveys no co-product credit. When a distinct retained output has a verified use and shares joint burdens, subdivide directly attributable burdens, then apply a documented study allocation informed by the actual joint function and test sensitivity. Disclose unresolved joint shares and restrict downstream use until a defensible allocation is available. | `iotc-vessel-charter-2019-32`, `fao-cwp-catch-landings` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_authority | contract_fishing_voyage | Operator and rights holder, authorized scope and fee | Executed service agreement, authority records and fee settlement | Contract ID, holder, operator, vessel ID and class, regulatory references, effective dates, fishery, fee line and revenue agency, landing receiver authority and title | Verify agreement, right and vessel authorizations against each voyage, then reconcile the service fee separately from the proceeds received on the holder's behalf | Document or event | Each contract, change and voyage | Entire declared cohort and settlement | Rights holder, vessel operator and authorized receiver | Link one valid right and authorization chain and the accountable fee scope to every voyage | Executed documents, authoritative scope records, itemized settlement and provenance |
| cp_voyages | contract_fishing_voyage | Cohort membership and activities | Certified voyage register and completion log | Vessel ID, voyage ID, authorization link, preparation and close timestamps, voyage status, landing IDs, inventory cutoffs, zero accepted target status, excluded activity | Cross-check voyage records against fleet schedule, individual close and custody evidence retrospectively | Voyage or event | Each dispatched voyage and cohort close | Declared reporting period plus traceable opening and closing events | Contracted vessel and actual pre-gate shore work | Retain every eligible voyage including those with zero accepted mass; carry unresolved voyage and stock lineage until closed | Voyage records, complete cohort reconciliation and logs |
| cp_landing | contract_fishing_voyage | Net target acceptance | Scale ticket and receiver's first landing acceptance | Voyage, unique landing event and lot IDs, target taxon, whole chilled state, timestamp, closing custody, scale ID, gross or already-net weight, tare, included ice or water, holds and accepted splits, original unit | Match calibrated first landing net measurements to the receiver's documented acceptance of each lot portion and check the contract specification | kg | Every landing and first accepted lot portion | Through first acceptance or resolved non-acceptance of every eligible lot | One declared shore landing gate and authorized receiver | Sum distinct accepted net target portions only, preserve refusals or held amounts separately and exclude repeat same-lot weighings | Raw tickets, calibration, signed acceptance and reconciled lot lineage |
| cp_consumption | contract_fishing_voyage | Measured fuel, shore power and cold supplies | Meter, stock, supplier and issue records | Voyage and meter IDs, class and duty, dates, opening and closing stocks, deliveries and transfers, fuel grade, actual burned fuel, evidenced unburned losses and terminal fate, density and basis, heating value if needed, kWh, external ice quantity and supply, shared shares | Use calibrated meters or reconciled stock and issue records, attribute by duty and cross-check fuel, power and cold sources to avoid overlap | kg, L or kWh in raw records, using the stated conversion | Per voyage, meter interval and receipt | Preparation through first landing and accountable stock cutoffs | Vessel tanks and utilities, shore meter and cold supplier | Reconcile and sum supplied fuel separately from burn, preserve stock and actual losses, and reconcile included, excluded and unassigned shares | Meter logs and calibration, supplier evidence, tank/stock balance, duty records and load shares |
| cp_catch_fates | contract_fishing_voyage | Target and non-target observations, including releases, returns and waste | Voyage log, monitoring record, landing and destination evidence | Event, voyage and lot IDs, taxon and confidence, observed state, quantity, original unit and physical basis, observed condition and fate, destination and acceptance, rejects, returns, coverage and uncertainty | Pair dated observations, landing lots, subsequent linked gate records and receipt of disposal or return. Preserve directly observed, sampled, estimated and unknown records as distinct evidence | kg or count, with original basis | Every recorded catch or fate event and lot split | Entire matched voyage cohort including zero accepted target voyages | Vessel log and monitoring, first receiver and actual destination | Reconcile eligible same-basis quantities by species and exclusive fate; preserve counts, unmatched amounts and unknowns separately | Logbooks, observation coverage, accepted and rejected lots, release observations and signed return or waste receipts |
| cp_direct_air | contract_fishing_voyage | Source-specific direct combustion emissions | Outlet measurement, fuel and engine duty records | Source, vessel and voyage IDs, engine category/model year, controls, fuel grade and sulfur, propulsion or auxiliary mode, loads and hours, actual burned quantity, pollutant definition and factor applicability | Match source outlet or exact model coverage to included transit, fishing, maneuvering and landing duty. Cross-check propulsion, generator and cold duty. | kg, kWh shaft work or original factor-matched unit | Per disjoint engine and duty interval | Included duties and voyages only | Attributable onboard combustion sources | per 1 kg reference flow | Check diagnostics, fuel, load factor and actual applicability. Identify missing species or modes and overlap with purchased complete operation. |
| cp_vessel_materials | contract_fishing_voyage | Actual gear, bait, lubricant and waste | Gear, purchases, onboard stores, use and terminal handoff ledgers | Vessel and voyage IDs, documented gear and polymer, replacement and lifetime duty, bait taxon and supply state, oil grade, beginning and ending stock, returns, quantities and true recipient: separated gear, used oil or bilge | Link invoices and material identification to stock and use logs and accepted receipt; track actual waste compartment and owned scope. | kg or original unit with material-specific conversion | Per issue, service interval and handoff | Matched voyage cohort through the service gate | Actual onboard and preparation activities plus terminal handoffs by first landing | per 1 kg reference flow | Check source, compatibility, scope and match stock and coverage. Hold missing mass or disposition unresolved. |
| cp_vessel_refrigerant | contract_fishing_voyage | Chilling refrigerant supply and release | Unit, cylinder, maintenance and fate records | Actual cooling configuration, unit and grade, beginning/ending charged mass and stores, net new supply, internal transfer, measured additions or recovery, sent for treatment/reclamation, emission evidence, contractor coverage | Trace equipment charge and stores by product and link service and external fate receipts to the same cohort. | kg by refrigerant or verified constituent composition | Per service, measured loss or verified charge interval | Same matched voyage cohort | Relevant onboard chilling unit and attributable service scope | per 1 kg reference flow | Distinguish recovered refrigerant and line/connection transfer from verified ambient release. Record balances and model constraints. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_net_acceptance | completed_fishing_service, accepted_yellowfin_custody_out | For each unique accepted lot portion, use verified already-net fish mass or subtract verified included tare, added ice and added water from gross weighed mass on the same basis. Add only mutually exclusive accepted target portions at their first verified landing. The sum must be strictly positive to normalize. | cp_authority, cp_voyages, cp_landing | Cohort accepted net target mass in kg | `iotc-vessel-charter-2019-32`, `fao-cwp-catch-landings` |
| calc_voyage_use | attributable supplies and shared duties | Reconcile each fuel grade as opening stock plus receipts equals closing stock, unused returns or transfers, actual burned mass and independently evidenced unburned losses. Upstream supply for the cohort is attributable burn plus attributable unburned loss once, with the loss fate recorded separately. Exclude carryover, unrelated uses and unresolved differences from that calculation and show their status. Use compatible density and temperature for any fuel volume conversion. Reconcile external ice by actual stock/use and keep purchased shore power and internal generation disjoint. | cp_voyages, cp_consumption | Attributable supplied and actually burned fuel kg, external ice kg and shore kWh before normalization | `ipcc-mobile-combustion-2006`, `fao-cwp-catch-landings` |
| calc_fate_reconcile | each observed target or non-target taxon | Compare observed on-voyage quantities with exclusive recorded terminal fates and documented basis changes or losses. Balance only compatible mass or count records. Link rejects to return, release, treatment, hold or other evidenced disposition and carry an unreconciled balance explicitly. Preserve observations of release without inferring subsequent survival or mortality. | cp_voyages, cp_landing, cp_catch_fates | Reconciled quantities by taxon, state and fate plus unresolved coverage | `fao-cwp-catch-landings` |
| calc_vessel_material_fates | verified replacement line, purchased bait, lubricant and separately landed vessel waste | Maintain a balance by actual material and stock boundary. Assign evidenced single-cohort use directly and durable line by attributed use over documented lifetime, with disjoint capital coverage. For bait and lubricant subtract unused returns, retained stock and unrelated purposes. Preserve separately observed material losses and actual destinations. Verify terminal waste mass and allocate by observed origin and scope. Keep waste oil, oily bilge and discarded line as separate parcels; never count an internal separation or recovered parcel again within the outgoing mixture. Track loss separately from actual handoff, including gear not retrieved. | cp_vessel_materials and linked provider, stock, use and receiver evidence | Attributable raw kg by material, state and outgoing fate | `fao-gear-materials`, `fao-imo-fishing-port-waste` |
| calc_vessel_refrigerant | r404a_refrigerant_supply, r404a_refrigerant_release_air | Reconcile eligible net new supply separately from emission. By verified refrigerant and closed unit/stock boundary, subtract actual closing charged and stored mass, mutually exclusive returns, other disbursements and documented recovery sent out from opening charged and stored mass plus outside acquisitions. Record internal movement only once; tracked recovered mass retained on board remains in closing stock. Use compatible calibrated measurement or a reconciled positive difference only where evidence supports actual air emission, adjusted for measured other fates. Hold other residuals, impossible negative losses, unknown leaks and unverified composition for review. Use actual separately covered vessel duty and avoid adding a linked full-service amount to its included release. | cp_vessel_refrigerant, service scope and charge/fate evidence | Attributable raw refrigerant supply and airborne release masses for normalization | `epa-fugitive-refrigerants`, `imo-marine-refrigerants` |
| calc_direct_air | each reported vessel combustion pollutant | Sum measured species masses for disjoint engine and duty intervals or use actual burned mass, corresponding net fuel energy or actual shaft work on the matched factor basis. For shaft-work factors use measured output or compatible rated kW × supported load fraction × operating hours, with engine class, aftertreatment and fuel checks. Separate propulsion and auxiliary sources and verify low-load applicable duty. Do not use non-CO2 IPCC navigation rates derived from heavy fuel oil for marine gas oil without a demonstrated match. Assign an independently linked full-use operation only for the documented matching voyage duties and covered exchanges. Preserve fuel supply and exhaust coverage independently and leave unsupported species or modes unresolved. | cp_consumption, cp_direct_air, measured or compatible source-matched factors and external coverage | Raw species kg from vessel combustion before normalization | `ipcc-mobile-combustion-2006`, `epa-vessel-exhaust-2022` |
| calc_cohort_intensity | all inventory rows | Divide each total attributable exchange quantity by the same strictly positive net accepted target mass in kg. Preserve the numerator unit and use once for physical handoff and service linkage. All eligible zero-accepted voyages remain in the numerator, and the cohort with no target acceptance remains an unnormalized inventory. | cp_voyages, cp_landing, cp_consumption, cp_catch_fates, cp_direct_air, cp_vessel_materials, cp_vessel_refrigerant | Exchange units per 1 kg reference flow | `fao-cwp-catch-landings`, `ipcc-mobile-combustion-2006` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_role_chain | applicability | Require verified holder, separate operator and authoritative scope, operations and fee evidence for the actual voyages, with catch title through first acceptance. Distinguish fees, regulatory payments and sales receipts. | Executed agreement, authorization provenance, role and ownership records, settlement |
| dq_gate_integrity | quantity and cohort | Require a closed eligible voyage cohort in one declared class and a unique first acceptance for each credited portion with calibrated weighing, confirmed whole chilled product state and the same net mass basis. Keep missing acceptance and zero acceptance distinct. | Voyage ledger, first-landing acceptance and meter calibration, reconciliation and exception register |
| dq_sources_and_fates | supplies, emissions, target and non-target record | Reconcile attributable resource and energy scopes, retain original basis and uncertainty by taxon or substance, and separate observably verified absence from incomplete coverage. Any unresolved native identity remains explicit. | Source and factor provenance, emissions or estimates, landings, coverage and disposition evidence |
| dq_downstream_fit | secondary dataset | Report study-period and technology representativeness, uncertainty, allocation and linked fuel supply, treatment and custody. Record evidence gaps for removals, unobserved catch and post-release fate. | Metadata, quality report, exchange and stock reconciliation, evidence register |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_roles | each voyage and acceptance | Require verifiable authorization, independent rights-holder title, operator control and the itemized service fee or documented fee settlement. Require handoff by the operator to the holder or its authorized receiver. Exclude own-account or unmapped activity from this service cohort. | `unsd-cpc-3-0-explanatory-notes-2025`, `iotc-vessel-charter-2019-32` |
| validate_denominator | reference and material records | Require one service reference, strictly positive net accepted target mass, actual first shore-landing acceptance, intact whole chilled state, original metrology and complete voyage linkage. Reject unmatched lots, cold mass and tare still included in fish mass, live-equivalent conversion in place of weighing and duplicate counting. | `iotc-vessel-charter-2019-32`, `fao-cwp-catch-landings` |
| validate_attribution | all resources and direct air | Require attributable and disjoint exchange totals covering eligible zero-acceptance voyages, reconciled fuel, separately evidenced shore and ice inputs, input and discharge identities, compatible units and verified allocation basis. An unmeasured or unresolved exchange cannot pass as a confirmed zero. | `ipcc-mobile-combustion-2006`, `fao-cwp-catch-landings` |
| validate_fates | catch and residuals | Require the observed catch/fate ledger by taxon and physical basis and mutually exclusive dispositions where evidenced. Reject unsupported survival, credit or disappearance claims. Unresolved fate or coverage remains explicit with its effect on intended reuse. | `fao-cwp-catch-landings` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use for the declared contract-service stage at first shore landing in a compatible fish supply inventory, linking service burdens and accepted physical custody to their single event. |
| allowed_use | Retrospective matched-scope studies of authorized, paid full commercial vessel operation for another rights holder, aligned by fishery, vintage, vessel class, product state and gate. |
| excluded_use | Standalone fish-product or cradle-to-consumer claims, own account or recreational trips, vessel or rights rental, independently supplied port services, aquaculture, post-landing processes, and stock health or survival claims. |
| required_metadata | PCR ID, evidence IDs by controlled access, rights holder and operator roles, geographic and temporal scope, target taxon and product state, voyage and acceptance coverage, denominator, metrology, linked inputs and treatments, inventory scope and allocations. |
| required_quality_disclosure | Meter, log and observation coverage, zero-accepted voyages, rejects and returns, stock and balances, emissions and estimation methods, uncertainty, unknown amounts and fates, exchange identity gaps, modeled system exclusions and limits on reuse. |
| update_trigger | Change in the authorized scope or economics, vessel class, accepted target state, landing gate, coverage of fuel or fate records, supplied cooling, allocation or significant new evidence. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc-3-0-explanatory-notes-2025` | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), p. 464, subclasses 86151 and 86152 | Fee- or contract-based fishing unit operation and the separate aquaculture subclass |
| `iotc-vessel-charter-2019-32` | official_guidance | [IOTC Circular 2019-32, 15 July 2019, Annex 2, filed South African agreement](https://iotc.org/sites/default/files/documents/2019/07/Circular_2019-32_-_Vessel_chartering_Japan_South_AfricaE.pdf), clauses 4–8 | Historical evidence for commissioned operation, catch title, oversight of landing and catch records, and the separate catching fee and sale proceeds |
| `fao-cwp-catch-landings` | official_guidance | [FAO Coordinating Working Party on Fishery Statistics, Catch and landings](https://www.fao.org/cwp-on-fishery-statistics/handbook/capture-fisheries-statistics/catch-and-landings/en/) | Distinct net landed product weight, nominal estimates, retained and discarded catch and separate post-release fate evidence |
| `ipcc-mobile-combustion-2006` | method_factor | [2006 IPCC Guidelines, Volume 2, Chapter 3, section 3.5 and equation 3.5.1](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | Direct waterborne combustion inventory by fuel consumed and compatible pollutant factors |
| fao-gear-materials | official_guidance | [FAO, The Use of Technical Measures in Responsible Fisheries, §3.2, Hook and line fishing](https://www.fao.org/4/y3427e/y3427e04.htm) | Identifies actual variation in pelagic gear line polymers and bait species. Use declared gear and purchase records. |
| noaa-longline-bait | literature | [NOAA Technical Report NMFS 115, observer observations of Gulf tuna longliners, printed p. 20](https://spo.nmfs.noaa.gov/Technical%20Report/tr115.pdf#page=28) | An observed frozen squid bait example supports a conditional product category. It does not establish the studied voyage's bait or gear. |
| fao-imo-fishing-port-waste | official_guidance | [FAO/IMO GloLitter, Guidance Document on Developing Port Waste Management Plans, Table 2 and §6.3](https://www.fao.org/fileadmin/user_upload/responsiblefishing/docs/GloLitter_PWMP__ENG__-_Guidance_Document_on_Developing_a_Port_Waste_Management.pdf#page=68) | Identifies separate bilge, waste oil and gear handoff categories for fishing vessels. Actual outlets and waste classes require voyage records. |
| imo-marine-refrigerants | literature | [Third IMO Greenhouse Gas Study 2014, Table 62, printed p. 288](https://greenvoyage2050.imo.org/wp-content/uploads/2021/01/third-imo-ghg-study-2014-executive-summary-and-final-report.pdf#page=319) | Identifies R-404A as an actual marine refrigerant blend used in fishing vessels. Verify the named unit's fluid, actual charge and composition evidence. |
| epa-fugitive-refrigerants | method_factor | [U.S. EPA, Direct Fugitive Emissions from Refrigeration, §2.1.2, material balance, Eq. 4](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P10196A2.txt) | Supports a gas-specific stock and equipment balance, isolating actual recovery and outgoing handling. No default leak rate or purchase-as-leak assumption. |
| epa-vessel-exhaust-2022 | method_factor | [U.S. EPA, Port Emissions Inventory Guidance, EPA-420-B-22-011, §§3.4–3.6 and 4.4–4.8](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1014J1S.TXT) | Distinguishes marine propulsion and auxiliary power, engine categories, load and gaseous/particle responses to fuel sulfur. Apply only when source category and full voyage duty match. |
