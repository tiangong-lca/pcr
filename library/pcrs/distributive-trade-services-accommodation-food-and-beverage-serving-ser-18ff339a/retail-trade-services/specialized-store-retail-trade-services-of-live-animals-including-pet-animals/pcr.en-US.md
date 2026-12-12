---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-live-animals-including-pet-animals
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Specialized-store retail service for individually housed adult Syrian hamsters

## 1. Scope and Applicability

This candidate specifies incremental physical specialist-store retail and welfare-related holding of fully weaned adult nonpregnant Syrian hamsters, one sex/configuration per pool, individually housed. scope_gate, retail_boundary and route_equipment fix applicability. It is a narrower subset of live-animal retail, not all animals or fish. All quantities must be measured for the actual site; no claim is made that a particular store has already met these conditions.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-live-animals-including-pet-animals |
| classification_refs | CPC 3.0 62214; narrower |
| covered_products | Specialized-store retail service for individually housed adult Syrian hamsters |
| excluded_products | Breeding; fish; food animals; other species; wholesale; mixed shops; remote fulfilment; onsite medication without extension |
| representative_product | Mesocricetus auratus, fully weaned adult nonpregnant, one sex and measured arrival size/age configuration |
| production_route | Physical receipt, individual cage husbandry, health check, assisted counter handover; actual alternate custody/fate tracked |
| market_state | Healthy live pet animal, suitable carrier; biomass and packaging independent |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Specialized-store retail service for individually housed adult Syrian hamsters |
| How much | One final valid individually identified live-animal retail acceptance |
| How well | scope_gate and retail_boundary healthy acceptance, species/stage/configuration and competent welfare checks |
| How long or cycle | Full prospectively fixed pool, all residence/empty/failure periods and late-return corrections through actual fate |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Specialized-store retail service for individually housed adult Syrian hamsters |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | species and lineage; sex and adult weaned state; arrival age and measured size range; health and acceptance gate; store and specialist channel evidence; individual cage configuration; pool period and cutoff; Q and gross custody events; S F T O original responsibility; feed water bedding route; exterior species and waste fate; provider stages and asset history |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | retail_service | Number of items | Item(s) | One service per distinct finally accepted original; Q/Q. Count is independent of measured animal kg, residence h and consumed feed kg; quantity_ledger fixes reconciliation. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Supplier dispatch source W and independent I; live actual store receipt with full identity/health/mass |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Narrower subset of CPC62214 live animals, excluding group041 fish |
| recursive_input_rule | Same-category retail is not recursively selected as animal manufacture; source W/I has exact production boundary and no overlapping retail stage |
| upstream_dataset_requirement | Actual source W/I required for F; S is optional separate GOODS; other actual inputs require matching complete backgrounds |
| disclosure | RETAIL boundary, missing identity/site/provider/matrix evidence, uncertainty, open ownership and scientific review |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | all inventory rows | Admit only a documented physical specialist pet store, with a narrow related assortment, face-to-face selection, staff handover and purchaser care information. UN622 says assistance is often provided; the assisted route here is a PCR choice. One pool is one store, prospectively fixed period, sex, supplier lineage, adult fully weaned nonpregnant Mesocricetus auratus configuration with measured arrival age/weight range and individual housing. No breeding, fish, food animals, wholesale, mixed-store sales, internet-only fulfilment or customer delivery. Actual site, branch stock, species and route evidence are required; a website listing is insufficient. | un-cpc622; un-cpc62214; defra-pets |
| retail_boundary | all inventory rows | RETAIL starts at supplier-dispatch responsibility for inbound movements and physical store receipt for husbandry, and ends at final valid healthy live customer acceptance or an evidenced alternate custody/fate, with attributable aftereffects through actual treatment and asset life. Healthy acceptance requires individual identity, actual species/sex/stage/mass, competent health assessment, suitable safe carrier, care advice and signed custody. Ill, injured, dead, escaped, refused or acceptance-revoked animals give no service; welfare duties and all resources continue. Refund alone is not revocation. Whole-animal manufacture at supplier dispatch W and independent inbound I follow responsibility_owner; RETAIL includes failed F originals only. Successful S manufacture and S inbound belong only to separately named GOODS, never a RETAIL completion prerequisite. O current and T evidenced external continuing responsibility remain open disclosed balances, not omitted or zero. | defra-pets |
| route_equipment | support | This route uses individually identified nonporous cage kits, one actual complete dry pelleted hamster feed formulation, dust-free wood shavings litter, shredded-paper nesting, potable water bottles, aqueous hydrogen-peroxide disinfectant, disposable paperboard customer carriers and reusable cleaning tools. No live plants or algae, so no photosynthesis credit. Record exact actual material/model/BOM and feed formulation suitability, batch composition and state. No diet factor, physiological rate, fixed water loss or nominal body mass is supplied. Unlisted food, supplements, medicines, PPE, cleaning formulations, packaging, pest control or treatment require named specific atomic extensions and synchronized methods before completeness. Offsite veterinary care is included by vet_episode; onsite medication/euthanasia is outside this admitted route and requires extension, never delayed care. | defra-pets |
| plant_gate | support | Admit measured electric lighting, fans, retail IT, resistance water heating and resistance space heating with operational electricity and separately identified assets. Require full-period room comfort/health observations and full served-area plant survey: own, shared, landlord, leased, temporary and standby, open/closed/idle/maintenance intervals. Combustion, purchased heat, refrigerant heating/cooling, compressed purchased oxygen and bottled gases must be proved absent across these scopes; unknown blocks admission. No absence claim excludes the admitted electric equipment or staff hot-water hygiene. Refrigerated feed, carcass freezing or active cooling requires its own actual plant extension; ambient carcass holding is admitted only with competent lawful hygienic safe time/fate evidence. | defra-pets |
| provider_contract | all inventory rows | Each provider has exact actual source ID, object/state, geography/time, boundary, unit, original denominator and included-stage vector. Expand compatible provider rows to raw amounts, remove only documented overlaps, attribute once and divide by Q once; z per provider D becomes z*D first. A billed service hour is not an animal count or kg. Unknown coverage, missing original unit/denominator or partial treatment blocks completeness. Animal physical satellites are only custody bookkeeping; their upstream manufacture is characterized exclusively by failed_original and the separate GOODS system. No treatment, electricity, freight, maintenance or carrier manufacture already inside a proved complete package is counted again. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| animals | Identified animal custody and retail acceptance | required | All actual route events; conditional rows require evidence of presence/absence | Identified animal custody and retail acceptance | per reference flow |
| husbandry | Individual cage husbandry and actual chemical-species transfers | required | All actual route events; conditional rows require evidence of presence/absence | Individual cage husbandry and actual chemical-species transfers | per reference flow |
| support | Actual retail infrastructure and transport support | required | All actual route events; conditional rows require evidence of presence/absence | Actual retail infrastructure and transport support | per reference flow |
| residual | Whole residual carriers through actual full treatment | required | All actual route events; conditional rows require evidence of presence/absence | Whole residual carriers through actual full treatment | per reference flow |

### Process: Identified animal custody and retail acceptance (`animals`)

#### Inputs

##### Product flows

###### Supplier-dispatch complete adult Syrian hamster, retailer-responsible failure (`failed_original`)

Complete original animals whose current F ownership expands exact W and independent I under responsibility_owner; no current-biomass substitution.

- Selected flow: Supplier-dispatch complete adult Syrian hamster, retailer-responsible failure
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_F/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_animals`
- Sources: `defra-pets`

#### Outputs

##### Product flows

###### Live adult Syrian hamster transferred between store custody processes (`internal_live`)

Actual unique internal handovers, including quarantine moves, with transfer pair cancellation; custody satellite only.

- Selected flow: Live adult Syrian hamster transferred between store custody processes
- Flow property / unit: Number of items / Item(s)
- Amount rule: H/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_animals`
- Sources: `defra-pets`

###### Live adult Syrian hamster handed to customer (`customer_live`)

All actual gross customer handover events, including failed acceptance and later returns; distinct from final Q and not a second manufacture.

- Selected flow: Live adult Syrian hamster handed to customer
- Flow property / unit: Number of items / Item(s)
- Amount rule: X_customer/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_animals`
- Sources: `defra-pets`

###### Live adult Syrian hamster transferred to named noncustomer custodian (`external_live`)

Actual supplier/vet/custodian outgoing handovers with recipient, health, source and continuing responsibility; no automatic waste designation.

- Selected flow: Live adult Syrian hamster transferred to named noncustomer custodian
- Flow property / unit: Number of items / Item(s)
- Amount rule: X_external/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_animals`
- Sources: `defra-pets`

###### Specialized-store retail service for individually housed adult Syrian hamsters (`retail_service`)

Final valid healthy live retail acceptance service; service quantity does not measure animal mass or husbandry duration.

- Selected flow: Specialized-store retail service for individually housed adult Syrian hamsters
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_animals`
- Sources: `defra-pets`

### Process: Individual cage husbandry and actual chemical-species transfers (`husbandry`)

#### Inputs

##### Product flows

###### Complete dry pelleted hamster feed (`feed`)

Actual single batch formulation wet product mass first allocated to feeding or pre-use loss; composition and suitability evidenced.

- Selected flow: Complete dry pelleted hamster feed
- Flow property / unit: Mass / kg
- Amount rule: G_feed/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `defra-pets`

###### Dust-free wood shavings litter (`litter`)

Actual supplied wood species/material state used as litter, with moisture measured independently.

- Selected flow: Dust-free wood shavings litter
- Flow property / unit: Mass / kg
- Amount rule: G_litter/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `defra-pets`

###### Shredded paper nesting material (`nesting`)

Actual clean paper source provided for nesting, separate from paperboard carrier.

- Selected flow: Shredded paper nesting material
- Flow property / unit: Mass / kg
- Amount rule: G_nesting/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `defra-pets`

###### Aqueous hydrogen peroxide disinfectant formulation (`peroxide`)

Actual complete formulation product mass at measured concentration, veterinary/manufacturer suitability and use evidence; not pure active mass.

- Selected flow: Aqueous hydrogen peroxide disinfectant formulation
- Flow property / unit: Mass / kg
- Amount rule: G_peroxide/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `defra-pets`

###### Potable water supplied for animal drinking (`drinking_water`)

Actual imported refill supply volume, retaining bottle residual, spills and retained states separately.

- Selected flow: Potable water supplied for animal drinking
- Flow property / unit: Volume / m3
- Amount rule: V_drink/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water`
- Sources: `defra-pets`

###### Potable water supplied for cage and hand washing (`cleaning_water`)

Actual imported cage/tool/room/hand-hygiene supply attributed by source_share; not drinking refill volume.

- Selected flow: Potable water supplied for cage and hand washing
- Flow property / unit: Volume / m3
- Amount rule: V_clean/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water`
- Sources: `defra-pets`

###### Offsite veterinary treatment episode for identified Syrian hamster (`vet_episode`)

One actual contract-bounded clinical episode, exact procedures, drugs, disposables, energy and clinical-waste treatment vector included; animal transport and retail care excluded.

- Selected flow: Offsite veterinary treatment episode for identified Syrian hamster
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_vet/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_vet`
- Sources: `defra-pets`

###### Live adult Syrian hamster received at individual holding cage (`internal_live_in`)

Same unique transfer_ID/original_ID events as internal_live, an uncharacterized physical intermediate with H/Q, not fixed1 or a new original.

- Selected flow: Live adult Syrian hamster received at individual holding cage
- Flow property / unit: Number of items / Item(s)
- Amount rule: H/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_holding`
- Sources: `defra-pets`

##### Elementary flows

###### Oxygen taken from outdoor air (`oxygen_in`)

Measured oxygen uptake from outdoor air in the air-resource compartment, distinct from purchased oxygen. O_ENV=IN_O2 sums magnitudes of uncertainty-resolved inward E_O2_k only, before any netting across paths or times. Unresolved sign/cadence blocks completion under gas_flux.

- Selected flow: oxygen `e2fb04b0-6555-11dd-ad8b-0800200c9a66`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: O_ENV/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`
- Sources: `sable-flow`

###### Carbon dioxide taken from outdoor air (`co2_in`)

Measured real environmental CO2 uptake; no assumed photosynthesis or automatic credit. CO2_IN=IN_CO2 sums magnitudes of uncertainty-resolved inward E_CO2_k only; period net does not determine this input. Unresolved sign/cadence blocks completion under gas_flux.

- Selected flow: Carbon dioxide taken from outdoor air
- Flow property / unit: Mass / kg
- Amount rule: CO2_IN/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`
- Sources: `sable-flow`

###### Water vapor taken from outdoor air (`vapor_in`)

Measured environmental vapor uptake, distinct from potable liquid supply. H2O_IN=IN_H2O sums magnitudes of uncertainty-resolved inward E_H2O_k only, distinct from actual outward vapor and potable supply. Unresolved sign/cadence blocks completion under gas_flux.

- Selected flow: Water vapor taken from outdoor air
- Flow property / unit: Mass / kg
- Amount rule: H2O_IN/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`
- Sources: `sable-flow`

#### Outputs

##### Elementary flows

###### Oxygen released to outdoor air (`oxygen_out`)

Measured real exterior oxygen release including actual peroxide decomposition contribution, never internal-only production. O_OUT=OUT_O2 sums uncertainty-resolved outward E_O2_k only, independently from oxygen_in. Unresolved sign/cadence blocks completion under gas_flux.

- Selected flow: oxygen `08a91e70-3ddc-11dd-9745-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: O_OUT/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`
- Sources: `sable-flow`

###### Biogenic carbon dioxide released to outdoor air (`co2_out`)

Source-resolved real exterior biogenic CO2, not total room CO2 including people or supply. CO2_OUT=OUT_CO2 sums uncertainty-resolved outward E_CO2_k only, independently from co2_in. Unresolved sign/cadence blocks completion under gas_flux.

- Selected flow: carbon dioxide (biogenic) `08a91e70-3ddc-11dd-9c15-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: CO2_OUT/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`
- Sources: `sable-flow`

###### Water vapor released to outdoor air (`vapor_out`)

Actual exterior vapor after independent liquid/capture stocks; stocks are QA not another flux deduction. H2O_OUT=OUT_H2O sums uncertainty-resolved outward E_H2O_k only, independently from vapor_in. Unresolved sign/cadence blocks completion under gas_flux.

- Selected flow: water vapour `fe0acd60-3ddc-11dd-ac04-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: H2O_OUT/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`
- Sources: `sable-flow`

###### Ammonia released to outdoor air (`ammonia_out`)

Real source-resolved exterior ammonia from excreta/bedding, not nitrogen content of whole waste. NH3_OUT=OUT_NH3 sums resolved outward cells only; any actual inward NH3 cell requires a matching input extension even when period net is outward. Unresolved sign/cadence blocks completion under gas_flux.

- Selected flow: ammonia `08a91e70-3ddc-11dd-a2a9-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: NH3_OUT/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`
- Sources: `sable-flow`

###### Biogenic methane released to outdoor air (`methane_out`)

Real source-resolved exterior biogenic methane, uncertain measurements retained. CH4_OUT=OUT_CH4 sums resolved outward cells only; any actual inward CH4 cell requires a matching input extension even when period net is outward. Unresolved sign/cadence blocks completion under gas_flux.

- Selected flow: Biogenic methane released to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: CH4_OUT/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`
- Sources: `sable-flow`

###### Nitrous oxide released to outdoor air (`nitrous_out`)

Real source-resolved exterior nitrous oxide, no literature physiological default. N2O_OUT=OUT_N2O sums resolved outward cells only; any actual inward N2O cell requires a matching input extension even when period net is outward. Unresolved sign/cadence blocks completion under gas_flux.

- Selected flow: Nitrous oxide released to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: N2O_OUT/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`
- Sources: `sable-flow`

### Process: Actual retail infrastructure and transport support (`support`)

#### Inputs

##### Product flows

###### Alternating-current electricity at store supply (`electricity`)

Measured operational electricity; subtract provider-contained power ONLY for the exact same proven stage already contained by this parent meter, under utility_quantities. Independent/disjoint provider power is never subtracted.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: E_MJ/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources:

###### Complete disposable paperboard live-hamster carrier (`paper_carrier`)

Complete actual ventilated transport box and exact BOM, independently counted at first use or pre-use loss; animal is not its packaging.

- Selected flow: Complete disposable paperboard live-hamster carrier
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_box/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources:

###### Loaded later-stage road freight service (`loaded_freight`)

Actual loaded consignment activity, separate from I_i and complete-provider freight. transport_quantities fixes direct physical-activity versus trip source-service attribution modes and remaining original/owner layers.

- Selected flow: Loaded later-stage road freight service
- Flow property / unit: Transport activity / tkm
- Amount rule: T_loaded/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources:

###### Empty later-stage road vehicle movement service (`empty_freight`)

Actual causal empty travel with its own frozen reserved capacity allocation. transport_quantities fixes direct physical-activity versus trip source-service attribution modes and remaining original/owner layers.

- Selected flow: Empty later-stage road vehicle movement service
- Flow property / unit: Transport activity / vehiclekm
- Amount rule: T_empty/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources:

###### Powered stationary later-stage road vehicle service (`idle_freight`)

Actual powered stationary idle time including failed handovers, not zero-distance tkm. transport_quantities fixes direct physical-activity versus trip source-service attribution modes and remaining original/owner layers.

- Selected flow: Powered stationary later-stage road vehicle service
- Flow property / unit: Transport activity / vehicleh
- Amount rule: T_idle/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources:

###### Complete identified hamster cage-kit capital service (`cage_lease`)

Whole specific cage-kit lifetime vector allocated by measured reserved kit time.

- Selected flow: Complete identified hamster cage-kit capital service
- Flow property / unit: Service exposure / h
- Amount rule: H_cage/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete identified store building-shell capital service (`building_lease`)

Whole defined building-shell vector by measured served-area time, equipment explicitly excluded.

- Selected flow: Complete identified store building-shell capital service
- Flow property / unit: Service exposure / m2*h
- Amount rule: AH_building/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete identified paperless retail terminal capital service (`pos_lease`)

Exact complete terminal lifecycle excluding network operation, per reserved device time.

- Selected flow: Complete identified paperless retail terminal capital service
- Flow property / unit: Service exposure / h
- Amount rule: H_pos/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete identified electric luminaire capital service (`light_lease`)

Whole luminaire capital including its actual lamp/driver BOM, operation excluded.

- Selected flow: Complete identified electric luminaire capital service
- Flow property / unit: Service exposure / h
- Amount rule: H_light/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete identified ventilation-fan capital service (`fan_lease`)

Whole fan capital, operation excluded; ventilation air is not an emission factor.

- Selected flow: Complete identified ventilation-fan capital service
- Flow property / unit: Service exposure / h
- Amount rule: H_fan/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete identified electric resistance water-heater capital service (`water_heater_lease`)

One actual complete water-heater model and source with independently measured reserved time.

- Selected flow: Complete identified electric resistance water-heater capital service
- Flow property / unit: Service exposure / h
- Amount rule: H_water_heater/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete identified electric resistance space-heater capital service (`space_heater_lease`)

One actual complete space-heater model and source with independently measured reserved time.

- Selected flow: Complete identified electric resistance space-heater capital service
- Flow property / unit: Service exposure / h
- Amount rule: H_space_heater/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete identified reusable cage-cleaning toolkit capital service (`tool_lease`)

One actual complete reusable cleaning toolkit contract/BOM includes every real brush, scraper, bucket and room-cleaning implement; record reserved kit time and exclude consumables.

- Selected flow: Complete identified reusable cage-cleaning toolkit capital service
- Flow property / unit: Service exposure / h
- Amount rule: H_tool/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete contracted retail transaction backend service (`backend`)

Actual complete contract-bundle delivery hours, distinct from its separately typed processing/subscription source denominators under backend_quantities; exact complete source vectors required. No CCTV or printing without extension.

- Selected flow: Complete contracted retail transaction backend service
- Flow property / unit: Time / h
- Amount rule: H_backend/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_backend`
- Sources:

### Process: Whole residual carriers through actual full treatment (`residual`)

#### Outputs

##### Waste flows

###### Wet soiled hamster bedding containing excreta and residual feed (`bedding_waste`)

Whole actual mixed carrier to matched full treatment; no duplicate contained urine, faeces, water or feed.

- Selected flow: Wet soiled hamster bedding containing excreta and residual feed
- Flow property / unit: Mass / kg
- Amount rule: U_bedding/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources:

###### Dead Syrian hamster carcass (`carcass_waste`)

Actual separately weighed carcass to its lawful complete treatment; F manufacture is independent from current carcass mass.

- Selected flow: Dead Syrian hamster carcass
- Flow property / unit: Mass / kg
- Amount rule: U_carcass/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources:

###### Whole cage-cleaning liquid effluent (`effluent_waste`)

Whole actual liquid carrier with dissolved/suspended contents at measured density to matched complete treatment.

- Selected flow: Whole cage-cleaning liquid effluent
- Flow property / unit: Mass / kg
- Amount rule: U_effluent/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources:

###### Discarded complete paperboard hamster carrier (`carrier_waste`)

Actual wet whole used/damaged box state to matching complete treatment; new carrier manufacture is counted once at first use.

- Selected flow: Discarded complete paperboard hamster carrier
- Flow property / unit: Mass / kg
- Amount rule: U_carrier/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources:

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| responsibility_owner | failed_original | For each original_ID preserve dispatch whole-animal production vector W_i and separate actual inbound vector I_i. Do not partition frozen W_i by later growth or drinking-water gain. Current exclusive one-hot S_i+F_i+T_i+O_i=1; S means final valid service, F confirmed retailer-responsible irreversible failure including death or confirmed unrecovered escape, T named continuing third-party responsibility with signed acceptance, O unresolved/current stock. Supplier refusal/return is not automatically T or F; follow actual contract and fate. Current F numerator is sum F_i*(W_i+I_i), represented by N_F/Q complete original animals and per-original vectors, never living current mass. Later resale or recovered escape replaces prior ownership/version and corrects the original pool, never buys manufacture twice. Successful goods use sum S_i*(W_i+I_i) only in GOODS. Unknown owner/vector/stage separation remains incomplete. |  |
| source_share | all inventory rows | Direct measured source subdivision has priority: q_h=q_direct_h+q_shared*a_h; all direct parts plus shared remainder reconcile to the source. Cage husbandry residual utilities use reserved actual cage-volume*time over all served cages including empty/failure reservations. General room fixed utilities use disjoint served area*time; electric active equipment uses metered circuits and reserved device-time for its shared idle/fixed portion. Cleaning inputs and whole effluent use direct per-pass subdivision first, otherwise actual cleaned area per pass over all beneficiaries. Transaction active source events use measured processing seconds over all lines including failed attempts. Network subscription/idle source intervals instead use actual reserved endpoint-connection seconds over ALL endpoints including empty/failed reservations, preserving original interval/source hours. H_backend uses only the separately measured contract bundle-delivery gate under backend_quantities; source processing and subscription denominators remain separate typed vectors. Unknown package decomposition or endpoint denominator is incomplete. These drivers are separate homogeneous pools, never added dimensionally. A positive known full denominator and complete all-beneficiary map are mandatory; zero/unknown drivers retain unresolved sources. Already attributed q_h is not reallocated. utility_quantities, transport_quantities and backend_quantities fix the typed source quantities and their mutually exclusive source modes; their actual raw fields are mandatory, and q_h is already attributed before normalization. |  |
| assets_history | cage_lease; building_lease; pos_lease; light_lease; fan_lease; water_heater_lease; space_heater_lease; tool_lease | Each actual complete identified asset package includes manufacturing/installation, its own acquisition freight, event maintenance/replacements and end of life; excludes all operational electricity/water/feed, animal transport and consumables. Cage kit includes exact cage, bottle, bowl, shelter and wheel BOM; building excludes separately listed equipment and tools. Light, fan, resistance heater and terminal are separate whole devices, not principal-material kg. For asset j retain measured reserved exposure e_jh for every historical beneficiary/version: area*h for building and reserved device h for other assets. Fraction f_jh=e_jh/L_j with evidenced expected total same-unit lifetime L_j. Each revised L replaces ALL old allocations; retirement uses measured E_j=sum all historical e_jh and replaces every f with e_jh/E_j. For each exposure card H_j=sum e_jh (building AH_j), provider per-exposure vector is V_j/L_j and final attributable vector is H_j*V_j/L_j before Q; after retirement replace L_j by E_j for every historical record. Full acquisition/maintenance/freight/EOL vectors follow this same fraction once. Retained residual/history uncertainty blocks completion; never assign it to retirement-period sales. If no complete provider exists, expand each actual vector into named atomic rows under the same fixed method; a list of missing modules is not completion. |  |
| transport_modes | loaded_freight; empty_freight; idle_freight | Include every actual later live-animal/waste/material/asset trip and return, failed delivery and veterinary movement. I_i inbound from supplier dispatch is exclusively responsibility_owner, excluded from these later-trip rows. Other original-source inbound I under material_ownership and supply delivery under water_mass, and asset acquisition/maintenance/EOL freight already in assets_history, are also excluded here by exact source/stage IDs; only additional actual movements outside those covered stages enter these rows. For each trip verify binding mass or volume capacity and freeze reservations before departure. Direct physical loaded tkm uses actual consignment wet payload kg/1000*loaded_km; shared vehicle totals use actual binding payload share, then actual source-within-consignment share, then original final owner/pool share. Empty vehiclekm uses its own all-beneficiary reserved binding-capacity*empty_km share; stationary powered vehicleh uses its own reserved binding-capacity*idle_h share, retaining failed/unused reservations and positive full denominator. Select the observed mode share, never loaded-payload shares for empty or idle. A provider already attributed to consignment skips ONLY that layer; exact prior final source/owner/pool attribution alone skips remaining layers. Unknown capacity/provider scope blocks completion. No zero tkm substitution for empty/idle. |  |
| fates | bedding_waste; carcass_waste; effluent_waste; carrier_waste | No avoided-production credit for animals, bedding or waste. Whole wet soiled wood/paper/excreta/feed carrier is one bedding_waste, not separate contained urine/faeces/water emissions. Carcasses are separately weighed, not count converted by nominal body mass. Whole measured liquid effluent includes actual dissolved disinfectant/excreta and suspended matter; contained components are not emitted again. Distinct carrier/consignment/attempt/return/source-owner IDs preserve ALL physical dispatches/returns for stock QA, while only unique same-state net carrier kg finally completely treated use the matched full-treatment provider. Receipt/rejection/partial treatment is not full treatment; extend actual processing/state changes and never set them zero. Returns replace current carrier states, not original manufacture or condemnation. Direct actual net dispatch mass is never reduced by retained stock again. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_animals | animals | failed_original; internal_live; customer_live; external_live; retail_service | event and stock ledger | original_ID; individual_identity_evidence; nonpregnancy_evidence; stage_evidence; housing_evidence; event_ID; transfer_ID; event_class; species; sex; age; health; arrival_kg; actual_biomass_kg; measured_biomass_state_change_kg; sample_exit_kg; sample_fate; observed_count; original_pool; cutoff; final_acceptance; S; F; T; O; W_i; I_i; N_F; H; X_customer; X_external; Q; confirmed_missing; sacrificial_whole; source_owner; version; body_interval_ID; start_original_ID; end_original_ID; start_body_net_kg; end_body_net_kg; start_body_tare_kg; end_body_tare_kg; body_start_time; body_end_time; no_custody_change_evidence; actual_feed_drink_excretion_records; sacrificed_initial_original_ID; sacrificed_terminal_original_ID; full_body_assay_recovery | At receipt, every physical handover and daily cage check record identified animal, competent health and calibrated individual wet body mass with minimal welfare disturbance; reconcile custody and quantity_ledger. Retain gross unique event pairs, no movement for status edits; attach supplier dispatch W/I records. Use the quantity_ledger observed same-original wet-body endpoint difference, never mean-body-mass/count or source-W allocation. Independent sacrificed specimens are different originals and F once; original count and live-body kg stay separate. | count; kg; dates; ratios; kg; s | Every event; daily observed count; periodic traceable mass | Full original pool and actual all-history corrections | Supplier dispatch, all cages/quarantine, counter and actual recipient; entire original pool including late returns | per reference flow | Signed acceptance and recipient evidence; calibrated balances; original source contracts; residual/version audit |
| cp_material | husbandry | feed; litter; nesting; peroxide | source withdrawal ledger | source_ID; lot; retained_unsoiled_reuse_ID; m0; W; I; BOM; composition; water_assay; sample_ID; sample_fate; withdrawal_ID; q_direct_h; q_shared; a_h; all_reserved_source_qty; reserved_source_qty_h; preloss; G_feed; G_litter; G_nesting; G_peroxide; current_states; final_exports; version; endpoint_ID; retained_portion_ID; sample_event_ID; m_sample_g; m_extract_g; m_aliquot_g; V_s_raw_mL; B_s_cell_mL; certified_standard_water_mg; V_std_raw_mL; B_std_cell_mL; t_mg_mL; V_b_raw_mL; B_b_cell_mL; m_blank_extract_g; m_blank_aliquot_g; m_solvent_sample_g; m_solvent_blank_g; E_s_mg; E_b_mg; E_spiked_net_mg; E_unspiked_net_mg; certified_spike_water_mg; R_water; W_sample_mg; f_water_kgkg; represented_wet_lot_kg; extraction_solvent_ID; extraction_T; extraction_time; endpoint_settings; raw_titration_curve; known_peroxide_challenge; matrix_side_reaction_bias; assay_covariance; assay_validation_coverage; spike_delivered_mass_g; spike_certified_water_mass_fraction | Weigh each actual batch input and event withdrawal on calibrated balance; fix actual formulation/material/health-safe use. Determine water only by water_mass. Follow material_ownership; retain independently measured original source portions through wet state changes. Measure kf_water raw volumes/masses/paired blanks/recovery with independent sample IDs; retain peroxide-challenge validation and every actual sample/solvent-waste fate. Retain actual certified pure-water spike delivery and purity. | kg; ratios; count; assay recovery; g; mg; mL; mg/mL; kg/kg; K; s | Every receipt, withdrawal, loss, state change and cutoff | Full original pool and actual all-history corrections | All feed/litter/nesting/disinfectant sources and original beneficiaries | per reference flow | Supplier formulation/BOM; scale calibration; matrix blank/recovery and original source conservation |
| cp_water | husbandry | drinking_water; cleaning_water | water meter and pass ledger | source_ID; meter_ID; parent_scope; V_drink; V_clean; refill; residual; leak; sample_ID; T; rho; cleaned_m2_h; all_cleaned_m2; q_direct_h; q_shared; a_h; retention; reuse; version; reading_start_m3; reading_end_m3; V_direct_eh; V_shared_e; cleaned_m2_eh; all_cleaned_m2_e; V_eh; V_dispatch_eff; rho_dispatch_eff; V_intake_eff; rho_intake_eff; filled_pycnometer_kg; tare_pycnometer_kg; calibrated_pycnometer_m3 | Read disjoint calibrated import meters per refill and cleaning pass; measure actual volumes, temperature and gravimetric density if converted. Reconcile parent meters only where parent includes the submeter. Measure all-beneficiary cleaning passes, leaks and retained states; do not infer ingestion from refill alone. Use water_mass exact import-volume/per-pass attribution and independently measured whole-effluent density; dispatch and complete-treatment intake gates are distinct. | m3; kg/m3; degC; m2; ratios | Every refill/pass; continuous import totals | Full original pool and actual all-history corrections | Bottle refill and all cage/tool/room/hand hygiene branches | per reference flow | Calibration, meter nesting diagram, pass map and measured retained-state evidence |
| cp_vet | husbandry | vet_episode | clinical provider record | episode_ID; original_ID; source_ID; procedures; quantities; original_D; vector; included_stages; excluded_transport; N_vet; outcome; source_owner; version | Obtain actual veterinarian clinical and complete lifecycle service records for each bounded episode; restore provider vector at original D. Link animal movements to cp_animals and transport to cp_transport without repeating provider-contained stages. | count; typed provider units | Every actual clinical episode | Full original pool and actual all-history corrections | Offsite vet facility through actual treatment and waste fate | per reference flow | Clinical record, exact drugs/quantities and provider stage/denominator verification |
| cp_support | support | electricity; paper_carrier | utility and disposable carrier records | source_ID; kWh; E_MJ; parent_scope; q_direct_h; q_shared; a_h; active_device_h; reserved_device_h; all_reserved_device_h; served_m2_h; all_served_m2_h; cage_m3_h; all_cage_m3_h; carrier_ID; N_box; all_reserved_carrier_count; reserved_carrier_count_h; BOM; W; I; source_owner; version; electric_parent_ID; source_component_ID; source_state; meter_start_e; meter_end_e; registered_meter_factor; K_parent_e; K_direct_eh; K_shared_ek; K_excluded_e; exclusion_same_stage_evidence; active_input_W; actual_active_seconds; reserved_device_seconds; served_m2; reserved_cage_m3; actual_seconds; d_ekh; all_driver_d_ek; K_eh; active_interval_ID_l; active_interval_start_s_l; active_interval_end_s_l; mean_actual_input_W_l; delta_active_seconds_l; synchronized_power_samples; active_interval_mapping; power_time_calibration | Submeter actual active electric circuits; split reconciled idle/fixed/room/cage pools with source_share. Record complete carrier first-use OR pre-use failure by ID and reserved count map. Retain actual comfort/plant survey and absence proof under plant_gate. Use utility_quantities actual disjoint parent/child circuits and time-state pools; exact included-stage exclusions only, then typed direct/shared kWh before MJ and Q. utility_quantities uses discrete sum of measured mean W times its own actual interval seconds once; retain actual synchronization/state boundaries and raw trace, without a second duration multiplier or integral. | kWh; MJ; h; m2*h; m3*h; count; ratios; W; s; m2; m3; kWh; MJ; W; s; kWh | Continuous electricity; every carrier event; full-period survey | Full original pool and actual all-history corrections | All relevant circuits, landlord/shared services, carriers and beneficiaries | per reference flow | Meter calibration, circuit nesting, exact source BOM/vector and disjoint allocation maps |
| cp_transport | support | loaded_freight; empty_freight; idle_freight | trip and reservation records | trip_ID; leg_ID; consignment_ID; source_ID; original_owner; original_pool; loaded_kg; loaded_km; empty_km; idle_h; binding_capacity_unit; reserved_capacity; all_reserved_capacity; payload_share; source_share; owner_share; attribution_level; provider_D; included_stages; T_loaded; T_empty; T_idle; version; mode_m; U_m; n_em; D_e; z_er; N_er; actual_payload_kg_c; loaded_km_c; actual_empty_vehiclekm; measured_powered_stationary_seconds; payload_capacity_c; all_payload_capacity; frozen_reserved_capacity_c; empty_km_c; idle_h_c; original_portion_ID; original_portion_capacity_i; all_consignment_portion_capacity; original_reserved_capacity_i; all_original_mode_reservations; a_emc; b_emci; c_ih; owner_rule_ID; owner_numerator; owner_denominator; owner_unit; G_ih; m0_i; e_ih; L_i; E_i; final_owner_carrier_portion_kg; whole_same_state_carrier_kg; prior_attribution_evidence; q_direct_emh; n_shared_em; q_shared_emh; q_emh; d_module; original_module_vector; normalized_per_unit_vector; module_scaling_evidence; all_consignment_empty_capacitykm; all_consignment_idle_capacityh; empty_km_i; idle_h_i; all_original_empty_capacitykm; all_original_idle_capacityh; a_loaded_ec; a_empty_ec; a_idle_ec; b_loaded_ci; b_empty_ci; b_idle_ci; origin_lot_ID; original_reference_portion_mass; N_erh | Retain actual GPS/odometer, weigh/volume and stationary engine-time records, preregistered all-beneficiary reservations and verified binding capacity. Select transport_modes separately per loaded, empty and idle leg. Audit each source/consignment/original-owner layer and exact prior attribution. Apply transport_quantities only with the actual mode, exact original provider denominator and original portion/final-owner ledger; direct physical payload and source-service allocation are exclusive, with only evidenced completed layers skipped. Retain original module denomination separately from actual archived source D=n. Retain complete exact all_* capacity denominators and transported-portion first-use history, not a whole-lot average. | kg; m3; km; h; tkm; vehiclekm; vehicleh; ratios; same-unit owner numerator/denominator; dimensionless fractions | Every physical leg and stationary interval | Full original pool and actual all-history corrections | All actual later freight/returns/vet/failure/asset/waste movements, excluding original W/I, water-supply delivery, asset lifecycle freight and complete-provider stages | per reference flow | GPS, reservations, weights, provider unit/coverage evidence and original layer map |
| cp_assets | support | cage_lease; building_lease; pos_lease; light_lease; fan_lease; water_heater_lease; space_heater_lease; tool_lease | all-history asset exposure ledger | asset_ID; model; full_BOM; source_ID; vector_manufacture; vector_install; vector_freight; maintenance_event; vector_EOL; e_jh; L_j; E_j; beneficiary; original_pool; historical_version; f_old; f_new; H_cage; AH_building; H_pos; H_light; H_fan; H_water_heater; H_space_heater; H_tool; excluded_operation | Inspect exact complete asset/BOM and source vectors; measure reserved device time or building served area*time throughout active/empty/closed periods. Preserve full prior beneficiary history and replace all prior allocations under assets_history on lifetime revision/retirement; no residual retirement allocation. | h; m2*h; ratios; typed provider units | Continuous exposure; every maintenance/life revision/retirement | Full original pool and actual all-history corrections | Every historical beneficiary of each actual complete asset | per reference flow | Model/BOM, complete vector, calibrated time/area records and replacement delta audit |
| cp_backend | support | backend | service source processing ledger | contract_ID; source_ID; original_D; vector; included_stages; event_ID; line_ID; actual_processing_s; all_processing_s; source_interval_h; reserved_endpoint_s; all_reserved_endpoint_s; component_scope; H_backend; source_owner; original_pool; version; U_e; D_e; V_er; N_er; source_quantity_mode; processing_seconds_e; p_direct_eh; p_shared_e; actual_line_processing_s_eh; all_line_processing_s_e; p_eh; source_interval_h_e; H_direct_eh; H_shared_e; reserved_endpoint_s_eh; all_reserved_endpoint_s_e; H_eh; bundle_delivery_gate_ID; bundle_h_direct_eh; bundle_h_shared_e; reserved_bundle_gate_seconds_eh; all_reserved_bundle_gate_seconds_e; bundle_h_eh; per_bundle_h_vector; source_stage_deduplication; d_module; original_module_vector; normalized_per_unit_vector; module_scaling_evidence; actual_bundle_availability_evidence | Obtain the actual complete contracted backend boundary/vector and measured service-processing seconds; apply source_share separately to actual active processing and subscription/idle endpoint-reservation components with disjoint source intervals. Connection subscription hours alone do not prove processing; undecomposed provider mismatch is incomplete. Use backend_quantities independent processing-second and subscription-hour source vectors and measured contract bundle delivery gate; keep every original unit/D and covariance, not one invented mixed-hour denominator. Verify actual complete source extent D and independently evidenced reserved bundle-availability gate. | s; h; ratios; typed provider units; s; h; typed original provider/vector units | Every source event and actual processing interval | Full original pool and actual all-history corrections | All actual retail payment/admin/network tasks including failed and idle reservations | per reference flow | Contract/source denominator and complete all-beneficiary processing evidence |
| cp_waste | residual | bedding_waste; carcass_waste; effluent_waste; carrier_waste | carrier movement and treatment ledger | carrier_ID; consignment_ID; attempt_ID; return_ID; source_ID; owner_map; original_pool; state; opening_kg; generated_kg; returned_kg; state_mass_change; dispatched_kg; sample_exit_kg; observed_closing_kg; confirmed_missing_kg; residual; V_eff; rho_eff; T; U_bedding; U_carcass; U_effluent; U_carrier; treatment_stage; receiver; provider_D; version; sample_ID; endpoint_ID; retained_portion_ID; sample_event_ID; sample_fate; m_sample_g; m_extract_g; m_aliquot_g; V_s_raw_mL; B_s_cell_mL; certified_standard_water_mg; V_std_raw_mL; B_std_cell_mL; t_mg_mL; V_b_raw_mL; B_b_cell_mL; m_blank_extract_g; m_blank_aliquot_g; m_solvent_sample_g; m_solvent_blank_g; E_s_mg; E_b_mg; E_spiked_net_mg; E_unspiked_net_mg; certified_spike_water_mg; R_water; W_sample_mg; f_water_kgkg; represented_wet_lot_kg; extraction_solvent_ID; extraction_T; extraction_time; endpoint_settings; raw_titration_curve; known_peroxide_challenge; matrix_side_reaction_bias; assay_covariance; assay_validation_coverage; segment_ID; preceding_event_ID; next_event_ID; M_start_kg; M_end_kg; start_tare_kg; end_tare_kg; start_time; end_time; initial_sample_ID; terminal_sample_ID; f_start; f_end; delta_wet; delta_water; delta_nonwater; predicted_closing_kg; first_dispatch_gate_ID; D_attempt_kg; R_attempt_kg; final_treatment_intake_ID; final_treatment_intake_net_kg; completion_evidence_ID; actual_processed_qty; actual_processed_unit; partial_provider_source_ID; partial_provider_D; partial_provider_vector; V_dispatch_eff; rho_dispatch_eff; V_intake_eff; rho_intake_eff; filled_pycnometer_kg; tare_pycnometer_kg; calibrated_pycnometer_m3; spike_delivered_mass_g; spike_certified_water_mass_fraction | Directly weigh each separate actual whole wet carrier at dispatch/return and final receiver; measure effluent volume and whole density under water_mass. Record all physical attempts but apply matched full treatment only to unique final same-state U under waste_stock/fates. Current wet-state balance is independent of frozen source ownership. Execute wet_state_change independent retained-portion endpoint weighing/water assay and treatment_quantities distinct intake/completion chain; confirmed missing kg is separately evidenced and deducted once. Do not infer state changes from closure; measure every failed/partial processing event and retain its required atomic completion extension. Retain actual certified pure-water spike delivery and purity. | kg; m3; kg/m3; degC; count; ratios; g; mg; mL; mg/mL; kg/kg; s; typed processed units | Every dispatch/return/state change/sample; cutoff stock | Full original pool and actual all-history corrections | All held and transferred bedding/carcass/effluent/carrier waste and real receiver | per reference flow | Scale/volume/density calibration; chain of custody; complete-treatment evidence; residual audit |
| cp_gas | husbandry | oxygen_in; co2_in; vapor_in; oxygen_out; co2_out; vapor_out; ammonia_out; methane_out; nitrous_out | absolute species flux and control-volume records | path_ID; volume_ID; time; raw_mode_absolute; raw_zero_drift; actual_pipe_geometry; non_system_source_map; care_system_source_map; wet_flow_in; wet_flow_out; T_in; T_out; P_in; P_out; Z_in; Z_out; R; wet_n_in; wet_n_out; y_wet_H2O_in; y_wet_H2O_out; y_wet_in; y_wet_out; dry_n_in; dry_n_out; y_dry_in; y_dry_out; MW_s; opening_air_stock; closing_air_stock; capture_stock; capture_export; internal_generation; internal_transfer_ID; matched_background; source_isolation; matrix_recovery; blank; uncertainty; RawExterior_s; NonSystemExterior_s; Exterior_s; O_ENV; O_OUT; CO2_IN; CO2_OUT; H2O_IN; H2O_OUT; NH3_OUT; CH4_OUT; N2O_OUT; version; observation_functional_ID; observation_type; source_column_ID; source_class; source_time_bin; initial_stock_source_ID; observation_channel_ID; y_s_kg; q_challenge_sc_kg; y_challenge_on_sj; y_challenge_off_sj; challenge_flow; challenge_mixture; challenge_T; challenge_P; challenge_water_fraction; calibration_geometry; calibration_matrix; calibration_state_domain; A_s; a_ext_s; Sigma_s; calibration_covariance; all_raw_covariance; J; rank; conditioning; xhat_s; heldout_challenge_ID; heldout_known_source_kg; heldout_known_exterior_kg; validation_coverage; validation_residual_criterion; validation_recovery; validated_operating_state; y_sj; y_s; xhat_sc; exterior_path_ID; exterior_time_bin_k; k_grid_ID; k_start_s; k_end_s; exterior_coefficient_k; exterior_coefficient_c; RawExterior_s_k; a_ext_s_kc; NonSystemExterior_s_k; E_s_k; E_s_k_covariance; E_s_k_uncertainty_lower; E_s_k_uncertainty_upper; direction_class_k; OUT_s; IN_s; path_time_cadence; reversing_challenge_ID; reversing_challenge_recovery; instrument_response_time; subcell_reversal_evidence; sign_resolution_eligibility | Implement gas_flux fixed absolute dual-flow method with continuous synchronized analyzers, certified calibration and matrix recovery. Survey all paths and source isolation/room-only design, trace internal transfers and all air/capture stocks. Complete actual intervals only; no chamber rate extrapolation, standard atmosphere or physiological default. Reconcile exterior flux independently from biological and whole-carrier ledgers. Apply gas_source_gls fixed independently calibrated full-rank GLS with held-out known challenge validation; measure all fields in their actual observation/calibration windows and freeze A before fit. No care source is a blank, no current-y inverse calibration. Keep labelled measured observation rows y_sj and the frozen vector ordering y_s used in A_s. gas_flux and gas_source_gls require every actual exterior path/time cell, indexed independently calibrated a_ext_s_kc and covariance, uncertainty-resolved direction BEFORE gross outward/inward aggregation. Whole-period net/aggregate a_ext_s are QA only. Inadequate cadence or unresolved sign interval is incomplete, never0 or a netted flow. | m3/s; K; Pa; mol/s; mol/mol; kg/mol; kg; s; ratios; kg; dimensionless matrix; covariance in matching kg units; s; kg per path/time cell; kg2 cross-cell covariance; dimensionless indexed transfer coefficients | Continuous every actual period/path; calibration and source-isolation checks each deployment | Full original pool and actual all-history corrections | Nested cages, waste holding and cleaning plus disjoint room-only volume and true exterior union | per reference flow | Certified gases, flow/T/P/dewpoint calibration, leak/recovery/background/source identifiability evidence |
| cp_holding | husbandry | internal_live_in | shared original custody ledger view | original_ID; individual_identity_evidence; nonpregnancy_evidence; stage_evidence; housing_evidence; event_ID; transfer_ID; event_class; species; sex; age; health; arrival_kg; actual_biomass_kg; measured_biomass_state_change_kg; sample_exit_kg; sample_fate; observed_count; original_pool; cutoff; final_acceptance; S; F; T; O; W_i; I_i; N_F; H; X_customer; X_external; Q; confirmed_missing; sacrificial_whole; source_owner; version; body_interval_ID; start_original_ID; end_original_ID; start_body_net_kg; end_body_net_kg; start_body_tare_kg; end_body_tare_kg; body_start_time; body_end_time; no_custody_change_evidence; actual_feed_drink_excretion_records; sacrificed_initial_original_ID; sacrificed_terminal_original_ID; full_body_assay_recovery | Read the SAME cp_animals original ledger/record IDs once; select actual internal cage receipts with identical transfer_ID pairs, no new measurement, source or normalization. | count; kg; dates; ratios | Every physical transfer | Full original pool and actual all-history corrections | Same original pool/custody scope as cp_animals | per reference flow | Identical source/record/version and paired transfer reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| quantity_ledger | retail_service; internal_live; customer_live; external_live; failed_original | Q=count distinct original_ID with final valid healthy customer acceptance at cutoff; Q must be positive. Each physical movement counts unique(original_ID,event_ID), with event_class receipt, internal_in, internal_out, customer_out, customer_return, supplier_out, supplier_return, veterinary_out or veterinary_return. Identical internal transfer_ID pairs cancel on whole-store rollup. Gross customer_out includes never-accepted handovers once. Live closing count prediction=open+receipt+customer_return+supplier_return+veterinary_return+internal_in-customer_out-supplier_out-veterinary_out-internal_out-death-confirmed_missing-sacrificial_whole; match actual observed live count. Death and sacrificed whole originals become F once and move to held waste; sample exits never remove an original twice. Residual=observed-predicted; positive means unexplained surplus, negative unexplained shortage, neither automatic emission/waste. Keep biomass kg independent: actual growth/state change, destructive sample fate, wet carrier changes and signed residual measured independently, not count times default weight. Acceptance status edits have no physical movement; late returns revise original Q and numerator with actual dates/version. For each identified living original, measured_biomass_state_change_kg=sum over its observed no-custody-change intervals (end_body_net_kg-start_body_net_kg), using calibrated same-configuration tare/body weighing at both actual endpoints, recorded time and attached carrier/material excluded by separate tare. Feeding, drinking, excretion and health state remain actual accompanying records; this is observed wet live-body change, not inferred dry-tissue growth or water content. Births are outside this nonbreeding route. Do not estimate a missing animal endpoint by count times mean weight or whole-stock closure. Body-water/tissue partition is not required or inferred from this wet-body change; any separately reported whole-animal assay uses independent actual sacrificed original IDs at initial and terminal observations, each F once, with measured full-body/sample recovery and kf_water, never a consumed initial animal as its own terminal specimen. Wet_state_change separately fixes retained non-animal carrier changes. | Q; cp_animals; original_ID; individual_identity_evidence; nonpregnancy_evidence; stage_evidence; housing_evidence; event_ID; transfer_ID; event_class; species; sex; age; health; arrival_kg; actual_biomass_kg; measured_biomass_state_change_kg; sample_exit_kg; sample_fate; observed_count; original_pool; cutoff; final_acceptance; S; F; T; O; W_i; I_i; N_F; H; X_customer; X_external; confirmed_missing; sacrificial_whole; source_owner; version; body_interval_ID; start_original_ID; end_original_ID; start_body_net_kg; end_body_net_kg; start_body_tare_kg; end_body_tare_kg; body_start_time; body_end_time; no_custody_change_evidence; actual_feed_drink_excretion_records; sacrificed_initial_original_ID; sacrificed_terminal_original_ID; full_body_assay_recovery | Q; N_F; H; X_customer; X_external; signed count residual; independent biomass ledger |  |
| material_ownership | feed; litter; nesting; peroxide; paper_carrier | For every source lot preserve actual original m0 at dispatch, complete manufacturing W and independent inbound I and one persistent physical source ledger. Exclusive current states are unopened, unused_open, cage/feed/bottle, retained_clean_reuse, held_solid, held_liquid and final_export; state transitions replace old states. Actual retained unsoiled litter/nesting returned after cleaning is internal reuse of the same source; no new manufacture, withdrawal or final-waste designation. Freeze original-source portions independent of current wet carrier kg. First-use G_h sums measured source withdrawals q_direct_h+q_shared*a_h plus disjoint pre-use loss/condemnation allocated by actual reserved same-unit source quantity across all original beneficiaries; positive known denominator required. Do not reassign previously owned portions on waste dispatch, reuse or period change. sum G plus remaining unassigned original portions equals m0, unexplained difference remains incomplete. W and I each follow G_h/m0 once. Each complete disposable carrier is independently counted by carrier_ID at first use OR pre-use complete loss, never twice, and uses actual all-beneficiary reserved carrier count; later damage adds no manufacture. Complete box BOM includes closures/liner/print/adhesive if actually present; do not add components again. Returnable supplier containers and cleaning tools are reusable assets, not repeated consumables. | Q; cp_material; cp_support; source_ID; lot; retained_unsoiled_reuse_ID; m0; W; I; BOM; composition; water_assay; sample_ID; sample_fate; withdrawal_ID; q_direct_h; q_shared; a_h; all_reserved_source_qty; reserved_source_qty_h; preloss; G_feed; G_litter; G_nesting; G_peroxide; current_states; final_exports; version; endpoint_ID; retained_portion_ID; sample_event_ID; m_sample_g; m_extract_g; m_aliquot_g; V_s_raw_mL; B_s_cell_mL; certified_standard_water_mg; V_std_raw_mL; B_std_cell_mL; t_mg_mL; V_b_raw_mL; B_b_cell_mL; m_blank_extract_g; m_blank_aliquot_g; m_solvent_sample_g; m_solvent_blank_g; E_s_mg; E_b_mg; E_spiked_net_mg; E_unspiked_net_mg; certified_spike_water_mg; R_water; W_sample_mg; f_water_kgkg; represented_wet_lot_kg; extraction_solvent_ID; extraction_T; extraction_time; endpoint_settings; raw_titration_curve; known_peroxide_challenge; matrix_side_reaction_bias; assay_covariance; assay_validation_coverage; spike_delivered_mass_g; spike_certified_water_mass_fraction; kWh; E_MJ; parent_scope; active_device_h; reserved_device_h; all_reserved_device_h; served_m2_h; all_served_m2_h; cage_m3_h; all_cage_m3_h; carrier_ID; N_box; all_reserved_carrier_count; reserved_carrier_count_h; source_owner; electric_parent_ID; source_component_ID; source_state; meter_start_e; meter_end_e; registered_meter_factor; K_parent_e; K_direct_eh; K_shared_ek; K_excluded_e; exclusion_same_stage_evidence; active_input_W; actual_active_seconds; reserved_device_seconds; served_m2; reserved_cage_m3; actual_seconds; d_ekh; all_driver_d_ek; K_eh; active_interval_ID_l; active_interval_start_s_l; active_interval_end_s_l; mean_actual_input_W_l; delta_active_seconds_l; synchronized_power_samples; active_interval_mapping; power_time_calibration | G_feed; G_litter; G_nesting; G_peroxide; N_box; original source ownership vectors |  |
| water_mass | drinking_water; cleaning_water; effluent_waste | Drinking and cleaning supplies use disjoint calibrated externally supplied meter volumes. Per source e, V_e=reading_end_m3-reading_start_m3; V_eh=V_direct_eh+V_shared_e*cleaned_m2_eh/all_cleaned_m2_e for shared cleaning passes, with positive known all-beneficiary denominator. Direct bottle supplies are assigned to their identified cage/source owner once; do not assume refill equals ingestion. V_drink and V_clean sum already attributed actual source volumes separately before Q. m_water=V*rho at measured actual temperature/state when mass is needed. Supply background follows actual supplied V once with its proved treatment/distribution boundary; no second G/m0 manufacturing. Bottle residual, leakage, consumption, animal/wet-bedding retention and clean unsoiled reuse are independent observed states. Whole effluent density rho_eff=(filled_pycnometer_kg-tare_pycnometer_kg)/calibrated_pycnometer_m3 at measured T, with matched matrix/volume calibration, blanks and uncertainty. Direct exported effluent mass D_eff=V_dispatch_eff*rho_dispatch_eff; unique full-treatment intake U_effluent=V_intake_eff*rho_intake_eff only under treatment_quantities. Neither is supply-minus-evaporation, neither deducts retained stock/reuse again, and D_eff is not silently replaced by U_effluent. Determine endpoint/lot water only with kf_water; wet_state_change fixes physical retained-portion endpoints and sample removal. Supply/stock closure is QA, not another effluent/exterior correction. | Q; cp_water; cp_material; cp_waste; source_ID; lot; retained_unsoiled_reuse_ID; m0; W; I; BOM; composition; water_assay; sample_ID; sample_fate; withdrawal_ID; q_direct_h; q_shared; a_h; all_reserved_source_qty; reserved_source_qty_h; preloss; G_feed; G_litter; G_nesting; G_peroxide; current_states; final_exports; version; endpoint_ID; retained_portion_ID; sample_event_ID; m_sample_g; m_extract_g; m_aliquot_g; V_s_raw_mL; B_s_cell_mL; certified_standard_water_mg; V_std_raw_mL; B_std_cell_mL; t_mg_mL; V_b_raw_mL; B_b_cell_mL; m_blank_extract_g; m_blank_aliquot_g; m_solvent_sample_g; m_solvent_blank_g; E_s_mg; E_b_mg; E_spiked_net_mg; E_unspiked_net_mg; certified_spike_water_mg; R_water; W_sample_mg; f_water_kgkg; represented_wet_lot_kg; extraction_solvent_ID; extraction_T; extraction_time; endpoint_settings; raw_titration_curve; known_peroxide_challenge; matrix_side_reaction_bias; assay_covariance; assay_validation_coverage; spike_delivered_mass_g; spike_certified_water_mass_fraction; meter_ID; parent_scope; V_drink; V_clean; refill; residual; leak; T; rho; cleaned_m2_h; all_cleaned_m2; retention; reuse; reading_start_m3; reading_end_m3; V_direct_eh; V_shared_e; cleaned_m2_eh; all_cleaned_m2_e; V_eh; V_dispatch_eff; rho_dispatch_eff; V_intake_eff; rho_intake_eff; filled_pycnometer_kg; tare_pycnometer_kg; calibrated_pycnometer_m3; carrier_ID; consignment_ID; attempt_ID; return_ID; owner_map; original_pool; state; opening_kg; generated_kg; returned_kg; state_mass_change; dispatched_kg; sample_exit_kg; observed_closing_kg; confirmed_missing_kg; V_eff; rho_eff; U_bedding; U_carcass; U_effluent; U_carrier; treatment_stage; receiver; provider_D; segment_ID; preceding_event_ID; next_event_ID; M_start_kg; M_end_kg; start_tare_kg; end_tare_kg; start_time; end_time; initial_sample_ID; terminal_sample_ID; f_start; f_end; delta_wet; delta_water; delta_nonwater; predicted_closing_kg; first_dispatch_gate_ID; D_attempt_kg; R_attempt_kg; final_treatment_intake_ID; final_treatment_intake_net_kg; completion_evidence_ID; actual_processed_qty; actual_processed_unit; partial_provider_source_ID; partial_provider_D; partial_provider_vector | V_drink; V_clean; rho_eff; U_effluent; independent water QA |  |
| gas_flux | oxygen_in; oxygen_out; co2_out; co2_in; vapor_out; vapor_in; ammonia_out; methane_out; nitrous_out | Use continuous absolute simultaneous wet inlet AND outlet flow/concentration measurement on every cage/storage/cleaning control volume and the separate room-only volume, covering occupied, empty, closed, cleaning and failure periods. No assumed equal inflow/outflow or Haldane inert-gas shortcut. For each pipe, wet_n=P_abs*V_wet/(Z*R*T_K), dry_n=wet_n*(1-y_wet_H2O), y_dry_s=y_wet_s/(1-y_wet_H2O); P is absolute Pa, V_wet is actual m3/s, T_K is measured K, R uses consistent SI units and Z comes from documented state/composition calibration validity, never a silent standard-flow/ideal-gas default. Convert both pipes independently; measure O2 by paramagnetic analysis, CO2/H2O by calibrated infrared absorption and dew-point validation, NH3/CH4/N2O by matrix-validated infrared spectral analysis with certified multi-gas zero/span, cross-interference and recovery tests. Record time alignment, leaks, all paths, opening/closing air and captured liquid/solid stocks, and real capture exports. Freeze actual exterior path/time cells k=(exterior_path_ID, actual synchronized interval) at commissioning and retain their original high-resolution observations. For each k, RawExterior_s_k=MW_s*integral_k(dry_n_out*y_dry_out-dry_n_in*y_dry_in) on that actual path; water uses measured wet molar fractions on measured wet flows. gas_source_gls fixes the independently calibrated exterior transfer coefficient for EVERY k. NonSystemExterior_s_k=sum over declared non-system columns c of a_ext_s[k,c]*xhat_sc; E_s_k=RawExterior_s_k-NonSystemExterior_s_k. The measured incoming-air term has ALREADY removed supply/background gas and is not subtracted again. Propagate the full joint covariance through each E_s_k and across k before direction classification. With the predeclared validated expanded-uncertainty coverage, k is outward only if its entire E_s_k uncertainty interval is positive, and inward only if that entire interval is negative. An interval containing0 remains an unresolved signed observation, never zero or a clamped direction. OUT_s=sum outward k of E_s_k; IN_s=-sum inward k of E_s_k. Exterior_s=sum_k E_s_k, RawExterior_s=sum_k RawExterior_s_k and NonSystemExterior_s=sum_k NonSystemExterior_s_k are NET QA only; they never define exchange direction or replace separate gross OUT_s/IN_s. Actual sign reversals must be resolved at the path/time cadence validated by independent reversing known challenges and instrument response/recovery; unresolved subcell reversal, aliasing or insufficient cadence blocks completeness. Opposite paths or times cannot cancel before inventory direction is assigned. Internal cage-room transfers cancel in the union and are never exterior emissions. Independently measured internal generation, stock delta and capture exports close the balance for QA, never subtract them again from measured exterior flux. Non-system attribution uses independently identified measured non-target generated-source fluxes once, gas_source_gls independently calibrated source separation is mandatory for ALL sources, never subtraction of a guessed room constant. Care-system sources include animal, excreta, feed, used bedding, cleaning and waste storage; none are removed as an empty-animal background. Only independently identified non-system supply/people/background sources are removed once. Instrument zero/drift is corrected once from retained raw absolute readings; already differential/blank-corrected records cannot enter this absolute mode. Both measured pipe directions and actual geometry define the method. No direct species inference from wet-mass loss. O_ENV=IN_O2, O_OUT=OUT_O2, CO2_IN=IN_CO2, CO2_OUT=OUT_CO2, H2O_IN=IN_H2O and H2O_OUT=OUT_H2O, each from separately classified path/time cells, not the period net. NH3_OUT=OUT_NH3, CH4_OUT=OUT_CH4 and N2O_OUT=OUT_N2O; ANY identified inward k for NH3/CH4/N2O requires its actual matching input card/atomic extension before completion, even if period net remains outward. A new species similarly requires a matching extension. No direction clamp or automatic uptake credit. Captured species in whole waste carriers are not emitted again. Unknown flux, direction, source identifiability, unmonitored interval or matrix recovery blocks completeness; detection limits remain interval uncertainty, not zeros. Use gas_source_gls as the sole source-separation calculation; its A_s, independent challenge records, measured y_s and calibrated exterior path/time rows fix every NonSystemExterior_s_k. No other source-isolation or fitted-signature alternative is admitted. Interior control-volume inventory correction belongs in y_s for source identification; RawExterior_s_k remains the separately measured exterior path/time flux without another inventory/capture subtraction. | Q; cp_gas; path_ID; volume_ID; time; raw_mode_absolute; raw_zero_drift; actual_pipe_geometry; non_system_source_map; care_system_source_map; wet_flow_in; wet_flow_out; T_in; T_out; P_in; P_out; Z_in; Z_out; R; wet_n_in; wet_n_out; y_wet_H2O_in; y_wet_H2O_out; y_wet_in; y_wet_out; dry_n_in; dry_n_out; y_dry_in; y_dry_out; MW_s; opening_air_stock; closing_air_stock; capture_stock; capture_export; internal_generation; internal_transfer_ID; matched_background; source_isolation; matrix_recovery; blank; uncertainty; RawExterior_s; NonSystemExterior_s; Exterior_s; O_ENV; O_OUT; CO2_IN; CO2_OUT; H2O_IN; H2O_OUT; NH3_OUT; CH4_OUT; N2O_OUT; version; observation_functional_ID; observation_type; source_column_ID; source_class; source_time_bin; initial_stock_source_ID; observation_channel_ID; y_s_kg; q_challenge_sc_kg; y_challenge_on_sj; y_challenge_off_sj; challenge_flow; challenge_mixture; challenge_T; challenge_P; challenge_water_fraction; calibration_geometry; calibration_matrix; calibration_state_domain; A_s; a_ext_s; Sigma_s; calibration_covariance; all_raw_covariance; J; rank; conditioning; xhat_s; heldout_challenge_ID; heldout_known_source_kg; heldout_known_exterior_kg; validation_coverage; validation_residual_criterion; validation_recovery; validated_operating_state; y_sj; y_s; xhat_sc; exterior_path_ID; exterior_time_bin_k; k_grid_ID; k_start_s; k_end_s; exterior_coefficient_k; exterior_coefficient_c; RawExterior_s_k; a_ext_s_kc; NonSystemExterior_s_k; E_s_k; E_s_k_covariance; E_s_k_uncertainty_lower; E_s_k_uncertainty_upper; direction_class_k; OUT_s; IN_s; path_time_cadence; reversing_challenge_ID; reversing_challenge_recovery; instrument_response_time; subcell_reversal_evidence; sign_resolution_eligibility | RawExterior_s_k; NonSystemExterior_s_k; E_s_k; direction_class_k; OUT_s; IN_s; O_ENV; O_OUT; CO2_IN; CO2_OUT; H2O_IN; H2O_OUT; NH3_OUT; CH4_OUT; N2O_OUT; period net QA | sable-flow |
| waste_stock | bedding_waste; carcass_waste; effluent_waste; carrier_waste | Keep independent count and current wet-carrier mass ledgers. Predicted wet closing=opening+actual generation+actual physical returns+independently measured state_mass_change-actual physical dispatch-actual destructive sample exits-confirmed_missing_kg. Residual=observed-predicted, positive surplus and negative shortage; independently confirmed missing mass remains separate from unresolved residual. Do not change original m0 source ownership when moisture changes. For each same-state final full treatment U use measured unique receiver net mass with source-owner map once; all attempted movements remain D/R QA. Any rejected, changed, segregated or partially processed carrier requires new actual state/source map and compatible atomic provider, not normalization of unknown shares. Housed-animal urine/faeces is measured in complete soiled bedding; customer-carried soiled portion has its actual handover fate and future treatment responsibility, not retailer dispatch. The explicit prediction is predicted_closing_kg=opening_kg+generated_kg+returned_kg+state_mass_change-dispatched_kg-sample_exit_kg-confirmed_missing_kg. Confirmed_missing_kg requires independent event/measurement evidence and is disjoint from already dispatched/sampled material and signed unresolved residual. Apply wet_state_change for state_mass_change, and treatment_quantities for U; no receiver quantity changes the original physical D/R stock ledger. | Q; cp_waste; carrier_ID; consignment_ID; attempt_ID; return_ID; source_ID; owner_map; original_pool; state; opening_kg; generated_kg; returned_kg; state_mass_change; dispatched_kg; sample_exit_kg; observed_closing_kg; confirmed_missing_kg; residual; V_eff; rho_eff; T; U_bedding; U_carcass; U_effluent; U_carrier; treatment_stage; receiver; provider_D; version; sample_ID; endpoint_ID; retained_portion_ID; sample_event_ID; sample_fate; m_sample_g; m_extract_g; m_aliquot_g; V_s_raw_mL; B_s_cell_mL; certified_standard_water_mg; V_std_raw_mL; B_std_cell_mL; t_mg_mL; V_b_raw_mL; B_b_cell_mL; m_blank_extract_g; m_blank_aliquot_g; m_solvent_sample_g; m_solvent_blank_g; E_s_mg; E_b_mg; E_spiked_net_mg; E_unspiked_net_mg; certified_spike_water_mg; R_water; W_sample_mg; f_water_kgkg; represented_wet_lot_kg; extraction_solvent_ID; extraction_T; extraction_time; endpoint_settings; raw_titration_curve; known_peroxide_challenge; matrix_side_reaction_bias; assay_covariance; assay_validation_coverage; segment_ID; preceding_event_ID; next_event_ID; M_start_kg; M_end_kg; start_tare_kg; end_tare_kg; start_time; end_time; initial_sample_ID; terminal_sample_ID; f_start; f_end; delta_wet; delta_water; delta_nonwater; predicted_closing_kg; first_dispatch_gate_ID; D_attempt_kg; R_attempt_kg; final_treatment_intake_ID; final_treatment_intake_net_kg; completion_evidence_ID; actual_processed_qty; actual_processed_unit; partial_provider_source_ID; partial_provider_D; partial_provider_vector; V_dispatch_eff; rho_dispatch_eff; V_intake_eff; rho_intake_eff; filled_pycnometer_kg; tare_pycnometer_kg; calibrated_pycnometer_m3; spike_delivered_mass_g; spike_certified_water_mass_fraction | U_bedding; U_carcass; U_effluent; U_carrier; signed wet-carrier residual |  |
| normalization | all inventory rows | For each atomic row r retain raw typed quantity n_r, source ID/version, measured attribution a and fixed responsibility; sum already attributable n_r_h across original source events, then final amount=sum n_r_h/Q. Reference service is Q/Q=1 Item(s); physical internal handovers H/Q, gross external handovers X/Q, and failed originals N_F/Q are independent counts, never all fixed1. Preserve kg, m3, MJ, h, tkm, vehiclekm, vehicleh and counts separately; kWh*3.6=MJ only for measured electricity. Q=0 retains the full pool unnormalizable. Expand normalized external exchange z at original D as z*D before aggregation; match flow/state/property/unit/source stage and original pool/version, remove exact duplicates, then divide common Q once. Late corrections replace previous raw allocations in every affected historical pool. utility_quantities, transport_quantities and backend_quantities are mandatory typed numerator calculations; their already attributed source/exchange records, not repeated whole-source fractions, enter this common final Q. treatment_quantities fixes U separately from actual dispatch quantities, and kf_water/wet_state_change/gas_source_gls require their measured raw fields before a completion claim. | Q; cp_animals; cp_material; cp_water; cp_vet; cp_support; cp_transport; cp_assets; cp_backend; cp_waste; cp_gas; cp_holding; original_ID; individual_identity_evidence; nonpregnancy_evidence; stage_evidence; housing_evidence; event_ID; transfer_ID; event_class; species; sex; age; health; arrival_kg; actual_biomass_kg; measured_biomass_state_change_kg; sample_exit_kg; sample_fate; observed_count; original_pool; cutoff; final_acceptance; S; F; T; O; W_i; I_i; N_F; H; X_customer; X_external; confirmed_missing; sacrificial_whole; source_owner; version; body_interval_ID; start_original_ID; end_original_ID; start_body_net_kg; end_body_net_kg; start_body_tare_kg; end_body_tare_kg; body_start_time; body_end_time; no_custody_change_evidence; actual_feed_drink_excretion_records; sacrificed_initial_original_ID; sacrificed_terminal_original_ID; full_body_assay_recovery; source_ID; lot; retained_unsoiled_reuse_ID; m0; W; I; BOM; composition; water_assay; sample_ID; withdrawal_ID; q_direct_h; q_shared; a_h; all_reserved_source_qty; reserved_source_qty_h; preloss; G_feed; G_litter; G_nesting; G_peroxide; current_states; final_exports; endpoint_ID; retained_portion_ID; sample_event_ID; m_sample_g; m_extract_g; m_aliquot_g; V_s_raw_mL; B_s_cell_mL; certified_standard_water_mg; V_std_raw_mL; B_std_cell_mL; t_mg_mL; V_b_raw_mL; B_b_cell_mL; m_blank_extract_g; m_blank_aliquot_g; m_solvent_sample_g; m_solvent_blank_g; E_s_mg; E_b_mg; E_spiked_net_mg; E_unspiked_net_mg; certified_spike_water_mg; R_water; W_sample_mg; f_water_kgkg; represented_wet_lot_kg; extraction_solvent_ID; extraction_T; extraction_time; endpoint_settings; raw_titration_curve; known_peroxide_challenge; matrix_side_reaction_bias; assay_covariance; assay_validation_coverage; spike_delivered_mass_g; spike_certified_water_mass_fraction; meter_ID; parent_scope; V_drink; V_clean; refill; residual; leak; rho; cleaned_m2_h; all_cleaned_m2; retention; reuse; reading_start_m3; reading_end_m3; V_direct_eh; V_shared_e; cleaned_m2_eh; all_cleaned_m2_e; V_eh; V_dispatch_eff; rho_dispatch_eff; V_intake_eff; rho_intake_eff; filled_pycnometer_kg; tare_pycnometer_kg; calibrated_pycnometer_m3; episode_ID; procedures; quantities; original_D; vector; included_stages; excluded_transport; N_vet; outcome; kWh; E_MJ; active_device_h; reserved_device_h; all_reserved_device_h; served_m2_h; all_served_m2_h; cage_m3_h; all_cage_m3_h; carrier_ID; N_box; all_reserved_carrier_count; reserved_carrier_count_h; electric_parent_ID; source_component_ID; source_state; meter_start_e; meter_end_e; registered_meter_factor; K_parent_e; K_direct_eh; K_shared_ek; K_excluded_e; exclusion_same_stage_evidence; active_input_W; actual_active_seconds; reserved_device_seconds; served_m2; reserved_cage_m3; actual_seconds; d_ekh; all_driver_d_ek; K_eh; active_interval_ID_l; active_interval_start_s_l; active_interval_end_s_l; mean_actual_input_W_l; delta_active_seconds_l; synchronized_power_samples; active_interval_mapping; power_time_calibration; trip_ID; leg_ID; consignment_ID; original_owner; loaded_kg; loaded_km; empty_km; idle_h; binding_capacity_unit; reserved_capacity; all_reserved_capacity; payload_share; source_share; owner_share; attribution_level; provider_D; T_loaded; T_empty; T_idle; mode_m; U_m; n_em; D_e; z_er; N_er; actual_payload_kg_c; loaded_km_c; actual_empty_vehiclekm; measured_powered_stationary_seconds; payload_capacity_c; all_payload_capacity; frozen_reserved_capacity_c; empty_km_c; idle_h_c; original_portion_ID; original_portion_capacity_i; all_consignment_portion_capacity; original_reserved_capacity_i; all_original_mode_reservations; a_emc; b_emci; c_ih; owner_rule_ID; owner_numerator; owner_denominator; owner_unit; G_ih; m0_i; e_ih; L_i; E_i; final_owner_carrier_portion_kg; whole_same_state_carrier_kg; prior_attribution_evidence; q_direct_emh; n_shared_em; q_shared_emh; q_emh; d_module; original_module_vector; normalized_per_unit_vector; module_scaling_evidence; all_consignment_empty_capacitykm; all_consignment_idle_capacityh; empty_km_i; idle_h_i; all_original_empty_capacitykm; all_original_idle_capacityh; a_loaded_ec; a_empty_ec; a_idle_ec; b_loaded_ci; b_empty_ci; b_idle_ci; origin_lot_ID; original_reference_portion_mass; N_erh; asset_ID; model; full_BOM; vector_manufacture; vector_install; vector_freight; maintenance_event; vector_EOL; e_jh; L_j; E_j; beneficiary; historical_version; f_old; f_new; H_cage; AH_building; H_pos; H_light; H_fan; H_water_heater; H_space_heater; H_tool; excluded_operation; contract_ID; line_ID; actual_processing_s; all_processing_s; source_interval_h; reserved_endpoint_s; all_reserved_endpoint_s; component_scope; H_backend; U_e; V_er; source_quantity_mode; processing_seconds_e; p_direct_eh; p_shared_e; actual_line_processing_s_eh; all_line_processing_s_e; p_eh; source_interval_h_e; H_direct_eh; H_shared_e; reserved_endpoint_s_eh; all_reserved_endpoint_s_e; H_eh; bundle_delivery_gate_ID; bundle_h_direct_eh; bundle_h_shared_e; reserved_bundle_gate_seconds_eh; all_reserved_bundle_gate_seconds_e; bundle_h_eh; per_bundle_h_vector; source_stage_deduplication; actual_bundle_availability_evidence; attempt_ID; return_ID; owner_map; state; opening_kg; generated_kg; returned_kg; state_mass_change; dispatched_kg; observed_closing_kg; confirmed_missing_kg; V_eff; rho_eff; U_bedding; U_carcass; U_effluent; U_carrier; treatment_stage; receiver; segment_ID; preceding_event_ID; next_event_ID; M_start_kg; M_end_kg; start_tare_kg; end_tare_kg; start_time; end_time; initial_sample_ID; terminal_sample_ID; f_start; f_end; delta_wet; delta_water; delta_nonwater; predicted_closing_kg; first_dispatch_gate_ID; D_attempt_kg; R_attempt_kg; final_treatment_intake_ID; final_treatment_intake_net_kg; completion_evidence_ID; actual_processed_qty; actual_processed_unit; partial_provider_source_ID; partial_provider_D; partial_provider_vector; path_ID; volume_ID; time; raw_mode_absolute; raw_zero_drift; actual_pipe_geometry; non_system_source_map; care_system_source_map; wet_flow_in; wet_flow_out; T_in; T_out; P_in; P_out; Z_in; Z_out; R; wet_n_in; wet_n_out; y_wet_H2O_in; y_wet_H2O_out; y_wet_in; y_wet_out; dry_n_in; dry_n_out; y_dry_in; y_dry_out; MW_s; opening_air_stock; closing_air_stock; capture_stock; capture_export; internal_generation; internal_transfer_ID; matched_background; source_isolation; matrix_recovery; blank; uncertainty; RawExterior_s; NonSystemExterior_s; Exterior_s; O_ENV; O_OUT; CO2_IN; CO2_OUT; H2O_IN; H2O_OUT; NH3_OUT; CH4_OUT; N2O_OUT; observation_functional_ID; observation_type; source_column_ID; source_class; source_time_bin; initial_stock_source_ID; observation_channel_ID; y_s_kg; q_challenge_sc_kg; y_challenge_on_sj; y_challenge_off_sj; challenge_flow; challenge_mixture; challenge_T; challenge_P; challenge_water_fraction; calibration_geometry; calibration_matrix; calibration_state_domain; A_s; a_ext_s; Sigma_s; calibration_covariance; all_raw_covariance; J; rank; conditioning; xhat_s; heldout_challenge_ID; heldout_known_source_kg; heldout_known_exterior_kg; validation_coverage; validation_residual_criterion; validation_recovery; validated_operating_state; y_sj; y_s; xhat_sc; exterior_path_ID; exterior_time_bin_k; k_grid_ID; k_start_s; k_end_s; exterior_coefficient_k; exterior_coefficient_c; RawExterior_s_k; a_ext_s_kc; NonSystemExterior_s_k; E_s_k; E_s_k_covariance; E_s_k_uncertainty_lower; E_s_k_uncertainty_upper; direction_class_k; OUT_s; IN_s; path_time_cadence; reversing_challenge_ID; reversing_challenge_recovery; instrument_response_time; subcell_reversal_evidence; sign_resolution_eligibility | final atomic amount per reference flow |  |
| gas_source_gls | oxygen_in; oxygen_out; co2_out; co2_in; vapor_out; vapor_in; ammonia_out; methane_out; nitrous_out | For species s define source columns c=(physical source zone, actual time bin, source class), including animal, feed, used litter/excreta, cleaning, held waste and each independently identified non-system source; opening-stock memory is separately measured and included as labelled initial-stock columns. No care-system source is a blank. Define separate synchronized observation rows j in kg for each integrated signed pipe species flux, each independently measured air/capture-species stock endpoint or change, and each capture export record. Freeze their physical observation functional and covariance at commissioning; y_sj is the actual reading of that functional, not a sum of overlapping channel balances. Retain path signs and correlations, so nested channels are observations, not additive exterior inventories. Calibrate dimensionless A_s[j,c] BEFORE the inventory fit using independent traceable known species injections or withdrawals q_challenge_sc_kg at each actual source zone/time, with measured gas mixture/flow/T/P/wet state and paired challenge-off observations; A_s[j,c]=(y_challenge_on_sj-y_challenge_off_sj)/q_challenge_sc_kg, after the same single instrument/background correction. Use known safe challenges only in unoccupied controlled matching assemblies; qualify actual geometry, flows, moisture, adsorption/capture and material matrices against real operating states without harming animals. Do not remove real care load in challenge-off records. Determine indexed a_ext_s[k,c] by the SAME independent known challenges at EVERY true exterior path/time cell k, including measured delayed release/initial-stock paths through the complete observation horizon; store each labelled coefficient as a_ext_s_kc with its actual k/c IDs and full covariance. Validate sign-reversing challenge recovery and response at the exact frozen path/time cadence. The aggregate a_ext_s[c]=sum_k a_ext_s[k,c] is QA only and cannot substitute for the indexed rows. Freeze calibration source IDs, source and exterior path/time bins, A_s, every a_ext_s[k,c] and covariance before observing fit y_s; neither A nor source signatures may be inferred by fitting the current unknown y_s. With independently measured positive-definite observation covariance Sigma_s, use ONLY xhat_s=(A_s^T*Sigma_s^-1*A_s)^-1*A_s^T*Sigma_s^-1*y_s, allowing signed source contributions. For each k use ONLY NonSystemExterior_s_k=sum over declared non-system columns c of a_ext_s[k,c]*xhat_sc and E_s_k=RawExterior_s_k-NonSystemExterior_s_k. Apply gas_flux path/time uncertainty-resolved direction classification BEFORE separate OUT_s and IN_s sums; full-period net is QA only. Validate full column rank, conditioning and operating-state eligibility from retained independent calibration; propagate the joint covariance of y, A, all indexed a_ext_s[k,c], RawExterior_s_k and challenge/stock data by the full first-order Jacobian J: Cov(output)=J*Cov(all_raw)*J^T, retaining cross-correlations. Independently held-out known mixed challenges, never used for A or Sigma, must recover known source and each exterior path/time quantity, including both directions within the predeclared commissioned expanded-uncertainty coverage and residual criterion recorded with the validation dataset. Rank loss, unidentified initial stock, unrepresented source, validation failure, drift, unobserved interval or operating state outside calibration blocks completeness; do not regularize, merge sources, renormalize known portions or select an alternative fit to make it pass. | Q; cp_gas; path_ID; volume_ID; time; raw_mode_absolute; raw_zero_drift; actual_pipe_geometry; non_system_source_map; care_system_source_map; wet_flow_in; wet_flow_out; T_in; T_out; P_in; P_out; Z_in; Z_out; R; wet_n_in; wet_n_out; y_wet_H2O_in; y_wet_H2O_out; y_wet_in; y_wet_out; dry_n_in; dry_n_out; y_dry_in; y_dry_out; MW_s; opening_air_stock; closing_air_stock; capture_stock; capture_export; internal_generation; internal_transfer_ID; matched_background; source_isolation; matrix_recovery; blank; uncertainty; RawExterior_s; NonSystemExterior_s; Exterior_s; O_ENV; O_OUT; CO2_IN; CO2_OUT; H2O_IN; H2O_OUT; NH3_OUT; CH4_OUT; N2O_OUT; version; observation_functional_ID; observation_type; source_column_ID; source_class; source_time_bin; initial_stock_source_ID; observation_channel_ID; y_s_kg; q_challenge_sc_kg; y_challenge_on_sj; y_challenge_off_sj; challenge_flow; challenge_mixture; challenge_T; challenge_P; challenge_water_fraction; calibration_geometry; calibration_matrix; calibration_state_domain; A_s; a_ext_s; Sigma_s; calibration_covariance; all_raw_covariance; J; rank; conditioning; xhat_s; heldout_challenge_ID; heldout_known_source_kg; heldout_known_exterior_kg; validation_coverage; validation_residual_criterion; validation_recovery; validated_operating_state; y_sj; y_s; xhat_sc; exterior_path_ID; exterior_time_bin_k; k_grid_ID; k_start_s; k_end_s; exterior_coefficient_k; exterior_coefficient_c; RawExterior_s_k; a_ext_s_kc; NonSystemExterior_s_k; E_s_k; E_s_k_covariance; E_s_k_uncertainty_lower; E_s_k_uncertainty_upper; direction_class_k; OUT_s; IN_s; path_time_cadence; reversing_challenge_ID; reversing_challenge_recovery; instrument_response_time; subcell_reversal_evidence; sign_resolution_eligibility | xhat_s; indexed a_ext_s_kc; NonSystemExterior_s_k; E_s_k; joint path/time covariance; validation result |  |
| kf_water | feed; litter; nesting; peroxide; bedding_waste; carcass_waste; effluent_waste; carrier_waste | Use ONE raw absolute volumetric Karl Fischer extraction/titration mode with conditioned cell and double-platinum potentiometric endpoint, no automatic drift/blank subtraction. Preserve actual endpoint settings, extraction solvent identity/lot, closed-vial extraction T/time, wet sample mass m_sample_g, actual complete extract mass m_extract_g and titrated aliquot mass m_aliquot_g. For each standard/sample/blank use raw burette volume V_raw_mL and paired empty-addition cell blank B_cell_mL with matched elapsed time/handling; B_cell includes cell drift once, so never deduct drift again. Titer t_mg_mL=certified_standard_water_mg/(V_std_raw_mL-B_std_cell_mL), using the actual certified delivered water mass and same-run raw standard. Sample extract water E_s_mg=t_mg_mL*(V_s_raw_mL-B_s_cell_mL)*(m_extract_g/m_aliquot_g). Independent solvent/process extraction blank E_b_mg=t_mg_mL*(V_b_raw_mL-B_b_cell_mL)*(m_blank_extract_g/m_blank_aliquot_g)*(m_solvent_sample_g/m_solvent_blank_g). The solvent blank and cell blank are disjoint; do not apply a second solvent/drift correction. For separate equal-matrix mass aliquots processed independently, R_water=(E_spiked_net_mg-E_unspiked_net_mg)/certified_spike_water_mg, where each E_net already subtracts its own matched extraction blank. Sample water W_sample_mg=(E_s_mg-E_b_mg)/R_water; f_water_kgkg=W_sample_mg/(1000*m_sample_g); represented lot water kg=represented_wet_lot_kg*f_water_kgkg, using actual sampling expansion and measured between-sample uncertainty. Require positive known sample/aliquot/solvent masses and recovery, actual homogeneous representative extraction validation against independently certified total water in a matching same-state matrix reference (free-water spike recovery alone does not prove release of intrinsic/bound water), certificate/volume/scale calibration and full uncertainty propagation; negative corrected values are investigated, not clamped. Initial and terminal destructive samples are DIFFERENT sample_IDs from actual representative portions; a consumed initial aliquot is never resampled. Link every extraction aliquot, solvent waste and remainder to its actual measured sample/fate once. For each actual matrix including peroxide-exposed material, commissioning tests independently combine known water spikes, independently prepared known peroxide challenges and unspiked matched matrix through the full extraction/T/time/endpoint sequence; retain raw titrant curves, challenge concentrations and recovery/bias covariance. Admit this mode only where peroxide/oxidant/matrix side-reaction bias is not distinguishable from the independently established validated expanded-uncertainty envelope over actual states. Do not infer absent interference from a nominal formula, subtract theoretical peroxide water, heat-decomposition mass or reuse recovery from another matrix; failed/unknown validation is incomplete and requires reviewed method revision. No dry-weight loss is water measurement. The recovery spike is independently certified pure-water reference with actual gravimetric delivery: certified_spike_water_mg=1000*spike_delivered_mass_g*spike_certified_water_mass_fraction. No unmeasured carrier-solvent water is hidden in that spike; retain purity and delivery uncertainty separately from titrant-standard calibration. | Q; cp_material; cp_waste; source_ID; lot; retained_unsoiled_reuse_ID; m0; W; I; BOM; composition; water_assay; sample_ID; sample_fate; withdrawal_ID; q_direct_h; q_shared; a_h; all_reserved_source_qty; reserved_source_qty_h; preloss; G_feed; G_litter; G_nesting; G_peroxide; current_states; final_exports; version; endpoint_ID; retained_portion_ID; sample_event_ID; m_sample_g; m_extract_g; m_aliquot_g; V_s_raw_mL; B_s_cell_mL; certified_standard_water_mg; V_std_raw_mL; B_std_cell_mL; t_mg_mL; V_b_raw_mL; B_b_cell_mL; m_blank_extract_g; m_blank_aliquot_g; m_solvent_sample_g; m_solvent_blank_g; E_s_mg; E_b_mg; E_spiked_net_mg; E_unspiked_net_mg; certified_spike_water_mg; R_water; W_sample_mg; f_water_kgkg; represented_wet_lot_kg; extraction_solvent_ID; extraction_T; extraction_time; endpoint_settings; raw_titration_curve; known_peroxide_challenge; matrix_side_reaction_bias; assay_covariance; assay_validation_coverage; spike_delivered_mass_g; spike_certified_water_mass_fraction; carrier_ID; consignment_ID; attempt_ID; return_ID; owner_map; original_pool; state; opening_kg; generated_kg; returned_kg; state_mass_change; dispatched_kg; sample_exit_kg; observed_closing_kg; confirmed_missing_kg; residual; V_eff; rho_eff; T; U_bedding; U_carcass; U_effluent; U_carrier; treatment_stage; receiver; provider_D; segment_ID; preceding_event_ID; next_event_ID; M_start_kg; M_end_kg; start_tare_kg; end_tare_kg; start_time; end_time; initial_sample_ID; terminal_sample_ID; f_start; f_end; delta_wet; delta_water; delta_nonwater; predicted_closing_kg; first_dispatch_gate_ID; D_attempt_kg; R_attempt_kg; final_treatment_intake_ID; final_treatment_intake_net_kg; completion_evidence_ID; actual_processed_qty; actual_processed_unit; partial_provider_source_ID; partial_provider_D; partial_provider_vector; V_dispatch_eff; rho_dispatch_eff; V_intake_eff; rho_intake_eff; filled_pycnometer_kg; tare_pycnometer_kg; calibrated_pycnometer_m3 | t_mg_mL; E_s_mg; E_b_mg; R_water; W_sample_mg; f_water_kgkg; represented lot water kg | metrohm-kf-faq |
| wet_state_change | bedding_waste; carcass_waste; effluent_waste; carrier_waste | Split every actual carrier history at each addition, withdrawal, return, dispatch, sample or custody event. For a retained portion_ID between adjacent events, physically isolate/identify the SAME remaining portion; calibrated net M_start_kg is weighed after the preceding event and M_end_kg before the next event, with independently measured tare and actual timestamps. No unrecorded additions/removals may occur within that segment. Obtain different initial and terminal representative destructive sample_IDs under kf_water, with actual initial sampling removed BEFORE M_start and terminal sampling removed AFTER M_end; their respective sample_exit events appear once in adjacent event ledgers. Validate representative sampling, actual split/recovery/expansion and uncertainty for each endpoint; samples are not interchangeable consumed material. For this same retained portion, delta_wet=M_end_kg-M_start_kg; delta_water=M_end_kg*f_end-M_start_kg*f_start; delta_nonwater=M_end_kg*(1-f_end)-M_start_kg*(1-f_start). state_mass_change=sum actual disjoint segment delta_wet, measured independently of global opening/closing stock residual. Water and nonwater changes diagnose state only and are not another input/output or an inferred outdoor emission. Actual transferred/added portions and samples keep distinct event quantities, never also enter retained-segment change; unmatched portions/endpoints/recovery remain unknown, not a closure correction. Original dispatch source m0 and assigned G remain frozen despite wet changes. | Q; cp_waste; carrier_ID; consignment_ID; attempt_ID; return_ID; source_ID; owner_map; original_pool; state; opening_kg; generated_kg; returned_kg; state_mass_change; dispatched_kg; sample_exit_kg; observed_closing_kg; confirmed_missing_kg; residual; V_eff; rho_eff; T; U_bedding; U_carcass; U_effluent; U_carrier; treatment_stage; receiver; provider_D; version; sample_ID; endpoint_ID; retained_portion_ID; sample_event_ID; sample_fate; m_sample_g; m_extract_g; m_aliquot_g; V_s_raw_mL; B_s_cell_mL; certified_standard_water_mg; V_std_raw_mL; B_std_cell_mL; t_mg_mL; V_b_raw_mL; B_b_cell_mL; m_blank_extract_g; m_blank_aliquot_g; m_solvent_sample_g; m_solvent_blank_g; E_s_mg; E_b_mg; E_spiked_net_mg; E_unspiked_net_mg; certified_spike_water_mg; R_water; W_sample_mg; f_water_kgkg; represented_wet_lot_kg; extraction_solvent_ID; extraction_T; extraction_time; endpoint_settings; raw_titration_curve; known_peroxide_challenge; matrix_side_reaction_bias; assay_covariance; assay_validation_coverage; segment_ID; preceding_event_ID; next_event_ID; M_start_kg; M_end_kg; start_tare_kg; end_tare_kg; start_time; end_time; initial_sample_ID; terminal_sample_ID; f_start; f_end; delta_wet; delta_water; delta_nonwater; predicted_closing_kg; first_dispatch_gate_ID; D_attempt_kg; R_attempt_kg; final_treatment_intake_ID; final_treatment_intake_net_kg; completion_evidence_ID; actual_processed_qty; actual_processed_unit; partial_provider_source_ID; partial_provider_D; partial_provider_vector; V_dispatch_eff; rho_dispatch_eff; V_intake_eff; rho_intake_eff; filled_pycnometer_kg; tare_pycnometer_kg; calibrated_pycnometer_m3; spike_delivered_mass_g; spike_certified_water_mass_fraction | delta_wet; delta_water; delta_nonwater; state_mass_change |  |
| utility_quantities | electricity; drinking_water; cleaning_water | For each actual electricity parent circuit e, K_parent_e=(meter_end_e-meter_start_e)*registered_meter_factor in kWh. Build a disjoint source partition by actual circuit/time/state: dedicated direct sources, active shared sources, device idle/fixed sources, room-fixed sources and cage-served sources. K_parent_e=sum K_direct_eh+sum K_shared_ek+K_excluded_e; only exact separately measured provider-contained SAME stages already included by this parent may enter K_excluded_e. Do not subtract a disjoint provider meter or the parent twice. Each source child is counted once and reconciles with its actual parent; no blanket sales-based allocation. For source component k, K_eh=K_direct_eh+sum_k K_shared_ek*d_ekh/sum_all_h d_ekh. Use ONLY discrete synchronized actual active intervals l: delta_active_seconds_l=active_interval_end_s_l-active_interval_start_s_l; d_ekh=sum_l(mean_actual_input_W_l*delta_active_seconds_l)/3600000 in kWh, retaining every actual device/task/failed attempt. mean_actual_input_W_l is the measured time-weighted mean of synchronized actual input-power samples over that SAME l, never nameplate power. active_input_W retains the raw power trace; actual_active_seconds=sum_l delta_active_seconds_l is QA, not another factor or time integral. Each l belongs to one source/component/beneficiary/state mapping, with calibration, actual boundary timestamps and adequate resolution; missing intervals or unresolved state transitions are incomplete; dedicated submeter quantities take priority and are removed before forming the shared remainder. Device idle/fixed d=reserved_device_seconds; room-fixed d=served_m2*actual_seconds; cage-served d=reserved_cage_m3*actual_seconds. These are separate k pools and never summed as one driver. Use positive known all-beneficiary denominators including empty, closed, failed and standby reservations; unknown/zero means unresolved. E_MJ=3.6*sum_e K_eh, then electricity=E_MJ/Q. Metered supplied water uses water_mass and its own m3 direct/shared per-pass equation, not electricity drivers. Record measured exclusion, source-parent IDs and raw attribution versions before final normalization. | Q; cp_support; cp_water; source_ID; meter_ID; parent_scope; V_drink; V_clean; refill; residual; leak; sample_ID; T; rho; cleaned_m2_h; all_cleaned_m2; q_direct_h; q_shared; a_h; retention; reuse; version; reading_start_m3; reading_end_m3; V_direct_eh; V_shared_e; cleaned_m2_eh; all_cleaned_m2_e; V_eh; V_dispatch_eff; rho_dispatch_eff; V_intake_eff; rho_intake_eff; filled_pycnometer_kg; tare_pycnometer_kg; calibrated_pycnometer_m3; kWh; E_MJ; active_device_h; reserved_device_h; all_reserved_device_h; served_m2_h; all_served_m2_h; cage_m3_h; all_cage_m3_h; carrier_ID; N_box; all_reserved_carrier_count; reserved_carrier_count_h; BOM; W; I; source_owner; electric_parent_ID; source_component_ID; source_state; meter_start_e; meter_end_e; registered_meter_factor; K_parent_e; K_direct_eh; K_shared_ek; K_excluded_e; exclusion_same_stage_evidence; active_input_W; actual_active_seconds; reserved_device_seconds; served_m2; reserved_cage_m3; actual_seconds; d_ekh; all_driver_d_ek; K_eh; active_interval_ID_l; active_interval_start_s_l; active_interval_end_s_l; mean_actual_input_W_l; delta_active_seconds_l; synchronized_power_samples; active_interval_mapping; power_time_calibration | K_eh; E_MJ; V_eh; attributed utility raw numerators |  |
| transport_quantities | loaded_freight; empty_freight; idle_freight | For each trip-source e and mode m keep exact activity unit U_m (loaded tkm, empty vehiclekm, powered stationary vehicleh), raw actual extent n_em and original provider D_e in that SAME unit. Raw physical loaded extent is sum actual_payload_kg_c*loaded_km_c/1000; empty extent is actual_empty_vehiclekm; idle extent is measured_powered_stationary_seconds/3600. If a matched normalized provider supplies vector z_er per original D_e, raw underlying exchange N_er=z_er*D_e, never z_er alone; mismatched activity units require a reviewed matching atomic extension, not conversion by a guessed load. Choose one actual attribution_level per source: trip, consignment, original or exact_final_owner. At trip level, a_emc for loaded is actual binding payload_capacity_c/sum_all_c payload_capacity_c, where capacity is measured kg or measured occupied m3 with evidenced binding limit; empty is frozen_reserved_capacity_c*empty_km_c/sum_all_c(frozen_reserved_capacity_c*empty_km_c), idle is frozen_reserved_capacity_c*idle_h_c/sum_all_c(frozen_reserved_capacity_c*idle_h_c). Preserve direct consignment loaded payload tkm as physical QA; trip-allocated tkm is an attributed source-service quantity and must not be represented as that consignment physical payload tkm. At consignment-to-original layer b_emci is actual original portion occupied binding capacity_i divided by all actual portions capacity in that consignment for loaded mode; empty/idle use that original portion frozen reserved capacity*its mode distance/time over all original reservations. Use measured same-state physical portion IDs, include failed/unused reservations, never known-only renormalization. Final c_ih is fixed by original source type: animal event one-hot original responsibility/pool from cp_animals; consumed material original source first-use G_ih/m0_i from material_ownership; standalone asset e_ih/L_i or final e_ih/E_i from assets_history; whole waste carrier direct measured final-owner portion kg/whole same-state carrier kg or the already fixed per-pass cleaned-area map under source_share, never contained formulation G again. Retain these actual numerators/denominators, same units and original owner/pool/version. For a fully shared source q_emh=n_em*sum_c sum_i(a_emc*b_emci*c_ih); underlying provider exchange is N_er times the identical remaining factors. At attribution_level consignment set ONLY its prior a layer to1 for the exact named c; at original skip its exact a and b only; skip all only for evidence-bound exact_final_owner/source/pool/version. Final directly measured q_direct_emh has priority: remove sum direct from source extent, apply remaining factors only to the reconciled shared remainder, then q_emh=q_direct_emh+q_shared_emh. T_loaded/T_empty/T_idle separately sum already final-owner quantities in their own units and divide Q once; direct physical consignment quantities and source-service allocation modes are mutually exclusive for the same source/stage. Failed/partial treatment transport remains real, independent of U. D_e is the retained actual original source extent in U_m at the stated attribution level, and normalized z_er is exchange per1 U_m: require D_e=n_em for the same archived source/scope. A supplier module originally stated per d_module U_m is first expressed per1 U_m by dividing its actual module vector by d_module, then scaled by measured n_em; retain d_module and this scaling evidence separately from actual-source D_e. An original raw whole-source vector is not multiplied by D_e again. Use explicit denominator fields: a_loaded_ec=payload_capacity_c/all_payload_capacity; a_empty_ec=frozen_reserved_capacity_c*empty_km_c/all_consignment_empty_capacitykm; a_idle_ec=frozen_reserved_capacity_c*idle_h_c/all_consignment_idle_capacityh. Each all_* is the sum over the frozen complete corresponding consignment map. b_loaded_ci=original_portion_capacity_i/all_consignment_portion_capacity; b_empty_ci=original_reserved_capacity_i*empty_km_i/all_original_empty_capacitykm; b_idle_ci=original_reserved_capacity_i*idle_h_i/all_original_idle_capacityh, with all_* from the complete original-portion reservation map of that consignment. For material i, m0_i and G_ih must refer to the EXACT transported original portion_ID and its observed withdrawal-to-owner history, not an unrelated whole-lot average; preserve origin_lot_ID and actual original-reference portion mass. If only whole-lot history is known and transported-portion beneficiaries cannot be recovered, ownership is incomplete. n_shared_em=n_em-sum_h q_direct_emh; q_shared_emh=n_shared_em*sum_c sum_i(a_emc*b_emci*c_ih) using only the remaining layers at the recorded attribution_level; q_emh=q_direct_emh+q_shared_emh. For positive same-source n_em, N_erh=N_er*q_emh/n_em; a nonzero raw provider vector with zero/unknown corresponding source activity cannot use that ratio and needs its actual distinct source/unit extension, never0. | Q; cp_transport; cp_material; cp_assets; cp_animals; cp_waste; original_ID; individual_identity_evidence; nonpregnancy_evidence; stage_evidence; housing_evidence; event_ID; transfer_ID; event_class; species; sex; age; health; arrival_kg; actual_biomass_kg; measured_biomass_state_change_kg; sample_exit_kg; sample_fate; observed_count; original_pool; cutoff; final_acceptance; S; F; T; O; W_i; I_i; N_F; H; X_customer; X_external; confirmed_missing; sacrificial_whole; source_owner; version; body_interval_ID; start_original_ID; end_original_ID; start_body_net_kg; end_body_net_kg; start_body_tare_kg; end_body_tare_kg; body_start_time; body_end_time; no_custody_change_evidence; actual_feed_drink_excretion_records; sacrificed_initial_original_ID; sacrificed_terminal_original_ID; full_body_assay_recovery; source_ID; lot; retained_unsoiled_reuse_ID; m0; W; I; BOM; composition; water_assay; sample_ID; withdrawal_ID; q_direct_h; q_shared; a_h; all_reserved_source_qty; reserved_source_qty_h; preloss; G_feed; G_litter; G_nesting; G_peroxide; current_states; final_exports; endpoint_ID; retained_portion_ID; sample_event_ID; m_sample_g; m_extract_g; m_aliquot_g; V_s_raw_mL; B_s_cell_mL; certified_standard_water_mg; V_std_raw_mL; B_std_cell_mL; t_mg_mL; V_b_raw_mL; B_b_cell_mL; m_blank_extract_g; m_blank_aliquot_g; m_solvent_sample_g; m_solvent_blank_g; E_s_mg; E_b_mg; E_spiked_net_mg; E_unspiked_net_mg; certified_spike_water_mg; R_water; W_sample_mg; f_water_kgkg; represented_wet_lot_kg; extraction_solvent_ID; extraction_T; extraction_time; endpoint_settings; raw_titration_curve; known_peroxide_challenge; matrix_side_reaction_bias; assay_covariance; assay_validation_coverage; spike_delivered_mass_g; spike_certified_water_mass_fraction; trip_ID; leg_ID; consignment_ID; original_owner; loaded_kg; loaded_km; empty_km; idle_h; binding_capacity_unit; reserved_capacity; all_reserved_capacity; payload_share; source_share; owner_share; attribution_level; provider_D; included_stages; T_loaded; T_empty; T_idle; mode_m; U_m; n_em; D_e; z_er; N_er; actual_payload_kg_c; loaded_km_c; actual_empty_vehiclekm; measured_powered_stationary_seconds; payload_capacity_c; all_payload_capacity; frozen_reserved_capacity_c; empty_km_c; idle_h_c; original_portion_ID; original_portion_capacity_i; all_consignment_portion_capacity; original_reserved_capacity_i; all_original_mode_reservations; a_emc; b_emci; c_ih; owner_rule_ID; owner_numerator; owner_denominator; owner_unit; G_ih; m0_i; e_ih; L_i; E_i; final_owner_carrier_portion_kg; whole_same_state_carrier_kg; prior_attribution_evidence; q_direct_emh; n_shared_em; q_shared_emh; q_emh; d_module; original_module_vector; normalized_per_unit_vector; module_scaling_evidence; all_consignment_empty_capacitykm; all_consignment_idle_capacityh; empty_km_i; idle_h_i; all_original_empty_capacitykm; all_original_idle_capacityh; a_loaded_ec; a_empty_ec; a_idle_ec; b_loaded_ci; b_empty_ci; b_idle_ci; origin_lot_ID; original_reference_portion_mass; N_erh; asset_ID; model; full_BOM; vector_manufacture; vector_install; vector_freight; maintenance_event; vector_EOL; e_jh; L_j; E_j; beneficiary; historical_version; f_old; f_new; H_cage; AH_building; H_pos; H_light; H_fan; H_water_heater; H_space_heater; H_tool; excluded_operation; carrier_ID; attempt_ID; return_ID; owner_map; state; opening_kg; generated_kg; returned_kg; state_mass_change; dispatched_kg; observed_closing_kg; confirmed_missing_kg; residual; V_eff; rho_eff; U_bedding; U_carcass; U_effluent; U_carrier; treatment_stage; receiver; segment_ID; preceding_event_ID; next_event_ID; M_start_kg; M_end_kg; start_tare_kg; end_tare_kg; start_time; end_time; initial_sample_ID; terminal_sample_ID; f_start; f_end; delta_wet; delta_water; delta_nonwater; predicted_closing_kg; first_dispatch_gate_ID; D_attempt_kg; R_attempt_kg; final_treatment_intake_ID; final_treatment_intake_net_kg; completion_evidence_ID; actual_processed_qty; actual_processed_unit; partial_provider_source_ID; partial_provider_D; partial_provider_vector; V_dispatch_eff; rho_dispatch_eff; V_intake_eff; rho_intake_eff; filled_pycnometer_kg; tare_pycnometer_kg; calibrated_pycnometer_m3 | q_emh; N_er attributed vector; T_loaded; T_empty; T_idle |  |
| backend_quantities | backend | Keep each actual backend source e with exact contract/source/stage, provider vector V_er, original denominator D_e and unit U_e. Restore raw exchange N_er=V_er*D_e if V is normalized; a raw whole-source vector is used directly, never multiplied by D again. Active-processing sources use actual processing_seconds_e and per-line direct seconds p_direct_eh; shared remainder p_shared_e=processing_seconds_e-sum_h p_direct_eh and p_eh=p_direct_eh+p_shared_e*actual_line_processing_s_eh/all_line_processing_s_e. Subscription/idle sources instead use actual source_interval_h_e and independently observed endpoint reservations, with H_eh=H_direct_eh+H_shared_e*reserved_endpoint_s_eh/all_reserved_endpoint_s_e, where H_shared_e=source_interval_h_e-sum_h H_direct_eh. Denominators include all real lines/endpoints and failed/unused reservations, with positive known totals. The underlying source fraction is p_eh/processing_seconds_e for processing sources and H_eh/source_interval_h_e for subscription sources; attribute each N_er once using only its matching fraction. Do not divide processing hours by subscription hours or treat them as one source denominator. A single actual complete bundle contract may remain backend when its source records preserve this typed vector collection. H_backend counts ONLY measured attributable canonical bundle-service h at the contract delivery gate: bundle_h_eh=bundle_h_direct_eh+bundle_h_shared_e*reserved_bundle_gate_seconds_eh/all_reserved_bundle_gate_seconds_e, across all original reserved delivered/failed bundle periods. This gate quantity is NOT the sum of source processing h and subscription h. Derive the matched provider per-bundle-h vector by independently attributed raw source exchanges divided by the SAME attributable bundle_h_eh, retain every source ID/unit/D and zero-output source burden, then H_backend=sum bundle_h_eh and backend=H_backend/Q. Zero/unknown gate or source denominator, undecomposed contract overlap, absent provider gate measurement or missing source vector blocks completion; never replace these by billed subscription hours or a modeler-selected driver. For archive-normalized sources D_e is the actual original processing seconds or subscription hours at its exact source scope, not a generic service-unit module denominator; normalized V_er is exchange per1 of that U_e. Require D_e equal the measured complete source extent used in its source fraction. A module per d_module U_e must first be divided by d_module and multiplied by that actual extent, with the module and actual source denominators retained separately. Contract gate hours are actual evidenced reserved bundle-availability hours, including real failed/idle obligations explicitly in the same contract, not assumed successful task hours or a sum of source units. | Q; cp_backend; contract_ID; source_ID; original_D; vector; included_stages; event_ID; line_ID; actual_processing_s; all_processing_s; source_interval_h; reserved_endpoint_s; all_reserved_endpoint_s; component_scope; H_backend; source_owner; original_pool; version; U_e; D_e; V_er; N_er; source_quantity_mode; processing_seconds_e; p_direct_eh; p_shared_e; actual_line_processing_s_eh; all_line_processing_s_e; p_eh; source_interval_h_e; H_direct_eh; H_shared_e; reserved_endpoint_s_eh; all_reserved_endpoint_s_e; H_eh; bundle_delivery_gate_ID; bundle_h_direct_eh; bundle_h_shared_e; reserved_bundle_gate_seconds_eh; all_reserved_bundle_gate_seconds_e; bundle_h_eh; per_bundle_h_vector; source_stage_deduplication; d_module; original_module_vector; normalized_per_unit_vector; module_scaling_evidence; actual_bundle_availability_evidence | p_eh; H_eh; attributed N_er; bundle_h_eh; H_backend; per_bundle_h_vector |  |
| treatment_quantities | bedding_waste; carcass_waste; effluent_waste; carrier_waste | For carrier j retain distinct first_dispatch_gate_ID, every D_attempt_kg/R_attempt_kg and final_treatment_intake_ID. D_attempt is the actual dispatch-scale same-state net mass at each physical outward movement; R_attempt is actual physically returned mass. They remain transport and stock quantities even if treatment fails. U_j=sum unique final_treatment_intake_net_kg for original portions with evidence that the matching full-treatment provider actually COMPLETED its entire declared chain. The U scale is at the matched treatment intake BEFORE treatment, linked to subsequent completion evidence; it is not post-treatment ash/output mass, first-dispatch mass, first receiver acceptance or a repeated failed intake. If dispatcher/receiver masses differ, preserve both actual readings with state/sample/change/rejection evidence and uncertainty; no silent substitution or stock correction. Apply whole-carrier direct subdivision/owner map once to this U, not contained source G. Failed intake, rejection, intermediate handling, partial processing, actual samples and all return/redispatch transport remain mandatory even when U=0. Each actually performed non-complete processing event retains provider source/stage, actual processed quantity/unit and original denominator/vector; restore its raw vector, deduplicate exact overlaps and require a matching named atomic service/material/emission extension before dataset completeness. Do not grant the full-treatment provider to partial quantities or silently remove their actual burdens; unresolved intermediate processing/fate remains incomplete. | Q; cp_waste; cp_transport; trip_ID; leg_ID; consignment_ID; source_ID; original_owner; original_pool; loaded_kg; loaded_km; empty_km; idle_h; binding_capacity_unit; reserved_capacity; all_reserved_capacity; payload_share; source_share; owner_share; attribution_level; provider_D; included_stages; T_loaded; T_empty; T_idle; version; mode_m; U_m; n_em; D_e; z_er; N_er; actual_payload_kg_c; loaded_km_c; actual_empty_vehiclekm; measured_powered_stationary_seconds; payload_capacity_c; all_payload_capacity; frozen_reserved_capacity_c; empty_km_c; idle_h_c; original_portion_ID; original_portion_capacity_i; all_consignment_portion_capacity; original_reserved_capacity_i; all_original_mode_reservations; a_emc; b_emci; c_ih; owner_rule_ID; owner_numerator; owner_denominator; owner_unit; G_ih; m0_i; e_ih; L_i; E_i; final_owner_carrier_portion_kg; whole_same_state_carrier_kg; prior_attribution_evidence; q_direct_emh; n_shared_em; q_shared_emh; q_emh; d_module; original_module_vector; normalized_per_unit_vector; module_scaling_evidence; all_consignment_empty_capacitykm; all_consignment_idle_capacityh; empty_km_i; idle_h_i; all_original_empty_capacitykm; all_original_idle_capacityh; a_loaded_ec; a_empty_ec; a_idle_ec; b_loaded_ci; b_empty_ci; b_idle_ci; origin_lot_ID; original_reference_portion_mass; N_erh; carrier_ID; attempt_ID; return_ID; owner_map; state; opening_kg; generated_kg; returned_kg; state_mass_change; dispatched_kg; sample_exit_kg; observed_closing_kg; confirmed_missing_kg; residual; V_eff; rho_eff; T; U_bedding; U_carcass; U_effluent; U_carrier; treatment_stage; receiver; sample_ID; endpoint_ID; retained_portion_ID; sample_event_ID; sample_fate; m_sample_g; m_extract_g; m_aliquot_g; V_s_raw_mL; B_s_cell_mL; certified_standard_water_mg; V_std_raw_mL; B_std_cell_mL; t_mg_mL; V_b_raw_mL; B_b_cell_mL; m_blank_extract_g; m_blank_aliquot_g; m_solvent_sample_g; m_solvent_blank_g; E_s_mg; E_b_mg; E_spiked_net_mg; E_unspiked_net_mg; certified_spike_water_mg; R_water; W_sample_mg; f_water_kgkg; represented_wet_lot_kg; extraction_solvent_ID; extraction_T; extraction_time; endpoint_settings; raw_titration_curve; known_peroxide_challenge; matrix_side_reaction_bias; assay_covariance; assay_validation_coverage; segment_ID; preceding_event_ID; next_event_ID; M_start_kg; M_end_kg; start_tare_kg; end_tare_kg; start_time; end_time; initial_sample_ID; terminal_sample_ID; f_start; f_end; delta_wet; delta_water; delta_nonwater; predicted_closing_kg; first_dispatch_gate_ID; D_attempt_kg; R_attempt_kg; final_treatment_intake_ID; final_treatment_intake_net_kg; completion_evidence_ID; actual_processed_qty; actual_processed_unit; partial_provider_source_ID; partial_provider_D; partial_provider_vector; V_dispatch_eff; rho_dispatch_eff; V_intake_eff; rho_intake_eff; filled_pycnometer_kg; tare_pycnometer_kg; calibrated_pycnometer_m3; spike_delivered_mass_g; spike_certified_water_mass_fraction | D_attempt_kg; R_attempt_kg; U_bedding; U_carcass; U_effluent; U_carrier; actual partial-stage vectors |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quantity_quality | all inventory rows | Require complete prospective pool coverage, traceable actual records, calibrated balances/meters/analyzers, supplier BOM/formulation and health evidence; all conditional absence claims require inspected full-period evidence. Distinguish measured absence, not measured, unknown and below detection. No unknown equals0, no numeric examples become defaults or legal limits. Completion requires raw ledgers, species/matrix recovery, all provider vectors/stages, atomic identity binding and uncertainty review, with exact process/protocol/row links. Independent sacrificial QC is permitted despite no customer-sale destructive testing; sacrificed originals give no valid service and enter F/held/sample ledgers once. | Actual raw source/site/provider/calibration records and independent review |
| completion_quality | all inventory rows | The candidate does not contain observed site quantities, verified Tiangong identities or a scientifically approved emission model. Dataset completion requires direct official identity responses with exact UUID, observed public state, official bilingual name, type, property/unit and compartment matching each card, and full site/provider/matrix evidence. No near-name search result or service invoice alone completes identity or background. scientific review remains pending after mechanical and bilingual alignment checks. | Actual raw source/site/provider/calibration records and independent review |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_closure | all inventory rows | Reject completeness for Q<=0, unresolved signed residual, missing original ownership, source double attribution, mismatched wet/dry gas basis, omitted empty/idle/failed intervals, unsupported provider stage or unresolved actual exchange. Reconcile observed counts, biomass, source m0, current wet waste, all utility parents, trip modes and all-history asset vectors independently. Quantity closure is QA, not proof of ecological or welfare validity. |  |
| validate_alignment | all inventory rows | Every card and mandatory rule must be present in both languages and generated guidance with identical IDs, direction/type, units, formulas, qualifier arrays, gate conditions and obligation strength. Every protocol is scoped to one process and lists its real rows. Aligned/authored/atomic flags are not scientific, accepted-mapping or publication approval. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Incremental RETAIL only after full completion; optional separate GOODS addition |
| excluded_use | Whole-leaf coverage, welfare certification, scientific approval, unbound final dataset |
| required_metadata | All twelve reference qualifiers, source/owner/pool/version and provider original D |
| required_quality_disclosure | Unresolved identity/site/provider/matrix/uncertainty and scientific pending status |
| update_trigger | Late return, acceptance change, actual recipe/asset/plant/route/source or lifetime change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc622 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/622 | Narrow related assortment and often assistance; no universal assisted-sale requirement |
| un-cpc62214 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62214 | 021 live animals and041 live fish not for human consumption; hamster is a narrower route |
| defra-pets | official_guidance | https://www.gov.uk/government/publications/animal-activities-licensing-guidance-for-local-authorities/selling-animals-as-pets-licensing-statutory-guidance-for-local-authorities--2 | General5/6/9 and Part H: adult Syrian individual housing, feed/water/bedding, hygiene, isolation and actual care/fate duties. England licensing context, source updated1June2026 and retained snapshot27October2026; no global numerical limit adoption. |
| sable-flow | method_factor | https://www.sablesys.com/deriving-the-respirometry-equations/ | Flow/concentration species balances and unequal inlet/outlet warning only; PCR dual-meter/outer-boundary methods are author-specified and require site validation, not source-proven retail factors. |
| metrohm-kf-faq | method_factor | https://www.metrohm.com/en_au/discover/blog/20-21/frequently-asked-questions-in-karl-fischer-titration---part-2.html | Manufacturer qualitative warning about oxidizing-agent side reactions, drift and method validation; no numerical defaults or proof of this actual peroxide matrix. kf_water is an author-specified site-validation method. |
