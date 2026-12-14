---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.rental-or-leasing-services-involving-own-or-leased-residential-property
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Rental or leasing services involving own or leased residential property

## 1. Scope and Applicability

This category covers provision by an owner or leaseholder of a contractual right to use a residential property: houses, flats, apartment buildings, buildings that are primarily residential despite mixed uses, and residential mobile home sites. It applies across providers, brands, building technologies and tenure arrangements. A site-only lease does not supply the tenant's mobile home. A whole-building lease and an individual dwelling lease are different declared strata. The classification boundary follows `un-cpc30-72111`; the physical service must be modelled, not merely rent collection.

Exclude accommodation operated as hotels, motels, rooming houses, school dormitories, campsites or other lodging under CPC 631. Exclude property sale, finance without provision of this rental right, standalone brokerage, appraisal and fee/contract property management. Purchased management may be an input to rental provision. Distinguish a residential mobile home site from parking or a holiday campsite. Bundled non-residential uses require separate outputs and disjoint attribution; predominantly non-residential property belongs outside this category.

The reference is a declared rental-right service, not a claim that every dwelling or site provides equivalent housing. Do not compare or average dwelling interiors, whole buildings and site-only rights as substitutable products. Within a stratum report area, permitted occupants, usability, included utilities, shared amenities, location and period. Additional physical normalizations may be reported only with measured compatible denominators, without replacing this reference or erasing these distinctions.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.rental-or-leasing-services-involving-own-or-leased-residential-property |
| classification_refs | CPC 3.0 72111; exact scope correspondence. Mapping acceptance is governed separately by the canonical classification mapping and its recorded decision; it is not methodology approval. |
| covered_products | Owner/leaseholder residential rental rights for houses, flats, apartment buildings, primarily residential mixed-use buildings and residential mobile home sites |
| excluded_products | CPC 631 operated accommodation; property trading; finance alone; standalone real estate management, brokerage or appraisal; predominantly non-residential rentals |
| representative_product | One specified usable dwelling rental right; site-only and whole-building rights use separate strata under the same service class |
| production_route | Own-property provision or verified inherited leasehold right, asset/site support, rental operation, maintenance and end-of-responsibility services |
| market_state | Contractually delivered residential right, with real availability and responsibility boundaries |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Right to use one independently bounded residential rental unit with declared included services; the unit is one dwelling, one whole building or one residential mobile home pitch, in a separate stratum |
| How much | One service item: one such complete unit-right for 86400 elapsed seconds; Q is delivered qualifying unit-right seconds divided by 86400 |
| How well | Declared usable condition and contract performance, legal occupancy conditions applicable at the site, exclusive/shared rights, interior/site area and permitted occupants; site-only rights do not imply provision of a dwelling |
| How long or cycle | 86400 elapsed seconds; measure actual UTC endpoints, clip to observation window [start,end), retain leap-day seconds, use no 365-day or calendar-month shortcut |
| reference_flow_link | residential_rental_right |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Residential property rental right for one bounded unit for 86400 elapsed seconds |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | dwelling/whole-building/site-only stratum; right-unit boundary; area definition and measured area; permitted occupants and actual occupancy disclosure; geography; UTC observation endpoints; usability and interruption definition; included amenities and utilities; owner/leaseholder role; upstream and terminal responsibilities; asset age and allocation history; mixed-use partition; data and scenario versions |

One Item(s) counts this explicitly defined service object. The count support chain does not verify its unresolved product-flow identity or convert items into area or time. Missing required qualifiers makes the dataset reference incomplete. A valid right continues to count when its tenant elects not to occupy it. Unlet capacity and intervals when the promised right cannot be supplied produce no Q; their physical burdens remain in the declared rental pool. Concurrent rights to the same exclusive unit cannot be counted twice. Split/shared rights require a declared non-overlapping right partition, not one full unit per occupant. These are authored accounting rules informed by `ghg-product-2011`, not source-prescribed rental formulas.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| right_denominator | residential_rental_right | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Collect rights and availability with cp_rights; Q = sum(t_i)/86400 where t_i is non-duplicated qualifying elapsed seconds for one complete declared right-unit. Use fractional seconds/units explicitly; no count from invoices or rent. Q must be finite and positive before normalization. |
| distinct_dimensions | all inventory rows | Native physical quantity | Recorded native unit | Area in m2, person-count, person-day, unit-right-day and area-time differ. No area/occupancy conversion without original measured areas/counts, matching intervals and a declared functional stratum. Land area is not internal floor area. |
| energy_conversion | rental_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Meter kWh converts once by 3.6 MJ/kWh before attribution; preserve supply point and loss boundary. No assumed grid mix follows from flow identity. |
| native_vector | building_asset, pitch_asset, inherited_rental, building_terminal, pitch_terminal | Native service or asset quantity | Item(s) | Preserve native B and supplier reference R separately from expanded vector I. Whole-original-asset b uses Item(s). If a construction or terminal module supplier vector E_A is for R_A m2, require measured ORIGINAL whole-asset area A0 and the same area convention/module coverage, with A0>0 and R_A>0. Convert E0=(A0/R_A)*E_A first, then use R0=1 same original asset Item(s) and I=(b_asset/R0)*E0. A0 is never leased/attributed area; apply the beneficiary share only in B, with no second share or Q division. A source whose area convention or extent cannot be matched is unavailable for this conversion. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified property/site at start of observation; ownership/lease chain, commissioning date, original asset size, prior burden postings, installed systems, land condition and responsibilities disclosed |
| starting_condition_role | Accounting cut between inherited physical provision and current rental operation, not a zero-burden assumption for an existing building |
| product_classification_scope | Own/leased residential property rental rights including residential mobile home sites; identify all mixed-use functions |
| recursive_input_rule | A head lease is a purchased native right under inherited_rental with verified upstream coverage. Link its supplier dataset once; collect only demonstrably additional sublessor activity. Do not recurse indefinitely or add the same construction, land, utilities or termination again. A monetary rent is not the physical right quantity. |
| upstream_dataset_requirement | Obtain module-resolved asset/site and service inventories, reference amounts and original physical extent. EPD impact indicators alone are not an elementary-flow inventory. Record incomplete upstream coverage; never declare full-impact LCA from a GHG-only source. |
| disclosure | State period attribution versus prospective lifecycle scenario, own/leased route, asset and land boundaries, included tenant services, ownership matrix, vacancy, unresolved identity/data gaps and all exclusions |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| sb_physical | all inventory rows | Include the allocated physical building or site-infrastructure provision, land occupation and applicable transformation, rental administration, contracted common services, building operation, maintenance, repair, replacement and terminal responsibilities. Establish a component/module ownership ledger. `jrc-levels12-2021` supports building lifecycle decomposition, including construction, use and end of life; it does not prescribe this rental functional unit, asset life or a mobile-home-pitch model. Survey pitch hardstanding, drainage, connections, access and shared facilities separately, obtain site-specific supplier inventories and add specific rows for any uncovered construction or transformation. Do not apply a building floor-area proxy to a bare site. | jrc-levels12-2021; ghg-product-2011 |
| sb_tenant | all inventory rows | Include building-integrated and contractual landlord-supplied operations, with metered/private versus shared partitions. Exclude tenant-independent food, furnishings, consumer appliances, personal travel and other independent activities unless a separately declared expanded housing-consumption study requires them. Payment responsibility alone neither removes a building-integrated load nor brings all tenant consumption inside. Record tenant-metered building-integrated heating/cooling separately when needed for the declared building-operation scope; missing access is a data gap. A mobile home owned by the tenant is outside site-only supply, while supplied hookups/common systems are inside. | jrc-levels12-2021; ghg-product-2011 |
| sb_modules | all inventory rows | Asset rows use original construction/provision modules only. Current cleaning/repair/replacement, utilities and direct emissions are separate only where not already contained. Terminal rows provide the allocated independently modelled terminal service, with expected future and actual completed treatment distinguished. Retain demolition processing, treatment and site restoration as applicable; report benefits beyond the boundary separately without automatic avoided-burden credit. The property transfer price, rent, deposit, loan principal and land asset value are not material exchanges. | jrc-levels12-2021 |
| sb_completeness | all inventory rows | Cards below define specific applicable starting exchanges, not an exhaustive licence to omit other physical flows. An occurrence ledger must substantiate each conditional absence; add one specific card per actual additional material, energy source, refrigerant, pollutant, procurement or waste. Missing raw data, supplier inventory or identity remains a disclosed gap. Do not manufacture zero burdens by an omission, lack of billing or zero output. | ghg-product-2011 |
## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| property_support | Property and site physical provision | required | One owned-asset or inherited-right route, with physical coverage verified | Upstream asset, land and terminal support | Native B by original asset/right; normalized by Q once |
| rental_operation | Rental delivery and building operation | required | Actual declared contract and supplied function | Reference output, utilities and direct releases | Q qualifying service items |
| rental_maintenance | Maintenance and replacement | conditional | Actual or declared lifecycle-scenario work within responsibility | Contracted service or specific material, one owner | Attributed native work quantities |
| rental_admin | Rental administration and necessary visits | required | Actual rental administration; conditional physical exchanges require records | Administration assets and incremental service travel | Attributed native asset/travel quantities |

### Process: Property and site physical provision (`property_support`)

#### Inputs

##### Product flows

###### Original residential building provision (`building_asset`)

Mandatory quantity derivation: Use asset_fraction and normalize_native for the owned-building route only; B is equivalent original completed building fraction. Supplier construction scope is A1-A5, with actual structural/system coverage. No inferred default mass or lifetime.

Original collection and normalization context: per reference flow


Applies to houses, flats supported by their original building, apartment buildings and primarily residential mixed-use buildings; exclude a duplicate building vector contained in inherited_rental.

- Selected flow: Completed residential building
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `jrc-levels12-2021`

###### Original residential pitch infrastructure (`pitch_asset`)

Mandatory quantity derivation: Use asset_fraction and normalize_native on the original measured pitch-infrastructure asset. It contains documented hardstanding, drainage and connections, not the tenant mobile home. Shared access has a separately reconciled allocation.

Original collection and normalization context: per reference flow


Site-only route; inventory site works from as-built records and supplier inputs. Missing site-specific coverage cannot be replaced by a building vector.

- Selected flow: Serviced residential mobile home pitch
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `un-cpc30-72111`

###### Inherited residential rental right (`inherited_rental`)

Mandatory quantity derivation: Native B is purchased upstream unit-right seconds /86400, after disjoint assignment; use normalize_native. Verify upstream reference, stratum, physical asset/site and terminal coverage; collect additions only.

Original collection and normalization context: per reference flow


Leaseholder/sublessor route only; not an extra input on top of the same owned-building coverage.

- Selected flow: Residential property rental right for one bounded unit for 86400 elapsed seconds
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_inherited_rights`
- Sources: `ghg-product-2011`

###### Residential building terminal service (`building_terminal`)

Mandatory quantity derivation: Apply asset_fraction to a separately scoped whole-original-building C1-C4 terminal vector; normalize_native once. Retain scenario versus actual distinction and residual true-up at retirement; no automatic recovery credit.

Original collection and normalization context: per reference flow


Where not contained in upstream supply; collect method and destination for every demolition stream within the supplier inventory, without a second own dispatch expansion.

- Selected flow: Deconstruction and treatment of one residential building
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `jrc-levels12-2021`

###### Residential pitch restoration (`pitch_terminal`)

Mandatory quantity derivation: Apply asset_fraction and normalize_native to the original site restoration scope and original pitch. Use documented local decommissioning responsibility and separately declared future scenario; no tenant-home demolition.

Original collection and normalization context: per reference flow


Site-only route when restoration is within physical provision; unavailable terminal records are a gap, not evidence of absence.

- Selected flow: Decommissioning and restoration of one residential mobile home pitch
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

###### Residential land occupation (`residential_land`)

Mandatory quantity derivation: B = integral of attributed occupied land area in m2 times elapsed seconds /86400; use normalize_native. Account retained vacant capacity in the rental pool; new land transformation requires specific additional transformation rows and baseline evidence.

Original collection and normalization context: per reference flow


Only land occupation not already in the verified upstream asset/right vector; distinguish ground footprint, plot and shared access from floor area.

- Selected flow: Occupation of residential land
- Flow property / unit: Area-time / m2*d
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Rental delivery and building operation (`rental_operation`)

#### Inputs

##### Product flows

###### Supplied electricity (`rental_electricity`)

Mandatory quantity derivation: Convert meter kWh once; use attribute_native then normalize_native. Include vacancy protection, common areas, supplied systems and rental administration without counting shared meters twice.

Original collection and normalization context: per reference flow


Record this exchange where it crosses the declared service boundary; reconcile its module ownership before normalization.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `jrc-levels12-2021`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_rental_electricity)
  - Upper: max(H_rental_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for rental_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Supplied potable water (`rental_water`)

Mandatory quantity derivation: Meter delivered volume, separate relevant tenant-independent uses and use attribute_native then normalize_native; do not infer consumption from wastewater dispatch.

Original collection and normalization context: per reference flow


Water within included property/site service; supplier water delivery only, excluding separately modelled post-use treatment.

- Selected flow: Potable tap water
- Flow property / unit: Volume / m3
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `jrc-levels12-2021`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_rental_water)
  - Upper: max(H_rental_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for rental_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Natural gas supply (`rental_gas`)

Mandatory quantity derivation: Use the consumption-based fuel_balance policy: upstream native gas B before beneficiary attribution is all fuel removed from stock for use, burned plus loss/waste, not net deliveries. Convert each removed lot mass to MJ using its matched measured net calorific value in MJ/kg, then apply attribute_native and normalize_native once. The supplier vector excludes onsite combustion, which uses burned fuel only. Hold unused stock burden for later consumption/transfer. A lot already allocated to an earlier service inventory must be exactly reversed/restated before reallocation; unresolved prior posting blocks complete normalized supply coverage.

Original collection and normalization context: per reference flow


Gas-fired included building systems only; retain actual composition/calorific basis, with separate species emissions.

- Selected flow: Natural gas
- Flow property / unit: Net calorific value / MJ
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `jrc-levels12-2021`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_rental_gas)
  - Upper: max(H_rental_gas)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for rental_gas
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased district heat (`rental_heat`)

Mandatory quantity derivation: Meter delivered heat at the documented building boundary and apply attribute_native then normalize_native; heat supplier vector owns fuel and generation emissions.

Original collection and normalization context: per reference flow


Purchased heat only; do not add supplier fuel or onsite generation for the same heat.

- Selected flow: District heating heat
- Flow property / unit: Energy / MJ
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `jrc-levels12-2021`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_rental_heat)
  - Upper: max(H_rental_heat)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for rental_heat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Consumed virgin R134a refrigerant (`r134a_supply`)

Mandatory quantity derivation: Use refrigerant_balance: new native supply is first use/charge of unposted gas plus evidenced attributable irreversible unposted-stock air loss and non-emitted discard. Carry posted consumed/lost child vectors once as H; never expand them as new manufacture. Closing/returned/transferred unused stock retains origin and posting status. Attribute once, then normalize once.

Original collection and normalization context: per reference flow


Only documented R134a systems. Other refrigerants require their own chemically specific cards and balances.

- Selected flow: 1,1,1,2-Tetrafluoroethane refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerant`
- Sources: `jrc-levels12-2021`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Delivered residential rental right (`residential_rental_right`)

Mandatory quantity derivation: 1 Item(s) per reference flow; delivered Q from right_denominator and cp_rights. Missing or zero Q blocks a normalized dataset while retaining all raw and allocated burdens.

Original collection and normalization context: per reference flow


Record this exchange where it crosses the declared service boundary; reconcile its module ownership before normalization.

- Selected flow: Residential property rental right for one bounded unit for 86400 elapsed seconds
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_rights`
- Sources: `un-cpc30-72111`

##### Waste flows

###### Wastewater sent for treatment (`rental_wastewater`)

Mandatory quantity derivation: Measured wastewater dispatch is B before attribution/normalization; use waste_balance only to reconcile generation and storage. A wastewater-treatment vector expands this dispatch once; water supplier scope excludes this downstream treatment.

Original collection and normalization context: per reference flow


Included supplied water uses with wastewater crossing the boundary; evaporation is not wastewater.

- Selected flow: Domestic wastewater
- Flow property / unit: Volume / m3
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `jrc-levels12-2021`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_rental_wastewater)
  - Upper: max(H_rental_wastewater)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for rental_wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Recovered refrigerant dispatched (`r134a_recovered`)

Mandatory quantity derivation: External reusable recovery dispatch B is a physical kg exchange only; internal reuse and irrecoverable discard are excluded. Use refrigerant_balance and refrigerant_disposal for source-lot closure and distinct actual treatment T. Attribute and normalize once; expand owned actual recovery treatment once, never dispatch as well.

Original collection and normalization context: per reference flow


External reusable R134a recovery only, disjoint from irrecoverable non-emitted r134a_discard and internal recovered-stock transfers.

- Selected flow: Recovered 1,1,1,2-tetrafluoroethane refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerant`
- Sources: `jrc-levels12-2021`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_recovered)
  - Upper: max(H_r134a_recovered)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_recovered
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded R134a, non-emitted (`r134a_discard`)

Mandatory quantity derivation: Measured non-emitted irrecoverable R134a dispatched from I/U/S. Preserve native dispatch B and upstream child posting state; unposted loss/discard receives supply burden once in refrigerant_balance. Dispatch B/Q is a physical waste exchange, not automatically actual treatment. Use refrigerant_disposal for one actual treatment expansion and pending scenario.

Original collection and normalization context: per reference flow


Conditional on actual occurrence; keep source lot, disposition and upstream posting owner distinct.

- Selected flow: Waste 1,1,1,2-tetrafluoroethane for destruction
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerant`
- Sources: `jrc-levels12-2021`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_discard)
  - Upper: max(H_r134a_discard)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_discard
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


##### Elementary flows

###### Onsite fossil carbon dioxide (`gas_co2`)

Mandatory quantity derivation: Use measured species emission or a documented composition/combustion model with actual burned gas and declared source factor; apply attribute_native and normalize_native. No default factor is supplied here; separate direct emissions from upstream fuel supply.

Original collection and normalization context: per reference flow


Included onsite fossil fuel combustion; model uncertainty and unavailable factors explicitly, without substituting CO2-equivalent for species mass.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `jrc-levels12-2021`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_gas_co2)
  - Upper: max(H_gas_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for gas_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Onsite methane release (`gas_ch4`)

Mandatory quantity derivation: Use measured species emission or a documented composition/combustion model with actual burned gas and declared source factor; apply attribute_native and normalize_native. No default factor is supplied here; separate direct emissions from upstream fuel supply.

Original collection and normalization context: per reference flow


Included onsite gas combustion or measured fugitive gas; model uncertainty and unavailable factors explicitly, without substituting CO2-equivalent for species mass.

- Selected flow: Methane, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `jrc-levels12-2021`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_gas_ch4)
  - Upper: max(H_gas_ch4)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for gas_ch4
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Onsite nitrous oxide release (`gas_n2o`)

Mandatory quantity derivation: Use measured species emission or a documented composition/combustion model with actual burned gas and declared source factor; apply attribute_native and normalize_native. No default factor is supplied here; separate direct emissions from upstream fuel supply.

Original collection and normalization context: per reference flow


Included onsite gas combustion; model uncertainty and unavailable factors explicitly, without substituting CO2-equivalent for species mass.

- Selected flow: Dinitrogen monoxide, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `jrc-levels12-2021`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_gas_n2o)
  - Upper: max(H_gas_n2o)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for gas_n2o
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### R134a atmospheric release (`r134a_air`)

Mandatory quantity derivation: E=air_I+air_U+air_S under refrigerant_balance, with disjoint evidenced losses. Pair and cancel internal transfers; never infer air from unexplained residual or non-emitted discard. Attribute E once and divide by Q once; no supplier expansion of this elementary flow.

Original collection and normalization context: per reference flow


Include evidenced R134a air losses from installed equipment, unused cylinders and recovered stock; non-emitted discard is separate.

- Selected flow: 1,1,1,2-Tetrafluoroethane, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerant`
- Sources: `jrc-levels12-2021`

### Process: Maintenance and replacement (`rental_maintenance`)

#### Inputs

##### Product flows

###### One complete replacement window service (`window_replacement`)

Mandatory quantity derivation: Work-order count with window size/configuration; supplier service vector includes specified window manufacture, transport, installation and removed-window treatment. Use attribute_native then normalize_native; no own material/waste duplication.

Original collection and normalization context: per reference flow


Only this actual replacement type; different windows or other repairs require separate specific exchanges. Expected future replacements are a separate scenario, not falsely reported completed work.

- Selected flow: Replacement of one double-glazed PVC-U window
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_work`
- Sources: `jrc-levels12-2021`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_window_replacement)
  - Upper: max(H_window_replacement)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for window_replacement
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Common floor cleaning (`floor_cleaning`)

Mandatory quantity derivation: Measured cleaned floor surface per service event, not rentable floor area; count repeated events separately. Supplier vector reference states cleaned m2 and includes its detergent, water, electricity, equipment and waste. Use attribute_native then normalize_native.

Original collection and normalization context: per reference flow


Procured included common-area cleaning only; own cleaning requires separate atomic consumable/equipment cards instead of this complete supplier service.

- Selected flow: Residential common-area floor cleaning service
- Flow property / unit: Area / m2
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_work`
- Sources: `jrc-levels12-2021`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_floor_cleaning)
  - Upper: max(H_floor_cleaning)
  - Unit: m2
  - Basis: Per reference flow, independently screened by qa_matched_records for floor_cleaning
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Rental administration and necessary visits (`rental_admin`)

#### Inputs

##### Product flows

###### Administration computer provision (`admin_computer`)

Mandatory quantity derivation: Use asset_fraction on a documented original computer manufacturing and terminal scope with disjoint rental-use driver; use normalize_native. Metered operating electricity is separate only if excluded from this vector.

Original collection and normalization context: per reference flow


Actual owned administration notebook; no default mass or useful life, and no duplicate supplier-managed device.

- Selected flow: Notebook computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_admin_assets`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_admin_computer)
  - Upper: max(H_admin_computer)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for admin_computer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Necessary rental service vehicle travel (`service_travel`)

Mandatory quantity derivation: Use incremental trip vehicle-km attributable to rental service via cp_admin_travel, attribute_native and normalize_native. Supplier vehicle service includes vehicle/fuel/operation once. Vehicle-km is not passenger-km; never apply occupancy to an already trip-attributed vehicle quantity.

Original collection and normalization context: per reference flow


Actual necessary inspection/repair/administration travel, excluding ordinary independent tenant travel and supplier travel already contained in work vectors.

- Selected flow: Passenger car transport service
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_admin_travel`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_service_travel)
  - Upper: max(H_service_travel)
  - Unit: vehicle-km
  - Basis: Per reference flow, independently screened by qa_matched_records for service_travel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| al_partition | all inventory rows | Subdivide directly metered uses and exclusive property rights first. Then assign each remaining native quantity once using documented causal drivers: submeter demand for utilities, serviced area/work for cleaning, measured trips for visits, original physical extent and service time for assets. An area driver is an authored fallback only after documented adequacy and sensitivity assessment, not proof that all rooms, tenants or sites cause equal loads. Rent, sale price and asset value are not universal physical allocators. `ghg-product-2011` supports avoiding allocation and then physical relationships; the specific drivers here require foreground evidence. | ghg-product-2011 |
| al_vacancy | all inventory rows | Driver denominator D covers every beneficiary, non-residential function, owner use, vacant/idle capacity and failed work in the same boundary. D must be positive. Hold unlet/vacant rental-capacity burdens within that rental service pool; after partitioning other functions, divide that pool's total B by delivered Q. Do not allocate vacant shares away and then silently drop them. Record a wholly zero-Q pool's burdens unnormalized for later treatment or explicit stranded-capacity disclosure; no zero-impact service dataset. Do not move unrelated idle assets between pools merely to reduce intensity. | ghg-product-2011 |
| al_asset | all inventory rows | For each original asset/module vector conserve an original fraction of 1 across prior use, the current phase, other functions and remaining future service. asset_fraction implements a documented calendar-service schedule, including vacancy, based on evidence of original service-life assumptions and actual commissioning. No default life, remaining book value, or new full burden at ownership transfer. On life revision either restate all versioned periods consistently or freeze all prior fractions and spread only the residual across evidenced remaining life. At retirement post residual = 1 minus all prior and all current-phase allocations, partitioned to final responsible pools; never omit current allocations from this subtraction. Retain asset scope changes and maintenance replacements as separate original vectors. This conservation schedule is an authored attribution model, not the Level(s) default reference study period. | ghg-product-2011; jrc-levels12-2021 |
| al_owner | all inventory rows | Maintain one owner for each vector component. Inherited rental, building/pitch assets, direct land occupation, terminal services, purchased cleaning, replacements and direct utilities have disjoint coverage. Record any non-residential co-function separately. Waste treatment is expanded by one downstream owner; no second treatment or negative recovery credit in the foreground. A supplier's output indicators cannot be substituted for its native service reference or an unqualified inventory vector. | ghg-product-2011; jrc-levels12-2021 |
## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final exchange quantity at the declared reference flow. The mandatory quantity derivation on each flow card and each protocol collection method remain normative, including every condition, calculation-rule link, raw quantity, stock balance and Q normalization. Aggregation rule identifies the delivered result basis, not the raw observation basis. Measurement-basis checks do not verify the arithmetic, empirical inputs, applicability or scientific approval of these derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_rights | rental_operation | Reference and inherited rights | Contract-right and availability ledger | property/unit id; stratum; exclusive/shared partition; area and occupants; included services; UTC start/end; unavailable seconds; leaseholder upstream right; contract status | Reconcile signed rights, handover, usable-condition and repair records; deduplicate overlaps and clip endpoints; tenant choice not to occupy does not cancel a valid right | s; Item(s); m2; persons | Every right/status change | Full observation including voids, failed/cancelled/reversed contracts and partial periods | Declared residential rental pool with other uses separately identified | Sum qualifying t_i then /86400 for Q; no output for undelivered/cancelled right; retain all associated burdens | Traceable contract and availability reconciliation; no rent-based proxy |
| cp_inherited_rights | property_support | inherited_rental | Contract-right and availability ledger | property/unit id; stratum; exclusive/shared partition; area and occupants; included services; UTC start/end; unavailable seconds; leaseholder upstream right; contract status | Reconcile signed rights, handover, usable-condition and repair records; deduplicate overlaps and clip endpoints; tenant choice not to occupy does not cancel a valid right Mandatory derivation and reconciliation before delivery: Measure purchased usable upstream right-seconds t_up for the declared upstream object and divide by 86400 to obtain native purchased quantity N_up. Keep N_up distinct from downstream delivered Q: vacancy, subletting extent and delivery failures can make them differ. Attribute N_up once to B_inherited; normalize by downstream Q only under normalize_native. Link upstream scope, event IDs and supplier reference without counting its contained assets or operations again. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | s; Item(s); m2; persons | Every right/status change | Full observation including voids, failed/cancelled/reversed contracts and partial periods | Declared residential rental pool with other uses separately identified | per reference flow | Traceable contract and availability reconciliation; no rent-based proxy |
| cp_assets | property_support | Building/site/computer, land and terminal support | Asset/component, land and module ownership register | original id/size; original source-compatible whole-asset area A0; source area convention; per-area supplier R_A and module vector E_A or whole-asset R0 and E0; commissioning; phase dates; life evidence; prior fractions; current fractions; residual; land footprint/condition; terminal scope/scenario; ownership route | Inspect plans, as-built quantities, supplier inventory and prior allocation history; survey pitch works and land separately; reconcile one owner per module and maintain conserved fraction ledger. For per-area construction/terminal vectors verify positive source-compatible A0/R_A, convert E_A to whole-original-asset E0 once using original extent, then R0=1 original asset Item(s). Never substitute leased area or repeat its allocation share Mandatory derivation and reconciliation before delivery: Use asset_fraction or measured land-area integral before attribute_native where needed. For per-area construction/terminal sources, first E0=(A0/R_A)*E_A and R0=1 original asset Item(s), then expand only normalized b_asset against E0/R0. Never use attributed area as A0 or R0; no second share or Q division Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | Item(s); s; m2; m2*d; supplier native units | Acquisition, phase close, replacement, life revision and retirement | Pre-observation history plus current window and separately marked future scenario | Whole original assets and all beneficiaries including non-residential and idle shares | per reference flow | Original dimensions, service-life basis, source module hashes, reconciliation, local terminal scenario and gap record |
| cp_admin_assets | rental_admin | admin_computer | Computer asset and original-vector ledger | computer ID/configuration; original count; original R0 and E0; manufacturing/terminal scope; commissioning; phase dates; evidenced remaining service seconds L; prior/current/residual fractions; all beneficiaries and idle assignment | Verify the original complete computer and supplier reference; inspect its service history, all use/idle intervals and lifecycle-stage coverage. No building-area conversion applies to this computer protocol. Mandatory derivation and reconciliation before delivery: Use asset_fraction to obtain already-attributed original-computer equivalent B, retaining every beneficiary and residual. normalize_native divides by Q once; expand_supplier uses the original same-device R0/E0. No second attribution, building-area factor or duplicate posting. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | Item(s); s | Acquisition, phase close, replacement, life revision and retirement | Pre-observation history plus current window and separately marked future scenario | Whole original assets and all beneficiaries including non-residential and idle shares | per reference flow | Original dimensions, service-life basis, source module hashes, reconciliation, local terminal scenario and gap record |
| cp_utilities | rental_operation | Utilities, combustion species and electricity | Meter, fuel stock and emission register | meter ids/readings/time; gas lot ids and original mass units; lot-specific measured NCV and unit; opening/closing stock; gross deliveries; same-lot unused returns; removed quantity split into burned and loss/waste; prior supplier-vector/service posting status; stock burden carried forward; prior restatement references; measured species or documented factor; all beneficiaries | Reconcile meters to supply and subsystem boundaries; separate tenant-independent appliances and included building systems; retain metering gaps and calibrated conversion; obtain actual supplier/combustion evidence. For gas use traceable mass/volume and density/conditions where needed, measured lot-matched NCV converted explicitly to MJ/kg, and reconcile stock quantity plus original vector/posting status. No new supplier expansion for a previously allocated lot without an exact versioned reversal/restatement Mandatory derivation and reconciliation before delivery: Native conversion and fuel_balance then attribute_native; gas upstream B is removed burned-plus-lost/wasted fuel energy, not purchases or burned energy alone. Unused stock retains its unallocated upstream burden; unmatched prior postings block complete normalization. B/Q once, no supplier component duplicated Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kWh; MJ; m3; kg; s | Each meter/billing interval and emission campaign | Actual intervals clipped consistently; vacancy and protection loads retained | Included private/shared/site/admin systems, with excluded uses separately partitioned | per reference flow | Meter calibration, invoices, raw endpoints, source factor identity and gap/uncertainty evidence |
| cp_refrigerant | rental_operation | R134a input, recovery and release | Separate installed-equipment and cylinder mass ledgers | I/U/S boundary and lot IDs; opening/closing kg; source and destination transfer IDs; first new charge; external direct charge; recovery and reuse; charged-equipment inflow/outflow; evidenced air loss and non-emitted discard by boundary; external reusable recovery; unused returns; posted/unposted child quantities and original vector/owner; actual treated kg, route, receipt, pending cohort and scenario replacement ID; unexplained residual | Weigh and reconcile I/U/S independently with paired internal transfer IDs; verify air loss, non-emitted discard and child posting state from records. Unknown residual is a gap, not measured air. Match downstream actual treatment and pending obligations to the originating lot. Mandatory derivation and reconciliation before delivery: Maintain three disjoint mass boundaries with paired transfer IDs and lot posting status. Installed I: opening_I + new_charge + recovered_charge + equipment_in = closing_I + recovery_to_S + equipment_out + air_I + nonemitted_discard_I. Unused cylinder U: opening_U + external_receipts + transfer_in = closing_U + charge_to_I + unused_returns + transfer_out + air_U + nonemitted_discard_U. Recovered stock S: opening_S + recovery_from_I + transfer_in = closing_S + recovered_charge_to_I + external_recovery + transfer_out + air_S + nonemitted_discard_S. Direct external charges enter I once and bypass U; internal transfers cancel and never create new manufacture. Each air/discard quantity must be evidenced; unexplained balance residual remains unresolved, not inferred leakage. Atmospheric E = air_I + air_U + air_S, attributed once. New upstream supply U_new = previously unposted first charge/use + attributable evidenced irreversible air loss and non-emitted discard of previously unposted stock. These child dispositions are disjoint; previously posted charge/recovered gas carries its existing vector H, not new manufacture. Preserve quantity, original vector and posted/unposted state through unused returns, closing stock and transfers; unknown history blocks completeness. External reusable recovery and non-emitted irrecoverable discard are distinct waste-route quantities, never air. Attribute native quantities once, normalize once, and expand owned treatment once only after route and actual treatment evidence; retain pending treatment as a separate replaceable scenario/gap. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg | Every charge, recovery, transfer and phase close | Whole observation and explicit commissioning/retirement transfers | Each included R134a circuit and cylinder; supplier-contained charge excluded from new virgin supply | per reference flow | Calibrated weighing, equipment identifiers, stock reconciliation and dispatch destination |
| cp_work | rental_maintenance | Cleaning, window work and necessary visits | Work order and incremental trip log | job type/date; window size/count; cleaned m2 per event; supplier reference and inclusions; wasted/cancelled work; visit purpose; incremental vehicle-km; other beneficiaries | Reconcile completed and failed work, supplier vectors and actual trip records; distinguish own and contracted execution and add specific rows for uncovered consumables Mandatory derivation and reconciliation before delivery: Direct quantities bypass shares; pooled work via attribute_native; normalize_native once Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | Item(s); m2; vehicle-km | Every job/event/trip | Full current window; future work shown separately as scenario | Actual property/site/admin work and all beneficiaries | per reference flow | Work acceptance, invoices, physical quantities, travel derivation and component-ownership check |
| cp_admin_travel | rental_admin | service_travel | Work order and incremental trip log | job type/date; window size/count; cleaned m2 per event; supplier reference and inclusions; wasted/cancelled work; visit purpose; incremental vehicle-km; other beneficiaries | Reconcile completed and failed work, supplier vectors and actual trip records; distinguish own and contracted execution and add specific rows for uncovered consumables Mandatory derivation and reconciliation before delivery: Direct quantities bypass shares; pooled work via attribute_native; normalize_native once Process-owned view of the same source event IDs; partition source quantity across views once, never sum duplicate raw totals. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | Item(s); m2; vehicle-km | Every job/event/trip | Full current window; future work shown separately as scenario | Actual property/site/admin work and all beneficiaries | per reference flow | Work acceptance, invoices, physical quantities, travel derivation and component-ownership check |
| cp_waste | rental_operation | Wastewater dispatch | Effluent dispatch and storage ledger | generated quantity; opening/closing storage; dispatch meter; treatment receipt; transfers; period; treatment owner | Read actual boundary meter/dispatch records, reconcile storage and destinations; never infer treated volume equals generation Mandatory derivation and reconciliation before delivery: waste_balance reconciles only; measured dispatch is primary native B then one treatment expansion Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | m3 | Every dispatch or meter interval | Full period including stored wastewater | Included property/site water services | per reference flow | Meter record, transfer/treatment receipt, stock reconciliation and missing-destination disclosure |

### Calculation Rules

The following are authored accounting identities and stage ownership, informed by the cited principles. They are not claimed to be numerical formulas mandated by the sources. Raw → native conversion → disjoint attribution → B → B/Q occurs once. Direct/already attributed quantities bypass a second share. A supplier expansion is not a second native amount.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| right_Q | residential_rental_right | Q = sum(t_i)/86400; t_i is qualifying non-duplicated elapsed right seconds after clipping; zero/missing Q blocks normalization, and partial/unavailable intervals retain burdens | cp_rights; t_i | Q service Item(s) | ghg-product-2011 |
| attribute_native | all inventory rows | For each disjoint raw/native pool q, assign q*d_k/D to beneficiary k, where D=sum(d_all) includes non-residential, owner, failed and idle/vacant capacity. Direct q already assigned to k bypasses this rule. Reconcile sum of assignments to q. The residential pool retains its vacancy share | cp_utilities; cp_assets; cp_work; d_k; D; q | B in that row's native unit | ghg-product-2011 |
| asset_fraction | building_asset, pitch_asset, building_terminal, pitch_terminal, admin_computer | Phase remaining fraction r = 1 - sum(all earlier posted fractions). For an evidenced remaining service interval L seconds, phase increment f = r*delta_t/L; clip cumulative phase fractions to r and partition beneficiaries disjointly. B is f equivalent original assets. Life revision freezes prior plus current postings before a new residual schedule, or restates all versions; retirement posts 1 minus prior minus current-phase fractions. No default L | cp_assets; cp_admin_assets; r; delta_t; L; beneficiary partition | Conserved original-asset B fractions; residual ledger | ghg-product-2011; jrc-levels12-2021 |
| normalize_native | all inventory rows | b = B/Q for each native exchange once; reference output is 1 Item(s). Q>0. Never feed expanded vector I back as native B; no further Q division downstream | cp_rights; B; Q | Native exchange b per reference flow | ghg-product-2011 |
| expand_supplier | building_asset, pitch_asset, inherited_rental, building_terminal, pitch_terminal, rental_electricity, rental_water, rental_gas, rental_heat, r134a_supply, rental_wastewater, window_replacement, floor_cleaning, admin_computer, service_travel | Post-Q expansion only: I_j = (b_j/R_j)*E_j, R_j>0 in the same native unit as b_j; E_j is the supplier vector for that original reference. For building/pitch construction or terminal vectors supplied per R_A m2, first verify ORIGINAL whole-asset A0>0 and R_A>0 use the same measured source area convention and module scope; form E0=(A0/R_A)*E_A, then R0=1 same original asset Item(s) and I=(b_asset/R0)*E0. Leased area is not A0; any leased/beneficiary share belongs once in native B. No repeated share or Q division. Sum I_j with normalized direct elementary exchanges after checking disjoint module ownership For R134a expand only newly posted U_new; inherited gas uses refrigerant_inherited and discarded-gas treatment uses refrigerant_disposal, each added once. | b_j; R_j; E_j; A0; R_A; E_A; R0; E0; ownership ledger | Expanded inventory I per reference flow | jrc-levels12-2021 |
| fuel_balance | rental_gas, gas_co2, gas_ch4, gas_n2o | Consumption-based upstream policy: net deliveries = gross deliveries - unused same-lot returns; C = opening stock + net deliveries - closing stock = burned + loss/waste, reconciled in a common recorded mass unit. Upstream native gas B before beneficiary attribution is sum(m_l*NCV_l) MJ for every lot removed into C, including loss/waste; NCV_l is the matched measured net calorific value explicitly expressed in MJ/kg and m_l in kg. With volumetric records require measured matching density/reference conditions before mass conversion. Combustion species use burned quantity only and verified factors/composition, except measured total release already including fugitive loss. Under this policy unconsumed stock retains its original supplier vector and unallocated burden until actual consumption/transfer; unused returns deducted once create no extra output credit. Track each lot original vector and prior service posting. If any consumed/remaining lot was already allocated in an earlier service inventory, first perform an exact versioned reversal/restatement of that same mass/vector/reference, then carry the reconciled unallocated stock into this policy; do not expand it twice. Missing posting history or unreconciled prior allocation is a gap that blocks complete normalized gas-supply coverage | cp_utilities | Consumed upstream native gas B in MJ, separate burned/lost quantities and species masses, and conserved stock/previous-posting ledger | jrc-levels12-2021 |
| refrigerant_balance | r134a_supply, r134a_recovered, r134a_air, r134a_discard | Maintain three disjoint mass boundaries with paired transfer IDs and lot posting status. Installed I: opening_I + new_charge + recovered_charge + equipment_in = closing_I + recovery_to_S + equipment_out + air_I + nonemitted_discard_I. Unused cylinder U: opening_U + external_receipts + transfer_in = closing_U + charge_to_I + unused_returns + transfer_out + air_U + nonemitted_discard_U. Recovered stock S: opening_S + recovery_from_I + transfer_in = closing_S + recovered_charge_to_I + external_recovery + transfer_out + air_S + nonemitted_discard_S. Direct external charges enter I once and bypass U; internal transfers cancel and never create new manufacture. Each air/discard quantity must be evidenced; unexplained balance residual remains unresolved, not inferred leakage. Atmospheric E = air_I + air_U + air_S, attributed once. New upstream supply U_new = previously unposted first charge/use + attributable evidenced irreversible air loss and non-emitted discard of previously unposted stock. These child dispositions are disjoint; previously posted charge/recovered gas carries its existing vector H, not new manufacture. Preserve quantity, original vector and posted/unposted state through unused returns, closing stock and transfers; unknown history blocks completeness. External reusable recovery and non-emitted irrecoverable discard are distinct waste-route quantities, never air. Attribute native quantities once, normalize once, and expand owned treatment once only after route and actual treatment evidence; retain pending treatment as a separate replaceable scenario/gap. | cp_refrigerant; I/U/S masses; paired transfers; posting-state vectors; actual/pending treatment | New U_new, conserved H, total evidenced air E, disjoint recovery/discard and unresolved residual | jrc-levels12-2021 |
| refrigerant_disposal | r134a_discard, r134a_recovered | For the originating dispatch cohort reconcile pending_open + dispatch + transfers_in = actual_treated + pending_close + transfers_out. Native dispatch and actually treated T are distinct. Owned treatment contributes (T/Q)/R_t*V_t once, with positive compatible kg reference R_t and documented route-specific recovery or destruction stage scope; do not also expand dispatch or supplier-contained treatment. Add this vector once to the final inventory. Pending portions remain a gap or separately labelled scenario replaced by the matching actual record. New/previously posted upstream burden follows refrigerant_balance independently of waste treatment. Apply this route separately to discarded gas and external reusable recovery; recovery uses its evidenced compatible recovery-service vector, destruction uses its evidenced destruction vector. These routes and their actual/pending quantities are mutually exclusive. | cp_refrigerant; T; Q; R_t; V_t | Disjoint actual treatment vector and pending ledger | jrc-levels12-2021 |
| refrigerant_inherited | r134a_supply | Conserve each previously posted child original vector by explicit stock-owner reassignment: remove the consumed/lost/discarded child vector from its previous stock account and add only its attributable unnormalized H to this cohort. Final inventory adds H/Q once without new supplier expansion; the native supply expansion covers only U_new. Unknown or incompatible provenance blocks completeness. | cp_refrigerant; H; Q | Conserved inherited contribution H/Q | ghg-product-2011 |
| waste_balance | rental_wastewater | opening storage + generation + transfers in = closing storage + measured dispatch + other verified exits; use as reconciliation only. Treat measured dispatch once; do not add generation or subtract storage changes from dispatch a second time | cp_waste | Reconciliation and measured native dispatch B | jrc-levels12-2021 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_reference | residential_rental_right | Rights, stratum, usable duration, area and occupant boundary must be reconstructable; unknown Q prevents normalization | cp_rights reconciliation and explicit unavailable intervals |
| dq_physical | all inventory rows | Building, land and site support cannot vanish because an asset is old, rent is zero or the landlord lacks a bill; missing coverage stays explicit | Module ownership ledger, original dimensions, upstream vectors and gap register |
| dq_time | all inventory rows | Match raw periods, attribution and Q; separate actual period inventory from prospective lifecycle scenarios; report vacancy and all prior/current/residual asset fractions | UTC endpoint ledger, phase versions, life evidence and sensitivity |
| dq_sources | all inventory rows | Assess geography, technology, time, reference units and completeness of supplier inventories; GHG-only indicators are not all-impact LCI; no invented empirical default | Supplier R and module scope; source and inventory fingerprints; uncertainty and coverage disclosure |
| dq_identity | all inventory rows | Confirm each selected flow and support chain independently before promotion; unresolved UUID does not turn a specific card into a generic bundle | UUID decision record and exact unresolved list; official bilingual display where present |
| dq_absence | all inventory rows | Conditional absence requires physical occurrence/absence evidence, not a missing invoice; add each actual extra flow; no blanket unlisted-flow zero | Equipment, work, utility and waste occurrence ledger with owner checks |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| vr_reference | complete foreground data package | Check right partition, all required qualifiers, exact Q reconstruction, positive finite denominator, partial periods, valid-but-unoccupied rights and interrupted/unlet intervals. Reject comparisons that imply dwelling, whole-building or mobile-home-site equivalence without a separate functional assessment. | un-cpc30-72111; ghg-product-2011 |
| vr_conservation | complete foreground data package | Reconcile native pools across all beneficiaries; retain vacancy/failed-work burdens and zero-Q raw totals. Verify raw/native/B/b/I stages, positive compatible supplier R, one Q division, original-size asset reference, and no duplicate inherited or purchased-service components. | ghg-product-2011 |
| vr_assets | complete foreground data package | Check asset prior plus current plus residual fractions equal one, including every phase at retirement and every lifespan revision; inspect construction, site, land, maintenance, replacement and terminal coverage. Separate expected terminal scenarios from measured events. An unverified asset life or missing original vector is a gap, not an arbitrary zero. | jrc-levels12-2021; ghg-product-2011 |
| vr_physical | complete foreground data package | Reconcile gas opening/deliveries/unused returns/closing in matched native units; require removed consumption=burned+loss/waste, upstream gas B from consumed lot-matched measured NCV in MJ/kg, and direct combustion from burned fuel only. Verify unused stock burden and exact prior-posting reversal/restatement before any reallocation; no repeated return credit or supplier expansion. Separate refrigerant installed/cylinder/equipment transfers and virgin/reused origin, and use measured waste dispatch once. Resolve data gaps for each additional actual specific exchange before claiming inventory completeness. Require three-boundary gas closure and evidence for each air/discard amount, conserved posted-state H, and separate actual/pending discarded-gas treatment. | jrc-levels12-2021 |
| vr_review | complete foreground data package | Report performed/skipped checks, identity/data gaps, assumptions and inconclusive relationships. Finite builder measurement checks may not prove this interval/asset algebra; an unsupported relationship remains manual review. Candidate content does not establish scientific, translation or methodology approval. | ghg-product-2011 |
## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground residential rental-right inventory, with physical upstream support and declared scenario coverage |
| downstream_use | secondary_dataset; background_dataset after independent qualification |
| allowed_use | Attributional rental-right input for the same declared stratum, services, physical scope, period and reference amount; supplier chaining with module deduplication |
| excluded_use | Universal housing equivalence, hotel accommodation, all tenant-consumption footprint, property valuation/finance footprint, or all-impact claims from GHG-only evidence |
| required_metadata | PCR identity, reference unit/right boundary, stratum, area/occupants, availability, period, geography, included services, owner/leaseholder role, original asset size, source modules, R, history and terminal scenario |
| required_quality_disclosure | Q coverage, vacancy/zero-Q pools, allocation drivers, old/current/residual asset postings, missing supplier/identity/measurement coverage, uncertainty, external review and actual versus future distinction |
| update_trigger | Changed right/area/use, utilities or responsibility; revised source/vector, asset life or ownership chain; refurbishment, retirement, terminal destination, material data gap resolution |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc30-72111 | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF/printed page 394, Division 72 and 721/7211/72111; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification scope including residential mobile home sites and exclusion of operated accommodation; not an inventory factor or functional-equivalence claim |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), PDF29-33/printed27-31 and PDF64-65/printed62-63; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Service function/magnitude/duration/quality, reference flow and allocation principles; product GHG method only; no rental-specific numerical formula or default |
| jrc-levels12-2021 | official_guidance | Dodd, Donatello and Cordella, Level(s) indicator 1.2: Life cycle Global Warming Potential (GWP), User manual, publication version1.1, January2021, PDF8-9,22,24-26,33; https://susproc.jrc.ec.europa.eu/product-bureau/sites/default/files/2021-01/UM3_Indicator_1.2_v1.1_37pp.pdf | Building construction/use/maintenance/replacement/end-of-life decomposition and foreground/background data distinction; primary GWP focus; no adopted default 50-year asset life and no automatic applicability to site-only infrastructure |
