---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-textiles-clothing-and-footwear
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Leasing or rental services concerning textiles, clothing and footwear

## 1. Scope and Applicability

This PCR covers cross-brand operational rental without operator of textiles, clothing, footwear and related accessories. Stratify by function, size/fit, material, condition, cleaning acceptance and event duration; formal wear, costumes, jewellery, hats, wigs and footwear remain visible. Asset cards are specific collectable candidates, not a cotton-garment category limit. Include cleaning and repair when embodied in rental provision; separately sold cleaning and uniform supply are not this reference output.

The conservation ledgers and collection rules below are author-proposed methodology requiring measurements, applicability and scientific review. Historical literature supports bounded classification and process logic, not universal lifespan, cleaning recipe, annual rentals or improvement rates. Actual footwear/nontextile accessory cleaning/disinfection, supplier data and final routes without site evidence remain explicit gaps; candidate cards are not empirical findings.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-textiles-clothing-and-footwear |
| classification_refs | CPC 3.0:73260 |
| covered_products | Cross-brand operational rental of textiles, clothing, formal wear, costumes, footwear and related jewellery, hats and wigs |
| excluded_products | Household linen rental73250; uniform supply with scheduled cleaning97130; standalone laundry/dry cleaning; sales, finance leasing and performance services |
| representative_product | One completed rental event for one declared functional stratum, size/fit, condition and duration D, for one item or footwear pair; no default material/life |
| production_route | Original asset manufacture/acquisition → operation/stock/fitting → delivery/use/return → actual cleaning/repair → re-rental or retirement → evidenced treatment |
| market_state | Wearable/usable articles under lessor ownership or operational responsibility; explicit event and cleaning state |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide rental use of one item or footwear pair of declared function, size/fit, condition and cleaning acceptance |
| How much | 1 completed qualified item-rental event; one footwear pair is one explicitly complete asset |
| How well | Contract-accepted function/fit/condition/cleanliness; no comparison of functionally unequal articles; failed and replacement responsibility retained |
| How long or cycle | Declare actual event start/end and D hours/days; D is a qualifier, not a hidden multiplier; no default duration or asset life |
| reference_flow_link | rental_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Qualified textile, clothing or footwear rental event |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | functional stratum; item/pair and set composition; material/BOM; size/fit; condition and cleaning acceptance; D start/end; ownership/operational responsibility; Q interval; cleaning/repair/transport/treatment boundary; asset/phase history and future capacity; observed/scenario horizon |

Required qualifiers must be declared in each concrete package. Count property/unit group are verified, but the service-flow UUID is unresolved; count support cannot establish service identity or arbitrary event equivalence. Sets require item-level ledgers and a declared functional combination, never an unexplained collapse of many items into one.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_service | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q is completed qualified events for one stratum and D; only measured batch/item records bridge cleaning quantities; kg or days cannot universally convert to events. |
| m_energy | operation_electricity; clean_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 1 kWh=3.6 MJ; convert attributed meter totals; property name does not establish provider, voltage or generation mix. |
| m_native | all inventory rows | row-specific native property | row native unit | Retain native B and supplier R unit/state; kg, m3, Item(s), tkm, vehicle-km and passenger-km are not interchangeable; concentration/density/enthalpy/mass conversions need measured applicable bases. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Original asset manufacture/materials and supplier original reference, with inherited-stock posted/remaining burden receipts |
| starting_condition_role | Upstream interface and historical conservation entry, not burden-free clean handover |
| product_classification_scope | CPC 3.0:73260 |
| recursive_input_rule | Stop same-category native service recursion at explicit R and V stage coverage; no repeated expansion of its contained assets/energy |
| upstream_dataset_requirement | Match function, material/components, technology, geography, time and native reference/stages; missing/incompatible data remain unresolved |
| disclosure | Report strata, contractual responsibility, asset/phase history, actual cleaning/repair/travel, treatment state, observed/future scenarios, gaps and uncertainty |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_scope | All rental strata | Include cross-brand operational leasing/rental without operator of textiles, clothing, formal wear, theatrical costumes, footwear and related jewellery, hats and wigs. Household linen belongs to 73250; uniform supply with regular scheduled cleaning belongs to 97130; standalone laundry/dry cleaning is a separate product. Pure finance, ownership sales and admission/performance services are outside this rental output. Duration never determines CPC membership. | unsd-cpc3-2025 |
| b_full_life | Lifecycle interfaces | Include original manufacture with fibre/material/component/assembly and incoming distribution, attributed stock/storage/fitting, actual cleaning/drying/pressing and repeats, repairs, distribution and service-caused collection travel, loss and retirement, plus actual or separately labelled prospective treatment. Bought complete assets use compatible upstream datasets; do not also add their contained fibre or factory energy. Footwear leather allocation, adhesive VOC and mixed-material fate remain explicit upstream sensitivity/gaps. Infrastructure and supporting equipment need evidence-backed native contributions or quantified/disclosed scope gaps. | jrc-textiles-2017, jrc-footwear-2015 |
| b_routes | Conditional routes and category coverage | Inventory cards are atomic examples, not category limits or a universal recipe. Instantiate every actual material, chemical, fuel, refrigerant, coating, accessory component, elementary species and waste independently. Wet, solvent and footwear/accessory routes are selected only from actual material-compatible operator/technology/SDS evidence. Additional boilers or combustion require each specific fuel and species-specific exhaust basis; no inferred CO2-equivalent exchange. Unknown chemistry, cleaning/disinfection efficacy or receiving route is a gap, never zero or default landfill. | jrc-textiles-2017, jrc-footwear-2015, epa-ap42-dryclean |
| b_supplier | Recursive same-category and supplier input | Purchased equivalent rental or cleaning is a native service input with its own explicit reference R and verified V stage coverage; stop recursion at that supplier boundary and omit the contained asset/energy/treatment from foreground expansion. Inspect complementary omitted stages explicitly. A count property identifies a countable basis, not the rental product. |  |
| b_horizon | Observation and prospective obligations | Report observed and prospective results separately. Future repair/retirement/treatment scenarios retain native quantity/reference, original beneficiaries, assumption date and uncertainty. A period observation without future obligations cannot be called a complete prospective lifecycle. Later actual data replace the same scoped scenario or post a versioned difference once; they never silently add a second burden. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_assets | Original rental assets and supporting equipment | required | Owned/attributed assets; exact material/configuration cards instantiated as applicable | foreground attribution and supplier interface | lifetime native asset contribution; all beneficiaries |
| p_operation | Qualified rental operation | required | Every reported rental stratum | foreground attribution and supplier interface | Q completed qualified item-rental events |
| p_clean | Actual article cleaning and turnaround | conditional | Observed wet, dry or footwear/accessory process and repeats | foreground attribution and supplier interface | actual batches mapped to generating events |
| p_repair | Actual repair and restoration | conditional | Observed repair/replacement of one specific component | foreground attribution and supplier interface | actual repair orders attributed to beneficiaries |
| p_transport | Distribution, packaging and collection travel | conditional | Observed service-attributable travel and packaging | foreground attribution and supplier interface | consignments and actual trips linked to Q |
| p_end | Retirement and verified treatment completion | required | Waste ledger always required; actual treatment only on completion evidence | foreground attribution and supplier interface | original generating cohorts Q_g or independent lifetime obligation |

All cards declare a final per-reference-flow basis, while collection preserves native totals, allocation duties and supplier reference; expand under section8 and normalize only once. An absent process needs occurrence/absence evidence; unknown is not not_applicable. Other actual articles/materials/technologies must be extended as their own atomic cards and owning protocols.

### Process: Original rental assets and supporting equipment (`p_assets`)

#### Inputs

##### Product flows

###### Cotton woven formal dress (`asset_cotton_dress`)

Mandatory quantity derivation: Native B_asset from asset_phase; expand_native then normalize_once, retaining native B_asset/Q per reference flow; original N0 is acquired items, not service event count.

Original collection and normalization context: per reference flow


Only if this exact material/configuration is used. One precisely declared complete dress is one counted asset; sets require item-level composition and cannot silently collapse into one. No textile percentage threshold or material substitution.

- Selected flow: Cotton woven formal dress
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `jrc-textiles-2017`

###### Polyester knitted theatrical costume (`asset_polyester_costume`)

Mandatory quantity derivation: Native B_asset from asset_phase; expand_native then normalize_once, retaining native B_asset/Q per reference flow; original N0 is acquired items, not service event count.

Original collection and normalization context: per reference flow


Only if this exact material/configuration is used. One precisely declared complete costume article is one counted asset; sets require item-level composition and cannot silently collapse into one. No textile percentage threshold or material substitution.

- Selected flow: Polyester knitted theatrical costume
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `jrc-textiles-2017`

###### Leather-upper footwear pair with rubber outsoles (`asset_leather_shoes`)

Mandatory quantity derivation: Native B_asset from asset_phase; expand_native then normalize_once, retaining native B_asset/Q per reference flow; original N0 is acquired items, not service event count.

Original collection and normalization context: per reference flow


Only if this exact material/configuration is used. One matched footwear pair, with both shoes explicitly declared, is one counted asset; other sets require item-level composition and cannot silently collapse into one. No textile percentage threshold or material substitution.

- Selected flow: Leather-upper footwear pair with rubber outsoles
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `jrc-footwear-2015`

###### Brass costume necklace (`asset_brass_necklace`)

Mandatory quantity derivation: Native B_asset from asset_phase; expand_native then normalize_once, retaining native B_asset/Q per reference flow; original N0 is acquired items, not service event count.

Original collection and normalization context: per reference flow


Only if this exact material/configuration is used. One precisely declared complete necklace is one counted asset; sets require item-level composition and cannot silently collapse into one. No textile percentage threshold or material substitution.

- Selected flow: Brass costume necklace
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`

###### Acrylic-fibre wig (`asset_acrylic_wig`)

Mandatory quantity derivation: Native B_asset from asset_phase; expand_native then normalize_once, retaining native B_asset/Q per reference flow; original N0 is acquired items, not service event count.

Original collection and normalization context: per reference flow


Only if this exact material/configuration is used. One precisely declared complete wig is one counted asset; sets require item-level composition and cannot silently collapse into one. No textile percentage threshold or material substitution.

- Selected flow: Acrylic-fibre wig
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`

###### Wool felt hat (`asset_wool_hat`)

Mandatory quantity derivation: Native B_asset from asset_phase; expand_native then normalize_once, retaining native B_asset/Q per reference flow; original N0 is acquired items, not service event count.

Original collection and normalization context: per reference flow


Only if this exact material/configuration is used. One precisely declared complete hat is one counted asset; sets require item-level composition and cannot silently collapse into one. No textile percentage threshold or material substitution.

- Selected flow: Wool felt hat
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`

###### Industrial electric wet-laundry washer (`asset_washer`)

Mandatory quantity derivation: Native B_asset from asset_phase for actual washer inventory; expand_native then normalize_once, retaining native B_asset/Q per reference flow.

Original collection and normalization context: per reference flow


Only owned or independently burden-attributed equipment; rental garment and equipment capacities are separate.

- Selected flow: Industrial electric wet-laundry washer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `jrc-textiles-2017`

#### Outputs

### Process: Qualified rental operation (`p_operation`)

#### Inputs

##### Product flows

###### Alternating current (`operation_electricity`)

Mandatory quantity derivation: Attributed metered kWh * 3.6; use pool_share then normalize_once.

Original collection and normalization context: per reference flow


Store, booking, fitting and responsible storage electricity; separate from cleaning submeter to avoid overlap.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operation`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_operation_electricity)
  - Upper: max(H_operation_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for operation_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Qualified textile, clothing or footwear rental event (`rental_service`)

Mandatory quantity derivation: 1 Item(s) per reference flow; Q completed qualified item-rental events in the observed interval.

Original collection and normalization context: per reference flow


One declared stratum and event duration D; no cross-stratum pooling or set counted as one unspecified item.

- Selected flow: Qualified textile, clothing or footwear rental event
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operation`
- Sources: `unsd-cpc3-2025`, `ghg-product-2011`

### Process: Actual article cleaning and turnaround (`p_clean`)

#### Inputs

##### Product flows

###### Alternating current (`clean_electricity`)

Mandatory quantity derivation: Attributed batch electricity kWh * 3.6; cleaning_bridge then normalize_once.

Original collection and normalization context: per reference flow


Actual washing, drying, pressing, solvent recovery or accessory/footwear device; include failed and repeat batches.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_clean`
- Sources: `jrc-textiles-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_clean_electricity)
  - Upper: max(H_clean_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for clean_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tap water (`clean_water`)

Mandatory quantity derivation: Metered attributable water volume; cleaning_bridge then normalize_once.

Original collection and normalization context: per reference flow


Actual wet cleaning or solvent-process cooling where consumed; do not assume wet cleaning fits every article.

- Selected flow: Tap water
- Flow property / unit: Volume / m3
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_clean`
- Sources: `jrc-textiles-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_clean_water)
  - Upper: max(H_clean_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for clean_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased saturated steam (`clean_steam`)

Mandatory quantity derivation: Supplier meter enthalpy net of returned condensate with measured state basis; cleaning_bridge then normalize_once.

Original collection and normalization context: per reference flow


Actual purchased steam only; boiler fuel/stack emissions are not also counted in this foreground scope.

- Selected flow: Purchased saturated steam
- Flow property / unit: Energy / MJ
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_clean`
- Sources: `jrc-textiles-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_clean_steam)
  - Upper: max(H_clean_steam)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for clean_steam
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sodium carbonate (`clean_sodium_carbonate`)

Mandatory quantity derivation: Measured net fresh chemical consumed, with concentration and stock reconciliation under consumable_stock; cleaning_bridge then normalize_once.

Original collection and normalization context: per reference flow


Only if formulation/SDS and batch dosing identify this chemical; it is a candidate ingredient, not a mandated recipe.

- Selected flow: Sodium carbonate
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_clean`

###### Sodium linear alkylbenzene sulfonate (`clean_surfactant`)

Mandatory quantity derivation: Measured net fresh chemical consumed, with concentration and stock reconciliation under consumable_stock; cleaning_bridge then normalize_once.

Original collection and normalization context: per reference flow


Only if formulation/SDS and batch dosing identify this chemical; it is a candidate ingredient, not a mandated recipe.

- Selected flow: Sodium linear alkylbenzene sulfonate
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_clean`

###### Tetrachloroethylene (`clean_pce`)

Mandatory quantity derivation: Measured net fresh chemical consumed, with concentration and stock reconciliation under consumable_stock; cleaning_bridge then normalize_once.

Original collection and normalization context: per reference flow


Only an operator-confirmed PCE dry-cleaning route with actual equipment and solvent ledger. Historical EPA diagram does not prove current adoption or legal permissibility.

- Selected flow: Tetrachloroethylene
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_clean`
- Sources: `epa-ap42-dryclean`

###### Ethanol (`clean_ethanol`)

Mandatory quantity derivation: Measured net fresh chemical consumed, with concentration and stock reconciliation under consumable_stock; cleaning_bridge then normalize_once.

Original collection and normalization context: per reference flow


Only if the actual footwear/accessory protocol and SDS prove ethanol use; no disinfection efficacy or universal recipe is asserted.

- Selected flow: Ethanol
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_clean`

#### Outputs

##### Waste flows

###### Spent aqueous laundry bath (`wet_effluent`)

Mandatory quantity derivation: Measured generation volume and separate contaminant assay; waste_link retains generating Q_g.

Original collection and normalization context: per reference flow


Actual aqueous discharge; identify sewer/on-site collector and transferred mass; treatment is a separate completion ledger.

- Selected flow: Spent aqueous laundry bath
- Flow property / unit: Volume / m3
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_clean`
- Sources: `jrc-textiles-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wet_effluent)
  - Upper: max(H_wet_effluent)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for wet_effluent
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tetrachloroethylene-containing distillation residue (`pce_residue`)

Mandatory quantity derivation: Weighed generated residue with PCE mass fraction, stock and dispatch quantities; waste_link.

Original collection and normalization context: per reference flow


Only actual solvent distillation route; do not infer incineration from the residue name.

- Selected flow: Tetrachloroethylene-containing distillation residue
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_clean`
- Sources: `epa-ap42-dryclean`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pce_residue)
  - Upper: max(H_pce_residue)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pce_residue
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent tetrachloroethylene solvent cartridge filter (`pce_filter`)

Mandatory quantity derivation: Weighed spent filter including retained solvent; identify dry filter mass separately; waste_link.

Original collection and normalization context: per reference flow


Only actual cartridge filter replacement, separate from distillation residue.

- Selected flow: Spent tetrachloroethylene solvent cartridge filter
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_clean`
- Sources: `epa-ap42-dryclean`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pce_filter)
  - Upper: max(H_pce_filter)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pce_filter
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Tetrachloroethylene, air (`pce_air`)

Mandatory quantity derivation: Species-specific measured exhaust/fugitive PCE mass or verified solvent balance under solvent_balance; never a CO2 factor.

Original collection and normalization context: per reference flow


Only actual PCE emissions; unresolved solvent deficit is an explicit gap, not automatically all air.

- Selected flow: Tetrachloroethylene, air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_clean`
- Sources: `epa-ap42-dryclean`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pce_air)
  - Upper: max(H_pce_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pce_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Actual repair and restoration (`p_repair`)

#### Inputs

##### Product flows

###### Polyester sewing thread (`repair_thread`)

Mandatory quantity derivation: Actual measured net consumption under consumable_stock, attributed repair work then normalize_once.

Original collection and normalization context: per reference flow


Only actual matching repair and SDS/component identity; different metals, hair fibres, adhesives and coatings need additional specific cards.

- Selected flow: Polyester sewing thread
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_repair`
- Sources: `jrc-textiles-2017`

###### Vulcanised rubber footwear outsole (`repair_outsole`)

Mandatory quantity derivation: Actual measured net consumption under consumable_stock, attributed repair work then normalize_once.

Original collection and normalization context: per reference flow


Only actual matching repair and SDS/component identity; different metals, hair fibres, adhesives and coatings need additional specific cards.

- Selected flow: Vulcanised rubber footwear outsole
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_repair`
- Sources: `jrc-footwear-2015`

###### Water-based polyurethane footwear adhesive (`repair_adhesive`)

Mandatory quantity derivation: Actual measured net consumption under consumable_stock, attributed repair work then normalize_once.

Original collection and normalization context: per reference flow


Only actual matching repair and SDS/component identity; different metals, hair fibres, adhesives and coatings need additional specific cards.

- Selected flow: Water-based polyurethane footwear adhesive
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_repair`
- Sources: `jrc-footwear-2015`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repair_adhesive)
  - Upper: max(H_repair_adhesive)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for repair_adhesive
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

### Process: Distribution, packaging and collection travel (`p_transport`)

#### Inputs

##### Product flows

###### Road freight transport service (`road_freight`)

Mandatory quantity derivation: Loaded packed consignment tonnes * actual loaded-leg km only; transport_bridge verifies supplier coverage and allocates native tonne-km before expand_native and normalize_once.

Original collection and normalization context: per reference flow


Actual loaded pickup/delivery/return consignments only. Use a supplier tonne-km reference with verified load-factor and empty-running coverage. If that coverage includes empty/reverse operation, no additional empty-running row is permitted for the same scope. Missing coverage remains a gap; vehicle-km cannot be added to tonne-km.

- Selected flow: Road freight transport service
- Flow property / unit: Goods transport / tkm
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`

###### Empty road freight vehicle operation service (`empty_vehicle_operation`)

Mandatory quantity derivation: Under transport_bridge, B_ev=e_ev*s_target in vehicle-km from actual empty-leg distance and complete causal job shares; expand B_ev/R_ev*V_ev, then normalize_once by matched Q. Never add B_ev to tonne-km.

Original collection and normalization context: per reference flow


Only a separately evidenced empty leg excluded from every selected supplier tonne-km dataset and other actual fleet inventory. Match the actual vehicle class, powertrain, region and operating state to a native vehicle-km reference R_ev and environmental exchange vector V_ev. If that match or supplier boundary is unknown, keep the gap; do not assume an empty leg has zero burden because its cargo mass is zero.

- Selected flow: Empty road freight vehicle operation service
- Flow property / unit: Vehicle travel distance / vehicle-km
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`

###### Passenger car transport service (`customer_travel`)

Mandatory quantity derivation: Observed attributable passenger-km; explicit trip purpose and share; normalize_once.

Original collection and normalization context: per reference flow


Only service-attributable collection/return travel included by declared study boundary; unknown mode/distance is a gap.

- Selected flow: Passenger car transport service
- Flow property / unit: Passenger transport / passenger-km
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`

###### Low-density polyethylene garment cover (`pack_cover`)

Mandatory quantity derivation: Measured consumed/lost material from consumable_stock; reusable lots instead use asset_phase with original kg and their own capacity.

Original collection and normalization context: per reference flow


Only actual material; reusable acquisition share and irreversible consumption of the same lot must never overlap.

- Selected flow: Low-density polyethylene garment cover
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`

###### Corrugated cardboard shipping box (`pack_box`)

Mandatory quantity derivation: Measured consumed/lost material from consumable_stock; reusable lots instead use asset_phase with original kg and their own capacity.

Original collection and normalization context: per reference flow


Only actual material; reusable acquisition share and irreversible consumption of the same lot must never overlap.

- Selected flow: Corrugated cardboard shipping box
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`

#### Outputs

### Process: Retirement and verified treatment completion (`p_end`)

#### Inputs

##### Product flows

###### Municipal wastewater treatment service (`aqueous_treatment`)

Mandatory quantity derivation: Actually completed matched wastewater volume under treatment_completion, then divide by original generating Q_g; pending volume stays separate.

Original collection and normalization context: per reference flow


Only confirmed municipal receipt and completed treatment with compatible supplier coverage; not a default for all effluent.

- Selected flow: Municipal wastewater treatment service
- Flow property / unit: Volume / m3
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_end`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_aqueous_treatment)
  - Upper: max(H_aqueous_treatment)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for aqueous_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hazardous-waste incineration service for tetrachloroethylene distillation residue (`pce_incineration`)

Mandatory quantity derivation: Actually completed residue mass under treatment_completion with original Q_g; no lifetime share of current operating treatment.

Original collection and normalization context: per reference flow


Only operator manifest, chemistry and completion prove this exact permitted technology; recovery/other technology needs a different atomic card.

- Selected flow: Hazardous-waste incineration service for tetrachloroethylene distillation residue
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_end`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pce_incineration)
  - Upper: max(H_pce_incineration)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pce_incineration
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Discarded cotton woven formal dress (`retired_cotton_dress`)

Mandatory quantity derivation: Measured actual retired mass associated with original asset history; waste_link; treatment and manufacture residual remain disjoint.

Original collection and normalization context: per reference flow


Only actual irreversible retirement; resale/reuse transfer is a product-state transfer with burden receipt, not automatically waste or credit.

- Selected flow: Discarded cotton woven formal dress
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_end`
- Sources: `jrc-textiles-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_cotton_dress)
  - Upper: max(H_retired_cotton_dress)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_cotton_dress
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded polyester knitted theatrical costume (`retired_polyester_costume`)

Mandatory quantity derivation: Measured actual retired mass associated with original asset history; waste_link; treatment and manufacture residual remain disjoint.

Original collection and normalization context: per reference flow


Only actual irreversible retirement; resale/reuse transfer is a product-state transfer with burden receipt, not automatically waste or credit.

- Selected flow: Discarded polyester knitted theatrical costume
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_end`
- Sources: `jrc-textiles-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_polyester_costume)
  - Upper: max(H_retired_polyester_costume)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_polyester_costume
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded leather-upper footwear pair with rubber outsoles (`retired_leather_shoes`)

Mandatory quantity derivation: Measured actual retired mass associated with original asset history; waste_link; treatment and manufacture residual remain disjoint.

Original collection and normalization context: per reference flow


Only actual irreversible retirement; resale/reuse transfer is a product-state transfer with burden receipt, not automatically waste or credit.

- Selected flow: Discarded leather-upper footwear pair with rubber outsoles
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_end`
- Sources: `jrc-footwear-2015`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_leather_shoes)
  - Upper: max(H_retired_leather_shoes)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_leather_shoes
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded brass costume necklace (`retired_brass_necklace`)

Mandatory quantity derivation: Measured actual retired mass associated with original asset history; waste_link; treatment and manufacture residual remain disjoint.

Original collection and normalization context: per reference flow


Only actual irreversible retirement; resale/reuse transfer is a product-state transfer with burden receipt, not automatically waste or credit.

- Selected flow: Discarded brass costume necklace
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_end`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_brass_necklace)
  - Upper: max(H_retired_brass_necklace)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_brass_necklace
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded acrylic-fibre wig (`retired_acrylic_wig`)

Mandatory quantity derivation: Measured actual retired mass associated with original asset history; waste_link; treatment and manufacture residual remain disjoint.

Original collection and normalization context: per reference flow


Only actual irreversible retirement; resale/reuse transfer is a product-state transfer with burden receipt, not automatically waste or credit.

- Selected flow: Discarded acrylic-fibre wig
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_end`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_acrylic_wig)
  - Upper: max(H_retired_acrylic_wig)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_acrylic_wig
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded wool felt hat (`retired_wool_hat`)

Mandatory quantity derivation: Measured actual retired mass associated with original asset history; waste_link; treatment and manufacture residual remain disjoint.

Original collection and normalization context: per reference flow


Only actual irreversible retirement; resale/reuse transfer is a product-state transfer with burden receipt, not automatically waste or credit.

- Selected flow: Discarded wool felt hat
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_end`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_wool_hat)
  - Upper: max(H_retired_wool_hat)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_wool_hat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

The conservation detail below is an author-proposed foreground ledger. The GHG source supports subdivision and justified allocation principles; it does not prescribe these phase formulas.

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_subdivide | Shared native pools | Prefer direct asset/order/meter subdivision. For an unavoidable positive native pool T, assign B=T*d_target/sum(d_all) with complete finite nonnegative compatible duties and a positive denominator including other customers, failed work and idle responsibility. Already attributed B is not shared again. A zero pool bypasses division; unknown positive capacity is unresolved. Rent or garment price is not an automatic allocator. | ghg-product-2011 |
| a_asset | Every reusable asset and material lot | Keep original native acquisition N0 and supplier reference R>0. At a phase opening freeze remaining fraction f in[0,1] and justified remaining duty capacity C>0; phase duties partition C across all beneficiary strata and idle/failed responsibility. Allocate B=N0*f*d/C before expansion. After phase postings, remaining native obligation is N0*f-sum(B_phase); next phase freezes only that remainder and newly justified C. Earlier postings stay posted; changing lifetime cannot regenerate N0. At retirement reconcile all original N0 with historical, current and residual responsibility; assign residual through justified responsible beneficiaries or retain an explicit unresolved liability, never divide it by zero current output or delete it. |  |
| a_consumables | Consumed or lost existing stock | Fresh consumption uses opening+fresh receipts+unused transfers in-closing-returned-unused transfers out, with measured process loss included and no overlapping reusable asset share. For inherited previously posted stock, distinguish native physical withdrawal from unposted carried vector: do not purchase/manufacture it again. Record prior posted portion, carried native/vector basis and irreversible unused loss separately; the lost unused carried burden is posted to responsible beneficiaries or unresolved, not discarded. Internal solvent recovery is recirculation, not fresh purchase or avoided-production credit. Apply consumable_stock by lot. Keep intact transfers separate from receipts, returns, use and loss. Cancel internal movements and pass posting history and remaining manufacturing burden to the recipient once. |  |
| a_treatment | Operational waste and independent durable obligation | Generation, storage, dispatch, receipt and completion are different states. Operational treatment belongs to original generating cohorts Q_g, including earlier stored waste, and is not allocated over an asset lifetime merely because a treatment service exists. Only an independently evidenced lifetime obligation has original native L0/reference R_o and its own remaining fraction/capacity/history under obligation_phase, with all lifetime beneficiaries; do not divide the whole retirement quantity by final-period Q. Actual completion replaces a matched scenario once, or posts an auditable beneficiary-preserving versioned delta. |  |
| a_vector | Native versus expanded quantities | Apply shares to native quantities in their own units. For a compatible supplier reference R, expand only as B/R*V. V is the expanded environmental exchange vector per R, not a native mass/asset count and not an impact score; do not apply asset shares to V again or add supplier-contained elementary exchanges twice. Sum disjoint attributed vectors and normalize once by matching Q. Co-product/recycling methods require explicit scope and sensitivity; return, repair, resale or a waste dispatch never automatically grants avoided production. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_assets | p_assets | native asset contributions | asset inventory and burden ledger | asset_id; configuration/material/component; supplier original reference R and native unit; N0; original capacity; phase opening residual fraction f and capacity C; phase duties d of all beneficiaries; prior and phase postings; remaining obligation; equipment dimensions; reference vector V stage coverage | Count accepted assets or weigh material lots with calibrated records; link invoice/BOM to supplier dataset; independently justify remaining qualified event capacity from tracked condition, repair and service history. Buildings, washer/dryer/dry-cleaning plant and retail infrastructure need separate native inventories and capacities, never a nominal machine mass. Mandatory derivation and reconciliation before delivery: asset_phase allocates native B; expand_native then normalize_once; no repeat manufacture Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); kg; event-equivalent duty | acquisition, every phase revision and retirement | full asset history and remaining horizon | all keepers, sites and beneficiary strata | per reference flow | inventory, prior allocation receipts, capacities, phase signatures, supplier R/V boundary |
| cp_operation | p_operation | reference output and operation electricity | completed contract, acceptance and meter ledger | stratum; item/pair identity; size/fit; materials; condition and cleaning acceptance; D event start/end; Q; cancelled/failed/replaced/idle records; electricity meter kWh; all site service duties | Reconcile signed handover/return and acceptance to bookings and stock, count only completed functional events; meter operation separately from cleaning; retain failed fitting and idle responsibility. Mandatory derivation and reconciliation before delivery: Q within one stratum and D; pool_share on complete native meter pool; 3.6 MJ/kWh; normalize_once Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); h for declared D; kWh | each event and meter interval | one declared representative observation interval plus linked history | rental sites and responsible customers | per reference flow | contracts, condition/fit acceptance, meter calibration and Q reconciliation |
| cp_clean | p_clean | each named utility, chemical, waste and PCE emission | batch, SDS, solvent and discharge ledger | batch_id; process technology; article_ids and original events Q_g; dry textile kg and weighed state; kWh; water m3; steam MJ/state/condensate; chemical_id/SDS/concentration; opening/in/out/closing stock kg; internal solvent recovery kg; PCE in exhaust, wastewater, filters, residues and retained articles; emission compartment; waste generation/storage/dispatch; repeat and failed batches Stock boundary, lot, unused transfers in and out with quantity, date, counterparty and matching ID, return classification and manufacturing posting history. | Use batch/process-line submeter, calibrated scales and actual operator/SDS route records; chemical balance includes retained stock and losses. Validate species-specific air mass by sampling or closure with uncertainty. Footwear/jewellery/wig methods require actual material-compatible operator evidence; no assumed treatment efficacy. Mandatory derivation and reconciliation before delivery: consumable_stock, cleaning_bridge, solvent_balance and waste_link; normalize_once only after allocation Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; m3; MJ; kWh; event mapping | every batch and stock period | all batches serving observed events, including later completions and prior carry | own and contracted cleaning lines | per reference flow | SDS/batch tickets, submeter, scale uncertainty, lab assay, supplier boundary and original Q_g |
| cp_repair | p_repair | thread, outsole and adhesive; additional actual materials | repair order and component stock | asset_id; work_order; component/material/SDS; before/after condition; kg fresh, recovered, applied, lost and retained; utilities; affected beneficiaries; supplier coverage Stock boundary, lot, unused transfers in and out with quantity, date, counterparty and matching ID, return classification and manufacturing posting history. | Weigh actual applied and lost material with issue/return records; inspect repair outcome and added future capacity independently; record actual energy as separate cards when not already in meters. Mandatory derivation and reconciliation before delivery: direct order or pool_share; consumable_stock; normalize_once; prospectively revised asset capacity conserves remaining burden Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; measured repair duty | each repair | all repairs serving selected and other beneficiaries | own/contract workshops | per reference flow | repair tickets, SDS, weighing and before/after inspection |
| cp_transport | p_transport | freight, passenger travel, cover and box | trip, consignment and packaging stock | consignment and leg_id; asset/event link and matched Q; loaded packed tonnes and loaded-leg km; separately measured empty-leg e_ev in vehicle-km; actual vehicle class/powertrain; supplier R_tkm/V_tkm and exact empty/load-factor coverage; R_ev/V_ev native reference and coverage; causal linked jobs, failed/idle responsibility and shares; alternative expanded actual empty-leg inventory and its unit/stage coverage; mode; occupancy; trip purpose; all cargo; packaging material kg; opening stock and previous postings; reusable remaining capacity Stock boundary, lot, unused transfers in and out with quantity, date, counterparty and matching ID, return classification and manufacturing posting history. | Weigh each loaded consignment and log every loaded/empty leg. Inspect supplier tonne-km reference and its actual empty-return/load-factor boundary before selecting disjoint empty scope. For separately modelled empty legs, measure vehicle-km and prove the dispatch/return linkage to all causal jobs, including failed/cancelled or responsible idle jobs; justify same-unit duty weights by route/dispatch evidence. Survey customer mode/distance with purpose attribution; weigh packaging issue/return/loss. No default distance, occupancy or empty-leg share. Mandatory derivation and reconciliation before delivery: transport_bridge; consumable_stock or asset_phase for disjoint reusable lots; normalize_once Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | tkm; vehicle-km; passenger-km; kg | each trip and issue/return | observed delivery/return interval and inherited stock history | all carriers, customers and shared consignments | per reference flow | weighbridge, carrier route/factor scope, surveys and stock reconciliation |
| cp_end | p_end | each retired item and actual treatment service | generation-to-completion waste ledger and original obligation receipts | waste_id; atomic chemistry/material; asset/batch/generating cohort Q_g; kg or m3 generated, opening/closing stored, dispatch, receipt and completion; operator/technology/date; supplier reference R_t and vector V_t; scenario_id; prior postings; any independent original lifetime obligation L0 and phase history/capacity | Weigh retired material and retain chain-of-custody receipts plus actual operator completion; test route compatibility with contamination/mixed materials. Missing completion remains pending or explicitly modelled scenario. Track original cohort through delayed handling. Mandatory derivation and reconciliation before delivery: waste_link and treatment_completion; original Q_g; independent durable obligation uses obligation_phase; actual replaces scenario once Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; m3; native treatment unit | each generation, transfer and completion plus reconciliation | original generating periods through final completion | all stores, collectors and final operators | per reference flow | assays, weights, dispatch/receipt/completion dates, operator technology evidence and original beneficiary ledger |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| pool_share | shared native rows | B=T*d_target/sum(d_all); only after subdivision; complete compatible duties including idle/failed responsibility; directly attributed rows bypass sharing. | T; d_target; d_all; owning protocol | B | ghg-product-2011 |
| asset_phase | asset rows and disjoint reusable kg lots | B_asset=N0*f*d/C; N0 and R retain original native unit; C is phase opening remaining capacity, d is matching beneficiary duty; remaining=N0*f-sum(B_phase). Phase revision conserves this remainder, never resets acquisition or subtracts pre-phase postings again. | N0; f; C; d; R; cp_assets | native B_asset |  |
| consumable_stock | chemical, repair and packaging rows | New-stock native use=opening+fresh receipts+unused transfers in-closing-returned-unused transfers out; allocate actual applied plus irreversible loss, not gross circulated solvent. Inherited stock carries separate posted and unposted-vector portions: recognize the unposted used/lost portion once, never fresh manufacture again. Reconcile opening+fresh receipts+unused transfers in=closing+unused transfers out+applied+irreversible loss+returns at the same concentration/state.For the same lot, material state and period, classify receipts, returns and intact transfers exclusively. An intact transfer is neither use nor loss. Pass the quantity, posting history and remaining manufacturing burden to the recipient. Cancel transfers internal to the stock boundary. | stock and concentration records; cp_clean; cp_repair; cp_transport | native use and carried attributed vector separately |  |
| cleaning_bridge | all p_clean inputs and outputs | Allocate native batch totals to actual garment/footwear/accessory events by measured process-responsive duty before expansion. Dry textile kg, shoe pair count, time and event count are separate measures; any bridge requires actual batch-to-item-to-event records with state/quality and all repeated/failed work. For a stratum homogeneous measured mass may support a within-batch share, not a universal kg-to-event conversion. | batch totals; actual article/event duty; cp_clean; Q_g | attributed native batch quantities | jrc-textiles-2017 |
| solvent_balance | clean_pce, pce_residue, pce_filter, pce_air | PCE opening+fresh input=closing+PCE retained/transferred in articles+PCE in wastewater+PCE in residue+PCE in filters+PCE air+other identified exits. Internal recovery cancels within boundary. Retain uncertainty and unclosed deficit as unresolved; species/compartment measurements or independently validated model establish air mass. Historical emission factors and an all-input-evaporates assumption are not defaults. | species assay; stock kg; cp_clean | kg PCE by disjoint compartment | epa-ap42-dryclean |
| transport_bridge | road_freight; empty_vehicle_operation; customer_travel | Loaded freight B_tkm=sum(loaded packed tonnes*loaded-leg km); match supplier R_tkm and verified V_tkm load-factor/empty-return coverage. Supplier-contained empty operation is never added again. A disjoint evidenced empty leg instead uses e_ev actual vehicle-km and s_j=d_j/sum(d_all), where finite nonnegative same-unit duties are justified from dispatch/route causation and include every linked job plus failed/idle responsibility; For a positive finite e_ev, require sum(d_all)>0 and sum(s_j)=1; measured zero e_ev bypasses division, while unknown positive duty remains a gap. B_ev,j=e_ev*s_j stays vehicle-km and expands only as B_ev,j/R_ev*V_ev for a compatible empty-vehicle reference. Alternatively allocate a fully expanded actual empty-leg inventory by those shares without another supplier expansion; the two alternatives are mutually exclusive and each measured fuel/species needs a specific card. Keep loaded tonne-km, empty vehicle-km and passenger-km disjoint, link each attributed vector to its beneficiary event cohort and divide by its matched Q once. Never add duty or vehicle-km into tonne-km; missing causal linkage or supplier scope is a gap, not zero or a default share. | loaded_tonnes; loaded_km; e_ev; d_all; R_tkm; V_tkm; R_ev; V_ev; V_actual_empty; Q; cp_transport | disjoint native tkm, vehicle-km or passenger-km and attributed vectors |  |
| waste_link | all waste rows | Opening stored+generated=closing stored+dispatched+other evidenced exits; dispatch/receipt/completion have separate quantities and transit storage. Preserve waste_id, chemistry, original cohort Q_g and any carried prior vector; generation is not treatment completion. | generation; storage; transfer; receipts; cp_clean; cp_end | balanced waste ledger |  |
| treatment_completion | aqueous_treatment, pce_incineration and instantiated actual routes | For each original cohort, completed native B_t/R_t*V_t is attributed to its original Q_g; pending quantity is not actual. Replace the same scenario_id/scope/beneficiaries on completion by versioned restatement or delta (actual vector-prior scenario vector), retaining both receipts and never adding both full vectors. | native completion; R_t; V_t; Q_g; scenario_id; cp_end | actual or explicitly tagged prospective vector |  |
| obligation_phase | independently evidenced durable treatment obligation only | B_o=L0*f_o*d_o/C_o; preserve original native L0 and supplier R_o, original beneficiaries, prior/phase postings and remaining capacity; remainder=L0*f_o-sum(B_o_phase). No lifetime fraction is inferred from current treatment invoices; settlement follows treatment_completion and original allocated beneficiaries. | L0; f_o; d_o; C_o; R_o; cp_end | native durable obligation B_o |  |
| expand_native | all supplier-linked native inventory | V_attributed=B/R*V for finite R>0 in exactly compatible native unit and scope; if supplied as an already expanded carried vector use its attributed amount directly without a second native expansion. | B; supplier R; supplier V; boundary receipt | attributed environmental exchange vector |  |
| normalize_once | all inventory rows | v=V_attributed/Q for finite Q>0 completed qualified events of one stratum and D. Retain native B per reference flow as B/Q where needed for exchange audit; do not divide a vector already per event again. Delayed waste uses original Q_g, not current-period Q. | V_attributed; native B; Q or Q_g; owning protocol | per reference flow native exchange and vector separately |  |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Synthetic conservation example (not empirical values)

An interval of one functional stratum and D has Q=4 completed qualified events. One asset has native N0=2 Item(s), supplier R=2 Item(s) and environmental exchange vector V per R. Historical posting is0.5 items, so phase opening f=0.75; remaining capacity C=6 partitions target d=2, other beneficiaries d=3 and failed/idle d=1. Native shares are0.5,0.75,0.25 items, summing1.5; plus historical0.5 closes original2. Target expansion is0.5/2*V=0.25V; normalized once it is0.0625V/event. If only the target0.5 is first posted, remainder is1 item; a new phase C=4 with other3 and idle1 allocates0.75 and0.25, without again subtracting historical0.5 or resetting N0.

In the same interval, a native10kWh cleaning meter partitions target4kWh, other5kWh and failed1kWh, conserving10. Target4*3.6=14.4MJ, giving3.6MJ/event after Q, separate from the asset vector. Fresh chemical opening3kg+receipts2kg=closing1kg+applied3kg+irreversible loss1kg, so use is4kg; target2kg, other1.5kg and failed0.5kg close4, giving target0.5kg/event. A separate inherited unposted stock vector W has prior posted portions recorded separately;75% of the unused remainder is used and25% irreversibly lost, posted as0.75W and0.25W, closing W without adding new manufacture.

An original generating cohort Q_g=4 creates8m3 aqueous waste: opening0, dispatch6, closing stored2; receipt6, completion5, received-pending1, so5+1+2=8. Actual treatment reference R_t=10m3 with vector V_t gives actual5/10*V_t/4=0.125V_t/event to the original cohort; remaining3m3 is pending, not actual. If all8m3 had a prior scenario0.2V_t/event, version the completed5m3 scenario0.125V_t into actual0.125V_t and retain pending scenario0.075V_t; never add the full actual to the old full scenario.

Separately, an independently evidenced lifetime terminal obligation has native L0=10kg, R_o=5kg and vector V_o; historical posting4kg leaves f_o=0.6, C_o=6. Target/other/idle duties2/3/1 yield native2/3/1kg, closing6 plus historical4=10kg; target per event is(2/5*V_o)/4=0.1V_o. This independent obligation must not absorb current operational aqueous treatment.

Synthetic transport boundary example (not empirical values): two causal jobs carry1.2t and0.8t over the same loaded50km, giving60 and40tkm, total100tkm. The target job serves Q=4 matching rental events. If supplier R_tkm=10tkm and vector V_inc explicitly includes the relevant empty return, target contribution is60/10*V_inc/4=1.5V_inc/event; no separate empty row is added. In the mutually exclusive boundary where the loaded supplier vector V_exc per10tkm excludes that same actual empty leg, record its20vehicle-km separately. For this arithmetic illustration assume a retained dispatch record establishes complete dimensionless causal duties3 and1 for these two jobs and no additional failed/idle responsibility; actual studies must evidence all such jobs. Shares0.75+0.25=1 assign15+5=20vehicle-km. With matching R_ev=10vehicle-km and vector V_ev, target contribution is(60/10*V_exc+15/10*V_ev)/4=1.5V_exc+0.375V_ev per event. The other job has its own Q_other=2 matching events and retains40tkm and5vehicle-km, giving(40/10*V_exc+5/10*V_ev)/2=2V_exc+0.25V_ev per its event; the native totals remain100tkm and20vehicle-km separately, never120tkm. If the causal duties or reference coverage cannot be evidenced, these numbers cannot be used and the empty-leg contribution remains unresolved.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | all rows | Verify each UUID official object and support chain; list unresolved identities individually; supplier unit compatibility does not establish product semantics. | official objects, receipts and bilingual-name audit |
| dq_period | all protocols | Record actual geography, technology, representative interval, all beneficiaries and future assumptions; retain gap uncertainty without invented life or amount ranges. | meters, contracts, asset and batch history |
| dq_source | source-linked rules | Use sources only within read scope: JRC2017 historical GPP, JRC2015 footwear report with DRAFT watermark, EPA1981/1995 historical process. None establishes current law, footwear/accessory efficacy, default life or reduction percentage. | original page scopes and limited roles; actual operator evidence |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | Reference and functional equivalence | Require exact stratum, item/pair composition, size/fit, condition, material/cleaning acceptance and event duration D, unique service output link, finite Q>0 and reconciliation of cancellations, repeats, substitutions and partial failures. Never compare unequal shoes/jewellery/garments or silently convert annual availability into events. | ghg-product-2011 |
| v_atomic | Every actual exchange | Every card has one physical exchange, owner process, direction/type, native unit, protocol, occurrence evidence and verified UUID/support or an exact unresolved identity. Real extra routes require specific cards and full protocols; neither an example list nor blank UUID establishes completeness. |  |
| v_conserve | Allocation and stock | Verify original N0/R, phase opening f/C, historical versus phase postings and residual conservation; all beneficiary/idle/failed duties close. Check inherited stock prior postings, carried vector and irreversible unused loss. Test positive, zero-output and early retirement cases; missing capacity or residual responsibility remains unresolved. |  |
| v_chemistry | Cleaning, repair and emissions | Reconcile every chemical formulation and solvent compartment with uncertainty and material-compatible actual route; do not claim shoe/accessory cleaning/disinfection efficacy from JRC or EPA. Confirm separate supplier/process coverage, energy units and batch-event bridge. Every emitted species needs its own measured/model basis; missing refrigerant/combustion routes remain gaps. | epa-ap42-dryclean |
| v_treatment | Waste and treatment horizon | Reconcile generated/stored/dispatched/received/completed separately and preserve original Q_g. Verify actual operator chemistry/technology/completion; pending/scenario is visible. Independent lifetime obligations need L0/R and phase history; actual/scenario replacement must close original beneficiary totals without double posting. No generic recycling/landfill default or automatic credit. |  |
| v_limits | Evidence and release readiness | Disclose unresolved service identity, non-electricity flow/support identities, actual cleaning/treatment/infrastructure evidence and future-life uncertainty. Historical JRC procurement/proposal text and EPA process chapter are bounded decomposition evidence, not current law, universal lifespan, emission factors or environmental superiority. A mechanically successful projection/check does not approve methodology or translation. | jrc-textiles-2017, jrc-footwear-2015, epa-ap42-dryclean |
| verify_stock_transfers | consumable_stock | Match dispatch and receipt by lot before closing the ledger. Do not classify unexplained discrepancies as losses. | jrc-textiles-2017, jrc-footwear-2015, epa-ap42-dryclean |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground lifecycle package for a qualified operational rental stratum; observed and prospective separate |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Larger systems matching function/fit/quality/D and supplier native reference, preserving provenance and unresolved scope |
| excluded_use | Unsupported superiority comparisons of unequal articles/durations; methodology, translation or legal approval; zeroing unknown shoe/accessory routes; automatic circularity benefit |
| required_metadata | PCR ID; stratum/material/composition/condition; D and Q; asset/phase/supplier R and vectors; cleaning/repair; travel; original Q_g; treatment state and scenario version |
| required_quality_disclosure | Unresolved UUID/support, cleaning efficacy/material compatibility evidence, infrastructure/future capacity/final-route gaps, observed/modelled status and conservation error |
| update_trigger | Function, material, cleaning technology, supplier coverage, remaining phase capacity, loss/retirement or treatment completion changes; new evidence replacing scenarios |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD, CPC Version3.0 Explanatory Notes,30June2025; PDF396,400–401,531. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Category, accessory coverage and uniform-supply exclusion; not LCA parameters |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard,2011; PDF29–31,59–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Service function/reference, subdivision/justified allocation principles and gap disclosure; not a complete multi-impact method or source of this PCR phase formula |
| jrc-textiles-2017 | official_guidance | Dodd and De Oliveira Gama Caldas, JRC107241,June2017,doi:10.2760/906174; PDF6–9,68–79. https://publications.jrc.ec.europa.eu/repository/bitstream/JRC107241/jrc107241_textiles_gpp_technical_report_final.pdf | Historical GPP rental/laundry/repair/take-back distinction, item tracking and process-line measurement; no adoption of fibre thresholds, energy ranges, procurement weights or benefit claims |
| jrc-footwear-2015 | official_guidance | EU Ecolabel criteria for Footwear: Final Technical Report,May2015; inspected PDF8 bears DRAFT watermark; PDF8–9,68–70,80,86. https://susproc.jrc.ec.europa.eu/product-bureau/sites/default/files/contentype/product_group_documents/1581683171/Footwear-Technical_Report_May_2015_final.pdf | Historical proposal on components/materials/adhesive VOC, leather allocation sensitivity, durability/repair and mixed-material fate; no adoption of annual pairs, default days, performance thresholds or improvement rates |
| epa-ap42-dryclean | official_guidance | US EPA AP-42 §4.1 Dry Cleaning,April1981,reformatted January1995; PDF1–6, qualitative process only. https://www.epa.gov/sites/default/files/2020-10/documents/c4s01.pdf | Historical conditional PCE cleaning/recovery/residue/filter/air pathways only; no emission factors, all-input-evaporates assumption or current regulatory conclusion |
