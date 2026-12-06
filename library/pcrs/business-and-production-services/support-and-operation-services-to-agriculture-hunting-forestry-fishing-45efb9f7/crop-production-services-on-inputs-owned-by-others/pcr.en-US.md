---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.crop-production-services-on-inputs-owned-by-others
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract operation of a rain-fed winter feed barley production unit

## 1. Scope and Applicability

This PCR covers paid operation of one identified winter feed barley production unit on existing rain-fed mineral arable land. The commissioning farmer retains the land interest, ownership of agricultural inputs and the crop, and the risk of farming on their own account. The contractor organizes and carries out the agreed field programme as a service and is paid under that contract. Record who procures, owns and uses each input, who directs and performs operations, how remuneration works and who owns and receives grain and straw. A contractor's fee, any agreed performance payment and the farmer's crop proceeds are separate records. The AHDB and Scottish Farm Advisory Service examples establish the distinction in commercial roles. The actual contract establishes eligibility for this PCR.

The service starts at documented handover of the identified fields and starting field condition, including attributable mobilization for the first operation. It covers establishment, management through overwintering and grain maturity, combine harvest, in-machine separation, movement within the farm and the first physical handoff of accepted bulk grain at the agreed farm gate. Use actual passes, missed areas and failed work in that season. Contracted straw collection belongs within the gate only where included in the same full-cycle service and completed by grain handoff. Record its custody and destination independently.

CPC 3.0 subclass 86113 includes fee-based or contracted operation of a crop production unit. This PCR covers a narrower route within that subclass. Isolated field support such as separately sold drilling, spraying or harvesting is covered by 86119. Preparation for primary markets after harvest belongs to 86111 and treatment for seed propagation belongs to 86112. Tenant and other own-account growers produce crop goods, including non-seed barley under its separate goods scope. This route ends before separately performed drying, cleaning, storage and off-farm transport. It excludes seed or malting barley, spring barley, irrigated crops, organic soils, newly converted land and downstream feed processing.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.crop-production-services-on-inputs-owned-by-others |
| classification_refs | CPC 3.0 86113, narrower route within Crop production services on inputs owned by others |
| covered_products | Full-cycle paid operation of one identified rain-fed winter feed barley production unit on existing mineral arable land using farmer-owned production inputs |
| excluded_products | Independent field support; primary-market conditioning; propagation seed processing; own-account crop goods; other barley routes and crops; drying, storage, off-farm transport and feed processing beyond the gate |
| representative_product | Contractor-operated winter feed barley cycle from field handover through accepted farm-gate handoff on the farmer's account |
| production_route | Field intake and establishment; overwintering and crop management; combine harvest and on-farm transfer to accepted handoff |
| market_state | Documented completion of the contracted crop operation at the first physical transfer of accepted bulk grain at the farm gate. The grain remains farmer-owned through that point. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Contract operation of the identified farmer-owned winter feed barley production unit for one full crop cycle through accepted farm-gate handoff |
| How much | Service represented by 1 kg of accepted net winter feed barley grain measured as received at that gate on the recorded wet-basis moisture |
| How well | Complete the agreed field programme and document bulk feed grain acceptance against the actual contract and the farmer's or designated receiver's handoff record |
| How long or cycle | One identified crop season from the agreed starting field condition through first accepted physical handoff of the eligible lots |
| reference_flow_link | barley_operation_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract operation of a rain-fed winter feed barley production unit |
| Reference flow property | Mass 93a60a56-a3c8-11da-a746-0800200b9a66 |
| Reference unit group | Units of mass 93a60a57-a4c8-11da-a746-0800200c9a66 |
| Reference unit | kg |
| Required qualifiers | contract scope and remuneration basis; farmer and contractor economic roles; ownership and custody of inputs, grain and straw; unit and field identifiers; region and season; winter feed variety and starting land and soil condition; rain-fed status and crop history; unique planted, harvested and failed area; acceptance criteria and results; gate and receiver identity; accepted as-received net mass and measured wet-basis moisture; rejected or pending lots and straw fate |

Declare the qualifiers in metadata or linked site records. The accepted grain weight measures the amount of service delivered. The physical grain transfer belongs to a separate custody record. State the moisture distribution of the accepted lots and the accepted-mass-weighted moisture for any combined result. Apply comparisons only to compatible gate, quality, moisture and system boundaries.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_mass_basis | Reference service and all inventory rows | Accepted net grain mass as received | kg | Use per 1 kg reference flow. Subtract measured tare and separately evidenced non-grain mass where still included in the scale weight for an accepted grain portion. Count each eligible accepted portion once, with corresponding wet-basis moisture. Keep rejection, samples, spill and unresolved stocks out of the denominator and account for their burden. |
| wet_basis | Grain handoff, stocks and losses | Ratio of water mass to wet grain sample mass | kg/kg | Preserve each reading, representative lot sample, calibrated method and timing. Divide wet-basis percent by 100 for a fraction. Use dry matter only to reconcile mass across differing moisture states. The declared service denominator remains measured as-received net mass. |
| nutrient_basis | Applied nutrient products and soil emissions | Product mass and nutrient mass | kg product and kg N | Derive component mass from actual product mass and documented composition on a compatible basis. Retain material, form, lot and dry or wet basis, and distinguish applied nutrient mass from emissions and plant uptake. |
| carrier_basis | Equipment fuel | Fuel mass and energy | kg and MJ | Preserve measured fuel mass or volume and the documented density and temperature used to convert it. Use lower heating value only when needed for a factor expressed per unit energy, and retain the carrier-specific source and basis. |
| area_basis | Occupation, operation coverage and activity | Unique area and duration | ha and days | Reconcile disjoint field area by physical disposition. Repeated passes increase activity quantities. Occupation uses actual area and time, with any unit conversion visible. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Existing identified rain-fed mineral arable land at handover for the contracted winter feed barley season, with field history, opening stocks and initial condition documented before the first attributable operation |
| starting_condition_role | Farmer provides the agricultural means of production. Trace the field, land occupation, opening stocks and actual issues; do not count a finished crop as a starting input. |
| product_classification_scope | CPC 3.0 86113, contracted full-season operation of the declared winter feed barley production unit through accepted farm-gate handoff |
| recursive_input_rule | Assign subcontracted in-scope work by actual operation and field-season. Use either its disaggregated service evidence or its compatible complete inventory once. Detect overlaps with recorded operation, input and emission ledgers, including recurring services under this PCR. |
| upstream_dataset_requirement | Link compatible supply for actual seed, individual agricultural products, fuels and other attributable inputs, and equipment where material; declare transport and maintenance coverage. Preserve farmer-provided input burdens by documented links. An integrated crop-goods model must reuse the matched field inventory once. |
| disclosure | Declare field and site identifiers, ownership and work split, gate location and acceptance, production year, crop and land history, soil and rainfall context, machinery, supplied inputs, off-site links, residue fate, emission coverage and data gaps. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| season_gate | All eligible contracts | Include attributable mobilization, field survey, any seedbed operations, drilling, overwintering and in-season management, actual crop-protection and nutrient operations, harvest and farm transfer, including repeat work before accepted handoff. Assign each journey and work log once. End at the first physical transfer of eligible accepted grain before subsequent drying, storage, off-farm haul or processing. | un-cpc-86113, ahdb-contract-farming, fas-contract-farming, ahdb-barley-growth |
| input_custody | Customer-supplied production inputs | Trace issued and applied seed, fertilizer and crop-protection products by actual identity, quantity and field; reconcile stock changes and transfers. Include attributable supply burdens irrespective of payer. Treat grain and any released straw as physical custody; the verified service is the only quantitative reference. | un-cpc-86113, fas-contract-farming |
| field_release | Managed soil, input application and machinery | Include material direct soil emissions and each attributable indirect N2O pathway in a declared upstream, site or downstream modelling location with one accounting owner. Use applicable evidence for volatilization, runoff, leaching and individual pesticide substances by receiving compartment; use supported carbon stock methods where material and retain residue-affected time and attribution across seasons. Separate engine exhaust, field releases and manufacture of inputs. | ipcc-soils-2019, ipcc-mobile-2006 |
| water_and_land | Documented site conditions | Record occupation, soil and previous crop, harvest year and weather evidence. Record rainfall as growing context and any consumed operational water as a separate source-specific input. If routine or rescue irrigation occurs or field history contradicts scope, evaluate the cohort separately outside this rain-fed route. | ahdb-barley-growth, ipcc-soils-2019 |
| terminal_fates | Harvest and closing compliance | Log pre-gate losses, rejected grain, retained residues, actual removed straw, held-over grain and waste destinations with identities, quantities, timing and transfer evidence. A partial acceptance at the gate qualifies only its accepted grain for the denominator while remaining in-scope burden stays in the season numerator as applicable. | ahdb-barley-growth, ipcc-soils-2019 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| establishment | Field takeover and crop establishment | required | Identified suitable rain-fed fields enter a whole-season paid contract | Check field and input custody, prepare actual seedbed and establish winter crop | per 1 kg reference flow |
| growing | Overwintering, field management and soil accounting | required | Follow the identified cohort and include conditional exchanges only with applicable route evidence | Record growth, actual nutrient and crop protection inputs, site emissions and residue attribution | per 1 kg reference flow |
| machinery | Attributable equipment operation and support | required | Log and attribute actual equipment use from mobilization through gate; retain physical substage key | Consolidate machinery supply inputs and direct combustion separately from soil emissions | per 1 kg reference flow |
| harvest_handoff | Harvest, residue handling and first accepted grain handoff | required | Trace crop and co-materials to mutually exclusive fates and verify eligible lots at farm gate | Keep sole completed service reference and physical custody evidence distinct | per 1 kg reference flow |

Inventory cards specify atomic examples within the declared route. Add one separate exchange for every other actual formulation, fuel, operational water source, released compound and receiving compartment, or waste stream in the same process. Keep commercial product and emitted-substance identities distinct. Site ledgers apply even when the selected native exchange lacks an identity. Exchange links may be populated after its native identity and protocol applicability have been verified.

### Process: Field takeover and crop establishment (`establishment`)

#### Inputs

##### Elementary flows

###### Occupation, arable land (`arable_occupation`)

Represent only the contracted crop's attributable share of occupation on existing arable land.

- Selected flow: Occupation, arable land
- Flow property / unit: Area × time / m2·yr
- Amount rule: Calculate distinct contracted field area over the attributable period from area and dated land records. Match background land-use coverage and preserve the prior land condition.
- Value mode: Foreground calculation (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ahdb-barley-growth`

##### Product flows

###### Winter feed barley seed for sowing (`barley_seed_sown`)

Farmer-owned sowing seed enters the crop establishment process when actually drilled.

- Selected flow: Winter feed barley seed for sowing
- Flow property / unit: Mass / kg
- Amount rule: Reconcile sown seed from actual cultivar lot issues, unused returns and repeated sowing. Keep any treatment on seed explicit without duplicating supply.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ahdb-barley-growth`

### Process: Overwintering, field management and soil accounting (`growing`)

#### Inputs

##### Product flows

###### Granular ammonium nitrate fertilizer (`ammonium_nitrate_input`)

This card represents one mineral nitrogen fertilizer product crossing into the field operation.

- Selected flow: Granular ammonium nitrate fertilizer
- Flow property / unit: Mass / kg
- Amount rule: Use only for this documented product. Record applied formulated mass and actual nutrient fraction; retain other grades and fertilizers as distinct exchanges.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-soils-2019`

###### Granular urea fertilizer (`urea_input`)

Urea is a separate field input from ammonium nitrate and produces its own field carbon accounting record.

- Selected flow: Granular urea fertilizer
- Flow property / unit: Mass / kg
- Amount rule: Use only when this product is actually applied. Preserve its composition, applied mass, field and time for nitrogen and carbon accounting.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-soils-2019`

###### Ground calcitic limestone for agricultural liming (`calcitic_lime_input`)

A calcitic mineral amendment enters when justified by a recorded operation within the attributed season.

- Selected flow: Ground calcitic limestone for agricultural liming
- Flow property / unit: Mass / kg
- Amount rule: Record actual applied product and carbonate composition, with traceable time and field shares if the application serves several crop cycles.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-soils-2019`

###### Mains water for field spraying (`operational_mains_water`)

Water drawn from the mains for actual spraying has a separate supply boundary from rainfall.

- Selected flow: Mains water for field spraying
- Flow property / unit: Volume / m3
- Amount rule: Use for actual mains water mixed into field sprays, from fill records and dilution or verified meter readings. Record other water sources and uses separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ahdb-barley-growth`

###### Cattle farmyard manure (`farmyard_manure_input`)

The field receives this documented organic nutrient source when applied under the contract.

- Selected flow: Cattle farmyard manure
- Flow property / unit: Mass / kg
- Amount rule: Record actually spread as-received mass and representative moisture and N assay of the matching lot. Distinguish the supply or management boundary in the source dataset.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-soils-2019`

###### Single-active prothioconazole suspension concentrate (`prothioconazole_formulation`)

This candidate card applies only when an actual product matches the stated formulation.

- Selected flow: Single-active prothioconazole suspension concentrate
- Flow property / unit: Mass / kg
- Amount rule: Account for the mass of the actual formulated product from issue and application records with its label and lot. Document the concentration and amount applied; track other formulations in their own cards.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)

#### Outputs

##### Waste flows

###### Discarded HDPE pesticide container (`pesticide_hdpe_waste`)

The discarded container leaves the field operation through its documented treatment or recovery route.

- Selected flow: Discarded HDPE pesticide container
- Flow property / unit: Mass / kg
- Amount rule: If generated in scope, record the container mass, contamination status and documented receiving treatment. Account for rinsate and other material separately if generated.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ahdb-barley-growth`

##### Elementary flows

###### Nitrous oxide from managed soil to air (`soil_n2o_direct`)

This emission arises in the managed field soil and crosses to the atmosphere.

- Selected flow: Nitrous oxide from managed soil to air
- Flow property / unit: Mass / kg
- Amount rule: Model or measure direct soil N2O with actual documented mineral and organic N, returned residue N, soil setting and applicable method. Track equipment N2O separately.
- Value mode: Foreground calculation (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-soils-2019`

###### Nitrous oxide to air from nitrogen deposition (`soil_n2o_deposition`)

This atmospheric output represents N2O formed after deposition of attributable volatilized nitrogen.

- Selected flow: Nitrous oxide to air from nitrogen deposition
- Flow property / unit: Mass / kg
- Amount rule: Account for attributable indirect N2O from deposition of volatilized nitrogen once, at the modelling location stated in the coverage ledger. State the supporting atmospheric loss method.
- Value mode: Foreground calculation (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-soils-2019`

###### Nitrous oxide to air from aquatic nitrogen losses (`soil_n2o_leaching`)

This atmospheric output represents N2O formed after attributable aqueous nitrogen losses.

- Selected flow: Nitrous oxide to air from aquatic nitrogen losses
- Flow property / unit: Mass / kg
- Amount rule: Account for attributable indirect N2O from supported nitrogen leaching or runoff once. Preserve pathway applicability, intake basis and the assigned downstream location.
- Value mode: Foreground calculation (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-soils-2019`

###### Ammonia from field application to air (`soil_ammonia_air`)

Field volatilization can transfer ammonia to air, with source and quantity governed by site evidence.

- Selected flow: Ammonia from field application to air
- Flow property / unit: Mass / kg
- Amount rule: Retain an ammonia-specific estimate or measurement, source form and air release. Bulk volatilized N including NOx cannot establish this ammonia quantity.
- Value mode: Foreground calculation (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-soils-2019`

###### Nitrate released to groundwater (`soil_nitrate_groundwater`)

Include a groundwater exchange for nitrate only when that receiving compartment is supported.

- Selected flow: Nitrate released to groundwater
- Flow property / unit: Mass / kg
- Amount rule: Use applicable nitrate-specific leaching evidence and a documented groundwater destination. Report compound mass and retain any nitrogen-to-compound conversion. Bulk loss of N cannot establish nitrate speciation.
- Value mode: Foreground calculation (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-soils-2019`

###### Orthophosphate released to surface freshwater (`soil_orthophosphate_freshwater`)

This is one measured or modelled dissolved phosphorus species at a documented freshwater boundary.

- Selected flow: Orthophosphate released to surface freshwater
- Flow property / unit: Mass / kg
- Amount rule: Quantify only this dissolved species with supported runoff, receiving-water and speciation evidence. Capture separately evidenced particulate phosphorus or other species as their own exchanges.
- Value mode: Foreground calculation (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)

###### Prothioconazole released to agricultural soil (`field_prothioconazole_soil`)

This is one active ingredient crossing to soil under the selected fate model or direct evidence.

- Selected flow: Prothioconazole released to agricultural soil
- Flow property / unit: Mass / kg
- Amount rule: If an actual formulation contains this active ingredient, quantify its supported release to agricultural soil using explicit fate evidence for the substance and conditions. Keep product application and any release to other compartments distinct.
- Value mode: Foreground calculation (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)

###### Carbon dioxide from agricultural liming to air (`liming_carbon_dioxide`)

Carbon dioxide is released through the applicable inorganic carbon pathway of liming.

- Selected flow: Carbon dioxide from agricultural liming to air
- Flow property / unit: Mass / kg
- Amount rule: Calculate only when the actual carbonate input and applicable method warrant. Keep this origin separate from urea, engine combustion and soil carbon stock change.
- Value mode: Foreground calculation (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-soils-2019`

###### Carbon dioxide from field-applied urea to air (`urea_carbon_dioxide`)

Field release of CO2 from applied urea is accounted for at its own source.

- Selected flow: Carbon dioxide from field-applied urea to air
- Flow property / unit: Mass / kg
- Amount rule: Calculate attributable CO2 from actual urea application on the compatible method basis. Avoid overlap with upstream fertilizer production.
- Value mode: Foreground calculation (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-soils-2019`

### Process: Attributable equipment operation and support (`machinery`)

#### Inputs

##### Product flows

###### Diesel fuel (`diesel_input`)

Record the actual diesel supplied for attributable equipment work. Match the stock ledger to actual in-scope engine combustion and documented attributable handling losses. Keep unused returns and available closing stock separate.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Use attributed burned fuel plus documented attributable pre-combustion losses, without charging unused returns, carryover or out-of-scope fuel. Calculate combustion emissions on fuel actually used by the engine or the matching engine-work basis.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-mobile-2006`

###### Aqueous urea solution for field-machinery SCR (`diesel_def_input`)

Use where identified contracted equipment actually consumes aqueous urea solution in SCR inside the barley service. Verify the grade, measured dose and actual issue or stock. Keep undosed losses and unused returns on their actual ledgers.

- Selected flow: Aqueous urea solution for field-machinery SCR
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_machine_activity`
- Sources: ipcc-mobile-2006

#### Outputs

##### Elementary flows

###### Fossil carbon dioxide from diesel equipment to air (`diesel_fossil_co2`)

Attribute fossil CO2 from combusted fuel to the equipment stage.

- Selected flow: Fossil carbon dioxide from diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Use actual nonroad engine fuel consumption or representative measured exhaust for the verified fossil carbon share. Separately account for any biogenic fuel or SCR contribution if supported and reconcile against total tailpipe coverage.
- Value mode: Foreground calculation (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-mobile-2006`

###### Methane from diesel equipment to air (`diesel_methane`)

Methane that reaches air from equipment combustion is a distinct exhaust exchange.

- Selected flow: Methane from diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Use methane-specific measurement or a method matched to actual equipment, duty and fuel. Record which source categories are covered.
- Value mode: Foreground calculation (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-mobile-2006`

###### Nitrous oxide from diesel equipment to air (`diesel_n2o`)

Engine combustion N2O is recorded as an exhaust emission with independent activity support.

- Selected flow: Nitrous oxide from diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Use an exhaust-specific measurement or matched factor on the compatible fuel or duty basis. Distinguish this source from managed-soil pathways.
- Value mode: Foreground calculation (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-mobile-2006`

###### Carbon monoxide from field diesel equipment to air (`diesel_carbon_monoxide`)

Use supported emitted CO from matching eligible field engines and actual working state or compatible source measurement. Exclude separate road-carrier exhaust.

- Selected flow: Carbon monoxide from field diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Foreground calculation (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_machine_activity`
- Sources: epa-nonroad-field-ci

###### Nitrogen oxides as NO2 from field diesel equipment to air (`diesel_nitrogen_oxides`)

Apply a measured or matched engine- and aftertreatment-specific NOx result on its documented NO2 mass basis. Retain the relationship to any separately measured species without modeling the same fraction twice.

- Selected flow: Nitrogen oxides as NO2 from field diesel equipment to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Foreground calculation (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_machine_activity`
- Sources: epa-nonroad-field-ci

###### Fine diesel exhaust particulate matter from field machinery to air (`diesel_exhaust_pm25`)

Use only for the actual supported exhaust PM2.5 fraction, matching engine, duty and aftertreatment or equivalent measured basis. Keep soil and crop dust, whole particulate and overlapping fractions separate as identified observations.

- Selected flow: Fine diesel exhaust particulate matter from field machinery to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Foreground calculation (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_machine_activity`
- Sources: epa-nonroad-field-ci

###### Sulfur dioxide from field diesel combustion to air (`diesel_sulfur_dioxide`)

Use measured SO2 or a justified nonroad method using the actual combusted fuel and verified sulfur content and exhaust partition. Do not assign sulfate particulate or pre-use handling loss to gaseous SO2.

- Selected flow: Sulfur dioxide from field diesel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Foreground calculation (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_machine_activity`
- Sources: epa-nonroad-field-ci

###### Biogenic carbon dioxide from field machinery fuel combustion to air (`diesel_biogenic_co2`)

Use only for the verified biogenic carbon actually combusted from the documented blend. Use a supported carbon mass and oxidation basis and reconcile separately counted fossil fuel and reagent carbon.

- Selected flow: Biogenic carbon dioxide from field machinery fuel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Foreground calculation (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_machine_activity`
- Sources: ipcc-mobile-2006

###### Carbon dioxide from field-machinery SCR urea to air (`diesel_scr_urea_co2`)

Use where SCR actually consumes documented urea and the reagent-derived CO2 quantity is supported. Preserve a separate record from fuel carbon and field-applied fertilizer urea, and reconcile with any total tailpipe coverage.

- Selected flow: Carbon dioxide from field-machinery SCR urea to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Foreground calculation (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_machine_activity`
- Sources: ipcc-mobile-2006

### Process: Harvest, residue handling and first accepted grain handoff (`harvest_handoff`)

#### Outputs

##### Product flows

###### Contract operation of a rain-fed winter feed barley production unit (`barley_operation_service`)

The completed contract operation is the sole quantitative reference, expressed on the accepted net grain basis. Physical grain and straw transfers have separate records.

- Selected flow: Contract operation of a rain-fed winter feed barley production unit
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Generic (`generic`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `un-cpc-86113`

###### Customer-owned freshly harvested winter feed barley grain (`barley_grain_custody`)

This is the farmer-owned material physically transferred and accepted at the agreed gate.

- Selected flow: Customer-owned freshly harvested winter feed barley grain
- Flow property / unit: Mass / kg
- Amount rule: Keep actual accepted net bulk grain as a traceable physical transfer measured as received at the first handoff, separate from the operation service. Resolve lot shares before linking an integrated material system.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ahdb-barley-growth`

###### Removed winter barley straw released for use (`barley_straw_removed`)

A separately identified usable straw stream may leave the farm operation before the terminal grain gate.

- Selected flow: Removed winter barley straw released for use
- Flow property / unit: Mass / kg
- Amount rule: Use when straw is collected within this agreement before the grain gate and is transferred for a documented use. Record separate weight, moisture, destination and ownership; record retained straw in the field ledger.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fas-contract-farming`

##### Waste flows

###### Rejected barley grain sent to waste treatment (`rejected_barley`)

Treat actual transfer to a waste handler separately from crop custody data.

- Selected flow: Rejected barley grain sent to waste treatment
- Flow property / unit: Mass / kg
- Amount rule: Use this waste exchange only for documented waste treatment. Trace the withheld or rejected lot and its actual mass and receiver. Rejected grain accepted in another specification or still held remains a distinct custody disposition.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ahdb-barley-growth`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| direct_and_shared | Shared equipment, mobilization, utilities and support | Segregate field and operation data first. Use measured fuel or matched work logs where direct attribution is possible. Allocate genuinely shared burden on a documented driver tied to the resource, such as calibrated fuel consumption, or loaded time under comparable duties. Reconcile all receiving activities to the recorded total and test sensitivity if the driver is material. Fee, value and acreage alone do not establish a causal driver. | ec-pef-2021 |
| failure_and_rework | Reseeding, missed operation, failed area and rejected or held crop | Keep normal failures, rework and residual treatment in the attributable full-cycle numerator, including fields in the contracted unit with failed output. Assign carried stocks and liabilities consistently and avoid counting them again when a record closes. A wholly failed or unresolved cohort with zero eligible mass stays a documented failure and has no per-kg result. Valid pooled results require a predeclared compatible cohort rule and inclusion of failures. | ahdb-barley-growth, ec-pef-2021 |
| grain_and_straw | Physical transfers, residues and joint functions | Keep farmer-owned grain custody separate from the service. Distinguish uncollected field residues, removed straw released for a documented use and actual waste. Assign separable straw-only jobs to their documented recipient function before any joint allocation. For an integrated grain-and-straw study, partition the remaining joint cultivation burdens once under the declared and justified causal/co-product method, with quantities, values if required and sensitivity disclosed. Service and goods views must reconcile to the same physical system. | fas-contract-farming, ipcc-soils-2019, ec-pef-2021 |
| residual_no_credit | Waste, retained residues and potential reuse | Follow actual custody, treatment and transport responsibilities. Retained residues contribute to field processes under the selected method. Do not apply routine avoided-product, storage or sequestration credits. | ipcc-soils-2019, ec-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_contract_fields | establishment | Contract eligibility and season cohort | Contract and field register | Contract and party IDs; scope; fee basis; ownership by input and output; operator and responsibility; field polygon; prior land use and crop; soil class; start date; planted, harvested and failed area | Cross-check signed scope and title with crop and machine work records; map unique field area and verify rain-fed status with site records | ha, date | At receipt and each scope, stock or disposition change | From field handover to cohort close | Declared farm and identified agreement fields | Join each field and unique area to one field-season; retain field area and overlap/disposition reconciliation | Contract extracts, maps, crop log and party confirmation |
| cp_field_activity | growing | Crop operations and inputs | Timed work order, inventory issue and application ledger | Field and duty IDs; growth stage; time; product and lot; quantity, unit and formulation; moisture and nutrient basis; applicator; water source; stocks, returns and spill | Reconcile actual applicator and stock records with invoices and product specifications; confirm weather, repeated operations and opening-to-closing stocks | kg, L, m3, ha, date | Each input issue and work pass | First attributable field operation through gate, including failed area | Each field, parcel stage and actual application point | Distinguish amount applied and spent from issued, stored, transferred or spilled; save carrier and nutrient revisions | Calibration, field record, stock rollforward, weather, stockholder and supplier evidence |
| cp_machine_activity | machinery | Actual equipment, field combustion, SCR and separate road legs | Trip, telemetry, refuelling and stock records, engine and exhaust records | Equipment and engine ID, mobility and actual duty, tier, rated power and controls, fuel grade or blend and supplier certificates, carbon and sulfur basis, density, heating value, opening and closing stock, measured fills, returns and handling loss, actual fuel burned or engine work, SCR use, trip leg and contract coverage | Trace each included shift and trip to actual field work or documented mobilization. Reconcile fuel burned and documented unburned loss with measured stock and returns. Keep engine use, workload, emissions and aftertreatment on separate disjoint source records. For a vehicle carrying machinery on road use the separate actual carrier activity and road basis for each covered leg. | kg, L, MJ, engine work, h, km | Each matched shift, refill, trip or control interval | Attributable mobilization and operations up to accepted first grain handoff | Actual field equipment and each evidenced contracted mobilization leg | per 1 kg reference flow | Equipment and trip logs, tank and meter reconciliation, fuel grade and composition, actual controls and assay or compatible factor evidence |
| cp_soil_and_fate | growing | Soil and field emissions | Field activity inputs and model or monitoring ledger | Field-season ID; soil, climate and weather; fertilizer N and form, organic additions, crop-residue N and disposition; liming and urea; individual substances; water pathways; model or source, version, tier, units, compartments and uncertainty | Combine field observations and records with evidence of pathway applicability; select factors and speciation by local conditions or use a documented measured/modelled result | kg N, kg compound, kg C, ha, date | Each input or fate event and each factor run | Full field-season with explicitly attributed delayed and legacy effects | Eligible fields, air and identified receiving waters/soils and declared indirect location | Keep compound, compartment and source distinct, reconcile each modeled source and avoid duplicate indirect coverage | Event-level trace, raw values or model provenance, coefficients, site applicability and uncertainty |
| cp_grain_acceptance | harvest_handoff | Accepted grain and reference mass | Net weighing, moisture and release ledger | Field and lot IDs; split and parent IDs; gross, tare and evidenced deductions; calibrated wet-basis moisture; gate; date; disposition; accepted amount and receiving signature | Calibrated weighing and representative lot moisture sampling against matched acceptance and custody records; reconcile split or revised loads before normalization | kg, fraction, date | Each first physical handoff, resample or disposition change | Harvest to first accepted handoff and settlement of the season ledger | Farm gate on the included route | Count only eligible accepted net portions once per reference cohort and retain moisture weighted by accepted wet mass | Scale and moisture verification, samples, unique ticket and receiver acknowledgement |
| cp_residual_fate | harvest_handoff | Grain balances, straw and other residuals | Lot, mass, material fate and transfer ledger | Subparcel and batch IDs; sampled crop loss; removed and retained straw mass and moisture; rejected grain; waste type; mass, stock date and receiver or treatment | Check stocks, weigh transfers, sample field losses and retained residues defensibly, and verify fate and custody with receiving or treatment records | kg, fraction, ha, date | Each harvest parcel, transfer or disposition change | Within season through handoff, with attributable downstream waste links and open balances disclosed | Included fields, on-farm route and first recipient | Reconcile branches and opening-to-closing inventory; compare storable components on a matched moisture basis | Field sample plan, weigh ticket, receiver record, waste docket and residual uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| accepted_cohort_mass | barley_operation_service | For each accepted portion use gross minus tare and any separately evidenced included non-grain mass, or directly measured net accepted grain. If a mixed load is partly accepted use measured or traceably partitioned accepted net grain. Sum once by unique accepted lot portion into A. Preserve measured wet-basis moisture by lot and derive its weighted mean using each accepted wet net mass divided by A. | gross mass; tare; included non-grain mass; partial acceptance evidence; lot moisture; cp_grain_acceptance | A in kg of accepted net grain as received and weighted wet-basis moisture | ahdb-barley-growth |
| season_normalization | all inventory rows | For each exchange sum its attributed full-season amount in its declared unit, including applicable repeat work and failures, and divide by A only when A is positive and matched. The accepted grain custody quantity remains in the grain ledger and the service reference is exactly 1 kg served. | included activity and emission quantities; allocation shares; A; matching field-season and lot keys | Attributed inventory per 1 kg reference flow | un-cpc-86113, ec-pef-2021 |
| grain_dry_matter_check | barley_grain_custody, rejected_barley, barley_straw_removed | For each fraction multiply its as-received mass by one minus the measured wet-basis moisture fraction. Close grain and straw balances separately for the actual harvest and stock boundaries with time, losses and unresolved difference disclosed. Use dry matter totals for reconciliation. | wet net masses; wet-basis sample fractions; stocks and dispositions; measured or documented losses | Dry matter reconciliation and uncertainty by physical stream | ahdb-barley-growth |
| recorded_n_components | growing | For every applied product multiply matched product mass by documented nutrient mass fraction; for dry-basis assays on wet material first convert to dry mass. Inventory fertilizer inputs by formulated product. Assign crop-residue N with actual returned biomass and supported N composition by component and season. | input specifications; field activity; residue disposition, dry matter and N concentration | kg N by actual source and kg formulated product | ipcc-soils-2019 |
| soil_n2o_accounting | soil_n2o_direct, soil_n2o_deposition, soil_n2o_leaching, liming_carbon_dioxide, urea_carbon_dioxide | Use the applicable documented method with actual source activity, intake and local conditions. For the selected IPCC mass-basis method, apply each method-specific factor to matching activity or volatilized/leached N as required. Convert a result expressed as kg N2O-N to kg N2O by multiplying by 44/28 once. Apply liming and urea carbon releases separately on actual activity using applicable composition and method. | kg N per actual source and pathway; applicable tier and factors; field coverage; liming and urea material | kg N2O by pathway and kg CO2 by lime or urea pathway | ipcc-soils-2019 |
| fuel_and_exhaust | Actual field equipment fuel supply and exhaust | Use measured stock and flows to reconcile attributable receipts and opening fuel against closing stock, unused returns and transfers, actual engine burn and documented handling loss. Include the matched burn plus attributable documented unburned fuel losses once in supply. Exclude those losses and unused stock from engine activity and follow their actual fates. Use measured exhaust or a documented factor matched to equipment, power, engine age, duty, fuel and active controls. Convert to factor units with verified density or lower heating value where applicable. Use upstream-only fuel with separate exhaust or verified full-use background coverage with disjoint direct inventory. For actual road carrier mobilization keep each leg and appropriate road method separate, using compatible supplier coverage once. Normalize eligible totals by positive A. | cp_machine_activity, accepted_cohort_mass | Attributable fuel supply, burned activity and mass by separately identified pollutant | ipcc-mobile-2006, epa-nonroad-field-ci |
| field_engine_chemical_basis | Actual diesel and SCR emission species | Report CO, NOx and particulate by measured or verified factor basis. Use the documented NO2 mass basis for NOx and actual exhaust size fractions for PM. For modeled sulfur dioxide use actual burned fuel sulfur and evidenced gas, particulate and retained sulfur partition before converting sulfur in SO2 by M(SO2)/M(S), or match a verified SO2-specific nonroad method. Split fossil and biogenic CO2 by verified fuel carbon basis and oxidation. For SCR use actual consumed urea solution and verified urea mass fraction with an applicable conversion M(CO2)/M(urea), or measured reagent CO2. Do not add a measured exhaust total to its already included sources, or use a soil or field-applied urea source for engine emissions. | cp_machine_activity, fuel_and_exhaust | Each actual mass, reporting basis and verified source before season normalization | ipcc-mobile-2006, epa-nonroad-field-ci |
| site_fate_compound_basis | soil_ammonia_air, soil_nitrate_groundwater, soil_orthophosphate_freshwater, field_prothioconazole_soil | Apply a measured or modelled loss rate only to the source activity, species and receiving compartment that its method covers. Where evidence reports elemental mass for an identified compound, multiply by the compound-to-constituent molar mass ratio. Preserve the formulation-to-active mass conversion and supported compartment split for a crop-protection release. Flag bulk loss without species or receiving medium as unresolved. | Actual activity; documented chemical identity and mass basis; release fractions or measurements; compartment; cp_soil_and_fate | Attributable kg of each verified compound by receiving compartment | ipcc-soils-2019 |
| land_occupation_area_time | arable_occupation | Multiply each disjoint occupied area by the observed attributable duration, convert to the declared area-time unit and sum. With shared rotation activities reconcile the sum of allocated durations and areas with the land records. | Unique plot area; occupation dates; attributable duration or fraction; cp_contract_fields | Attributable occupation in m2·yr before cohort normalization | ahdb-barley-growth, ec-pef-2021 |
| shared_activity_check | Shared activities | Multiply a measured shared total by each recipient's causal driver divided by the sum of compatible drivers across all recipients. Verify the shares sum to the measured total within justified measurement uncertainty. | total amount; disjoint matched driver records for each recipient; uncertainty | Attributed activity and residual report | ec-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_cohort_gate | Contract scope and accepted reference | Show paid whole-unit operation, farmer retention of land, inputs, crop and risk, one declared rain-fed crop season and one terminal farm handoff. Reconcile every accepted portion to a unique eligible lot. | Signed scope and independent ownership confirmation, field maps, gate tickets and final register |
| dq_measured_basis | Mass and moisture | Preserve original measurements, tare and actual non-grain deductions with calibrated and representative moisture on the same lot, date and state. Disclose missing measures and do not use a default moisture or yield to establish acceptance. | Scale calibration and raw tickets, sampling and meter verification, reconciled lot ledger |
| dq_operation_coverage | Operations and direct attribution | Reconcile season and failed-area coverage, every operation or documented absence, linkages to input inventory and actual use, including subcontracted or shared work. | Staged field records, supplier records, equipment meters, assignment ledger and interval reconciliation |
| dq_emission_coverage | Soil and equipment exchanges | Cite each release method and unit, evidence site applicability, distinguish compartments and distinguish measured, modelled, evidenced absent and unresolved exchanges. Flag unresolved material emissions. | Activity logs, measured data or method derivations with versioned factors, location-specific conditions and sensitivity |
| dq_fate_and_linking | Foreground linkage and crop co-materials | Retain accepted, failed, rejected or held grain and each straw/residual disposition; audit link duplication across service, crop and downstream disposal. Document unresolved native identities before background integration. | Receipts, physical ledger, treatment evidence, upstream link map and coverage statement |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| verify_contract | Eligibility | Require evidence of the commissioning farmer's operation on their own account, retention of agricultural inputs and crop, contractor remuneration and operation through the whole eligible barley cycle. Reject unsupported scope or a contract limited to an isolated field service. | un-cpc-86113, ahdb-contract-farming, fas-contract-farming |
| verify_net_mass | Reference and grain | Require a positive accepted as-received net mass A, matching field-season, gate and wet-basis moisture evidence. Reject duplicate split portions, unverified mass or undisclosed moisture adjustments. Keep payments and reference amount tied to their own records. | un-cpc-86113, ahdb-barley-growth |
| verify_coverage | Processes, failed fields and exclusions | Require season and site coverage, actual operations, causal shares and all fates. Investigate discrepancies and quantify material unresolved differences before claiming complete coverage. A failed season without accepted grain remains explicitly unnormalizable. | ahdb-barley-growth, ec-pef-2021 |
| verify_emissions | Atomic emission and upstream inventory | Check units and occurrence of each material pathway, with separate process and compartment attribution and a traceable method. Reject duplicate supply and field emissions among bound inventories; missing evidence remains explicitly unresolved. | ipcc-soils-2019, ipcc-mobile-2006 |
| verify_machinery_coverage | Actual machinery, fuel and emissions | Verify separate field-engine and actual road carrier activity, opening and closing fuel reconciliation and actual loss fate, fuel burned, engine and duty coverage, aftertreatment and sulfur or carbon reporting evidence. Screen any materially applicable additional emission using its actual source, mode and supported substance identity. Preserve non-detections and unresolved emissions, and verify fuel supply does not repeat tailpipe coverage. | ipcc-mobile-2006, epa-nonroad-field-ci, ec-pef-2021 |
| verify_compatibility | Dataset link and use | Confirm reference service identity and mass support before native exchange linkage. Require equivalent service, scope, measured moisture, crop condition and gate for pooling or comparison; reject transfer of default site figures or the use of the service as a mass exchange of grain. | un-cpc-86113, fas-contract-farming |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset for the paid, complete winter feed barley operation under a matching crop-unit contract |
| downstream_use | Unit process in a matched farm inventory or a contracted service comparison with compatible measured moisture, actual gate and joint-cultivation boundaries. Integrate only once with the material crop inventory. |
| allowed_use | Match documented site and season or demonstrate compatible rain-fed mineral-soil regime, crop cycle, commercial role, supplied inputs, handoff and moisture evidence with review of applicability and uncertainty. |
| excluded_use | Own-account barley goods as a substitute for the service, independent harvesting, externally dried or stored grain, other seasons or crop routes without comparability, and benchmarks without actual site data |
| required_metadata | Contract and ownership, unit scope and crop year, area and field conditions, gate, acceptance and moisture, activities and fates, native reference links, co-product and upstream boundary, model and unit versions |
| required_quality_disclosure | Scope and inventory completeness, field and custody reconciliation, data and model uncertainty, measured or inferred values, background substitutions and unresolved identities or material pathways. This PCR supplies no transferable mass, rate or yield ranges. |
| update_trigger | Change in ownership, crop unit, accepted feed grade or gate, water regime, moisture measurement or field practice, material background supplier, field emissions method or significant independently reviewed evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc-86113 | official_guidance | [UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 462–463](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Full-unit fee or contract operation and distinctions from crop support, seed treatment and primary-market preparation |
| ahdb-contract-farming | official_guidance | [AHDB, Contract farming](https://ahdb.org.uk/knowledge-library/contract-farming) | Commercial roles and retention of farmer risk for an enterprise that can be managed by a contractor |
| fas-contract-farming | official_guidance | [Scottish Farm Advisory Service, Contract Farming Agreements Explained, 8 July 2024](https://www.fas.scot/article/contract-farming-agreements-explained/) | Entire agronomic operation, service fee, crop proceeds and arable contract accounts |
| ahdb-barley-growth | official_guidance | [AHDB, Key development phases and growth stages in barley](https://ahdb.org.uk/knowledge-library/key-development-phases-and-growth-stages-in-barley) | Full crop-season process context; no site values, grade thresholds or agronomic prescriptions transferred |
| ipcc-soils-2019 | method_factor | [IPCC 2019 Refinement, Vol. 4, Ch. 11, §§ 11.2–11.4](https://www.ipcc-nggip.iges.or.jp/public/2019rf/pdf/4_Volume4/19R_V4_Ch11_Soils_N2O_CO2.pdf) | Pathways, applicable factors, activity and reporting bases for managed-soil N2O, liming and urea CO2 |
| epa-nonroad-field-ci | method_factor | [US EPA, Exhaust and Crankcase Emission Factors for Nonroad Compression-Ignition Engines in MOVES3.0.2, §§ 2–9 and 11](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | Nonroad engine CO, NOx, PM and SO2 source and technology basis, including actual operating conditions and fuel sulfur adjustment. |
| ipcc-mobile-2006 | method_factor | [IPCC 2006 Guidelines, Vol. 2, Ch. 3, §3.2.1.1, §3.3.1 and Equation 3.3.4](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | Distinct road and nonroad methods, verified fuel carbon origin and separately estimated aftertreatment reagent CO2 based on actual consumption. |
| ec-pef-2021 | method_factor | [Commission Recommendation (EU) 2021/2279, Annex I, §§ 4.5–4.6](https://eur-lex.europa.eu/eli/reco/2021/2279/oj/eng) | Subdivision, causal attribution, multifunctionality and declared modelling choices |
