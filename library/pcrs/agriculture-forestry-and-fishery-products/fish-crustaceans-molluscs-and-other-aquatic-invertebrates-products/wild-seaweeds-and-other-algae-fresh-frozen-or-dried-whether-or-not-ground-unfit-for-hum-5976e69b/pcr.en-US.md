---
pcr_id: pcr.agriculture-forestry-and-fishery-products.fish-crustaceans-molluscs-and-other-aquatic-invertebrates-products.wild-seaweeds-and-other-algae-fresh-frozen-or-dried-whether-or-not-ground-unfit-for-hum-5976e69b
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Wild seaweeds and other algae, fresh, frozen or dried, whether or not ground, unfit for human consumption

## 1. Scope and Applicability

This PCR covers a cross-brand class of wild seaweeds and other algae sold as fresh, frozen or dried biomass, whole or ground, with documented status unfit for human consumption. It covers wild algae from marine, brackish and freshwater environments: attached-stock harvesting, collection of naturally drifting algae and shore-cast collection, followed by the actual cleaning, state conditioning and gate release. It is an intermediate biomass rule: 1 kg is a declared unit, not proof of equal feed, fertilizer, extraction or energy performance. Document species or mixture, wild origin, collection mode, and the factual grade/quality/condition basis for unfitness in the applicable market; an edible-grade lot diverted to an industrial customer does not enter scope merely by its destination. Non-food status does not establish feed safety or legal permission to harvest.

Exclude cultivated algae and nursery operations, human-food-suitable biomass, aquatic animals, purified alginate/agar/carrageenan, solvent or alkaline extracts, formulated feed/fertilizer, fermented or composted products, and waste-management services as reference products. Do not use a waste-removal service denominator for the algal product. A collected material may have waste status: disclose that status, actual product release and treatment duties, and apply the allocation rule before using it as input. Calcified algae require separate mineral/organic composition and extraction-impact review; do not generalize soft-tissue mass or carbon treatment to their carbonate fraction.

FAO and NRW sources address marine macroalgae and their stated routes. They do not supply a general freshwater/microalgal/brackish inventory, quota or ecological factor. Such routes require independent species, source-compartment, collection, quality and site-ecology evidence; retain incomplete characterization where absent rather than borrowing a marine recipe.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.agriculture-forestry-and-fishery-products.fish-crustaceans-molluscs-and-other-aquatic-invertebrates-products.wild-seaweeds-and-other-algae-fresh-frozen-or-dried-whether-or-not-ground-unfit-for-hum-5976e69b |
| classification_refs | CPC 3.0 04933; scope evidence only, no mapping acceptance implied |
| covered_products | Wild non-human-food algae biomass: declared fresh, frozen, dried or ground state; no restriction to a brand or one species |
| excluded_products | Cultivated/food-suitable algae; extracts, formulated or biologically transformed products; cleanup services |
| representative_product | One specified batch of dried wild brown-algal biomass for industrial raw material use, with evidenced unfit grade; illustration only, not the complete category |
| production_route | Wild collection → landing and transfer → optional washing, freezing, drying or milling → packing and gate release |
| market_state | Specify one output state and moisture/dry-matter basis per dataset; species mixtures and salt/foreign matter declared |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply wild algal biomass of a specified species/mixture and non-human-food grade as intermediate raw material |
| How much | 1 kg net accepted reference product at the declared producer gate |
| How well | Meet the declared non-food buyer specification for state, moisture, salt, foreign matter and particle size; document unfitness basis independently of end use |
| How long or cycle | One release batch or representative production period with actual pre-gate storage duration; no implied lifetime or sequestration permanence |
| reference_flow_link | gate_product |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Algae `eb76bd93-d5a5-4db2-bd08-388665f2eda5` |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | species/mixture; wild origin and collection waterbody and location; attached/drift/beach-cast mode; harvest period; actual unfit-for-human-consumption grade/quality evidence and receiving market; fresh/frozen/dried/ground state; moisture method and wet-basis fraction; dry matter and salt/ash/foreign matter; drainage/ice basis; particle size; declared gate; storage time/temperature; allocation and upstream-provider boundaries |

Declare every required qualifier in dataset metadata or equivalent fields; missing qualifiers make the reference definition incomplete. Specific product and unresolved auxiliary names do not carry unverified UUIDs.

The generic Algae identity denotes category-level physical biomass (native Product flow, Mass, CPC 04933); it does not certify species, collection origin, fresh/frozen/dried state, actual unfitness or a compatible supplier. Its native conventional-production/production-mix/at-plant context does not add a provider or make an internal transfer a new finished-product release. Keep those stage/quality facts in the actual process and release records.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_mass | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Weigh net released algae after a repeatable declared drainage or conditioning protocol; exclude packaging, external ice, free water and separated foreign matter. Retained tissue water and inherent salts remain part of the declared product; disclose them. B is net kg from first qualified production release of unique material of the same state/specification in the represented cohort. Identify batch, sublot, material genealogy and release-event ids. Count each physical product mass once: prior-period finished-goods dispatch, inventory transfer, repeat inspection, return and rework re-release are not new production. For a reworked original cohort, retain original burdens, add actual rework energy/materials/packaging and losses, and reconcile its final eligible net mass once; only genuinely new added material may create new first-release mass, with its own genealogy. Carry finished-stock burdens and later return/rework adjustments to the original cohort. A period with no new first-release output cannot divide by zero or dilute these burdens into unrelated new production; retain the adjustment against the original product or separately disclose a rework-service dataset with inherited product burdens preserved. |
| state_basis | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Measure wet-basis moisture w and dry-matter fraction d = 1 - w on representative samples by a documented method suitable for the species, salt and volatile content. Report m_dry = B × d as supplementary information; do not replace the 1 kg gate-state reference. Dry matter includes retained ash/salt unless expressly reported otherwise. |
| energy_conversion | processing_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Record electricity meter kWh and convert to MJ using MJ = kWh × 3.6; no conversion to mass. Other energy carriers retain measured units and documented heating-value basis. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Document attached, drifting or naturally stranded wild biomass at the identified marine, brackish or freshwater site and legal access. For managed shore waste or purchased product start at the documented handover and retain origin and upstream boundary records. |
| starting_condition_role | Direct collection from nature is a resource input. Managed waste enters recovery at its documented waste boundary. Purchased product carries its supplier inventory. Never restart at zero burden by assumption. |
| product_classification_scope | Wild algae genuinely unfit for human consumption, with the declared state; intended industrial use is insufficient by itself |
| recursive_input_rule | For purchased same-category biomass, record species, state, net mass, dry matter, origin and supplier dataset boundary; include verified upstream collection/conditioning once. Link an existing compatible provider or document the missing provider; never recursively recreate the same input or silently truncate harvesting. |
| upstream_dataset_requirement | Fuel/electricity/material supply and outsourced transport/treatment providers must match location, technology, period, unit and included stages; generic flow identity does not verify provider suitability |
| disclosure | Declare route, waterbody and location, season, collection footprint, grade, gate, exclusions, capital relevance, storage, waste status, stock carryover and upstream boundaries |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_gate | all included processes | Include collection/landing, pre-gate transfers, actual cleaning, freezing, drying, grinding, packing and storage as applicable, plus attributable upstream supplies and waste treatment. Exclude downstream extraction, formulation, use and end-of-life from the declared cradle-to-gate result; disclose exclusions. Identify the entry status of each portion at the actual boundary. Distinguish direct water harvest, natural deposition on shore, managed waste receipt and purchased product. For shore material first establish wild origin, prior custody and whether the site is a natural deposit or a managed stockpile. Record the resource withdrawal only where it occurs. A later internal change of status does not create another external input. | fao-seaweed-industry-2003; ghg-product-standard-2011 |
| b_ecology | wild_collection | Record species, marine/brackish/freshwater waterbody and actual source compartment, collection method/area/intensity, attached versus drift biomass, recovery observations, bycatch, substrate/habitat disturbance and permits. Assess attributable habitat or carbon-stock change separately using site evidence; do not assume natural regrowth cancels collection impacts. NRW hand-harvest advice is regional context, not a universal quota or evidence for mechanized methods. | nrw-seaweed-hand-harvesting-2022 |
| b_carbon | carbon accounting | Record harvested biomass carbon content and fate separately from fossil emissions. Biomass uptake is not automatically an atmospheric CO2 removal or permanent storage; include any characterized biogenic exchanges consistently with the declared method and full attributable carbon budget. Do not subtract avoided beach decay, fertilizer/feed substitution or cleanup emissions from this product inventory without a separate evidenced consequential scenario. | ghg-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| wild_collection | Wild collection, landing and transfer | required | Own collection or documented recovery intake. A compatible upstream provider covers purchased product. | foreground production | per 1 kg reference flow |
| conditioning | Conditioning, packing and gate release | required | Cleaning, freezing/drying/milling and storage according to actual route | foreground production | per 1 kg reference flow |

All rows are per 1 kg reference flow. Establish same-state B through cp_mass_conditioning; link internal transfers once without adding duplicate upstream burdens. Do not invent drying/freezing for fresh output or heat input for solar drying; document absent conditions. Extend every actual seawater, other fuel, chemical, packaging component, relevant capital item or outsourced service as an atomic exchange; never use one “other inputs” selector. Without site-applicability evidence, mechanized harvesting and other taxa cannot claim complete ecological characterization.

### Process: Wild collection, landing and transfer (`wild_collection`)

#### Inputs

##### Product flows

###### Diesel fuel (`boat_diesel`)

Only diesel-powered vessels; each alternative fuel needs a separate card.

- Selected flow: Diesel fuel `9d258d75-6792-4f1c-9856-81602ed8f816`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Measured diesel burned by collection/landing vessel and divide attributable batch amount by B.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_activity_wild_collection`
- Sources: `fao-seaweed-industry-2003`

###### Diesel fuel (`vehicle_diesel`)

Only own diesel vehicles; outsourced transport must use separately recorded supplier service, not duplicate this fuel.

- Selected flow: Diesel fuel `9d258d75-6792-4f1c-9856-81602ed8f816`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Measured diesel burned by own pre-gate road transfer and divide attributable batch amount by B.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_activity_wild_collection`
- Sources: `fao-seaweed-industry-2003`

###### Lubricating oil (`lubricant`)

Selected identity is petroleum-derived lubricating oil. Apply only when the actual material matches that origin; synthetic oils require their own atomic row. Native heating-value/density text is not a PCR quantity or conversion default.

Where used by collection or transfer equipment.

- Selected flow: Lubricating oil `66628f20-9d33-4997-bd6c-6357453fa268`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Purchased oil used, adjusted for opening/closing stock and assigned by actual operating records, divided by B.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_activity_wild_collection`
- Sources: `fao-seaweed-industry-2003`

###### Polyamide 6 collection net (`collection_net`)

Only a physically used net with verified polyamide 6 composition. Record original and replacement nets as separate asset/component entries. This row is allocated manufacture, not purchase of a whole net per batch; add every other actual material or asset separately.

- Selected flow: Polyamide 6 collection net
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Multiply each net/replacement-component manufacturing mass by batch service divided by evidenced total lifetime service, then divide by B; no default lifetime.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital_wild_collection`
- Sources: `ghg-product-standard-2011`

###### Road freight transport by diesel truck (`outsourced_freight`)

Only outsourced legs from collection site to pre-gate locations. Record actual vehicle technology, payload, distance and provider boundary. Do not also count vehicle_diesel or duplicate supplier combustion for the same leg.

- Selected flow: Road freight transport by diesel truck
- Flow property / unit: Goods transport (mass*distance) `838aaa20-0117-11db-92e3-0800200c9a66` / t*km
- Amount rule: For each leg use actual transported mass kg /1000 × actual km, sum attributed service and divide by B; disclose empty/return-leg treatment consistently with provider scope.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport_wild_collection`
- Sources: `ghg-product-standard-2011`

##### Waste flows

###### Managed shore-cast algal waste received for recovery (`shore_cast_waste`)

Only for shore-cast algae already in the waste system at an evidenced handover into recovery. Record prior treatment, custody and obligations. Separate mixed litter by weighing and sampling. Do not repeat natural collection or link an organic treatment output as this input.

- Selected flow: Managed shore-cast algal waste received for recovery
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record received wet algal waste kg net of tare and separate litter. Record moisture, salt and adhering solids. Divide attributable kg by B once and reconcile recovery losses.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mass_wild_collection`
- Sources:

##### Elementary flows

###### Wild algal biomass, in marine environment (`wild_biomass_resource`)

Only own removal from marine water; document the actual marine resource compartment. Use freshwater_biomass_resource for freshwater; brackish collection needs a separate actual-compartment resource row, never automatic marine assignment. Do not repeat on purchased biomass carrying upstream extraction.

- Selected flow: Wild algal biomass, in marine environment
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Measured removed algal tissue mass, with declared water content, divided by B; physical resource withdrawal only, never an automatic CO2-removal exchange.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mass_wild_collection`
- Sources: `fao-seaweed-industry-2003`

###### Wild algal biomass, in freshwater environment (`freshwater_biomass_resource`)

Only own wild-algae collection from freshwater. Record lake, river or other actual source compartment and removal method; do not duplicate marine wild_biomass_resource. Independently verify freshwater-route and microalgal ecological/quality evidence.

- Selected flow: Wild algal biomass, in freshwater environment
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Measure freshwater-removed algal tissue mass with moisture declared, attribute and divide by B; physical resource amount only, no automatic atmospheric CO2 removal.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mass_wild_collection`
- Sources: `ghg-product-standard-2011`

###### Naturally stranded wild algal biomass on the shore (`shore_cast_resource`)

Only for direct collection of natural deposits outside waste management. Record the actual shore compartment, source waterbody, deposition and removal evidence. Do not classify this as removal from the water column. No automatic uptake credit.

- Selected flow: Naturally stranded wild algal biomass on the shore
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh removed wet algal tissue with measured moisture, excluding free water, sand and litter. Log these fractions separately. Divide the attributable tissue kg by B once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mass_wild_collection`
- Sources:

#### Outputs

##### Product flows

###### Landed wild non-human-food algal biomass (`landed_algae`)

Use this product transfer only after documented product status. Material still under waste controls needs a matched waste transfer through recovery until the verified status change.

- Selected flow: Algae `eb76bd93-d5a5-4db2-bd08-388665f2eda5`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Measured net landed biomass assigned to this final product, divided by B; link as internal transfer to incoming_algae.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mass_wild_collection`
- Sources: `fao-seaweed-industry-2003`

##### Waste flows

###### Waste lubricating oil (`spent_lubricant`)

Selected identity is spent industrial lubricating oil collected at point of generation before downstream regeneration, energy recovery or hazardous disposal; actual oil composition and receiving route must match. It is a waste mass, not an oil-management service.

Where spent oil leaves the process.

- Selected flow: Used lubricating oil `55d93375-7f04-4166-b2a2-88ce929051a5`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Measured collected spent oil divided by B; link actual treatment and separate spilled losses.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste_wild_collection`
- Sources: `fao-seaweed-industry-2003`

###### Waste polyamide 6 netting (`retired_net`)

Only evidenced actual retirement of polyamide 6 netting; keep dated installation, in-use stock, retirement, waste dispatch and actual recovery/disposal records in an unallocated physical ledger. This inventory card is the separately attributed LCI share of that retirement/treatment over asset service, not a claim of that physical waste quantity in the current batch. Never use an allocated share to close a physical mass balance. Do not repeat manufacturing or treatment already included in an asset provider dataset.

- Selected flow: Waste polyamide 6 netting
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Calculate the LCI share from evidenced retired net mass and actual treatment service multiplied by the attributable lifetime-service share, then normalize once by B. Retain the full, unallocated dated retirement/waste quantity separately; purchase is not retirement and the LCI share is not a physical dispatch amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital_wild_collection`
- Sources: `ghg-product-standard-2011`

##### Elementary flows

###### Carbon dioxide, fossil, to air (`collection_co2`)

The selected elementary flow uses emissions to air, unspecified. Record actual source location/height and receiving subcompartment; replace with a compatible specific-compartment identity when known. This fossil-origin identity covers only the fossil-derived emitted fraction; split any biogenic fraction separately.

When vessel/vehicle combustion occurs; use actual compartment and size/species definition. Do not duplicate emissions in an upstream combustion dataset.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use measured emissions or fuel quantity × independently documented equipment/fuel-specific factor; retain factor unit, technology, control and pollutant definition, then divide attributable amount by B.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_emissions_wild_collection`
- Sources: `ghg-product-standard-2011`

###### Methane, fossil, to air (`collection_ch4`)

The selected elementary flow uses emissions to air, unspecified. Record actual source location/height and receiving subcompartment; replace with a compatible specific-compartment identity when known. This fossil-origin identity covers only the fossil-derived emitted fraction; split any biogenic fraction separately.

When vessel/vehicle combustion occurs; use actual compartment and size/species definition. Do not duplicate emissions in an upstream combustion dataset.

- Selected flow: methane (fossil) `08a91e70-3ddc-11dd-9610-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use measured emissions or fuel quantity × independently documented equipment/fuel-specific factor; retain factor unit, technology, control and pollutant definition, then divide attributable amount by B.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_emissions_wild_collection`
- Sources: `ghg-product-standard-2011`

###### Dinitrogen monoxide, to air (`collection_n2o`)

The selected elementary flow uses emissions to air, unspecified. Record actual source location/height and receiving subcompartment; replace with a compatible specific-compartment identity when known.

When vessel/vehicle combustion occurs; use actual compartment and size/species definition. Do not duplicate emissions in an upstream combustion dataset.

- Selected flow: nitrous oxide `08a91e70-3ddc-11dd-94c3-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use measured emissions or fuel quantity × independently documented equipment/fuel-specific factor; retain factor unit, technology, control and pollutant definition, then divide attributable amount by B.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_emissions_wild_collection`
- Sources: `ghg-product-standard-2011`

###### Nitrogen oxides, as nitrogen dioxide, to air (`collection_nox`)

When vessel/vehicle combustion occurs; use actual compartment and size/species definition. Do not duplicate emissions in an upstream combustion dataset.

- Selected flow: Nitrogen oxides, as nitrogen dioxide, to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use measured emissions or fuel quantity × independently documented equipment/fuel-specific factor; retain factor unit, technology, control and pollutant definition, then divide attributable amount by B.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_emissions_wild_collection`
- Sources: `ghg-product-standard-2011`

###### Carbon monoxide, to air (`collection_co`)

The selected elementary flow uses emissions to air, unspecified. Record actual source location/height and receiving subcompartment; replace with a compatible specific-compartment identity when known. This fossil-origin identity covers only the fossil-derived emitted fraction; split any biogenic fraction separately.

When vessel/vehicle combustion occurs; use actual compartment and size/species definition. Do not duplicate emissions in an upstream combustion dataset.

- Selected flow: carbon monoxide (fossil) `08a91e70-3ddc-11dd-924e-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use measured emissions or fuel quantity × independently documented equipment/fuel-specific factor; retain factor unit, technology, control and pollutant definition, then divide attributable amount by B.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_emissions_wild_collection`
- Sources: `ghg-product-standard-2011`

###### Sulfur dioxide, to air (`collection_so2`)

The selected elementary flow uses emissions to air, unspecified. Record actual source location/height and receiving subcompartment; replace with a compatible specific-compartment identity when known.

When vessel/vehicle combustion occurs; use actual compartment and size/species definition. Do not duplicate emissions in an upstream combustion dataset.

- Selected flow: sulfur dioxide `fe0acd60-3ddc-11dd-ac48-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use measured emissions or fuel quantity × independently documented equipment/fuel-specific factor; retain factor unit, technology, control and pollutant definition, then divide attributable amount by B.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_emissions_wild_collection`
- Sources: `ghg-product-standard-2011`

###### Non-methane volatile organic compounds, to air (`collection_nmvoc`)

The selected elementary flow uses emissions to air, unspecified. Record actual source location/height and receiving subcompartment; replace with a compatible specific-compartment identity when known. Inventory individual identifiable substances wherever possible; do not hide high-impact substances in this sum indicator or count the same mass twice.

When vessel/vehicle combustion occurs; use actual compartment and size/species definition. Do not duplicate emissions in an upstream combustion dataset.

- Selected flow: non-methane volatile organic compounds `08a91e70-3ddc-11dd-a302-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use measured emissions or fuel quantity × independently documented equipment/fuel-specific factor; retain factor unit, technology, control and pollutant definition, then divide attributable amount by B.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_emissions_wild_collection`
- Sources: `ghg-product-standard-2011`

###### Particulate matter, unspecified size, to air (`collection_pm`)

The selected elementary flow uses emissions to air, unspecified. Record actual source location/height and receiving subcompartment; replace with a compatible specific-compartment identity when known.

When vessel/vehicle combustion occurs; use actual compartment and size/species definition. Do not duplicate emissions in an upstream combustion dataset.

- Selected flow: Particulate matter, particle size unspecified `0ce3dedb-caca-407b-a856-a90470eb8ec0`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use measured emissions or fuel quantity × independently documented equipment/fuel-specific factor; retain factor unit, technology, control and pollutant definition, then divide attributable amount by B.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_emissions_wild_collection`
- Sources: `ghg-product-standard-2011`

### Process: Conditioning, packing and gate release (`conditioning`)

#### Inputs

##### Product flows

###### Landed wild non-human-food algal biomass (`incoming_algae`)

Match a documented product transfer or a compatible purchased product. Do not classify incoming waste as purchased product.

- Selected flow: Algae `eb76bd93-d5a5-4db2-bd08-388665f2eda5`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Match landed_algae internal transfer in mass/state; for purchased input use received net mass divided by B and include upstream dataset once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mass_conditioning`
- Sources: `fao-seaweed-industry-2003`

###### Process water (`wash_water`)

Only freshwater washing; seawater abstraction/discharge requires separate atomic rows and location. Use calc_utility_supply to reconcile the plant and delivery boundaries. Activate only for actual external supply.

- Selected flow: Process water `e7e3e106-f6f8-430c-9263-96369ff08ebc`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use cp_activity_conditioning to reconcile stock and losses. Divide attributed plant output (kg) by B once. If a delivered provider covers that output, substitute its documented delivery basis. Use actual site water in the physical balance.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_activity_conditioning`
- Sources: `fao-seaweed-industry-2003`

###### Electricity, alternating current (`processing_electricity`)

Include only actual electric operations; identify supply mix, voltage and losses separately.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Metered electricity for sorting, washing, freezing, storage, drying, milling and packing converted from kWh by ×3.6, attributed to batch and divided by B.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_activity_conditioning`
- Sources: `fao-seaweed-industry-2003`

###### Natural gas (`drying_gas`)

Selected gas identity is supplied fuel for an industrial furnace; use only for an actual compatible drying-furnace fuel input. Independently verify supplier, metered state/density and combustion boundary; other gas uses need a matching row.

Only onsite natural-gas drying; record each other fuel separately.

- Selected flow: Natural gas `6b52b30c-b977-46cf-b8e2-39bc133813b8`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record gas consumed in own dryer, convert meter volume to mass using documented conditions/density, and divide assigned mass by B.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_activity_conditioning`
- Sources: `fao-seaweed-industry-2003`

###### Purchased hot-air heat (`purchased_heat`)

Selected identity retains the native at-plant conventional industrial heat-generation route, with no fixed fuel, temperature, efficiency or origin; other actual heat routes need a compatible separate identity; independently measure delivered useful MJ and verify the actual hot-air medium, delivery and supplier boundary. Do not use a native fuel-volume factor. Use calc_utility_supply to reconcile the plant and delivery boundaries. Activate only for actual external supply.

Only purchased heat; exclude own dryer fuel generation from this heat input.

- Selected flow: heat `4f19a302-7b3b-11dd-ad8b-0800200c9a66`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Use cp_activity_conditioning to reconcile stock and losses. Divide attributed plant output (MJ) by B once. If a delivered provider covers that output, substitute its documented delivery basis. Keep measured useful heat at the dryer and plant output separate.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_activity_conditioning`
- Sources: `fao-seaweed-industry-2003`

###### 1,1,1,2-Tetrafluoroethane (R134a) (`refrigerant_makeup`)

Selected identity covers R134a make-up replacing leakage in industrial freezers/cold rooms. This row is only non-reclaimed external make-up; externally reclaimed make-up is recorded by r134a_reclaimed_makeup, never both for the same mass. Exclude initial in-use charge and recovered stock from this make-up amount; record other charge events separately. Make-up purchase is not a direct atmospheric emission measurement. Exclude pre-use losses accounted for under calc_handling_supply.

Only R134a equipment used for freezing/chilled storage; other actual substances need separate rows.

- Selected flow: Refrigerant R134a `a4facd51-1e5c-422e-8461-e9562c045164`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use non-reclaimed externally supplied make-up actually charged to the equipment, F_makeup, excluding initial charge and excluding every internal recovered/recharged quantity. Reconcile external purchases P and unused-cylinder opening/closing stock separately; purchases need not equal charged make-up. Carry prior-stock supply burdens without recording internal recovery as a new purchase or a second product input. Attribute F_makeup and divide by B once using cp_r134a.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_r134a`
- Sources: `fao-seaweed-industry-2003`

###### Non-reclaimed synthesis-route R134a initial charge (`r134a_initial_primary`)

Only actual non-reclaimed R134a initial charge supplied by conventional chemical synthesis at plant. Retain the native synthesis route; verify purity, quality, packaging and actual provider separately. Do not use for external reclaimed initial charge, leak make-up or internal recovered recharge. If the asset provider already includes this initial-charge manufacture, omit the duplicate standalone manufacture while recording full physical charge. Exclude pre-use losses accounted for under calc_handling_supply.

- Selected flow: refrigerant, R134a (tetrafluoroethane) `210b4222-adda-4097-9e79-f2c9a6c172e4`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: For the same asset, attribute initial-charge manufacturing mass C0_primary not embedded in the asset provider by cohort service h_pool / evidenced total lifetime service H_life, then divide by B once. Do not repeat embedded portions. Physical charge, stocks and leakage are not lifetime-scaled; missing service evidence cannot justify charging all initial manufacture to installation-period B.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_r134a`
- Sources: `ghg-product-standard-2011`

###### Externally reclaimed R134a freezer make-up (`r134a_reclaimed_makeup`)

Only externally supplied recovered/reclaimed R134a actually used as leak make-up in industrial freezers/cold rooms. The native identity restricts the make-up use, without a virgin/reclaimed-origin restriction; separately verify actual reclaimed origin, quality and reclamation/treatment supply burdens. Mutually exclusive with non-reclaimed external make-up, initial charge and recharge from internal-I origin. Exclude pre-use losses accounted for under calc_handling_supply.

- Selected flow: Refrigerant R134a `a4facd51-1e5c-422e-8461-e9562c045164`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attribute actual make-up charge Q_A_makeup traced to externally reclaimed lots (direct charge or issue from A-origin recovered stock) to its benefiting cohort and divide by B once. Reconcile receipt A with opening/closing A-origin stock and returns/exports; stock additions are not all allocated to current output. Internal-I recovery recharge is not an external input, and Q_A_makeup cannot duplicate F_makeup.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_r134a`
- Sources: `ghg-product-standard-2011`

###### Externally reclaimed R134a initial charge (`r134a_initial_reclaimed`)

Only external recovered/reclaimed material actually used for asset initial charge, with independently evidenced quality and supply boundary. UUID is unverified: chemical-synthesis identity does not establish reclaimed origin, and freezer make-up identity does not establish initial-charge use. Mutually exclusive with non-reclaimed synthesis initial charge, all make-up and internally recovered recharge; an empty UUID never permits omission of an actual supply burden. Exclude pre-use losses accounted for under calc_handling_supply.

- Selected flow: Recovered R134a, externally supplied for initial charge
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: For the same asset, attribute actual reclaimed-supply/reclamation burden associated with unembedded external reclaimed initial mass C0_reclaimed by h_pool / H_life, then divide by B once; no duplicate embedded portion. Retain full physical charge and external-origin stock. Missing lifetime/supply evidence remains unresolved without an invented parameter.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_r134a`
- Sources: `ghg-product-standard-2011`

###### Synthetic R134a supply lost before charging (`r134a_synthetic_handling`)

Only confirmed loss of externally supplied, conventionally synthesized R134a after receipt and before first use of that lot. Verify the at-plant route, grade and provider coverage. Exclude refrigerant actually charged, returned or carried forward. Apply the route-specific stock balance in calc_handling_supply.

- Selected flow: refrigerant, R134a (tetrafluoroethane) `210b4222-adda-4097-9e79-f2c9a6c172e4`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use the attributable unembedded supply lost on this route from cp_r134a_handling, divided by B once. Keep physical loss and direct release separate from this input.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_r134a_handling`
- Sources: `ghg-product-standard-2011`

###### Reclaimed R134a supply lost before charging (`r134a_reclaimed_handling`)

Only externally reclaimed, charging-grade R134a lost after receipt and before the lot is first used. Verify reclamation and upstream coverage. Exclude spent refrigerant, internal recovery and charged quantities. The synthesis and freezer make-up identities do not establish this product UUID. Apply the route-specific stock balance in calc_handling_supply.

- Selected flow: Externally reclaimed R134a, charging grade
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use the attributable unembedded supply lost on this route from cp_r134a_handling, divided by B once. Keep physical loss and direct release separate from this input.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_r134a_handling`
- Sources: `ghg-product-standard-2011`

###### Polypropylene woven sack (`pp_sack`)

Only when present; add every other actual package component individually.

- Selected flow: Polypropylene woven sack
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh actual sack component used for released product and divide by B; packaging excluded from product net mass.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_activity_conditioning`
- Sources: `fao-seaweed-industry-2003`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Wild non-human-food algal biomass, specified species and declared gate state (`gate_product`)

Record this specific exchange and its batch evidence.

- Selected flow: Algae `eb76bd93-d5a5-4db2-bd08-388665f2eda5`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mass_conditioning`
- Sources: `fao-seaweed-industry-2003`

##### Waste flows

###### Rejected algal biomass (`algal_reject`)

The selected generic organic-biowaste identity covers untreated algal rejects only when routed to biological or thermal treatment. Declare actual moisture, biogenic carbon and treatment provider; other waste destinations need compatible separate rows, with no automatic disposal credit.

Record this specific exchange and its batch evidence.

- Selected flow: Biowaste, organic `4e614d6b-f1c8-4ba9-8099-34a10a3e09a7`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh algal rejects, spoilage and dust collected as solid biomass, divide by B, and link actual treatment.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste_conditioning`
- Sources: `fao-seaweed-industry-2003`

###### Separated sand (`mineral_reject`)

Where sand is removed.

- Selected flow: Separated sand
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Measure separated sand and divide by B; other foreign materials each require a separate row.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste_conditioning`
- Sources: `fao-seaweed-industry-2003`

###### Algae-washing wastewater (`wash_effluent`)

Only the fraction handed to external treatment belongs here. Model onsite treatment with actual inputs and outputs. Record final direct water and individual pollutants in their receiving compartments. Pair internal reuse without a new withdrawal.

- Selected flow: Algae-washing wastewater
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh the offsite mixture or convert measured volume using stream-specific density. Link only attributable externally treated kg divided by B to a matching provider. Reconcile salinity and organic load separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste_conditioning`
- Sources: `fao-seaweed-industry-2003`

##### Elementary flows

###### Water vapour, to air (`evaporation`)

Drying/drainage volatilization actually crossing to air; never equate all wet mass loss to pure water.

- Selected flow: water vapour `fe0acd60-3ddc-11dd-ac04-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use actual water volatilized to air from the reconciled water balance, attributed once and divided by B. Do not assign an unexplained difference to evaporation.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mass_conditioning`
- Sources: `fao-seaweed-industry-2003`

###### 1,1,1,2-Tetrafluoroethane, to air (`r134a_air`)

The selected elementary HFC-134a is CAS 811-97-2, Mass, emissions to air/unspecified; no official Chinese baseName is provided. Preserve its native name. Confirm the actual receiving air subcompartment; use a compatible specific flow when that compartment is known.

Only actual R134a leakage; refrigerant purchase does not equal emitted mass.

- Selected flow: HFC-134a `fe0acd60-3ddc-11dd-a6d2-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use separately measured leakage or an independently accepted complete compartment-balance estimate, not an unexplained residual. Reconcile equipment, recovered storage and unused cylinders with opening/closing stocks and paired transfers through cp_r134a; include eligible leakage from each compartment once, attribute and divide by B once. Internal recovery and recharge are not emissions.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_r134a`
- Sources: `ghg-product-standard-2011`

###### Carbon dioxide, fossil, to air (`dryer_co2`)

The selected elementary flow uses emissions to air, unspecified. Record actual source location/height and receiving subcompartment; replace with a compatible specific-compartment identity when known. This fossil-origin identity covers only the fossil-derived emitted fraction; split any biogenic fraction separately.

When onsite dryer combustion occurs; use actual compartment and size/species definition. Do not duplicate emissions in an upstream combustion dataset.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use measured emissions or fuel quantity × independently documented equipment/fuel-specific factor; retain factor unit, technology, control and pollutant definition, then divide attributable amount by B.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_emissions_conditioning`
- Sources: `ghg-product-standard-2011`

###### Methane, fossil, to air (`dryer_ch4`)

The selected elementary flow uses emissions to air, unspecified. Record actual source location/height and receiving subcompartment; replace with a compatible specific-compartment identity when known. This fossil-origin identity covers only the fossil-derived emitted fraction; split any biogenic fraction separately.

When onsite dryer combustion occurs; use actual compartment and size/species definition. Do not duplicate emissions in an upstream combustion dataset.

- Selected flow: methane (fossil) `08a91e70-3ddc-11dd-9610-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use measured emissions or fuel quantity × independently documented equipment/fuel-specific factor; retain factor unit, technology, control and pollutant definition, then divide attributable amount by B.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_emissions_conditioning`
- Sources: `ghg-product-standard-2011`

###### Dinitrogen monoxide, to air (`dryer_n2o`)

The selected elementary flow uses emissions to air, unspecified. Record actual source location/height and receiving subcompartment; replace with a compatible specific-compartment identity when known.

When onsite dryer combustion occurs; use actual compartment and size/species definition. Do not duplicate emissions in an upstream combustion dataset.

- Selected flow: nitrous oxide `08a91e70-3ddc-11dd-94c3-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use measured emissions or fuel quantity × independently documented equipment/fuel-specific factor; retain factor unit, technology, control and pollutant definition, then divide attributable amount by B.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_emissions_conditioning`
- Sources: `ghg-product-standard-2011`

###### Nitrogen oxides, as nitrogen dioxide, to air (`dryer_nox`)

When onsite dryer combustion occurs; use actual compartment and size/species definition. Do not duplicate emissions in an upstream combustion dataset.

- Selected flow: Nitrogen oxides, as nitrogen dioxide, to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use measured emissions or fuel quantity × independently documented equipment/fuel-specific factor; retain factor unit, technology, control and pollutant definition, then divide attributable amount by B.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_emissions_conditioning`
- Sources: `ghg-product-standard-2011`

###### Carbon monoxide, to air (`dryer_co`)

The selected elementary flow uses emissions to air, unspecified. Record actual source location/height and receiving subcompartment; replace with a compatible specific-compartment identity when known. This fossil-origin identity covers only the fossil-derived emitted fraction; split any biogenic fraction separately.

When onsite dryer combustion occurs; use actual compartment and size/species definition. Do not duplicate emissions in an upstream combustion dataset.

- Selected flow: carbon monoxide (fossil) `08a91e70-3ddc-11dd-924e-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use measured emissions or fuel quantity × independently documented equipment/fuel-specific factor; retain factor unit, technology, control and pollutant definition, then divide attributable amount by B.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_emissions_conditioning`
- Sources: `ghg-product-standard-2011`

###### Sulfur dioxide, to air (`dryer_so2`)

The selected elementary flow uses emissions to air, unspecified. Record actual source location/height and receiving subcompartment; replace with a compatible specific-compartment identity when known.

When onsite dryer combustion occurs; use actual compartment and size/species definition. Do not duplicate emissions in an upstream combustion dataset.

- Selected flow: sulfur dioxide `fe0acd60-3ddc-11dd-ac48-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use measured emissions or fuel quantity × independently documented equipment/fuel-specific factor; retain factor unit, technology, control and pollutant definition, then divide attributable amount by B.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_emissions_conditioning`
- Sources: `ghg-product-standard-2011`

###### Non-methane volatile organic compounds, to air (`dryer_nmvoc`)

The selected elementary flow uses emissions to air, unspecified. Record actual source location/height and receiving subcompartment; replace with a compatible specific-compartment identity when known. Inventory individual identifiable substances wherever possible; do not hide high-impact substances in this sum indicator or count the same mass twice.

When onsite dryer combustion occurs; use actual compartment and size/species definition. Do not duplicate emissions in an upstream combustion dataset.

- Selected flow: non-methane volatile organic compounds `08a91e70-3ddc-11dd-a302-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use measured emissions or fuel quantity × independently documented equipment/fuel-specific factor; retain factor unit, technology, control and pollutant definition, then divide attributable amount by B.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_emissions_conditioning`
- Sources: `ghg-product-standard-2011`

###### Particulate matter, unspecified size, to air (`dryer_pm`)

The selected elementary flow uses emissions to air, unspecified. Record actual source location/height and receiving subcompartment; replace with a compatible specific-compartment identity when known.

When onsite dryer combustion occurs; use actual compartment and size/species definition. Do not duplicate emissions in an upstream combustion dataset.

- Selected flow: Particulate matter, particle size unspecified `0ce3dedb-caca-407b-a856-a90470eb8ec0`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use measured emissions or fuel quantity × independently documented equipment/fuel-specific factor; retain factor unit, technology, control and pollutant definition, then divide attributable amount by B.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_emissions_conditioning`
- Sources: `ghg-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_subdivide | shared operations | First separate collection trips, washing, cold storage, drying and milling by metering or documented causal activity. Avoid assigning all shared infrastructure to a favored route or exporting its burdens with unvalued rejects. | ghg-product-standard-2011 |
| a_coproduct | joint products and cleanup service | When subdivision is insufficient, justify a physical relationship for the remaining common pool; use dry matter only when it represents causation and not merely available data. If no defensible physical relationship exists, disclose and test an economic basis with matched prices/period. Water evaporation is not a co-product; sand and discarded algae are waste unless an evidenced product function/value changes that status. Retain treatment burdens. | ghg-product-standard-2011 |
| a_cleanup | beach cleanup with product recovery | Identify whether a contracted cleanup service coexists with the biomass product; retain service duties, payment, collected waste and product release evidence. Subdivide actual recovery versus cleanup operations and justify any residual allocation. Neither a waste input nor a positive sale price alone creates a zero-burden boundary or avoided-disposal credit. For managed waste document the upstream cut-off and inherited burdens, separately identify cleanup fees and recovered product revenue, and include actual sorting, recovery, transport and residual treatment exactly once. Charge the biomass only its supported share. Without an evidenced change to product status and qualified release there is no product B. | ghg-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Record capital and maintenance through cp_capital_wild_collection; cp_capital_conditioning and outsourced freight through cp_transport_wild_collection; cp_transport_conditioning; reconcile provider scope with inventory and do not repeat included own fuel or asset burdens.

### Data Collection Protocols

Use each protocol only for its named process and applicable events. Match both sides of a transfer by lot and event ID. Record shared stocks and assets once, then reconcile stage shares to that single ledger. Where a downstream row consolidates several stages, retain the originating stage IDs and do not add the underlying events again.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_mass_wild_collection | wild_collection | biomass, water and state balance | weighing and laboratory record | batch id; taxon/mixture; collection mode/location/date; waterbody type and actual source compartment; origin; unfitness grade evidence; gate state; gross/tare/net mass; input/output/reject masses; moisture w; dry matter d; salt/ash; stock movements; first-release event id; batch/sublot/genealogy ids; event type and parent event; original counted mass; return/rework/re-release quantities; prior-period burden reference; opening and closing water stocks; tissue, wash water, ice, formulation water, evaporation, wet rejects and entrained water by event; shore parcel and source waterbody; deposition or waste handover ID; gross load, tare, free water, sand, litter and algal fractions; waste status, recovery yield, status-change date and release evidence | Calibrated scales with declared drainage/ice removal; representative sampling across batch strata and documented water/dry-matter method; retain raw/replicate results and uncertainty. Trace receipts to the unique first qualified production-release event. Record batch/sublot/material-genealogy ids and distinguish first release, old finished-stock dispatch, retest, return, rework input/output and re-release. Deduplicate linked events and preserve prior-period product burdens; measure rework electricity, fuel, water, materials, replacement packaging and all losses through cp_activity_wild_collection/cp_waste_wild_collection. Re-release cannot increase B for already counted material. Reconcile the cohort final net mass once; carry later adjustments to that original cohort and disclose zero-new-output periods without normalizing by zero. Reconcile each received load by component before allocation. Match managed waste transfers to recovery records, residuals and stock changes. Require one entry route per physical portion. | kg; fraction | each batch and state change | complete representative season/period including failed and zero-output batches | wild_collection only, where applicable. all collection sites, transfers and gate stocks represented | per 1 kg reference flow | scale calibration; sample plan; moisture method; lot/stock reconciliation |
| cp_mass_conditioning | conditioning | biomass, water and state balance | weighing and laboratory record | batch id; taxon/mixture; collection mode/location/date; waterbody type and actual source compartment; origin; unfitness grade evidence; gate state; gross/tare/net mass; input/output/reject masses; moisture w; dry matter d; salt/ash; stock movements; first-release event id; batch/sublot/genealogy ids; event type and parent event; original counted mass; return/rework/re-release quantities; prior-period burden reference; opening and closing water stocks; tissue, wash water, ice, formulation water, evaporation, wet rejects and entrained water by event; shore parcel and source waterbody; deposition or waste handover ID; gross load, tare, free water, sand, litter and algal fractions; waste status, recovery yield, status-change date and release evidence | Calibrated scales with declared drainage/ice removal; representative sampling across batch strata and documented water/dry-matter method; retain raw/replicate results and uncertainty. Trace receipts to the unique first qualified production-release event. Record batch/sublot/material-genealogy ids and distinguish first release, old finished-stock dispatch, retest, return, rework input/output and re-release. Deduplicate linked events and preserve prior-period product burdens; measure rework electricity, fuel, water, materials, replacement packaging and all losses through cp_activity_conditioning/cp_waste_conditioning. Re-release cannot increase B for already counted material. Reconcile the cohort final net mass once; carry later adjustments to that original cohort and disclose zero-new-output periods without normalizing by zero. Reconcile each received load by component before allocation. Match managed waste transfers to recovery records, residuals and stock changes. Require one entry route per physical portion. | kg; fraction | each batch and state change | complete representative season/period including failed and zero-output batches | conditioning only, where applicable. all collection sites, transfers and gate stocks represented | per 1 kg reference flow | scale calibration; sample plan; moisture method; lot/stock reconciliation |
| cp_activity_wild_collection | wild_collection | fuel, utilities, refrigerant and packaging | meter, invoice and stock record | batch id; operation; operating hours; diesel kg; gas volume/state/density; kWh; delivered heat MJ; water kg; lubricant kg; refrigerant charge/recovery; packaging kg; opening/closing stocks; allocation driver | Meter actual equipment/line where possible; reconcile purchases with stock changes and maintenance logs; allocate shared utilities by justified measured drivers. Record temperatures and storage time and verify upstream provider boundary. | kg; kWh; MJ | each batch or logged meter interval | same complete production period as cp_mass_wild_collection | wild_collection only, where applicable. all attributable operations including idle/startup losses | per 1 kg reference flow | meter accuracy; invoices; stock/service logs; allocation record |
| cp_activity_conditioning | conditioning | fuel, utilities, refrigerant and packaging | meter, invoice and stock record | batch id; operation; operating hours; diesel kg; gas volume/state/density; kWh; delivered heat MJ; water kg; lubricant kg; refrigerant charge/recovery; packaging kg; opening/closing stocks; allocation driver Utility source and meter IDs, plant output, storage by lot, all deliveries, returns, network losses, allocation driver, provider scope, water m3 and density at recorded conditions, heat supply and return states, carrier mass and enthalpy | Meter actual equipment/line where possible; reconcile purchases with stock changes and maintenance logs; allocate shared utilities by justified measured drivers. Record temperatures and storage time and verify upstream provider boundary. Match source and delivery records over the same interval under calc_utility_supply. | kg; kWh; MJ | each batch or logged meter interval | same complete production period as cp_mass_conditioning | conditioning only, where applicable. all attributable operations including idle/startup losses | per 1 kg reference flow | meter accuracy; invoices; stock/service logs; allocation record |
| cp_waste_wild_collection | wild_collection | separate waste streams | weighbridge and treatment record | batch id; stream identity; wet mass; moisture; contaminant/salinity; destination; treatment boundary; transfer note; recovered product evidence; route ID; onsite treatment balance; external handover kg; direct outlet; reused kg; mixture density and water fraction; dissolved and suspended solids; receiving compartment | Weigh each waste stream separately, document actual disposal/recovery route and distinguish direct discharge, treatment and sold co-product; reconcile wastewater and reject balances. | kg | each batch or dispatch | same production period as cp_mass_wild_collection | wild_collection only, where applicable. all generated waste and actual receiving facilities | per 1 kg reference flow | transfer notes; analysis; receiving-facility confirmation |
| cp_waste_conditioning | conditioning | separate waste streams | weighbridge and treatment record | batch id; stream identity; wet mass; moisture; contaminant/salinity; destination; treatment boundary; transfer note; recovered product evidence; route ID; onsite treatment balance; external handover kg; direct outlet; reused kg; mixture density and water fraction; dissolved and suspended solids; receiving compartment | Weigh each waste stream separately, document actual disposal/recovery route and distinguish direct discharge, treatment and sold co-product; reconcile wastewater and reject balances. | kg | each batch or dispatch | same production period as cp_mass_conditioning | conditioning only, where applicable. all generated waste and actual receiving facilities | per 1 kg reference flow | transfer notes; analysis; receiving-facility confirmation |
| cp_emissions_wild_collection | wild_collection | individual elementary emissions | measurement or documented calculation | batch id; equipment; fuel mass; factor; factor source/year/unit; fuel quality; control; stack/engine test; pollutant and compartment; refrigerant opening/closing charge, additions/recovery | Use measured pollutant tests or justified compatible factors with fuel/activity records; reconcile refrigerant mass balance and calculate each emitted substance separately. Record unknowns rather than zero. | kg; factor-native units | each test/maintenance event and batch activity | same period and operating regimes as cp_mass_wild_collection | wild_collection only, where applicable. own vessel, vehicle, dryer and cold equipment only | per 1 kg reference flow | test report; factor applicability; fuel and refrigerant reconciliation |
| cp_emissions_conditioning | conditioning | individual elementary emissions | measurement or documented calculation | batch id; equipment; fuel mass; factor; factor source/year/unit; fuel quality; control; stack/engine test; pollutant and compartment; refrigerant opening/closing charge, additions/recovery | Use measured pollutant tests or justified compatible factors with fuel/activity records; reconcile refrigerant mass balance and calculate each emitted substance separately. Record unknowns rather than zero. | kg; factor-native units | each test/maintenance event and batch activity | same period and operating regimes as cp_mass_conditioning | conditioning only, where applicable. own vessel, vehicle, dryer and cold equipment only | per 1 kg reference flow | test report; factor applicability; fuel and refrigerant reconciliation |
| cp_ecology | wild_collection | ecological context and carbon fate | site and management record | waterbody type and actual source compartment; site polygon; habitat; taxa; biomass removed; effort; bycatch; harvest permit; recovery; monitoring; baseline; carbon content; fate | Document marine, brackish or freshwater site-specific stock, source-compartment and disturbance evidence and limitations with competent review; FAO/NRW marine-macroalgal advice is not a freshwater or microalgal factor; distinguish factual carbon content from proven atmospheric removal and long-term fate. | kg; area; documented observation | each collection campaign and monitoring event | declared season and observation period | actual marine, brackish or freshwater collection area and attributable effects | per 1 kg reference flow | permit; field records; independent ecological review |
| cp_capital_wild_collection | wild_collection | capital assets and maintenance replacement components | asset, purchase and maintenance ledger | asset/component id; material and mass; manufacturing/installation date; purchase quantity; in-use/stock/retirement changes; replacement mass; completed service; evidenced projected total lifetime service; batch service driver; manufacturing and treatment provider scope | Maintain two linked views: a dated unallocated physical asset/material ledger and a derived allocated LCI service ledger. Weigh or verify traceable bills of material; record full installation, replacement, internal transfer, in-use/opening/closing stock, repair, retirement and waste dispatch quantities by asset/component/event id. Use only these unallocated quantities for physical balances; allocated manufacturing or waste-service shares cannot establish physical conservation. Select one measured hour/trip/causal-output driver consistently and substantiate total lifetime service and uncertainty from maintenance/manufacturer/actual retirement records. Opening assets carry unallocated burdens; replacement components are calculated separately and do not reset the whole asset life. | kg; hours or documented service quantity | each asset, maintenance and retirement event with batch attribution | same period as cp_mass_wild_collection with in-use lifetime evidence | wild_collection only, where applicable. actual nets, equipment and components; manufacturing and actual treatment boundaries | per 1 kg reference flow | asset ledger; weighing/BOM; operating logs; lifetime support and sensitivity; provider scope |
| cp_capital_conditioning | conditioning | capital assets and maintenance replacement components | asset, purchase and maintenance ledger | asset/component id; material and mass; manufacturing/installation date; purchase quantity; in-use/stock/retirement changes; replacement mass; completed service; evidenced projected total lifetime service; batch service driver; manufacturing and treatment provider scope | Maintain two linked views: a dated unallocated physical asset/material ledger and a derived allocated LCI service ledger. Weigh or verify traceable bills of material; record full installation, replacement, internal transfer, in-use/opening/closing stock, repair, retirement and waste dispatch quantities by asset/component/event id. Use only these unallocated quantities for physical balances; allocated manufacturing or waste-service shares cannot establish physical conservation. Select one measured hour/trip/causal-output driver consistently and substantiate total lifetime service and uncertainty from maintenance/manufacturer/actual retirement records. Opening assets carry unallocated burdens; replacement components are calculated separately and do not reset the whole asset life. | kg; hours or documented service quantity | each asset, maintenance and retirement event with batch attribution | same period as cp_mass_conditioning with in-use lifetime evidence | conditioning only, where applicable. actual nets, equipment and components; manufacturing and actual treatment boundaries | per 1 kg reference flow | asset ledger; weighing/BOM; operating logs; lifetime support and sensitivity; provider scope |
| cp_transport_wild_collection | wild_collection | each outsourced transport leg | waybill and carrier record | batch id; carrier; vehicle/vessel technology; leg endpoints; actual load kg; actual distance km; load factor; empty/return leg; temperature control; allocation; provider-included fuel/capital/emissions | Verify each leg against waybills, load weighing and route/travel records. Declare inclusion of packaging/ice in transported mass; transport gross mass does not replace product net B. Verify provider t*km unit, distance/empty-leg and combustion coverage; own fuel and outsourced service are mutually exclusive for the same leg. | kg; km; t*km | each shipment | same batches/period as cp_mass_wild_collection | wild_collection only, where applicable. all outsourced legs from collection location to pre-gate locations | per 1 kg reference flow | waybill; load weighing; route record; provider scope and double-count check |
| cp_transport_conditioning | conditioning | each outsourced transport leg | waybill and carrier record | batch id; carrier; vehicle/vessel technology; leg endpoints; actual load kg; actual distance km; load factor; empty/return leg; temperature control; allocation; provider-included fuel/capital/emissions | Verify each leg against waybills, load weighing and route/travel records. Declare inclusion of packaging/ice in transported mass; transport gross mass does not replace product net B. Verify provider t*km unit, distance/empty-leg and combustion coverage; own fuel and outsourced service are mutually exclusive for the same leg. | kg; km; t*km | each shipment | same batches/period as cp_mass_conditioning | conditioning only, where applicable. all outsourced legs from collection location to pre-gate locations | per 1 kg reference flow | waybill; load weighing; route record; provider scope and double-count check |
| cp_r134a | conditioning | R134a make-up, internal recovery/recharge, storage and emissions | three-compartment stock and transfer ledger | period and event id; equipment/cylinder/store id; refrigerant identity; E0/E1 equipment charge; F external-origin actually charged and F_makeup subset; I removed into internal recovered store; R internally recharged; S0/S1 recovered-store stock; A recovered refrigerant externally received into S; U0/U1 unused-cylinder stock; P external purchases received into unused-cylinder stock; O_E/O_S/O_U exports/destruction/supplier returns; T_in/T_out other transfers and destination; measured leakage by compartment; scale/tare/uncertainty; prior-stock burden reference; virgin/reclaimed lot origin; separate A-origin and I-origin stock; actual charge by purpose; C0_primary/C0_reclaimed; asset-provider-embedded initial portion; same-asset h_pool/H_life and evidence; benefiting cohort | Weigh net R134a excluding cylinder tare at each receipt, charge, removal, recovery, export/destruction and stock count. Use equipment, recovered storage and unused-cylinder ledgers separately. Pair every internal transfer by common event id, source, destination and equal net mass; I enters S, R leaves S, and F leaves U only when its source is that unused stock. Distinguish external direct charging, fresh and recovered origin, initial charge and leak make-up; keep internal-I and external-A recovered stocks by lot and attribute actual issues using traceable records or an evidenced mixing rule, never silently zeroing unknown origin or arbitrarily choosing it. Verify the asset-provider-embedded initial manufacture and fraction; use the same asset service driver/lifetime evidence for the unembedded part and carry unallocated opening burdens; do not double count one transfer as both internal removal and external export. Record each compartment opening/closing stock and carry closing stock to the next period, including internal recovered stock; never cancel cross-period inventory change. Reconcile measured leakage against the balance residual within evidenced measurement uncertainty; record an unexplained or negative residual as unresolved, not automatically as leakage or zero. | kg | each receipt, charge, recovery, transfer, service, dispatch and stock count | same declared period and batch attribution as cp_mass_conditioning with cross-period stock continuity | every represented R134a circuit, recovered store and unused cylinder | per 1 kg reference flow | net weighing/tare; event-paired transfer log; stock counts; maintenance and recovery certificates; external receipt/return/destruction record; leak test and uncertainty |
| cp_r134a_handling | conditioning | r134a_synthetic_handling; r134a_reclaimed_handling | foreground_record | Supplier, route, lot, container, event date and ID, first-use status, opening/closing unused kg, receipts, transfers, first charges, returns, other exits, measured loss and fate, uncertainty, asset and service shares, provider overlap | Weigh by lot with recorded tare. Pair transfer records and link to cp_r134a by event. Check route, stock origin, prior burdens and loss evidence before allocation. | kg | Each handling event and period close | Full cohort including unused stocks carried across periods | All contributing stores and equipment | per 1 kg reference flow | Calibrated weights, custody records, loss reports and supplier inventories |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_batch | all inventory rows | Keep two non-additive views: (1) the unallocated physical event ledger for mass/stock/internal-transfer closure; (2) the attributed LCI ledger for product and lifetime-service burdens. Reconcile physical balances before allocation; do not add ledger totals to their allocated counterparts. For each final LCI row, q = attributable cohort amount / B exactly once; if its amount already contains / B, do not divide again. B counts unique first qualified production release only, excluding old finished-stock dispatch, retest, return and rework re-release. Inherit WIP/finished-stock burdens and failed-batch burdens; add actual rework inputs/packaging and losses against the original cohort without duplicate output credit. Zero-new-output periods retain the original-cohort adjustment or separately disclosed rework-service view, never a zero divisor or burden dilution. | batch exchange; B; cp_mass_wild_collection; cp_mass_conditioning; cp_activity_wild_collection; cp_activity_conditioning; cp_waste_wild_collection; cp_waste_conditioning; cp_emissions_wild_collection; cp_emissions_conditioning | amount per 1 kg reference flow | ghg-product-standard-2011 |
| calc_stage_trace | all inventory rows | Use each protocol only for its named process and applicable events. Match both sides of a transfer by lot and event ID. Record shared stocks and assets once, then reconcile stage shares to that single ledger. Where a downstream row consolidates several stages, retain the originating stage IDs and do not add the underlying events again. Match source and receiver masses on the same physical basis. Reconcile splits to all destinations, losses and stock changes before allocation. Cancel paired internal transfers only within the consolidated boundary. Keep supplier entry burdens. | cp_mass_wild_collection; cp_mass_conditioning; cp_capital_wild_collection; cp_capital_conditioning | Reconciled stage records before normalization |  |
| calc_utility_supply | wash_water; purchased_heat | For each water source use kg from measured mass or volume times density at matching conditions. Balance heat separately in MJ on a common enthalpy basis. Verify the net heat meter or calculate supply less return enthalpy flows integrated over time. Do not subtract a return twice. Account for carrier water separately. For each source and interval close opening stock + plant output + imports = closing stock + all net deliveries + exports + evidenced losses. Trace stored quantities with their original burdens. Reconcile internal transfers once. Match site receipts to actual use and site stock changes. Attribute plant output to users by traced deliveries and their share of network losses using measured route drivers across all users. For a shared loss pool L allocate L times each nonnegative driver divided by the positive sum of drivers. Reconcile the shares to L, retaining idle losses and losses on stored supply. Use direct losses only once. Preserve site quantities separately from this upstream attribution. Never assume equal plant and site amounts. Add uncovered distribution energy, treatment and infrastructure once. If a delivered provider already covers production and losses, use the matching delivered exchange instead of adding plant supply or those losses. Missing source, loss or coverage evidence leaves the bridge unresolved. | cp_activity_conditioning | Separate attributed plant and physical site quantities before normalization |  |
| moisture_balance | shore_cast_resource, shore_cast_waste, freshwater_biomass_resource, wild_biomass_resource, landed_algae, incoming_algae, gate_product, algal_reject, evaporation, wash_water, wash_effluent, mineral_reject | For each measured stream, dry matter = wet mass × (1 - w); reconcile tissue dry matter, retained salts/foreign matter, wastewater solids and stocks separately. Water removed follows the complete water balance, not a fixed fresh-to-dry ratio. Before allocation, opening water + incoming tissue water + wash and other supply water including ice and formulations = closing water + product water + water in rejects, sand and other residues + offsite effluent water + final direct water + evaporation. Include paired transfers at each stage and cancel them only at consolidation. Use mixture kg × measured water fraction, excluding dissolved and suspended solids. Count onsite treatment outputs once. Keep unknown closure unresolved. | wet mass; w; stocks; cp_mass_wild_collection; cp_mass_conditioning; cp_waste_wild_collection; cp_waste_conditioning; cp_activity_wild_collection; cp_activity_conditioning | wet/dry balance and supplementary dry-matter result | fao-seaweed-industry-2003 |
| electricity_mj | processing_electricity | MJ = metered kWh × 3.6; allocate actual attributable MJ then divide by B. | kWh; B; cp_activity_wild_collection; cp_activity_conditioning | MJ per 1 kg reference flow |  |
| elementary_emissions | collection_co2, collection_ch4, collection_n2o, collection_nox, collection_co, collection_so2, collection_nmvoc, collection_pm, dryer_co2, dryer_ch4, dryer_n2o, dryer_nox, dryer_co, dryer_so2, dryer_nmvoc, dryer_pm | For each substance, emitted kg = measured kg or measured fuel × verified applicable factor; unit-convert explicitly and allocate/divide by B. Do not use a CO2-equivalent result as an elementary substance amount. | fuel; factor; B; cp_emissions_wild_collection; cp_emissions_conditioning | substance kg per 1 kg reference flow | ghg-product-standard-2011 |
| capital_service | collection_net, retired_net | First close the dated physical asset/component ledger using full installation, internal-transfer, in-use stock, retirement and waste-dispatch masses; no service allocation enters that conservation equation. Separately derive each LCI service share = evidenced manufacturing mass or actual retirement/treatment quantity × cohort service / evidenced total lifetime service. Normalize that attributed LCI share by B once only; do not add the raw physical amount again or use the LCI share as physical waste evidence. Record actual maintenance materials/services separately, preserve opening stock and unallocated burdens, avoid repeated included manufacture/disposal, and disclose lifetime changes/sensitivity; no fixed lifetime or assumed retirement. | asset/component mass; batch service; lifetime total service; B; cp_capital_wild_collection; cp_capital_conditioning | allocated capital/retirement amount and compatible treatment per 1 kg reference flow | ghg-product-standard-2011 |
| freight_service | outsourced_freight | Leg service = actual load kg /1000 × actual km; sum actual allocated legs and divide by B. Treat empty/return legs consistently with provider scope; do not use tonne-distance to repeat included fuel, vehicle manufacture or emissions. | leg mass kg; leg distance km; allocation share; B; cp_transport_wild_collection; cp_transport_conditioning | t*km per 1 kg reference flow | ghg-product-standard-2011 |
| r134a_equipment_balance | refrigerant_makeup, r134a_initial_primary, r134a_reclaimed_makeup, r134a_initial_reclaimed, r134a_air | Residual L_E = E0 + F + R + T_Ein - E1 - I - O_E - T_Eout. E0/E1 are opening/closing equipment charge; F is actual charge from direct external delivery or unused cylinders, split into initial charge, non-reclaimed make-up F_makeup and direct reclaimed-origin make-up; R is actual charge from recovered storage, split by internal-I versus external-A origin and by initial/make-up purpose at event level; I is removal into internal recovered storage; O_E is direct external export/destruction; other T terms require named source/destination. F and R are mutually exclusive origins of the same charge event. I is not external export. | E0; F; R; T_Ein; E1; I; O_E; T_Eout; cp_r134a | equipment residual kg, distinct from measured leakage | ghg-product-standard-2011 |
| r134a_recovered_store_balance | refrigerant_makeup, r134a_initial_primary, r134a_reclaimed_makeup, r134a_initial_reclaimed, r134a_air | Residual L_S = S0 + I + A + T_Sin - S1 - R - O_S - T_Sout. S0/S1 are opening/closing internal recovered stock; A is externally received recovered material entering S; direct deliveries charged without storage are in F and never added to S through A; O_S is external export/destruction; other T terms retain source/destination. Pair I and R with equipment events, retain recovered quality/origin, and carry S1 into next period S0; do not cancel S1-S0 merely because storage is internal. | S0; I; A; T_Sin; S1; R; O_S; T_Sout; cp_r134a | recovered-store residual kg, distinct from measured leakage | ghg-product-standard-2011 |
| r134a_unused_cylinder_balance | refrigerant_makeup, r134a_initial_primary, r134a_reclaimed_makeup, r134a_initial_reclaimed, r134a_air | Residual L_U = U0 + P + T_Uin - U1 - F_U - O_U - T_Uout. U0/U1 are unused-cylinder opening/closing net refrigerant stock; P is actual external purchase receipt into unused-cylinder stock; F_U is the subset of F actually charged from that stock; directly charged external deliveries are in F but not F_U/P for the same event. O_U identifies supplier returns, external export or destruction separately. Internal recovered material belongs in S, not a fresh purchase P. Pair all internal transfers and preserve cross-period stock and burden origin. | U0; P; T_Uin; U1; F_U; O_U; T_Uout; cp_r134a | unused-cylinder residual kg and external-purchase/charge reconciliation | ghg-product-standard-2011 |
| r134a_release_quantity | refrigerant_makeup, r134a_initial_primary, r134a_reclaimed_makeup, r134a_initial_reclaimed, r134a_air | Keep each L_E/L_S/L_U residual separate from directly measured leakage. Only a complete balanced and uncertainty-reviewed residual may support an estimated emission; unknown transfers or negative/unexplained residuals remain unresolved. Use measured leakage or its accepted estimate for each compartment once, never both; total eligible emitted mass is the non-overlapping sum across E/S/U. The product row uses only F_makeup, not P, I or internal-recovery recharge R. Track receipt A, opening/closing stock, charge purpose and exports by externally reclaimed lot. Actual Q_A_makeup is counted once by r134a_reclaimed_makeup; initial-charge manufacture uses its route-specific initial row and the same asset service attribution, never the whole receipt A/current B. Do not conceal external supply as internal-I recovery or count its later internal transfer again. Allocate attributable product/emission kg to the represented cohort and divide by B once; internal paired transfers cancel only within the same complete boundary/period, never by deleting opening/closing storage stocks. | F_makeup; L_E; L_S; L_U; measured compartment leakage; B; cp_r134a | external make-up kg and emitted kg per 1 kg reference flow, with unresolved residuals disclosed | ghg-product-standard-2011 |
| calc_handling_supply | r134a_synthetic_handling; r134a_reclaimed_handling | For each supplier lot and route, close unused opening kg + external receipts + traced transfers in = closing unused kg + first charges + returns and other documented exits + transfers out + confirmed pre-use loss. Use disjoint events and cancel matched internal transfers. Trace externally reclaimed lots even in shared recovered stores. Do not treat unexplained residuals as loss. Carry stored supply burdens across periods. Account for the upstream production or reclamation of confirmed losses once, including losses when no charge occurs. Exclude quantities already covered in supplier or asset burdens. Keep these losses outside charged initial and make-up kg. Attribute commissioning losses on the same lifetime service basis as the associated initial supply. Assign routine losses by documented causal shares across all users including idle and failed operations. For each route, the attributable supply in kg is the sum of unembedded loss kg per event times its beneficiary share. Require nonnegative shares summing to one over all beneficiaries and periods. Normalize once. Retain full physical kg. Count only evidenced atmospheric releases in the existing air ledger once, with no second release for the same loss. Internal recovered gas carries no new supply burden. Missing origin or attribution stays unresolved. | cp_r134a_handling; cp_r134a | Attributed pre-use supply losses in kg by route per reference flow |  |
| r134a_initial_supply_attribution | r134a_initial_primary, r134a_initial_reclaimed | For each asset and external supply route, unembedded initial manufacturing/reclamation supply amount = C0_route_unembedded × h_pool / H_life; then divide by B once. C0_route_unembedded is the quality/origin-evidenced initial portion absent from the asset provider dataset; if the provider already includes it, duplicate standalone supply is zero while full physical charge still enters E/S/U ledgers. h_pool and H_life use that same asset, service unit and cohort attribution; cumulative shares cannot exceed the evidenced lifetime total, with unallocated burdens and re-estimation carried across periods. Internal recovered reuse creates no new manufacture; recurring make-up/actual reclamation service follows actual beneficiary records separately. Never lifetime-scale physical charge, stock or leakage. Missing evidence does not justify full installation-period C0/B as a default. | C0_route_unembedded; h_pool; H_life; B; asset-provider initial-inclusion evidence; origin lot; cp_r134a; cp_capital_conditioning | unembedded initial supply quantity/burden per 1 kg reference flow, separate from full physical balance | ghg-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | all biomass rows | Confirm wild origin, taxon, actual non-human-food grade, state and compatible upstream burden. Generic flow identity is insufficient for those claims. | origin/grade and supplier records |
| dq_period | all inventory rows | Cover the same representative period, sites and batches; disclose seasonality, failures, gaps, allocation, stock carryover and uncertainty. | cp_mass_wild_collection; cp_mass_conditioning; cp_activity_wild_collection; cp_activity_conditioning; cp_waste_wild_collection; cp_waste_conditioning; cp_emissions_wild_collection; cp_emissions_conditioning |
| dq_ranges | major inputs and wastes | No default numerical amount, moisture, yield, energy or loss range is established. Use collected records and justified measurement/balance tolerances. Unmatched historical or cultivated cases cannot supply category ranges. | batch measurement evidence |
| dq_ecology | wild_collection | Disclose habitat, recovery and carbon-fate uncertainties; an inventory with incomplete ecosystem characterization cannot claim ecological neutrality or carbon removal. | cp_ecology; nrw-seaweed-hand-harvesting-2022 |
| dq_release_uniqueness | all inventory rows | Require batch/sublot/material-genealogy and event-level uniqueness for first production release. Reconcile old finished stock, retest, returns and rework separately; preserve inherited burdens and actual rework inputs/losses. Never count the same product mass again in B or hide a zero-new-output cohort. | cp_mass_wild_collection; cp_mass_conditioning; cp_activity_wild_collection; cp_activity_conditioning; cp_waste_wild_collection; cp_waste_conditioning |
| dq_ledger_views | collection_net, retired_net | Physical installation/stock/retirement/waste/internal transfers remain unallocated, dated and mass-balanced; the separate attributed LCI service ledger is normalized once and never used as physical conservation evidence. | cp_capital_wild_collection; cp_capital_conditioning; normalize_batch; capital_service |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_identity | reference product | Reject missing wild-origin, actual unfitness, species/mixture, state, gate or moisture qualifiers. Non-food intended use, a CPC code and a generic UUID do not prove them; no feed-safety claim is established. For each shore lot verify the source compartment and custody. Reject simultaneous shore_cast_resource and shore_cast_waste for the same external receipt, duplicate upstream withdrawals, unsupported conversion of waste to product or use of cleanup quantities in B. | fao-seaweed-industry-2003 |
| v_basis | all inventory rows | Require one 1 kg net gate-state denominator, positive B and matched batches. Check wet and dry balances, explicit evaporation/ice/free-water treatment and allocation totals. Do not compare fresh, frozen and dried kg results without equivalent function, quality, moisture and storage/boundary evidence; dry-matter scaling alone is insufficient. | ghg-product-standard-2011 |
| v_complete | inventory completeness | Reconcile all actual exchanges against meter, purchase, stock and disposal records; preserve failed batches and inherited work-in-progress burdens. An absent conditional row needs route evidence; unknown is not zero. Add each other actual fuel, chemical, refrigerant, material or elementary emission as one atomic row. Unverified UUIDs and provider compatibility remain explicit. Check that each wastewater split closes with stocks and has a unique destination. Reject overlapping treatment and direct emissions or use of bulk effluent mass as water without a measured composition. | ghg-product-standard-2011 |
| v_carbon | carbon and claims | Reject automatic negative emissions from harvesting, carbon content, beach cleaning or biological origin. Require explicit fate, boundary, method and uncertainty for biogenic carbon; retain site-specific ecological evidence limitations. No carbon-removal certification or product superiority follows from this PCR. | ghg-product-standard-2011; nrw-seaweed-hand-harvesting-2022 |
| v_refrigerant_loop | refrigerant_makeup, r134a_initial_primary, r134a_reclaimed_makeup, r134a_initial_reclaimed, r134a_air | Require separate E/S/U opening and closing stocks and paired internal transfers, with external receipts, actual charge, exports/returns/destruction and all other destinations identified. Internal recovery/recharge is neither a new purchase nor leakage; purchases alone do not prove charge or emissions. Preserve cross-period recovered and unused stock changes. Separate measured leakage from balance residuals; incomplete, unexplained or negative residuals make the emissions check inconclusive rather than zero or an automatic release. | ghg-product-standard-2011 |
| v_utility_supply | wash_water; purchased_heat | Check source and user balances, non-overlapping coverage and a single normalization. Reject unsupported unit yields or duplicate delivery burdens. |  |
| v_handling_supply | r134a_synthetic_handling; r134a_reclaimed_handling | Reconcile loss lots with charged, unused, returned and exported stock. Reject omitted upstream loss burdens, duplicate supply or release, and inferred emissions from unexplained stock differences. |  |
| v_stage_trace | all inventory rows | Reject missing transfer partners, duplicate source events in consolidated totals, and stage shares exceeding the common stock or asset burden. Require allocation to reconcile across all users. |  |
| v_refrigerant_supply_routes | refrigerant_makeup, r134a_initial_primary, r134a_reclaimed_makeup, r134a_initial_reclaimed | Assign each charged mass to one mutually exclusive external route/purpose: non-reclaimed make-up, externally reclaimed make-up, non-reclaimed synthesis initial charge or externally reclaimed initial charge; internal recovery is not a purchase. Retain native chemical-synthesis and freezer/cold-room make-up restrictions; other origins/uses require compatible identity and supplier evidence. Connect unembedded initial manufacture to the same asset lifetime service; do not duplicate embedded supply, infer leakage from manufacturing allocation or hide the unverified reclaimed-initial UUID. | ghg-product-standard-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Intermediate wild-algal biomass production, declared cradle-to-gate, 1 kg net state-specific product |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Upstream raw-biomass input only when wild origin, actual unfitness grade, species, state, moisture, gate, period and provider boundaries match |
| excluded_use | Food or feed safety certification; cultivated-algae substitution; finished extract/fertilizer function; cross-state kg comparison; carbon removal or avoided cleanup claim |
| required_metadata | All reference qualifiers; batch/period; net output B; wet/dry balances; actual operations; upstream links; allocation; waste and ecological context |
| required_quality_disclosure | Data coverage and uncertainty; unresolved UUID/provider/range evidence; factor applicability; conditional exclusions; stock and biogenic-carbon treatment |
| update_trigger | Changed species/origin, unfitness basis, state/moisture specification, harvest method, energy supply, equipment, waste route, allocation or ecological evidence |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| fao-seaweed-industry-2003 | handbook | D. J. McHugh (2003), A guide to the seaweed industry, FAO Fisheries Technical Paper 441, chapters 4 and 9; https://www.fao.org/4/Y4765E/y4765e07.htm ; https://www.fao.org/4/Y4765E/y4765e0c.htm ; retrieved 2026-12-09 | Historical examples of wild collection, industrial raw biomass, drying/milling and distinct extracts; not current legal approval, unfitness certification or numerical defaults |
| nrw-seaweed-hand-harvesting-2022 | official_guidance | Natural Resources Wales, Detailed Guidance for Seaweed Hand Harvesting, GN011 version 2.0 (December 2022), pp. 2, 7, 11–13 and 22–24; https://naturalresources.wales/media/696117/gn-011-detailed-guidance-harvesting-seaweed.pdf ; retrieved 2026-12-09 | Site/species, attached/drift, recovery and ecological disturbance disclosure; Wales hand-harvest context only, no universal quota |
| ghg-product-standard-2011 | standard | WRI/WBCSD (2011), Product Life Cycle Accounting and Reporting Standard, chapters 6–9 and 11; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf ; retrieved 2026-12-09 | Intermediate-product gate boundary, allocation, data quality, separate biogenic/fossil reporting and exclusions of offsets/avoided emissions; not a marine sequestration method |
