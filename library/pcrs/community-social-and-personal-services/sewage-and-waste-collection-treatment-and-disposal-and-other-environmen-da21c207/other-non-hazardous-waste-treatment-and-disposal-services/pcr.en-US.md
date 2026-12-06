---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.other-non-hazardous-waste-treatment-and-disposal-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contracted aerobic compost treatment of source-separated garden green waste

## 1. Scope and Applicability

Use this PCR for a separately identifiable, paid service at a permitted facility that accepts source-separated ordinary non-hazardous plant waste from gardens, grounds or parks, completes its aerobic compost treatment, and documents the first accepted disposition of the treated material. Qualifying feed includes grass cuttings, leaves, hedge clippings and tree prunings from these sources. Identify the eligible origin, plant-only stream, site, authorized route and service scope from the contract, invoices or gate-fee records and transfer records. Require the permit in force for that facility, period and activity. Apply this PCR to retrospective environmental accounting of demonstrated completed treatment.

Exclude collection and inbound haulage, standalone transfer, sorting or stockpiling, on-site garden maintenance, home composting, anaerobic digestion, biological treatment of mixed residual waste, incineration, primary landfill disposal and merchant manufacture of compost without an identifiable contracted treatment service. Exclude food waste, manure, sewage sludge, treated wood and hazardous waste from the reference feed. An open or enclosed aerobic route qualifies only when the separately collected plant stream and its inventory are traceable. Keep route results separate where their emissions, controls or resources differ materially.

UNSD CPC 3.0 Explanatory Notes p. 516 place biological reduction of agricultural waste and similar treatment services under 94339. Aerobic transformation of separately collected garden plant waste provides a similar treatment, within the broader residual subclass. The Sefton Cabinet report identifies a 2019 award to SED Services and a gate fee per tonne delivered for composting. The Lancashire call-off notice names garden cuttings and prunings and the UK register records payment to Resource Recycling Solutions for acceptance and composting. The respective operators' Hightown and Iron House Farm permits authorize open composting of plant-only waste under entry 20 02 01. These records establish a commercial service and examples of authorized processes. Dataset evidence must connect its own loads to the actual site and permit.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.other-non-hazardous-waste-treatment-and-disposal-services |
| classification_refs | CPC 3.0: 94339; narrower, as similar biological treatment; see the canonical mapping for acceptance. |
| covered_products | A paid treatment service for ordinary non-hazardous source-separated garden, grounds or park plant waste after verified aerobic treatment and first accepted disposition. |
| excluded_products | Separate collection and transport, mere sorting or transfer, stand-alone disposal, other feedstocks or biological routes, and merchant compost manufacture without an accountable treatment service. |
| representative_product | A facility completes aerobic composting of separately delivered grass cuttings, leaves, hedge clippings and prunings under a green-waste treatment contract. |
| production_route | One authorized aerobic compost treatment route per dataset, designated open or enclosed. |
| market_state | Completed commissioned or gate-fee service; control of the incoming waste and legal status, ownership and destination of physical outputs are recorded independently. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Delivery of the contracted aerobic compost treatment service. |
| How much | Service for 1 kg of as-received net qualifying incoming green waste attributable to a closed treatment cohort. |
| How well | Receipt, plant-only eligibility and aerobic completion are demonstrated; the treated material has an evidenced first accepted authorized disposition. |
| How long or cycle | From permitted facility receipt of the qualifying material through treatment, maturation and first accepted disposition. Disclose the intake period and closure dates. |
| reference_flow_link | `completed_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed contracted aerobic compost treatment of eligible garden green waste |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | service contract or charge; eligible plant-only origin and waste classification; facility and applicable permit; open or enclosed aerobic route; as-received qualifying net mass; cohort and closure period; treatment completion and first disposition evidence; ownership and legal status of each output; monitoring and uncertainty coverage and exclusions. |

Supply these qualifiers in dataset metadata, process documentation or a linked reference flow comment. Use the as-received mass where accepted incoming plant waste is tracked to the completed service. Compost yield varies with moisture and treatment losses, so independently weigh outgoing material.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | Reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Reference amount is 1 kg of original plant-only feed as received and covered by verified service completion. Use calibrated gross and tare records and deduct identifiable nonqualifying quantities once; join the remaining accepted mass to closure records in the intake and fate ledgers. |
| `mass_basis` | Inlet, stocks, residuals and released material | Mass | kg | Record basis at each weighing. Preserve as-received mass for the reference denominator. Convert sampled wet mass to dry solids only for reconciliation, using measured moisture for the same identifiable stream, date and basis. |
| `energy_basis` | Purchased electricity | Energy | kWh | Preserve metered electricity in kWh; where an exchange uses MJ, apply 1 kWh = 3.6 MJ. Keep separately recorded diesel mass in kg, with a documented supplier density and temperature basis if the source quantity is volume. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Source-separated eligible non-hazardous garden plant waste arrives at the contracted facility gate under an effective permit for the applicable aerobic route. |
| starting_condition_role | Previously generated waste crosses the gate as a physical input. The treatment obligation begins with verified acceptance into the facility's care. |
| product_classification_scope | Facility receipt, qualifying in-facility aerobic processing, maturation, output verification and first accepted disposition of the treated material. |
| recursive_input_rule | Represent incoming waste and internal recirculation explicitly in the site ledger. Reconcile recirculation internally and avoid connecting the treatment output back to its own input. Link external treatment only where a separate receiving provider actually performs it. |
| upstream_dataset_requirement | Document waste origin and inbound handoff. Where the study models collection, transport or upstream generation, link them separately and check for overlap. Link attributable fuels, electricity, supplies and distinct residual treatment using explicitly scoped records. |
| disclosure | Report site and permit, charge and custody boundary, route and control type, periods, identified wet-mass cohort and stocks, first accepted disposition, residual destinations and missing monitoring coverage. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_entry` | Gate receipt | Include in-facility weighing, acceptance checks, qualifying material preparation and attributable buffering after facility receipt. Record who holds responsibility at the gate. Exclude unrelated collection, inbound haulage and upstream site activity. | `ea-biowaste-acceptance`, `sefton-composting-award`, `lancashire-composting-award` |
| `boundary_treatment` | Treatment and storage | Include attributable compost processing, maturation, screening, handling and storage up to first accepted disposition, with onsite emissions, water management and measured controls. Keep any wholly separate route and merchant finishing after this point outside the foreground. | `ea-hightown-permit`, `ea-iron-house-permit`, `ea-biowaste-treatment`, `ea-biowaste-efficiency` |
| `boundary_closure` | Endpoint | Require completion and release records plus first receiver acceptance or a dated, authorized internal-use handoff with custody and destination. End at first accepted disposition, exclude further product distribution/use, and identify onward treatment and third-party transport separately. Dispatch without verified acceptance and material held in unfinished or unreleased stock stay open. | `ea-biowaste-outputs`, `ea-compost-resource-framework` |
| `boundary_exits` | Off-specification material and contaminants | Record off-specification compost under its legal waste status where an authorized receiving recovery route is evidenced. Attach authorized transfer records for residuals and reject quantities. Routing untreated feed or sending the principal material to stand-alone disposal cannot close a qualifying cohort. | `ea-biowaste-outputs`, `ea-biowaste-acceptance` |
| `boundary_controls_and_releases` | Actual equipment, emissions controls and liquid pathways | Apply each inventory to the declared open or enclosed treatment route only. Identify actual handling, air treatment and drainage conditions and maintain original cohort attribution through first accepted disposition. Exclude unrelated site activities, off-site haulage and onward use. Using full-use equipment coverage replaces the compatible fuel supply and tailpipe segments it includes. Retain each captured, transferred or direct ambient pathway according to actual operation. | `ea-biowaste-emissions`, `ea-biowaste-efficiency`, `sepa-composting-bat` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `garden_compost_service` | Facility acceptance, aerobic treatment and first disposition | required | Charged treatment at one authorized site with traceable completed batches and disposition | Gate receipt, preparation, treatment, maturation, stock reconciliation and release as one foreground process | `completed_service` |

### Process: Facility acceptance, aerobic treatment and first disposition (`garden_compost_service`)

The cards describe plausible physical exchanges. Use the site inventory for each actually occurring atomic exchange. Record additional specific water sources, emissions compartments, consumables and waste exits atomically where they occur. Keep internal reprocessing, recirculated liquid and stocks in the site ledger, and record their resource use and emissions.

#### Inputs

##### Product flows

###### Purchased grid electricity (`grid_electricity`)

Record purchased grid electricity attributable to treatment, handling, storage and controls from metering or reconciled equipment records.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed metered kWh divided by qualifying incoming cohort kilograms.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-biowaste-efficiency`, `andersen-2010-garden-inventory`

###### Diesel fuel for onsite equipment (`site_diesel`)

Record upstream-only diesel attributable to actual eligible equipment burn and evidenced noncombustion losses. Keep unused carryover and returns, other site duties and separate haulage outside this quantity. Use compatible verified density when converting litres to kg and reconcile any full-use equipment link.

- Selected flow: Diesel fuel for onsite equipment
- Flow property / unit: Mass / kg
- Amount rule: Attributed kg of upstream-only diesel supply divided by qualifying incoming cohort kilograms.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_compost_engine_activity`
- Sources: `ea-biowaste-efficiency`, `andersen-2010-garden-inventory`, `ipcc-mobile-combustion-2006`, `epa-mobile-ghg`

###### Purchased mains water (`mains_water`)

Record attributable metered mains water if supplied to compost treatment, cleaning or documented controls, including actual wash or humidification. Reconcile the quantity to each use once. Keep recirculated liquor, collected precipitation and distinct imported water sources separate.

- Selected flow: Purchased mains water
- Flow property / unit: Volume / m3
- Amount rule: Attributed metered volume divided by qualifying incoming cohort kilograms.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_compost_water_exits`
- Sources: `ea-biowaste-efficiency`, `ea-hightown-permit`

###### Fresh bark filter media for compost air control (`fresh_bark_biofilter_media`)

Only for documented bark media newly supplied to a biofilter processing air from the qualifying route. Record medium type, moisture and compatible supply. Inventory any different media or actual scrubber reagents separately by grade and composition. Allocate media consumption across its evidenced service coverage using causal treated-air volumes or equivalent verified duty. Exclude unused returned material and internal remobilization.

- Selected flow: Bark media for compost ventilation biofilter
- Flow property / unit: Mass / kg
- Amount rule: Attributed newly supplied bark-media kg divided by qualifying incoming cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_control_media_and_air`
- Sources: `ea-biowaste-emissions`; `sepa-composting-bat`

##### Waste flows

###### Source-separated non-hazardous garden green waste (`eligible_green_feed`)

Trace eligible plant matter to the original calibrated intake tickets and the closed treatment and disposition cohort.

- Selected flow: Source-separated non-hazardous garden green waste
- Flow property / unit: Mass / kg
- Amount rule: Qualifying original input mass divided by the same cohort mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-biowaste-acceptance`, `ea-hightown-permit`, `ea-iron-house-permit`

###### Polyethylene film contaminant in accepted garden loads (`incoming_pe_film`)

Record identified polyethylene film where it was physically received within a qualifying delivery and can be linked to removal and transfer. Exclude it from the service denominator.

- Selected flow: Polyethylene film contaminant in accepted garden loads
- Flow property / unit: Mass / kg
- Amount rule: Attributed kg of identified incoming film divided by qualifying incoming cohort kilograms.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-hightown-permit`, `ea-biowaste-acceptance`

#### Outputs

##### Product flows

###### Completed contracted aerobic compost treatment of eligible garden green waste (`completed_service`)

The service output represents the quantity of original eligible waste covered by completed treatment and first accepted disposition. Keep ownership and physical output status in the transfer record.

- Selected flow: Completed contracted aerobic compost treatment of eligible garden green waste
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-3-0-notes`, `sefton-composting-award`, `lancashire-composting-award`, `lancashire-composting-payment`

###### Garden-waste compost with verified product status (`released_compost_product`)

Record separately weighed finished compost where release status, lawful product eligibility and actual first acceptance are evidenced.

- Selected flow: Garden-waste compost with verified product status
- Flow property / unit: Mass / kg
- Amount rule: The accepted wet compost product mass divided by qualifying incoming cohort kilograms.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-biowaste-outputs`, `ea-compost-resource-framework`

##### Waste flows

###### Off-specification garden-waste compost (`off_spec_compost`)

Record identifiable compost still classified as waste after a completed cycle where first accepted authorized recovery is evidenced. Keep internal rework in the stock ledger.

- Selected flow: Off-specification garden-waste compost
- Flow property / unit: Mass / kg
- Amount rule: Accepted off-specification waste compost mass divided by qualifying incoming cohort kilograms.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-biowaste-outputs`, `ea-compost-resource-framework`

###### Polyethylene film removed at the facility (`separated_pe_film`)

Record identifiable film removed from qualifying loads when it transfers out; ensure the mass and receiving waste pathway are separately evidenced.

- Selected flow: Polyethylene film removed at the facility
- Flow property / unit: Mass / kg
- Amount rule: The net transferred film mass divided by qualifying incoming cohort kilograms.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-biowaste-acceptance`, `ea-hightown-permit`

###### Composting leachate tankered for external treatment (`exported_leachate`)

Count tracked leachate actually sent to an authorized receiver. Keep internal reuse, permitted sewer transfers and direct releases distinct. Count any combined consignment once by its verified identity, and exclude separately transferred scrubber liquor.

- Selected flow: Composting leachate tankered for external treatment
- Flow property / unit: Volume / m3
- Amount rule: Accepted exported leachate volume divided by qualifying incoming cohort kilograms.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_compost_water_exits`
- Sources: `ea-hightown-permit`, `ea-biowaste-emissions`

###### Compost process effluent transferred to sewer treatment (`sewered_process_effluent`)

Record only when the site has an evidenced sewer route; use the actual volume, consent and receiving treatment. Track the actual composition and keep the complete sewer handoff separate from direct freshwater releases. Do not add separately transferred portions or independently re-report constituent masses as a direct site release.

- Selected flow: Compost process effluent transferred to sewer treatment
- Flow property / unit: Volume / m3
- Amount rule: Transferred effluent volume divided by qualifying incoming cohort kilograms.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_compost_water_exits`
- Sources: `ea-biowaste-emissions`, `ea-biowaste-efficiency`

###### Spent bark filter media transferred separately as waste (`spent_bark_biofilter_media`)

Use only for documented spent bark media actually removed from an in-scope biofilter and accepted in a separate waste consignment. Use wet net mass received and the actual management route. Keep any reused, retained or internally returned material in the stock ledger. For mixed filter media use the actual verified waste identity without duplicating the blended quantity.

- Selected flow: Spent bark biofilter media from compost ventilation
- Flow property / unit: Mass / kg
- Amount rule: Attributed separately received wet kg divided by qualifying incoming cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_control_media_and_air`
- Sources: `ea-biowaste-emissions`; `sepa-composting-bat`

###### Spent aqueous air-scrubber liquor transferred separately (`exported_spent_air_scrubber_liquor`)

Use when aqueous spent liquor from actual air abatement is received as a separate external waste transfer. Record the real liquid identity and receiver including reagent and composition evidence. A separate consignment quantity excludes sewer transfers, which are recorded at the actual sewer exit, and liquor already counted in any combined liquid consignment. Internal reuse or a treated-air sample cannot establish a liquid handoff.

- Selected flow: Separately transferred spent aqueous liquor from compost air scrubbing
- Flow property / unit: Volume / m3
- Amount rule: Attributed accepted separate scrubber-liquor m3 divided by qualifying incoming cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_compost_water_exits`
- Sources: `ea-biowaste-emissions`; `sepa-composting-bat`

##### Elementary flows

###### Biogenic methane to air (`biogenic_methane_air`)

Use site evidence of final biological air releases during treatment, maturation and storage, including actual control outlets, any bypass and separate diffuse pathways. Keep engine methane and internally captured gas outside this card. Use disjoint estimates.

- Selected flow: Biogenic methane to air
- Flow property / unit: Mass / kg
- Amount rule: Net attributed biogenic methane mass divided by qualifying incoming cohort kilograms.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_control_media_and_air`
- Sources: `fredenslund-2026-garden-emissions`, `ea-biowaste-emissions`

###### Nitrous oxide to air from compost treatment (`nitrous_oxide_air`)

Report compound mass for the biological source or evidenced air-treatment release. Match measured or modeled coverage to actual treatment and storage phases and keep engine nitrous oxide separate.

- Selected flow: Nitrous oxide to air from compost treatment
- Flow property / unit: Mass / kg
- Amount rule: Net attributed nitrous oxide mass divided by qualifying incoming cohort kilograms.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_control_media_and_air`
- Sources: `fredenslund-2026-garden-emissions`, `andersen-2010-garden-inventory`

###### Biogenic carbon dioxide to air (`biogenic_carbon_dioxide_air`)

Use defensible biological-process site emissions or validated carbon-accounting evidence. Record biogenic origin and uncertainty. Keep biogenic carbon released by diesel combustion outside this card. Preserve the physical exchange independently of the study's characterization.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Net attributed biogenic carbon dioxide mass divided by qualifying incoming cohort kilograms.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_control_media_and_air`
- Sources: `andersen-2010-garden-inventory`, `ea-biowaste-emissions`

###### Ammonia to air (`ammonia_air`)

Record measured or justified site-specific ammonia leaving the process boundary after applicable controls, including relevant uncovered diffuse contributions.

- Selected flow: Ammonia to air
- Flow property / unit: Mass / kg
- Amount rule: Net attributed ammonia mass divided by qualifying incoming cohort kilograms.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_control_media_and_air`
- Sources: `ea-biowaste-emissions`, `andersen-2010-garden-inventory`

###### Fossil carbon dioxide to air from onsite diesel combustion (`fossil_carbon_dioxide_air`)

Account for actual attributable onsite diesel combustion using compatible measured exhaust or actual burned fuel and its documented fossil-carbon basis. Reconcile common windows with biogenic carbon and linked full-use coverage.

- Selected flow: Fossil carbon dioxide to air from onsite diesel combustion
- Flow property / unit: Mass / kg
- Amount rule: Net attributable fossil carbon dioxide mass divided by qualifying incoming cohort kilograms.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_compost_engine_activity`
- Sources: `ea-biowaste-efficiency`, `ea-biowaste-emissions`, `andersen-2010-garden-inventory`, `ipcc-mobile-combustion-2006`, `epa-mobile-ghg`

###### Nitrate to freshwater from direct discharge (`nitrate_surface_water`)

Use only for a verified direct freshwater outlet and separately identified nitrate. Pair representative concentration and actual discharged volume. Convert nitrate-N by the nitrate-to-nitrogen molar mass ratio where needed. Do not treat combined nitrate-plus-nitrite or total nitrogen as nitrate, or duplicate coverage already reported elsewhere.

- Selected flow: Nitrate to freshwater from direct discharge
- Flow property / unit: Mass / kg
- Amount rule: Net nitrate ion mass at the direct discharge divided by qualifying incoming cohort kilograms.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_compost_water_exits`
- Sources: `ea-biowaste-emissions`, `andersen-2010-garden-inventory`, `epa-method-3000`

###### Biogenic carbon dioxide from onsite diesel equipment (`diesel_biogenic_co2_air`)

Use for the evidenced biogenic exhaust fraction only. Require the actual fuel blend and documented biogenic carbon basis. Balance fossil and biogenic fractions to the same total CO2 using disjoint carbon amounts. Use only for documented engines and segments attributable to the qualifying treatment route.

- Selected flow: Biogenic carbon dioxide from onsite diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust biogenic carbon dioxide kg divided by qualifying incoming cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_compost_engine_activity`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`

###### Methane from onsite diesel equipment (`diesel_ch4_air`)

Use source-specific CH4 measurement or an activity and factor matched to the actual engine, fuel and operating mode. Keep exhaust distinct from any noncombustion release. Use only for documented engines and segments attributable to the qualifying treatment route.

- Selected flow: Methane from onsite diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust methane kg divided by qualifying incoming cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_compost_engine_activity`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`

###### Nitrous oxide from onsite diesel equipment (`diesel_n2o_air`)

Use source-specific N2O measurement or a matched factor and activity explicitly covering this engine and duty. MOVES nonroad results do not include N2O. Keep an uncovered amount unresolved. Use only for documented engines and segments attributable to the qualifying treatment route.

- Selected flow: Nitrous oxide from onsite diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust nitrous oxide kg divided by qualifying incoming cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_compost_engine_activity`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`; `epa-moves6-overview-2026`

###### Carbon monoxide from onsite diesel equipment (`diesel_co_air`)

Use pollutant-specific exhaust evidence covering the actual engine controls, cold or warm state, and load. Keep measurements of other CO sources separate. Use only for documented engines and segments attributable to the qualifying treatment route.

- Selected flow: Carbon monoxide from onsite diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust carbon monoxide kg divided by qualifying incoming cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_compost_engine_activity`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`

###### Nitrogen oxides expressed as nitrogen dioxide from onsite diesel equipment (`diesel_nox_air`)

Use only for an aggregate exhaust result with a documented compatible NO2-equivalent mass basis. Do not substitute it for released NO2 alone, or sum it with NO or NO2 amounts covering the same exhaust. Where reporting individual species, use measured or validated separate species and disjoint coverage. Use only for documented engines and segments attributable to the qualifying treatment route.

- Selected flow: Nitrogen oxides expressed as nitrogen dioxide from onsite diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust nitrogen oxides expressed as nitrogen dioxide kg divided by qualifying incoming cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_compost_engine_activity`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`

###### Sulfur dioxide from onsite diesel equipment (`diesel_so2_air`)

Use measured SO2 or a matched method with the actual fuel sulfur and documented sulfur conversion and control coverage. A fuel purchase or limit does not establish SO2 released. Use only for documented engines and segments attributable to the qualifying treatment route.

- Selected flow: Sulfur dioxide from onsite diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust sulfur dioxide kg divided by qualifying incoming cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_compost_engine_activity`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`

###### Exhaust particulate matter no larger than 2.5 micrometres from onsite diesel equipment (`diesel_pm25_air`)

Use only the measured or modeled exhaust PM2.5 fraction on the method's compatible aerodynamic cut and filterable or condensable basis. Record aftertreatment and regeneration where relevant. Exclude abrasion and resuspension. Do not sum overlapping particle size fractions or count separately reported constituents twice. Use only for documented engines and segments attributable to the qualifying treatment route.

- Selected flow: Exhaust particulate matter no larger than 2.5 micrometres from onsite diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust PM2.5 kg divided by qualifying incoming cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_compost_engine_activity`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`

###### Filterable PM10 from compost handling to outdoor air (`compost_handling_filterable_pm10`)

Use a documented mass for the non-exhaust filterable PM10 from applicable shredding, turning or screening reaching outdoor air after actual controls. Resolve any overlapping biological-process, fugitive, channelled and exhaust monitoring before reporting. Separate retained dust and actual waste transfers, and preserve a gap when dust measurements cover only worker exposure, odour or ambient bioaerosol counts. Do not substitute total particulate matter or add nested particulate fractions.

- Selected flow: Non-exhaust filterable compost-handling PM10 to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributed outdoor filterable handling PM10 kg divided by qualifying incoming cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_control_media_and_air`
- Sources: `ea-biowaste-emissions`; `sepa-composting-bat`; `epa-method-201a`

###### Hydrogen sulfide from compost treatment or air control (`compost_process_hydrogen_sulfide_air`)

Record species-resolved mass only where an actual process outlet or separately evidenced diffuse release is identified. Cover final post-control air, any quantified bypass and disjoint fugitive sources. An inlet-control sample, odor reading or total sulfur measurement does not show emitted hydrogen sulfide.

- Selected flow: Hydrogen sulfide from compost treatment and air controls to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed hydrogen sulfide actually released to air in kg divided by qualifying incoming cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_control_media_and_air`
- Sources: `ea-biowaste-emissions`; `sepa-composting-bat`

###### Dissolved ammonium in direct freshwater discharge (`ammonium_surface_water`)

Use only when an actual attributable direct freshwater outfall and a representative matched sample and water volume are verified. Report dissolved NH4+ only on an ion-specific analytical basis backed by the laboratory. If the ion is specifically reported as NH4-N, convert its nitrogen basis to ion mass. A bulk ammonia-nitrogen or total ammoniacal nitrogen result may cover both NH3 and NH4+ and does not establish the ammonium quantity. Keep received sewer and tankered liquids outside this exchange.

- Selected flow: Dissolved ammonium to freshwater
- Flow property / unit: Mass / kg
- Amount rule: Verified directly discharged dissolved ammonium kg divided by qualifying incoming cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_compost_water_exits`
- Sources: `ea-biowaste-emissions`; `iso-14911-dissolved-cations`

###### Nitrite in direct freshwater discharge (`nitrite_surface_water`)

Use only when an actual attributable direct freshwater outfall and a representative matched sample and water volume are verified. Use laboratory-resolved nitrite on its compound or reported nitrite-as-N basis. Combined nitrate-plus-nitrite and total nitrogen data do not by themselves identify nitrite. Exclude separately accounted dissolved nitrogen coverage from any overlapping aggregate exchange. Keep received sewer and tankered liquids outside this exchange.

- Selected flow: Nitrite to freshwater
- Flow property / unit: Mass / kg
- Amount rule: Verified directly discharged nitrite kg divided by qualifying incoming cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_compost_water_exits`
- Sources: `ea-biowaste-emissions`; `epa-method-3000`

###### Dissolved orthophosphate expressed as PO4 in direct freshwater discharge (`orthophosphate_surface_water`)

Use only when an actual attributable direct freshwater outfall and a representative matched sample and water volume are verified. Use dissolved orthophosphate identified by a compatible analytical method, retaining the filter and assay basis. Convert P to PO4-equivalent mass only for that identified quantity. Do not use total P or a non-matching dissolved-reactive-P method as an equivalent. PO4 is the analytical reporting basis and does not assert aqueous ionic speciation. Keep received sewer and tankered liquids outside this exchange.

- Selected flow: Dissolved orthophosphate expressed as PO4 to freshwater
- Flow property / unit: Mass / kg
- Amount rule: Verified directly discharged dissolved orthophosphate expressed as po4 kg divided by qualifying incoming cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_compost_water_exits`
- Sources: `ea-biowaste-emissions`; `epa-method-3000`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_direct` | Shared assets and operations | Assign direct site records first. For shared equipment use metered energy or recorded activity with validated intensity; for genuinely shared areas or water systems use a documented causal driver for the relevant period and demonstrate reconciliation to totals. Separate resources consumed by retained opening or closing cohorts and by other treatment contracts or waste routes. Reject an unsupported remainder or wet-mass split across dissimilar routes. | `ea-biowaste-efficiency`, `andersen-2010-garden-inventory` |
| `allocation_outputs` | Accepted compost, waste and service | The baseline assigns attributable foreground burdens to the commissioned treatment service. Track the physical compost, its custody, acceptance and legal status separately. Assign external residual management once and identify responsibility and model links. A study that treats verified marketable compost as a joint product must document its declared allocation convention and sensitivity, with all shares reconciling to the same underlying inventory. | `ea-biowaste-outputs`, `ea-compost-resource-framework`, `andersen-2010-garden-inventory` |
| `allocation_no_credit` | Comparative or expanded studies | Keep avoided landfill, substituted fertilizer or other displaced goods, and carbon storage claims outside the baseline service inventory. A separately reported scenario needs matched functions, substantiated fate, applicable rules and a single attribution of every credit, with no overlap with co-product allocation or downstream credits. | `ea-compost-resource-framework`, `andersen-2010-garden-inventory` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake | garden_compost_service | Contract, custody and denominator | Gate-scale and acceptance records | load and cohort IDs; origin; waste class; gross and tare; scale ID; rejected load or removed quantity; custody; fee or contract line; date and authorized route | Join calibrated scale tickets and acceptance/rejection records by unique load ID; retain separate net mass and exception records. | kg | Every incoming load and exception | Intake for closed cohorts including traceable carried-in loads | One permitted facility and authorized treatment route | Count accepted qualifying as-received net mass once, limited to the original mass attributable to a documented closed treatment cohort. | Current scale calibration and tare checks; waste characterization and custody; contract and invoice reconciliation. |
| cp_cohort | garden_compost_service | Completeness, stock and rework | Stage, stock and moisture ledger | cohort lineage; batches and split shares; dates; stage and site; wet masses; representative moisture results; opening and closing status; rework and carryover identifiers | Join operator treatment, screening and maturation completion records to incoming IDs and stock snapshots; document how split or commingled quantities are attributed. | kg; moisture mass fraction; dates | At stage transfers, each rework, reporting boundaries and closure | Full physical service cycle for the cohort | Identified cycle, storage and processing areas | Keep internal returns in the same lineage; segregate unfinished/open stock; use same-stream moisture only for dry-solids reconciliation. | Scale and stock survey methods; sampling dates and coverage; reconciled batch ledger and exception sign-off. |
| cp_disposition | garden_compost_service | Compost acceptance and all managed outputs | Weighed release, actual use or transfer record | lineage; material identity; mass or volume and basis; completion record; product/waste decision; first receiver, destination, acceptance date and evidence; authorized party; ownership | Reconcile each released shipment or authorized internal-use handoff to receiver acknowledgment, legal eligibility evidence and waste transfer records. | kg or m3 by exchange | Each disposition, rejection or return | Through first accepted disposition and residual transfers for the matched cohort | Facility dispatch or actual authorized internal-use handoff | Track accepted compost product, released waste compost, rejects and wastewater by status, quantity and destination. Reopen a reversed acceptance when closure evidence changes. | Signed release and receiver records; permit or product-status documentation; stock and quantity reconciliation. |
| cp_resources | garden_compost_service | Attributable resources and shared operations | Meter, stock, supplier and equipment-use records | meter ID and readings; billing period; purchased volumes; fuel use or returned fuel; stock changes; equipment activity; drivers and shares | Reconcile measured and billed quantities with logs for treatment, handling, storage and controls. Split purchased, recirculated and discharged water paths. | kWh; kg; m3 by exchange | Each metered interval, refuelling or accountable movement | Through the entire matched cohort with dated shared-period attribution | Applicable assets, including common equipment and controls | Subdivide direct uses first and apply audited shares only to the remaining site totals. | Meter and invoice tie-out; diesel grade and density record if converted; documented driver and residual. |
| cp_emissions | garden_compost_service | Direct releases and measurement coverage | Site emission inventory and monitoring record | species and origin; point or diffuse source; phase; exposed time and area or gas/liquid flow; background; concentration or flux; boundary discharge route; detection/quantification limits; coverage and uncertainty | Reconcile process, storage and control monitoring to actual exits; use representative measured activity and documented extrapolation with coverage and uncertainty. Separate direct discharge, sewer, tankered liquor and internal recycle. | kg per named substance; m3 for carrier flows | Each monitoring period, discharge, material event or representative campaign | All relevant stages and periods including covered and unmeasured intervals | Identified source, air compartment or liquid exit | Use non-overlapping source windows; reconcile point and diffuse or whole-site estimates before adding. Keep absent, below detection, estimated and unmeasured status distinct. | Calibration and blanks; background comparison; detection limits; integration method, sampling scope and deviation log. |
| cp_compost_engine_activity | garden_compost_service | Engine activity, fuel supply and exhaust | Equipment logs, stock and issue records, fuel and control specifications, source tests or model evidence | source and engine class, power and model year, operating work or time and start, idle or loaded modes, controls and regeneration where relevant, grade, blend and sulfur, receipts and usable stock, tank or engine readings, unburned loss and actual fate, cohort and task, applied factors and full-use coverage | Assign actual operation to eligible treatments. Record meter boundaries and reconcile stock and engine burn. Match actual engine category and duty to the characterised source, including control and fuel effects. Reconcile common equipment pools and preserve other duties separately. | L, kg, h, kWh | each duty, fuel receipt and stock interval | entire relevant cycle for the closed cohort | foreground plant and documented shared equipment | per 1 kg reference flow | identified engine and controls, calibrated meters and factor version or source tests, loss or return evidence, common-pool attribution |
| cp_control_media_and_air | garden_compost_service | Air control materials, biological and non-exhaust releases | Control work orders and media records, sampling and whole-site campaign records, waste receipts | route, phase, cohort, media and chemical identity, grade and metered or net issued quantities, lifetime and replacements, authorized receiver, equipment and controls, operating or bypass status, air flow and reference conditions, source and species basis, suitable mass, concentration or flux, exposed area and periods, uncertainty | Track actual routine and abnormal control modes. Reconcile fresh supply and replacement, distinguish final outlet and post-control and bypass releases from captured or treated streams, and attribute shared equipment by measured coverage. | kg, mg/m3, m3, h and compatible flux units | each issued or retired material and representative emissions interval | comparable source coverage through all relevant stages of closed treatment cohort | process area, treatment exhaust and actual identified outdoor paths | per 1 kg reference flow | documented media and actual fate, contemporaneous control and source measurements, tracer or other valid dispersion method where used, method limits and classified co-source coverage |
| cp_compost_water_exits | garden_compost_service | Water and liquid controls, transfers and direct discharges | Source meters, process and stormwater diagrams, stock measurements, pond and control logs, transfer and outfall records | new source quantities, feed and compost water content where measured, collected or clean precipitation runoff, liquid stocks, internal recirculation, dosing and condensate or leachate pathways, receiver identity and parcel, confirmed outfall and receiving medium, actual discharged volume, analytical basis and sample intervals | Reconcile water by source, physical pathway, cohort and phase. Distinguish control liquor, leachate, separate clean runoff and other facility wastewater. Pair representative samples with the same actual discharge intervals. Use calibration, sampling coverage and density only where appropriate. | m3, kg, mg/L | each routing or stock interval and actual handoff, discharge or sampling period | full closed cohort with overlapping water and analytical coverage recorded | facility controls, drainage, receiver or discharge interface, assigned physically to the covered route | per 1 kg reference flow | meter and quantity verification, valid receiver/compartment evidence, source isolation and analytical QA with detection limits and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| eligible_closed_mass | garden_compost_service | For each load use gross less verified tare and exclude rejected loads. Deduct measured nonqualifying input quantities only once. Sum the remaining original as-received mass attributable to the closed cohort. Use documented split weights or validated traceable shares. Leave unresolved splits and unfinished or unaccepted stocks outside the denominator. | cp_intake; cp_cohort; cp_disposition | Positive original qualifying incoming mass for the closed cohort in kg | `ea-biowaste-acceptance`, `ea-biowaste-outputs` |
| compost_fuel_supply_exhaust_basis | garden_compost_service | Reconcile opening usable fuel stock plus receipts and transfers in with closing stock, unused returns and transfers out, actual burn and separately evidenced unburned losses. Use a compatible grade-specific density if volume must be converted to kg. Metered fuel delivered or issued represents burn only where known equivalent on that basis after excluding unburned drainage, internal return, bypass or recirculation. Attributable upstream-only supply is attributable actual burn plus evidenced attributable noncombustion loss once. Record loss fate distinctly and keep other-cohort and unmanaged differences separate. For each species use attributed measured exhaust mass, or convert matched activity and multiply by its compatible factor. Use actual burn for fuel-based factors, recorded covered service hours for time-based factors and evidenced engine work for power-based factors. Match the real equipment and source class, fuel and controls including startup, loaded and idle modes as applicable. Document density or heating-value conversion, reconcile fossil and biogenic CO2 on the same exhaust carbon basis, and exclude exhaust or fuel coverage already represented by full-use equipment datasets. | Reconciled fuel, phase and equipment logs, emission measurements or applicable engine and species factors, grade and controls, linked dataset scope | Raw attributable upstream fuel kg, separately actual burn or other matched activity, and direct exhaust kg by species or compatible aggregate | `ipcc-mobile-combustion-2006`, `epa-mobile-ghg`, `epa-moves6-overview-2026`, `epa-nonroad-ci-exhaust` |
| resolve_compost_air_and_control_material | garden_compost_service | Track actual materials installed or used, excluding stock, internal moves and unused returns. Allocate documented fresh provision and accepted spent mass across evidenced treatment duty in the dated media life. Document installed or held stock awaiting replacement. Count a purchase or waste consignment once and include actual measured accepted outputs only. For process CH4, N2O, biogenic CO2, NH3 and evidenced H2S, use matched net flux over emitting area and operating time, or final measured outlet concentration multiplied by compatible discharged gas volume, with conversion to kg. Include controls that generate or convert compounds and any measured bypass. Add only separate validated diffuse mass; a whole-site result can replace its fully represented pathways once, or be split if source attribution is evidenced. Keep engine emissions, captures and biological releases disjoint. For handling PM10 use the compatible aerodynamic and filterable basis after controls and the same measured discharge conditions, or a separately validated fugitive method. Do not apply Method 201A to gas containing water droplets. Document measured and estimated windows, censored results and unresolved source attribution. | Operating phase and capture/control matrix, representative source tests and calibrated volumes or validated net flux, compatible analytical and particle basis, media, chemical and waste-transfer records | Raw attributable airborne kg by species, path and coverage, and separate fresh material and accepted waste masses | `ea-biowaste-emissions`, `sepa-composting-bat`, `fredenslund-2026-garden-emissions`, `epa-method-201a` |
| reconcile_compost_liquid_paths | garden_compost_service | In each matched time and stock compartment reconcile opening free water plus imports, collected contact runoff and net liquid released from feed or controls with closing stock, application, transfers and evidenced evaporation, moisture retention or direct discharge. Reverse internal moves when combining compartments. Separate segregated clean runoff and water that is unrelated to the eligible route. Use an actual measured or evidenced attributable share when a drain or control treats both eligible and other streams. Sum accepted tanker volumes, sewer handoffs and direct discharges as disjoint physical paths. Keep mixed consignments once under their verified identity. For an actual final direct freshwater release, multiply a representative flow-weighted concentration or a validated event concentration by matched discharge volume in m3 and divide by 1,000 for mg/L to kg. Apply a mass-ratio conversion only for a resolved analyte reported as N or P. Preserve the reported basis and do not infer species from combined nitrogen, bulk ammonia, total phosphorus or a permit limit. Use one accounting representation for overlapping analytical totals and their component species and retain aggregates as evidence where separately reported species already contribute. Preserve censored and unmeasured coverage. | Physical drainage and retention diagrams, metered waters and tank stocks, cohort and control duties, actual transfer quantities, actual receiving compartment and time-matched species analysis | Raw attributable m3 by managed liquid route, separately raw kg of each compatible direct constituent and receiving compartment, with stock and unresolved residual ledger | `ea-biowaste-emissions`, `ea-biowaste-efficiency`, `sepa-composting-bat`, `epa-method-3000`, `iso-14911-dissolved-cations` |
| align_exchange_amounts | garden_compost_service | Divide each matched attributed exchange quantity by the same positive closed-cohort qualifying incoming mass. Keep the numerator's original exchange unit. Retain in-scope handling and reject burdens attributable to the qualifying cohort without adding excluded material to its denominator. | cp_intake; cp_cohort; cp_disposition; cp_resources; cp_emissions and raw attributed quantities from the source-specific calculations | One normalized inventory per 1 kg reference flow | `ea-biowaste-efficiency`, `andersen-2010-garden-inventory` |
| reconcile_stock_and_water | garden_compost_service | Join opening stocks, receipts, treatment transfers and releases with closing measured stocks by cohort and state. For paired measurements multiply wet mass by one minus measured wet-basis moisture fraction to obtain dry solids. Record added water, recirculation, evaporation evidence and exported or discharged liquid separately. Report unresolved mass or elemental balance residuals and uncertainty without booking them as emissions or credited storage. | cp_cohort; cp_disposition; cp_resources; cp_emissions | Wet mass ledger; available dry solids or elemental balances; closure residual and uncertainty | `ea-biowaste-efficiency`, `andersen-2010-garden-inventory` |
| integrate_direct_emissions | garden_compost_service | Integrate measured net species flux over attributable area and observed time, or concentration with compatible measured carrier flow over an overlapping period. Propagate sampling, coverage and extrapolation uncertainty. Use a validated compatible method for any estimated intervals and disclose those inputs separately. When a method reports mass as carbon or nitrogen convert to compound mass on the documented stoichiometric basis. | cp_cohort; cp_emissions | Per-substance mass by release path, plus coverage and uncertainty | `ea-biowaste-emissions`, `fredenslund-2026-garden-emissions`, `andersen-2010-garden-inventory` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_linkage | Eligibility and completion | Demonstrate positive closed-cohort mass with one gate record per load and traceable attribution through actual accepted disposition. A permit, payment, nominal capacity or delivery ticket alone is insufficient. | Contract and permit combination; weighed intake; batch completion and signed acceptance. |
| dq_matched_coverage | Inventory representativeness | Match numerator and denominator across the complete cohort window, including attributable opening stock and rework. Keep prior or later cohorts with separately attributable burdens. | Cohort dates, stock crossover, activity attribution, monitoring calendar and offsets. |
| dq_environment | Environmental representativeness | Document observed and modelled portions of climate-relevant air emissions and each material release route by site, state and season. Record instrumentation, uncertainty and missing sources; justify why any declared absence follows from documented site design or evidence. | Monitoring and discharge records, validation and applicability of any estimates, control status, and exception ledger. |
| dq_denomination | Measurement uncertainty | Document calibrated mass precision, measured contamination or supported split attribution, moisture uncertainty when used, and any uncertainty carried to the normalized inventory. Reconcile cross-boundary and recirculated amounts against actual site records. | Calibration and moisture sample record; stock and split residuals; metering or invoice tie-outs. |

The field studies identify actual methane and nitrous oxide emissions from open garden-waste composting and show sensitivity to sampling and site coverage. They support requiring measured or demonstrably matched evidence. Their whole-site boundaries, stocks, denominator and control conditions must be checked against the declared closed cohort before use. The cited records provide no transferable default amounts or cross-route quantitative ranges for this reference flow.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validation_scope` | Applicability and identity | Reject this PCR for ineligible input or route. Require permit activity and intake classification, actual site and actor, service charge, separate custody and completed authorized disposition. Keep the service output, incoming waste and physical compost output identities distinct. | `unsd-cpc-3-0-notes`, `ea-biowaste-acceptance`, `ea-biowaste-outputs` |
| `validation_cohort` | Denominator and attribution | Reject zero or negative mass, duplicate tickets, unresolved mixed-feed shares and normalization using compost yield, billing totals or unmatched throughput. Reconcile each numerator to the same positive closed-cohort denominator and demonstrate the disposition and stock balance. | `ea-biowaste-acceptance`, `ea-biowaste-efficiency`, `andersen-2010-garden-inventory` |
| `validation_fate` | Waste, product and liquids | Verify distinct product-status evidence or authorized waste destination and actual acceptance. Check that separately managed material and wastewater are counted once. Link a material transfer to its receiving process where in study scope and inventory actual environmental discharges as releases. | `ea-biowaste-outputs`, `ea-compost-resource-framework`, `ea-biowaste-emissions` |
| `validation_coverage` | Model limitations | Flag unresolved identities and measurement gaps. Mark validation incomplete when material emissions, controls, quantities or their representativeness lack evidence. Require datasheet completeness, a documented causal allocation basis and explicit scenario boundaries. Reject silent zeroes, double-counted onsite energy or emissions, and baseline avoided-burden credits. | `ea-biowaste-emissions`, `ea-biowaste-efficiency`, `fredenslund-2026-garden-emissions` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` or `background_dataset` for the defined completed treatment service once qualified. |
| downstream_use | Link the treatment service once at the facility acceptance boundary; connect any separately represented collection, hauling, residual disposal and downstream compost use through their distinct exchanges. |
| allowed_use | Geographically and temporally representative, evidenced aerobic treatment for the same garden feed, route, environmental controls and first disposition basis. |
| excluded_use | Unresolved or mixed feed treatment, intake or sorting only, anaerobic and landfill routes, merchant compost products, compost use, and generic emission factors for other sites. |
| required_metadata | Site, period, permit/activity, geography, paid service and custody, eligibility code or equivalent, open/enclosed route, collection basis and stock ledger, completion/fate, product decision, allocation and separate transport/disposal links. |
| required_quality_disclosure | Monitoring completeness by species and path, missing identities, calibration and measured-versus-estimated quantities, matched cohort/carryover, stock and balance uncertainty, coverage of water, energy and emissions, and any excluded downstream scenarios. |
| update_trigger | Change in feed eligibility, permit or activity, control/monitoring or seasonal coverage, throughput attribution, material fate, allocation basis or dataset identity. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-0-notes | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=516 | CPC 3.0 Explanatory Notes p. 516; narrower analogous biological waste treatment. |
| sefton-composting-award | official_guidance | https://modgov.sefton.gov.uk/documents/s124914/Green%2BWaste%2BComposting%2BContract%2BExtension%2B202627.pdf | Sefton Cabinet report §§1–2; 2019 SED award, separate garden-waste composting and a per-tonne gate fee. |
| lancashire-composting-award | official_guidance | https://www.sell2wales.gov.wales/search/show/search_view.aspx?ID=JUN628558&catID= | Lancashire County Council UK6 call-off award notice, OCID ocds-h6vhtk-06b787; paid-service scope and source-separated green feed. |
| lancashire-composting-payment | official_guidance | https://payments-transparency-register.supplier-information.find-tender.service.gov.uk/Home/Details/30ce249e-3686-468c-95b4-9b0ae8a37b8a | UK payment register, Lancashire contract 6; payment to Resource Recycling Solutions for acceptance and composting. |
| ea-hightown-permit | standard | https://assets.publishing.service.gov.uk/media/5a82d183ed915d74e3403b9b/Application_Bespoke_-_Issue_Notice.pdf | Environment Agency permit EPR/MP3135DF, schedule 1 and table S2.2; SED site authorization, plant-only entry and handling scope. |
| ea-iron-house-permit | standard | https://assets.publishing.service.gov.uk/media/68aedc8fbceafd8d0d96a205/Application_Variation_V005_-_Notice_Issued_-_19.08.2025.pdf | Environment Agency permit EPR/QB3036RB/V005, table S2.2; Resource Recycling Solutions open route and plant-only entry. |
| ea-biowaste-acceptance | official_guidance | https://www.gov.uk/guidance/biological-waste-treatment-appropriate-measures-for-permitted-facilities/6-waste-pre-acceptance-acceptance-and-tracking | Environment Agency guidance on documented acceptance, weights and material tracking in permitted biological facilities. |
| ea-biowaste-treatment | official_guidance | https://www.gov.uk/guidance/biological-waste-treatment-appropriate-measures-for-permitted-facilities/8-waste-treatment | Environment Agency guidance on identifying the permitted aerobic treatment route and demonstrating completion. |
| ea-biowaste-outputs | official_guidance | https://www.gov.uk/guidance/biological-waste-treatment-appropriate-measures-for-permitted-facilities/9-outputs | Environment Agency guidance on output tracking, product status and off-specification material. |
| ea-compost-resource-framework | official_guidance | https://www.gov.uk/guidance/compost-from-waste-resource-framework | Environment Agency framework for verifying when compost from segregated waste can have product status in England. |
| ea-biowaste-emissions | official_guidance | https://www.gov.uk/guidance/biological-waste-treatment-appropriate-measures-for-permitted-facilities/11-emissions-control | Environment Agency guidance §§11.1–11.2, 11.6–11.8 and 11.12, covering pathway inventories, biofilters, control materials, and actual channelled, diffuse, transfer and ambient discharge monitoring. |
| ea-biowaste-efficiency | official_guidance | https://www.gov.uk/guidance/biological-waste-treatment-appropriate-measures-for-permitted-facilities/12-process-efficiency | Environment Agency guidance on observed water, energy, material and residue quantities and balancing. |
| andersen-2010-garden-inventory | literature | https://journals.sagepub.com/doi/10.1177/0734242X09360216 | Aarhus garden-waste facility foreground LCI; supports measurement of diesel, electricity and mass and substance balances; single-site applicability. |
| fredenslund-2026-garden-emissions | literature | https://orbit.dtu.dk/en/publications/methane-and-nitrous-oxide-emission-factors-from-full-scale-garden/ | Study abstract for DOI 10.1177/0734242X261424609. Documents tracer-based whole-site methane and nitrous oxide derived using measured chamber ratios. Use for method coverage, with site-specific emission amounts required. |
| ipcc-mobile-combustion-2006 | official_guidance | [2006 IPCC Guidelines, Volume 2, Chapter 3, §§3.2.1 and 3.3.1](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | Road and nonroad GHG methods, by actual source and activity basis. No default factor is selected by this PCR. |
| epa-mobile-ghg | official_guidance | [U.S. EPA, Direct Emissions from Mobile Combustion Sources, §§2.1–2.4 and 4](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Road and nonroad CO2, CH4 and N2O methods, biogenic carbon and measured activity, and reconciliation of fuel purchases versus combustion. |
| epa-moves6-overview-2026 | method_factor | [U.S. EPA, Overview of MOVES6, EPA-420-R-26-005, Table 1-1 and §§3.1–3.3, 4.1](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | Pollutant coverage by model and source, and separate running, start and idle modes. Nonroad N2O requires other compatible evidence. No local rates are transferred. |
| epa-nonroad-ci-exhaust | method_factor | [U.S. EPA, Exhaust and Crankcase Emission Factors for Nonroad Compression-Ignition Engines in MOVES3.0.2, §§2 and 4–6](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | Documents nonroad engine power, model year, control, modeled pollutants and activity basis. Use any factor only when applicability and version are demonstrated. |
| sepa-composting-bat | official_guidance | [SEPA, Guidance on Best Available Techniques for Composting, §§3.6.1–3.6.2, 4.7–4.8](https://www.sepa.gov.uk/media/163328/bat_for_composting.pdf) | Describes compost biofilter media, including bark, gas conditioning, dust control, maintenance and drainage. Supplies no qualifying site amounts or mandatory configuration. |
| epa-method-201a | method_factor | [US EPA Method 201A, Determination of PM10 and PM2.5 Emissions from Stationary Sources, §§1–3](https://www.epa.gov/sites/default/files/2019-08/documents/method_201a_0.pdf) | Defines filterable particle size fractions and limitations for source tests, including gas containing water droplets. The method does not quantify fugitive sources. |
| epa-method-3000 | method_factor | [US EPA Method 300.0, Revision 2.1, Determination of Inorganic Anions by Ion Chromatography, §§1 and 7](https://www.epa.gov/sites/production/files/2015-08/documents/method_300-0_rev_2-1_1993.pdf) | Separates nitrate, nitrite and orthophosphate with explicit N or P reporting standards. Verify actual method and matrix applicability and no inferred release. |
| iso-14911-dissolved-cations | standard | [ISO 14911:1998, water quality by ion chromatography, public scope](https://www.iso.org/standard/25591.html) | The public description identifies dissolved NH4+ as an analyte for water and wastewater. Verify the analytical method and coverage in site records. |
